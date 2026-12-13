import test from "node:test";
import assert from "node:assert/strict";
import { Readable } from "node:stream";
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

test("synthesizerWithCoalescedRetry clears inFlight after failure, propagates last error, and counts circuit failure once per coalesced exhaustion", async () => {
  const {
    synthesizerWithCoalescedRetry,
    EdgeCircuitTracker,
    sanitizeFallbackReason,
  } = loadTsModule("src/utils/edgeSynthesis.ts");

  const tracker = new EdgeCircuitTracker(2, 5000);
  const attemptsSeen = [];

  const failAttempt = async (attempt) => {
    attemptsSeen.push(attempt);
    throw new Error(`err-attempt-${attempt}`);
  };

  const results = await Promise.allSettled([
    synthesizerWithCoalescedRetry("key-fail", failAttempt, {
      maxAttempts: 3,
      baseDelayMs: 2,
      circuitTracker: tracker,
    }),
    synthesizerWithCoalescedRetry("key-fail", failAttempt, {
      maxAttempts: 3,
      baseDelayMs: 2,
      circuitTracker: tracker,
    }),
  ]);

  assert.equal(results[0].status, "rejected");
  assert.equal(results[1].status, "rejected");
  assert.equal(results[0].reason.message, "err-attempt-3");
  assert.deepEqual(attemptsSeen, [1, 2, 3]);
  // 2 coalesced callers failing together must only record 1 exhausted failure on the circuit
  assert.equal(tracker.isOpen(), false);

  // Subsequent identical key must NOT return stale rejected promise; it executes fresh
  const recovered = await synthesizerWithCoalescedRetry(
    "key-fail",
    async () => ({ buffer: Buffer.from("FRESH"), words: [], durationMs: 300 }),
    { maxAttempts: 2, baseDelayMs: 2, circuitTracker: tracker }
  );
  assert.equal(recovered.buffer.toString(), "FRESH");

  // Circuit cooldown expiry closes circuit at cooldown boundary
  const baseNow = 10_000;
  const timedTracker = new EdgeCircuitTracker(2, 1000);
  timedTracker.recordFailure(baseNow);
  assert.equal(timedTracker.isOpen(baseNow + 1), false);
  timedTracker.recordFailure(baseNow + 10);
  assert.equal(timedTracker.isOpen(baseNow + 500), true);
  assert.equal(timedTracker.isOpen(baseNow + 1010), false);

  // Header sanitization strips CR/LF/non-ASCII and bounds to 120 chars
  const sanitized = sanitizeFallbackReason("Socket\r\nclosed\tবাংলা\n" + "x".repeat(200));
  assert.ok(sanitized);
  assert.equal(/[\r\n\t]/.test(sanitized), false);
  assert.ok(sanitized.length <= 120);
  assert.equal(sanitizeFallbackReason(undefined), undefined);
});

