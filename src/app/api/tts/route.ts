import { NextRequest, NextResponse } from "next/server";
import { MsEdgeTTS, OUTPUT_FORMAT } from "msedge-tts";
import {
  computeStaticCacheHash,
  getStaticCacheCount,
  readStaticCacheEntry,
  synthesizeAzureRestTts,
  synthesizeGeminiTts,
  type TtsProviderId,
} from "@/utils/ttsProviders";

// Ensure ws library uses pure JavaScript masking to prevent native bufferutil issues
if (!process.env.WS_NO_BUFFER_UTIL) {
  process.env.WS_NO_BUFFER_UTIL = "1";
}

export interface WordTiming {
  text: string;
  offsetMs: number;
  durationMs: number;
}

interface CachedAudioEntry {
  buffer: Uint8Array;
  contentType: string;
  words: WordTiming[];
  durationMs: number;
  provider: Exclude<TtsProviderId, "google-fallback">;
}

// In-memory LRU cache strictly for verified Neural/Static/Studio synthesis (never caches Google fallback)
const audioCache = new Map<string, CachedAudioEntry>();
const MAX_CACHE_ENTRIES = 600;

// Persistent MsEdgeTTS client instances for connection reuse
const edgeClients = new Map<string, { client: MsEdgeTTS; readyPromise: Promise<void> }>();

// Circuit breaker state to avoid hanging if Microsoft Edge TTS experiences sustained outage
let consecutiveEdgeFailures = 0;
let circuitOpenUntil = 0;
const MAX_CONSECUTIVE_FAILURES = 4;
const CIRCUIT_OPEN_COOLDOWN_MS = 20 * 1000;

interface PersonaConfig {
  edgeVoice: string;
  basePitchHz: number;
  baseRatePct: number;
}

const PERSONA_CONFIGS: Record<string, PersonaConfig> = {
  // 6 Authentic Studio Voice Personas (Using all 4 Bengali Neural Voices + Pitch Tuning)
  didimoni: { edgeVoice: "bn-BD-NabanitaNeural", basePitchHz: 3, baseRatePct: -3 },
  shikkhok: { edgeVoice: "bn-BD-PradeepNeural", basePitchHz: -2, baseRatePct: -2 },
  khukumoni: { edgeVoice: "bn-IN-TanishaaNeural", basePitchHz: 10, baseRatePct: 5 },
  kishor: { edgeVoice: "bn-IN-BashkarNeural", basePitchHz: 5, baseRatePct: 6 },
  dadu: { edgeVoice: "bn-BD-PradeepNeural", basePitchHz: -9, baseRatePct: -12 },
  buddy: { edgeVoice: "en-US-AnaNeural", basePitchHz: 0, baseRatePct: 0 },
  // Legacy & English secondary character mappings
  nabanita: { edgeVoice: "bn-BD-NabanitaNeural", basePitchHz: 2, baseRatePct: -4 },
  pradeep: { edgeVoice: "bn-BD-PradeepNeural", basePitchHz: -2, baseRatePct: -2 },
  ana: { edgeVoice: "en-US-AnaNeural", basePitchHz: 0, baseRatePct: 0 },
  guy: { edgeVoice: "en-US-GuyNeural", basePitchHz: -1, baseRatePct: -2 },
  neerja: { edgeVoice: "en-IN-NeerjaNeural", basePitchHz: 1, baseRatePct: -2 },
  prabhat: { edgeVoice: "en-IN-PrabhatNeural", basePitchHz: -1, baseRatePct: -2 },
};

function getOrCreateEdgeClient(voiceName: string): { client: MsEdgeTTS; ready: Promise<void> } {
  let entry = edgeClients.get(voiceName);
  if (!entry) {
    const client = new MsEdgeTTS({
      connectionTimeoutMs: 5000,
      synthesisTimeoutMs: 14000,
    });
    const ready = client.setMetadata(voiceName, OUTPUT_FORMAT.AUDIO_24KHZ_48KBITRATE_MONO_MP3, {
      wordBoundaryEnabled: true,
    });
    entry = { client, readyPromise: ready };
    edgeClients.set(voiceName, entry);
  }
  return { client: entry.client, ready: entry.readyPromise };
}

