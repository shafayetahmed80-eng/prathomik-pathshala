import test from "node:test";
import assert from "node:assert/strict";
import { loadTsModule } from "./helpers/loadTs.mjs";

const BGM_MOCK = { "./audioBgm": {}, "@/data/rhymesData": {} };

test("Solo mode merges colon speaker prefix and keeps 1:1 token parity without quote fragmentation", () => {
  const { buildExpressiveSequence } = loadTsModule("src/utils/prosodyAnalyzer.ts", BGM_MOCK);
  const { RHYMES_STORIES_DATA } = loadTsModule("src/data/rhymesData.ts");

  const moylarBakso = RHYMES_STORIES_DATA.find((r) => r.id === "c3-1");
  const soloSeq = buildExpressiveSequence(moylarBakso, 0, {
    mood: "melody",
    playbackSpeed: 1,
    effectiveVoice: "didimoni",
    isDuetMode: false,
    isRepeatMode: false,
  });

  // First line ("দাদু : বুঝলে হারুন...") must NOT emit standalone "দাদু" mini segment
  assert.ok(soloSeq[0].text.startsWith("দাদু, বুঝলে হারুন"));
  assert.equal(soloSeq[0].wordTargets[0].displayWord, "দাদু");
  assert.equal(soloSeq[0].wordTargets[0].wordIndex, 0);
  assert.equal(soloSeq[0].wordTargets[1].displayWord, "বুঝলে");
  assert.equal(soloSeq[0].wordTargets[1].wordIndex, 2);

  // Line 5 ("একজন ক্রেতা এসে বললেন : আমাকে একটা কলা দিন তো!") stays 1 unsplit segment in Solo mode
  const line5Segs = soloSeq.filter((s) => s.lineIndices.includes(5));
  assert.equal(line5Segs.length, 1);

  // Quoted lines in Solo mode stay cohesive without mid-quote splitting
  const makeKhuji = RHYMES_STORIES_DATA.find((r) => r.id === "pp-st3");
  const soloMakeKhuji = buildExpressiveSequence(makeKhuji, 0, {
    mood: "melody",
    playbackSpeed: 1,
    effectiveVoice: "didimoni",
    isDuetMode: false,
    isRepeatMode: false,
  });
  const line1Segs = soloMakeKhuji.filter((s) => s.lineIndices.includes(1));
  assert.equal(line1Segs.length, 1);

  // Long script-prefix line (>165 chars) keeps exact token alignment after skipping ':'
  const kupokat = RHYMES_STORIES_DATA.find((r) => r.id === "c5-8");
  const soloKupokat = buildExpressiveSequence(kupokat, 1, {
    mood: "drama",
    playbackSpeed: 1,
    effectiveVoice: "didimoni",
    isDuetMode: false,
    isRepeatMode: false,
  });
  const moshLineSegs = soloKupokat.filter((s) => s.lineIndices.includes(1));
  assert.ok(moshLineSegs[0].text.startsWith("মোষ, "));
  const moshTokens = kupokat.lines[1].split(" ").filter(Boolean);
  for (const seg of moshLineSegs) {
    for (const wt of seg.wordTargets) {
      assert.equal(moshTokens[wt.wordIndex], wt.displayWord);
    }
  }
});

