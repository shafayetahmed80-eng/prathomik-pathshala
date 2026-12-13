#!/usr/bin/env node
/**
 * Pre-generates deterministic static TTS bundles (<hash>.mp3 + <hash>.meta.json)
 * into `public/audio/tts-cache/` for Bornomala Lab and Stories & Rhymes Audio Corner.
 *
 * Reuses the exact runtime normalization, voice resolution, prosody grouping,
 * and SHA-256 hash computation from `src/utils/` so live `/api/tts` requests
 * hit `X-TTS-Provider: static-cache` with 100% hash parity.
 *
 * Usage examples:
 *   node scripts/pregenerate-rhymes-audio.mjs --scope=all --dry-run
 *   node scripts/pregenerate-rhymes-audio.mjs --scope=all
 *   node scripts/pregenerate-rhymes-audio.mjs --scope=bornomala
 *   node scripts/pregenerate-rhymes-audio.mjs --scope=rhymes --limit=5 --mood=melody
 *   node scripts/pregenerate-rhymes-audio.mjs --scope=rhymes --id=pp-anthem --voice=didimoni
 */

import fs from "node:fs";
import fsp from "node:fs/promises";
import path from "node:path";
import { createRequire } from "node:module";

if (!process.env.WS_NO_BUFFER_UTIL) {
  process.env.WS_NO_BUFFER_UTIL = "1";
}

const require = createRequire(import.meta.url);
const ts = require("typescript");
const { MsEdgeTTS, OUTPUT_FORMAT } = require("msedge-tts");

const ROOT = process.cwd();
const CACHE_DIR = path.join(ROOT, "public", "audio", "tts-cache");
const VALID_SCOPES = new Set(["all", "rhymes", "bornomala"]);
const VALID_PROVIDERS = new Set(["edge", "azure", "gemini"]);
const ENGLISH_VOICE_IDS = new Set(["buddy", "ana", "guy", "neerja", "prabhat"]);
const EXTRA_FOLA_TOKENS = ["র-ফলা", "য-ফলা", "ব-ফলা"];

function resolveTsFile(baseDir, spec) {
  let candidate;
  if (spec.startsWith("@/")) {
    candidate = path.join(ROOT, "src", spec.slice(2));
  } else if (spec.startsWith("./") || spec.startsWith("../")) {
    candidate = path.resolve(baseDir, spec);
  } else {
    return null;
  }

  const attempts = [
    candidate,
    `${candidate}.ts`,
    `${candidate}.tsx`,
    path.join(candidate, "index.ts"),
    path.join(candidate, "index.tsx"),
  ];

  for (const attempt of attempts) {
    if (fs.existsSync(attempt) && fs.statSync(attempt).isFile()) {
      return attempt;
    }
  }
  return null;
}

function loadTsModule(relPath, mocks = {}, cache = new Map()) {
  const fullPath = path.isAbsolute(relPath) ? relPath : path.join(ROOT, relPath);
  if (cache.has(fullPath)) {
    return cache.get(fullPath).exports;
  }

  const src = fs.readFileSync(fullPath, "utf8");
  const out = ts.transpileModule(src, {
    fileName: fullPath,
    compilerOptions: {
      module: ts.ModuleKind.CommonJS,
      target: ts.ScriptTarget.ES2020,
      esModuleInterop: true,
    },
  }).outputText;

  const mod = { exports: {} };
  cache.set(fullPath, mod);

  const dir = path.dirname(fullPath);
  const customReq = (id) => {
    if (Object.prototype.hasOwnProperty.call(mocks, id)) {
      return mocks[id];
    }
    const resolved = resolveTsFile(dir, id);
    if (resolved) {
      if (resolved.endsWith(".ts") || resolved.endsWith(".tsx")) {
        return loadTsModule(resolved, mocks, cache);
      }
      return require(resolved);
    }
    return require(id);
  };

  new Function("exports", "module", "require", "__filename", "__dirname", out)(
    mod.exports,
    mod,
    customReq,
    fullPath,
    dir
  );
  return mod.exports;
}

