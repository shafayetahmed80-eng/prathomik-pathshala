import test from "node:test";
import assert from "node:assert/strict";
import { loadTsModule } from "./helpers/loadTs.mjs";

test("tokenizeSlideSentence excludes standalone separators like '/' while keeping exact token indices", () => {
  const { tokenizeSlideSentence } = loadTsModule("src/utils/slideSpeechSync.ts");

  const poem = "পাঠ ৮ (ছড়া): 'আতা গাছে তোতা পাখি / ডালিম গাছে মউ। / এত ডাকি তবু কথা / কও না কেন বউ।'" ;
  const tokens = tokenizeSlideSentence(poem);

  const slashTokens = tokens.filter((t) => t.text === "/");
  assert.equal(slashTokens.length, 3);
  for (const s of slashTokens) {
    assert.equal(s.isSpeakable, false);
    assert.equal(s.normalized, "");
  }

  // Speakable tokens retain their exact UI slot indices
  assert.equal(tokens[0].text, "পাঠ");
  assert.equal(tokens[0].index, 0);
  assert.equal(tokens[0].isSpeakable, true);

  const dalim = tokens.find((t) => t.text === "ডালিম");
  assert.ok(dalim);
  assert.equal(dalim.isSpeakable, true);
  assert.equal(tokens[dalim.index].text, "ডালিম");
});

test("buildSlideSentenceSegment maps Bangla/English voices, speed presets, and 1:1 WordTargets cleanly", () => {
  const { buildSlideSentenceSegment, mapSlideSpeedToRateDeltaPct } = loadTsModule(
    "src/utils/slideSpeechSync.ts"
  );

  assert.equal(mapSlideSpeedToRateDeltaPct(0.25), -30);
  assert.equal(mapSlideSpeedToRateDeltaPct(0.5), -22);
  assert.equal(mapSlideSpeedToRateDeltaPct(0.7), -12);
  assert.equal(mapSlideSpeedToRateDeltaPct(0.85), 0);

  const bnSeg = buildSlideSentenceSegment({
    text: "বনের মধ্যে গভীর ঘুমে ছিল বনের রাজা সিংহ।",
    sentenceIndex: 0,
    accentMode: "bd",
    speed: 0.85,
  });
  assert.equal(bnSeg.lang, "bn-BD");
  assert.equal(bnSeg.voice, "nabanita");
  assert.equal(bnSeg.rateDeltaPct, 0);
  assert.equal(bnSeg.wordTargets.length, 8);
  assert.deepEqual(
    bnSeg.wordTargets.map((t) => t.wordIndex),
    [0, 1, 2, 3, 4, 5, 6, 7]
  );

  const enBdSeg = buildSlideSentenceSegment({
    text: "Welcome to Lesson 7: Introducing myself!",
    sentenceIndex: 2,
    accentMode: "bd",
    speed: 0.5,
  });
  assert.equal(enBdSeg.lang, "en-IN");
  assert.equal(enBdSeg.voice, "neerja");
  assert.equal(enBdSeg.rateDeltaPct, -22);
  assert.equal(enBdSeg.wordTargets[0].lineIndex, 2);
  assert.equal(enBdSeg.wordTargets.length, 6);

  const enIntlMale = buildSlideSentenceSegment({
    text: "Hello! I am Lion.",
    sentenceIndex: 100,
    accentMode: "intl",
    speed: 0.7,
    speaker: "Lion",
  });
  assert.equal(enIntlMale.lang, "en-US");
  assert.equal(enIntlMale.voice, "guy");
  assert.equal(enIntlMale.rateDeltaPct, -12);
});

test("alignWordTimingsToTargets aligns Bangla poem with '/' and 2-char en-dash compounds like '৮–৯:' without drift", () => {
  const { buildSlideSentenceSegment, buildPoemLinesSegment } = loadTsModule(
    "src/utils/slideSpeechSync.ts"
  );
  const { alignWordTimingsToTargets } = loadTsModule("src/utils/mobileSpeech.ts");

  // 1. Bangla poem with '/' separators + Edge WordBoundary timings
  const poemSeg = buildSlideSentenceSegment({
    text: "পাঠ ৮–৯ (ছড়া): 'আতা গাছে তোতা পাখি / ডালিম গাছে মউ।'",
    sentenceIndex: 0,
    accentMode: "bd",
    speed: 0.85,
  });
  const serverWords = [
    { text: "পাঠ", offsetMs: 100, durationMs: 250 },
    { text: "৮", offsetMs: 360, durationMs: 180 },
    { text: "৯", offsetMs: 550, durationMs: 180 },
    { text: "ছড়া", offsetMs: 750, durationMs: 260 },
    { text: "আতা", offsetMs: 1050, durationMs: 240 },
    { text: "গাছে", offsetMs: 1320, durationMs: 250 },
    { text: "তোতা", offsetMs: 1600, durationMs: 260 },
    { text: "পাখি", offsetMs: 1880, durationMs: 280 },
    { text: "ডালিম", offsetMs: 2250, durationMs: 300 },
    { text: "গাছে", offsetMs: 2570, durationMs: 260 },
    { text: "মউ", offsetMs: 2860, durationMs: 320 },
  ];

  const events = alignWordTimingsToTargets(serverWords, poemSeg.wordTargets, 3300);
  // Check that "ডালিম" maps to its actual UI token index (skipping the '/' token)
  const dalimTarget = poemSeg.wordTargets.find((t) => t.displayWord === "ডালিম");
  const mouTarget = poemSeg.wordTargets.find((t) => t.displayWord.startsWith("মউ"));
  assert.ok(dalimTarget && mouTarget);

  const dalimEvent = events.find((e) => e.wordIndex === dalimTarget.wordIndex);
  const mouEvent = events.find((e) => e.wordIndex === mouTarget.wordIndex);
  assert.equal(dalimEvent?.offsetMs, 2250);
  assert.equal(mouEvent?.offsetMs, 2860);

  // 2. Multi-line visual stage poem emits sequential lineIndex transitions 0 -> 1 -> 2 -> 3
  const multiLineSeg = buildPoemLinesSegment([
    "আতা গাছে তোতা পাখি",
    "ডালিম গাছে মউ।",
    "এত ডাকি তবু কথা",
    "কও না কেন বউ।",
  ]);
  const fallbackEvents = alignWordTimingsToTargets([], multiLineSeg.wordTargets, 6000);
  const uniqueLines = [...new Set(fallbackEvents.map((e) => e.lineIndex))];
  assert.deepEqual(uniqueLines, [0, 1, 2, 3]);
  assert.ok(fallbackEvents[fallbackEvents.length - 1].offsetMs > 4500);
});
