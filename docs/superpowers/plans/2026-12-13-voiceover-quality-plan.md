# Voiceover Accuracy & Smoothness Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use `superpowers:subagent-driven-development` (recommended) or `superpowers:executing-plans` to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Eliminate silent `google-fallback` drops, standardize Bangladeshi Bangla Bornomala/mini-game pronunciation, smooth Web Audio playback (silence trim, single-rate synthesis, lookahead segment chaining), and unify expressive Rhymes/Stories prosody + karaoke sync across `/bornomala` and `/rhymes`.

**Architecture:** Extract shared TTS persona/sanitization logic (`ttsText.ts`), binary `.mp3` + `.meta.json` static caching, and optional custom human `.mp3` resolution (`customAudio.ts`) underneath an isolated-socket, single-flight Edge `/api/tts` route. Layer a curated Bangla Bornomala phonics resolver (`bornomalaSpeech.ts`), smarter couplet/dialogue grouping (`prosodyAnalyzer.ts`), client DSP silence trimming + `AudioContext.currentTime` lookahead playback (`audioTrim.ts`, `mobileSpeech.ts`), and buffer-synchronized React karaoke UI (`AudioRhymesCorner.tsx`), then pre-generate canonical static audio across all Bornomala & 131 Rhymes/Stories items.

**Tech Stack:** Next.js 16.4.5, React 19.3.0, TypeScript 5, `msedge-tts` 2.1.1, Web Audio API (`AudioContext`, `AudioBufferSourceNode`), Node 26 `node:test` + `typescript` transpiler test harness.

