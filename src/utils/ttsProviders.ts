import crypto from "crypto";
import fs from "fs/promises";
import path from "path";

export type TtsProviderId =
  | "static-cache"
  | "custom-human"
  | "azure"
  | "gemini"
  | "edge"
  | "google-fallback";

export interface WordTimingItem {
  text: string;
  offsetMs: number;
  durationMs: number;
}

export interface StaticCacheBinaryMeta {
  contentType: string;
  words: WordTimingItem[];
  durationMs: number;
  provider: TtsProviderId;
}

export interface StaticCachePayload {
  audioBase64: string;
  contentType: string;
  words: WordTimingItem[];
  durationMs: number;
  provider: TtsProviderId;
}

export interface StaticCacheEntry {
  buffer: Uint8Array;
  audioBase64: string;
  contentType: string;
  words: WordTimingItem[];
  durationMs: number;
  provider: TtsProviderId;
}

const STATIC_CACHE_DIR = path.join(process.cwd(), "public", "audio", "tts-cache");

const GEMINI_VOICE_MAP: Record<string, string> = {
  didimoni: "Aoede",
  nabanita: "Aoede",
  shikkhok: "Orus",
  pradeep: "Orus",
  khukumoni: "Kore",
  kishor: "Puck",
  dadu: "Fenrir",
  buddy: "Zephyr",
  ana: "Zephyr",
  guy: "Charon",
  neerja: "Aoede",
  prabhat: "Charon",
};

export function computeStaticCacheHash(params: {
  voice: string;
  pitch: string;
  rate: string;
  volume: string;
  cleanText: string;
}): string {
  const canonical = `${params.voice}:${params.pitch}:${params.rate}:${params.volume}:${params.cleanText}`;
  return crypto.createHash("sha256").update(canonical, "utf8").digest("hex").slice(0, 24);
}

export async function getStaticCacheCount(cacheDir: string = STATIC_CACHE_DIR): Promise<number> {
  try {
    const files = await fs.readdir(cacheDir);
    const uniqueHashes = new Set<string>();
    const metaHashes = new Set<string>();
    const audioHashes = new Set<string>();

    for (const file of files) {
      const legacyMatch = file.match(/^([a-f0-9]{24})\.json$/i);
      if (legacyMatch) {
        uniqueHashes.add(legacyMatch[1].toLowerCase());
        continue;
      }
      const metaMatch = file.match(/^([a-f0-9]{24})\.meta\.json$/i);
      if (metaMatch) {
        metaHashes.add(metaMatch[1].toLowerCase());
        continue;
      }
      const audioMatch = file.match(/^([a-f0-9]{24})\.(mp3|wav)$/i);
      if (audioMatch) {
        audioHashes.add(audioMatch[1].toLowerCase());
      }
    }

    for (const hash of metaHashes) {
      if (audioHashes.has(hash)) {
        uniqueHashes.add(hash);
      }
    }

    return uniqueHashes.size;
  } catch {
    return 0;
  }
}

function isAllowedTier(provider: TtsProviderId | undefined, requestedTier: string): boolean {
  // If user explicitly forced BYOK Azure/Gemini, only serve static hit if it came from that tier
  if ((requestedTier === "azure" || requestedTier === "gemini") && provider !== requestedTier) {
    return false;
  }
  return true;
}

