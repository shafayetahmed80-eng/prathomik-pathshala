import { NextRequest, NextResponse } from "next/server";
import { MsEdgeTTS, OUTPUT_FORMAT } from "msedge-tts";
import {
  computeStaticCacheHash,
  getStaticCacheCount,
  readStaticCacheEntry,
  synthesizeAzureRestTts,
  synthesizeGeminiTts,
  type TtsProviderId,
  type WordTimingItem,
} from "@/utils/ttsProviders";
import { readCustomAudioAsset } from "@/utils/customAudio";
import {
  formatSignedHz,
  formatSignedPercent,
  parseDeltaNumber,
  resolveVoiceConfig,
  sanitizeTextForTTS,
} from "@/utils/ttsText";
import {
  EdgeCircuitTracker,
  sanitizeFallbackReason,
  synthesizerWithCoalescedRetry,
  type EdgeSynthResult,
} from "@/utils/edgeSynthesis";

// Ensure ws library uses pure JavaScript masking to prevent native bufferutil issues
if (!process.env.WS_NO_BUFFER_UTIL) {
  process.env.WS_NO_BUFFER_UTIL = "1";
}

export type WordTiming = WordTimingItem;

interface CachedAudioEntry {
  buffer: Uint8Array;
  contentType: string;
  words: WordTiming[];
  durationMs: number;
  provider: Exclude<TtsProviderId, "google-fallback">;
}

// In-memory LRU cache strictly for verified Neural/Static/Studio/Custom audio (never caches Google fallback)
const audioCache = new Map<string, CachedAudioEntry>();
const MAX_CACHE_ENTRIES = 600;

// Circuit breaker state to avoid hanging if Microsoft Edge TTS experiences sustained outage
const edgeCircuit = new EdgeCircuitTracker(4, 20 * 1000);

function parseMetadataChunk(rawChunk: Buffer | string): WordTiming[] {
  const timings: WordTiming[] = [];
  try {
    const parsed = JSON.parse(rawChunk.toString()) as {
      Metadata?: Array<{
        Type?: string;
        Data?: {
          Offset?: number;
          Duration?: number;
          text?: { Text?: string };
        };
      }>;
    };
    const items = parsed?.Metadata;
    if (!Array.isArray(items)) return timings;

    for (const item of items) {
      if (item?.Type !== "WordBoundary" || !item.Data) continue;
      const wordText = item.Data.text?.Text?.trim();
      if (!wordText) continue;
      const offsetMs = typeof item.Data.Offset === "number" ? Math.round(item.Data.Offset / 10000) : 0;
      const durationMs = typeof item.Data.Duration === "number" ? Math.round(item.Data.Duration / 10000) : 0;
      timings.push({ text: wordText, offsetMs, durationMs });
    }
  } catch {
    // Ignore partial metadata chunk parse errors
  }
  return timings;
}

async function synthesizeEdgeTtsOnce(
  text: string,
  voiceName: string,
  options: { pitch: string; rate: string; volume: string },
  timeoutMs: number
): Promise<EdgeSynthResult> {
  const client = new MsEdgeTTS({
    connectionTimeoutMs: 5500,
    synthesisTimeoutMs: 19000,
  });

  try {
    return await new Promise<EdgeSynthResult>((resolve, reject) => {
      let settled = false;
      const timer = setTimeout(() => {
        if (settled) return;
        settled = true;
        reject(new Error(`Edge TTS timed out after ${timeoutMs}ms`));
      }, timeoutMs);

      const finishError = (err: unknown) => {
        if (settled) return;
        settled = true;
        clearTimeout(timer);
        reject(err);
      };

      client
        .setMetadata(voiceName, OUTPUT_FORMAT.AUDIO_24KHZ_48KBITRATE_MONO_MP3, {
          wordBoundaryEnabled: true,
        })
        .then(() => {
          if (settled) return;
          const { audioStream, metadataStream } = client.toStream(text, {
            pitch: options.pitch,
            rate: options.rate,
            volume: options.volume,
          });
          const chunks: Buffer[] = [];
          const words: WordTiming[] = [];

          if (metadataStream) {
            metadataStream.on("data", (chunk: Buffer) => {
              words.push(...parseMetadataChunk(chunk));
            });
            metadataStream.on("error", () => {
              // Non-fatal metadata error; audio still streams
            });
          }

          audioStream.on("data", (chunk: Buffer) => chunks.push(chunk));
          audioStream.on("end", () => {
            if (settled) return;
            const buffer = Buffer.concat(chunks);
            if (buffer.length <= 500) {
              finishError(new Error(`Edge TTS returned insufficient audio (${buffer.length} bytes)`));
              return;
            }
            settled = true;
            if (timer) clearTimeout(timer);
            const lastWord = words[words.length - 1];
            const estimatedByBitrate = Math.round(buffer.length / 6); // 48kbps mono MP3 ~ 6 bytes/ms
            const durationMs = lastWord
              ? Math.max(lastWord.offsetMs + lastWord.durationMs, estimatedByBitrate)
              : estimatedByBitrate;
            resolve({ buffer, words, durationMs });
          });
          audioStream.on("error", (err: unknown) => {
            finishError(err);
          });
          audioStream.on("close", () => {
            if (!settled) {
              finishError(new Error("Edge TTS audio stream closed before completion"));
            }
          });
        })
        .catch((err) => {
          finishError(err);
        });
    });
  } finally {
    try {
      client.close();
    } catch {
      // Socket already closed
    }
  }
}

