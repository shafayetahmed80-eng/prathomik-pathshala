# Voiceover Accuracy & Smoothness — Design Specification

**Date:** 2026-12-13  
**Scope:** বর্ণমালা ল্যাব (`/bornomala`, including modals and mini-games), গল্প ও ছড়ার অডিও কর্নার (`/rhymes`), and shared TTS / Web Audio infrastructure (`/api/tts`, client playback, prosody, pre-generation).

---

## 1. Intent & Why

Users want voiceover across **বর্ণমালা ল্যাব (`BanglaBornomalaLab`)** and **গল্প ও ছড়ার অডিও কর্নার (`AudioRhymesCorner`)** to sound accurate in standard Bangladeshi Bangla pronunciation and smooth in pacing, rhythm, and responsiveness — approaching the clarity and flow of curated Bangla primary-school learning videos, without pauses, stutters, or robotic drops.

Live browser verification on `http://localhost:4001` (`/bornomala`, `/rhymes`) and server probing revealed why voiceover currently degrades:
1. **Frequent silent drops to `google-fallback` (32kbps, `words: []`, 6.4s–10.7s latency):** `src/app/api/tts/route.ts` pools one shared `MsEdgeTTS` client per voice (`edgeClients`). Concurrent segment/preload fetches share one socket; if one stream drops or stalls, `resetEdgeClient()` closes the socket for all in-flight siblings, quickly hitting `MAX_CONSECUTIVE_FAILURES = 4` and opening the 20s circuit breaker onto robotic Google Translate TTS. Additionally, `google-fallback` responses omit `X-TTS-Fallback-Reason`.
2. **Near-empty static pre-cache:** `public/audio/tts-cache/` currently contains only 5 `.json` bundles against 131 rhymes/stories in `src/data/rhymesData.ts` plus Bornomala data.
3. **Edge SSML tag rejection:** Direct probing showed Microsoft Edge's `readaloud/edge/v1` WebSocket immediately closes streams (`Stream closed before turn.end`) if `<break>` or `<emphasis>` SSML tags are injected inside `<prosody>`.
4. **Bornomala pronunciation ambiguity, long dead tails, and desktop speed-warping:** Bare letters/conjuncts (`ঙ`, `ঞ`, `ণ`, `ৎ`, `ক্ষ`, `জ্ঞ`, etc.) produce ambiguous single-glyph utterances (e.g., `"অ"` plays `160ms` of speech padded inside `1872ms` audio, ~1.6s dead trailing silence). Desktop `safeSpeak()` in `src/utils/mobileSpeech.ts` also applies `HTMLAudio.playbackRate` time-stretching *on top* of server-adjusted `rate`, adding vocal tremor. Several mini-games (`BornomalaJuktobornoGame`, etc.) send raw conjuncts/letters directly instead of speakable Bangla phonics cues.
5. **Over-fragmented prosody & optimistic highlight stalls in `/rhymes`:** `src/utils/prosodyAnalyzer.ts` splits normal-mode speaker tags (`দাদু :`) into tiny standalone HTTP calls and cuts sentences mid-quote (`'...'`) into separate clips without switching speaker voices on quoted stories like `"মাকে খুঁজি"`. Meanwhile, `AudioRhymesCorner` activates `aria-current="true"` within `~437–980ms` before first audio arrives (`7–10s` wait when falling back).

---

## 2. Goals, Non-Goals, Anti-Goals

### Goals
- **Near-zero runtime fallbacks & instant playback:** Eliminate shared-socket WebSocket drops, deduplicate concurrent identical TTS requests on server, retry cleanly on fresh sockets, surface fallback diagnostics, and expand pre-generated static cache (`public/audio/tts-cache/`) to cover all Bornomala items and all 131 rhymes/stories in canonical voices/speeds.
- **Bangla phonetic clarity across Bornomala & mini-games:** Standardize speakable Bangladeshi Bangla phonics/letter prompts across vowels, consonants, kar marks, juktoborno, breakdown chips, flashcards, and mini-games; trim long leading/trailing silence tails on decoded clips; eliminate desktop double speed-warping.
- **Smooth, expressive Rhymes & Story flow:** Synthesize cohesive couplets/stanzas and unsplit solo sentences, infer speaker voices for quoted story dialogue in Duet mode, schedule consecutive buffered segments via lookahead `AudioContext.currentTime` (minimizing JS timer jitter), pause-weight fallback word-sync for zero-metadata providers, and tie UI line/word highlights strictly to actual audio playback start.
- **Optional human-recorded override hook:** Support drop-in custom `.mp3` files under `public/audio/custom/` so human-recorded Bornomala or signature rhymes take priority automatically with zero code changes.