function parseArgs(argv) {
  const opts = {
    scope: "all",
    limit: Infinity,
    voice: "didimoni",
    mood: "melody",
    id: "",
    duet: false,
    dryRun: false,
    provider: "edge",
    concurrency: 4,
  };

  for (const arg of argv) {
    if (arg.startsWith("--scope=")) {
      opts.scope = arg.slice("--scope=".length).trim().toLowerCase();
    } else if (arg.startsWith("--limit=")) {
      const parsed = parseInt(arg.slice("--limit=".length), 10);
      if (!Number.isFinite(parsed) || parsed <= 0) {
        throw new Error(`Invalid --limit value: ${arg}`);
      }
      opts.limit = parsed;
    } else if (arg.startsWith("--voice=")) {
      opts.voice = arg.slice("--voice=".length).trim() || "didimoni";
    } else if (arg.startsWith("--mood=")) {
      opts.mood = arg.slice("--mood=".length).trim() || "melody";
    } else if (arg.startsWith("--id=")) {
      opts.id = arg.slice("--id=".length).trim();
    } else if (arg.startsWith("--provider=")) {
      opts.provider = arg.slice("--provider=".length).trim().toLowerCase();
    } else if (arg.startsWith("--concurrency=")) {
      const rawVal = arg.slice("--concurrency=".length).trim();
      const parsed = Number(rawVal);
      if (!rawVal || !Number.isInteger(parsed) || parsed <= 0) {
        throw new Error(`Invalid --concurrency value: ${arg}`);
      }
      opts.concurrency = Math.max(1, Math.min(12, parsed));
    } else if (arg === "--duet") {
      opts.duet = true;
    } else if (arg === "--dry-run") {
      opts.dryRun = true;
    } else {
      throw new Error(`Unknown CLI argument: ${arg}`);
    }
  }

  if (!VALID_SCOPES.has(opts.scope)) {
    throw new Error(`Invalid --scope="${opts.scope}". Expected one of: all, rhymes, bornomala.`);
  }
  if (!VALID_PROVIDERS.has(opts.provider)) {
    throw new Error(`Invalid --provider="${opts.provider}". Expected one of: edge, azure, gemini.`);
  }

  return opts;
}

function parseMetadataChunk(rawChunk) {
  const words = [];
  try {
    const parsed = JSON.parse(rawChunk.toString());
    for (const item of parsed?.Metadata || []) {
      if (item?.Type === "WordBoundary" && item.Data?.text?.Text?.trim()) {
        words.push({
          text: item.Data.text.Text.trim(),
          offsetMs: typeof item.Data.Offset === "number" ? Math.round(item.Data.Offset / 10000) : 0,
          durationMs: typeof item.Data.Duration === "number" ? Math.round(item.Data.Duration / 10000) : 0,
        });
      }
    }
  } catch {
    // Ignore partial metadata chunk parse errors
  }
  return words;
}

