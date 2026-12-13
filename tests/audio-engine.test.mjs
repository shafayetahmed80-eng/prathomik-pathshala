import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { loadTsModule } from "./helpers/loadTs.mjs";

function makeFakeAudioBuffer(sampleRate, length, channels = 1, fillFn = null) {
  const channelData = Array.from({ length: channels }, (_, ch) => {
    const arr = new Float32Array(length);
    if (fillFn) fillFn(arr, ch);
    return arr;
  });
  return {
    sampleRate,
    length,
    numberOfChannels: channels,
    duration: length / sampleRate,
    getChannelData(ch) {
      return channelData[ch];
    },
  };
}

function createFakeWebAudioEnv({ currentTime = 10, decodeShouldFail = false, decodeFn = null } = {}) {
  const createdSources = [];
  const createdGains = [];
  const voiceInputNode = { id: "voiceInput" };
  let ctxTime = currentTime;

  const ctx = {
    get currentTime() {
      return ctxTime;
    },
    set currentTime(v) {
      ctxTime = v;
    },
    state: "running",
    destination: { id: "destination" },
    resume() {
      return Promise.resolve();
    },
    createGain() {
      const ops = [];
      const node = {
        ops,
        gain: {
          setValueAtTime(val, t) {
            ops.push({ type: "set", val, t });
          },
          linearRampToValueAtTime(val, t) {
            ops.push({ type: "ramp", val, t });
          },
        },
        connect() {},
        disconnect() {},
      };
      createdGains.push(node);
      return node;
    },
    createBuffer(channels, length, sampleRate) {
      return makeFakeAudioBuffer(sampleRate, length, channels);
    },
    createBufferSource() {
      const src = {
        buffer: null,
        playbackRate: { value: 1.0 },
        onended: null,
        startedAt: null,
        startedOffset: null,
        stopped: false,
        connectedTo: null,
        connect(target) {
          this.connectedTo = target;
        },
        disconnect() {},
        start(when = 0, offset = 0) {
          this.startedAt = when;
          this.startedOffset = offset;
        },
        stop() {
          this.stopped = true;
        },
      };
      createdSources.push(src);
      return src;
    },
    decodeAudioData(ab) {
      if (decodeShouldFail) {
        return Promise.reject(new Error("decode failed"));
      }
      if (decodeFn) {
        return Promise.resolve(decodeFn(ab));
      }
      const sr = 24000;
      const buf = makeFakeAudioBuffer(sr, Math.round(sr * 1.9), 1, (arr) => {
        for (let i = Math.round(sr * 0.1); i < Math.round(sr * 0.28); i++) {
          arr[i] = 0.25 * Math.sin(i * 0.1);
        }
      });
      return Promise.resolve(buf);
    },
  };

  return { ctx, voiceInputNode, createdSources, createdGains };
}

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

  // Empty array guard
  const emptyBounds = computeTrimmedSampleBounds(new Float32Array(0), sr);
  assert.equal(emptyBounds.startSample, 0);
  assert.equal(emptyBounds.endSample, 0);
});