/**
 * Splits text longer than Google Translate TTS's ~180 char limit along natural pauses
 * so emergency fallback never drops sentences mid-story.
 */
function splitForGoogleFallback(text: string, maxLen = 170): string[] {
  if (text.length <= maxLen) return [text];

  const segments: string[] = [];
  let remaining = text.trim();

  while (remaining.length > maxLen) {
    const slice = remaining.slice(0, maxLen);
    let breakIdx = -1;
    for (const sep of ["।", "?", "!", "—", ",", ";", " "]) {
      const idx = slice.lastIndexOf(sep);
      if (idx > Math.floor(maxLen * 0.4)) {
        breakIdx = idx + 1;
        break;
      }
    }
    if (breakIdx <= 0) breakIdx = maxLen;
    const part = remaining.slice(0, breakIdx).trim();
    if (part) segments.push(part);
    remaining = remaining.slice(breakIdx).trim();
  }
  if (remaining) segments.push(remaining);
  return segments;
}

function formatErrorReason(err: unknown, fallback: string): string {
  return err instanceof Error && err.message.trim() ? err.message.trim() : fallback;
}

function storeInCache(key: string, entry: CachedAudioEntry) {
  if (audioCache.size >= MAX_CACHE_ENTRIES) {
    const oldestKey = audioCache.keys().next().value;
    if (oldestKey) audioCache.delete(oldestKey);
  }
  audioCache.set(key, entry);
}

