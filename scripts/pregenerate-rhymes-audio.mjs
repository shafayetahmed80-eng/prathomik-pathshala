#!/usr/bin/env node
/**
 * Pre-generates static offline/instant TTS bundles into `public/audio/tts-cache/<hash>.json`
 * for Prathomik Pathshala's Stories & Rhymes Audio Corner.
 *
 * Usage examples:
 *   node scripts/pregenerate-rhymes-audio.mjs --limit=5 --mood=melody
 *   node scripts/pregenerate-rhymes-audio.mjs --id=pp-anthem --voice=didimoni
 *   node scripts/pregenerate-rhymes-audio.mjs --provider=azure --limit=10
 *   node scripts/pregenerate-rhymes-audio.mjs --dry-run --limit=10
 */

import crypto from "crypto";
import fs from "fs";
import fsp from "fs/promises";
import path from "path";
import { createRequire } from "module";

const require = createRequire(import.meta.url);
const ts = require("typescript");
const { MsEdgeTTS, OUTPUT_FORMAT } = require("msedge-tts");

const ROOT = process.cwd();
const CACHE_DIR = path.join(ROOT, "public", "audio", "tts-cache");

function loadTsModule(relPath, mocks = {}) {
  const fullPath = path.join(ROOT, relPath);
  const src = fs.readFileSync(fullPath, "utf8");
  const out = ts.transpileModule(src, {
    compilerOptions: {
      module: ts.ModuleKind.CommonJS,
      target: ts.ScriptTarget.ES2020,
      esModuleInterop: true,
    },
  }).outputText;
  const mod = { exports: {} };
  const customReq = (id) => mocks[id] || require(id);
  new Function("exports", "module", "require", out)(mod.exports, mod, customReq);
  return mod.exports;
}

const PERSONA_CONFIGS = {
  didimoni: { edgeVoice: "bn-BD-NabanitaNeural", basePitchHz: 3, baseRatePct: -3 },
  shikkhok: { edgeVoice: "bn-BD-PradeepNeural", basePitchHz: -2, baseRatePct: -2 },
  khukumoni: { edgeVoice: "bn-IN-TanishaaNeural", basePitchHz: 10, baseRatePct: 5 },
  kishor: { edgeVoice: "bn-IN-BashkarNeural", basePitchHz: 5, baseRatePct: 6 },
  dadu: { edgeVoice: "bn-BD-PradeepNeural", basePitchHz: -9, baseRatePct: -12 },
  buddy: { edgeVoice: "en-US-AnaNeural", basePitchHz: 0, baseRatePct: 0 },
  ana: { edgeVoice: "en-US-AnaNeural", basePitchHz: 0, baseRatePct: 0 },
  guy: { edgeVoice: "en-US-GuyNeural", basePitchHz: -1, baseRatePct: -2 },
  neerja: { edgeVoice: "en-IN-NeerjaNeural", basePitchHz: 1, baseRatePct: -2 },
  prabhat: { edgeVoice: "en-IN-PrabhatNeural", basePitchHz: -1, baseRatePct: -2 },
};