async function synthWithEdgeOnce(voiceName, text, pitch, rate, volume, timeoutMs = 15000) {
  const client = new MsEdgeTTS({
    connectionTimeoutMs: 6500,
    synthesisTimeoutMs: 13000,
  });

  try {
    return await new Promise((resolve, reject) => {
      let settled = false;
      const timer = setTimeout(() => {
        if (settled) return;
        settled = true;
        reject(new Error(`Edge TTS timed out after ${timeoutMs}ms`));
      }, timeoutMs);

      const finishError = (err) => {
        if (settled) return;
        settled = true;
        clearTimeout(timer);
        reject(err instanceof Error ? err : new Error(String(err)));
      };

      client
        .setMetadata(voiceName, OUTPUT_FORMAT.AUDIO_24KHZ_48KBITRATE_MONO_MP3, {
          wordBoundaryEnabled: true,
        })
        .then(() => {
          if (settled) return;
          const { audioStream, metadataStream } = client.toStream(text, {
            pitch,
            rate,
            volume,
          });
          const chunks = [];
          const words = [];

          if (metadataStream) {
            metadataStream.on("data", (chunk) => {
              words.push(...parseMetadataChunk(chunk));
            });
            metadataStream.on("error", () => {
              // Non-fatal metadata error; audio stream continues
            });
          }

          audioStream.on("data", (chunk) => chunks.push(chunk));
          audioStream.on("end", () => {
            if (settled) return;
            const buffer = Buffer.concat(chunks);
            if (buffer.length <= 500) {
              finishError(new Error(`Edge TTS returned insufficient audio (${buffer.length} bytes)`));
              return;
            }
            settled = true;
            clearTimeout(timer);
            const lastWord = words[words.length - 1];
            const estimatedByBitrate = Math.round(buffer.length / 6);
            const durationMs = lastWord
              ? Math.max(lastWord.offsetMs + lastWord.durationMs, estimatedByBitrate)
              : estimatedByBitrate;
            resolve({
              buffer,
              contentType: "audio/mpeg",
              words,
              durationMs,
              provider: "edge",
            });
          });
          audioStream.on("error", (err) => finishError(err));
          audioStream.on("close", () => {
            if (!settled) {
              finishError(new Error("Edge TTS audio stream closed before completion"));
            }
          });
        })
        .catch((err) => finishError(err));
    });
  } finally {
    try {
      client.close();
    } catch {
      // Socket already closed
    }
  }
}

async function withExponentialBackoff(fn, maxRetries = 3, baseDelayMs = 500) {
  let lastErr;
  for (let attempt = 0; attempt <= maxRetries; attempt++) {
    try {
      return await fn(attempt + 1);
    } catch (err) {
      lastErr = err;
      if (attempt < maxRetries) {
        const delayMs = baseDelayMs * Math.pow(2, attempt) + Math.floor(Math.random() * 250);
        await new Promise((resolve) => setTimeout(resolve, delayMs));
      }
    }
  }
  throw lastErr instanceof Error ? lastErr : new Error(String(lastErr));
}

function createJobSpec(
  { ttsText, ttsProviders },
  { label, voiceId, lang, rawText, pitchDeltaHz = 0, rateDeltaPct = 0, explicitRatePct = null, volumePct = 0, mood = "melody" }
) {
  const cleanText = ttsText.sanitizeTextForTTS(rawText);
  if (!cleanText) return null;

  const isBengali = lang.toLowerCase().startsWith("bn");
  const isIndianEnglish = !isBengali && lang.toLowerCase().includes("in");
  const cfg = ttsText.resolveVoiceConfig(voiceId, isBengali, isIndianEnglish);

  const clampedPitchDelta =
    ttsText.parseDeltaNumber(String(Math.round(pitchDeltaHz)), -15, 15) ?? 0;
  const pitch = ttsText.formatSignedHz(cfg.basePitchHz + clampedPitchDelta);

  let rateNum;
  if (explicitRatePct !== null) {
    rateNum = Math.max(-45, Math.min(45, Math.round(explicitRatePct)));
  } else {
    const clampedRateDelta =
      ttsText.parseDeltaNumber(String(Math.round(rateDeltaPct)), -30, 35) ?? 0;
    rateNum = Math.max(-45, Math.min(45, Math.round(cfg.baseRatePct + clampedRateDelta)));
  }
  const rate = ttsText.formatSignedPercent(rateNum);

  const clampedVol = ttsText.parseDeltaNumber(String(Math.round(volumePct)), -35, 25) ?? 0;
  const volume = ttsText.formatSignedPercent(clampedVol, -35, 25);

  const hash = ttsProviders.computeStaticCacheHash({
    voice: cfg.edgeVoice,
    pitch,
    rate,
    volume,
    cleanText,
  });

  return {
    hash,
    label,
    voiceId,
    edgeVoice: cfg.edgeVoice,
    locale: isBengali ? (cfg.edgeVoice.startsWith("bn-IN") ? "bn-IN" : "bn-BD") : lang,
    lang,
    cleanText,
    pitch,
    rate,
    rateNum,
    volume,
    mood,
  };
}