**Spec:** [2026-12-13-voiceover-quality-design.md](file:///c:/Projects/prathomik-pathshala/docs/superpowers/specs/2026-12-13-voiceover-quality-design.md)

## Global Constraints

- Edge (`wss://.../readaloud/edge/v1`) rejects inline SSML `<break>` and `<emphasis>` inside `<prosody>`; Edge pause/inflection shaping relies exclusively on Bangla punctuation (`,`, `—`, `।`, `?`, `!`), phrasing, grouping, `<prosody pitch rate volume>`, and client Web Audio scheduling. Azure REST (`<break>`) and Gemini Audio (director prompt) remain intact.
- Preserve single shared `AudioContext` (`studioAcoustics.ts`), user-gesture unlock (`unlockMobileAudio`), and `HTMLAudioElement` fallback if `decodeAudioData` fails.
- Never cache `google-fallback` responses in static disk cache (`public/audio/tts-cache/`) or client CacheStorage.
- Never modify displayed NCTB 2026 textbook copy (`rhymesData.ts`, `bornomalaData.ts` visual fields) or English phonics copy (`englishAlphabetData.ts`).
- Repo policy (`GEMINI.md`): include verified `.next/` build outputs when committing production changes, verify `npx tsc --noEmit`, `npm run build`, and live `http://localhost:4001` checks, leaving the `:4001` server running.

## Review Focus

1. Concurrent Edge preloads (`seg[0]`, `seg[1]`, `seg[2]`) firing in parallel -> must not close sibling WebSockets or trip circuit breaker on a single stream drop; pinned by Task 2 concurrency/coalescing test.
2. Client desktop playback double time-stretching (`serverRate != 0` paired with `HTMLAudio.playbackRate < 1`) and ~1.6s trailing dead silence on `"অ"` -> pinned by Task 5 `computeClientPlaybackRate` and `computeTrimmedSampleBounds` tests (including silent/empty buffer edge case).
3. Solo mode `"দাদু : বুঝলে..."` token alignment & Duet mode single-quoted `"মাকে খুঁজি"` speaker switching -> pinned by Task 4 `buildExpressiveSequence` alignment and speaker tests.
4. Zero-WordBoundary providers (`azure`, `gemini`, `google-fallback`) causing early karaoke ball drift across commas/daaris -> pinned by Task 5 `alignWordTimingsToTargets` pause-weight distribution test.
5. Malformed hash / path-traversal `assetKey` on custom human `.mp3` or static cache reads -> pinned by Task 1 `readStaticCacheEntry` and `readCustomAudioAsset` security/validation tests.

---

### Task 1: Shared TTS Text Config, Compact Static Cache & Custom Human Audio Slot

**Files:**
- Create: `src/utils/ttsText.ts`
- Create: `src/utils/customAudio.ts`
- Modify: `src/utils/ttsProviders.ts:1-88`
- Test: `tests/helpers/loadTs.mjs`
- Test: `tests/tts-storage.test.mjs`

**Interfaces:**
- Consumes: `Node fs/promises`, `Node crypto`, existing legacy `<hash>.json` format in `public/audio/tts-cache/`
- Produces:
  - `src/utils/ttsText.ts`: `PERSONA_CONFIGS`, `resolveVoiceConfig(voice: string, isBengali: boolean, isIndianEnglish: boolean)`, `sanitizeTextForTTS(raw: string): string`, `formatSignedHz(val: number): string`, `formatSignedPercent(val: number, min?: number, max?: number): string`, `parseDeltaNumber(raw: string | null, min: number, max: number): number | null`
  - `src/utils/customAudio.ts`: `readCustomAudioAsset(assetKey: string): Promise<{ buffer: Uint8Array; contentType: string; durationMs: number; words: WordTimingItem[]; provider: "custom-human" } | null>`
  - `src/utils/ttsProviders.ts`: updated `TtsProviderId` (adding `"custom-human"`), `StaticCacheBinaryMeta`, `readStaticCacheEntry(hash: string, requestedTier: string): Promise<{ buffer: Uint8Array; contentType: string; words: WordTimingItem[]; durationMs: number; provider: TtsProviderId } | null>`, `writeStaticCacheEntry(hash: string, entry: { buffer: Uint8Array; contentType: string; words: WordTimingItem[]; durationMs: number; provider: TtsProviderId }): Promise<void>`, updated `getStaticCacheCount(): Promise<number>` counting both unique `.meta.json`/`.mp3` pairs and legacy `.json` bundles without double counting.

- [ ] **Step 1: Create shared TypeScript module loader helper for `node --test`**

Create `tests/helpers/loadTs.mjs` exporting `loadTsModule(relPath, mocks = {})` using `typescript.transpileModule` (matching `scripts/pregenerate-rhymes-audio.mjs` pattern while resolving `@/` imports cleanly to `src/`).

- [ ] **Step 2: Write failing tests for `ttsText.ts`, `customAudio.ts`, and `ttsProviders.ts` in `tests/tts-storage.test.mjs`**

```js
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { loadTsModule } from "./helpers/loadTs.mjs";

test("sanitizeTextForTTS preserves natural Bangla punctuation pauses without harsh colons", () => {
  const { sanitizeTextForTTS } = loadTsModule("src/utils/ttsText.ts");
  assert.equal(sanitizeTextForTTS("কাক (পাখি) : কা কা॥"), "কাক, পাখি, কা কা।");
  assert.equal(sanitizeTextForTTS("A & B"), "A এবং B");
});

test("readStaticCacheEntry supports binary mp3+meta, legacy json, and rejects traversal", async () => {
  const tmpDir = await fs.mkdtemp(path.join(os.tmpdir(), "pp-cache-"));
  const providers = loadTsModule("src/utils/ttsProviders.ts");
  const validHash = "a1b2c3d4e5f60718293a4b5c";

  await providers.writeStaticCacheEntry(
    validHash,
    {
      buffer: Uint8Array.from([1, 2, 3, 4, 5]),
      contentType: "audio/mpeg",
      words: [{ text: "তাই", offsetMs: 50, durationMs: 200 }],
      durationMs: 900,
      provider: "edge",
    },
    tmpDir
  );

  const hit = await providers.readStaticCacheEntry(validHash, "auto", tmpDir);
  assert.ok(hit);
  assert.equal(hit.buffer.length, 5);
  assert.equal(hit.words[0].text, "তাই");
  assert.equal(await providers.getStaticCacheCount(tmpDir), 1);
  assert.equal(await providers.readStaticCacheEntry("../../../etc/passwd", "auto", tmpDir), null);
});

test("readCustomAudioAsset validates assetKey safely and loads custom mp3", async () => {
  const tmpCustom = await fs.mkdtemp(path.join(os.tmpdir(), "pp-custom-"));
  await fs.mkdir(path.join(tmpCustom, "bornomala"), { recursive: true });
  await fs.writeFile(path.join(tmpCustom, "bornomala", "v1-pure.mp3"), Buffer.from("ID3TESTDATA"));
  const custom = loadTsModule("src/utils/customAudio.ts");

  assert.equal(await custom.readCustomAudioAsset("../secret", tmpCustom), null);
  const loaded = await custom.readCustomAudioAsset("bornomala/v1-pure", tmpCustom);
  assert.ok(loaded);
  assert.equal(loaded.provider, "custom-human");
  assert.equal(Buffer.from(loaded.buffer).toString(), "ID3TESTDATA");
});
```

- [ ] **Step 3: Run tests to verify they fail**

Run: `node --test tests/tts-storage.test.mjs`
Expected: FAIL (`Cannot find module .../src/utils/ttsText.ts`).

- [ ] **Step 4: Implement `src/utils/ttsText.ts`, `src/utils/customAudio.ts`, and update `src/utils/ttsProviders.ts`**

- In `src/utils/ttsText.ts`: define `PERSONA_CONFIGS`, `resolveVoiceConfig`, `formatSignedHz`, `formatSignedPercent`, `parseDeltaNumber`, and refine `sanitizeTextForTTS` so `(text)` becomes `, text, ` and `:` becomes `, ` (clean neural comma pause instead of harsh em-dash or spaced ellipses).
- In `src/utils/customAudio.ts`: accept strictly `/^[a-z0-9/_-]+$/i` without `..` or leading `/`, inspect optional `manifest.json` (`Record<string, { file: string; words?: WordTimingItem[]; durationMs?: number }>`) or `<safeKey>.mp3` inside `baseDir` (defaulting to `path.join(process.cwd(), "public", "audio", "custom")`), estimate `durationMs` if no metadata exists (`Math.round(buf.length / 6)`), return `provider: "custom-human"`.
- In `src/utils/ttsProviders.ts`: add optional `cacheDir = STATIC_CACHE_DIR` parameter (defaulting cleanly for production while allowing isolated temp-dir testing), add `"custom-human"` to `TtsProviderId`, write `<hash>.mp3` (or `<hash>.wav` when `audio/wav`) + `<hash>.meta.json` (`{ contentType, words, durationMs, provider }`) in `writeStaticCacheEntry`, read binary pair first then fall back to legacy `<hash>.json` in `readStaticCacheEntry`, and compute deduplicated unique hash count in `getStaticCacheCount`.

- [ ] **Step 5: Run tests to verify they pass**

Run: `node --test tests/tts-storage.test.mjs`
Expected: PASS (3/3 tests pass).

- [ ] **Step 6: Commit Task 1**

```powershell
git add src/utils/ttsText.ts src/utils/customAudio.ts src/utils/ttsProviders.ts tests/helpers/loadTs.mjs tests/tts-storage.test.mjs; git commit -m "feat(tts): extract shared config, compact static cache, and custom mp3 lookup"
```

---

### Task 2: Isolated Edge WebSocket Retry, Request Coalescing & Fallback Telemetry

**Files:**
- Modify: `src/app/api/tts/route.ts:1-35, 67-135, 165-256, 300-395, 400-490, 550-632`
- Create: `src/utils/edgeSynthesis.ts` (extract isolated retry + single-flight Edge orchestration for clean unit testing outside Next `NextRequest` runtime)
- Test: `tests/tts-route-resilience.test.mjs`

**Interfaces:**
- Consumes: `src/utils/ttsText.ts`, `src/utils/ttsProviders.ts`, `src/utils/customAudio.ts`, `msedge-tts`
- Produces:
  - `src/utils/edgeSynthesis.ts`: `synthesizerWithCoalescedRetry(key: string, synthAttemptFn: (attemptIndex: number) => Promise<EdgeSynthResult>, options?: { maxAttempts?: number; baseDelayMs?: number }): Promise<EdgeSynthResult>` and `EdgeCircuitTracker` class (tracks failures per exhausted request, not transient attempt retries).
  - `src/app/api/tts/route.ts`: uses `edgeSynthesis.ts` with isolated fresh `MsEdgeTTS` client per attempt (never closing sibling concurrent streams), resolves `assetKey` via `readCustomAudioAsset` before Tier-2/Edge, passes `fallbackReason` on **both** `edge` and `google-fallback` returns so `X-TTS-Fallback-Reason` is always present whenever fallback occurs.

- [ ] **Step 1: Write failing tests for single-flight coalescing, bounded retry, and circuit tracker in `tests/tts-route-resilience.test.mjs`**

```js
import test from "node:test";
import assert from "node:assert/strict";
import { loadTsModule } from "./helpers/loadTs.mjs";

test("synthesizerWithCoalescedRetry deduplicates concurrent identical keys and recovers transient drop", async () => {
  const { synthesizerWithCoalescedRetry, EdgeCircuitTracker } = loadTsModule("src/utils/edgeSynthesis.ts");
  let upstreamCalls = 0;
  let attemptCountForKeyB = 0;

  const p1 = synthesizerWithCoalescedRetry("key-A", async () => {
    upstreamCalls++;
    await new Promise((r) => setTimeout(r, 30));
    return { buffer: Buffer.from("OK-A"), words: [], durationMs: 500 };
  });
  const p2 = synthesizerWithCoalescedRetry("key-A", async () => {
    upstreamCalls++;
    return { buffer: Buffer.from("DUP"), words: [], durationMs: 500 };
  });

  const [r1, r2] = await Promise.all([p1, p2]);
  assert.equal(upstreamCalls, 1);
  assert.equal(r1.durationMs, 500);
  assert.equal(r2.buffer.toString(), "OK-A");

  const r3 = await synthesizerWithCoalescedRetry("key-B", async (attempt) => {
    attemptCountForKeyB++;
    if (attempt < 2) throw new Error("Stream closed before turn.end");
    return { buffer: Buffer.from("RECOVERED"), words: [], durationMs: 700 };
  }, { maxAttempts: 3, baseDelayMs: 5 });

  assert.equal(attemptCountForKeyB, 2);
  assert.equal(r3.buffer.toString(), "RECOVERED");

  const tracker = new EdgeCircuitTracker(3, 1000);
  tracker.recordFailure();
  tracker.recordFailure();
  assert.equal(tracker.isOpen(), false);
  tracker.recordFailure();
  assert.equal(tracker.isOpen(), true);
  tracker.recordSuccess();
  assert.equal(tracker.isOpen(), false);
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `node --test tests/tts-route-resilience.test.mjs`
Expected: FAIL (`Cannot find module .../src/utils/edgeSynthesis.ts`).

- [ ] **Step 3: Implement `src/utils/edgeSynthesis.ts` and refactor `src/app/api/tts/route.ts`**

- In `src/utils/edgeSynthesis.ts`: maintain `inFlightMap = new Map<string, Promise<EdgeSynthResult>>()` keyed by canonical synthesis key; retry up to `maxAttempts` (default 3) with linear/jittered delay (`baseDelayMs * attempt`), propagating the last error cleanly once exhausted; implement `EdgeCircuitTracker(maxFailures = 4, cooldownMs = 20000)`.
- In `src/app/api/tts/route.ts`:
  - Remove pooled `edgeClients`, `getOrCreateEdgeClient`, `resetEdgeClient`, and inline `PERSONA_CONFIGS` / `sanitizeTextForTTS` (import from `ttsText.ts`).
  - In `src/app/api/tts/route.ts`, update `staticHit` consumer (`lines 476-486`) to assign `buffer: staticHit.buffer` directly (instead of decoding `staticHit.audioBase64`).
  - Read optional `assetKey = searchParams.get("assetKey")?.trim() || ""`; check `readCustomAudioAsset(assetKey)` right after `audioCache` lookup (before static hash & Tier-2/Edge). If present, cache and return `provider: "custom-human"`.
  - In `synthesizeEdgeTtsOnce`, instantiate a fresh `MsEdgeTTS({ connectionTimeoutMs: 5500, synthesisTimeoutMs: 9000 })` per attempt (`timeoutMs = attempt === 1 ? 5500 : 7500`), run `setMetadata` + `toStream`, and always call `client.close()` inside a `finally` cleanup on stream end/error/timeout.
  - Wrap with `synthesizerWithCoalescedRetry(cacheKey, ...)` and `edgeCircuit.recordFailure()` / `recordSuccess()`.
  - Track `fallbackReason` for both Tier-2 downgrade AND Edge failure (`tierFallbackReason || edgeErrMsg`), passing `fallbackReason` into `buildSuccessResponse` at the `google-fallback` return (`line 626`).

- [ ] **Step 4: Run test + typecheck**

Run: `node --test tests/tts-route-resilience.test.mjs; npx.cmd tsc --noEmit`
Expected: PASS and exit code 0.

- [ ] **Step 5: Commit Task 2**

```powershell
git add src/utils/edgeSynthesis.ts src/app/api/tts/route.ts tests/tts-route-resilience.test.mjs; git commit -m "fix(tts): isolate Edge sockets per attempt with request coalescing and fallback telemetry"
```

---

### Task 3: Bangla Bornomala Phonetic Dictionary & Mini-Games Unification

**Files:**
- Create: `src/utils/bornomalaSpeech.ts`
- Modify: `src/components/BanglaBornomalaLab.tsx:131-156, 762-771, 852-903, 2007-2024`
- Modify: `src/components/BornomalaFlashcardModal.tsx:64-96`
- Modify: `src/components/BornomalaMiniGame.tsx:187-216`
- Modify: `src/components/BornomalaJuktobornoGame.tsx:46-71, 175-190, 240-335`
- Modify: `src/components/BornomalaMemoryGame.tsx:184-191`
- Modify: `src/components/BornomalaBalloonPopGame.tsx:200-218`
- Modify: `src/components/BornomalaNumberCountingGame.tsx:135-150`
- Modify: `src/components/BornomalaSequenceRunnerGame.tsx:135-152`
- Modify: `src/components/BornomalaWordBuilderGame.tsx:174-186, 235-245`
- Test: `tests/bornomala-speech.test.mjs`

**Interfaces:**
- Consumes: `BornomalaItem` (`src/data/bornomalaData.ts`), `EnglishAlphabetItem` (`src/data/englishAlphabetData.ts`)
- Produces (`src/utils/bornomalaSpeech.ts`):
  - `getBornomalaPureTtsText(item: BornomalaItem | EnglishAlphabetItem): string`
  - `getBornomalaRhymeTtsText(item: BornomalaItem | EnglishAlphabetItem): string`
  - `getSpeakableBanglaToken(token: string): string` (handles halants `"ক্"` -> `"ক"`, car marks `"া"` -> `"আ-কার"`, ffolas `"্র"` -> `"র-ফলা"`, bare nasal/confusable glyphs `"ঙ"` -> `"উঁয়ো"`, `"ঞ"` -> `"ইঁয়ো"`, `"ণ"` -> `"মূর্ধন্য ণ"`, `"ৎ"` -> `"খণ্ড ত"`, `"ং"` -> `"অনুস্বার"`, `"ঃ"` -> `"বিসর্গ"`, `"ঁ"` -> `"চন্দ্রবিন্দু"`, plus parenthetical chips `"কা (কাক)"` -> `"কা, কাক"`).
  - `getBornomalaAssetKey(item: BornomalaItem | EnglishAlphabetItem, mode: "pure" | "rhyme"): string` (e.g. `bornomala/v1-pure`, `bornomala/j1-rhyme`).
- Notice: Leave `bornomalaData.ts` displayed UI strings (`char`, `name`, `word`, `rhyme`) completely intact; resolve better spoken phonics via `bornomalaSpeech.ts` so visual pedagogy never breaks.

- [ ] **Step 1: Write failing tests for Bornomala phonetic resolution in `tests/bornomala-speech.test.mjs`**

```js
import test from "node:test";
import assert from "node:assert/strict";
import { loadTsModule } from "./helpers/loadTs.mjs";

test("Bangla bare vowels, confusing consonants, kars, and juktoborno resolve cleanly", () => {
  const {
    getBornomalaPureTtsText,
    getBornomalaRhymeTtsText,
    getSpeakableBanglaToken,
    getBornomalaAssetKey,
  } = loadTsModule("src/utils/bornomalaSpeech.ts");
  const data = loadTsModule("src/data/bornomalaData.ts");

  const byId = (arr, id) => arr.find((x) => x.id === id);

  // Vowels distinguish short vs long clearly
  assert.equal(getBornomalaPureTtsText(byId(data.VOWELS_DATA, "v1")), "স্বর অ");
  assert.equal(getBornomalaPureTtsText(byId(data.VOWELS_DATA, "v4")), "দীর্ঘ ঈ");

  // Bare nasal/special consonants avoid raw single-glyph ambiguity
  assert.equal(getBornomalaPureTtsText(byId(data.CONSONANTS_DATA, "c5")), "উঁয়ো");
  assert.equal(getBornomalaPureTtsText(byId(data.CONSONANTS_DATA, "c10")), "ইঁয়ো");
  assert.equal(getBornomalaPureTtsText(byId(data.CONSONANTS_DATA, "c15")), "মূর্ধন্য ণ");
  assert.equal(getBornomalaPureTtsText(byId(data.CONSONANTS_DATA, "c36")), "খণ্ড ত");

  // Juktoborno pure sound uses natural explanatory phrase instead of bare cluster
  const j1 = byId(data.JUKTOBORNO_DATA, "j1"); // ক্ষ -> শিক্ষক
  assert.ok(getBornomalaPureTtsText(j1).includes("শিক্ষক"));
  assert.ok(!/^[ক-হ\u09CD]+$/.test(getBornomalaPureTtsText(j1)));

  // Breakdown tokens normalize parenthetical examples & trailing halants
  assert.equal(getSpeakableBanglaToken("ক্"), "ক");
  assert.equal(getSpeakableBanglaToken("কা (কাক)"), "কা, কাক");
  assert.equal(getSpeakableBanglaToken("া"), "আ-কার");
  assert.equal(getBornomalaAssetKey(j1, "pure"), "bornomala/j1-pure");
  assert.ok(getBornomalaRhymeTtsText(j1).includes("শিক্ষক"));
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `node --test tests/bornomala-speech.test.mjs`
Expected: FAIL (`Cannot find module .../src/utils/bornomalaSpeech.ts`).

- [ ] **Step 3: Implement `src/utils/bornomalaSpeech.ts` and integrate across `BanglaBornomalaLab.tsx` + all Bornomala modals & games**

- Map every Bengali vowel (`v1`–`v11`), ambiguous consonant (`ঙ`/`c5` -> `"উঁয়ো"`, `ঞ`/`c10` -> `"ইঁয়ো"`, `ণ`/`c15` -> `"মূর্ধন্য ণ"`, `য` -> `"অন্তঃস্থ য"`, `র` -> `"ব-এ বিন্দু র"`, `শ` -> `"তালব্য শ"`, `ষ` -> `"মূর্ধন্য ষ"`, `স` -> `"দন্ত্য স"`, `ড়` -> `"ড-এ শূন্য ড়"`, `ঢ়` -> `"ঢ-এ শূন্য ঢ়"`, `য়` -> `"অন্তঃস্থ য়"`, `ৎ` -> `"খণ্ড ত"`, `ং` -> `"অনুস্বার"`, `ঃ` -> `"বিসর্গ"`, `ঁ` -> `"চন্দ্রবিন্দু"`), all `KAR_DATA` (`"আ-কার, যেমন কাক"` on pure mode or concise `item.name` with natural comma flow), and `JUKTOBORNO_DATA` (`"${item.char}, ক্ এবং ষ মিলে ক্ষ, যেমন ${item.word}"` style derived from `item.name`/`item.word`). Keep `EnglishAlphabetItem` using `item.phonicsTtsPrompt || ...` for phonics and `item.speechPrompt` for rhyme.
- Update `BanglaBornomalaLab.tsx` (`selectAndSpeakItem`, `handleSpeakPure`, `handleSpeakRhyme`, breakdown chip handler replacing local `BANGLA_BREAKDOWN_SPEECH_MAP` & `getSpeakableBreakdownPart`), `BornomalaFlashcardModal.tsx`, `BornomalaMiniGame.tsx`, `BornomalaJuktobornoGame.tsx` (wrap raw `${puzzle.conjunct}` / `${bubble.char}` through `getSpeakableBanglaToken`!), `BornomalaMemoryGame.tsx`, `BornomalaBalloonPopGame.tsx`, `BornomalaNumberCountingGame.tsx`, `BornomalaSequenceRunnerGame.tsx`, and `BornomalaWordBuilderGame.tsx` (passing `assetKey` when calling `safeSpeak`).

- [ ] **Step 4: Run tests + typecheck**

Run: `node --test tests/bornomala-speech.test.mjs; npx.cmd tsc --noEmit`
Expected: PASS and exit code 0.

- [ ] **Step 5: Commit Task 3**

```powershell
git add src/utils/bornomalaSpeech.ts src/components/BanglaBornomalaLab.tsx src/components/BornomalaFlashcardModal.tsx src/components/BornomalaMiniGame.tsx src/components/BornomalaJuktobornoGame.tsx src/components/BornomalaMemoryGame.tsx src/components/BornomalaBalloonPopGame.tsx src/components/BornomalaNumberCountingGame.tsx src/components/BornomalaSequenceRunnerGame.tsx src/components/BornomalaWordBuilderGame.tsx tests/bornomala-speech.test.mjs; git commit -m "feat(bornomala): unify Bangladeshi Bangla phonetic speech resolver across lab and mini-games"
```

---

### Task 4: Expressive Prosody Grouping, Quoted-Dialogue Inference & Token Parity

**Files:**
- Modify: `src/utils/prosodyAnalyzer.ts:18-45, 110-265, 375-685`
- Test: `tests/prosody-analyzer.test.mjs`

**Interfaces:**
- Consumes: `AudioRhymeStory` (`src/data/rhymesData.ts`), `BgmMood` (`src/utils/audioBgm.ts`)
- Produces (`src/utils/prosodyAnalyzer.ts`):
  - Adds optional `assetKey?: string` to `ExpressiveSegment` (e.g. `rhymes/${item.id}-${voice}-l${seg.lineIndices.join("_")}`) for stable line-pinned custom human override lookup regardless of start line.
  - Updates `splitLineIntoSubSegments` so **Solo mode** does not emit separate prefix label clips (`"দাদু"` -> `"দাদু, <bodyText>"` keeping exact UI `wordTargets` token alignment) and does not break lines mid-quote (`'...'`/`“...”`).
  - Updates **Duet mode** to infer speaker persona on quoted dialogue lines inside stories (`"মাকে খুঁজি"`, `"দীপের ভাবনা"`, `"নিতুর নীল গাড়ি"`) from preceding verb cues (`মা বলল` -> `didimoni`, `বাবা বলল` -> `shikkhok`, `টুটুল বলল` / `নিতু বলল` / `দীপ বলল` / `মেয়েটি বলল` -> `khukumoni`, etc.) and sets segment `duetSpeaker` + `voice` accordingly.
  - Expands `canGroupNextLine` up to 4 rhythmic poem lines / 180 chars when sharing the same speaker in non-repeat mode (allowing balanced couplets ending in a single `।` when part of a poem stanza, while keeping story paragraphs cohesive).
  - Exports `computeTokenWeight(displayWord: string): number` adding pause duration weight for trailing `,`, `—`, `;`, `।`, `?`, `!` so client karaoke fallback (`words: []`) stays synchronized across punctuation pauses.

- [ ] **Step 1: Write failing tests covering Solo prefix merge, Duet quoted story switching, couplet grouping & punctuation token weights in `tests/prosody-analyzer.test.mjs`**

```js
import test from "node:test";
import assert from "node:assert/strict";
import { loadTsModule } from "./helpers/loadTs.mjs";

test("Solo mode merges colon speaker prefix and keeps 1:1 token parity without quote fragmentation", () => {
  const { buildExpressiveSequence } = loadTsModule("src/utils/prosodyAnalyzer.ts", { "./audioBgm": {}, "@/data/rhymesData": {} });
  const { RHYMES_STORIES_DATA } = loadTsModule("src/data/rhymesData.ts");

  const moylarBakso = RHYMES_STORIES_DATA.find((r) => r.id === "c3-1");
  const soloSeq = buildExpressiveSequence(moylarBakso, 0, {
    mood: "melody", playbackSpeed: 1, effectiveVoice: "didimoni", isDuetMode: false, isRepeatMode: false,
  });

  // First line ("দাদু : বুঝলে হারুন...") must NOT emit standalone "দাদু" mini segment
  assert.ok(soloSeq[0].text.startsWith("দাদু, বুঝলে হারুন"));
  assert.equal(soloSeq[0].wordTargets[0].displayWord, "দাদু");
  assert.equal(soloSeq[0].wordTargets[1].displayWord, "বুঝলে");
});

test("Duet mode switches character voices on single-quoted story dialogue (মাকে খুঁজি)", () => {
  const { buildExpressiveSequence } = loadTsModule("src/utils/prosodyAnalyzer.ts", { "./audioBgm": {}, "@/data/rhymesData": {} });
  const { RHYMES_STORIES_DATA } = loadTsModule("src/data/rhymesData.ts");

  const makeKhuji = RHYMES_STORIES_DATA.find((r) => r.id === "pp-st3");
  const duetSeq = buildExpressiveSequence(makeKhuji, 1, {
    mood: "melody", playbackSpeed: 1, effectiveVoice: "didimoni", isDuetMode: true, isRepeatMode: false,
  });

  const voicesUsed = new Set(duetSeq.slice(0, 6).map((s) => s.voice));
  assert.ok(voicesUsed.has("khukumoni"), "Expected child speaker voice on টুটুল quoted dialogue");
  assert.ok(voicesUsed.has("didimoni"), "Expected mother/narrator voice on মা dialogue");
});

test("Rhymes group into cohesive stanzas without excessive tiny clips and weight punctuation pauses", () => {
  const { buildExpressiveSequence, computeTokenWeight } = loadTsModule("src/utils/prosodyAnalyzer.ts", { "./audioBgm": {}, "@/data/rhymesData": {} });
  const { RHYMES_STORIES_DATA } = loadTsModule("src/data/rhymesData.ts");

  const ataGache = RHYMES_STORIES_DATA.find((r) => r.id === "c1-1");
  const seq = buildExpressiveSequence(ataGache, 0, {
    mood: "melody", playbackSpeed: 1, effectiveVoice: "didimoni", isDuetMode: false, isRepeatMode: false,
  });
  assert.equal(seq.length, 1);
  assert.ok(computeTokenWeight("বাংলাদেশ।") > computeTokenWeight("বাংলাদেশ"));
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `node --test tests/prosody-analyzer.test.mjs`
Expected: FAIL (`assert.ok(soloSeq[0].text.startsWith("দাদু, বুঝলে হারুন"))` / `computeTokenWeight is not a function`).

- [ ] **Step 3: Implement updates in `src/utils/prosodyAnalyzer.ts`**

- Implement `computeTokenWeight(displayWord)` returning character weight + pause weight (`+6` for `।`/`॥`/`?`/`!`/`.`, `+3` for `,`/`;`/`—`, bounded >= 2).
- Update `splitLineIntoSubSegments` so `!isDuetMode` merges `prefixLabel` into `${prefixLabel}, ${bodyText}` cleanly skipping the standalone `:` punctuation token from `wordTargets` while mapping `prefixLabel` -> index 0 and `bodyText` tokens sequentially; when `!isDuetMode`, skip `quoteSplitRegex` splitting completely (keeping full sentence whole unless >165 chars); when `isDuetMode`, infer speaker persona for each quoted clause from the narration immediately before it (matching character names in `before` like `টুটুল`, `নিতু`, `দীপ`, `বাবা`, `মা`, `বেলুন`, `ঘুড়ি`, `পাখি`, `দাদু`, `হারুন`, `মেয়েটি`, etc.).
- Update `canGroupNextLine` & `buildExpressiveSequence`: for `category === "ছড়া ও কবিতা"` (and `English Rhymes` poetry), group up to `4` lines / `180` chars if `!SCRIPT_SPEAKER_RE`, not `isDuetMode` speaker change, not ending with `॥`, and allow joining a mid-couplet `।` (connecting with a space cleanly when `currTrimmed` already ends in `,`/`।`!). Populate optional `assetKey: "rhymes/${item.id}-${voice}-l${seg.lineIndices.join("_")}"`.

- [ ] **Step 4: Run tests + typecheck**

Run: `node --test tests/prosody-analyzer.test.mjs; npx.cmd tsc --noEmit`
Expected: PASS and exit code 0.

- [ ] **Step 5: Commit Task 4**

```powershell
git add src/utils/prosodyAnalyzer.ts tests/prosody-analyzer.test.mjs; git commit -m "feat(prosody): coalesce solo dialogue, infer quoted duet voices, and group poetry stanzas"
```

---

### Task 5: Client Web Audio Engine — Silence Trim, Rate Fix, Lookahead Scheduling & Karaoke Sync

**Files:**
- Create: `src/utils/audioTrim.ts`
- Modify: `src/utils/mobileSpeech.ts:31-100, 317-370, 493-785, 869-1150`
- Modify: `src/components/AudioRhymesCorner.tsx:200-275, 759-955, 1630-1695`
- Test: `tests/audio-engine.test.mjs`

**Interfaces:**
- Consumes: `studioAcoustics.ts`, `prosodyAnalyzer.ts` (`computeTokenWeight`, `ExpressiveSegment`, `normalizeTokenForMatch`), `audioBgm.ts`
- Produces:
  - `src/utils/audioTrim.ts`: `computeTrimmedSampleBounds(samples: ArrayLike<number>, sampleRate: number, options?: { threshold?: number; padStartMs?: number; padEndMs?: number }): { startSample: number; endSample: number }`
  - `src/utils/mobileSpeech.ts`:
    - `computeClientPlaybackRate(rawRate?: number, serverPct?: number): number` (returns `1.0` when `serverPct !== 0`, never doubly warping audio)
    - `alignWordTimingsToTargets(words, targets, totalDurationMs)` exported for testing (using `computeTokenWeight` when `words.length === 0`)
    - `peekDecodedExpressiveBundle(segment: ExpressiveSegment): DecodedExpressiveBundle | null` for synchronous lookahead buffer checks
    - Web Audio decoded `safeSpeak()` playback with silence trim + fade-in/out (retaining `sharedAudio` fallback if Web Audio unavailable) and `assetKey?: string` propagation in `SafeSpeakOptions` + `getExpressiveBundleUrl`
    - Lookahead `AudioContext.currentTime` segment scheduler (`scheduleAtCtxTime?: number` option inside `playExpressiveSegment` / `startBufferSegmentPlayback`) so consecutive preloaded buffers chain with exact `pauseAfterMs` without React `setTimeout` gap drift.
  - `src/components/AudioRhymesCorner.tsx`: adds `isBuffering` UI state; defers `setCurrentLineIndex` / `setCurrentWordIndex` to `onStart` / `onWordHighlight` so lines do not visually highlight 7 seconds before audio starts.

- [ ] **Step 1: Write failing unit tests for silence trimming, desktop rate fix & pause-aware karaoke fallback in `tests/audio-engine.test.mjs`**

```js
import test from "node:test";
import assert from "node:assert/strict";
import { loadTsModule } from "./helpers/loadTs.mjs";

test("computeTrimmedSampleBounds trims 1.5s trailing silence without eating onset", () => {
  const { computeTrimmedSampleBounds } = loadTsModule("src/utils/audioTrim.ts");
  const sr = 24000;
  const totalSamples = Math.round(sr * 1.9); // 1900ms matching Edge "অ" output
  const buf = new Float32Array(totalSamples);
  // Put speech burst between 100ms and 280ms
  for (let i = Math.round(sr * 0.1); i < Math.round(sr * 0.28); i++) {
    buf[i] = 0.25 * Math.sin(i * 0.1);
  }
  const { startSample, endSample } = computeTrimmedSampleBounds(buf, sr);
  assert.ok(startSample <= Math.round(sr * 0.1));
  assert.ok(endSample >= Math.round(sr * 0.28));
  assert.ok(endSample < Math.round(sr * 0.45), "Expected trailing dead silence trimmed below 450ms");

  // Silent array returns full safe span without negative/inverted indices
  const silent = new Float32Array(4800);
  const sBounds = computeTrimmedSampleBounds(silent, sr);
  assert.equal(sBounds.startSample, 0);
  assert.equal(sBounds.endSample, 4800);
});

test("computeClientPlaybackRate never applies desktop double-warp when server rate is active", () => {
  const { computeClientPlaybackRate } = loadTsModule("src/utils/mobileSpeech.ts", {
    "./audioBgm": { bgmEngine: {} },
    "./studioAcoustics": { studioAcoustics: {} },
    "./prosodyAnalyzer": { normalizeTokenForMatch: (s) => s, computeTokenWeight: () => 4 },
  });
  assert.equal(computeClientPlaybackRate(0.85, -6), 1.0);
  assert.equal(computeClientPlaybackRate(0.88, -6), 1.0);
  assert.equal(computeClientPlaybackRate(1.0, 0), 1.0);
});

test("alignWordTimingsToTargets allocates longer dwell on punctuation stops when server words missing", () => {
  const { alignWordTimingsToTargets } = loadTsModule("src/utils/mobileSpeech.ts", {
    "./audioBgm": { bgmEngine: {} },
    "./studioAcoustics": { studioAcoustics: {} },
    "./prosodyAnalyzer": {
      normalizeTokenForMatch: (s) => s.replace(/[।,]/g, ""),
      computeTokenWeight: (w) => w.replace(/[।,]/g, "").length + (/[।]/.test(w) ? 6 : /[,]/.test(w) ? 3 : 0),
    },
  });
  const targets = [
    { lineIndex: 0, wordIndex: 0, displayWord: "তাই,", normalized: "তাই" },
    { lineIndex: 0, wordIndex: 1, displayWord: "যাই", normalized: "যাই" },
  ];
  const events = alignWordTimingsToTargets([], targets, 1000);
  assert.equal(events.length, 2);
  // First word with comma pause must receive >55% of total duration
  assert.ok(events[1].offsetMs > 550);
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `node --test tests/audio-engine.test.mjs`
Expected: FAIL (`Cannot find module .../src/utils/audioTrim.ts`).

- [ ] **Step 3: Implement `src/utils/audioTrim.ts`, update `src/utils/mobileSpeech.ts` and `src/components/AudioRhymesCorner.tsx`**

- In `src/utils/audioTrim.ts`: scan RMS/peak envelope across mono or channel-0 samples (threshold default `0.0045` ~ `-47dB`), keep `padStartMs = 20` before first speech peak and `padEndMs = 65` after last speech peak, clamp safely `[0, samples.length]`, guard silent arrays cleanly (`startSample: 0, endSample: samples.length`). Add `trimAudioBuffer(ctx, buffer)` helper in `mobileSpeech.ts` (if trimmed window reduces tail by `>120ms` and retains `>=80ms` audio, slice into a trimmed `AudioBuffer`).
- In `src/utils/mobileSpeech.ts`:
  - Export `computeClientPlaybackRate` returning `1.0` when `serverPct !== 0` (only scale client-side if server returned `0` and requested speed differs from `1.0`).
  - Export `alignWordTimingsToTargets` using `computeTokenWeight(t.displayWord)` when `words.length === 0`.
  - Pass optional `assetKey` in `getTtsAudioUrl` and `getExpressiveBundleUrl`.
  - Upgrade `safeSpeak` to decode resolved blob via `studioAcoustics.getContext().decodeAudioData` -> `trimAudioBuffer` -> `ctx.createBufferSource()` + 10ms fade-in / 18ms fade-out (with automatic fallback to `sharedAudio` `HTMLAudioElement` if Web Audio context/decode fails). Never abort in-flight cacheable `resolveAudioSource` fetches on click swap.
  - Add `scheduleAtCtxTime?: number` option / `onPreEndSchedule?: (endCtxTime: number) => void` in `startBufferSegmentPlayback` so when `AudioRhymesCorner` has the next segment pre-decoded (`peekDecodedExpressiveBundle(queue[qPos + 1])`), it schedules the next `AudioBufferSourceNode` seamlessly at `exactEndCtxTime + pauseAfterMs / 1000` without `setTimeout` wake latency!
- In `src/components/AudioRhymesCorner.tsx`:
  - Add `isBuffering` state (`setIsBuffering(true)` right when `playQueueSegment` starts waiting, cleared inside `onStart` / `stopAudio` / `onError`), showing a clean pulsing indicator near the active play button.
  - Remove optimistic `setCurrentLineIndex(seg.lineIndices[0])` / `setCurrentWordIndex(...)` BEFORE `playExpressiveSegment` resolves (`lines 776-777`); let `onStart` + `onWordHighlight` drive `currentLineIndex` and `currentWordIndex` once playback actually begins.

- [ ] **Step 4: Run all tests + typecheck**

Run: `node --test tests/audio-engine.test.mjs; npx.cmd tsc --noEmit`
Expected: PASS and exit code 0.

- [ ] **Step 5: Commit Task 5**

```powershell
git add src/utils/audioTrim.ts src/utils/mobileSpeech.ts src/components/AudioRhymesCorner.tsx tests/audio-engine.test.mjs; git commit -m "feat(audio): add silence trimming, fix desktop double-rate, add lookahead scheduling and buffer-synced highlights"
```

---

### Task 6: Pre-Generate Complete Static Cache, Build `.next/` & End-to-End Live Verification

**Files:**
- Modify: `scripts/pregenerate-rhymes-audio.mjs:1-233`
- Generate: `public/audio/tts-cache/<hash>.mp3` & `<hash>.meta.json`
- Build: `.next/` (tracked per `GEMINI.md`)

**Interfaces:**
- Consumes: `src/utils/ttsText.ts`, `src/utils/ttsProviders.ts`, `src/utils/prosodyAnalyzer.ts`, `src/utils/bornomalaSpeech.ts`, `src/data/bornomalaData.ts`, `src/data/englishAlphabetData.ts`, `src/data/rhymesData.ts`
- Produces: deterministic canonical `.mp3` + `.meta.json` cache covering all Bornomala items (`pure` + `rhyme` for primary `nabanita`/`ana` voices) and all 131 `RHYMES_STORIES_DATA` items (canonical `1.0x` `melody` solo + auto-duet defaults).

- [ ] **Step 1: Refactor `scripts/pregenerate-rhymes-audio.mjs`**

- Remove duplicated `PERSONA_CONFIGS` / `sanitizeTextForTTS` and load `src/utils/ttsText.ts`, `src/utils/ttsProviders.ts`, `src/utils/bornomalaSpeech.ts`, and `src/utils/prosodyAnalyzer.ts` directly.
- Add CLI flag `--scope=all|rhymes|bornomala` (default `"all"`, removing hardcoded `limit: 10` when `--scope=all` unless `--limit=N` explicitly passed).
- Use isolated fresh `MsEdgeTTS` per synthesis with 3-attempt bounded backoff (never pooled shared socket!).
- Write binary `<hash>.mp3` + `<hash>.meta.json` via `writeStaticCacheEntry`. Print exact counts and total disk size in MB at completion.

- [ ] **Step 2: Dry-run & size check, then execute pre-generation**

Run:
1. `node scripts/pregenerate-rhymes-audio.mjs --scope=all --dry-run` -> inspect total unique synthesis count cleanly.
2. `node scripts/pregenerate-rhymes-audio.mjs --scope=all` -> verify zero failures (re-run once idempotently to fill any transient gaps until `Failed=0`). Check `public/audio/tts-cache` total disk footprint.

- [ ] **Step 3: Full verification suite + production build**

Run:
```powershell
node --test tests/*.test.mjs; npx.cmd tsc --noEmit; npm.cmd run build
```
Expected: All tests PASS, zero TS errors, clean production build in `.next/`.

- [ ] **Step 4: Restart `:4001` server cleanly and verify live in Playwright / browser subagent**

- Restart background server on `4001` cleanly (`$env:NODE_ENV="production"; $env:PORT="4001"; node server.js`) so new `.next/` & `public/audio/tts-cache/` load.
- Verify on live `http://localhost:4001/bornomala` and `http://localhost:4001/rhymes`:
  - `GET /api/tts?capabilities=1` returns updated `staticCacheCount` (`> 500`).
  - Concurrent/sequential requests across `/bornomala` (`অ`, `ঙ`, `ঞ`, `ণ`, `ৎ`, `ক্ষ`, `জ্ঞ`, `আ-কার`, breakdown chips) and `/rhymes` (`তাই তাই তাই`, `আতা গাছে তোতা পাখি`, `মামার বাড়ি`, `মাকে খুঁজি`, `ময়লার বাকসো`) hit `X-TTS-Provider: static-cache` (`<100ms`), ZERO `google-fallback`, ZERO `status: 0` aborted fetches, and synchronized Duet speaker + karaoke highlighting!

- [ ] **Step 5: Stage, commit (including `.next/` & static cache), and push to `origin/main` per `GEMINI.md`**

```powershell
git add -A; git status; git commit -m "feat(voiceover): upgrade Bangla phonetics, Edge reliability, Web Audio smoothing, and full static pre-cache"; git push origin main
```