function sanitizeTextForTTS(raw) {
  return raw
    .replace(/&/g, " এবং ")
    .replace(/[<>{}[\]\\/]/g, " ")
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

function fmtHz(v) {
  const c = Math.max(-30, Math.min(35, Math.round(v)));
  return `${c >= 0 ? "+" : ""}${c}Hz`;
}

function fmtPct(v, min = -45, max = 45) {
  const c = Math.max(min, Math.min(max, Math.round(v)));
  return `${c >= 0 ? "+" : ""}${c}%`;
}

function parseArgs(argv) {
  const opts = { limit: 10, voice: "didimoni", mood: "melody", id: "", duet: false, dryRun: false, provider: "edge" };
  for (const arg of argv) {
    if (arg.startsWith("--limit=")) opts.limit = parseInt(arg.split("=")[1], 10) || 10;
    else if (arg.startsWith("--voice=")) opts.voice = arg.split("=")[1];
    else if (arg.startsWith("--mood=")) opts.mood = arg.split("=")[1];
    else if (arg.startsWith("--id=")) opts.id = arg.split("=")[1];
    else if (arg.startsWith("--provider=")) opts.provider = arg.split("=")[1];
    else if (arg === "--duet") opts.duet = true;
    else if (arg === "--dry-run") opts.dryRun = true;
  }
  return opts;
}

async function synthWithEdge(ttsClients, voiceName, text, pitch, rate, volume) {
  let client = ttsClients.get(voiceName);
  if (!client) {
    client = new MsEdgeTTS({ connectionTimeoutMs: 6000, synthesisTimeoutMs: 14000 });
    await client.setMetadata(voiceName, OUTPUT_FORMAT.AUDIO_24KHZ_48KBITRATE_MONO_MP3, {
      wordBoundaryEnabled: true,
    });
    ttsClients.set(voiceName, client);
  }
  const { audioStream, metadataStream } = client.toStream(text, { pitch, rate, volume });
  const chunks = [];
  const words = [];
  if (metadataStream) {
    metadataStream.on("data", (c) => {
      try {
        const parsed = JSON.parse(c.toString());
        for (const item of parsed.Metadata || []) {
          if (item?.Type === "WordBoundary" && item.Data?.text?.Text?.trim()) {
            words.push({
              text: item.Data.text.Text.trim(),
              offsetMs: Math.round((item.Data.Offset || 0) / 10000),
              durationMs: Math.round((item.Data.Duration || 0) / 10000),
            });
          }
        }
      } catch {}
    });
  }
  const buf = await new Promise((resolve, reject) => {
    const tm = setTimeout(() => reject(new Error("Edge timeout")), 15000);
    audioStream.on("data", (d) => chunks.push(d));
    audioStream.on("end", () => { clearTimeout(tm); resolve(Buffer.concat(chunks)); });
    audioStream.on("error", (e) => { clearTimeout(tm); reject(e); });
  });
  await new Promise((r) => setTimeout(r, 20));
  const lastW = words[words.length - 1];
  const durationMs = lastW ? Math.max(lastW.offsetMs + lastW.durationMs, Math.round(buf.length / 6)) : Math.round(buf.length / 6);
  return { buffer: buf, contentType: "audio/mpeg", words, durationMs, provider: "edge" };
}

async function main() {
  const opts = parseArgs(process.argv.slice(2));
  const rhymesData = loadTsModule("src/data/rhymesData.ts").RHYMES_STORIES_DATA;
  const prosody = loadTsModule("src/utils/prosodyAnalyzer.ts", { "./audioBgm": {}, "@/data/rhymesData": {} });
  const tierProviders = loadTsModule("src/utils/ttsProviders.ts");

  const items = opts.id
    ? rhymesData.filter((i) => i.id === opts.id)
    : rhymesData.slice(0, opts.limit);

  console.log(`Pregenerating static TTS cache for ${items.length} item(s) [mood=${opts.mood}, voice=${opts.voice}, provider=${opts.provider}, dryRun=${opts.dryRun}]`);

  if (!opts.dryRun) {
    await fsp.mkdir(CACHE_DIR, { recursive: true });
  }

  const ttsClients = new Map();
  let generated = 0;
  let skippedExisting = 0;

  for (const item of items) {
    const isEng = item.language === "en-US" || item.category === "English Rhymes";
    const baseVoice = isEng ? "buddy" : opts.voice;
    const segments = prosody.buildExpressiveSequence(item, 0, {
      mood: opts.mood,
      playbackSpeed: 1.0,
      effectiveVoice: baseVoice,
      isDuetMode: opts.duet || prosody.hasDialogueLines(item),
      isRepeatMode: false,
    });

    for (const seg of segments) {
      const cfg = PERSONA_CONFIGS[seg.voice] || PERSONA_CONFIGS.didimoni;
      const cleanText = sanitizeTextForTTS(seg.text);
      const pitch = fmtHz(cfg.basePitchHz + seg.pitchDeltaHz);
      const rateNum = Math.max(-45, Math.min(45, Math.round(cfg.baseRatePct + seg.rateDeltaPct)));
      const rate = fmtPct(rateNum);
      const volume = fmtPct(seg.volumePct, -35, 25);

      const canonical = `${cfg.edgeVoice}:${pitch}:${rate}:${volume}:${cleanText}`;
      const hash = crypto.createHash("sha256").update(canonical, "utf8").digest("hex").slice(0, 24);
      const outPath = path.join(CACHE_DIR, `${hash}.json`);

      if (fs.existsSync(outPath)) {
        skippedExisting++;
        continue;
      }

      if (opts.dryRun) {
        console.log(`  [DRY] ${item.id} | ${hash}.json | ${cfg.edgeVoice} (${pitch}, ${rate}) -> ${cleanText.slice(0, 48)}`);
        generated++;
        continue;
      }

      let payload = null;
      if (opts.provider === "azure" && process.env.AZURE_SPEECH_KEY && process.env.AZURE_SPEECH_REGION) {
        const res = await tierProviders.synthesizeAzureRestTts({
          text: cleanText,
          edgeVoice: cfg.edgeVoice,
          locale: isEng ? "en-US" : cfg.edgeVoice.startsWith("bn-IN") ? "bn-IN" : "bn-BD",
          pitch,
          rate,
          volume,
          mood: opts.mood,
          apiKey: process.env.AZURE_SPEECH_KEY,
          region: process.env.AZURE_SPEECH_REGION,
        });
        payload = { audioBase64: res.buffer.toString("base64"), contentType: res.contentType, words: [], durationMs: Math.round(res.buffer.length / 12), provider: "azure" };
      } else if (opts.provider === "gemini" && (process.env.GEMINI_TTS_API_KEY || process.env.GEMINI_API_KEY)) {
        const res = await tierProviders.synthesizeGeminiTts({
          text: cleanText,
          voiceId: seg.voice,
          lang: seg.lang,
          mood: opts.mood,
          ratePct: rateNum,
          apiKey: process.env.GEMINI_TTS_API_KEY || process.env.GEMINI_API_KEY,
        });
        payload = { audioBase64: res.buffer.toString("base64"), contentType: res.contentType, words: [], durationMs: res.durationMs, provider: "gemini" };
      } else {
        const res = await synthWithEdge(ttsClients, cfg.edgeVoice, cleanText, pitch, rate, volume);
        payload = { audioBase64: res.buffer.toString("base64"), contentType: res.contentType, words: res.words, durationMs: res.durationMs, provider: "edge" };
      }

      await fsp.writeFile(outPath, JSON.stringify(payload), "utf8");
      generated++;
      console.log(`  [OK] ${item.id} -> ${hash}.json (${payload.provider}, ${payload.words.length} words)`);
    }
  }

  for (const c of ttsClients.values()) {
    try { c.close(); } catch {}
  }
  console.log(`Done! Generated=${generated}, SkippedExisting=${skippedExisting}`);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