export async function readStaticCacheEntry(
  hash: string,
  requestedTier: string,
  cacheDir: string = STATIC_CACHE_DIR
): Promise<StaticCacheEntry | null> {
  if (!/^[a-f0-9]{24}$/i.test(hash)) return null;

  // 1. Prefer compact binary <hash>.mp3/.wav + <hash>.meta.json
  try {
    const metaRaw = await fs.readFile(path.join(cacheDir, `${hash}.meta.json`), "utf8");
    const meta = JSON.parse(metaRaw) as StaticCacheBinaryMeta;
    if (meta?.contentType) {
      if (!isAllowedTier(meta.provider, requestedTier)) {
        return null;
      }
      const ext = meta.contentType.toLowerCase().includes("wav") ? "wav" : "mp3";
      const audioBuf = await fs.readFile(path.join(cacheDir, `${hash}.${ext}`));
      if (audioBuf.length > 0) {
        return {
          buffer: new Uint8Array(audioBuf),
          audioBase64: audioBuf.toString("base64"),
          contentType: meta.contentType,
          words: Array.isArray(meta.words) ? meta.words : [],
          durationMs: typeof meta.durationMs === "number" ? meta.durationMs : 1500,
          provider: meta.provider || "static-cache",
        };
      }
    }
  } catch {
    // Fall through to legacy <hash>.json bundle
  }

  // 2. Legacy <hash>.json bundle fallback
  try {
    const filePath = path.join(cacheDir, `${hash}.json`);
    const raw = await fs.readFile(filePath, "utf8");
    const parsed = JSON.parse(raw) as StaticCachePayload;
    if (!parsed?.audioBase64 || !parsed?.contentType) return null;
    if (!isAllowedTier(parsed.provider, requestedTier)) {
      return null;
    }

    const audioBuf = Buffer.from(parsed.audioBase64, "base64");
    if (audioBuf.length === 0) return null;
    return {
      buffer: new Uint8Array(audioBuf),
      audioBase64: parsed.audioBase64,
      contentType: parsed.contentType,
      words: Array.isArray(parsed.words) ? parsed.words : [],
      durationMs: typeof parsed.durationMs === "number" ? parsed.durationMs : 1500,
      provider: parsed.provider || "static-cache",
    };
  } catch {
    return null;
  }
}

export async function writeStaticCacheEntry(
  hash: string,
  entry: {
    buffer: Uint8Array;
    contentType: string;
    words: WordTimingItem[];
    durationMs: number;
    provider: TtsProviderId;
  },
  cacheDir: string = STATIC_CACHE_DIR
): Promise<void> {
  if (!/^[a-f0-9]{24}$/i.test(hash)) {
    throw new Error("Invalid static cache hash");
  }
  // Never persist emergency Google Translate fallback audio or empty buffers to static disk cache
  if (entry.provider === "google-fallback" || !entry.buffer || entry.buffer.length === 0) {
    return;
  }

  await fs.mkdir(cacheDir, { recursive: true });
  const ext = entry.contentType.toLowerCase().includes("wav") ? "wav" : "mp3";
  const audioPath = path.join(cacheDir, `${hash}.${ext}`);
  const metaPath = path.join(cacheDir, `${hash}.meta.json`);
  const meta: StaticCacheBinaryMeta = {
    contentType: entry.contentType,
    words: Array.isArray(entry.words) ? entry.words : [],
    durationMs: entry.durationMs,
    provider: entry.provider,
  };

  await fs.writeFile(audioPath, entry.buffer);
  await fs.writeFile(metaPath, JSON.stringify(meta), "utf8");
}