### Non-Goals
- Training custom neural TTS weights, cloning YouTube voices, or making neural speech TTS sing musical melodies (YouTube video embeds remain optional reference media).
- Changing NCTB 2026 curriculum text, stories, poems, or visual layouts outside playback status indicators.
- Rewriting English phonics copy (`src/data/englishAlphabetData.ts` already defines explicit `phonicsTtsPrompt` and `phonicsTtsCue`).

### Anti-Goals
- Never cache `google-fallback` responses in static disk cache or client persistent CacheStorage.
- Never silently mask repeated fallbacks without `X-TTS-Fallback-Reason` telemetry.
- Never bloat git history with multi-speed × multi-mood × multi-persona Cartesian pre-cache files (keep pre-cache strictly to canonical defaults + compact format).

---

## 3. Constraints

- **Edge WebSocket SSML limitation:** Edge (`wss://.../readaloud/edge/v1`) only accepts `<prosody pitch rate volume>` wrapping plain text; SSML `<break>` / `<emphasis>` remain scoped exclusively to Azure Speech REST (`src/utils/ttsProviders.ts`), and style prompts exclusively to Gemini Audio TTS.
- **Platform audio constraints:** Must preserve single shared `AudioContext` (`src/utils/studioAcoustics.ts`), user-gesture audio unlock (`unlockMobileAudio`), and `HTMLAudioElement` fallback if `decodeAudioData` fails (e.g., restricted mobile browsers).
- **Repository policy (`GEMINI.md`):** Updated `.next/` build artifacts must accompany `src/` changes, verified with `npx tsc --noEmit`, `npm run build`, and live browser checks on `http://localhost:4001`.

---

## 4. Approaches Considered & Selected Choice

1. **Approach 1 (Base Pick): Reliable Edge + Compact Full Static Cache + Bangla Phonetics/Prosody + Web Audio Smoothing** — Zero external runtime cost, eliminates socket drops, instant cached playback, cleaner Bangla articulation & smooth segment transitions. *Trade-off:* Uses neural Edge speech synthesis (no singing synthesis).
2. **Approach 2: One-Time Pro AI Pre-Generation (BYOK Gemini/Azure into Static Cache)** — Higher dramatic expression/SSML breaks baked into static cache using owner's API key once offline. *Trade-off:* Requires upfront paid/quota API key and careful word-timing estimation since Gemini returns `words: []`.
3. **Approach 3 (Optional Extension): Human `.mp3` Custom Override Manifest** — Lets recorded `.mp3` assets replace TTS per item ID in `public/audio/custom/`. *Trade-off:* Requires manual voice recordings where used.

**Decision (`my call`, aligned with user approval `"হ্যা আগান"`):** Build **Approach 1** cleanly AND include the lightweight **Approach 3** custom `.mp3` override resolver in `/api/tts` + manifest, while preserving Approach 2's offline `--provider=gemini|azure` CLI pre-generation flag in `scripts/pregenerate-rhymes-audio.mjs`.

---

## 5. Architecture & Component Design

### 5.1 Resilient TTS API & Custom Override (`src/app/api/tts/route.ts`, `src/utils/ttsProviders.ts`, shared `src/utils/ttsText.ts`)
- **Extract shared text/persona config (`src/utils/ttsText.ts`):** Move `PERSONA_CONFIGS`, delta clamp helpers, and `sanitizeTextForTTS` out of `route.ts` and `pregenerate-rhymes-audio.mjs` so runtime cache-key hashing and pre-generation never drift.
- **Fix punctuation sanitization in `sanitizeTextForTTS`:** Preserve comma/daari breathing cadence cleanly (`:` in inline contexts normalized to natural comma/pause phrasing rather than harsh `—`, parentheses mapped gently to comma pauses) without altering WordBoundary alignment unexpectedly.
- **Eliminate shared-socket suicide in Edge TTS:**
  - Replace shared `edgeClients` map reuse across concurrent requests with **isolated per-synthesis `MsEdgeTTS` instances** (closed cleanly in `finally` after `audioStream.on("end")` / error) PLUS **server-side in-flight coalescing (`inFlightEdgeMap` keyed by `cacheKey`)** so duplicate concurrent client fetches await one upstream call instead of hammering Microsoft WebSockets.
  - Use bounded retry policy (up to 3 attempts on fresh connections with short jittered backoff `100ms`, `250ms`; attempt 1 timeout `5500ms`, retries `7000ms`), strictly keeping the requested `edgeVoice` persona so gender/character never mutates mid-story.
  - Increment `consecutiveEdgeFailures` only when a full request exhausts all Edge attempts (not per transient stream glitch), and attach `X-TTS-Fallback-Reason` header on **all** fallback responses including `google-fallback`.
