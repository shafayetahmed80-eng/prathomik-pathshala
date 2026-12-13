import {
  CONSONANTS_DATA,
  JUKTOBORNO_DATA,
  KAR_DATA,
  NUMBERS_DATA,
  VOWELS_DATA,
  type BornomalaItem,
} from "../data/bornomalaData";
import type { EnglishAlphabetItem } from "../data/englishAlphabetData";

const BANGLA_VOWEL_SPEECH_MAP: Record<string, string> = {
  "অ": "স্বর অ",
  "আ": "স্বর আ",
  "ই": "হ্রস্ব ই",
  "ঈ": "দীর্ঘ ঈ",
  "উ": "হ্রস্ব উ",
  "ঊ": "দীর্ঘ ঊ",
  "ঋ": "ঋ",
  "এ": "এ",
  "ঐ": "ঐ",
  "ও": "ও",
  "ঔ": "ঔ",
};

const BANGLA_CONSONANT_SPEECH_MAP: Record<string, string> = {
  "ঙ": "উঁয়ো",
  "ঞ": "ইঁয়ো",
  "ণ": "মূর্ধন্য ণ",
  "য": "অন্তঃস্থ য",
  "র": "ব-এ বিন্দু র",
  "শ": "তালব্য শ",
  "ষ": "মূর্ধন্য ষ",
  "স": "দন্ত্য স",
  "ড়": "ড-এ শূন্য ড়",
  "ড\u09BC": "ড-এ শূন্য ড়",
  "ঢ়": "ঢ-এ শূন্য ঢ়",
  "ঢ\u09BC": "ঢ-এ শূন্য ঢ়",
  "য়": "অন্তঃস্থ য়",
  "য\u09BC": "অন্তঃস্থ য়",
  "ৎ": "খণ্ড ত",
  "ং": "অনুস্বার",
  "ঃ": "বিসর্গ",
  "ঁ": "চন্দ্রবিন্দু",
};

const BANGLA_KAR_SPEECH_MAP: Record<string, string> = {
  "া": "আ-কার",
  "ি": "হ্রস্ব ই-কার",
  "ী": "দীর্ঘ ঈ-কার",
  "ু": "হ্রস্ব উ-কার",
  "ূ": "দীর্ঘ ঊ-কার",
  "ৃ": "ঋ-কার",
  "ে": "এ-কার",
  "ৈ": "ঐ-কার",
  "ো": "ও-কার",
  "ৌ": "ঔ-কার",
};

const BANGLA_FOLA_SPEECH_MAP: Record<string, string> = {
  "্র": "র-ফলা",
  "্য": "য-ফলা",
  "্ব": "ব-ফলা",
  "্ম": "ম-ফলা",
  "্ন": "ন-ফলা",
  "্ল": "ল-ফলা",
  "র্": "রেফ",
  "্": "হসন্ত",
};

const BANGLA_CONJUNCT_SPEECH_MAP: Record<string, string> = Object.fromEntries(
  JUKTOBORNO_DATA.map((item) => [
    item.char,
    item.word ? `যুক্তবর্ণ, যেমন ${item.word}` : "যুক্তবর্ণ",
  ])
);

const BANGLA_NUMBER_WORD_MAP: Record<string, string> = Object.fromEntries(
  NUMBERS_DATA.map((item) => [item.char, item.pureSound || item.name])
);

const BANGLA_ITEM_BY_CHAR = new Map<string, BornomalaItem>(
  [
    ...VOWELS_DATA,
    ...CONSONANTS_DATA,
    ...KAR_DATA,
    ...JUKTOBORNO_DATA,
    ...NUMBERS_DATA,
  ].map((item) => [item.char, item])
);

const DIACRITIC_SIGN_CONSONANT_SET = new Set(["ং", "ঃ", "ঁ"]);
const BENGALI_CONJUNCT_RE =
  /^[\u0995-\u09B9\u09DC-\u09DF\u09BC]+\u09CD[\u0995-\u09B9\u09DC-\u09DF\u09BC\u09CD\u09CE]+$/;

function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function ensureSentenceEnd(text: string): string {
  const trimmed = text.trim();
  if (!trimmed) return "";
  return /[।?!.]$/.test(trimmed) ? trimmed : `${trimmed}।`;
}

function stripLeadingPrefix(text: string, pattern: RegExp): string {
  return text.trim().replace(pattern, "").trim();
}

export function isEnglishAlphabetItem(
  item: BornomalaItem | EnglishAlphabetItem
): item is EnglishAlphabetItem {
  return "upperChar" in item || "phonicsTtsPrompt" in item;
}

/**
 * Looks up a canonical Bangla Bornomala entry by its displayed glyph/number.
 */
export function findBanglaBornomalaItemByChar(
  char: string
): BornomalaItem | undefined {
  return BANGLA_ITEM_BY_CHAR.get(char.trim());
}

/**
 * Resolves any Bangla letter, kar mark, fola, trailing halant, parenthetical
 * breakdown chip, or conjunct cluster into natural Bangladeshi TTS phrasing
 * without SSML tags or unpronounceable bare glyphs.
 */
