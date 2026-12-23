/**
 * Mobile-resilient Hybrid Web Audio & Neural Speech Engine
 * - Single-request Fetch + CacheStorage (zero duplicate media/fetch calls, never caches fallback)
 * - Web Audio AudioBufferSourceNode playback with de-click ramps & millisecond WordBoundary sync
 * - Seamless HTMLAudioElement & browser SpeechSynthesis fallbacks for broad compatibility
 */

import { bgmEngine } from "./audioBgm";
import { studioAcoustics } from "./studioAcoustics";
import { computeTrimmedSampleBounds } from "./audioTrim";
import {
  computeTokenWeight,
  normalizeTokenForMatch,
  type ExpressiveSegment,
  type WordTarget,
} from "./prosodyAnalyzer";

export type VoicePersona =
  | "didimoni"
  | "shikkhok"
  | "khukumoni"
  | "kishor"
  | "dadu"
  | "buddy"
  | "nabanita"
  | "pradeep"
  | "ana"
  | "guy"
  | "neerja"
  | "prabhat"
  | string;

export interface SafeSpeakOptions {
  lang?: string;
  rate?: number;
  pitch?: number;
  pitchDeltaHz?: number;
  rateDeltaPct?: number;
  volumePct?: number;
  voice?: VoicePersona;
  assetKey?: string;
  onStart?: () => void;
  onEnd?: () => void;
  onError?: () => void;
}

export interface ServerWordTiming {
  text: string;
  offsetMs: number;
  durationMs: number;
}

export type TtsTierMode = "auto" | "edge" | "gemini" | "azure";

export interface TtsProviderConfig {
  tierMode: TtsTierMode;
  geminiApiKey?: string;
  azureSpeechKey?: string;
  azureSpeechRegion?: string;
}

export interface DecodedExpressiveBundle {
  audioBuffer: AudioBuffer | null;
  blobUrl: string;
  blob?: Blob;
  words: ServerWordTiming[];
  durationMs: number;
  provider: string;
  fallbackReason?: string;
}

export interface ExpressivePlaybackCallbacks {
  onStart?: (durationMs?: number) => void;
  onProviderResolved?: (provider: string, fallbackReason?: string) => void;
  onWordHighlight?: (lineIndex: number, wordIndex: number) => void;
  onPreEndSchedule?: (endCtxTime: number) => void;
  onEnd?: () => void;
  onError?: () => void;
  onCancel?: () => void;
  scheduleAtCtxTime?: number;
}

interface ActiveBufferPlayback {
  reqId: number;
  source: AudioBufferSourceNode;
  gain: GainNode;
  cancel: () => void;
  getElapsedMs: () => number;
  segment?: ExpressiveSegment;
  bundle?: DecodedExpressiveBundle;
  callbacks?: ExpressivePlaybackCallbacks;
}

interface PausedPlaybackSnapshot {
  segment: ExpressiveSegment;
  bundle: DecodedExpressiveBundle;
  offsetMs: number;
  callbacks: ExpressivePlaybackCallbacks;
}

let activeAudio: HTMLAudioElement | null = null;
let activeTempAudioUrl: string | null = null;
let activeRequestId = 0;
let watchdogTimer: NodeJS.Timeout | null = null;
let fallbackWordTimer: ReturnType<typeof setTimeout> | null = null;
let fallbackStartWatchdog: ReturnType<typeof setTimeout> | null = null;
let rafSyncId: number | null = null;
let activeBufferPlayback: ActiveBufferPlayback | null = null;
let scheduledNextPlayback: ActiveBufferPlayback | null = null;
let pausedSnapshot: PausedPlaybackSnapshot | null = null;
let activeExpressiveCancel: (() => void) | null = null;

// Single reusable audio element so HTMLAudio fallbacks inherit mobile user-gesture activation
let sharedAudio: HTMLAudioElement | null = null;
let audioUnlocked = false;
const SILENT_WAV_DATA_URI =
  "data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA";

interface ResolvedAudioEntry {
  src: string;
  blob?: Blob;
  provider: string;
}

// Single-fetch de-duplication & decoded bundle LRU caches
const preloadedSrcMap = new Map<string, string>();
const cachedBlobMap = new Map<string, Blob>();
const cachedProviderMap = new Map<string, string>();
const decodedSafeAudioMap = new Map<string, AudioBuffer>();
const inFlightSrcFetches = new Map<string, Promise<ResolvedAudioEntry>>();
const decodedBundleMap = new Map<string, DecodedExpressiveBundle>();
const inFlightBundleFetches = new Map<string, Promise<DecodedExpressiveBundle>>();

// Bumped to v5 so updated server phrasing bypasses stale v4 caches cleanly
const AUDIO_CACHE_NAME = "pp-rhymes-audio-v5";
const BUNDLE_CACHE_NAME = "pp-rhymes-bundle-v5";

let runtimeTierConfig: TtsProviderConfig | null = null;
let lastResolvedProvider = "edge";

export function getLastResolvedProvider(): string {
  return lastResolvedProvider;
}

export function getTtsProviderConfig(): TtsProviderConfig {
  if (runtimeTierConfig) return runtimeTierConfig;
  if (typeof window === "undefined") return { tierMode: "auto" };

  try {
    const rawMode = localStorage.getItem("pp_tts_tier_mode");
    const tierMode: TtsTierMode =
      rawMode === "edge" || rawMode === "gemini" || rawMode === "azure" ? rawMode : "auto";
    const geminiApiKey =
      localStorage.getItem("pp_tts_gemini_key") ||
      localStorage.getItem("prathomik_gemini_api_key") ||
      "";
    const azureSpeechKey = localStorage.getItem("pp_tts_azure_key") || "";
    const azureSpeechRegion = localStorage.getItem("pp_tts_azure_region") || "eastus";
    return { tierMode, geminiApiKey, azureSpeechKey, azureSpeechRegion };
  } catch {
    return { tierMode: "auto" };
  }
}

function revokeBlobUrl(url?: string | null) {
  if (!url || !url.startsWith("blob:")) return;
  try {
    URL.revokeObjectURL(url);
  } catch {}
}

function revokeCachedBlobUrl(url?: string | null) {
  if (!url || !url.startsWith("blob:") || activeAudio?.src === url) return;
  revokeBlobUrl(url);
}

function revokeActiveTempAudioUrl() {
  if (!activeTempAudioUrl) return;
  const stale = activeTempAudioUrl;
  activeTempAudioUrl = null;
  revokeCachedBlobUrl(stale);
}

export function setTtsProviderConfig(config: TtsProviderConfig) {
  runtimeTierConfig = config;
  for (const bundle of decodedBundleMap.values()) {
    revokeCachedBlobUrl(bundle.blobUrl);
  }
  for (const cachedSrc of preloadedSrcMap.values()) {
    revokeCachedBlobUrl(cachedSrc);
  }
  decodedBundleMap.clear();
  preloadedSrcMap.clear();
  cachedBlobMap.clear();
  cachedProviderMap.clear();
  decodedSafeAudioMap.clear();

  if (typeof window === "undefined") return;
  try {
    localStorage.setItem("pp_tts_tier_mode", config.tierMode);
    if (config.geminiApiKey !== undefined) {
      localStorage.setItem("pp_tts_gemini_key", config.geminiApiKey.trim());
    }
    if (config.azureSpeechKey !== undefined) {
      localStorage.setItem("pp_tts_azure_key", config.azureSpeechKey.trim());
    }
    if (config.azureSpeechRegion !== undefined) {
      localStorage.setItem("pp_tts_azure_region", config.azureSpeechRegion.trim() || "eastus");
    }
  } catch {}
}

function buildTtsRequestHeaders(): Record<string, string> {
  const cfg = getTtsProviderConfig();
  const headers: Record<string, string> = {
    "x-tts-provider": cfg.tierMode,
  };
  // Pass optional BYOK credentials strictly in request headers (never in URLs)
  if (cfg.tierMode === "gemini" && cfg.geminiApiKey?.trim()) {
    headers["x-gemini-api-key"] = cfg.geminiApiKey.trim();
  }
  if (cfg.tierMode === "azure" && cfg.azureSpeechKey?.trim()) {
    headers["x-azure-speech-key"] = cfg.azureSpeechKey.trim();
    headers["x-azure-speech-region"] = cfg.azureSpeechRegion?.trim() || "eastus";
  }
  return headers;
}

export function isMobileBrowser(): boolean {
  if (typeof navigator === "undefined") return false;
  return (
    /Android|iPhone|iPad|iPod/i.test(navigator.userAgent) ||
    (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1)
  );
}