function collectJobs(opts, mods) {
  const jobsByHash = new Map();
  const addJob = (job) => {
    if (!job) return;
    if (!jobsByHash.has(job.hash)) {
      jobsByHash.set(job.hash, job);
    }
  };

  const includeBornomala = opts.scope === "all" || opts.scope === "bornomala";
  const includeRhymes = opts.scope === "all" || opts.scope === "rhymes";

  let bornomalaItemCount = 0;
  let rhymeItemCount = 0;

  if (includeBornomala) {
    const {
      VOWELS_DATA,
      CONSONANTS_DATA,
      KAR_DATA,
      JUKTOBORNO_DATA,
      NUMBERS_DATA,
    } = mods.bornomalaData;
    const {
      ENGLISH_ALPHABET_DATA,
      ENGLISH_NUMBERS_DATA,
    } = mods.englishData;
    const {
      getBornomalaPureTtsText,
      getBornomalaRhymeTtsText,
      getSpeakableBanglaToken,
    } = mods.bornomalaSpeech;

    const banglaAll = [
      ...VOWELS_DATA,
      ...CONSONANTS_DATA,
      ...KAR_DATA,
      ...JUKTOBORNO_DATA,
      ...NUMBERS_DATA,
    ];
    const englishAll = [...ENGLISH_ALPHABET_DATA, ...ENGLISH_NUMBERS_DATA];

    const selectedBn = opts.id
      ? banglaAll.filter((i) => i.id === opts.id)
      : Number.isFinite(opts.limit)
      ? banglaAll.slice(0, opts.limit)
      : banglaAll;

    const selectedEn = opts.id
      ? englishAll.filter((i) => i.id === opts.id)
      : Number.isFinite(opts.limit)
      ? englishAll.slice(0, opts.limit)
      : englishAll;

    bornomalaItemCount = selectedBn.length + selectedEn.length;

    // Bangla Bornomala: Pure + Rhyme + Breakdown chips on `nabanita` at rate -6% (client rate 0.85)
    for (const item of selectedBn) {
      addJob(
        createJobSpec(mods, {
          label: `bornomala:${item.id}:pure`,
          voiceId: "nabanita",
          lang: "bn-BD",
          rawText: getBornomalaPureTtsText(item),
          explicitRatePct: -6,
        })
      );
      addJob(
        createJobSpec(mods, {
          label: `bornomala:${item.id}:rhyme`,
          voiceId: "nabanita",
          lang: "bn-BD",
          rawText: getBornomalaRhymeTtsText(item),
          explicitRatePct: -6,
        })
      );
      if (item.breakdown) {
        for (const part of item.breakdown.split(/(\s*[\+\=]\s*)/)) {
          const trimmed = part.trim();
          if (!trimmed || trimmed === "+" || trimmed === "=") continue;
          const spoken = getSpeakableBanglaToken(trimmed) || trimmed;
          addJob(
            createJobSpec(mods, {
              label: `bornomala:${item.id}:chip`,
              voiceId: "nabanita",
              lang: "bn-BD",
              rawText: spoken,
              explicitRatePct: -6,
            })
          );
        }
      }
    }

    // Extra breakdown fola tokens ("র-ফলা", "য-ফলা", "ব-ফলা") on `nabanita` at rate -6%
    if (!opts.id) {
      for (const folaToken of EXTRA_FOLA_TOKENS) {
        const spokenFola = getSpeakableBanglaToken(folaToken) || folaToken;
        addJob(
          createJobSpec(mods, {
            label: `bornomala:fola:${folaToken}`,
            voiceId: "nabanita",
            lang: "bn-BD",
            rawText: spokenFola,
            explicitRatePct: -6,
          })
        );
      }
    }

    // English Bornomala: Pure + Rhyme + Tile Click/Name on `ana` at rate -6% (client rate 0.88)
    for (const item of selectedEn) {
      addJob(
        createJobSpec(mods, {
          label: `bornomala:${item.id}:pure`,
          voiceId: "ana",
          lang: "en-US",
          rawText: getBornomalaPureTtsText(item),
          explicitRatePct: -6,
        })
      );
      addJob(
        createJobSpec(mods, {
          label: `bornomala:${item.id}:rhyme`,
          voiceId: "ana",
          lang: "en-US",
          rawText: getBornomalaRhymeTtsText(item),
          explicitRatePct: -6,
        })
      );
      const clickName = item.type === "number" ? item.name : `Letter ${item.upperChar}`;
      addJob(
        createJobSpec(mods, {
          label: `bornomala:${item.id}:name`,
          voiceId: "ana",
          lang: "en-US",
          rawText: clickName,
          explicitRatePct: -6,
        })
      );
    }
  }

  if (includeRhymes) {
    const allRhymes = mods.rhymesData.RHYMES_STORIES_DATA;
    const selectedRhymes = opts.id
      ? allRhymes.filter((i) => i.id === opts.id)
      : Number.isFinite(opts.limit)
      ? allRhymes.slice(0, opts.limit)
      : allRhymes;

    rhymeItemCount = selectedRhymes.length;

    for (const item of selectedRhymes) {
      const isEng = item.language === "en-US" || item.category === "English Rhymes";
      const normalizedOptVoice = opts.voice.trim().toLowerCase();
      const baseVoice = isEng
        ? "buddy"
        : ENGLISH_VOICE_IDS.has(normalizedOptVoice)
        ? "didimoni"
        : opts.voice;
      const runModes =
        opts.duet || mods.prosody.hasDialogueLines(item) ? [false, true] : [false];

      for (const isDuetMode of runModes) {
        const segments = mods.prosody.buildExpressiveSequence(item, 0, {
          mood: opts.mood,
          playbackSpeed: 1.0,
          effectiveVoice: baseVoice,
          isDuetMode,
          isRepeatMode: false,
        });

        for (const seg of segments) {
          addJob(
            createJobSpec(mods, {
              label: `rhymes:${item.id}:${isDuetMode ? "duet" : "solo"}`,
              voiceId: seg.voice,
              lang: seg.lang,
              rawText: seg.text,
              pitchDeltaHz: seg.pitchDeltaHz,
              rateDeltaPct: seg.rateDeltaPct,
              volumePct: seg.volumePct,
              mood: opts.mood,
            })
          );
        }
      }
    }
  }

  return {
    jobs: [...jobsByHash.values()],
    bornomalaItemCount,
    rhymeItemCount,
  };
}