function buildSuccessResponse(
  entry: {
    buffer: Uint8Array;
    contentType: string;
    words: WordTiming[];
    durationMs: number;
    provider: TtsProviderId;
  },
  format: string,
  fallbackReason?: string
) {
  const isCacheable = entry.provider !== "google-fallback";
  const cacheHeader = isCacheable
    ? "public, max-age=604800, s-maxage=604800, immutable"
    : "no-store, max-age=0";

  const extraHeaders: Record<string, string> = {
    "Cache-Control": cacheHeader,
    "X-TTS-Provider": entry.provider,
    Vary: "x-tts-provider",
  };
  const safeFallbackReason = sanitizeFallbackReason(fallbackReason);
  if (safeFallbackReason) {
    extraHeaders["X-TTS-Fallback-Reason"] = safeFallbackReason;
  }

  if (format === "bundle") {
    const base64 = Buffer.from(entry.buffer).toString("base64");
    return NextResponse.json(
      {
        audioBase64: base64,
        contentType: entry.contentType,
        words: entry.words,
        durationMs: entry.durationMs,
        provider: entry.provider,
      },
      {
        status: 200,
        headers: extraHeaders,
      }
    );
  }

  return new NextResponse(entry.buffer as unknown as BodyInit, {
    status: 200,
    headers: {
      "Content-Type": entry.contentType,
      "Accept-Ranges": "bytes",
      ...extraHeaders,
    },
  });
}

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);

  // Capabilities probe for UI Studio Engine selector (exposes boolean availability only, zero secrets)
  if (searchParams.get("capabilities") === "1") {
    const staticCacheCount = await getStaticCacheCount();
    return NextResponse.json({
      hasServerAzure: Boolean(process.env.AZURE_SPEECH_KEY && process.env.AZURE_SPEECH_REGION),
      hasServerGemini: Boolean(process.env.GEMINI_TTS_API_KEY || process.env.GEMINI_API_KEY),
      staticCacheCount,
    });
  }

  const text = searchParams.get("text")?.trim();
  const lang = searchParams.get("lang") || "bn-BD";
  const voice = searchParams.get("voice")?.toLowerCase() || "";
  const reqPitch = searchParams.get("pitch");
  const reqRate = searchParams.get("rate");
  const reqPitchDelta = searchParams.get("pitchDelta");
  const reqRateDelta = searchParams.get("rateDelta");
  const reqVolume = searchParams.get("volume");
  const mood = searchParams.get("mood") || "melody";
  const assetKey = searchParams.get("assetKey")?.trim() || "";
  const format = searchParams.get("format") === "bundle" ? "bundle" : "audio";

  const requestedProvider = (
    request.headers.get("x-tts-provider") ||
    searchParams.get("tier") ||
    "auto"
  )
    .trim()
    .toLowerCase();

  const headerGeminiKey = request.headers.get("x-gemini-api-key")?.trim() || "";
  const headerAzureKey = request.headers.get("x-azure-speech-key")?.trim() || "";
  const headerAzureRegion = request.headers.get("x-azure-speech-region")?.trim() || "";

  if (!text) {
    return NextResponse.json({ error: "Missing text parameter" }, { status: 400 });
  }

  const isBengali = lang.toLowerCase().startsWith("bn");
  const cleanText = sanitizeTextForTTS(text);

  if (!cleanText) {
    return NextResponse.json({ error: "Invalid text parameter after sanitization" }, { status: 400 });
  }

  const isIndianEnglish = !isBengali && lang.toLowerCase().includes("in");
  const { edgeVoice, basePitchHz, baseRatePct } = resolveVoiceConfig(
    voice,
    isBengali,
    isIndianEnglish
  );

  const pitchDelta = parseDeltaNumber(reqPitchDelta, -15, 15);
  let pitch: string;
  if (pitchDelta !== null) {
    pitch = formatSignedHz(basePitchHz + pitchDelta);
  } else if (reqPitch && /^[+-]?\d{1,2}st$/i.test(reqPitch.trim())) {
    const st = Math.max(-6, Math.min(6, parseInt(reqPitch.trim(), 10)));
    pitch = `${st >= 0 ? "+" : ""}${st}st`;
  } else if (reqPitch && reqPitch !== "+0Hz" && /^[+-]?\d{1,2}Hz$/i.test(reqPitch.trim())) {
    pitch = formatSignedHz(parseInt(reqPitch.trim(), 10));
  } else {
    pitch = formatSignedHz(basePitchHz);
  }

  const rateDelta = parseDeltaNumber(reqRateDelta, -30, 35);
  let rateNum: number;
  if (rateDelta !== null) {
    rateNum = Math.max(-45, Math.min(45, Math.round(baseRatePct + rateDelta)));
  } else if (reqRate && reqRate !== "+0%" && /^[+-]?\d{1,2}%$/.test(reqRate.trim())) {
    rateNum = Math.max(-45, Math.min(45, parseInt(reqRate.trim(), 10)));
  } else {
    rateNum = Math.max(-45, Math.min(45, Math.round(baseRatePct)));
  }
  const rate = formatSignedPercent(rateNum);

  const volDelta = parseDeltaNumber(reqVolume, -35, 25);
  const volume = volDelta !== null ? formatSignedPercent(volDelta, -35, 25) : "+0%";

  // Resolve active Tier-2 credentials securely (explicit client BYOK header or server env)
  const effectiveAzureKey = headerAzureKey || process.env.AZURE_SPEECH_KEY || "";
  const effectiveAzureRegion = headerAzureRegion || process.env.AZURE_SPEECH_REGION || "eastus";
  const effectiveGeminiKey =
    headerGeminiKey ||
    process.env.GEMINI_TTS_API_KEY ||
    (requestedProvider === "gemini" ? process.env.GEMINI_API_KEY || process.env.GOOGLE_API_KEY || "" : "");

  const targetTier: "azure" | "gemini" | "edge" =
    requestedProvider === "azure" && effectiveAzureKey
      ? "azure"
      : requestedProvider === "gemini" && effectiveGeminiKey
      ? "gemini"
      : requestedProvider === "auto" && process.env.AZURE_SPEECH_KEY && process.env.AZURE_SPEECH_REGION
      ? "azure"
      : requestedProvider === "auto" && process.env.GEMINI_TTS_API_KEY
      ? "gemini"
      : "edge";

  const cacheKey = `${assetKey ? `asset=${assetKey}:` : ""}${targetTier}:${edgeVoice}:${pitch}:${rate}:${volume}:${mood}:${cleanText}`;

  // 0. Check in-memory LRU cache (0ms latency)
  const cached = audioCache.get(cacheKey);
  if (cached) {
    return buildSuccessResponse(cached, format);
  }

  // 0a. Check optional human-recorded custom asset override ahead of static cache & Tier-2/Edge
  if (assetKey) {
    const customAsset = await readCustomAudioAsset(assetKey);
    if (customAsset) {
      const customEntry: CachedAudioEntry = {
        buffer: customAsset.buffer,
        contentType: customAsset.contentType,
        words: customAsset.words,
        durationMs: customAsset.durationMs,
        provider: "custom-human",
      };
      storeInCache(cacheKey, customEntry);
      return buildSuccessResponse(customEntry, format);
    }
  }

  // 0b. Check static pre-generated asset bundle on disk (public/audio/tts-cache/<sha256>)
  const staticHash = computeStaticCacheHash({
    voice: edgeVoice,
    pitch,
    rate,
    volume,
    cleanText,
  });
  const staticHit = await readStaticCacheEntry(staticHash, requestedProvider);
  if (staticHit) {
    const staticEntry: CachedAudioEntry = {
      buffer: staticHit.buffer,
      contentType: staticHit.contentType,
      words: staticHit.words,
      durationMs: staticHit.durationMs,
      provider: "static-cache",
    };
    storeInCache(cacheKey, staticEntry);
    return buildSuccessResponse(staticEntry, format);
  }

  let tierFallbackReason: string | undefined;

  // 1. Tier-2 Pro Studio Provider (Official Azure Speech SSML or Gemini Audio TTS)
  if (targetTier === "azure" && effectiveAzureKey) {
    try {
      const { buffer, contentType } = await synthesizeAzureRestTts({
        text: cleanText,
        edgeVoice,
        locale: isBengali ? (edgeVoice.startsWith("bn-IN") ? "bn-IN" : "bn-BD") : lang,
        pitch,
        rate,
        volume,
        mood,
        apiKey: effectiveAzureKey,
        region: effectiveAzureRegion,
      });

      if (buffer.length > 500) {
        const entry: CachedAudioEntry = {
          buffer: new Uint8Array(buffer),
          contentType,
          words: [],
          durationMs: Math.round(buffer.length / 12), // 96kbps MP3 ~ 12 bytes/ms
          provider: "azure",
        };
        storeInCache(cacheKey, entry);
        return buildSuccessResponse(entry, format);
      }
      tierFallbackReason = "azure-empty-audio";
      console.warn("[TTS API] Tier-2 Azure Speech returned insufficient audio, falling back to Edge Neural");
    } catch (err) {
      tierFallbackReason = formatErrorReason(err, "azure-failed");
      console.warn("[TTS API] Tier-2 Azure Speech failed, falling back to Edge Neural:", tierFallbackReason);
    }
  } else if (targetTier === "gemini" && effectiveGeminiKey) {
    try {
      const { buffer, contentType, durationMs } = await synthesizeGeminiTts({
        text: cleanText,
        voiceId: voice || (isBengali ? "didimoni" : "buddy"),
        lang,
        mood,
        ratePct: rateNum,
        apiKey: effectiveGeminiKey,
      });

      if (buffer.length > 500) {
        const entry: CachedAudioEntry = {
          buffer: new Uint8Array(buffer),
          contentType,
          words: [],
          durationMs,
          provider: "gemini",
        };
        storeInCache(cacheKey, entry);
        return buildSuccessResponse(entry, format);
      }
      tierFallbackReason = "gemini-empty-audio";
      console.warn("[TTS API] Tier-2 Gemini TTS returned insufficient audio, falling back to Edge Neural");
    } catch (err) {
      tierFallbackReason = formatErrorReason(err, "gemini-failed");
      console.warn("[TTS API] Tier-2 Gemini TTS failed, falling back to Edge Neural:", tierFallbackReason);
    }
  } else if (requestedProvider === "azure" || requestedProvider === "gemini") {
    tierFallbackReason = `missing-${requestedProvider}-key`;
    console.warn("[TTS API] Tier-2 requested without key, falling back to Edge Neural:", tierFallbackReason);
  }

  const isCircuitOpen = edgeCircuit.isOpen();
  const edgeCoalesceKey = `edge:${edgeVoice}:${pitch}:${rate}:${volume}:${cleanText}`;
  let edgeErrMsg: string | undefined;

  // 2. Primary Zero-Cost Engine: Microsoft Edge Neural Voice (isolated socket per attempt + request coalescing)
  if (isCircuitOpen) {
    edgeErrMsg = "edge-circuit-open";
  } else {
    try {
      const baseTimeoutMs = Math.max(6000, Math.min(16000, 5000 + cleanText.length * 10));
      const { buffer, words, durationMs } = await synthesizerWithCoalescedRetry(
        edgeCoalesceKey,
        (attempt) =>
          synthesizeEdgeTtsOnce(
            cleanText,
            edgeVoice,
            { pitch, rate, volume },
            attempt === 1 ? baseTimeoutMs : baseTimeoutMs + 2500
          ),
        {
          maxAttempts: 3,
          baseDelayMs: 100,
          circuitTracker: edgeCircuit,
        }
      );

      const entry: CachedAudioEntry = {
        buffer: new Uint8Array(buffer),
        contentType: "audio/mpeg",
        words,
        durationMs,
        provider: "edge",
      };
      storeInCache(cacheKey, entry);
      return buildSuccessResponse(entry, format, tierFallbackReason);
    } catch (err) {
      edgeErrMsg = formatErrorReason(err, "edge-failed");
      console.error("[TTS API] Edge Neural TTS failed for voice", edgeVoice, "reason:", edgeErrMsg);
    }
  }

  // 3. Resilient Secondary Fallback: Google Translate TTS (never caches in LRU/static cache)
  const fallbackReason = sanitizeFallbackReason(
    tierFallbackReason && edgeErrMsg
      ? `${tierFallbackReason}; ${edgeErrMsg}`
      : tierFallbackReason || edgeErrMsg || "edge-unavailable"
  );
  console.warn(
    "[TTS API] Falling back to google-fallback",
    JSON.stringify({
      voice: edgeVoice,
      targetTier,
      circuitOpen: isCircuitOpen,
      reason: fallbackReason,
      textLength: cleanText.length,
    })
  );

  try {
    const tl = isIndianEnglish ? "en-in" : isBengali ? "bn" : "en";
    const parts = splitForGoogleFallback(cleanText, 170);
    const buffers: Buffer[] = [];
    let contentType = "audio/mpeg";

    for (const part of parts) {
      const googleTtsUrl = `https://translate.google.com/translate_tts?ie=UTF-8&q=${encodeURIComponent(
        part
      )}&tl=${tl}&client=tw-ob`;

      const response = await fetch(googleTtsUrl, {
        headers: {
          "User-Agent":
            "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
          Referer: "https://translate.google.com/",
        },
        cache: "no-store",
        signal: AbortSignal.timeout(10000),
      });

      if (!response.ok) {
        return NextResponse.json(
          { error: `TTS upstream returned status ${response.status}` },
          { status: 502 }
        );
      }

      contentType = response.headers.get("content-type") || "audio/mpeg";
      buffers.push(Buffer.from(await response.arrayBuffer()));
    }

    const combined = new Uint8Array(Buffer.concat(buffers));
    if (combined.length === 0) {
      return NextResponse.json({ error: "Google fallback returned empty audio" }, { status: 502 });
    }
    const estimatedDurationMs = Math.round(combined.length / 4); // ~32kbps Google MP3 approx

    return buildSuccessResponse(
      {
        buffer: combined,
        contentType,
        words: [],
        durationMs: estimatedDurationMs,
        provider: "google-fallback",
      },
      format,
      fallbackReason
    );
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Internal TTS generation error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