function getSharedAudio(): HTMLAudioElement | null {
  if (typeof window === "undefined" || typeof Audio === "undefined") return null;
  if (!sharedAudio) {
    sharedAudio = new Audio();
    sharedAudio.preload = "auto";
  }
  return sharedAudio;
}

/**
 * Unlocks shared Web Audio & HTMLAudioElement playback inside a user gesture handler.
 */
export function unlockMobileAudio(options?: { primeSilent?: boolean }) {
  if (typeof window === "undefined") return;

  try {
    studioAcoustics.resumeContext().catch(() => {});
  } catch {}

  const audio = getSharedAudio();
  if (!audio) return;

  if (options?.primeSilent && !audioUnlocked && activeAudio !== audio) {
    try {
      audio.onplaying = null;
      audio.onended = null;
      audio.onerror = null;
      audio.src = SILENT_WAV_DATA_URI;
      const playPromise = audio.play();
      if (playPromise !== undefined) {
        playPromise
          .then(() => {
            audioUnlocked = true;
          })
          .catch(() => {});
      }
    } catch {}
  }
}

function storePreloadedSrc(url: string, blobSrc: string, blob?: Blob, provider = "edge") {
  if (preloadedSrcMap.size >= 24) {
    const oldestKey = preloadedSrcMap.keys().next().value;
    if (oldestKey) {
      const oldSrc = preloadedSrcMap.get(oldestKey);
      if (oldSrc && oldSrc.startsWith("blob:") && sharedAudio?.src !== oldSrc) {
        try {
          URL.revokeObjectURL(oldSrc);
        } catch {}
      }
      preloadedSrcMap.delete(oldestKey);
      cachedBlobMap.delete(oldestKey);
      cachedProviderMap.delete(oldestKey);
      decodedSafeAudioMap.delete(oldestKey);
    }
  }
  preloadedSrcMap.set(url, blobSrc);
  if (blob) cachedBlobMap.set(url, blob);
  cachedProviderMap.set(url, provider);
}

function storeDecodedSafeAudio(url: string, buffer: AudioBuffer) {
  if (decodedSafeAudioMap.size >= 24) {
    const oldestKey = decodedSafeAudioMap.keys().next().value;
    if (oldestKey) decodedSafeAudioMap.delete(oldestKey);
  }
  decodedSafeAudioMap.set(url, buffer);
}

function trimAudioBufferWithMeta(
  ctx: AudioContext,
  audioBuffer: AudioBuffer
): { buffer: AudioBuffer; trimmedStartMs: number } {
  const sampleRate = audioBuffer.sampleRate;
  const length = audioBuffer.length;
  const channels = audioBuffer.numberOfChannels;
  if (!ctx || !sampleRate || length <= 0 || channels <= 0) {
    return { buffer: audioBuffer, trimmedStartMs: 0 };
  }

  let scanSamples: Float32Array;
  if (channels === 1) {
    scanSamples = audioBuffer.getChannelData(0);
  } else {
    scanSamples = new Float32Array(length);
    for (let ch = 0; ch < channels; ch++) {
      const chData = audioBuffer.getChannelData(ch);
      for (let i = 0; i < length; i++) {
        const abs = Math.abs(chData[i]);
        if (abs > scanSamples[i]) scanSamples[i] = abs;
      }
    }
  }

  const { startSample, endSample } = computeTrimmedSampleBounds(scanSamples, sampleRate);
  const keptSamples = endSample - startSample;
  const removedTailMs = ((length - endSample) / sampleRate) * 1000;
  const keptMs = (keptSamples / sampleRate) * 1000;

  if (removedTailMs <= 120 || keptMs < 80 || keptSamples >= length) {
    return { buffer: audioBuffer, trimmedStartMs: 0 };
  }

  try {
    const trimmed = ctx.createBuffer(channels, keptSamples, sampleRate);
    for (let ch = 0; ch < channels; ch++) {
      trimmed.getChannelData(ch).set(audioBuffer.getChannelData(ch).subarray(startSample, endSample));
    }
    return {
      buffer: trimmed,
      trimmedStartMs: Math.round((startSample / sampleRate) * 1000),
    };
  } catch {
    return { buffer: audioBuffer, trimmedStartMs: 0 };
  }
}

/**
 * Trims >120ms trailing dead silence from decoded audio buffers while preserving
 * >=80ms of playable speech across mono and multi-channel buffers.
 */
export function trimAudioBuffer(ctx: AudioContext, audioBuffer: AudioBuffer): AudioBuffer {
  return trimAudioBufferWithMeta(ctx, audioBuffer).buffer;
}

function storeDecodedBundle(url: string, bundle: DecodedExpressiveBundle) {
  if (decodedBundleMap.size >= 28) {
    const oldestKey = decodedBundleMap.keys().next().value;
    if (oldestKey) {
      const oldBundle = decodedBundleMap.get(oldestKey);
      if (oldBundle?.blobUrl.startsWith("blob:") && sharedAudio?.src !== oldBundle.blobUrl) {
        try {
          URL.revokeObjectURL(oldBundle.blobUrl);
        } catch {}
      }
      decodedBundleMap.delete(oldestKey);
    }
  }
  decodedBundleMap.set(url, bundle);
}

/**
 * Fetches audio ONCE via CacheStorage/fetch and returns a local ObjectURL + Blob,
 * eliminating duplicate fetch + HTMLAudio media requests and never aborting in-flight cacheable fetches.
 */
async function resolveAudioPayload(audioUrl: string): Promise<ResolvedAudioEntry> {
  const memHit = preloadedSrcMap.get(audioUrl);
  if (memHit) {
    return {
      src: memHit,
      blob: cachedBlobMap.get(audioUrl),
      provider: cachedProviderMap.get(audioUrl) || "edge",
    };
  }

  const existingInFlight = inFlightSrcFetches.get(audioUrl);
  if (existingInFlight) return existingInFlight;

  const task = (async (): Promise<ResolvedAudioEntry> => {
    try {
      const hasCaches = typeof window !== "undefined" && "caches" in window;
      const cache = hasCaches ? await caches.open(AUDIO_CACHE_NAME).catch(() => null) : null;

      if (cache) {
        const cached = await cache.match(audioUrl);
        const cachedProvider = cached?.headers.get("X-TTS-Provider") || "edge";
        if (cached && cached.ok && cachedProvider !== "google-fallback") {
          const blob = await cached.blob();
          if (blob.size > 0) {
            const objUrl = URL.createObjectURL(blob);
            storePreloadedSrc(audioUrl, objUrl, blob, cachedProvider);
            return { src: objUrl, blob, provider: cachedProvider };
          }
        }
      }

      const res = await fetch(audioUrl, { headers: buildTtsRequestHeaders() });
      if (!res.ok) return { src: audioUrl, provider: "error" };

      const provider = res.headers.get("X-TTS-Provider") || "edge";
      lastResolvedProvider = provider;
      if (cache && provider !== "google-fallback") {
        cache.put(audioUrl, res.clone()).catch(() => {});
      }

      const blob = await res.blob();
      if (blob.size > 0) {
        if (provider === "google-fallback") {
          return { src: audioUrl, blob, provider };
        }
        const objUrl = URL.createObjectURL(blob);
        storePreloadedSrc(audioUrl, objUrl, blob, provider);
        return { src: objUrl, blob, provider };
      }
      return { src: audioUrl, provider };
    } catch {
      return { src: audioUrl, provider: "error" };
    } finally {
      inFlightSrcFetches.delete(audioUrl);
    }
  })();

  inFlightSrcFetches.set(audioUrl, task);
  return task;
}

async function resolveAudioSource(audioUrl: string): Promise<string> {
  const entry = await resolveAudioPayload(audioUrl);
  return entry.src;
}

function getServerRatePercent(speed?: number): number {
  if (speed === undefined || Number.isNaN(speed)) return 0;
  if (speed <= 0.35) return -35;
  if (speed <= 0.55) return -24;
  if (speed <= 0.78) return -14;
  if (speed < 0.92) return -6;
  if (speed >= 1.2) return 16;
  if (speed >= 1.02) return 6;
  return 0;
}

/**
 * Returns 1.0 whenever server-side rate adjustment is already active so desktop
 * browsers never apply a second granular speed-warp on top of Neural TTS output.
 */