- **Optional Human Audio Slot (Approach 3 hook):**
  - Support a declarative manifest / lookup (`public/audio/custom/manifest.json` optional + deterministic key lookup e.g. `bornomala/<id>.mp3` or `rhymes/<itemId>-line-<n>.mp3` or hash override passed via optional query `assetKey`). Resolved ahead of live Edge/Tier-2 synthesis when present and returns `X-TTS-Provider: custom-human` with immutable caching. *(Open call: use optional `assetKey` query param from trusted client items when known, so custom `.mp3` overrides don't require extra filesystem globs on arbitrary text).*

### 5.2 Scalable Static Pre-Cache (`scripts/pregenerate-rhymes-audio.mjs` & `ttsProviders.ts`)
- **Compact cache format:** Store binary audio (`<hash>.mp3` or `<hash>.wav`) alongside lightweight `<hash>.meta.json` (`words`, `durationMs`, `provider`, `contentType`) in `public/audio/tts-cache/`, eliminating ~33% base64 JSON bloat while maintaining backward compatibility reading existing 5 legacy `<hash>.json` bundles in `readStaticCacheEntry`.
- **Coverage & size budget (my call):** Expand `scripts/pregenerate-rhymes-audio.mjs` (`--scope=all|bornomala|rhymes`) to pre-generate:
  1. All Bornomala Bangla items (`VOWELS_DATA`, `CONSONANTS_DATA`, `KAR_DATA`, `JUKTOBORNO_DATA`, `NUMBERS_DATA` = 177 items: both `pureSound` + `speechPrompt` at canonical rate `-6%`) + key English alphabet (`ENGLISH_ALPHABET_DATA` + `ENGLISH_NUMBERS_DATA`) for default teacher voice (`nabanita` / `ana`).
  2. All 131 `RHYMES_STORIES_DATA` items in canonical `melody` / `1.0x` default (`didimoni` / `buddy` solo + auto-duet character voices on dialogue stories).
- **Speed variant caching rule (my call):** Static hash covers canonical `1.0x` playback; when a user selects `0.75x` or `1.25x` in AudioRhymesCorner, request server Edge synthesis dynamically (`rateDelta`) so pitch stays natural while keeping disk cache compact (~1× instead of 3×). *Alternative left to user check if desired:* omit `0.75x/1.25x` server re-fetch if user prefers client speed scaling on pre-cached audio.

### 5.3 Bornomala Phonetics & Game Unification (`src/utils/bornomalaSpeech.ts`, `src/data/bornomalaData.ts`, `BanglaBornomalaLab.tsx`, modals & games)
- **Shared Bangla Phonetics Dictionary (`src/utils/bornomalaSpeech.ts`):**
  - Provide curated TTS-ready phonetic text (`getBornomalaPureTtsText(item)`, `getBornomalaPromptTtsText(item)`, `getSpeakableBreakdownPart(token)`) without altering displayed educational UI text (`char`, `name`, `word`, `rhyme` remain 100% intact for visual teaching!).
  - Disambiguate vowels (`স্বর অ`, `স্বর আ`, `হ্রস্ব ই`, `দীর্ঘ ঈ`, `হ্রস্ব উ`, `দীর্ঘ ঊ`, `ঋ`, `এ`, `ঐ`, `ও`, `ঔ`), nasal/retroflex/silent consonants (`ঙ` -> `"উঁয়ো"`, `ঞ` -> `"ইঁয়ো"`, `ণ` -> `"মূর্ধন্য ণ"`, `য` -> `"অন্তঃস্থ য"`, `র` -> `"ব-এ বিন্দু র"`, `শ` -> `"তালব্য শ"`, `ষ` -> `"মূর্ধন্য ষ"`, `স` -> `"দন্ত্য স"`, `ড়` -> `"ড-এ শূন্য ড়"`, `ঢ়` -> `"ঢ-এ শূন্য ঢ়"`, `য়` -> `"অন্তঃস্থ য়"`, `ৎ` -> `"খণ্ড ত"`, `ং` -> `"অনুস্বার"`, `ঃ` -> `"বিসর্গ"`, `ঁ` -> `"চন্দ্রবিন্দু"`), and kar marks so clicking an item speaks an unambiguous, child-friendly Bangladeshi pronunciation rather than clipped or misguessed phonemes. *(Note: During verification, verify actual Edge output audio duration/prosody for `"উঁয়ো"` vs `"ঙ"` and adjust spelling if Edge misreads `"উঁয়ো"`.)*
  - For **Juktoborno (`JUKTOBORNO_DATA`)**: `pureSound` TTS uses `"ক্ আর ষ মিলে ক্ষ, যেমন শিক্ষক"` or concise `"ক্ষ, যেমন শিক্ষক"` instead of unpronounceable bare clusters like `ষ্ণ`, `ক্ত`, `ম্প`, `ন্দ` alone. Update `BanglaBornomalaLab`, `BornomalaFlashcardModal`, `BornomalaMiniGame`, `BornomalaJuktobornoGame`, `BornomalaMemoryGame`, `BornomalaBalloonPopGame`, `BornomalaNumberCountingGame`, `BornomalaSequenceRunnerGame`, and `BornomalaWordBuilderGame` to call the shared speech resolver.
  - **Fix Parenthetical Breakdown Chips (`BanglaBornomalaLab.tsx:2007`):** Normalize `"কা (কাক)"` -> `"কা, কাক"`, `"ফু (ফুল)"` -> `"ফু, ফুল"` cleanly rather than sending literal parentheses through `/api/tts` `sanitizeTextForTTS` (`...`).

### 5.4 Client Audio Engine & Web Audio Smoothing (`src/utils/mobileSpeech.ts`, `src/utils/studioAcoustics.ts`)
- **Remove Desktop Double Speed-Warp:** In `safeSpeak()` (`mobileSpeech.ts:1009-1013`), set `clientPlaybackRate = 1.0` whenever speed was already encoded into `/api/tts` (`serverPct !== 0` or `rate` param passed), eliminating browser granular pitch-preservation warble.
- **Web Audio Upgrade + Silence Trimming for `safeSpeak()`:**
  - Decode `safeSpeak()` fetched/cached blobs into `AudioBuffer` on the shared `studioAcoustics` `AudioContext` (falling back to `sharedAudio` `HTMLAudioElement` only if Web Audio context/decode fails).
  - Detect and trim leading silence (>25ms below `-48dB`) and trailing silence (>80ms tail below `-48dB`, keeping ~45ms natural release + `10ms` fade-in / `18ms` fade-out) directly on decoded `AudioBuffer` before playback — fixing the ~1.6s dead tail on short Bornomala sounds and snappy game responses while pre-decoding adjacent Bornomala items cleanly.
- **Lookahead Sample-Accurate Segment Chaining (`playExpressiveSegment` / sequence controller):**
  - Add a seamless lookahead scheduling hook (`scheduleNextExpressiveSegment` or sequence player in `mobileSpeech.ts`) where an already-decoded next `ExpressiveSegment` can be scheduled directly on `AudioContext.currentTime + pauseAfterMs / 1000` (with zero gap/microtask jitter between preloaded segments) rather than relying purely on JS `onended -> setTimeout -> Promise.then`.
  - Provide gentle cross-clip acoustic continuity: route BGM smooth ducking (`speaking` -> `pause` -> `idle`) using the scheduled transition timestamps.
- **Cleaner Fetch Cancellation / Preload Coalescing (`status: 0` fix):**
  - Keep `preloadedSrcMap` / `decodedBundleMap` fetches un-aborted when triggering preloads so cache writes finish cleanly; only discard playback callbacks via `activeRequestId` (avoid aborting browser HTTP cache fills on rapid Bornomala taps, or abort only superseded live streams after `CacheStorage` check). *(Builder detail: verify whether Playwright `status: 0` came from audio element source swap when `AudioRhymesCorner` / `BanglaBornomalaLab` reset `sharedAudio.src` mid-stream; switching `safeSpeak` to `fetch -> AudioBuffer` eliminates mid-load `<audio src>` aborts completely!)*
- **Pause-Aware Fallback Word Timing (`alignWordTimingsToTargets`):**
  - When server `words` array is empty (`azure`, `gemini`, `google-fallback`), weight word durations using character length **plus** trailing punctuation pause allowances (`,`, `—`, `।`, `?`, `!`) so karaoke highlights pause alongside punctuation instead of running ahead.

### 5.5 Expressive Prosody & Karaoke UI Sync (`src/utils/prosodyAnalyzer.ts`, `src/components/AudioRhymesCorner.tsx`)
- **Stop Over-Splitting Sentences:**
  - Do **not** split standalone `prefixLabel` (`দাদু :`) into an isolated HTTP call in Solo mode; combine cleanly into natural narration (e.g., `"দাদু বললেন, বুঝলে হারুন..."` inferred or `"দাদু, বুঝলে হারুন..."`, while preserving visual UI `wordTargets` alignment starting cleanly at body tokens or full tokens). Wait: for UI `wordTargets` alignment in `AudioRhymesCorner.tsx` where lines render literally as `দাদু : বুঝলে হারুন...`, check exact `wordTargets` mapping carefully so prepending `"বললেন"` doesn't desync `WordBoundary` tokens! *Cleanest design call:* In Solo mode, send `"দাদু, বুঝলে হারুন..."` (comma pause, same token count matching UI words `দাদু` + body!) inside ONE segment — zero extra words, zero extra HTTP request!
  - Do **not** split inside quoted strings (`quoteSplitRegex`) when in Solo mode (`!isDuetMode`); keep full sentence intact so Edge reads the complete emotional contour naturally.
  - Expand `canGroupNextLine` to group up to 4 rhythmic poem lines (~180 chars) across soft stops and even internal single `।` between paired rhyming lines when same speaker in Solo/Duet mode, so couplets/stanzas are synthesized in one natural breath.
- **True Quoted-Dialogue Speaker Inference in Duet Mode (`detectDuetSpeaker` & quote-split speaker):**
  - For stories with single/double quotes (like `"মাকে খুঁজি"` where `টুটুল মাকে বলল, '...'` and `মা বলল, '...'` or `বাবা বলল, '...'`), infer speaker per clause from attribution verbs (`মা বলল` -> `didimoni`, `বাবা বলল` -> `shikkhok`, `টুটুল বলল` / `খোকন` / `নিতু` -> `khukumoni`), so enabling `"দ্বৈত কণ্ঠ"` genuinely switches voices on story dialogue rather than staying stuck on `didimoni`.
- **Prevent Premature Karaoke Highlight During Buffering (`AudioRhymesCorner.tsx`):**
  - Track a lightweight `isBuffering` state while fetching the initial segment; do **not** call `setCurrentLineIndex` / `setCurrentWordIndex` optimistically before `onStart` / `onWordHighlight` fires when `activeBuffer` begins playing, avoiding a 7s frozen Line-1 highlight if live network fetch is slow.

---

## 6. Verification Plan (For Implementation Phase)

1. **Automated & Static Checks:**
   - `npx tsc --noEmit` and `npm run build` pass with zero errors.
   - Unit/diagnostic script verifying: (a) 0 unplanned `google-fallback` drops across 25 rapid concurrent/sequential `/api/tts` calls; (b) trimmed decoded durations on Bornomala short clips; (c) prosody segment counts & duet speaker assignment on `"তাই তাই তাই"`, `"আতা গাছে তোতা পাখি"`, `"মাকে খুঁজি"`, and `"ময়লার বাকসো"`.
2. **Pre-Cache Generation & Verification:**
   - Run `scripts/pregenerate-rhymes-audio.mjs --scope=all` cleanly and verify cache hit (`X-TTS-Provider: static-cache`) latency `<50ms` in API & browser tests.
3. **Live Browser Verification (`http://localhost:4001`):**
   - Browser check on `/bornomala` (স্বরবর্ণ, ব্যঞ্জনবর্ণ, কারচিহ্ন, যুক্তবর্ণ, মিনি-গেম) confirming `static-cache` / `edge` hits, zero `status: 0` aborted audio fetches, zero `google-fallback`, zero console errors.
   - Browser check on `/rhymes` confirming immediate buffering indicator followed by synchronized line/word karaoke highlights, genuine voice switching on both colon-script and quoted-dialogue stories (`ময়লার বাকসো`, `মাকে খুঁজি`) under `দ্বৈত কণ্ঠ`, and seamless transition timing.

---

## 7. Explicit Design Calls & Open Points for Builder / User Review

- **Call 1 (Architecture):** Proceeded with Approach 1 + optional Approach 3 (`public/audio/custom/` override hook) while keeping Tier-2 BYOK / offline CLI flags intact.
- **Call 2 (Compact Pre-Cache):** Switch new pre-generated files to binary `.mp3` + compact `.meta.json` (retaining legacy `.json` compatibility) and cache canonical `1.0x` defaults rather than `0.75x / 1.25x` permutations.
- **Call 3 (Solo Dialogue Prefix Timing):** Keep UI token parity by merging `দাদু : ...` into `"দাদু, ..."` in Solo mode instead of injecting unspoken/unrendered words (`"বললেন"`) that shift karaoke word highlighting.
- **Call 4 (Silence Trimming Threshold):** Client-side Web Audio silence trimming (`-48dB`) on decoded buffers rather than bundling heavy server-side `ffmpeg` binary dependencies.
