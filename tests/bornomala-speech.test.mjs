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

test("All Bangla vowels, ambiguous consonants, kars, juktoborno, and English items have clean TTS prompts without SSML", () => {
  const {
    getBornomalaPureTtsText,
    getBornomalaRhymeTtsText,
    getSpeakableBanglaToken,
    getBornomalaAssetKey,
    findBanglaBornomalaItemByChar,
  } = loadTsModule("src/utils/bornomalaSpeech.ts");
  const data = loadTsModule("src/data/bornomalaData.ts");
  const eng = loadTsModule("src/data/englishAlphabetData.ts");

  const byId = (arr, id) => arr.find((x) => x.id === id);

  // Ambiguous consonant dictionary check
  const expectedConsonants = {
    c5: "উঁয়ো",
    c10: "ইঁয়ো",
    c15: "মূর্ধন্য ণ",
    c26: "অন্তঃস্থ য",
    c27: "ব-এ বিন্দু র",
    c29: "তালব্য শ",
    c30: "মূর্ধন্য ষ",
    c31: "দন্ত্য স",
    c33: "ড-এ শূন্য ড়",
    c34: "ঢ-এ শূন্য ঢ়",
    c35: "অন্তঃস্থ য়",
    c36: "খণ্ড ত",
    c37: "অনুস্বার",
    c38: "বিসর্গ",
    c39: "চন্দ্রবিন্দু",
  };
  for (const [id, expected] of Object.entries(expectedConsonants)) {
    const item = byId(data.CONSONANTS_DATA, id);
    assert.equal(getBornomalaPureTtsText(item), expected, `Mismatch for ${id}`);
    const rhyme = getBornomalaRhymeTtsText(item);
    assert.ok(!rhyme.startsWith(`${item.char}।`), `Rhyme for ${id} should not start with raw glyph`);
    assert.ok(!/<break|<emphasis|<prosody/i.test(rhyme), `SSML forbidden for ${id}`);
  }

  // All kars resolve cleanly with natural comma flow
  for (const kar of data.KAR_DATA) {
    const pure = getBornomalaPureTtsText(kar);
    const rhyme = getBornomalaRhymeTtsText(kar);
    assert.ok(pure.includes(kar.word), `Kar ${kar.id} pure should include word`);
    assert.ok(pure.includes("কার"), `Kar ${kar.id} pure should name the kar`);
    assert.ok(rhyme.includes(kar.word), `Kar ${kar.id} rhyme should include word`);
    assert.ok(!/^[া-ৌ]+$/.test(pure), `Kar ${kar.id} should not be bare sign`);
  }

  // All 16 juktoborno avoid bare cluster / halant tokens in both pure and rhyme
  for (const jukto of data.JUKTOBORNO_DATA) {
    const pure = getBornomalaPureTtsText(jukto);
    const rhyme = getBornomalaRhymeTtsText(jukto);
    assert.ok(pure.includes(jukto.word), `Jukto ${jukto.id} pure should include word`);
    assert.ok(rhyme.includes(jukto.word), `Jukto ${jukto.id} rhyme should include word`);
    assert.ok(!/[ক-হ]\u09CD(\s|$)/.test(pure), `Jukto ${jukto.id} pure must not contain trailing halant`);
    assert.ok(!/[ক-হ]\u09CD(\s|$)/.test(rhyme), `Jukto ${jukto.id} rhyme must not contain trailing halant`);
  }

  // Token normalizer edge cases
  assert.equal(getSpeakableBanglaToken("  "), "");
  assert.equal(getSpeakableBanglaToken("ষ্"), "মূর্ধন্য ষ");
  assert.equal(getSpeakableBanglaToken("ঙ্"), "উঁয়ো");
  assert.equal(getSpeakableBanglaToken("্র"), "র-ফলা");
  assert.equal(getSpeakableBanglaToken("্য"), "য-ফলা");
  assert.equal(getSpeakableBanglaToken("্ব"), "ব-ফলা");
  assert.equal(getSpeakableBanglaToken("ৃ"), "ঋ-কার");
  assert.equal(getSpeakableBanglaToken("ফু (ফুল)"), "ফু, ফুল");
  assert.equal(getSpeakableBanglaToken("ং"), "অনুস্বার");
  assert.equal(getSpeakableBanglaToken("ঃ"), "বিসর্গ");
  assert.equal(getSpeakableBanglaToken("ঁ"), "চন্দ্রবিন্দু");
  assert.equal(getSpeakableBanglaToken("১"), "এক");
  assert.ok(getSpeakableBanglaToken("ক্ষ").includes("শিক্ষক"));
  assert.ok(!/^[ক-হ\u09CD]+$/.test(getSpeakableBanglaToken("ষ্ণ")));
  assert.ok(getSpeakableBanglaToken("স্থ").includes("দন্ত্য স"));

  // English items preserve phonicsTtsPrompt & speechPrompt and generate safe assetKey
  const enA = byId(eng.ENGLISH_ALPHABET_DATA, "en-a");
  assert.equal(getBornomalaPureTtsText(enA), enA.phonicsTtsPrompt);
  assert.equal(getBornomalaRhymeTtsText(enA), enA.speechPrompt);
  assert.equal(getBornomalaAssetKey(enA, "pure"), "bornomala/en-a-pure");
  assert.equal(getBornomalaAssetKey(enA, "rhyme"), "bornomala/en-a-rhyme");
  assert.match(getBornomalaAssetKey(enA, "pure"), /^[a-z0-9/_-]+$/i);

  // Lookup by Bangla char
  assert.equal(findBanglaBornomalaItemByChar("ঙ")?.id, "c5");
  assert.equal(findBanglaBornomalaItemByChar("ক্ষ")?.id, "j1");

  // Trailing halant conjuncts resolve cleanly through BANGLA_CONJUNCT_SPEECH_MAP / BENGALI_CONJUNCT_RE
  assert.equal(getSpeakableBanglaToken("ক্ষ্"), "যুক্তবর্ণ, যেমন শিক্ষক");
  assert.equal(getSpeakableBanglaToken("জ্ঞ্"), "যুক্তবর্ণ, যেমন বিজ্ঞান");

  // NFD decomposed & NFC precomposed glyphs resolve cleanly via NFC normalization
  assert.equal(findBanglaBornomalaItemByChar("ড়")?.id, "c33");
  assert.equal(findBanglaBornomalaItemByChar("ড\u09BC")?.id, "c33");
  assert.equal(getSpeakableBanglaToken("ড\u09BC"), "ড-এ শূন্য ড়");

  // Vowels ঋ through ঔ resolve cleanly
  for (const ch of ["ঋ", "এ", "ঐ", "ও", "ঔ"]) {
    const item = findBanglaBornomalaItemByChar(ch);
    assert.ok(item, `Expected vowel item for ${ch}`);
    assert.equal(getBornomalaPureTtsText(item), ch);
    assert.ok(!/<break|<emphasis|<prosody/i.test(getBornomalaRhymeTtsText(item)));
  }

  // Numbers ০ through ২০ resolve cleanly
  const zeroThroughTwenty = data.NUMBERS_DATA.slice(0, 21);
  assert.equal(zeroThroughTwenty[0].char, "০");
  assert.equal(zeroThroughTwenty[20].char, "২০");
  for (const numItem of zeroThroughTwenty) {
    assert.equal(findBanglaBornomalaItemByChar(numItem.char)?.id, numItem.id);
    assert.equal(getSpeakableBanglaToken(numItem.char), numItem.pureSound);
    assert.equal(getBornomalaPureTtsText(numItem), numItem.pureSound);
    assert.ok(getBornomalaRhymeTtsText(numItem).includes(numItem.name));
  }
});