test("route GET isolates Edge sockets per attempt, resolves assetKey custom audio, uses staticHit.buffer directly, and sets X-TTS-Fallback-Reason on google-fallback", async () => {
  const envKeysToIsolate = [
    "AZURE_SPEECH_KEY",
    "AZURE_SPEECH_REGION",
    "GEMINI_TTS_API_KEY",
    "GEMINI_API_KEY",
    "GOOGLE_API_KEY",
  ];
  const savedEnv = Object.fromEntries(envKeysToIsolate.map((k) => [k, process.env[k]]));
  for (const k of envKeysToIsolate) {
    delete process.env[k];
  }

  try {
  class MockNextResponse {
    constructor(body, init = {}) {
      this.body = body;
      this.status = init.status ?? 200;
      this.headers = new Headers(init.headers || {});
    }
    static json(data, init = {}) {
      return new MockNextResponse(JSON.stringify(data), {
        status: init.status ?? 200,
        headers: { "content-type": "application/json", ...(init.headers || {}) },
      });
    }
    async json() {
      return JSON.parse(typeof this.body === "string" ? this.body : Buffer.from(this.body).toString("utf8"));
    }
    async arrayBuffer() {
      if (this.body instanceof Uint8Array) {
        return this.body.buffer.slice(this.body.byteOffset, this.body.byteOffset + this.body.byteLength);
      }
      const buf = Buffer.from(String(this.body));
      return buf.buffer.slice(buf.byteOffset, buf.byteOffset + buf.byteLength);
    }
  }

  let edgeBehavior = "succeed-on-second-attempt";
  let createdInstances = 0;
  let closedInstances = 0;
  const activeClients = new Set();

  class MockMsEdgeTTS {
    constructor() {
      this.id = ++createdInstances;
      this.closed = false;
      activeClients.add(this.id);
    }
    async setMetadata() {
      if (this.closed) throw new Error("used after close");
    }
    toStream(text) {
      const audioStream = new Readable({ read() {} });
      const metadataStream = new Readable({ read() {} });
      const instanceId = this.id;
      const behavior = edgeBehavior;

      queueMicrotask(() => {
        if (behavior === "succeed-on-second-attempt" && instanceId === 1) {
          audioStream.destroy(new Error("Stream closed before turn.end\r\ninjected"));
          return;
        }
        if (behavior === "always-fail") {
          audioStream.destroy(new Error("Edge socket drop\r\nbad-header"));
          return;
        }
        metadataStream.push(
          JSON.stringify({
            Metadata: [{ Type: "WordBoundary", Data: { Offset: 0, Duration: 2500000, text: { Text: text } } }],
          })
        );
        metadataStream.push(null);
        audioStream.push(Buffer.alloc(700, 0x41));
        audioStream.push(null);
      });

      return { audioStream, metadataStream };
    }
    close() {
      if (!this.closed) {
        this.closed = true;
        closedInstances++;
        activeClients.delete(this.id);
      }
    }
  }

  const staticBuffer = Uint8Array.from({ length: 600 }, (_, i) => (i % 250) + 1);
  const customBuffer = Uint8Array.from({ length: 620 }, () => 0x55);

  const realTtsText = loadTsModule("src/utils/ttsText.ts");
  const realEdgeSynthesis = loadTsModule("src/utils/edgeSynthesis.ts");

  const routeMod = loadTsModule("src/app/api/tts/route.ts", {
    "next/server": { NextRequest: class {}, NextResponse: MockNextResponse },
    "msedge-tts": {
      MsEdgeTTS: MockMsEdgeTTS,
      OUTPUT_FORMAT: { AUDIO_24KHZ_48KBITRATE_MONO_MP3: "audio-24khz-48kbitrate-mono-mp3" },
    },
    "@/utils/ttsText": realTtsText,
    "@/utils/edgeSynthesis": realEdgeSynthesis,
    "@/utils/customAudio": {
      readCustomAudioAsset: async (key) => {
        if (key === "bornomala/v1-pure") {
          return {
            buffer: customBuffer,
            contentType: "audio/mpeg",
            durationMs: 420,
            words: [{ text: "অ", offsetMs: 0, durationMs: 300 }],
            provider: "custom-human",
          };
        }
        return null;
      },
    },
    "@/utils/ttsProviders": {
      computeStaticCacheHash: ({ cleanText }) => (cleanText === "স্ট্যাটিক" ? "0123456789abcdef01234567" : "fedcba9876543210fedcba98"),
      getStaticCacheCount: async () => 1,
      readStaticCacheEntry: async (hash) => {
        if (hash === "0123456789abcdef01234567") {
          return {
            buffer: staticBuffer,
            audioBase64: "", // Empty on purpose: route must consume staticHit.buffer directly
            contentType: "audio/mpeg",
            words: [{ text: "স্ট্যাটিক", offsetMs: 0, durationMs: 400 }],
            durationMs: 400,
            provider: "edge",
          };
        }
        return null;
      },
      synthesizeAzureRestTts: async () => {
        throw new Error("unused");
      },
      synthesizeGeminiTts: async () => {
        throw new Error("unused");
      },
    },
  });

  const makeReq = (query, headers = {}) => ({
    url: `http://localhost:4001/api/tts?${query}`,
    headers: new Headers(headers),
  });

  // 1. Custom audio assetKey lookup precedes static/Edge
  const customRes = await routeMod.GET(makeReq("text=%E0%A6%85&assetKey=bornomala%2Fv1-pure"));
  assert.equal(customRes.status, 200);
  assert.equal(customRes.headers.get("X-TTS-Provider"), "custom-human");
  assert.equal(new Uint8Array(await customRes.arrayBuffer()).length, customBuffer.length);
  assert.equal(createdInstances, 0);

  // 2. Static cache consumes staticHit.buffer directly
  const staticRes = await routeMod.GET(makeReq("text=%E0%A6%B8%E0%A7%8D%E0%A6%9F%E0%A7%8D%E0%A6%AF%E0%A6%BE%E0%A6%9F%E0%A6%BF%E0%A6%95"));
  assert.equal(staticRes.status, 200);
  assert.equal(staticRes.headers.get("X-TTS-Provider"), "static-cache");
  assert.equal(new Uint8Array(await staticRes.arrayBuffer()).length, staticBuffer.length);
  assert.equal(createdInstances, 0);

  // 3. Edge transient failure retries on fresh isolated MsEdgeTTS instance & coalesces concurrent identical calls
  const [e1, e2] = await Promise.all([
    routeMod.GET(makeReq("text=%E0%A6%95%E0%A6%96&voice=didimoni")),
    routeMod.GET(makeReq("text=%E0%A6%95%E0%A6%96&voice=didimoni")),
  ]);
  assert.equal(e1.status, 200);
  assert.equal(e2.status, 200);
  assert.equal(e1.headers.get("X-TTS-Provider"), "edge");
  // Attempt 1 failed + attempt 2 succeeded -> 2 isolated clients created & closed
  assert.equal(createdInstances, 2);
  assert.equal(closedInstances, 2);
  assert.equal(activeClients.size, 0);

  // 3b. Tier-2 downgrade propagates X-TTS-Fallback-Reason on Edge response
  const savedAzureKey = process.env.AZURE_SPEECH_KEY;
  delete process.env.AZURE_SPEECH_KEY;
  try {
    const tierDownRes = await routeMod.GET(makeReq("text=%E0%A6%97%E0%A6%98&voice=didimoni&tier=azure"));
    assert.equal(tierDownRes.status, 200);
    assert.equal(tierDownRes.headers.get("X-TTS-Provider"), "edge");
    assert.equal(tierDownRes.headers.get("X-TTS-Fallback-Reason"), "missing-azure-key");
  } finally {
    if (savedAzureKey !== undefined) process.env.AZURE_SPEECH_KEY = savedAzureKey;
  }

  // 4. Exhausted Edge + open circuit fall back to google-fallback with sanitized X-TTS-Fallback-Reason
  edgeBehavior = "always-fail";
  const originalFetch = globalThis.fetch;
  let googleCalls = 0;
  globalThis.fetch = async (url) => {
    assert.ok(String(url).includes("translate.google.com/translate_tts"));
    googleCalls++;
    return new Response(Uint8Array.from([1, 2, 3, 4]), {
      status: 200,
      headers: { "content-type": "audio/mpeg" },
    });
  };
  try {
    for (let i = 0; i < 4; i++) {
      const fbRes = await routeMod.GET(makeReq(`text=fallback-${i}&voice=didimoni`));
      assert.equal(fbRes.status, 200);
      assert.equal(fbRes.headers.get("X-TTS-Provider"), "google-fallback");
      assert.equal(fbRes.headers.get("Cache-Control"), "no-store, max-age=0");
      assert.equal(fbRes.headers.get("X-TTS-Fallback-Reason"), "Edge socket drop bad-header");
    }
    assert.equal(googleCalls, 4);
    assert.equal(closedInstances, createdInstances);

    // 5th call hits open circuit immediately (no new MsEdgeTTS instances) and reports edge-circuit-open;
    // repeating fallback-0 must NOT hit LRU cache (google-fallback is never cached).
    const beforeOpenInstances = createdInstances;
    const circuitRes = await routeMod.GET(makeReq("text=fallback-0&voice=didimoni"));
    assert.equal(circuitRes.status, 200);
    assert.equal(circuitRes.headers.get("X-TTS-Provider"), "google-fallback");
    assert.equal(circuitRes.headers.get("X-TTS-Fallback-Reason"), "edge-circuit-open");
    assert.equal(createdInstances, beforeOpenInstances);
    assert.equal(googleCalls, 5);

    // Tier-2 downgrade + open circuit combines both reasons on google-fallback
    const savedAzureKey2 = process.env.AZURE_SPEECH_KEY;
    delete process.env.AZURE_SPEECH_KEY;
    try {
      const bothRes = await routeMod.GET(makeReq("text=fallback-both&voice=didimoni&tier=azure"));
      assert.equal(bothRes.status, 200);
      assert.equal(bothRes.headers.get("X-TTS-Provider"), "google-fallback");
      assert.equal(bothRes.headers.get("X-TTS-Fallback-Reason"), "missing-azure-key; edge-circuit-open");
    } finally {
      if (savedAzureKey2 !== undefined) process.env.AZURE_SPEECH_KEY = savedAzureKey2;
    }
  } finally {
    globalThis.fetch = originalFetch;
  }
  } finally {
    for (const k of envKeysToIsolate) {
      if (savedEnv[k] === undefined) {
        delete process.env[k];
      } else {
        process.env[k] = savedEnv[k];
      }
    }
  }
});