function resetEdgeClient(voiceName: string) {
  const entry = edgeClients.get(voiceName);
  edgeClients.delete(voiceName);
  if (entry) {
    try {
      entry.client.close();
    } catch {
      // Socket already closed
    }
  }
}

/**
 * Normalizes Bengali & English recitation text for Edge Neural TTS
 * without stripping meaningful pauses or compound word boundaries.
 */
function sanitizeTextForTTS(raw: string): string {
  return raw
    .replace(/&/g, " এবং ")
    .replace(/[<>{}[\]\\/]/g, " ")
    // Convert riddle/clarification parentheticals like "কে? (প্রজাপতি)" into a playful pause
    .replace(/\(([^)]+)\)/g, " ... $1")
    .replace(/["'“”‘’]/g, "")
    .replace(/[\u0000-\u0009\u000B-\u001F\u007F-\u009F]/g, "")
    .replace(/॥/g, "। ")
    .replace(/;/g, ", ")
    .replace(/:\s*/g, " — ")
    .replace(/[ \t]+/g, " ")
    .replace(/\n{2,}/g, "\n")
    .trim()
    .slice(0, 1500);
}

function formatSignedHz(val: number): string {
  const clamped = Math.max(-30, Math.min(35, Math.round(val)));
  return `${clamped >= 0 ? "+" : ""}${clamped}Hz`;
}

function formatSignedPercent(val: number, min = -45, max = 45): string {
  const clamped = Math.max(min, Math.min(max, Math.round(val)));
  return `${clamped >= 0 ? "+" : ""}${clamped}%`;
}

function parseDeltaNumber(raw: string | null, min: number, max: number): number | null {
  if (!raw) return null;
  const match = raw.trim().match(/^([+-]?\d{1,3})/);
  if (!match) return null;
  const num = parseInt(match[1], 10);
  if (!Number.isFinite(num)) return null;
  return Math.max(min, Math.min(max, num));
}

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
): Promise<{ buffer: Buffer; words: WordTiming[]; durationMs: number }> {
  return new Promise((resolve, reject) => {
    let settled = false;
    const finishError = (err: unknown) => {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      reject(err);
    };

    const timer = setTimeout(() => {
      resetEdgeClient(voiceName);
      finishError(new Error(`Edge TTS timed out after ${timeoutMs}ms`));
    }, timeoutMs);

    try {
      const { client, ready } = getOrCreateEdgeClient(voiceName);
      ready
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
            settled = true;
            clearTimeout(timer);
            const buffer = Buffer.concat(chunks);
            const lastWord = words[words.length - 1];
            const estimatedByBitrate = Math.round(buffer.length / 6); // 48kbps mono MP3 ~ 6 bytes/ms
            const durationMs = lastWord
              ? Math.max(lastWord.offsetMs + lastWord.durationMs, estimatedByBitrate)
              : estimatedByBitrate;
            resolve({ buffer, words, durationMs });
          });
          audioStream.on("error", (err: unknown) => {
            resetEdgeClient(voiceName);
            finishError(err);
          });
        })
        .catch((err) => {
          resetEdgeClient(voiceName);
          finishError(err);
        });
    } catch (err) {
      resetEdgeClient(voiceName);
      finishError(err);
    }
  });
}