async function synthesizeJob(job, opts, ttsProviders) {
  if (opts.provider === "azure") {
    if (!process.env.AZURE_SPEECH_KEY || !process.env.AZURE_SPEECH_REGION) {
      throw new Error("Missing AZURE_SPEECH_KEY or AZURE_SPEECH_REGION for --provider=azure");
    }
    const res = await withExponentialBackoff(
      async () => {
        const out = await ttsProviders.synthesizeAzureRestTts({
          text: job.cleanText,
          edgeVoice: job.edgeVoice,
          locale: job.locale,
          pitch: job.pitch,
          rate: job.rate,
          volume: job.volume,
          mood: job.mood,
          apiKey: process.env.AZURE_SPEECH_KEY,
          region: process.env.AZURE_SPEECH_REGION,
        });
        if (!out?.buffer || out.buffer.length <= 500) {
          throw new Error(
            `Azure TTS returned insufficient audio (${out?.buffer?.length ?? 0} bytes)`
          );
        }
        return out;
      },
      3,
      300
    );
    return {
      buffer: res.buffer,
      contentType: res.contentType,
      words: [],
      durationMs: Math.round(res.buffer.length / 12),
      provider: "azure",
    };
  }

  if (opts.provider === "gemini") {
    const apiKey = process.env.GEMINI_TTS_API_KEY || process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error("Missing GEMINI_TTS_API_KEY or GEMINI_API_KEY for --provider=gemini");
    }
    const res = await withExponentialBackoff(
      async () => {
        const out = await ttsProviders.synthesizeGeminiTts({
          text: job.cleanText,
          voiceId: job.voiceId,
          lang: job.lang,
          mood: job.mood,
          ratePct: job.rateNum,
          apiKey,
        });
        if (!out?.buffer || out.buffer.length <= 500) {
          throw new Error(
            `Gemini TTS returned insufficient audio (${out?.buffer?.length ?? 0} bytes)`
          );
        }
        return out;
      },
      3,
      300
    );
    return {
      buffer: res.buffer,
      contentType: res.contentType,
      words: [],
      durationMs: res.durationMs,
      provider: "gemini",
    };
  }

  return withExponentialBackoff(
    () => synthWithEdgeOnce(job.edgeVoice, job.cleanText, job.pitch, job.rate, job.volume),
    3,
    300
  );
}