export function computeClientPlaybackRate(rawRate?: number, serverPct?: number): number {
  const resolvedServerPct = serverPct ?? getServerRatePercent(rawRate);
  if (resolvedServerPct !== 0) return 1.0;
  if (rawRate === undefined || !Number.isFinite(rawRate) || rawRate <= 0) return 1.0;
  if (Math.abs(rawRate - 1.0) < 0.001) return 1.0;
  return Math.max(0.75, Math.min(1.25, rawRate));
}

export function getTtsAudioUrl(text: string, options?: SafeSpeakOptions): string {
  const targetLang = options?.lang || "bn-BD";
  const voiceQuery = options?.voice ? `&voice=${encodeURIComponent(options.voice)}` : "";
  const ratePct = getServerRatePercent(options?.rate);
  const rateQuery =
    options?.rateDeltaPct !== undefined
      ? `&rateDelta=${encodeURIComponent(String(Math.round(options.rateDeltaPct)))}`
      : options?.rate !== undefined
      ? `&rate=${encodeURIComponent(`${ratePct >= 0 ? "+" : ""}${ratePct}%`)}`
      : "";
  const pitchQuery =
    options?.pitchDeltaHz !== undefined
      ? `&pitchDelta=${encodeURIComponent(String(Math.round(options.pitchDeltaHz)))}`
      : options?.pitch
      ? `&pitch=${encodeURIComponent(options.pitch > 1 ? "+3Hz" : "+0Hz")}`
      : "";
  const volumeQuery =
    options?.volumePct !== undefined
      ? `&volume=${encodeURIComponent(`${options.volumePct >= 0 ? "+" : ""}${Math.round(options.volumePct)}%`)}`
      : "";
  const assetKeyQuery = options?.assetKey?.trim()
    ? `&assetKey=${encodeURIComponent(options.assetKey.trim())}`
    : "";
  const cfg = getTtsProviderConfig();
  const tierTag =
    cfg.tierMode !== "auto" ? `&tier=${encodeURIComponent(cfg.tierMode)}` : "";

  return `/api/tts?text=${encodeURIComponent(text.trim())}&lang=${encodeURIComponent(
    targetLang
  )}${voiceQuery}${rateQuery}${pitchQuery}${volumeQuery}${assetKeyQuery}${tierTag}`;
}

export function getExpressiveBundleUrl(segment: ExpressiveSegment): string {
  const base = getTtsAudioUrl(segment.text, {
    lang: segment.lang,
    voice: segment.voice,
    pitchDeltaHz: segment.pitchDeltaHz,
    rateDeltaPct: segment.rateDeltaPct,
    volumePct: segment.volumePct,
    assetKey: segment.assetKey,
  });
  const moodTag = segment.mood ? `&mood=${encodeURIComponent(segment.mood)}` : "";
  return `${base}${moodTag}&format=bundle`;
}

export function peekDecodedExpressiveBundle(
  segment: ExpressiveSegment
): DecodedExpressiveBundle | null {
  if (typeof window === "undefined" || !segment?.text?.trim()) return null;
  const url = getExpressiveBundleUrl(segment);
  return decodedBundleMap.get(url) ?? null;
}