function escapeXml(raw: string): string {
  return raw
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

/**
 * Generates expressive W3C SSML with authentic <break> pauses and emphasis for Official Azure Speech REST API.
 */
export function buildAzureRichSsml(options: {
  text: string;
  edgeVoice: string;
  locale: string;
  pitch: string;
  rate: string;
  volume: string;
  mood: string;
  useExpressAs?: boolean;
}): string {
  const escaped = escapeXml(options.text);

  // Inject authentic breath breaks & gentle emphasis inside sentences
  const ssmlBody = escaped
    .replace(/\.\.\./g, '<break time="380ms"/>')
    .replace(/—/g, '<break time="300ms"/>')
    .replace(/,\s+/g, ', <break time="220ms"/>')
    .replace(/([।?!])\s+(?=[^\s])/g, '$1 <break time="460ms"/>');

  const prosodyBlock = `<prosody pitch="${escapeXml(options.pitch)}" rate="${escapeXml(
    options.rate
  )}" volume="${escapeXml(options.volume)}">${ssmlBody}</prosody>`;

  const isEnglish = options.locale.toLowerCase().startsWith("en");
  let innerVoice = prosodyBlock;

  if (options.useExpressAs && isEnglish) {
    const azureStyle =
      options.mood === "beat"
        ? "cheerful"
        : options.mood === "drama"
        ? "empathetic"
        : "friendly";
    innerVoice = `<mstts:express-as style="${azureStyle}" styledegree="1.15">${prosodyBlock}</mstts:express-as>`;
  }

  return `<speak version="1.0" xmlns="http://www.w3.org/2001/10/synthesis" xmlns:mstts="https://www.w3.org/2001/mstts" xml:lang="${escapeXml(
    options.locale
  )}"><voice name="${escapeXml(options.edgeVoice)}">${innerVoice}</voice></speak>`;
}

export async function synthesizeAzureRestTts(options: {
  text: string;
  edgeVoice: string;
  locale: string;
  pitch: string;
  rate: string;
  volume: string;
  mood: string;
  apiKey: string;
  region: string;
}): Promise<{ buffer: Buffer; contentType: string }> {
  const safeRegion = options.region.trim().toLowerCase().replace(/[^a-z0-9-]/g, "");
  if (!safeRegion || !options.apiKey.trim()) {
    throw new Error("Missing Azure Speech region or key");
  }

  const endpoint = `https://${safeRegion}.tts.speech.microsoft.com/cognitiveservices/v1`;
  const callAzure = async (useExpressAs: boolean) => {
    const ssml = buildAzureRichSsml({ ...options, useExpressAs });
    return fetch(endpoint, {
      method: "POST",
      headers: {
        "Ocp-Apim-Subscription-Key": options.apiKey.trim(),
        "Content-Type": "application/ssml+xml",
        "X-Microsoft-OutputFormat": "audio-24khz-96kbitrate-mono-mp3",
        "User-Agent": "PrathomikPathshalaTTS/2.0",
      },
      body: ssml,
      signal: AbortSignal.timeout(12000),
    });
  };

  let res = await callAzure(true);
  // Gracefully retry without <mstts:express-as> if specific neural voice rejects styles with HTTP 400
  if (res.status === 400) {
    res = await callAzure(false);
  }

  if (!res.ok) {
    throw new Error(`Azure Speech HTTP ${res.status}`);
  }

  const arrBuf = await res.arrayBuffer();
  return {
    buffer: Buffer.from(arrBuf),
    contentType: "audio/mpeg",
  };
}

/**
 * Wraps raw 16-bit mono Linear PCM audio (from Gemini Audio TTS) in a 44-byte RIFF WAV header
 * so HTMLAudioElement and AudioContext.decodeAudioData play it natively at 100% quality.
 */
export function pcm16ToWavBuffer(pcmData: Buffer, sampleRate = 24000, channels = 1): Buffer {
  const bitsPerSample = 16;
  const byteRate = (sampleRate * channels * bitsPerSample) / 8;
  const blockAlign = (channels * bitsPerSample) / 8;
  const header = Buffer.alloc(44);

  header.write("RIFF", 0);
  header.writeUInt32LE(36 + pcmData.length, 4);
  header.write("WAVE", 8);
  header.write("fmt ", 12);
  header.writeUInt32LE(16, 16); // Subchunk1Size (PCM)
  header.writeUInt16LE(1, 20); // AudioFormat (PCM = 1)
  header.writeUInt16LE(channels, 22);
  header.writeUInt32LE(sampleRate, 24);
  header.writeUInt32LE(byteRate, 28);
  header.writeUInt16LE(blockAlign, 32);
  header.writeUInt16LE(bitsPerSample, 34);
  header.write("data", 36);
  header.writeUInt32LE(pcmData.length, 40);

  return Buffer.concat([header, pcmData]);
}

function buildGeminiDirectorPrompt(options: {
  text: string;
  voiceId: string;
  lang: string;
  mood: string;
  ratePct: number;
}): string {
  const isBangla = options.lang.toLowerCase().startsWith("bn");
  const langLabel = isBangla ? "authentic Bangladeshi Bengali" : "clear warm English";

  const roleStyle =
    options.voiceId === "dadu"
      ? "like a warm, affectionate grandfather telling a story"
      : options.voiceId === "khukumoni"
      ? "like an expressive cheerful young girl reciting warmly"
      : options.voiceId === "kishor"
      ? "like a lively, energetic boy reciting playfully"
      : options.voiceId === "shikkhok"
      ? "like an inspiring, resonant school teacher"
      : "like a gentle, caring primary school teacher";

  const moodStyle =
    options.mood === "beat"
      ? "with upbeat rhythmic bounce"
      : options.mood === "drama"
      ? "with rich theatrical emotion and dramatic pauses"
      : "with sweet lyrical melody and natural breathing pauses";

  const paceCue =
    options.ratePct <= -10
      ? "at a relaxed, thoughtful pace"
      : options.ratePct >= 10
      ? "at a brisk, lively pace"
      : "at a balanced, natural recitation pace";

  return `Recite ${roleStyle} in ${langLabel}, ${moodStyle}, ${paceCue}, following punctuation for expressive pitch rises and gentle endings: "${options.text}"`;
}

export async function synthesizeGeminiTts(options: {
  text: string;
  voiceId: string;
  lang: string;
  mood: string;
  ratePct: number;
  apiKey: string;
}): Promise<{ buffer: Buffer; contentType: string; durationMs: number }> {
  const key = options.apiKey.trim();
  if (!key) {
    throw new Error("Missing Gemini API key");
  }

  const prebuiltVoice = GEMINI_VOICE_MAP[options.voiceId] || "Aoede";
  const promptText = buildGeminiDirectorPrompt(options);
  const endpoint =
    "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-tts:generateContent";

  const res = await fetch(endpoint, {
    method: "POST",
    headers: {
      "x-goog-api-key": key,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      contents: [{ parts: [{ text: promptText }] }],
      generationConfig: {
        responseModalities: ["AUDIO"],
        speechConfig: {
          voiceConfig: {
            prebuiltVoiceConfig: {
              voiceName: prebuiltVoice,
            },
          },
        },
      },
    }),
    signal: AbortSignal.timeout(15000),
  });

  if (!res.ok) {
    throw new Error(`Gemini TTS HTTP ${res.status}`);
  }

  const json = (await res.json()) as {
    candidates?: Array<{
      content?: {
        parts?: Array<{
          inlineData?: { data?: string; mimeType?: string };
        }>;
      };
    }>;
  };

  const inline = json?.candidates?.[0]?.content?.parts?.[0]?.inlineData;
  if (!inline?.data) {
    throw new Error("Gemini TTS returned no inline audio data");
  }

  const rawBuf = Buffer.from(inline.data, "base64");
  const mime = (inline.mimeType || "audio/L16;rate=24000").toLowerCase();

  if (mime.includes("pcm") || mime.includes("l16")) {
    const rateMatch = mime.match(/rate=(\d+)/);
    const sampleRate = rateMatch ? parseInt(rateMatch[1], 10) || 24000 : 24000;
    const wavBuf = pcm16ToWavBuffer(rawBuf, sampleRate, 1);
    const durationMs = Math.max(400, Math.round((rawBuf.length / (sampleRate * 2)) * 1000));
    return { buffer: wavBuf, contentType: "audio/wav", durationMs };
  }

  return {
    buffer: rawBuf,
    contentType: inline.mimeType || "audio/mpeg",
    durationMs: Math.max(500, Math.round(rawBuf.length / 6)),
  };
}