test("Duet mode switches character voices on single-quoted story dialogue (মাকে খুঁজি, দীপের ভাবনা, নিতুর নীল গাড়ি)", () => {
  const { buildExpressiveSequence, hasDialogueLines } = loadTsModule(
    "src/utils/prosodyAnalyzer.ts",
    BGM_MOCK
  );
  const { RHYMES_STORIES_DATA } = loadTsModule("src/data/rhymesData.ts");

  const makeKhuji = RHYMES_STORIES_DATA.find((r) => r.id === "pp-st3");
  assert.equal(hasDialogueLines(makeKhuji), true);

  const duetSeq = buildExpressiveSequence(makeKhuji, 1, {
    mood: "melody",
    playbackSpeed: 1,
    effectiveVoice: "didimoni",
    isDuetMode: true,
    isRepeatMode: false,
  });

  const voicesUsed = new Set(duetSeq.slice(0, 6).map((s) => s.voice));
  assert.ok(voicesUsed.has("khukumoni"), "Expected child speaker voice on টুটুল quoted dialogue");
  assert.ok(voicesUsed.has("didimoni"), "Expected mother/narrator voice on মা dialogue");

  // Subtlety check: "টুটুল মাকে বলল" must assign টুটুল (khukumoni), NOT মা (didimoni) from "মাকে"
  const tutulQuote1 = duetSeq.find((s) => s.text.includes("মা শোনো"));
  assert.ok(tutulQuote1, "Expected টুটুল quote segment");
  assert.equal(tutulQuote1.voice, "khukumoni");
  assert.equal(tutulQuote1.duetSpeaker?.name, "টুটুল");

  // Line 3 quote 3 ("... শক্ত করে সে তার মাকে ধরল। আর বলল, 'ওকে ঘরে ডাকো'"): টুটুল is speaker, not মাকে
  const tutulQuote3 = duetSeq.find((s) => s.text.includes("ওকে ঘরে ডাকো"));
  assert.ok(tutulQuote3, "Expected 'ওকে ঘরে ডাকো' quote segment");
  assert.equal(tutulQuote3.voice, "khukumoni");

  // Line 5: বাবা -> shikkhok
  const babaQuote = duetSeq.find((s) => s.text.includes("সিঁড়ির কাছে"));
  assert.ok(babaQuote);
  assert.equal(babaQuote.voice, "shikkhok");

  // দীপের ভাবনা (pp-st4): দীপ -> khukumoni, বেলুন/ঘুড়ি/পাখি switch away from khukumoni
  const diperBhabna = RHYMES_STORIES_DATA.find((r) => r.id === "pp-st4");
  assert.equal(hasDialogueLines(diperBhabna), true);
  const dipSeq = buildExpressiveSequence(diperBhabna, 2, {
    mood: "melody",
    playbackSpeed: 1,
    effectiveVoice: "didimoni",
    isDuetMode: true,
    isRepeatMode: false,
  });
  const dipAsk = dipSeq.find((s) => s.text.includes("বেলুন, তুমি এখানে"));
  const balloonReply = dipSeq.find((s) => s.text.includes("ছোট্ট এক বন্ধুর সাথে"));
  assert.equal(dipAsk?.voice, "khukumoni");
  assert.notEqual(balloonReply?.voice, "khukumoni");

  // নিতুর নীল গাড়ি (pp-st5): নিতু -> khukumoni, মা -> didimoni, বাবা -> shikkhok
  const niturGari = RHYMES_STORIES_DATA.find((r) => r.id === "pp-st5");
  assert.equal(hasDialogueLines(niturGari), true);
  const nituSeq = buildExpressiveSequence(niturGari, 0, {
    mood: "melody",
    playbackSpeed: 1,
    effectiveVoice: "didimoni",
    isDuetMode: true,
    isRepeatMode: false,
  });
  const nituVoices = new Set(nituSeq.map((s) => s.voice));
  assert.ok(nituVoices.has("khukumoni"));
  assert.ok(nituVoices.has("didimoni"));
  assert.ok(nituVoices.has("shikkhok"));

  // English quoted story (The Giving Tree) handles trailing attribution & preserves "don't"
  const givingTree = RHYMES_STORIES_DATA.find((r) => r.id === "c5-en-4");
  assert.equal(hasDialogueLines(givingTree), true);
  const treeSeq = buildExpressiveSequence(givingTree, 2, {
    mood: "melody",
    playbackSpeed: 1,
    effectiveVoice: "buddy",
    isDuetMode: true,
    isRepeatMode: false,
  });
  const boyQuote = treeSeq.find((s) => s.text.includes("need very much now"));
  assert.ok(boyQuote, "Expected full boy quote without splitting at don't");
  assert.equal(boyQuote.voice, "guy");

  // Non-dialogue poems/songs with emphasized single words must NOT flag as dialogue
  const adorshoChele = RHYMES_STORIES_DATA.find((r) => r.id === "c3-15");
  assert.equal(hasDialogueLines(adorshoChele), false);
  const helloHello = RHYMES_STORIES_DATA.find((r) => r.id === "c3-en-3");
  assert.equal(hasDialogueLines(helloHello), false);

  // শিক্ষাগুরুর মর্যাদা (c5-11): hasDialogueLines true; startIndex = 0 clears multi-line quote before "শিক্ষকে কন"
  const shikkhaGuru = RHYMES_STORIES_DATA.find((r) => r.id === "c5-11");
  assert.equal(hasDialogueLines(shikkhaGuru), true);
  const guruFromStart = buildExpressiveSequence(shikkhaGuru, 0, {
    mood: "drama",
    playbackSpeed: 1,
    effectiveVoice: "didimoni",
    isDuetMode: true,
    isRepeatMode: false,
  });
  const teacherIntro = guruFromStart.find((s) => s.text.includes("শিক্ষকে কন"));
  assert.equal(teacherIntro?.voice, "didimoni");
  assert.equal(teacherIntro?.duetSpeaker?.name, "মূল আবৃত্তিকার");
  const teacherReply = guruFromStart.find((s) => s.text.includes("জাহাঁপনা"));
  assert.equal(teacherReply?.voice, "shikkhok");
  const teacherFinalPraise = guruFromStart.find((s) => s.text.includes("উন্নত হলো শিক্ষাগুরুর শির"));
  assert.equal(teacherFinalPraise?.voice, "shikkhok");

  // Non-dialogue quoted labels/recalled phrases near character names must NOT split or misattribute
  const tuktuk = RHYMES_STORIES_DATA.find((r) => r.id === "c5-4");
  const tuktukDuet = buildExpressiveSequence(tuktuk, 0, {
    mood: "melody",
    playbackSpeed: 1,
    effectiveVoice: "didimoni",
    isDuetMode: true,
    isRepeatMode: false,
  });
  const tuktukLine3 = tuktukDuet.filter((s) => s.lineIndices.includes(3));
  const tuktukLine6 = tuktukDuet.filter((s) => s.lineIndices.includes(6));
  assert.ok(tuktukLine3.every((s) => s.voice === "didimoni" && s.duetSpeaker?.name === "মূল আবৃত্তিকার"));
  assert.ok(tuktukLine6.every((s) => s.voice === "didimoni" && s.duetSpeaker?.name === "মূল আবৃত্তিকার"));
  assert.ok(!tuktukLine3.some((s) => s.text.trim() === "চিকু।"));
  assert.ok(!tuktukLine6.some((s) => s.text.trim() === "প্রাণীদের বন্ধু"));

  const baghKheko = RHYMES_STORIES_DATA.find((r) => r.id === "c4-6");
  const baghDuet = buildExpressiveSequence(baghKheko, 6, {
    mood: "drama",
    playbackSpeed: 1,
    effectiveVoice: "didimoni",
    isDuetMode: true,
    isRepeatMode: false,
  });
  const baghRecalledLine = baghDuet.filter((s) => s.lineIndices.includes(6));
  assert.equal(baghRecalledLine.length, 1);
  assert.equal(baghRecalledLine[0].voice, "didimoni");

  // Mid-line closing quote clears openQuoteSpeaker and earlier sentence "-কে" objects are excluded
  const synthetic = {
    id: "syn-test",
    classId: "class-3",
    gradeName: "৩য় শ্রেণি",
    title: "পরীক্ষা",
    author: "পরীক্ষা",
    category: "ছড়া ও কবিতা",
    icon: "📖",
    themeColor: "",
    language: "bn-BD",
    moralOrTheme: "",
    lines: [
      "বাবা বলল, 'শোনো,",
      "এটা শেষ হলো।' সে চলে গেল।",
      "মা টুটুলকে জড়িয়ে ধরল। আর বলল, 'ভালো থেকো'।",
    ],
  };
  const synSeq = buildExpressiveSequence(synthetic, 0, {
    mood: "melody",
    playbackSpeed: 1,
    effectiveVoice: "didimoni",
    isDuetMode: true,
    isRepeatMode: false,
  });
  assert.equal(synSeq[1].voice, "shikkhok");
  const synLine2Intro = synSeq.find((s) => s.lineIndices.includes(2) && s.text.includes("জড়িয়ে"));
  const synLine2Quote = synSeq.find((s) => s.lineIndices.includes(2) && s.text.includes("ভালো থেকো"));
  assert.equal(synLine2Intro?.voice, "didimoni");
  assert.equal(synLine2Quote?.voice, "didimoni");

  // ময়লার বাকসো (c3-1) Duet mode: colon-attributed lines use character voices and keep narration split cleanly
  const moylarBakso = RHYMES_STORIES_DATA.find((r) => r.id === "c3-1");
  const moylarDuet = buildExpressiveSequence(moylarBakso, 0, {
    mood: "melody",
    playbackSpeed: 1,
    effectiveVoice: "didimoni",
    isDuetMode: true,
    isRepeatMode: false,
  });
  const line8Segs = moylarDuet.filter((s) => s.lineIndices.includes(8));
  assert.equal(line8Segs.length, 3);
  assert.equal(line8Segs[0].voice, "didimoni");
  assert.equal(line8Segs[1].voice, "kishor");
  assert.ok(line8Segs[1].text.includes("এক প্যাকেট বিস্কুট দিন"));
  assert.equal(line8Segs[2].voice, "didimoni");
  assert.ok(line8Segs[2].text.includes("কুট কুট কুট করে খেয়ে সেও প্যাকেটটা মাটিতে ফেলল"));

  const girlAsk = moylarDuet.find((s) => s.text.includes("আমাকে একটা কলা দিন, হারুন চাচা"));
  const girlNarrTail = moylarDuet.find((s) => s.text.includes("সে ভুল করে"));
  assert.equal(girlAsk?.voice, "khukumoni");
  assert.equal(girlNarrTail?.voice, "didimoni");

  // Balanced <4-char closed single quotes ('না', 'হ্যাঁ') must NOT lock subsequent lines into openQuoteSpeaker
  const shortQuoteSynthetic = {
    id: "syn-short-quote",
    classId: "class-3",
    gradeName: "৩য় শ্রেণি",
    title: "ছোট উদ্ধৃতি পরীক্ষা",
    author: "পরীক্ষা",
    category: "শিক্ষণীয় গল্প",
    icon: "📖",
    themeColor: "",
    language: "bn-BD",
    moralOrTheme: "",
    lines: [
      "বাবা বললেন, 'শোনো,",
      "কাজটা শেষ হলো।' তিনি মাথা নেড়ে বললেন, 'হ্যাঁ'।",
      "রনি বলল, 'না'।",
      "তারপর সবাই হাসিমুখে বাড়ি ফিরল।",
    ],
  };
  const shortQuoteDuet = buildExpressiveSequence(shortQuoteSynthetic, 0, {
    mood: "melody",
    playbackSpeed: 1,
    effectiveVoice: "didimoni",
    isDuetMode: true,
    isRepeatMode: false,
  });
  const finalNarrLine = shortQuoteDuet.filter((s) => s.lineIndices.includes(3));
  assert.equal(finalNarrLine.length, 1);
  assert.equal(finalNarrLine[0].voice, "didimoni");
  assert.equal(finalNarrLine[0].duetSpeaker?.name, "মূল আবৃত্তিকার");
});

