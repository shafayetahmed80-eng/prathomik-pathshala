import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { loadTsModule } from "./helpers/loadTs.mjs";

test("sanitizeTextForTTS preserves natural Bangla punctuation pauses without harsh colons", () => {
  const { sanitizeTextForTTS, resolveVoiceConfig } = loadTsModule("src/utils/ttsText.ts");
  assert.equal(sanitizeTextForTTS("কাক (পাখি) : কা কা॥"), "কাক, পাখি, কা কা।");
  assert.equal(sanitizeTextForTTS("A & B"), "A এবং B");
  assert.equal(sanitizeTextForTTS("Hello., world."), "Hello. world.");
  assert.equal(sanitizeTextForTTS("Mr. Smith, welcome."), "Mr. Smith, welcome.");

  const didimoni = resolveVoiceConfig("didimoni", true, false);
  assert.equal(didimoni.edgeVoice, "bn-BD-NabanitaNeural");
  const enIn = resolveVoiceConfig("unknown", false, true);
  assert.equal(enIn.edgeVoice, "en-IN-NeerjaNeural");
});

test("readStaticCacheEntry supports binary mp3+meta, wav+meta, legacy json, deduplicated count, and rejects traversal", async () => {
  const tmpDir = await fs.mkdtemp(path.join(os.tmpdir(), "pp-cache-"));
  try {
    const providers = loadTsModule("src/utils/ttsProviders.ts");
    const validHash = "a1b2c3d4e5f60718293a4b5c";
    const wavHash = "b1b2c3d4e5f60718293a4b5d";
    const legacyHash = "c1b2c3d4e5f60718293a4b5e";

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
    assert.equal(hit.provider, "edge");
    assert.equal(await providers.getStaticCacheCount(tmpDir), 1);
    assert.equal(await providers.readStaticCacheEntry("../../../etc/passwd", "auto", tmpDir), null);

    const filesAfterValidWrite = await fs.readdir(tmpDir);
    assert.ok(filesAfterValidWrite.includes(`${validHash}.mp3`));
    assert.ok(filesAfterValidWrite.includes(`${validHash}.meta.json`));
    assert.equal(filesAfterValidWrite.includes(`${validHash}.json`), false);

    // Empty audio buffers must be skipped by writeStaticCacheEntry
    const emptyHash = "e1b2c3d4e5f60718293a4b50";
    await providers.writeStaticCacheEntry(
      emptyHash,
      {
        buffer: Uint8Array.from([]),
        contentType: "audio/mpeg",
        words: [],
        durationMs: 0,
        provider: "edge",
      },
      tmpDir
    );
    const filesAfterEmptyWrite = await fs.readdir(tmpDir);
    assert.equal(filesAfterEmptyWrite.some((f) => f.startsWith(emptyHash)), false);
    assert.equal(await providers.readStaticCacheEntry(emptyHash, "auto", tmpDir), null);

    // Also test wav+meta write/read and tier filtering
    await providers.writeStaticCacheEntry(
      wavHash,
      {
        buffer: Uint8Array.from([82, 73, 70, 70]),
        contentType: "audio/wav",
        words: [],
        durationMs: 1200,
        provider: "gemini",
      },
      tmpDir
    );
    assert.equal(await providers.readStaticCacheEntry(wavHash, "azure", tmpDir), null);
    const geminiHit = await providers.readStaticCacheEntry(wavHash, "gemini", tmpDir);
    assert.ok(geminiHit);
    assert.equal(geminiHit.contentType, "audio/wav");
    assert.equal(geminiHit.provider, "gemini");

    // Legacy <hash>.json bundle compatibility
    await fs.writeFile(
      path.join(tmpDir, `${legacyHash}.json`),
      JSON.stringify({
        audioBase64: Buffer.from("LEGACYMP3").toString("base64"),
        contentType: "audio/mpeg",
        words: [{ text: "আয়", offsetMs: 10, durationMs: 150 }],
        durationMs: 800,
        provider: "edge",
      }),
      "utf8"
    );
    const legacyHit = await providers.readStaticCacheEntry(legacyHash, "auto", tmpDir);
    assert.ok(legacyHit);
    assert.equal(Buffer.from(legacyHit.buffer).toString(), "LEGACYMP3");
    assert.equal(legacyHit.words[0].text, "আয়");

    // Same hash also having a legacy .json file must not double count
    await fs.writeFile(
      path.join(tmpDir, `${validHash}.json`),
      JSON.stringify({
        audioBase64: Buffer.from([1, 2, 3, 4, 5]).toString("base64"),
        contentType: "audio/mpeg",
        words: [],
        durationMs: 900,
        provider: "edge",
      }),
      "utf8"
    );
    assert.equal(await providers.getStaticCacheCount(tmpDir), 3);

    // google-fallback must never be written to static disk cache
    const fallbackHash = "d1b2c3d4e5f60718293a4b5f";
    await providers.writeStaticCacheEntry(
      fallbackHash,
      {
        buffer: Uint8Array.from([9, 9, 9]),
        contentType: "audio/mpeg",
        words: [],
        durationMs: 500,
        provider: "google-fallback",
      },
      tmpDir
    );
    assert.equal(await providers.readStaticCacheEntry(fallbackHash, "auto", tmpDir), null);
    assert.equal(await providers.getStaticCacheCount(tmpDir), 3);

    // Legacy <hash>.json decoding to empty buffer must return null
    const emptyLegacyHash = "f1b2c3d4e5f60718293a4b51";
    await fs.writeFile(
      path.join(tmpDir, `${emptyLegacyHash}.json`),
      JSON.stringify({
        audioBase64: "====",
        contentType: "audio/mpeg",
        words: [],
        durationMs: 100,
        provider: "edge",
      }),
      "utf8"
    );
    assert.equal(await providers.readStaticCacheEntry(emptyLegacyHash, "auto", tmpDir), null);
  } finally {
    await fs.rm(tmpDir, { recursive: true, force: true });
  }
});