test("route GET scales Edge timeouts by text length, sets synthesisTimeoutMs=19000, and guards empty err.message", async () => {
  const envKeysToIsolate = [
    "AZURE_SPEECH_KEY",
    "AZURE_SPEECH_REGION",
    "GEMINI_TTS_API_KEY",
    "GEMINI_API_KEY",
    "GOOGLE_API_KEY",
  ];
  const savedEnv = Object.fromEntries(envKeysToIsolate.map((k) => [k, process.env[k]]));
  for (const k of envKeysToIsolate) {
    delete process.env[k];
  }

  const origFetch = globalThis.fetch;
  const origSetTimeout = globalThis.setTimeout;
  const capturedClientOpts = [];
  const capturedEdgeTimeouts = [];

  class MockNextResponse {
    constructor(body, init = {}) {
      this.body = body;
      this.status = init.status ?? 200;
      this.headers = new Headers(init.headers || {});
    }
    static json(data, init = {}) {
      return new MockNextResponse(JSON.stringify(data), {
        status: init.status ?? 200,
        headers: { "content-type": "application/json", ...(init.headers || {}) },
      });
    }
  }

  class EmptyErrMsEdgeTTS {
    constructor(opts) {
      capturedClientOpts.push(opts);
    }
    async setMetadata() {}
    toStream() {
      const audioStream = new Readable({ read() {} });
      const metadataStream = new Readable({ read() {} });
      queueMicrotask(() => {
        audioStream.destroy(new Error(""));
      });
      return { audioStream, metadataStream };
    }
    close() {}
  }

  try {
    globalThis.setTimeout = (fn, ms, ...args) => {
      if (typeof ms === "number" && ms >= 5500 && ms <= 20000) {
        capturedEdgeTimeouts.push(ms);
      }
      return origSetTimeout(fn, ms, ...args);
    };
    globalThis.fetch = async () =>
      new Response(Uint8Array.from([1, 2, 3, 4]), {
        status: 200,
        headers: { "content-type": "audio/mpeg" },
      });

    const routeMod = loadTsModule("src/app/api/tts/route.ts", {
      "next/server": { NextRequest: class {}, NextResponse: MockNextResponse },
      "msedge-tts": {
        MsEdgeTTS: EmptyErrMsEdgeTTS,
        OUTPUT_FORMAT: { AUDIO_24KHZ_48KBITRATE_MONO_MP3: "audio-24khz-48kbitrate-mono-mp3" },
      },
      "@/utils/ttsText": loadTsModule("src/utils/ttsText.ts"),
      "@/utils/edgeSynthesis": loadTsModule("src/utils/edgeSynthesis.ts"),
      "@/utils/customAudio": { readCustomAudioAsset: async () => null },
      "@/utils/ttsProviders": {
        computeStaticCacheHash: () => "aaaaaaaaaaaaaaaaaaaaaaaa",
        getStaticCacheCount: async () => 0,
        readStaticCacheEntry: async () => null,
        synthesizeAzureRestTts: async () => {
          throw new Error("unused");
        },
        synthesizeGeminiTts: async () => {
          throw new Error("unused");
        },
      },
    });

    const makeReq = (query) => ({
      url: `http://localhost:4001/api/tts?${query}`,
      headers: new Headers(),
    });

    const shortRes = await routeMod.GET(makeReq("text=hi&voice=buddy"));
    assert.equal(shortRes.status, 200);
    assert.equal(shortRes.headers.get("X-TTS-Provider"), "google-fallback");
    assert.equal(shortRes.headers.get("X-TTS-Fallback-Reason"), "edge-failed");
    assert.equal(capturedClientOpts[0]?.synthesisTimeoutMs, 19000);
    assert.deepEqual(capturedEdgeTimeouts.slice(0, 3), [6000, 8500, 8500]);

    capturedEdgeTimeouts.length = 0;
    const longText = "a".repeat(1200);
    const longRes = await routeMod.GET(makeReq(`text=${longText}&voice=buddy`));
    assert.equal(longRes.status, 200);
    assert.equal(longRes.headers.get("X-TTS-Fallback-Reason"), "edge-failed");
    assert.deepEqual(capturedEdgeTimeouts.slice(0, 3), [16000, 18500, 18500]);
  } finally {
    globalThis.setTimeout = origSetTimeout;
    globalThis.fetch = origFetch;
    for (const k of envKeysToIsolate) {
      if (savedEnv[k] === undefined) {
        delete process.env[k];
      } else {
        process.env[k] = savedEnv[k];
      }
    }
  }
});