function base64ToUint8Array(base64: string): Uint8Array {
  const binary = atob(base64);
  const len = binary.length;
  const bytes = new Uint8Array(len);
  for (let i = 0; i < len; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return bytes;
}

async function fetchExpressiveBundle(segment: ExpressiveSegment): Promise<DecodedExpressiveBundle> {
  const url = getExpressiveBundleUrl(segment);
  const memHit = decodedBundleMap.get(url);
  if (memHit) return memHit;

  const existing = inFlightBundleFetches.get(url);
  if (existing) return existing;

  const task = (async () => {
    try {
      const hasCaches = typeof window !== "undefined" && "caches" in window;
      const cache = hasCaches ? await caches.open(BUNDLE_CACHE_NAME).catch(() => null) : null;

      let res: Response | null = null;
      let fromCache = false;
      if (cache) {
        const cached = await cache.match(url);
        if (cached && cached.ok && cached.headers.get("X-TTS-Provider") !== "google-fallback") {
          res = cached;
          fromCache = true;
        }
      }

      if (!res) {
        const fetchSignal =
          typeof AbortSignal !== "undefined" && typeof AbortSignal.timeout === "function"
            ? AbortSignal.timeout(25000)
            : undefined;
        res = await fetch(url, {
          headers: buildTtsRequestHeaders(),
          ...(fetchSignal ? { signal: fetchSignal } : {}),
        });
        if (!res.ok) {
          throw new Error(`TTS bundle HTTP ${res.status}`);
        }
      }

      const headerProvider = res.headers.get("X-TTS-Provider");
      const fallbackReason = res.headers.get("X-TTS-Fallback-Reason") || undefined;
      const cacheClone =
        !fromCache && cache && headerProvider !== "google-fallback" ? res.clone() : null;

      const data = (await res.json()) as {
        audioBase64: string;
        contentType?: string;
        words?: ServerWordTiming[];
        durationMs?: number;
        provider?: string;
      };

      const resolvedProvider = headerProvider || data.provider || "edge";
      lastResolvedProvider = resolvedProvider;

      if (cache && cacheClone && resolvedProvider !== "google-fallback") {
        cache.put(url, cacheClone).catch(() => {});
      }

      const bytes = base64ToUint8Array(data.audioBase64);
      const blob = new Blob([bytes.buffer as ArrayBuffer], {
        type: data.contentType || "audio/mpeg",
      });

      let audioBuffer: AudioBuffer | null = null;
      let trimmedStartMs = 0;
      const ctx = studioAcoustics.getContext();
      if (ctx) {
        let decodeTimer: ReturnType<typeof setTimeout> | null = null;
        try {
          const decodedInput = new Uint8Array(bytes.byteLength);
          decodedInput.set(bytes);
          const rawAudioBuffer = await Promise.race([
            ctx.decodeAudioData(decodedInput.buffer),
            new Promise<never>((_, reject) => {
              decodeTimer = setTimeout(() => reject(new Error("decodeAudioData timeout")), 5000);
            }),
          ]);
          const trimmedMeta = trimAudioBufferWithMeta(ctx, rawAudioBuffer);
          audioBuffer = trimmedMeta.buffer;
          trimmedStartMs = trimmedMeta.trimmedStartMs;
        } catch {
          audioBuffer = null;
        } finally {
          if (decodeTimer) clearTimeout(decodeTimer);
        }
      }

      const blobUrl =
        !audioBuffer && resolvedProvider !== "google-fallback" ? URL.createObjectURL(blob) : "";

      const realDurationMs = audioBuffer
        ? Math.round(audioBuffer.duration * 1000)
        : data.durationMs || 1500;

      const rawWords = Array.isArray(data.words) ? data.words : [];
      const words =
        trimmedStartMs > 0 && rawWords.length > 0
          ? rawWords.map((w) => ({
              ...w,
              offsetMs: Math.max(0, w.offsetMs - trimmedStartMs),
            }))
          : rawWords;

      const bundle: DecodedExpressiveBundle = {
        audioBuffer,
        blobUrl,
        blob,
        words,
        durationMs: realDurationMs,
        provider: resolvedProvider,
        fallbackReason,
      };

      if (bundle.provider !== "google-fallback") {
        storeDecodedBundle(url, bundle);
      }
      return bundle;
    } finally {
      inFlightBundleFetches.delete(url);
    }
  })();

  inFlightBundleFetches.set(url, task);
  return task;
}

export function preloadSpeech(text: string, options?: SafeSpeakOptions) {
  if (typeof window === "undefined" || !text || !text.trim()) return;
  const audioUrl = getTtsAudioUrl(text, options);
  if (preloadedSrcMap.has(audioUrl)) return;
  resolveAudioSource(audioUrl).catch(() => {});
}

export function preloadExpressiveSegment(segment: ExpressiveSegment) {
  if (typeof window === "undefined" || !segment.text.trim()) return;
  const url = getExpressiveBundleUrl(segment);
  if (decodedBundleMap.has(url)) return;
  fetchExpressiveBundle(segment).catch(() => {});
}

function stopRafWordTracker() {
  if (rafSyncId !== null && typeof cancelAnimationFrame !== "undefined") {
    cancelAnimationFrame(rafSyncId);
    rafSyncId = null;
  }
}

export function isSpeechPaused(): boolean {
  return pausedSnapshot !== null;
}

export function cancelLookaheadSpeech() {
  if (scheduledNextPlayback) {
    scheduledNextPlayback.cancel();
    scheduledNextPlayback = null;
  }
}

function clearFallbackSynthesisTimers() {
  if (fallbackWordTimer) {
    clearTimeout(fallbackWordTimer);
    fallbackWordTimer = null;
  }
  if (fallbackStartWatchdog) {
    clearTimeout(fallbackStartWatchdog);
    fallbackStartWatchdog = null;
  }
}

async function ensureRunningAudioContext(ctx: AudioContext | null): Promise<boolean> {
  if (!ctx) return false;
  if (ctx.state !== "suspended") return true;
  try {
    await Promise.race([
      ctx.resume(),
      new Promise<void>((resolve) => setTimeout(resolve, 250)),
    ]);
  } catch {}
  return ctx.state !== "suspended";
}

export function stopSpeech(options?: { preserveBgm?: boolean; preservePaused?: boolean }) {
  activeRequestId++;
  stopRafWordTracker();
  clearFallbackSynthesisTimers();

  if (activeExpressiveCancel) {
    const cancelCb = activeExpressiveCancel;
    activeExpressiveCancel = null;
    try {
      cancelCb();
    } catch {}
  }

  if (!options?.preservePaused) {
    pausedSnapshot = null;
  }

  if (watchdogTimer) {
    clearTimeout(watchdogTimer);
    watchdogTimer = null;
  }

  if (activeBufferPlayback) {
    activeBufferPlayback.cancel();
    activeBufferPlayback = null;
  }

  if (scheduledNextPlayback) {
    scheduledNextPlayback.cancel();
    scheduledNextPlayback = null;
  }

  if (!options?.preserveBgm) {
    try {
      bgmEngine.stopBgm();
    } catch {}
  }

  if (activeAudio) {
    activeAudio.onplaying = null;
    activeAudio.onended = null;
    activeAudio.onerror = null;
    try {
      activeAudio.pause();
      activeAudio.currentTime = 0;
    } catch {}
    activeAudio = null;
  }
  revokeActiveTempAudioUrl();

  if (typeof window !== "undefined" && "speechSynthesis" in window) {
    try {
      if (window.speechSynthesis.speaking || window.speechSynthesis.paused) {
        window.speechSynthesis.cancel();
      }
    } catch {}
  }
}

export interface ScheduledWordEvent {
  offsetMs: number;
  lineIndex: number;
  wordIndex: number;
}

export function alignWordTimingsToTargets(
  words: ServerWordTiming[],
  targets: WordTarget[],
  totalDurationMs: number
): ScheduledWordEvent[] {
  if (targets.length === 0) return [];

  // Exact or fallback distribution based on REAL decoded audio duration & punctuation pause weights
  if (words.length === 0) {
    const weights = targets.map((t) => Math.max(2, computeTokenWeight(t.displayWord)));
    const sum = weights.reduce((a, b) => a + b, 0) || 1;
    let cursorMs = 0;
    return targets.map((target, idx) => {
      const event: ScheduledWordEvent = {
        offsetMs: Math.round(cursorMs),
        lineIndex: target.lineIndex,
        wordIndex: target.wordIndex,
      };
      cursorMs += (weights[idx] / sum) * totalDurationMs;
      return event;
    });
  }

  // Filter empty punctuation-only timing entries
  const validWords = words.filter((w) => normalizeTokenForMatch(w.text).length > 0);
  if (validWords.length === 0) {
    return alignWordTimingsToTargets([], targets, totalDurationMs);
  }

  if (validWords.length === targets.length) {
    return validWords.map((w, idx) => ({
      offsetMs: w.offsetMs,
      lineIndex: targets[idx].lineIndex,
      wordIndex: targets[idx].wordIndex,
    }));
  }

  // Greedy monotonic alignment handling compound hyphens or split quotes
  const events: ScheduledWordEvent[] = [];
  let tIdx = 0;

  for (let wIdx = 0; wIdx < validWords.length && tIdx < targets.length; wIdx++) {
    const wNorm = normalizeTokenForMatch(validWords[wIdx].text);
    const currTarget = targets[tIdx];

    events.push({
      offsetMs: validWords[wIdx].offsetMs,
      lineIndex: currTarget.lineIndex,
      wordIndex: currTarget.wordIndex,
    });

    // Check if next target aligns better than staying on current hyphenated word
    const nextW = validWords[wIdx + 1];
    if (
      currTarget.normalized.length > wNorm.length &&
      currTarget.normalized.startsWith(wNorm) &&
      nextW
    ) {
      const nextNorm = normalizeTokenForMatch(nextW.text);
      if (nextNorm && currTarget.normalized.includes(nextNorm)) {
        // Stay on current target for the second half of a split hyphenated compound
        continue;
      }
    }

    // Also look ahead 1 target if Edge merged two words or skipped a tiny particle
    if (tIdx + 1 < targets.length && nextW) {
      const nextWordNorm = normalizeTokenForMatch(nextW.text);
      const afterNextTarget = targets[tIdx + 2];
      if (
        afterNextTarget &&
        nextWordNorm &&
        afterNextTarget.normalized === nextWordNorm &&
        targets[tIdx + 1].normalized !== nextWordNorm
      ) {
        tIdx += 2;
        continue;
      }
    }

    tIdx = Math.min(targets.length - 1, tIdx + 1);
  }

  // Ensure every tail UI target gets highlighted smoothly if words ended early
  if (tIdx < targets.length - 1 && events.length > 0) {
    const lastOffset = events[events.length - 1].offsetMs;
    const remainingTargets = targets.length - 1 - tIdx;
    const spanMs = Math.max(120, totalDurationMs - lastOffset);
    for (let k = 1; k <= remainingTargets; k++) {
      events.push({
        offsetMs: Math.round(lastOffset + (k / (remainingTargets + 1)) * spanMs),
        lineIndex: targets[tIdx + k].lineIndex,
        wordIndex: targets[tIdx + k].wordIndex,
      });
    }
  }

  return events;
}

function startBufferSegmentPlayback(
  segment: ExpressiveSegment,
  bundle: DecodedExpressiveBundle,
  offsetMs: number,
  currentReqId: number,
  callbacks: ExpressivePlaybackCallbacks,
  options?: { scheduleAtCtxTime?: number }
): boolean {
  const ctx = studioAcoustics.getContext();
  const audioBuffer = bundle.audioBuffer;
  if (!ctx || !audioBuffer) return false;

  if (ctx.state === "suspended") {
    ctx.resume().catch(() => {});
    if (ctx.state === "suspended") {
      return false;
    }
  }

  const dest = studioAcoustics.getVoiceInputNode() || ctx.destination;
  const gainNode = ctx.createGain();
  const source = ctx.createBufferSource();
  source.buffer = audioBuffer;
  source.connect(gainNode);
  gainNode.connect(dest);

  const offsetSec = Math.max(0, Math.min(audioBuffer.duration - 0.02, offsetMs / 1000));
  const remainingSec = Math.max(0.02, audioBuffer.duration - offsetSec);
  const now = ctx.currentTime;
  const requestedStart = options?.scheduleAtCtxTime ?? callbacks.scheduleAtCtxTime;
  const startTimeCtx =
    requestedStart !== undefined && Number.isFinite(requestedStart) && requestedStart > now
      ? requestedStart
      : now;
  const isFutureSchedule = startTimeCtx > now + 0.002;
  const startCtxTime = startTimeCtx - offsetSec;
  const endCtxTime = startTimeCtx + remainingSec;

  // 10ms silky fade-in & fade-out prevents digital clicks between stitched segments
  gainNode.gain.setValueAtTime(0.001, startTimeCtx);
  gainNode.gain.linearRampToValueAtTime(1.0, startTimeCtx + Math.min(0.012, remainingSec * 0.4));
  if (remainingSec > 0.03) {
    gainNode.gain.setValueAtTime(1.0, startTimeCtx + remainingSec - 0.014);
    gainNode.gain.linearRampToValueAtTime(0.001, startTimeCtx + remainingSec);
  }

  const totalDurationMs = Math.round(audioBuffer.duration * 1000);
  const wordEvents = alignWordTimingsToTargets(bundle.words, segment.wordTargets, totalDurationMs);

  let cancelledOrPaused = false;
  let started = false;
  let preEndFired = false;
  let localRafId: number | null = null;
  let startTimer: ReturnType<typeof setTimeout> | null = null;
  let preEndTimer: ReturnType<typeof setTimeout> | null = null;

  const clearLocalTimers = () => {
    if (localRafId !== null && typeof cancelAnimationFrame !== "undefined") {
      cancelAnimationFrame(localRafId);
      localRafId = null;
    }
    if (startTimer) {
      clearTimeout(startTimer);
      startTimer = null;
    }
    if (preEndTimer) {
      clearTimeout(preEndTimer);
      preEndTimer = null;
    }
  };

  const cancel = () => {
    cancelledOrPaused = true;
    clearLocalTimers();
    try {
      source.onended = null;
      source.stop();
      source.disconnect();
      gainNode.disconnect();
    } catch {}
  };

  const playback: ActiveBufferPlayback = {
    reqId: currentReqId,
    source,
    gain: gainNode,
    cancel,
    getElapsedMs: () => Math.max(0, (ctx.currentTime - startCtxTime) * 1000),
    segment,
    bundle,
    callbacks,
  };

  let lastEmittedKey = "";
  let eventIdx = 0;
  // Advance cursor if resuming from an offset
  while (eventIdx + 1 < wordEvents.length && wordEvents[eventIdx + 1].offsetMs <= offsetMs + 45) {
    eventIdx++;
  }

  const tickWordSync = () => {
    if (cancelledOrPaused || activeRequestId !== currentReqId) return;
    const elapsedMs = (ctx.currentTime - startCtxTime) * 1000;
    if (elapsedMs < 0) {
      if (typeof requestAnimationFrame !== "undefined") {
        localRafId = requestAnimationFrame(tickWordSync);
      }
      return;
    }

    while (eventIdx + 1 < wordEvents.length && wordEvents[eventIdx + 1].offsetMs <= elapsedMs + 45) {
      eventIdx++;
    }

    const activeEvt = wordEvents[eventIdx];
    if (activeEvt) {
      const key = `${activeEvt.lineIndex}:${activeEvt.wordIndex}`;
      if (key !== lastEmittedKey) {
        lastEmittedKey = key;
        callbacks.onWordHighlight?.(activeEvt.lineIndex, activeEvt.wordIndex);
      }
    }

    if (typeof requestAnimationFrame !== "undefined") {
      localRafId = requestAnimationFrame(tickWordSync);
    }
  };

  const beginStartedPhase = () => {
    if (started || cancelledOrPaused || activeRequestId !== currentReqId) return;
    started = true;
    if (scheduledNextPlayback === playback) {
      scheduledNextPlayback = null;
    }
    activeBufferPlayback = playback;
    pausedSnapshot = null;

    callbacks.onProviderResolved?.(bundle.provider, bundle.fallbackReason);
    callbacks.onStart?.(totalDurationMs);

    const firstEvt = wordEvents[eventIdx];
    if (firstEvt) {
      lastEmittedKey = `${firstEvt.lineIndex}:${firstEvt.wordIndex}`;
      callbacks.onWordHighlight?.(firstEvt.lineIndex, firstEvt.wordIndex);
    }

    if (callbacks.onPreEndSchedule) {
      const remainingMsNow = Math.max(0, (endCtxTime - ctx.currentTime) * 1000);
      const leadMs = Math.min(250, Math.max(30, remainingMsNow * 0.4));
      const delayMs = Math.max(0, Math.round(remainingMsNow - leadMs));
      preEndTimer = setTimeout(() => {
        if (cancelledOrPaused || activeRequestId !== currentReqId || preEndFired) return;
        preEndFired = true;
        callbacks.onPreEndSchedule?.(endCtxTime);
      }, delayMs);
    }

    if (typeof requestAnimationFrame !== "undefined") {
      localRafId = requestAnimationFrame(tickWordSync);
    }
  };

  source.onended = () => {
    if (cancelledOrPaused || activeRequestId !== currentReqId) return;
    if (!started) {
      beginStartedPhase();
    }
    clearLocalTimers();
    if (activeBufferPlayback === playback) {
      activeBufferPlayback = null;
    }
    if (scheduledNextPlayback === playback) {
      scheduledNextPlayback = null;
    }
    try {
      source.disconnect();
      gainNode.disconnect();
    } catch {}
    if (activeExpressiveCancel === callbacks.onCancel) {
      activeExpressiveCancel = null;
    }
    callbacks.onEnd?.();
  };

  if (isFutureSchedule) {
    scheduledNextPlayback = playback;
    try {
      source.start(startTimeCtx, offsetSec);
    } catch {
      if (scheduledNextPlayback === playback) {
        scheduledNextPlayback = null;
      }
      cancel();
      return false;
    }

    const waitUntilStart = () => {
      if (cancelledOrPaused || activeRequestId !== currentReqId || started) return;
      const remainingMs = (startTimeCtx - ctx.currentTime) * 1000;
      if (remainingMs <= 0) {
        beginStartedPhase();
        return;
      }
      if (remainingMs <= 32 && typeof requestAnimationFrame !== "undefined") {
        localRafId = requestAnimationFrame(waitUntilStart);
      } else {
        const wakeDelay =
          typeof requestAnimationFrame !== "undefined"
            ? Math.max(4, Math.round(remainingMs - 16))
            : Math.max(4, Math.ceil(remainingMs));
        startTimer = setTimeout(waitUntilStart, wakeDelay);
      }
    };
    waitUntilStart();
  } else {
    try {
      source.start(startTimeCtx, offsetSec);
    } catch {
      if (activeBufferPlayback === playback) {
        activeBufferPlayback = null;
      }
      if (scheduledNextPlayback === playback) {
        scheduledNextPlayback = null;
      }
      cancel();
      return false;
    }
    beginStartedPhase();
  }

  return true;
}

/**
 * Plays a pre-analyzed ExpressiveSegment via Web Audio AudioBuffer with exact millisecond
 * WordBoundary karaoke callbacks. Falls back cleanly to HTMLAudioElement or Browser TTS if needed.
 */
export function playExpressiveSegment(
  segment: ExpressiveSegment,
  callbacks: ExpressivePlaybackCallbacks,
  options?: { scheduleAtCtxTime?: number }
) {
  if (typeof window === "undefined" || !segment.text.trim()) return;

  const targetStartCtxTime = options?.scheduleAtCtxTime ?? callbacks.scheduleAtCtxTime;
  const ctx = studioAcoustics.getContext();
  const isLookaheadFuture =
    targetStartCtxTime !== undefined &&
    Number.isFinite(targetStartCtxTime) &&
    ctx !== null &&
    targetStartCtxTime > ctx.currentTime + 0.002;

  const fallbackRate = Math.max(0.5, Math.min(1.25, 1 + segment.rateDeltaPct / 100));
  const fallbackOptions = {
    ...callbacks,
    wordTargets: segment.wordTargets,
  };

  const playBundleSync = (
    bundle: DecodedExpressiveBundle,
    currentReqId: number,
    scheduleCtxTime?: number
  ) => {
    if (activeRequestId !== currentReqId) return;

    const startedWebAudio = startBufferSegmentPlayback(
      segment,
      bundle,
      0,
      currentReqId,
      callbacks,
      scheduleCtxTime !== undefined ? { scheduleAtCtxTime: scheduleCtxTime } : undefined
    );
    if (startedWebAudio) return;

    callbacks.onProviderResolved?.(bundle.provider, bundle.fallbackReason);

    // Clean HTMLAudio fallback path using the same exact WordBoundary timings!
    const audio = getSharedAudio();
    if (!audio) {
      fallbackBrowserSynthesis(segment.text, segment.lang, fallbackRate, currentReqId, fallbackOptions);
      return;
    }

    let wordEvents = alignWordTimingsToTargets(
      bundle.words,
      segment.wordTargets,
      bundle.durationMs
    );
    let eventIdx = 0;
    let lastKey = "";

    const syncHtmlAudio = () => {
      if (activeRequestId !== currentReqId || !activeAudio || activeAudio.paused) return;
      const elapsedMs = activeAudio.currentTime * 1000;
      while (eventIdx + 1 < wordEvents.length && wordEvents[eventIdx + 1].offsetMs <= elapsedMs + 45) {
        eventIdx++;
      }
      const evt = wordEvents[eventIdx];
      if (evt) {
        const key = `${evt.lineIndex}:${evt.wordIndex}`;
        if (key !== lastKey) {
          lastKey = key;
          callbacks.onWordHighlight?.(evt.lineIndex, evt.wordIndex);
        }
      }
      if (typeof requestAnimationFrame !== "undefined") {
        rafSyncId = requestAnimationFrame(syncHtmlAudio);
      }
    };

    let targetBlobUrl = bundle.blobUrl;
    let tempBundleBlobUrl: string | null = null;
    if (!targetBlobUrl && bundle.blob) {
      try {
        targetBlobUrl = URL.createObjectURL(bundle.blob);
        if (bundle.provider === "google-fallback") {
          tempBundleBlobUrl = targetBlobUrl;
        } else {
          bundle.blobUrl = targetBlobUrl;
        }
      } catch {}
    } else if (bundle.provider === "google-fallback" && targetBlobUrl.startsWith("blob:")) {
      tempBundleBlobUrl = targetBlobUrl;
    }

    if (!targetBlobUrl) {
      fallbackBrowserSynthesis(segment.text, segment.lang, fallbackRate, currentReqId, fallbackOptions);
      return;
    }

    revokeActiveTempAudioUrl();
    if (tempBundleBlobUrl) {
      activeTempAudioUrl = tempBundleBlobUrl;
    }

    const cleanupBundleTempUrl = () => {
      if (!tempBundleBlobUrl) return;
      if (activeTempAudioUrl === tempBundleBlobUrl) {
        activeTempAudioUrl = null;
      }
      revokeBlobUrl(tempBundleBlobUrl);
      tempBundleBlobUrl = null;
    };

    let htmlAudioStarted = false;
    const clearHtmlWatchdog = () => {
      if (watchdogTimer) {
        clearTimeout(watchdogTimer);
        watchdogTimer = null;
      }
    };
    const clearActiveCancel = () => {
      if (activeExpressiveCancel === callbacks.onCancel) {
        activeExpressiveCancel = null;
      }
    };

    audio.onplaying = null;
    audio.onended = null;
    audio.onerror = null;
    audio.src = targetBlobUrl;
    audio.playbackRate = 1.0;
    activeAudio = audio;

    try {
      studioAcoustics.attachAudio(audio);
    } catch {}

    clearHtmlWatchdog();
    watchdogTimer = setTimeout(() => {
      if (htmlAudioStarted || activeRequestId !== currentReqId) return;
      stopRafWordTracker();
      activeAudio = null;
      cleanupBundleTempUrl();
      try {
        audio.pause();
      } catch {}
      fallbackBrowserSynthesis(segment.text, segment.lang, fallbackRate, currentReqId, fallbackOptions);
    }, 4000);

    audio.onplaying = () => {
      if (activeRequestId !== currentReqId) return;
      htmlAudioStarted = true;
      audioUnlocked = true;
      const realDurationMs =
        Number.isFinite(audio.duration) && audio.duration > 0
          ? Math.round(audio.duration * 1000)
          : bundle.durationMs;
      if (bundle.words.length === 0 && realDurationMs > 0) {
        wordEvents = alignWordTimingsToTargets([], segment.wordTargets, realDurationMs);
        eventIdx = 0;
        lastKey = "";
      }
      clearHtmlWatchdog();
      watchdogTimer = setTimeout(() => {
        if (activeRequestId !== currentReqId) return;
        stopRafWordTracker();
        activeAudio = null;
        cleanupBundleTempUrl();
        clearActiveCancel();
        callbacks.onEnd?.();
      }, Math.max(5000, realDurationMs + 4000));
      callbacks.onStart?.(realDurationMs);
      if (wordEvents[0]) {
        lastKey = `${wordEvents[0].lineIndex}:${wordEvents[0].wordIndex}`;
        callbacks.onWordHighlight?.(wordEvents[0].lineIndex, wordEvents[0].wordIndex);
      }
      if (typeof requestAnimationFrame !== "undefined") {
        rafSyncId = requestAnimationFrame(syncHtmlAudio);
      }
    };

    audio.onended = () => {
      if (activeRequestId !== currentReqId) return;
      clearHtmlWatchdog();
      stopRafWordTracker();
      activeAudio = null;
      cleanupBundleTempUrl();
      clearActiveCancel();
      callbacks.onEnd?.();
    };

    audio.onerror = () => {
      if (activeRequestId !== currentReqId) return;
      clearHtmlWatchdog();
      stopRafWordTracker();
      activeAudio = null;
      cleanupBundleTempUrl();
      fallbackBrowserSynthesis(segment.text, segment.lang, fallbackRate, currentReqId, fallbackOptions);
    };

    audio.play().catch((err) => {
      if (err?.name !== "AbortError" && activeRequestId === currentReqId) {
        clearHtmlWatchdog();
        activeAudio = null;
        cleanupBundleTempUrl();
        fallbackBrowserSynthesis(segment.text, segment.lang, fallbackRate, currentReqId, fallbackOptions);
      }
    });
  };

  const playBundle = (
    bundle: DecodedExpressiveBundle,
    currentReqId: number,
    scheduleCtxTime?: number
  ) => {
    if (activeRequestId !== currentReqId) return;
    const activeCtx = studioAcoustics.getContext();
    if (bundle.audioBuffer && activeCtx && activeCtx.state === "suspended") {
      ensureRunningAudioContext(activeCtx).then(() => {
        playBundleSync(bundle, currentReqId, scheduleCtxTime);
      });
      return;
    }
    playBundleSync(bundle, currentReqId, scheduleCtxTime);
  };

  if (isLookaheadFuture) {
    const preDecoded = peekDecodedExpressiveBundle(segment);
    if (preDecoded?.audioBuffer) {
      cancelLookaheadSpeech();
      playBundle(preDecoded, activeRequestId, targetStartCtxTime);
      return;
    }
    const currentReqId = activeRequestId;
    fetchExpressiveBundle(segment)
      .then((bundle) => {
        if (activeRequestId !== currentReqId) return;
        cancelLookaheadSpeech();
        playBundle(bundle, currentReqId, targetStartCtxTime);
      })
      .catch(() => {
        if (activeRequestId === currentReqId && !activeBufferPlayback) {
          fallbackBrowserSynthesis(segment.text, segment.lang, fallbackRate, currentReqId, fallbackOptions);
        }
      });
    return;
  }

  stopSpeech({ preserveBgm: true });
  activeExpressiveCancel = callbacks.onCancel ?? null;
  const currentReqId = activeRequestId;
  const cachedBundle = peekDecodedExpressiveBundle(segment);
  if (cachedBundle) {
    playBundle(cachedBundle, currentReqId);
    return;
  }

  fetchExpressiveBundle(segment)
    .then((bundle) => {
      playBundle(bundle, currentReqId);
    })
    .catch(() => {
      if (activeRequestId === currentReqId) {
        fallbackBrowserSynthesis(segment.text, segment.lang, fallbackRate, currentReqId, fallbackOptions);
      }
    });
}

/**
 * Pauses active expressive recitation while remembering exact millisecond position for clean resume.
 */
export function pauseSpeech(): boolean {
  if (
    activeBufferPlayback &&
    activeBufferPlayback.segment &&
    activeBufferPlayback.bundle &&
    activeBufferPlayback.callbacks
  ) {
    const snap: PausedPlaybackSnapshot = {
      segment: activeBufferPlayback.segment,
      bundle: activeBufferPlayback.bundle,
      offsetMs: activeBufferPlayback.getElapsedMs(),
      callbacks: activeBufferPlayback.callbacks,
    };
    activeBufferPlayback.cancel();
    activeBufferPlayback = null;
    cancelLookaheadSpeech();
    pausedSnapshot = snap;
    activeRequestId++;
    bgmEngine.duckBgm("idle");
    return true;
  }

  if (
    scheduledNextPlayback &&
    scheduledNextPlayback.segment &&
    scheduledNextPlayback.bundle &&
    scheduledNextPlayback.callbacks
  ) {
    const snap: PausedPlaybackSnapshot = {
      segment: scheduledNextPlayback.segment,
      bundle: scheduledNextPlayback.bundle,
      offsetMs: 0,
      callbacks: scheduledNextPlayback.callbacks,
    };
    scheduledNextPlayback.cancel();
    scheduledNextPlayback = null;
    pausedSnapshot = snap;
    activeRequestId++;
    bgmEngine.duckBgm("idle");
    return true;
  }

  if (activeAudio && !activeAudio.paused) {
    activeAudio.pause();
    stopRafWordTracker();
    bgmEngine.duckBgm("idle");
    return true;
  }

  return false;
}

/**
 * Resumes paused recitation from the exact millisecond position.
 */
export function resumeSpeech(): boolean {
  if (pausedSnapshot) {
    const snap = pausedSnapshot;
    pausedSnapshot = null;
    activeRequestId++;
    const reqId = activeRequestId;
    bgmEngine.duckBgm("speaking");
    return startBufferSegmentPlayback(
      snap.segment,
      snap.bundle,
      snap.offsetMs,
      reqId,
      snap.callbacks
    );
  }

  if (activeAudio && activeAudio.paused) {
    bgmEngine.duckBgm("speaking");
    activeAudio.play().catch(() => {});
    return true;
  }

  return false;
}

function mapCharIndexToWordTarget(text: string, charIndex: number, targets: WordTarget[]): WordTarget | null {
  if (targets.length === 0) return null;
  let count = 0;
  let inWord = false;
  const clamped = Math.max(0, Math.min(charIndex, text.length));
  for (let i = 0; i < clamped; i++) {
    const isSpace = /\s/.test(text[i]);
    if (!isSpace && !inWord) {
      inWord = true;
    } else if (isSpace && inWord) {
      inWord = false;
      count++;
    }
  }
  return targets[Math.min(count, targets.length - 1)] ?? targets[0];
}

function fallbackBrowserSynthesis(
  text: string,
  targetLang: string,
  safeRate: number,
  currentReqId: number,
  options?: {
    onStart?: (durationMs?: number) => void;
    onEnd?: () => void;
    onError?: () => void;
    onWordHighlight?: (lineIndex: number, wordIndex: number) => void;
    wordTargets?: WordTarget[];
    pitch?: number;
  }
) {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) {
    if (activeRequestId === currentReqId) options?.onError?.();
    return;
  }

  clearFallbackSynthesisTimers();

  try {
    const utterance = new SpeechSynthesisUtterance(text);
    const voices = window.speechSynthesis.getVoices() || [];

    let chosenVoice: SpeechSynthesisVoice | null = null;
    if (targetLang.startsWith("bn")) {
      chosenVoice =
        voices.find(
          (v) =>
            v.lang.toLowerCase().includes("bn") ||
            v.lang.toLowerCase().includes("bengali") ||
            v.name.toLowerCase().includes("bangla") ||
            v.name.toLowerCase().includes("bengali")
        ) || null;
    } else if (targetLang.toLowerCase().includes("in")) {
      chosenVoice =
        voices.find((v) => v.lang.toLowerCase().includes("en-in")) ||
        voices.find((v) => v.lang.startsWith("en-GB") || v.lang.startsWith("en-US")) ||
        voices.find((v) => v.lang.startsWith("en")) ||
        null;
    } else {
      chosenVoice =
        voices.find((v) => v.lang.startsWith("en-US") || v.lang.startsWith("en-GB")) ||
        voices.find((v) => v.lang.startsWith("en")) ||
        null;
    }

    if (chosenVoice) {
      utterance.voice = chosenVoice;
      utterance.lang = chosenVoice.lang;
    } else {
      utterance.lang = targetLang;
    }

    const clampedRate = Math.max(0.5, Math.min(1.5, safeRate || 0.9));
    utterance.rate = clampedRate;
    if (options?.pitch) utterance.pitch = options.pitch;

    const wordTargets = options?.wordTargets ?? [];
    let started = false;
    let settled = false;
    let boundaryFired = false;

    const startWeightedFallbackPacer = () => {
      if (wordTargets.length === 0 || !options?.onWordHighlight) return;
      const weights = wordTargets.map((t) => Math.max(2, computeTokenWeight(t.displayWord)));
      const totalWeight = weights.reduce((a, b) => a + b, 0) || 1;
      const estimatedTotalMs = Math.max(
        900,
        Math.round((text.length * 72) / clampedRate)
      );

      let idx = 0;
      const scheduleNext = () => {
        if (settled || boundaryFired || activeRequestId !== currentReqId) return;
        const target = wordTargets[idx];
        if (target) {
          options.onWordHighlight?.(target.lineIndex, target.wordIndex);
        }
        if (idx + 1 >= wordTargets.length) return;
        const stepMs = Math.max(
          140,
          Math.round((weights[idx] / totalWeight) * estimatedTotalMs)
        );
        idx++;
        fallbackWordTimer = setTimeout(scheduleNext, stepMs);
      };
      scheduleNext();
    };

    utterance.onboundary = (event) => {
      if (settled || activeRequestId !== currentReqId) return;
      if (event.name === "word" && wordTargets.length > 0 && options?.onWordHighlight) {
        boundaryFired = true;
        if (fallbackWordTimer) {
          clearTimeout(fallbackWordTimer);
          fallbackWordTimer = null;
        }
        const target = mapCharIndexToWordTarget(text, event.charIndex, wordTargets);
        if (target) {
          options.onWordHighlight(target.lineIndex, target.wordIndex);
        }
      }
    };

    utterance.onstart = () => {
      if (settled || activeRequestId !== currentReqId) return;
      started = true;
      if (fallbackStartWatchdog) {
        clearTimeout(fallbackStartWatchdog);
        fallbackStartWatchdog = null;
      }
      options?.onStart?.();
      startWeightedFallbackPacer();
    };

    utterance.onend = () => {
      if (settled || activeRequestId !== currentReqId) return;
      settled = true;
      clearFallbackSynthesisTimers();
      options?.onEnd?.();
    };

    utterance.onerror = () => {
      if (settled || activeRequestId !== currentReqId) return;
      settled = true;
      clearFallbackSynthesisTimers();
      options?.onError?.();
    };

    // Guard against browsers without a matching TTS voice (e.g. headless/Linux lacking bn-BD)
    // where speechSynthesis.speak() hangs silently without firing onstart or onerror.
    fallbackStartWatchdog = setTimeout(() => {
      if (started || settled || activeRequestId !== currentReqId) return;
      settled = true;
      clearFallbackSynthesisTimers();
      try {
        window.speechSynthesis.cancel();
      } catch {}
      if (options?.onError) {
        options.onError();
      } else {
        options?.onEnd?.();
      }
    }, 3000);

    window.speechSynthesis.speak(utterance);
  } catch {
    clearFallbackSynthesisTimers();
    if (activeRequestId === currentReqId) {
      options?.onError?.();
    }
  }
}