test("readCustomAudioAsset validates assetKey safely and loads custom mp3", async () => {
  const tmpCustom = await fs.mkdtemp(path.join(os.tmpdir(), "pp-custom-"));
  try {
    await fs.mkdir(path.join(tmpCustom, "bornomala"), { recursive: true });
    await fs.writeFile(path.join(tmpCustom, "bornomala", "v1-pure.mp3"), Buffer.from("ID3TESTDATA"));
    const custom = loadTsModule("src/utils/customAudio.ts");

    assert.equal(await custom.readCustomAudioAsset("../secret", tmpCustom), null);
    assert.equal(await custom.readCustomAudioAsset("/bornomala/v1-pure", tmpCustom), null);
    assert.equal(await custom.readCustomAudioAsset("bornomala/v1.mp3", tmpCustom), null);

    const loaded = await custom.readCustomAudioAsset("bornomala/v1-pure", tmpCustom);
    assert.ok(loaded);
    assert.equal(loaded.provider, "custom-human");
    assert.equal(loaded.contentType, "audio/mpeg");
    assert.equal(Buffer.from(loaded.buffer).toString(), "ID3TESTDATA");

    // Manifest metadata overrides duration/words and maps custom file safely
    await fs.writeFile(
      path.join(tmpCustom, "manifest.json"),
      JSON.stringify({
        "bornomala/v1-pure": {
          file: "bornomala/v1-pure.mp3",
          durationMs: 2450,
          words: [{ text: "অ", offsetMs: 0, durationMs: 400 }],
        },
        "bad-entry": {
          file: "../outside.mp3",
          durationMs: 100,
        },
        "zero-dur": {
          file: "bornomala/v1-pure.mp3",
          durationMs: 0,
        },
      }),
      "utf8"
    );
    const manifested = await custom.readCustomAudioAsset("bornomala/v1-pure", tmpCustom);
    assert.ok(manifested);
    assert.equal(manifested.durationMs, 2450);
    assert.equal(manifested.words.length, 1);
    assert.equal(await custom.readCustomAudioAsset("bad-entry", tmpCustom), null);
    assert.equal(await custom.readCustomAudioAsset("constructor", tmpCustom), null);
    assert.equal(await custom.readCustomAudioAsset("toString", tmpCustom), null);
    const zeroDur = await custom.readCustomAudioAsset("zero-dur", tmpCustom);
    assert.ok(zeroDur);
    assert.ok(zeroDur.durationMs > 0);
  } finally {
    await fs.rm(tmpCustom, { recursive: true, force: true });
  }
});