test("trimAudioBuffer slices multi-channel buffers when dead tail > 120ms and keeps >= 80ms", () => {
  const { ctx } = createFakeWebAudioEnv();
  const { trimAudioBuffer } = loadTsModule("src/utils/mobileSpeech.ts", {
    "./audioBgm": { bgmEngine: { duckBgm() {}, stopBgm() {} } },
    "./studioAcoustics": { studioAcoustics: { getContext: () => ctx, getVoiceInputNode: () => null } },
    "./prosodyAnalyzer": { normalizeTokenForMatch: (s) => s, computeTokenWeight: () => 4 },
  });

  const sr = 24000;
  // Stereo buffer: channel 0 silent, channel 1 has speech 100ms-300ms, 1.5s trailing silence
  const stereo = makeFakeAudioBuffer(sr, Math.round(sr * 1.9), 2, (arr, ch) => {
    if (ch === 1) {
      for (let i = Math.round(sr * 0.1); i < Math.round(sr * 0.3); i++) {
        arr[i] = 0.2 * Math.sin(i * 0.12);
      }
    }
  });
  const trimmed = trimAudioBuffer(ctx, stereo);
  assert.equal(trimmed.numberOfChannels, 2);
  assert.ok(trimmed.duration < 0.45, `Expected trimmed stereo < 450ms, got ${trimmed.duration}`);
  assert.ok(trimmed.duration >= 0.08);

  // Short trailing silence (<= 120ms) keeps original buffer reference untouched
  const shortTail = makeFakeAudioBuffer(sr, Math.round(sr * 0.35), 1, (arr) => {
    for (let i = Math.round(sr * 0.03); i < Math.round(sr * 0.28); i++) {
      arr[i] = 0.2 * Math.sin(i * 0.1);
    }
  });
  assert.equal(trimAudioBuffer(ctx, shortTail), shortTail);

  // Ultra-short speech (< 80ms retained) does not slice below safe floor
  const tinySpeech = makeFakeAudioBuffer(sr, Math.round(sr * 0.5), 1, (arr) => {
    for (let i = 0; i < Math.round(sr * 0.005); i++) {
      arr[i] = 0.25;
    }
  });
  assert.equal(trimAudioBuffer(ctx, tinySpeech), tinySpeech);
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
  assert.equal(computeClientPlaybackRate(0.95, 0), 0.95);
  assert.equal(computeClientPlaybackRate(undefined, 0), 1.0);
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

test("getTtsAudioUrl and getExpressiveBundleUrl forward assetKey cleanly", () => {
  const { getTtsAudioUrl, getExpressiveBundleUrl } = loadTsModule("src/utils/mobileSpeech.ts", {
    "./audioBgm": { bgmEngine: {} },
    "./studioAcoustics": { studioAcoustics: {} },
    "./prosodyAnalyzer": { normalizeTokenForMatch: (s) => s, computeTokenWeight: () => 4 },
  });

  const url = getTtsAudioUrl("স্বর অ", { lang: "bn-BD", voice: "didimoni", assetKey: "bornomala/v1-pure" });
  assert.ok(url.includes("assetKey=bornomala%2Fv1-pure"));

  const bundleUrl = getExpressiveBundleUrl({
    text: "আতা গাছে তোতা পাখি",
    voice: "didimoni",
    lang: "bn-BD",
    mood: "melody",
    pitchDeltaHz: 1,
    rateDeltaPct: -4,
    volumePct: 0,
    pauseAfterMs: 260,
    wordTargets: [],
    lineIndices: [0],
    duetSpeaker: null,
    assetKey: "rhymes/ata-gache-didimoni-l0",
  });
  assert.ok(bundleUrl.includes("assetKey=rhymes%2Fata-gache-didimoni-l0"));
  assert.ok(bundleUrl.includes("format=bundle"));
});

test("safeSpeak decodes/trims Web Audio with ramps, falls back to HTMLAudio, and never caches google-fallback", async () => {
  const origWindow = globalThis.window;
  const origNavDesc = Object.getOwnPropertyDescriptor(globalThis, "navigator");
  const origFetch = globalThis.fetch;
  const origAudio = globalThis.Audio;
  const origCaches = globalThis.caches;
  const origURL = globalThis.URL;

  const env = createFakeWebAudioEnv({ currentTime: 5 });
  const cacheStores = new Map();
  let fetchCalls = [];
  let responseProvider = "edge";
  let htmlPlayCalls = [];

  let mod;
  let modFail;
  try {
    Object.defineProperty(globalThis, "navigator", {
      value: { userAgent: "Mozilla/5.0 (Windows NT 10.0)", platform: "Win32", maxTouchPoints: 0 },
      configurable: true,
    });
    globalThis.URL = {
      createObjectURL: () => `blob:mock-${Math.random()}`,
      revokeObjectURL: () => {},
    };
    globalThis.caches = {
      open: async (name) => {
        if (!cacheStores.has(name)) cacheStores.set(name, new Map());
        const map = cacheStores.get(name);
        return {
          match: async (k) => map.get(k) || null,
          put: async (k, v) => map.set(k, v),
        };
      },
    };
    globalThis.Audio = class FakeAudio {
      constructor() {
        this.src = "";
        this.playbackRate = 1;
        this.defaultPlaybackRate = 1;
        this.paused = true;
      }
      play() {
        htmlPlayCalls.push({ src: this.src, rate: this.playbackRate });
        this.paused = false;
        setTimeout(() => this.onplaying?.(), 0);
        return Promise.resolve();
      }
      pause() {
        this.paused = true;
      }
    };
    globalThis.window = { caches: globalThis.caches };
    globalThis.fetch = async (url) => {
      fetchCalls.push(url);
      const fakeBytes = new Uint8Array([1, 2, 3, 4]);
      const headers = new Map([["X-TTS-Provider", responseProvider]]);
      const resObj = {
        ok: true,
        headers: { get: (k) => headers.get(k) ?? null },
        clone() {
          return resObj;
        },
        async blob() {
          return {
            size: fakeBytes.byteLength,
            async arrayBuffer() {
              return fakeBytes.buffer.slice(0);
            },
          };
        },
      };
      return resObj;
    };

    mod = loadTsModule("src/utils/mobileSpeech.ts", {
      "./audioBgm": { bgmEngine: { duckBgm() {}, stopBgm() {}, setMood() {}, startBgm() {} } },
      "./studioAcoustics": {
        studioAcoustics: {
          getContext: () => env.ctx,
          getVoiceInputNode: () => env.voiceInputNode,
          resumeContext: async () => {},
          attachAudio: () => {},
        },
      },
      "./prosodyAnalyzer": { normalizeTokenForMatch: (s) => s, computeTokenWeight: () => 4 },
    });

    // 1. google-fallback must NEVER be cached in CacheStorage or preloadedSrcMap
    responseProvider = "google-fallback";
    let startCount = 0;
    let endCount = 0;
    mod.safeSpeak("ক", {
      lang: "bn-BD",
      rate: 0.85,
      onStart: () => {
        startCount++;
      },
      onEnd: () => {
        endCount++;
      },
    });
    await new Promise((r) => setTimeout(r, 25));

    assert.equal(startCount, 1);
    assert.equal(env.createdSources.length, 1);
    const firstSource = env.createdSources[0];
    assert.equal(firstSource.connectedTo, env.createdGains[0]);
    assert.ok(firstSource.buffer.duration < 0.45, "Web Audio safeSpeak should play trimmed buffer");
    assert.equal(firstSource.playbackRate.value, 1.0, "No double speed-warp when server rate is active");
    // Verify 10ms fade-in & 18ms fade-out ramps scheduled
    const gainOps = env.createdGains[0].ops;
    assert.equal(gainOps[0].val, 0.001);
    assert.equal(gainOps[1].val, 1.0);
    assert.ok(Math.abs(gainOps[1].t - gainOps[0].t - 0.01) < 0.003);
    assert.equal(gainOps[gainOps.length - 1].val, 0.001);

    // CacheStorage v5 must NOT contain google-fallback
    const v5AudioCache = cacheStores.get("pp-rhymes-audio-v5");
    assert.equal(v5AudioCache ? v5AudioCache.size : 0, 0);

    // Fire onended
    firstSource.onended();
    assert.equal(endCount, 1);

    // Second call to same text must fetch again because google-fallback was not stored in preloadedSrcMap
    responseProvider = "edge";
    mod.safeSpeak("ক", { lang: "bn-BD", rate: 0.85 });
    await new Promise((r) => setTimeout(r, 25));
    assert.equal(fetchCalls.length, 2);
    assert.equal(v5AudioCache.size, 1, "edge provider response should be cached in pp-rhymes-audio-v5");
    mod.stopSpeech();

    // 2. Fallback to HTMLAudioElement if decodeAudioData fails
    const envFail = createFakeWebAudioEnv({ currentTime: 2, decodeShouldFail: true });
    modFail = loadTsModule("src/utils/mobileSpeech.ts", {
      "./audioBgm": { bgmEngine: { duckBgm() {}, stopBgm() {}, setMood() {}, startBgm() {} } },
      "./studioAcoustics": {
        studioAcoustics: {
          getContext: () => envFail.ctx,
          getVoiceInputNode: () => envFail.voiceInputNode,
          resumeContext: async () => {},
          attachAudio: () => {},
        },
      },
      "./prosodyAnalyzer": { normalizeTokenForMatch: (s) => s, computeTokenWeight: () => 4 },
    });
    modFail.safeSpeak("খ", { lang: "bn-BD", rate: 0.85 });
    await new Promise((r) => setTimeout(r, 25));
    assert.equal(htmlPlayCalls.length, 1);
    assert.equal(htmlPlayCalls[0].rate, 1.0);
    modFail.stopSpeech();
    // 3. Click switch does NOT abort in-flight cacheable fetch, and stale callback is discarded via activeRequestId
    const resolvers = [];
    let slowAborted = false;
    globalThis.fetch = (_url, init) => {
      if (init?.signal) {
        init.signal.addEventListener("abort", () => {
          slowAborted = true;
        });
      }
      return new Promise((resolve) => {
        resolvers.push(() => {
          const fakeBytes = new Uint8Array([5, 6, 7, 8]);
          const headers = new Map([["X-TTS-Provider", "edge"]]);
          const resObj = {
            ok: true,
            headers: { get: (k) => headers.get(k) ?? null },
            clone() {
              return resObj;
            },
            async blob() {
              return {
                size: fakeBytes.byteLength,
                async arrayBuffer() {
                  return fakeBytes.buffer.slice(0);
                },
              };
            },
          };
          resolve(resObj);
        });
      });
    };
    let staleStarted = false;
    mod.safeSpeak("গ", { lang: "bn-BD", rate: 0.85, onStart: () => { staleStarted = true; } });
    mod.safeSpeak("ঘ", { lang: "bn-BD", rate: 0.85 });
    await new Promise((r) => setTimeout(r, 15));
    for (const fn of resolvers) fn();
    await new Promise((r) => setTimeout(r, 25));
    assert.equal(slowAborted, false, "In-flight cacheable TTS fetch must not be aborted on click switch");
    assert.equal(staleStarted, false, "Stale callback must be discarded by activeRequestId");
    mod.stopSpeech();
  } finally {
    mod?.stopSpeech();
    modFail?.stopSpeech();
    globalThis.window = origWindow;
    if (origNavDesc) {
      Object.defineProperty(globalThis, "navigator", origNavDesc);
    }
    globalThis.fetch = origFetch;
    globalThis.Audio = origAudio;
    globalThis.caches = origCaches;
    globalThis.URL = origURL;
  }
});

test("lookahead scheduleAtCtxTime defers onStart until startTimeCtx and cancels cleanly on stopSpeech", async () => {
  const origWindow = globalThis.window;
  const origFetch = globalThis.fetch;
  const origCaches = globalThis.caches;
  const origURL = globalThis.URL;
  const origAtob = globalThis.atob;

  const env = createFakeWebAudioEnv({ currentTime: 10.0 });
  const cacheStores = new Map();

  let mod;
  try {
    globalThis.atob = (b64) => Buffer.from(b64, "base64").toString("binary");
    globalThis.URL = {
      createObjectURL: () => `blob:bundle-${Math.random()}`,
      revokeObjectURL: () => {},
    };
    globalThis.caches = {
      open: async (name) => {
        if (!cacheStores.has(name)) cacheStores.set(name, new Map());
        const map = cacheStores.get(name);
        return {
          match: async () => null,
          put: async (k, v) => map.set(k, v),
        };
      },
    };
    globalThis.window = { caches: globalThis.caches };
    globalThis.fetch = async () => {
      const b64 = Buffer.from([1, 2, 3, 4]).toString("base64");
      const headers = new Map([["X-TTS-Provider", "edge"]]);
      const payload = {
        audioBase64: b64,
        contentType: "audio/mpeg",
        words: [{ text: "শব্দ", offsetMs: 100, durationMs: 150 }],
        durationMs: 1900,
        provider: "edge",
      };
      const resObj = {
        ok: true,
        headers: { get: (k) => headers.get(k) ?? null },
        clone() {
          return resObj;
        },
        async json() {
          return payload;
        },
      };
      return resObj;
    };

    mod = loadTsModule("src/utils/mobileSpeech.ts", {
      "./audioBgm": { bgmEngine: { duckBgm() {}, stopBgm() {}, setMood() {}, startBgm() {} } },
      "./studioAcoustics": {
        studioAcoustics: {
          getContext: () => env.ctx,
          getVoiceInputNode: () => env.voiceInputNode,
          resumeContext: async () => {},
          attachAudio: () => {},
        },
      },
      "./prosodyAnalyzer": {
        normalizeTokenForMatch: (s) => s,
        computeTokenWeight: (w) => w.length,
      },
    });

    const seg1 = {
      text: "লাইন এক",
      voice: "didimoni",
      lang: "bn-BD",
      mood: "melody",
      pitchDeltaHz: 0,
      rateDeltaPct: 0,
      volumePct: 0,
      pauseAfterMs: 260,
      wordTargets: [{ lineIndex: 0, wordIndex: 0, displayWord: "লাইন", normalized: "লাইন" }],
      lineIndices: [0],
      duetSpeaker: null,
      assetKey: "rhymes/test-l0",
    };
    const seg2 = {
      ...seg1,
      text: "লাইন দুই",
      wordTargets: [{ lineIndex: 1, wordIndex: 0, displayWord: "লাইন", normalized: "লাইন" }],
      lineIndices: [1],
      assetKey: "rhymes/test-l1",
    };

    // google-fallback expressive bundle must NOT be stored in pp-rhymes-bundle-v5 or decodedBundleMap
    let bundleProvider = "edge";
    globalThis.fetch = async () => {
      const b64 = Buffer.from([1, 2, 3, 4]).toString("base64");
      const headers = new Map([["X-TTS-Provider", bundleProvider]]);
      const payload = {
        audioBase64: b64,
        contentType: "audio/mpeg",
        words: [{ text: "শব্দ", offsetMs: 100, durationMs: 150 }],
        durationMs: 1900,
        provider: bundleProvider,
      };
      const resObj = {
        ok: true,
        headers: { get: (k) => headers.get(k) ?? null },
        clone() {
          return resObj;
        },
        async json() {
          return payload;
        },
      };
      return resObj;
    };

    const segFallback = { ...seg1, text: "ফলব্যাক লাইন", assetKey: "rhymes/test-fallback" };
    bundleProvider = "google-fallback";
    mod.preloadExpressiveSegment(segFallback);
    await new Promise((r) => setTimeout(r, 20));
    assert.equal(mod.peekDecodedExpressiveBundle(segFallback), null);
    assert.equal(cacheStores.get("pp-rhymes-bundle-v5")?.size ?? 0, 0);

    bundleProvider = "edge";
    mod.preloadExpressiveSegment(seg2);
    await new Promise((r) => setTimeout(r, 20));
    const peeked = mod.peekDecodedExpressiveBundle(seg2);
    assert.ok(peeked?.audioBuffer, "seg2 must be available synchronously via peekDecodedExpressiveBundle");
    // Trimmed leading silence (80ms) must shift word offsetMs from 100ms to ~20ms
    assert.ok(peeked.words[0].offsetMs < 50);
    assert.equal(cacheStores.get("pp-rhymes-bundle-v5")?.size, 1);

    let seg1Started = false;
    let seg2Started = false;
    let seg2Highlighted = false;

    mod.playExpressiveSegment(seg1, {
      onStart: () => {
        seg1Started = true;
      },
    });
    await new Promise((r) => setTimeout(r, 20));
    assert.equal(seg1Started, true);
    assert.equal(env.createdSources.length, 1);

    // Schedule seg2 0.08s into the future while seg1 is still playing
    const futureCtxTime = 10.08;
    mod.playExpressiveSegment(
      seg2,
      {
        onStart: () => {
          seg2Started = true;
        },
        onWordHighlight: () => {
          seg2Highlighted = true;
        },
      },
      { scheduleAtCtxTime: futureCtxTime }
    );

    // seg1 must NOT be stopped, seg2 source must be scheduled at futureCtxTime, and onStart must be deferred!
    assert.equal(env.createdSources[0].stopped, false);
    assert.equal(env.createdSources.length, 2);
    assert.equal(env.createdSources[1].startedAt, futureCtxTime);
    assert.equal(seg2Started, false);
    assert.equal(seg2Highlighted, false);
    assert.equal(env.createdGains[1].ops[0].t, futureCtxTime);

    // Advance AudioContext clock past futureCtxTime and wait for start trigger
    env.ctx.currentTime = 10.10;
    await new Promise((r) => setTimeout(r, 110));
    assert.equal(seg2Started, true);
    assert.equal(seg2Highlighted, true);

    // stopSpeech clears active playback cleanly
    mod.stopSpeech();
    assert.equal(env.createdSources[1].stopped, true);

    // Pause during future breath gap snapshots next segment at 0ms and resumes cleanly
    env.ctx.currentTime = 12.0;
    let pausedSegStarted = false;
    mod.playExpressiveSegment(
      seg2,
      {
        onStart: () => {
          pausedSegStarted = true;
        },
      },
      { scheduleAtCtxTime: 12.5 }
    );
    assert.equal(env.createdSources.length, 3);
    assert.equal(pausedSegStarted, false);
    assert.equal(mod.pauseSpeech(), true);
    assert.equal(env.createdSources[2].stopped, true);
    assert.equal(mod.isSpeechPaused(), true);
    assert.equal(mod.resumeSpeech(), true);
    assert.equal(pausedSegStarted, true);
    mod.stopSpeech();
  } finally {
    mod?.stopSpeech();
    globalThis.window = origWindow;
    globalThis.fetch = origFetch;
    globalThis.caches = origCaches;
    globalThis.URL = origURL;
    globalThis.atob = origAtob;
  }
});

test("AudioRhymesCorner removes optimistic line/word highlight and wires isBuffering", () => {
  const uiPath = path.join(process.cwd(), "src/components/AudioRhymesCorner.tsx");
  const src = fs.readFileSync(uiPath, "utf8");
  const segStart = src.indexOf("const playQueueSegment");
  const segEnd = src.indexOf("const startRecitationFromLine");
  assert.ok(segStart !== -1 && segEnd > segStart);
  const segBlock = src.slice(segStart, segEnd);

  const callPlayIdx = segBlock.indexOf("playExpressiveSegment(");
  assert.ok(callPlayIdx !== -1);
  const beforePlay = segBlock.slice(0, callPlayIdx);

  // Must NOT call setCurrentLineIndex or setCurrentWordIndex before playExpressiveSegment begins
  assert.equal(beforePlay.includes("setCurrentLineIndex("), false);
  assert.equal(beforePlay.includes("setCurrentWordIndex("), false);
  assert.ok(src.includes("isBuffering"));
  assert.ok(src.includes("setIsBuffering(false)"));
  assert.ok(src.includes('activeProviderBadge === "custom-human"'));
  assert.ok(src.includes("মানব কণ্ঠ (Custom)"));
});

test("onPreEndSchedule chains lookahead automatically and 0-2ms boundary aligns with immediate start", async () => {
  const origWindow = globalThis.window;
  const origFetch = globalThis.fetch;
  const origCaches = globalThis.caches;
  const origURL = globalThis.URL;
  const origAtob = globalThis.atob;

  const env = createFakeWebAudioEnv({ currentTime: 20.0 });
  let mod;
  try {
    globalThis.atob = (b64) => Buffer.from(b64, "base64").toString("binary");
    globalThis.URL = {
      createObjectURL: () => `blob:chain-${Math.random()}`,
      revokeObjectURL: () => {},
    };
    globalThis.caches = {
      open: async () => ({ match: async () => null, put: async () => {} }),
    };
    globalThis.window = { caches: globalThis.caches };
    globalThis.fetch = async () => {
      const b64 = Buffer.from([1, 2, 3, 4]).toString("base64");
      const headers = new Map([["X-TTS-Provider", "edge"]]);
      const resObj = {
        ok: true,
        headers: { get: (k) => headers.get(k) ?? null },
        clone() {
          return resObj;
        },
        async json() {
          return {
            audioBase64: b64,
            contentType: "audio/mpeg",
            words: [{ text: "শব্দ", offsetMs: 100, durationMs: 150 }],
            durationMs: 1900,
            provider: "edge",
          };
        },
      };
      return resObj;
    };

    mod = loadTsModule("src/utils/mobileSpeech.ts", {
      "./audioBgm": { bgmEngine: { duckBgm() {}, stopBgm() {}, setMood() {}, startBgm() {} } },
      "./studioAcoustics": {
        studioAcoustics: {
          getContext: () => env.ctx,
          getVoiceInputNode: () => env.voiceInputNode,
          resumeContext: async () => {},
          attachAudio: () => {},
        },
      },
      "./prosodyAnalyzer": { normalizeTokenForMatch: (s) => s, computeTokenWeight: (w) => w.length },
    });

    const seg1 = {
      text: "লাইন এক",
      voice: "didimoni",
      lang: "bn-BD",
      mood: "melody",
      pitchDeltaHz: 0,
      rateDeltaPct: 0,
      volumePct: 0,
      pauseAfterMs: 260,
      wordTargets: [{ lineIndex: 0, wordIndex: 0, displayWord: "লাইন", normalized: "লাইন" }],
      lineIndices: [0],
      duetSpeaker: null,
      assetKey: "rhymes/chain-l0",
    };
    const seg2 = { ...seg1, text: "লাইন দুই", lineIndices: [1], assetKey: "rhymes/chain-l1" };

    mod.preloadExpressiveSegment(seg1);
    mod.preloadExpressiveSegment(seg2);
    await new Promise((r) => setTimeout(r, 25));

    let scheduledEndCtxTime = null;
    let seg2Started = false;
    mod.playExpressiveSegment(seg1, {
      onPreEndSchedule: (endCtxTime) => {
        scheduledEndCtxTime = endCtxTime;
        mod.playExpressiveSegment(
          seg2,
          {
            onStart: () => {
              seg2Started = true;
            },
          },
          { scheduleAtCtxTime: endCtxTime }
        );
      },
    });

    // Trimmed buffer is ~280ms; preEndTimer fires before ~250ms automatically
    await new Promise((r) => setTimeout(r, 260));
    assert.ok(scheduledEndCtxTime !== null && scheduledEndCtxTime > 20.1);
    assert.equal(env.createdSources.length, 2);
    assert.equal(env.createdSources[0].stopped, false);
    assert.equal(env.createdSources[1].startedAt, scheduledEndCtxTime);
    assert.equal(seg2Started, false);

    // Advance ctx clock past scheduledEndCtxTime so lookahead triggers seg2 start
    env.ctx.currentTime = scheduledEndCtxTime + 0.01;
    await new Promise((r) => setTimeout(r, 340));
    assert.equal(seg2Started, true);
    mod.stopSpeech();

    // 0-2ms boundary alignment: scheduleAtCtxTime within <= 2ms takes immediate path & stops prior playback
    env.ctx.currentTime = 30.0;
    let boundarySeg2Started = false;
    mod.playExpressiveSegment(seg1, {});
    const src1Idx = env.createdSources.length - 1;
    mod.playExpressiveSegment(
      seg2,
      {
        onStart: () => {
          boundarySeg2Started = true;
        },
      },
      { scheduleAtCtxTime: 30.001 }
    );
    assert.equal(env.createdSources[src1Idx].stopped, true);
    assert.equal(boundarySeg2Started, true);
    mod.stopSpeech();
  } finally {
    mod?.stopSpeech();
    globalThis.window = origWindow;
    globalThis.fetch = origFetch;
    globalThis.caches = origCaches;
    globalThis.URL = origURL;
    globalThis.atob = origAtob;
  }
});

test("source.start throw cleans up and falls back without double onStart", async () => {
  const origWindow = globalThis.window;
  const origNavDesc = Object.getOwnPropertyDescriptor(globalThis, "navigator");
  const origFetch = globalThis.fetch;
  const origAudio = globalThis.Audio;
  const origCaches = globalThis.caches;
  const origURL = globalThis.URL;
  const origAtob = globalThis.atob;

  const env = createFakeWebAudioEnv({ currentTime: 5.0 });
  const origCreateSource = env.ctx.createBufferSource.bind(env.ctx);
  env.ctx.createBufferSource = () => {
    const src = origCreateSource();
    src.start = () => {
      throw new Error("start failed");
    };
    return src;
  };

  let htmlPlayCount = 0;
  let mod;
  try {
    Object.defineProperty(globalThis, "navigator", {
      value: { userAgent: "Mozilla/5.0 (Windows NT 10.0)", platform: "Win32", maxTouchPoints: 0 },
      configurable: true,
    });
    globalThis.atob = (b64) => Buffer.from(b64, "base64").toString("binary");
    globalThis.URL = {
      createObjectURL: () => `blob:throw-${Math.random()}`,
      revokeObjectURL: () => {},
    };
    globalThis.caches = {
      open: async () => ({ match: async () => null, put: async () => {} }),
    };
    globalThis.Audio = class FakeAudio {
      constructor() {
        this.src = "";
        this.playbackRate = 1;
        this.defaultPlaybackRate = 1;
        this.paused = true;
      }
      play() {
        htmlPlayCount++;
        this.paused = false;
        setTimeout(() => this.onplaying?.(), 0);
        return Promise.resolve();
      }
      pause() {
        this.paused = true;
      }
    };
    globalThis.window = { caches: globalThis.caches };

    // 1. Expressive segment (immediate + future lookahead) source.start() throw -> single onStart via HTMLAudio
    globalThis.fetch = async () => {
      const b64 = Buffer.from([1, 2, 3, 4]).toString("base64");
      const headers = new Map([["X-TTS-Provider", "edge"]]);
      const resObj = {
        ok: true,
        headers: { get: (k) => headers.get(k) ?? null },
        clone() {
          return resObj;
        },
        async json() {
          return {
            audioBase64: b64,
            contentType: "audio/mpeg",
            words: [{ text: "শব্দ", offsetMs: 100, durationMs: 150 }],
            durationMs: 900,
            provider: "edge",
          };
        },
      };
      return resObj;
    };

    mod = loadTsModule("src/utils/mobileSpeech.ts", {
      "./audioBgm": { bgmEngine: { duckBgm() {}, stopBgm() {}, setMood() {}, startBgm() {} } },
      "./studioAcoustics": {
        studioAcoustics: {
          getContext: () => env.ctx,
          getVoiceInputNode: () => env.voiceInputNode,
          resumeContext: async () => {},
          attachAudio: () => {},
        },
      },
      "./prosodyAnalyzer": { normalizeTokenForMatch: (s) => s, computeTokenWeight: (w) => w.length },
    });

    const seg = {
      text: "পরীক্ষা",
      voice: "didimoni",
      lang: "bn-BD",
      mood: "melody",
      pitchDeltaHz: 0,
      rateDeltaPct: 0,
      volumePct: 0,
      pauseAfterMs: 260,
      wordTargets: [{ lineIndex: 0, wordIndex: 0, displayWord: "পরীক্ষা", normalized: "পরীক্ষা" }],
      lineIndices: [0],
      duetSpeaker: null,
      assetKey: "rhymes/throw-test",
    };

    let expressiveStarts = 0;
    mod.playExpressiveSegment(seg, { onStart: () => expressiveStarts++ });
    await new Promise((r) => setTimeout(r, 30));
    assert.equal(expressiveStarts, 1);
    assert.equal(htmlPlayCount, 1);
    assert.equal(mod.pauseSpeech(), true); // activeAudio is paused; activeBufferPlayback was cleared
    mod.stopSpeech();

    // Future lookahead throw clears scheduledNextPlayback cleanly
    let futureStarts = 0;
    mod.playExpressiveSegment(
      seg,
      { onStart: () => futureStarts++ },
      { scheduleAtCtxTime: 5.5 }
    );
    await new Promise((r) => setTimeout(r, 25));
    assert.equal(futureStarts, 1);
    assert.equal(htmlPlayCount, 2);
    mod.stopSpeech();

    // 2. safeSpeak playWebAudioBuffer source.start() throw -> single onStart via HTMLAudio
    globalThis.fetch = async () => {
      const fakeBytes = new Uint8Array([1, 2, 3, 4]);
      const headers = new Map([["X-TTS-Provider", "edge"]]);
      const resObj = {
        ok: true,
        headers: { get: (k) => headers.get(k) ?? null },
        clone() {
          return resObj;
        },
        async blob() {
          return {
            size: fakeBytes.byteLength,
            async arrayBuffer() {
              return fakeBytes.buffer.slice(0);
            },
          };
        },
      };
      return resObj;
    };

    let safeStarts = 0;
    mod.safeSpeak("ক", { lang: "bn-BD", rate: 0.85, onStart: () => safeStarts++ });
    await new Promise((r) => setTimeout(r, 30));
    assert.equal(safeStarts, 1);
    assert.equal(htmlPlayCount, 3);
    mod.stopSpeech();
  } finally {
    mod?.stopSpeech();
    globalThis.window = origWindow;
    if (origNavDesc) {
      Object.defineProperty(globalThis, "navigator", origNavDesc);
    }
    globalThis.fetch = origFetch;
    globalThis.Audio = origAudio;
    globalThis.caches = origCaches;
    globalThis.URL = origURL;
    globalThis.atob = origAtob;
  }
});

test("safeSpeak watchdog scales buffer duration by clientPlaybackRate < 1.0 and prevents ObjectURL leaks", async () => {
  const origWindow = globalThis.window;
  const origNavDesc = Object.getOwnPropertyDescriptor(globalThis, "navigator");
  const origFetch = globalThis.fetch;
  const origAudio = globalThis.Audio;
  const origCaches = globalThis.caches;
  const origURL = globalThis.URL;
  const origAtob = globalThis.atob;
  const origSetTimeout = globalThis.setTimeout;

  const sr = 24000;
  let decodeShouldFail = false;
  const env = createFakeWebAudioEnv({
    currentTime: 10.0,
    decodeFn: () => {
      if (decodeShouldFail) return Promise.reject(new Error("decode fail"));
      // 1500ms active speech (not trimmed)
      return makeFakeAudioBuffer(sr, Math.round(sr * 1.5), 1, (arr) => {
        for (let i = 0; i < arr.length; i++) arr[i] = 0.25 * Math.sin(i * 0.1);
      });
    },
  });

  const createdUrls = [];
  const revokedUrls = [];
  let urlCounter = 0;
  const watchdogCallbacks = [];
  let responseProvider = "edge";
  let mod;

  try {
    Object.defineProperty(globalThis, "navigator", {
      value: { userAgent: "Mozilla/5.0 (Windows NT 10.0)", platform: "Win32", maxTouchPoints: 0 },
      configurable: true,
    });
    globalThis.atob = (b64) => Buffer.from(b64, "base64").toString("binary");
    globalThis.URL = {
      createObjectURL: () => {
        const u = `blob:leaktest-${++urlCounter}`;
        createdUrls.push(u);
        return u;
      },
      revokeObjectURL: (u) => {
        revokedUrls.push(u);
      },
    };
    globalThis.caches = {
      open: async () => ({ match: async () => null, put: async () => {} }),
    };
    globalThis.Audio = class FakeAudio {
      constructor() {
        this.src = "";
        this.playbackRate = 1;
        this.defaultPlaybackRate = 1;
        this.paused = true;
      }
      play() {
        this.paused = false;
        origSetTimeout(() => this.onplaying?.(), 0);
        return Promise.resolve();
      }
      pause() {
        this.paused = true;
      }
    };
    globalThis.window = { caches: globalThis.caches, localStorage: { setItem() {}, getItem: () => null } };
    globalThis.setTimeout = (fn, ms, ...args) => {
      // Intercept adaptive watchdog (>= 2900ms) while letting micro-delays run normally
      if (typeof ms === "number" && ms >= 2900) {
        watchdogCallbacks.push({ fn, ms });
        return { unref() {} };
      }
      return origSetTimeout(fn, ms, ...args);
    };
    globalThis.fetch = async (url) => {
      const headers = new Map([["X-TTS-Provider", responseProvider]]);
      if (String(url).includes("format=bundle")) {
        const b64 = Buffer.from([1, 2, 3, 4]).toString("base64");
        const resObj = {
          ok: true,
          headers: { get: (k) => headers.get(k) ?? null },
          clone() {
            return resObj;
          },
          async json() {
            return {
              audioBase64: b64,
              contentType: "audio/mpeg",
              words: [],
              durationMs: 1500,
              provider: responseProvider,
            };
          },
        };
        return resObj;
      }
      const fakeBytes = new Uint8Array([1, 2, 3, 4]);
      const resObj = {
        ok: true,
        headers: { get: (k) => headers.get(k) ?? null },
        clone() {
          return resObj;
        },
        async blob() {
          return {
            size: fakeBytes.byteLength,
            async arrayBuffer() {
              return fakeBytes.buffer.slice(0);
            },
          };
        },
      };
      return resObj;
    };

    mod = loadTsModule("src/utils/mobileSpeech.ts", {
      "./audioBgm": { bgmEngine: { duckBgm() {}, stopBgm() {}, setMood() {}, startBgm() {} } },
      "./studioAcoustics": {
        studioAcoustics: {
          getContext: () => env.ctx,
          getVoiceInputNode: () => env.voiceInputNode,
          resumeContext: async () => {},
          attachAudio: () => {},
        },
      },
      "./prosodyAnalyzer": { normalizeTokenForMatch: (s) => s, computeTokenWeight: (w) => w.length },
    });

    // 1. Watchdog scaling at clientPlaybackRate = 0.75 (1500ms buffer -> 2000ms expected wall time)
    let watchdogEnded = false;
    mod.safeSpeak("ধীরে পড়ো", {
      lang: "bn-BD",
      rate: 0.75,
      rateDeltaPct: 0,
      onEnd: () => {
        watchdogEnded = true;
      },
    });
    await new Promise((r) => origSetTimeout(r, 25));
    assert.equal(watchdogCallbacks.length, 1);

    // Advance elapsed to 1600ms (> 1500ms buffer, < 2000ms expectedWallDurMs) -> must extend, NOT end!
    env.ctx.currentTime = 11.6;
    watchdogCallbacks[0].fn();
    assert.equal(watchdogEnded, false);
    assert.equal(watchdogCallbacks.length, 2);
    assert.ok(Math.abs(watchdogCallbacks[1].ms - 2900) <= 2);

    // Advance elapsed to 2100ms (> 2000ms expectedWallDurMs) -> now finishes cleanly
    env.ctx.currentTime = 12.1;
    watchdogCallbacks[1].fn();
    assert.equal(watchdogEnded, true);
    mod.stopSpeech();

    // 2. google-fallback allocates zero ObjectURLs when Web Audio succeeds (safeSpeak & fetchExpressiveBundle)
    createdUrls.length = 0;
    revokedUrls.length = 0;
    responseProvider = "google-fallback";
    mod.safeSpeak("ফলব্যাক", { lang: "bn-BD", rate: 0.85 });
    await new Promise((r) => origSetTimeout(r, 25));
    assert.equal(createdUrls.length, 0);
    mod.stopSpeech();

    mod.playExpressiveSegment(
      {
        text: "বান্ডেল ফলব্যাক",
        voice: "didimoni",
        lang: "bn-BD",
        mood: "melody",
        pitchDeltaHz: 0,
        rateDeltaPct: 0,
        volumePct: 0,
        pauseAfterMs: 260,
        wordTargets: [],
        lineIndices: [0],
        duetSpeaker: null,
        assetKey: "rhymes/fb-bundle",
      },
      {}
    );
    await new Promise((r) => origSetTimeout(r, 25));
    assert.equal(createdUrls.length, 0);
    mod.stopSpeech();

    // 3. google-fallback HTMLAudio lazy temp ObjectURL is revoked on stopSpeech
    decodeShouldFail = true;
    mod.safeSpeak("অডিও ফলব্যাক", { lang: "bn-BD", rate: 0.85 });
    await new Promise((r) => origSetTimeout(r, 25));
    assert.equal(createdUrls.length, 1);
    const fbTempUrl = createdUrls[0];
    assert.equal(revokedUrls.includes(fbTempUrl), false);
    mod.stopSpeech();
    assert.equal(revokedUrls.includes(fbTempUrl), true);

    // 4. setTtsProviderConfig revokes cached blob URLs while guarding activeAudio.src
    responseProvider = "edge";
    createdUrls.length = 0;
    revokedUrls.length = 0;
    mod.safeSpeak("প্রথম ক্যাশ", { lang: "bn-BD", rate: 0.85 });
    await new Promise((r) => origSetTimeout(r, 25));
    mod.stopSpeech();

    mod.safeSpeak("দ্বিতীয় সক্রিয়", { lang: "bn-BD", rate: 0.85 });
    await new Promise((r) => origSetTimeout(r, 25));
    assert.equal(createdUrls.length, 2);
    const inactiveCachedUrl = createdUrls[0];
    const activeCachedUrl = createdUrls[1];

    mod.setTtsProviderConfig({ tierMode: "edge" });
    assert.equal(revokedUrls.includes(inactiveCachedUrl), true);
    assert.equal(revokedUrls.includes(activeCachedUrl), false);
    mod.stopSpeech();
  } finally {
    mod?.stopSpeech();
    globalThis.window = origWindow;
    if (origNavDesc) {
      Object.defineProperty(globalThis, "navigator", origNavDesc);
    }
    globalThis.fetch = origFetch;
    globalThis.Audio = origAudio;
    globalThis.caches = origCaches;
    globalThis.URL = origURL;
    globalThis.atob = origAtob;
    globalThis.setTimeout = origSetTimeout;
  }
});