test("Rhymes group into cohesive stanzas without excessive tiny clips and weight punctuation pauses", () => {
  const { buildExpressiveSequence, computeTokenWeight } = loadTsModule(
    "src/utils/prosodyAnalyzer.ts",
    BGM_MOCK
  );
  const { RHYMES_STORIES_DATA } = loadTsModule("src/data/rhymesData.ts");

  const ataGache = RHYMES_STORIES_DATA.find((r) => r.id === "c1-1");
  const seq = buildExpressiveSequence(ataGache, 0, {
    mood: "melody",
    playbackSpeed: 1,
    effectiveVoice: "didimoni",
    isDuetMode: false,
    isRepeatMode: false,
  });
  assert.equal(seq.length, 1);
  assert.ok(!seq[0].text.includes("।,"), "Must connect ।-ending lines with space, not comma");
  assert.equal(seq[0].assetKey, "rhymes/c1-1-didimoni-l0_1_2_3");

  // 8-line poem groups cleanly into 2 4-line stanzas
  const train = RHYMES_STORIES_DATA.find((r) => r.id === "c1-4");
  const trainSeq = buildExpressiveSequence(train, 0, {
    mood: "melody",
    playbackSpeed: 1,
    effectiveVoice: "didimoni",
    isDuetMode: false,
    isRepeatMode: false,
  });
  assert.equal(trainSeq.length, 2);

  // Anthem respects ॥ boundaries
  const anthem = RHYMES_STORIES_DATA.find((r) => r.id === "pp-anthem");
  const anthemSeq = buildExpressiveSequence(anthem, 0, {
    mood: "melody",
    playbackSpeed: 1,
    effectiveVoice: "didimoni",
    isDuetMode: false,
    isRepeatMode: false,
  });
  assert.deepEqual(anthemSeq[0].lineIndices, [0, 1]);

  // Antiphonal Duet ("রাখাল ছেলে") keeps Poet & Shepherd Boy separate
  const rakhal = RHYMES_STORIES_DATA.find((r) => r.id === "c5-5");
  const rakhalDuet = buildExpressiveSequence(rakhal, 0, {
    mood: "melody",
    playbackSpeed: 1,
    effectiveVoice: "didimoni",
    isDuetMode: true,
    isRepeatMode: false,
  });
  assert.equal(rakhalDuet[0].voice, "didimoni");
  assert.ok(rakhalDuet[0].lineIndices.every((idx) => idx <= 1));
  const boySeg = rakhalDuet.find((s) => s.lineIndices.includes(2));
  assert.equal(boySeg?.voice, "kishor");

  // Line-pinned assetKey is deterministic regardless of startIndex and in buildSingleLineSegments
  const { buildSingleLineSegments } = loadTsModule("src/utils/prosodyAnalyzer.ts", BGM_MOCK);
  const trainFromLine4 = buildExpressiveSequence(train, 4, {
    mood: "melody",
    playbackSpeed: 1,
    effectiveVoice: "didimoni",
    isDuetMode: false,
    isRepeatMode: false,
  });
  assert.equal(trainFromLine4[0].assetKey, trainSeq[1].assetKey);

  const singleRepeat = buildSingleLineSegments(
    RHYMES_STORIES_DATA.find((r) => r.id === "pp-st3"),
    1,
    { mood: "melody", playbackSpeed: 1, effectiveVoice: "didimoni", isDuetMode: true }
  );
  assert.ok(singleRepeat.some((s) => s.voice === "khukumoni" && s.assetKey === "rhymes/pp-st3-khukumoni-l1"));
  // Same-voice sub-segments on a split line get distinct -pN assetKey suffixes
  const ppSt3DidimoniKeys = singleRepeat.filter((s) => s.voice === "didimoni").map((s) => s.assetKey);
  assert.equal(new Set(ppSt3DidimoniKeys).size, ppSt3DidimoniKeys.length);

  // Abbreviation "Ms." / "Mr." / "Dr." straddling the 165-char wrap boundary stays glued to its sentence, and unspaced quote keeps non-empty wordTargets
  const edgeSynthetic = {
    id: "syn-edge",
    classId: "class-4",
    gradeName: "৪র্থ শ্রেণি",
    title: "Edge Cases",
    author: "Test",
    category: "শিক্ষণীয় গল্প",
    icon: "📖",
    themeColor: "",
    language: "en-US",
    moralOrTheme: "",
    lines: [
      "Morning assembly starts cleanly outside in the green schoolyard where every student lines up quietly together. Then our friendly class teacher Ms. Anita greets everyone warmly before class.",
      "মা বলল,'ভালো'",
    ],
  };
  const edgeSolo = buildExpressiveSequence(edgeSynthetic, 0, {
    mood: "melody",
    playbackSpeed: 1,
    effectiveVoice: "buddy",
    isDuetMode: false,
    isRepeatMode: false,
  });
  const line0Chunks = edgeSolo.filter((s) => s.lineIndices.includes(0));
  assert.equal(line0Chunks.length, 2);
  assert.ok(!line0Chunks[0].text.endsWith("Ms."), "Must not split after honorific Ms.");
  assert.ok(line0Chunks[1].text.includes("Ms. Anita"), "Ms. must stay glued to Anita in second chunk");
  const unspacedDuet = buildSingleLineSegments(
    { ...edgeSynthetic, language: "bn-BD" },
    1,
    { mood: "melody", playbackSpeed: 1, effectiveVoice: "didimoni", isDuetMode: true }
  );
  assert.ok(unspacedDuet.every((s) => s.wordTargets.length >= 1), "Unspaced quote piece must not emit empty wordTargets");

  // Punctuation weights
  assert.ok(computeTokenWeight("বাংলাদেশ।") > computeTokenWeight("বাংলাদেশ"));
  assert.ok(computeTokenWeight("তাই,") > computeTokenWeight("তাই"));
  assert.ok(computeTokenWeight("হায়—") > computeTokenWeight("হায়"));
  assert.ok(computeTokenWeight("ক") >= 2);
});