export function getSpeakableBanglaToken(token: string): string {
  const clean = token.trim();
  if (!clean) return "";

  const direct =
    BANGLA_KAR_SPEECH_MAP[clean] ||
    BANGLA_FOLA_SPEECH_MAP[clean] ||
    BANGLA_VOWEL_SPEECH_MAP[clean] ||
    BANGLA_CONSONANT_SPEECH_MAP[clean] ||
    BANGLA_CONJUNCT_SPEECH_MAP[clean] ||
    BANGLA_NUMBER_WORD_MAP[clean];
  if (direct) return direct;

  const parenMatch = clean.match(/^(.+?)\s*\(([^)]+)\)\s*$/);
  if (parenMatch) {
    const head = getSpeakableBanglaToken(parenMatch[1]) || parenMatch[1].trim();
    const inside = getSpeakableBanglaToken(parenMatch[2]) || parenMatch[2].trim();
    return inside ? `${head}, ${inside}` : head;
  }

  // Strip trailing halant (e.g., "ক্" -> "ক", "ষ্" -> "মূর্ধন্য ষ")
  if (/\u09CD+$/.test(clean)) {
    const stripped = clean.replace(/\u09CD+$/g, "");
    if (!stripped) return "হসন্ত";
    return (
      BANGLA_VOWEL_SPEECH_MAP[stripped] ||
      BANGLA_CONSONANT_SPEECH_MAP[stripped] ||
      stripped
    );
  }

  // Fallback for arbitrary conjunct clusters outside JUKTOBORNO_DATA
  if (BENGALI_CONJUNCT_RE.test(clean)) {
    const parts = clean
      .split("\u09CD")
      .map((part) => getSpeakableBanglaToken(part))
      .filter(Boolean);
    if (parts.length >= 2) {
      return `${parts.join(" এবং ")} মিলে যুক্তবর্ণ`;
    }
  }

  return clean;
}

/**
 * Returns clean, unambiguous pure pronunciation / phonics TTS text for a
 * Bangla Bornomala or English Alphabet item while leaving UI display fields intact.
 */
export function getBornomalaPureTtsText(
  item: BornomalaItem | EnglishAlphabetItem
): string {
  if (isEnglishAlphabetItem(item)) {
    if (item.phonicsTtsPrompt) return item.phonicsTtsPrompt;
    return item.type === "number"
      ? `${item.name}. Number ${item.char}.`
      : `The letter ${item.upperChar}. ${item.upperChar} says ${item.phonicsTtsCue || item.pureSound}.`;
  }

  if (item.type === "karchinho") {
    const label = getSpeakableBanglaToken(item.char) || item.pureSound || item.name;
    return item.word ? `${label}, যেমন ${item.word}` : label;
  }

  if (item.type === "juktoborno") {
    const parts = item.name
      .split("+")
      .map((part) => getSpeakableBanglaToken(part))
      .filter(Boolean);
    if (parts.length >= 2) {
      return item.word
        ? `${parts.join(" এবং ")} মিলে যুক্তবর্ণ, যেমন ${item.word}`
        : `${parts.join(" এবং ")} মিলে যুক্তবর্ণ`;
    }
    return getSpeakableBanglaToken(item.char);
  }

  if (item.type === "number") {
    return item.pureSound || item.name;
  }

  return getSpeakableBanglaToken(item.char) || item.pureSound || item.name;
}

/**
 * Returns natural rhyme/sentence TTS phrasing for a Bornomala or English item.
 */
export function getBornomalaRhymeTtsText(
  item: BornomalaItem | EnglishAlphabetItem
): string {
  if (isEnglishAlphabetItem(item)) {
    if (item.speechPrompt) return item.speechPrompt;
    return item.type === "number"
      ? `${item.name}. ${item.word}. ${item.rhyme}`
      : `${item.name}. ${item.char} is for ${item.word}. ${item.rhyme}`;
  }

  if (item.type === "number" || item.type === "karchinho") {
    return item.speechPrompt || ensureSentenceEnd(`${item.name}। ${item.word}। ${item.rhyme}`);
  }

  if (item.type === "juktoborno") {
    const pure = getBornomalaPureTtsText(item);
    const rhymeBody = stripLeadingPrefix(
      item.rhyme,
      new RegExp(`^${escapeRegExp(item.char)}\\s*দিয়ে\\s*`)
    );
    return rhymeBody
      ? ensureSentenceEnd(`${pure}। ${rhymeBody}`)
      : ensureSentenceEnd(pure);
  }

  if (
    BANGLA_CONSONANT_SPEECH_MAP[item.char] &&
    !DIACRITIC_SIGN_CONSONANT_SET.has(item.char)
  ) {
    const pure = getBornomalaPureTtsText(item);
    const rhymeBody = stripLeadingPrefix(
      item.rhyme,
      new RegExp(`^${escapeRegExp(item.char)}-তে\\s*`)
    );
    return ensureSentenceEnd(`${pure}। ${pure} দিয়ে ${item.word}। ${rhymeBody}`);
  }

  return (
    item.speechPrompt ||
    ensureSentenceEnd(
      `${getBornomalaPureTtsText(item)}। ${item.char}-তে ${item.word}। ${item.rhyme}`
    )
  );
}

/**
 * Returns a deterministic, path-safe custom audio asset key for Bornomala items.
 */
export function getBornomalaAssetKey(
  item: BornomalaItem | EnglishAlphabetItem,
  mode: "pure" | "rhyme"
): string {
  const safeId =
    (item.id || "item")
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9_-]/g, "") || "item";
  return `bornomala/${safeId}-${mode}`;
}