async function synthesizeEdgeTts(
  text: string,
  voiceName: string,
  options: { pitch: string; rate: string; volume: string }
): Promise<{ buffer: Buffer; words: WordTiming[]; durationMs: number }> {
  const effectiveTimeout = Math.max(9000, Math.min(20000, text.length * 25 + 6500));

  try {
    return await synthesizeEdgeTtsOnce(text, voiceName, options, effectiveTimeout);
  } catch (firstErr) {
    // Reconnect once on a fresh WebSocket in case the pooled socket went stale
    resetEdgeClient(voiceName);
    await new Promise((r) => setTimeout(r, 80));
    try {
      return await synthesizeEdgeTtsOnce(text, voiceName, options, effectiveTimeout);
    } catch {
      throw firstErr;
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
  if (fallbackReason) {
    extraHeaders["X-TTS-Fallback-Reason"] = fallbackReason.slice(0, 120);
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

  const englishVoiceMap: Record<string, string> = {
    neerja: "en-IN-NeerjaNeural",
    prabhat: "en-IN-PrabhatNeural",
    guy: "en-US-GuyNeural",
    ana: "en-US-AnaNeural",
    buddy: "en-US-AnaNeural",
  };
  const isIndianEnglish = !isBengali && lang.toLowerCase().includes("in");

  const persona = PERSONA_CONFIGS[voice];
  const edgeVoice = persona
    ? persona.edgeVoice
    : isBengali
    ? voice === "pradeep"
      ? "bn-BD-PradeepNeural"
      : "bn-BD-NabanitaNeural"
    : englishVoiceMap[voice] || (isIndianEnglish ? "en-IN-NeerjaNeural" : "en-US-AnaNeural");

  const basePitchHz = persona ? persona.basePitchHz : isBengali ? 2 : 0;
  const baseRatePct = persona ? persona.baseRatePct : isBengali ? -4 : -2;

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

  const cacheKey = `${targetTier}:${edgeVoice}:${pitch}:${rate}:${volume}:${mood}:${cleanText}`;

  // 0. Check in-memory LRU cache (0ms latency)
  const cached = audioCache.get(cacheKey);
  if (cached) {
    return buildSuccessResponse(cached, format);
  }

  // 0b. Check static pre-generated asset bundle on disk (public/audio/tts-cache/<sha256>.json)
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
      buffer: new Uint8Array(Buffer.from(staticHit.audioBase64, "base64")),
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
    } catch (err) {
      tierFallbackReason = err instanceof Error ? err.message : "azure-failed";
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
    } catch (err) {
      tierFallbackReason = err instanceof Error ? err.message : "gemini-failed";
      console.warn("[TTS API] Tier-2 Gemini TTS failed, falling back to Edge Neural:", tierFallbackReason);
    }
  } else if (requestedProvider === "azure" || requestedProvider === "gemini") {
    tierFallbackReason = `missing-${requestedProvider}-key`;
  }

  const isCircuitOpen = Date.now() < circuitOpenUntil;

  // 2. Primary Zero-Cost Engine: Microsoft Edge Neural Voice (if circuit is closed)
  if (!isCircuitOpen) {
    try {
      const { buffer, words, durationMs } = await synthesizeEdgeTts(cleanText, edgeVoice, {
        pitch,
        rate,
        volume,
      });

      if (buffer && buffer.length > 500) {
        consecutiveEdgeFailures = 0;
        const entry: CachedAudioEntry = {
          buffer: new Uint8Array(buffer),
          contentType: "audio/mpeg",
          words,
          durationMs,
          provider: "edge",
        };
        storeInCache(cacheKey, entry);
        return buildSuccessResponse(entry, format, tierFallbackReason);
      }
    } catch (err) {
      console.error("[TTS API] Edge Neural TTS failed for voice", edgeVoice, "reason:", err);
      consecutiveEdgeFailures++;
      if (consecutiveEdgeFailures >= MAX_CONSECUTIVE_FAILURES) {
        circuitOpenUntil = Date.now() + CIRCUIT_OPEN_COOLDOWN_MS;
      }
    }
  }

  // 3. Resilient Secondary Fallback: Google Translate TTS (never poisons Edge cache!)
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
    const estimatedDurationMs = Math.round(combined.length / 4); // ~32kbps Google MP3 approx

    return buildSuccessResponse(
      {
        buffer: combined,
        contentType,
        words: [],
        durationMs: estimatedDurationMs,
        provider: "google-fallback",
      },
      format
    );
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Internal TTS generation error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