test("All 131 curriculum items maintain 1:1 UI token parity, safe assetKeys, and zero SSML tags", () => {
  const { buildExpressiveSequence } = loadTsModule("src/utils/prosodyAnalyzer.ts", BGM_MOCK);
  const { RHYMES_STORIES_DATA } = loadTsModule("src/data/rhymesData.ts");

  for (const item of RHYMES_STORIES_DATA) {
    const baseVoice = item.language === "en-US" ? "buddy" : "didimoni";
    for (const isDuetMode of [false, true]) {
      const seq = buildExpressiveSequence(item, 0, {
        mood: "melody",
        playbackSpeed: 1,
        effectiveVoice: baseVoice,
        isDuetMode,
        isRepeatMode: false,
      });

      assert.ok(seq.length >= 1, `Expected >= 1 segment for ${item.id}`);
      const assetKeys = seq.map((s) => s.assetKey);
      assert.equal(
        new Set(assetKeys).size,
        assetKeys.length,
        `Duplicate assetKey in ${item.id} (duet=${isDuetMode})`
      );
      for (const seg of seq) {
        assert.ok(seg.text.trim().length > 0, `Empty segment text in ${item.id}`);
        assert.ok(!/<break|<emphasis|<prosody/i.test(seg.text), `SSML forbidden in ${item.id}`);
        assert.match(seg.assetKey || "", /^[a-z0-9/_-]+$/i, `Invalid assetKey in ${item.id}`);
        assert.ok(seg.wordTargets.length >= 1, `Missing wordTargets in ${item.id}`);

        for (const wt of seg.wordTargets) {
          const uiTokens = item.lines[wt.lineIndex].split(" ").filter(Boolean);
          assert.equal(
            uiTokens[wt.wordIndex],
            wt.displayWord,
            `Token parity mismatch in ${item.id} (duet=${isDuetMode}) line ${wt.lineIndex}`
          );
        }
      }
    }
  }
});