/**
 * Legacy single-string speech entrypoint used across Bornomala, Quiz, BookReader, and Preview buttons.
 * Uses single-fetch resolved audio decoded through Web Audio with silence trim + de-click ramps,
 * falling back seamlessly to shared HTMLAudioElement and Browser SpeechSynthesis.
 */
export function safeSpeak(text: string, options?: SafeSpeakOptions) {
  if (typeof window === "undefined" || !text.trim()) return;

  const targetLang = options?.lang || "bn-BD";
  const rawRate = options?.rate ?? 0.88;
  const isMobile = isMobileBrowser();
  const serverPct =
    options?.rateDeltaPct !== undefined
      ? Math.round(options.rateDeltaPct)
      : getServerRatePercent(options?.rate);
  const clientPlaybackRate = isMobile ? 1.0 : computeClientPlaybackRate(options?.rate, serverPct);
  const fallbackRate = isMobile ? Math.max(0.7, rawRate) : rawRate;

  stopSpeech({ preserveBgm: true });
  const currentReqId = activeRequestId;

  const rateFactor = rawRate < 0.75 ? 1.6 : 1.1;
  const adaptiveTimeout = Math.max(18000, Math.min(32000, Math.round(text.length * 240 * rateFactor)));
  let watchdogExtensions = 0;

  const scheduleWatchdog = (delayMs: number) => {
    if (watchdogTimer) {
      clearTimeout(watchdogTimer);
    }
    watchdogTimer = setTimeout(() => {
      if (activeRequestId !== currentReqId) return;
      if (activeBufferPlayback && activeBufferPlayback.reqId === currentReqId && watchdogExtensions < 2) {
        const bufDurMs = Math.round((activeBufferPlayback.source.buffer?.duration || 0) * 1000);
        const expectedWallDurMs = Math.round(bufDurMs / Math.max(0.25, clientPlaybackRate));
        const elapsed = activeBufferPlayback.getElapsedMs();
        if (expectedWallDurMs > elapsed) {
          watchdogExtensions++;
          const remainingMs = Math.ceil(expectedWallDurMs - elapsed) + 2500;
          scheduleWatchdog(Math.min(20000, remainingMs));
          return;
        }
      }
      if (
        activeAudio &&
        !activeAudio.paused &&
        !activeAudio.ended &&
        activeAudio.readyState >= 3 &&
        activeAudio.currentTime > 0 &&
        watchdogExtensions < 2
      ) {
        watchdogExtensions++;
        const remainingMs =
          isFinite(activeAudio.duration) && activeAudio.duration > activeAudio.currentTime
            ? Math.ceil(((activeAudio.duration - activeAudio.currentTime) * 1000) / clientPlaybackRate) + 2500
            : 8000;
        scheduleWatchdog(Math.min(20000, remainingMs));
        return;
      }
      stopSpeech({ preserveBgm: true });
      options?.onEnd?.();
    }, delayMs);
  };
  scheduleWatchdog(adaptiveTimeout);

  const audioUrl = getTtsAudioUrl(text, options);

  const playWithHtmlAudio = (targetSrc: string, tempFallbackBlob?: Blob) => {
    if (activeRequestId !== currentReqId) return;
    let tempObjUrl: string | null = null;
    const cleanupTempHtmlUrl = () => {
      if (!tempObjUrl) return;
      if (activeTempAudioUrl === tempObjUrl) {
        activeTempAudioUrl = null;
      }
      revokeBlobUrl(tempObjUrl);
      tempObjUrl = null;
    };

    try {
      const audio = getSharedAudio();
      if (!audio) {
        fallbackBrowserSynthesis(text, targetLang, fallbackRate, currentReqId, options);
        return;
      }

      revokeActiveTempAudioUrl();
      let resolvedSrc = targetSrc;
      if (tempFallbackBlob && tempFallbackBlob.size > 0) {
        try {
          tempObjUrl = URL.createObjectURL(tempFallbackBlob);
          resolvedSrc = tempObjUrl;
          activeTempAudioUrl = tempObjUrl;
        } catch {}
      }

      audio.onplaying = null;
      audio.onended = null;
      audio.onerror = null;
      audio.src = resolvedSrc;
      audio.defaultPlaybackRate = clientPlaybackRate;
      audio.playbackRate = clientPlaybackRate;
      activeAudio = audio;

      try {
        studioAcoustics.attachAudio(audio);
      } catch {}

      const triggerFallback = () => {
        if (activeRequestId !== currentReqId) return;
        audio.onplaying = null;
        audio.onended = null;
        audio.onerror = null;
        activeAudio = null;
        cleanupTempHtmlUrl();
        fallbackBrowserSynthesis(text, targetLang, fallbackRate, currentReqId, options);
      };

      audio.onplaying = () => {
        if (activeRequestId === currentReqId) {
          audioUnlocked = true;
          options?.onStart?.();
        }
      };

      audio.onended = () => {
        if (activeRequestId === currentReqId) {
          if (watchdogTimer) {
            clearTimeout(watchdogTimer);
            watchdogTimer = null;
          }
          activeAudio = null;
          cleanupTempHtmlUrl();
          options?.onEnd?.();
        }
      };

      audio.onerror = () => {
        if (activeRequestId !== currentReqId) return;
        if (audio.src.startsWith("blob:") && preloadedSrcMap.has(audioUrl)) {
          const badCachedSrc = preloadedSrcMap.get(audioUrl);
          preloadedSrcMap.delete(audioUrl);
          cachedBlobMap.delete(audioUrl);
          cachedProviderMap.delete(audioUrl);
          decodedSafeAudioMap.delete(audioUrl);
          audio.src = audioUrl;
          revokeBlobUrl(badCachedSrc);
          audio.defaultPlaybackRate = clientPlaybackRate;
          audio.playbackRate = clientPlaybackRate;
          audio.play().catch(triggerFallback);
          return;
        }
        triggerFallback();
      };

      const playPromise = audio.play();
      if (playPromise !== undefined) {
        playPromise
          .then(() => {
            if (activeRequestId === currentReqId) {
              audioUnlocked = true;
            }
          })
          .catch((err) => {
            if (err?.name === "NotAllowedError") {
              audioUnlocked = false;
            }
            if (err?.name !== "AbortError") {
              triggerFallback();
            }
          });
      }
    } catch {
      cleanupTempHtmlUrl();
      fallbackBrowserSynthesis(text, targetLang, fallbackRate, currentReqId, options);
    }
  };

  const playWebAudioBuffer = (ctx: AudioContext, trimmedBuffer: AudioBuffer, tempObjUrl?: string): boolean => {
    if (activeRequestId !== currentReqId) return true;
    let playback: ActiveBufferPlayback | null = null;
    let cancel: (() => void) | null = null;
    try {
      if (ctx.state === "suspended") {
        ctx.resume().catch(() => {});
        if (ctx.state === "suspended") {
          return false;
        }
      }

      const dest = studioAcoustics.getVoiceInputNode() || ctx.destination;
      const gainNode = ctx.createGain();
      const source = ctx.createBufferSource();
      source.buffer = trimmedBuffer;
      source.playbackRate.value = clientPlaybackRate;
      source.connect(gainNode);
      gainNode.connect(dest);

      const playDurationSec = Math.max(0.02, trimmedBuffer.duration / clientPlaybackRate);
      const now = ctx.currentTime;
      const fadeInSec = Math.min(0.01, playDurationSec * 0.35);
      const fadeOutSec = Math.min(0.018, playDurationSec * 0.45);

      gainNode.gain.setValueAtTime(0.001, now);
      gainNode.gain.linearRampToValueAtTime(1.0, now + fadeInSec);
      if (playDurationSec > fadeInSec + fadeOutSec + 0.002) {
        gainNode.gain.setValueAtTime(1.0, now + playDurationSec - fadeOutSec);
      }
      gainNode.gain.linearRampToValueAtTime(0.001, now + playDurationSec);

      let finished = false;
      const cleanupTempUrl = () => {
        if (tempObjUrl && tempObjUrl.startsWith("blob:")) {
          revokeBlobUrl(tempObjUrl);
        }
      };

      cancel = () => {
        finished = true;
        cleanupTempUrl();
        try {
          source.onended = null;
          source.stop();
          source.disconnect();
          gainNode.disconnect();
        } catch {}
      };

      playback = {
        reqId: currentReqId,
        source,
        gain: gainNode,
        cancel,
        getElapsedMs: () => Math.max(0, (ctx.currentTime - now) * 1000),
      };
      activeBufferPlayback = playback;

      source.onended = () => {
        if (finished || activeRequestId !== currentReqId) return;
        finished = true;
        cleanupTempUrl();
        if (watchdogTimer) {
          clearTimeout(watchdogTimer);
          watchdogTimer = null;
        }
        if (activeBufferPlayback === playback) {
          activeBufferPlayback = null;
        }
        try {
          source.disconnect();
          gainNode.disconnect();
        } catch {}
        options?.onEnd?.();
      };

      source.start(now);
      options?.onStart?.();
      return true;
    } catch {
      if (playback && activeBufferPlayback === playback) {
        activeBufferPlayback = null;
      }
      cancel?.();
      return false;
    }
  };

  const playWithResolvedEntry = async (entry: ResolvedAudioEntry) => {
    if (activeRequestId !== currentReqId) {
      if (entry.provider === "google-fallback" && entry.src.startsWith("blob:")) {
        revokeBlobUrl(entry.src);
      }
      return;
    }

    const ctx = studioAcoustics.getContext();
    if (ctx && entry.blob) {
      try {
        const rawBytes = await entry.blob.arrayBuffer();
        if (activeRequestId !== currentReqId) return;
        const rawAudioBuffer = await ctx.decodeAudioData(rawBytes.slice(0));
        if (activeRequestId !== currentReqId) return;
        const trimmedBuffer = trimAudioBuffer(ctx, rawAudioBuffer);
        if (entry.provider !== "google-fallback") {
          storeDecodedSafeAudio(audioUrl, trimmedBuffer);
        }
        if (ctx.state === "suspended") {
          await ensureRunningAudioContext(ctx);
          if (activeRequestId !== currentReqId) return;
        }
        if (playWebAudioBuffer(ctx, trimmedBuffer)) {
          return;
        }
      } catch {
        // Fall through cleanly to shared HTMLAudioElement fallback
      }
    }

    playWithHtmlAudio(entry.src, entry.provider === "google-fallback" ? entry.blob : undefined);
  };

  const cachedDecodedBuffer = decodedSafeAudioMap.get(audioUrl);
  const ctx = studioAcoustics.getContext();
  if (cachedDecodedBuffer && ctx && playWebAudioBuffer(ctx, cachedDecodedBuffer)) {
    return;
  }

  const cachedBlobUrl = preloadedSrcMap.get(audioUrl);
  if (cachedBlobUrl) {
    playWithResolvedEntry({
      src: cachedBlobUrl,
      blob: cachedBlobMap.get(audioUrl),
      provider: cachedProviderMap.get(audioUrl) || "edge",
    });
    return;
  }

  resolveAudioPayload(audioUrl)
    .then((entry) => playWithResolvedEntry(entry))
    .catch(() => {
      if (activeRequestId === currentReqId) {
        playWithHtmlAudio(audioUrl);
      }
    });
}