async function measureCacheDiskUsage(cacheDir) {
  let mp3Count = 0;
  let wavCount = 0;
  let metaCount = 0;
  let legacyJsonCount = 0;
  let totalBytes = 0;

  try {
    const entries = await fsp.readdir(cacheDir, { withFileTypes: true });
    for (const entry of entries) {
      if (!entry.isFile()) continue;
      const full = path.join(cacheDir, entry.name);
      const stat = await fsp.stat(full);
      totalBytes += stat.size;
      if (entry.name.endsWith(".mp3")) mp3Count++;
      else if (entry.name.endsWith(".wav")) wavCount++;
      else if (entry.name.endsWith(".meta.json")) metaCount++;
      else if (entry.name.endsWith(".json")) legacyJsonCount++;
    }
  } catch {
    // Directory may not exist yet on dry-run
  }

  return {
    mp3Count,
    wavCount,
    metaCount,
    legacyJsonCount,
    totalBytes,
    totalMb: (totalBytes / (1024 * 1024)).toFixed(2),
  };
}

async function main() {
  const opts = parseArgs(process.argv.slice(2));

  const ttsText = loadTsModule("src/utils/ttsText.ts");
  const ttsProviders = loadTsModule("src/utils/ttsProviders.ts");
  const bornomalaSpeech = loadTsModule("src/utils/bornomalaSpeech.ts");
  const prosody = loadTsModule("src/utils/prosodyAnalyzer.ts");
  const bornomalaData = loadTsModule("src/data/bornomalaData.ts");
  const englishData = loadTsModule("src/data/englishAlphabetData.ts");
  const rhymesData = loadTsModule("src/data/rhymesData.ts");

  const { jobs, bornomalaItemCount, rhymeItemCount } = collectJobs(opts, {
    ttsText,
    ttsProviders,
    bornomalaSpeech,
    prosody,
    bornomalaData,
    englishData,
    rhymesData,
  });

  console.log(
    `Pregenerating static TTS cache [scope=${opts.scope}, bornomalaItems=${bornomalaItemCount}, rhymeItems=${rhymeItemCount}, uniqueHashes=${jobs.length}, mood=${opts.mood}, voice=${opts.voice}, provider=${opts.provider}, concurrency=${opts.concurrency}, dryRun=${opts.dryRun}]`
  );

  if (!opts.dryRun) {
    await fsp.mkdir(CACHE_DIR, { recursive: true });
  }

  let generated = 0;
  let skippedExisting = 0;
  let dryRunSampleShown = 0;
  const startedAt = Date.now();

  async function processSingleJob(job) {
    const existing = await ttsProviders.readStaticCacheEntry(
      job.hash,
      opts.provider,
      CACHE_DIR
    );
    if (existing) {
      skippedExisting++;
      return null;
    }

    if (opts.dryRun) {
      generated++;
      if (dryRunSampleShown < 15) {
        dryRunSampleShown++;
        console.log(
          `  [DRY] ${job.label} | ${job.hash}.mp3 | ${job.edgeVoice} (${job.pitch}, ${job.rate}, ${job.volume}) -> ${job.cleanText.slice(0, 52)}`
        );
      }
      return null;
    }

    try {
      const res = await synthesizeJob(job, opts, ttsProviders);
      if (res.provider === "google-fallback") {
        throw new Error("Refusing to persist google-fallback audio into static cache");
      }
      await ttsProviders.writeStaticCacheEntry(
        job.hash,
        {
          buffer: new Uint8Array(res.buffer),
          contentType: res.contentType,
          words: res.words,
          durationMs: res.durationMs,
          provider: res.provider,
        },
        CACHE_DIR
      );
      generated++;
      if (generated % 25 === 0 || generated <= 3) {
        const elapsedSec = ((Date.now() - startedAt) / 1000).toFixed(1);
        console.log(
          `  [OK ${generated}] (${elapsedSec}s) ${job.label} -> ${job.hash}.mp3 (${res.provider}, ${res.buffer.length}B, ${res.words.length} words)`
        );
      }
      return null;
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      return { job, error: msg };
    }
  }

  async function runPool(jobList, concurrency) {
    let cursor = 0;
    const failedList = [];
    async function worker() {
      while (true) {
        const idx = cursor++;
        if (idx >= jobList.length) break;
        const failure = await processSingleJob(jobList[idx]);
        if (failure) {
          failedList.push(failure);
          console.warn(`  [WARN] ${failure.job.label} (${failure.job.hash}): ${failure.error}`);
        }
      }
    }
    const count = opts.dryRun ? 1 : Math.min(concurrency, Math.max(1, jobList.length));
    await Promise.all(Array.from({ length: count }, () => worker()));
    return failedList;
  }

  let failures = await runPool(jobs, opts.concurrency);
  const recoveryConcurrencies = [Math.min(opts.concurrency, 6), Math.min(opts.concurrency, 4), 2, 1];
  for (let sweep = 0; sweep < recoveryConcurrencies.length && failures.length > 0 && !opts.dryRun; sweep++) {
    const sweepConc = recoveryConcurrencies[sweep];
    console.log(
      `Recovery sweep ${sweep + 1}: retrying ${failures.length} transient failure(s) at concurrency=${sweepConc} after 2s cooldown...`
    );
    await new Promise((resolve) => setTimeout(resolve, 2000));
    failures = await runPool(
      failures.map((f) => f.job),
      sweepConc
    );
  }
  for (const f of failures) {
    console.error(`  [FAIL] ${f.job.label} (${f.job.hash}): ${f.error}`);
  }
  const failed = failures.length;

  const disk = await measureCacheDiskUsage(CACHE_DIR);
  const cacheCount = await ttsProviders.getStaticCacheCount(CACHE_DIR);

  console.log(
    `Done! UniqueHashes=${jobs.length}, Generated=${generated}, SkippedExisting=${skippedExisting}, Failed=${failed}, StaticCacheCount=${cacheCount}, Files={mp3:${disk.mp3Count}, wav:${disk.wavCount}, meta:${disk.metaCount}, legacyJson:${disk.legacyJsonCount}}, DiskSize=${disk.totalMb} MB`
  );

  if (failures.length > 0) {
    process.exitCode = 1;
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
