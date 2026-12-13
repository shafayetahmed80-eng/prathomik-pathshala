import type { AudioRhymeStory } from "@/data/rhymesData";
import type { BgmMood } from "./audioBgm";

export interface DuetSpeaker {
  persona: string;
  name: string;
  avatar: string;
  colorClass: string;
}

export interface WordTarget {
  lineIndex: number;
  wordIndex: number;
  displayWord: string;
  normalized: string;
}

export interface ExpressiveSegment {
  text: string;
  voice: string;
  lang: string;
  mood?: BgmMood;
  pitchDeltaHz: number;
  rateDeltaPct: number;
  volumePct: number;
  pauseAfterMs: number;
  wordTargets: WordTarget[];
  lineIndices: number[];
  duetSpeaker: DuetSpeaker | null;
  assetKey?: string;
}

interface CharacterSpeakerSpec {
  keys: string[];
  persona: string;
  displayName?: string;
  avatar: string;
  colorClass: string;
}

interface QuoteSpan {
  start: number;
  end: number;
  hasExternalStop: boolean;
}

interface RawPiece {
  raw: string;
  isQuoted: boolean;
  speakerOverride: DuetSpeaker | null;
}

const SCRIPT_SPEAKER_RE =
  /^(ব্যাঙ্গমা|ব্যাঙ্গমি|দাদু|নানা|মা|আম্মু|জননী|খোকন|খোকা|অমল|দইওয়ালা|হারুন মামা|হারুন চাচা|রেবা|ঘাসফড়িং|পিঁপড়া|শিয়াল|শিয়ালনী|শেয়াল|মোষ|খরগোশ|শজারু|ময়ূর|হরিণ|বাঘ|সিংহ|ইঁদুর|রাখাল|কিশোর|শিক্ষক|মাস্টার মশাই|বাদশাহ আলমগীর|Abid|Neelima|Wind|Sun|Man)\s*:\s*/i;

const TRUE_DIALOGUE_TITLES = [
  "খোকন",
  "রাখাল ছেলে",
  "বাঘ ও রাখাল",
  "সিংহ",
  "ইঁদুর",
  "কুপোকাত",
  "অমল ও দইওয়ালা",
  "ময়লার বাকসো",
  "ঘাসফড়িং",
  "বাঘখেকো",
  "আমি হব",
  "ডালিমকুমার",
  "Caring for Others",
  "The Wind and the Sun",
  "The Giving Tree",
  "The boys and the frogs",
  "The Ant and the Grasshopper",
];

const SAD_OR_TENDER_RE =
  /(কাজলা|মলিন|নয়নজলে|অন্ধকার|জোনাকি|নিভু|ঘুম|ঘুমায়|স্নেহ|আদর|দুঃখ|কাঁদছি|মরি হায়|আঁচল|কোলে|দিদি|চুমু)/;
const EXCLAIM_ENERGY_RE =
  /(হালুম|হুররে|কেয়া মজা|সাবাস|বাহ|দারুণ|ওমা|জয়|ওঠো রে|ছোটো রে|Brrr|Hurray|impossible|won!)/i;
const PLAYFUL_RHYTHM_RE =
  /(বাকবাকুম|তাই তাই|হাট্টিমা|টুপটাপ|ঝমঝম|টুনটুন|আগডুম|দোল দোল|খুকুমণি|Twinkle|Jump|Swing)/i;

const BANGLA_SPEECH_VERB_RE =
  /(?:বলল|বললেন|বললাম|বলব|বলত|বলতেন|বলবেন|ডাকল|ডাকলেন|জানাল|জানালেন|জানায়|জিজ্ঞেস\s+করল|জিজ্ঞেস\s+করলেন|জিজ্ঞাসা\s+করল|জিজ্ঞাসা\s+করলেন|জানতে\s+চাইল|জানতে\s+চাইলেন|চাইল|চাইলেন|কহেন|কন|কহিলেন|গেয়ে\s+উঠল|চিৎকার\s+করে\s+উঠল|চিৎকার\s+করে\s+উঠলেন|চেঁচিয়ে\s+উঠল|চেঁচিয়ে\s+উঠলেন|চেঁচিয়ে\s+উঠেছে|গলা\s+শোনা\s+যাচ্ছে|ভাবল|ভাবলেন|বলে\s+(?:চেঁচিয়ে|ডেকে|ফিসফিসিয়ে|কেঁদে|হাসতে|চিৎকার))/;

const ENGLISH_SPEECH_VERB_RE =
  /\b(?:said|says|say|replied|replies|reply|cried|cries|cry|asked|asks|ask|shouted|shouts|shout|answered|answers|answer)\b/i;

const COLON_SPEECH_LINE_RE =
  /^(.+?(?:বলল|বললেন|ভাবল|ভাবলেন|ডাকল|ডাকলেন))\s*:\s*(.+)$/;

const BANGLA_CHARACTER_SPEAKERS: CharacterSpeakerSpec[] = [
  {
    keys: ["মা-বাবা"],
    persona: "didimoni",
    avatar: "👨‍👩‍👧",
    colorClass: "text-rose-600 bg-rose-50 border-rose-200",
  },
  {
    keys: ["মা", "আম্মু", "আম্মা", "জননী", "মা-চিল"],
    persona: "didimoni",
    avatar: "👩‍🍼",
    colorClass: "text-rose-600 bg-rose-50 border-rose-200",
  },
  {
    keys: ["দাদি", "নানি", "ঠাকুরমা", "বুড়ি মা", "বুড়ি"],
    persona: "didimoni",
    avatar: "👵",
    colorClass: "text-rose-600 bg-rose-50 border-rose-200",
  },
  {
    keys: ["ফুপি", "খালা", "মামি", "রানু চাচি", "চাচি", "আপা"],
    persona: "didimoni",
    avatar: "👩",
    colorClass: "text-rose-600 bg-rose-50 border-rose-200",
  },
  {
    keys: ["পাখি", "পায়রা"],
    persona: "didimoni",
    avatar: "🐦",
    colorClass: "text-teal-600 bg-teal-50 border-teal-200",
  },
  {
    keys: ["শিয়ালনী", "ব্যাঙ্গমি", "ময়ূর"],
    persona: "didimoni",
    avatar: "🦊",
    colorClass: "text-rose-600 bg-rose-50 border-rose-200",
  },
  {
    keys: [
      "টুটুল",
      "নিতু",
      "দীপ",
      "তুলি",
      "টুকি",
      "টুকটুক",
      "মেয়েটি",
      "মেয়ে",
      "খুকি",
      "খোকন",
      "খোকা",
      "খুকু",
      "অমল",
      "রেবা",
      "কঙ্কাবতী",
      "দুখু",
      "সুখু",
      "নাতনি",
      "তিথি",
      "মিলি",
      "তপু",
      "চিলের বাচ্চারা",
      "বাচ্চারা",
      "বাচ্চা",
      "শিশু",
    ],
    persona: "khukumoni",
    avatar: "🧒",
    colorClass: "text-amber-700 bg-amber-50 border-amber-200",
  },
  {
    keys: ["খরগোশ", "পিঁপড়া", "ইঁদুর", "বিড়াল", "তোতা", "দোয়েল"],
    persona: "khukumoni",
    avatar: "🐇",
    colorClass: "text-amber-700 bg-amber-50 border-amber-200",
  },
  {
    keys: ["বেলুন"],
    persona: "kishor",
    avatar: "🎈",
    colorClass: "text-sky-600 bg-sky-50 border-sky-200",
  },
  {
    keys: ["ঘুড়ি"],
    persona: "kishor",
    avatar: "🪁",
    colorClass: "text-sky-600 bg-sky-50 border-sky-200",
  },
  {
    keys: [
      "ছেলেটি",
      "ছেলে",
      "বালক",
      "ভাইয়া",
      "ভাই",
      "রতন",
      "রাজু",
      "রাশেদ",
      "একলব্য",
      "যুবক",
      "ডালিমকুমার",
      "রাখাল",
      "কিশোর",
      "লোকটি",
      "কে যেন",
      "সবাই",
    ],
    persona: "kishor",
    avatar: "👦",
    colorClass: "text-blue-600 bg-blue-50 border-blue-200",
  },
  {
    keys: ["ঘাসফড়িং", "হরিণ", "ব্যাঙ্গমা", "বানর"],
    persona: "kishor",
    avatar: "🦗",
    colorClass: "text-blue-600 bg-blue-50 border-blue-200",
  },
  {
    keys: [
      "দাদু",
      "নানা",
      "হাজি মুহসিন",
      "মুহসিন",
      "বাদশাহ আলমগীর",
      "বাদশাহ",
      "গুরু দ্রোণ",
      "দ্রোণ",
      "সেরিবান",
    ],
    persona: "dadu",
    avatar: "👴",
    colorClass: "text-emerald-700 bg-emerald-50 border-emerald-200",
  },
  {
    keys: ["দইওয়ালা", "মোষ", "বাঘ", "সিংহ", "বাতাস"],
    persona: "dadu",
    avatar: "🐯",
    colorClass: "text-emerald-700 bg-emerald-50 border-emerald-200",
  },
  {
    keys: [
      "বাবা",
      "আব্বা",
      "কাকা",
      "মামা",
      "চাচা",
      "হারুন মামা",
      "হারুন চাচা",
      "হারুন",
      "শিক্ষক",
      "মাস্টার মশাই",
      "নোমান স্যার",
      "হেড স্যার",
      "স্যার",
      "সেরিবা",
      "গণেশ কাকা",
      "নাদের চাচা",
      "হামিদ চাচা",
      "মধু কাকা",
      "ক্রেতা",
      "শজারু",
      "শেয়াল",
      "শিয়াল",
    ],
    persona: "shikkhok",
    avatar: "👨‍🏫",
    colorClass: "text-indigo-600 bg-indigo-50 border-indigo-200",
  },
  {
    keys: ["শিক্ষকে"],
    persona: "shikkhok",
    displayName: "শিক্ষক",
    avatar: "👨‍🏫",
    colorClass: "text-indigo-600 bg-indigo-50 border-indigo-200",
  },
];

const ENGLISH_CHARACTER_SPEAKERS: CharacterSpeakerSpec[] = [
  {
    keys: ["mother", "mom", "mommy", "old woman", "woman"],
    persona: "neerja",
    displayName: "Mother",
    avatar: "👩",
    colorClass: "text-rose-600 bg-rose-50 border-rose-200",
  },
  {
    keys: ["tree"],
    persona: "neerja",
    displayName: "The Tree",
    avatar: "🌳",
    colorClass: "text-emerald-700 bg-emerald-50 border-emerald-200",
  },
  {
    keys: ["ant"],
    persona: "neerja",
    displayName: "The Ant",
    avatar: "🐜",
    colorClass: "text-amber-700 bg-amber-50 border-amber-200",
  },
  {
    keys: ["frog"],
    persona: "prabhat",
    displayName: "The Frog",
    avatar: "🐸",
    colorClass: "text-emerald-700 bg-emerald-50 border-emerald-200",
  },
  {
    keys: ["boy", "boys", "man", "grasshopper"],
    persona: "guy",
    avatar: "👦",
    colorClass: "text-blue-600 bg-blue-50 border-blue-200",
  },
  {
    keys: ["girl"],
    persona: "ana",
    displayName: "Little Girl",
    avatar: "👧",
    colorClass: "text-rose-600 bg-rose-50 border-rose-200",
  },
];

const BANGLA_SPEAKER_BY_KEY = new Map<string, CharacterSpeakerSpec>();
for (const spec of BANGLA_CHARACTER_SPEAKERS) {
  for (const key of spec.keys) {
    BANGLA_SPEAKER_BY_KEY.set(key, spec);
  }
}

export function normalizeTokenForMatch(raw: string): string {
  return raw
    .replace(/[.,/#!$%^&*;:{}=\-_`~()"'“”‘’।॥?!—–…]/g, "")
    .trim()
    .toLowerCase();
}

export function extractLineTokens(line: string): string[] {
  return line.split(/\s+/).filter(Boolean);
}

/**
 * Computes karaoke dwell weight for a display token, adding pause allowances
 * for terminal stops (`।`, `॥`, `?`, `!`, `.`) and mid-phrase pauses (`,`, `;`, `—`).
 */
export function computeTokenWeight(displayWord: string): number {
  const trimmed = displayWord.trim();
  const charWeight = normalizeTokenForMatch(trimmed).length;
  const tail = trimmed.replace(/['’”")\]}]+$/g, "");
  let pauseWeight = 0;

  if (/[।॥?!.]$/.test(tail)) {
    pauseWeight = 6;
  } else if (/[,;—–:…]$/.test(tail)) {
    pauseWeight = 3;
  }

  return Math.max(2, charWeight + pauseWeight);
}

function buildRhymeAssetKey(
  itemId: string,
  voice: string,
  lineIndices: number[],
  subIndex?: number
): string {
  const safeId = itemId.replace(/[^a-z0-9_-]/gi, "-");
  const safeVoice = voice.replace(/[^a-z0-9_-]/gi, "-");
  const suffix = subIndex !== undefined ? `-p${subIndex}` : "";
  return `rhymes/${safeId}-${safeVoice}-l${lineIndices.join("_")}${suffix}`;
}

function isWordLetterChar(ch: string): boolean {
  return Boolean(ch) && /[A-Za-z0-9\u0980-\u09FF]/.test(ch);
}

/**
 * Strips surrounding quotation marks while preserving internal contractions/apostrophes
 * such as "don't", "It's", or "না'ক".
 */
function stripOuterQuotes(raw: string): string {
  let out = "";
  for (let i = 0; i < raw.length; i++) {
    const ch = raw[i];
    if (ch === "“" || ch === "”" || ch === '"') {
      continue;
    }
    if (ch === "'" || ch === "‘" || ch === "’") {
      const prev = i > 0 ? raw[i - 1] : "";
      const next = i + 1 < raw.length ? raw[i + 1] : "";
      if (isWordLetterChar(prev) && isWordLetterChar(next)) {
        out += ch;
      }
      continue;
    }
    out += ch;
  }
  return out;
}

function isSingleQuoteOpen(text: string, idx: number): boolean {
  const ch = text[idx];
  if (ch !== "'" && ch !== "‘") return false;
  const prev = idx > 0 ? text[idx - 1] : "";
  const next = idx + 1 < text.length ? text[idx + 1] : "";
  return (!prev || /[\s—–,:(\[]/.test(prev)) && Boolean(next && !/\s/.test(next));
}

function isSingleQuoteClose(text: string, idx: number): boolean {
  const ch = text[idx];
  if (ch !== "'" && ch !== "’") return false;
  const prev = idx > 0 ? text[idx - 1] : "";
  const next = idx + 1 < text.length ? text[idx + 1] : "";
  return (
    Boolean(prev && !/\s/.test(prev)) &&
    !(isWordLetterChar(prev) && isWordLetterChar(next)) &&
    !isWordLetterChar(next)
  );
}

function findMatchingQuoteClose(text: string, openIdx: number): number {
  const openChar = text[openIdx];
  const isDouble = openChar === '"' || openChar === "“";
  for (let j = openIdx + 1; j < text.length; j++) {
    const c = text[j];
    if (isDouble) {
      if (c === '"' || c === "”") return j;
    } else if (isSingleQuoteClose(text, j)) {
      return j;
    }
  }
  return -1;
}

/**
 * Scans balanced single/double quote spans in a single line without breaking on
 * internal apostrophes like "don't" or "tiger's".
 */
function findQuoteSpans(text: string): QuoteSpan[] {
  const spans: QuoteSpan[] = [];
  let i = 0;

  while (i < text.length) {
    const ch = text[i];
    const isDoubleOpen = ch === '"' || ch === "“";
    const isSingleOpen = isSingleQuoteOpen(text, i);

    if (!isDoubleOpen && !isSingleOpen) {
      i++;
      continue;
    }

    const closeIdx = findMatchingQuoteClose(text, i);
    if (closeIdx === -1) {
      i++;
      continue;
    }

    const innerLen = text.slice(i + 1, closeIdx).trim().length;
    if (innerLen < 4) {
      i = closeIdx + 1;
      continue;
    }

    let endIdx = closeIdx + 1;
    let hasExternalStop = false;
    while (endIdx < text.length && /[?!।.]/.test(text[endIdx])) {
      hasExternalStop = true;
      endIdx++;
    }

    spans.push({
      start: i,
      end: endIdx,
      hasExternalStop,
    });
    i = endIdx;
  }

  return spans;
}

function findUnclosedQuoteStart(text: string): number {
  const spans = findQuoteSpans(text);
  const tailStart = spans.length > 0 ? spans[spans.length - 1].end : 0;
  for (let i = tailStart; i < text.length; i++) {
    const ch = text[i];
    if (ch === '"' || ch === "“" || isSingleQuoteOpen(text, i)) {
      const closeIdx = findMatchingQuoteClose(text, i);
      if (closeIdx !== -1) {
        i = closeIdx;
        continue;
      }
      return i;
    }
  }
  return -1;
}

function hasUnclosedQuoteTail(text: string): boolean {
  return findUnclosedQuoteStart(text) !== -1;
}

/**
 * Checks whether a line closes an already-open multi-line quote (even mid-line before
 * trailing narration), and whether another unclosed quote re-opens later on the same line.
 */
function advanceOpenQuoteThroughLine(line: string): {
  closesOpenQuote: boolean;
  reopensTailQuote: boolean;
} {
  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (ch === '"' || ch === "“" || isSingleQuoteOpen(line, i)) {
      const closeIdx = findMatchingQuoteClose(line, i);
      if (closeIdx !== -1 && line.slice(i + 1, closeIdx).trim().length < 4) {
        i = closeIdx;
        continue;
      }
    }

    const isDoubleClose = ch === '"' || ch === "”";
    const isSingleClose = isSingleQuoteClose(line, i);

    if (isDoubleClose || isSingleClose) {
      const afterClose = line.slice(i + 1);
      return {
        closesOpenQuote: true,
        reopensTailQuote: hasUnclosedQuoteTail(afterClose),
      };
    }
  }

  return { closesOpenQuote: false, reopensTailQuote: false };
}

function cleanClauseTokens(clause: string): string[] {
  return clause
    .split(/\s+/)
    .map((t) =>
      t
        .replace(/[.,/#!$%^&*;:{}=_`~()"'“”‘’।॥?!—–…]/g, "")
        .trim()
    )
    .filter(Boolean);
}

function specToDuetSpeaker(spec: CharacterSpeakerSpec, matchedKey: string): DuetSpeaker {
  return {
    persona: spec.persona,
    name: spec.displayName || matchedKey,
    avatar: spec.avatar,
    colorClass: spec.colorClass,
  };
}

function matchBanglaCharacterInClause(
  clause: string,
  options: { allowGenitive: boolean; excludedKeys?: Set<string> }
): DuetSpeaker | null {
  const tokens = cleanClauseTokens(clause);
  let lastFound: DuetSpeaker | null = null;

  for (let i = 0; i < tokens.length; i++) {
    const pair = i + 1 < tokens.length ? `${tokens[i]} ${tokens[i + 1]}` : "";
    const single = tokens[i];

    // Prefer exact two-word phrase match before single-token match
    if (pair) {
      const exactPairSpec = BANGLA_SPEAKER_BY_KEY.get(pair);
      if (exactPairSpec && !options.excludedKeys?.has(pair)) {
        lastFound = specToDuetSpeaker(exactPairSpec, pair);
        i++;
        continue;
      }
      if (options.allowGenitive) {
        for (const [key, spec] of BANGLA_SPEAKER_BY_KEY.entries()) {
          if (!key.includes(" ") || options.excludedKeys?.has(key)) continue;
          if (pair === `${key}র` || pair === `${key}ের`) {
            lastFound = specToDuetSpeaker(spec, key);
          }
        }
      }
    }

    const exactSpec = BANGLA_SPEAKER_BY_KEY.get(single);
    if (exactSpec && !options.excludedKeys?.has(single)) {
      lastFound = specToDuetSpeaker(exactSpec, single);
      continue;
    }

    if (options.allowGenitive) {
      for (const [key, spec] of BANGLA_SPEAKER_BY_KEY.entries()) {
        if (key.includes(" ") || options.excludedKeys?.has(key)) continue;
        if (single === `${key}র` || single === `${key}ের`) {
          lastFound = specToDuetSpeaker(spec, key);
          break;
        }
      }
    }
  }

  return lastFound;
}

function collectBanglaObjectKeys(clause: string): Set<string> {
  const excluded = new Set<string>();
  const tokens = cleanClauseTokens(clause);
  for (const tok of tokens) {
    if (!tok.endsWith("কে") && !tok.endsWith("দের") && !tok.endsWith("দেরকে")) continue;
    for (const key of BANGLA_SPEAKER_BY_KEY.keys()) {
      if (tok === `${key}কে` || tok === `${key}দের` || tok === `${key}দেরকে`) {
        excluded.add(key);
      }
    }
  }
  return excluded;
}

function matchEnglishCharacterInClause(
  clause: string,
  effectiveVoice: string
): DuetSpeaker | null {
  const lower = clause.toLowerCase();
  let lastIdx = -1;
  let bestMatch: { spec: CharacterSpeakerSpec; key: string } | null = null;

  for (const spec of ENGLISH_CHARACTER_SPEAKERS) {
    for (const key of spec.keys) {
      const re = new RegExp(`\\b${key.replace(/\s+/g, "\\s+")}\\b`, "gi");
      let m: RegExpExecArray | null;
      while ((m = re.exec(lower)) !== null) {
        if (m.index >= lastIdx) {
          lastIdx = m.index;
          bestMatch = { spec, key };
        }
      }
    }
  }

  if (!bestMatch) return null;
  let persona = bestMatch.spec.persona;
  if (persona === effectiveVoice && (persona === "neerja" || persona === "ana")) {
    persona = effectiveVoice === "neerja" ? "ana" : "neerja";
  }
  const displayName =
    bestMatch.spec.displayName ||
    bestMatch.key.replace(/\b\w/g, (c) => c.toUpperCase());
  return {
    persona,
    name: displayName,
    avatar: bestMatch.spec.avatar,
    colorClass: bestMatch.spec.colorClass,
  };
}

/**
 * Infers the speaking character for a quoted clause using trailing attribution first
 * (when applicable), then preceding subject+speech-verb clauses while ignoring "-কে" objects.
 */
function inferQuotedSpeaker(
  rawBefore: string,
  rawAfter: string,
  hasExternalStop: boolean,
  language: string,
  contextSpeaker: DuetSpeaker | null,
  effectiveVoice: string,
  pendingLineSpeaker: DuetSpeaker | null = null
): DuetSpeaker | null {
  const isEnglish = language === "en-US";
  const speechVerbRe = isEnglish ? ENGLISH_SPEECH_VERB_RE : BANGLA_SPEECH_VERB_RE;

  // 1. Check trailing attribution immediately after the quote (e.g. "'...' said the tree." or "'...' — মা বলবেন রেগে!")
  if (!hasExternalStop && rawAfter.trim()) {
    const afterClauseMatch = rawAfter.match(/^([^।?!.\n"'“”‘’]+)/);
    const afterClause = afterClauseMatch ? afterClauseMatch[1].trim() : "";
    const nextCharAfterClause = afterClauseMatch
      ? rawAfter.slice(afterClauseMatch[0].length).trimStart()[0] || ""
      : "";
    const hasFollowingQuoteOnSameComma =
      Boolean(nextCharAfterClause && /['‘“"]/.test(nextCharAfterClause)) &&
      afterClause.endsWith(",");

    const isEnglishInverted =
      isEnglish && /^\s*(?:said|says|replied|asked|cried)\s+/i.test(afterClause);

    if (
      afterClause &&
      speechVerbRe.test(afterClause) &&
      (!hasFollowingQuoteOnSameComma || isEnglishInverted)
    ) {
      if (isEnglish) {
        const engSpeaker = matchEnglishCharacterInClause(afterClause, effectiveVoice);
        if (engSpeaker) return engSpeaker;
      } else {
        const excluded = collectBanglaObjectKeys(afterClause);
        const bnSpeaker = matchBanglaCharacterInClause(afterClause, {
          allowGenitive: false,
          excludedKeys: excluded,
        });
        if (bnSpeaker) return bnSpeaker;
      }
    }
  }

  // 2. Check preceding narration clauses ONLY when the clause introduces speech (never on non-speech labels/names)
  const beforeSentences = rawBefore
    .split(/[।?!]+|(?<!\b(?:Ms|Mr|Dr))\.\s+/)
    .map((s) => s.trim())
    .filter(Boolean);

  const afterSameSentence = (rawAfter.split(/[।?!.]/)[0] || "").trim();
  const hasBanglaQuotePostVerb =
    !isEnglish &&
    !hasExternalStop &&
    /(?:^|\s)বলে(?=\s|$)/.test(afterSameSentence) &&
    BANGLA_SPEECH_VERB_RE.test(afterSameSentence);
  const immediateClause = beforeSentences[beforeSentences.length - 1] || "";
  const immediateHasSpeechCue =
    speechVerbRe.test(immediateClause) ||
    (!isEnglish &&
      /\s*[—–]\s*$/.test(rawBefore) &&
      Boolean(matchBanglaCharacterInClause(immediateClause, { allowGenitive: true }))) ||
    hasBanglaQuotePostVerb;

  if (beforeSentences.length > 0 && immediateHasSpeechCue) {
    if (isEnglish) {
      for (let k = beforeSentences.length - 1; k >= 0; k--) {
        const engSpeaker = matchEnglishCharacterInClause(beforeSentences[k], effectiveVoice);
        if (engSpeaker) return engSpeaker;
      }
    } else {
      const immediateExcluded = collectBanglaObjectKeys(immediateClause);
      // 2a. Nominative character in the immediate speech clause (last match closest to verb wins)
      const directMatch = matchBanglaCharacterInClause(immediateClause, {
        allowGenitive: false,
        excludedKeys: immediateExcluded,
      });
      if (directMatch) return directMatch;

      // 2b. Check preceding sentences in the same line (excluding "-কে" objects per inspected sentence)
      for (let k = beforeSentences.length - 2; k >= 0; k--) {
        const sentExcluded = new Set([
          ...immediateExcluded,
          ...collectBanglaObjectKeys(beforeSentences[k]),
        ]);
        const prevNom = matchBanglaCharacterInClause(beforeSentences[k], {
          allowGenitive: false,
          excludedKeys: sentExcluded,
        });
        if (prevNom) return prevNom;
      }
      for (let k = beforeSentences.length - 1; k >= 0; k--) {
        const sentExcluded = new Set([
          ...immediateExcluded,
          ...collectBanglaObjectKeys(beforeSentences[k]),
        ]);
        const prevGen = matchBanglaCharacterInClause(beforeSentences[k], {
          allowGenitive: true,
          excludedKeys: sentExcluded,
        });
        if (prevGen) return prevGen;
      }
    }
  }

  // 3. Fallback to prior line context speaker when immediate clause uses pronoun ("তিনি", "সে") with speech verb,
  // or when the previous line ended mid-attribution (e.g. "কহেন উচ্চরবে—") right before a quote-only line
  if (contextSpeaker && speechVerbRe.test(immediateClause)) {
    const excluded = isEnglish ? new Set<string>() : collectBanglaObjectKeys(rawBefore);
    if (!excluded.has(contextSpeaker.name)) {
      return contextSpeaker;
    }
  }
  if (pendingLineSpeaker && !rawBefore.trim()) {
    return pendingLineSpeaker;
  }

  return null;
}

/**
 * Strips explicit script character prefixes (e.g. "অমল :", "Wind :")
 * so TTS audio does not announce character names when visual/duet indicators handle them.
 */
export function splitScriptPrefix(line: string): {
  prefixLabel: string | null;
  bodyText: string;
  bodyStartTokenIndex: number;
} {
  const trimmed = line.trim();
  const match = trimmed.match(SCRIPT_SPEAKER_RE);
  if (!match) {
    return { prefixLabel: null, bodyText: trimmed, bodyStartTokenIndex: 0 };
  }

  const fullMatch = match[0];
  const prefixLabel = match[1].trim();
  const prefixTokensCount = trimmed.slice(0, fullMatch.length).split(/\s+/).filter(Boolean).length;
  const bodyText = trimmed.slice(fullMatch.length).trim();

  if (!bodyText) {
    return { prefixLabel: null, bodyText: trimmed, bodyStartTokenIndex: 0 };
  }

  return {
    prefixLabel,
    bodyText,
    bodyStartTokenIndex: prefixTokensCount,
  };
}

export function hasDialogueLines(item: AudioRhymeStory): boolean {
  if (TRUE_DIALOGUE_TITLES.some((t) => item.title.includes(t))) {
    return true;
  }
  if (item.lines.some((line) => SCRIPT_SPEAKER_RE.test(line.trim()))) {
    return true;
  }
  if (item.category === "English Rhymes") {
    return false;
  }
  const verbRe = item.language === "en-US" ? ENGLISH_SPEECH_VERB_RE : BANGLA_SPEECH_VERB_RE;
  const attributedLines = item.lines.filter(
    (line) =>
      (findQuoteSpans(line).length > 0 || hasUnclosedQuoteTail(line)) &&
      verbRe.test(line)
  ).length;
  return item.category === "শিক্ষণীয় গল্প" ? attributedLines >= 1 : attributedLines >= 2;
}

export function detectDuetSpeaker(
  line: string,
  lineIndex: number,
  basePersona: string,
  title: string,
  language: "bn-BD" | "en-US" = "bn-BD"
): DuetSpeaker {
  const cleanLine = line.trim();

  // 0. English rhymes, dialogues & fables MUST stay strictly on English neural voices
  if (language === "en-US") {
    const englishBase =
      basePersona === "buddy" || basePersona === "ana" || basePersona === "guy"
        ? basePersona
        : "buddy";

    if (/^Abid\s*:/i.test(cleanLine)) {
      return { persona: "guy", name: "Abid", avatar: "🧑", colorClass: "text-blue-600 bg-blue-50 border-blue-200" };
    }
    if (/^Neelima\s*:/i.test(cleanLine)) {
      return { persona: "neerja", name: "Neelima", avatar: "👧", colorClass: "text-rose-600 bg-rose-50 border-rose-200" };
    }
    if (/^Wind\s*:/i.test(cleanLine)) {
      return { persona: "prabhat", name: "The Wind", avatar: "🌬️", colorClass: "text-sky-700 bg-sky-50 border-sky-200" };
    }
    if (/^Sun\s*:/i.test(cleanLine)) {
      return { persona: "ana", name: "The Sun", avatar: "☀️", colorClass: "text-amber-600 bg-amber-50 border-amber-200" };
    }
    if (/^Man\s*:/i.test(cleanLine)) {
      return { persona: "guy", name: "Traveller", avatar: "🧥", colorClass: "text-emerald-700 bg-emerald-50 border-emerald-200" };
    }
    if (
      lineIndex % 2 === 1 &&
      TRUE_DIALOGUE_TITLES.some((t) => title.includes(t)) &&
      !title.includes("The Giving Tree") &&
      !title.includes("The boys and the frogs") &&
      !title.includes("The Ant and the Grasshopper") &&
      findQuoteSpans(cleanLine).length === 0
    ) {
      return {
        persona: englishBase === "guy" ? "ana" : "guy",
        name: "Co-Narrator",
        avatar: "👧",
        colorClass: "text-indigo-600 bg-indigo-50 border-indigo-200",
      };
    }
    return {
      persona: englishBase,
      name: "Storyteller",
      avatar: "🎙️",
      colorClass: "text-slate-700 bg-slate-50 border-slate-200",
    };
  }

  // 1. Explicit Bengali character dialogue script prefixes
  if (/^(মা|আম্মু|জননী|ময়ূর|শিয়ালনী|ব্যাঙ্গমি|মা-চিল)\s*:/i.test(cleanLine)) {
    const label = cleanLine.match(/^([^:]+)/)?.[1]?.trim() || "স্নেহময়ী মা";
    return {
      persona: "didimoni",
      name: label,
      avatar: label === "ময়ূর" ? "🦚" : label === "শিয়ালনী" ? "🦊" : "👩‍🍼",
      colorClass: "text-rose-600 bg-rose-50 border-rose-200",
    };
  }
  if (/^(খোকন|খোকা|বাচ্চা|শিশু|মেয়ে|খুকু|অমল|রেবা|খরগোশ|পিঁপড়া|ইঁদুর|বিড়াল|তোতা|দোয়েল)\s*:/i.test(cleanLine)) {
    const label = cleanLine.match(/^([^:]+)/)?.[1]?.trim() || "ছোট্ট খোকন";
    return {
      persona: "khukumoni",
      name: label,
      avatar: label === "খরগোশ" ? "🐇" : label === "অমল" ? "🧒" : label === "রেবা" ? "👧" : "👶",
      colorClass: "text-amber-700 bg-amber-50 border-amber-200",
    };
  }
  if (/^(রাখাল|কিশোর|ছেলে|বালক|ঘাসফড়িং|ব্যাঙ্গমা|হরিণ)\s*:/i.test(cleanLine)) {
    const label = cleanLine.match(/^([^:]+)/)?.[1]?.trim() || "চঞ্চল রাখাল";
    return {
      persona: "kishor",
      name: label,
      avatar: label === "ঘাসফড়িং" ? "🦗" : label === "হরিণ" ? "🦌" : "👦",
      colorClass: "text-blue-600 bg-blue-50 border-blue-200",
    };
  }
  if (/^(দাদু|নানা|দইওয়ালা|মোষ|বাঘ|সিংহ|বাদশাহ আলমগীর)\s*:/i.test(cleanLine)) {
    const label = cleanLine.match(/^([^:]+)/)?.[1]?.trim() || "গল্পের দাদু";
    return {
      persona: "dadu",
      name: label === "মোষ" ? "সভাপতি মোষ" : label,
      avatar: label === "দইওয়ালা" ? "🏺" : label === "মোষ" ? "🐃" : label === "বাঘ" ? "🐯" : "👴",
      colorClass: "text-emerald-700 bg-emerald-50 border-emerald-200",
    };
  }
  if (/^(শিক্ষক|মাস্টার মশাই|হারুন মামা|হারুন চাচা|শজারু|শেয়াল|শিয়াল)\s*:/i.test(cleanLine)) {
    const label = cleanLine.match(/^([^:]+)/)?.[1]?.trim() || "শিক্ষক মশাই";
    return {
      persona: "shikkhok",
      name: label,
      avatar: label.includes("শেয়াল") || label.includes("শিয়াল") ? "🦊" : label === "শজারু" ? "🦔" : label.includes("হারুন") ? "🛒" : "👨‍🏫",
      colorClass: "text-indigo-600 bg-indigo-50 border-indigo-200",
    };
  }

  // 2. Specific Antiphonal Poems & Fables by title/content
  if (title.includes("রাখাল ছেলে")) {
    if (
      cleanLine.includes("রাখাল ছেলে!") ||
      cleanLine.includes("কোথায় চলে যাও") ||
      cleanLine.includes("মেঘের নাও")
    ) {
      return { persona: "didimoni", name: "কবির আহ্বান", avatar: "🌿", colorClass: "text-rose-600 bg-rose-50 border-rose-200" };
    }
    return { persona: "kishor", name: "রাখাল ছেলে", avatar: "👦", colorClass: "text-blue-600 bg-blue-50 border-blue-200" };
  }

  if (title.includes("আমি হব")) {
    if (cleanLine.includes("মা বলবেন রেগে")) {
      return { persona: "didimoni", name: "স্নেহময়ী মা", avatar: "👩‍🍼", colorClass: "text-rose-600 bg-rose-50 border-rose-200" };
    }
    return { persona: "kishor", name: "খোকা", avatar: "🐤", colorClass: "text-amber-700 bg-amber-50 border-amber-200" };
  }

  if (title.includes("খোকন")) {
    if (lineIndex % 4 === 0 || lineIndex % 4 === 2) {
      return { persona: "didimoni", name: "স্নেহময়ী মা", avatar: "👩‍🍼", colorClass: "text-rose-600 bg-rose-50 border-rose-200" };
    }
    if (lineIndex % 4 === 1) {
      return { persona: "dadu", name: "গল্পের দাদু", avatar: "👴", colorClass: "text-emerald-700 bg-emerald-50 border-emerald-200" };
    }
    return { persona: "khukumoni", name: "ছোট্ট খোকন", avatar: "👶", colorClass: "text-amber-600 bg-amber-50 border-amber-200" };
  }

  if (title.includes("বাঘ ও রাখাল")) {
    if (cleanLine.includes("বাঘ")) {
      return { persona: "kishor", name: "রাখাল বালক", avatar: "👦", colorClass: "text-blue-600 bg-blue-50 border-blue-200" };
    }
    return { persona: "dadu", name: "গল্পের দাদু", avatar: "👴", colorClass: "text-emerald-700 bg-emerald-50 border-emerald-200" };
  }

  if (title.includes("সিংহ") || title.includes("ইঁদুর")) {
    if (lineIndex % 2 === 0) {
      return { persona: "shikkhok", name: "সিংহ মামা", avatar: "🦁", colorClass: "text-orange-700 bg-orange-50 border-orange-200" };
    }
    return { persona: "khukumoni", name: "ছোট্ট ইঁদুর", avatar: "🐭", colorClass: "text-teal-600 bg-teal-50 border-teal-200" };
  }

  // Only alternate unquoted lines on pure dialogue scripts; quoted stories use clause-level speaker inference
  if (
    TRUE_DIALOGUE_TITLES.some((t) => title.includes(t)) &&
    !title.includes("ময়লার বাকসো") &&
    !title.includes("ঘাসফড়িং") &&
    !title.includes("বাঘখেকো") &&
    !title.includes("ডালিমকুমার") &&
    !title.includes("The Giving Tree") &&
    !title.includes("The boys and the frogs") &&
    !title.includes("The Ant and the Grasshopper") &&
    lineIndex % 2 === 1
  ) {
    return {
      persona: basePersona === "khukumoni" ? "didimoni" : "khukumoni",
      name: "সহ-আবৃত্তিকার",
      avatar: "👧",
      colorClass: "text-pink-600 bg-pink-50 border-pink-200",
    };
  }

  return {
    persona: basePersona,
    name: "মূল আবৃত্তিকার",
    avatar: "🎙️",
    colorClass: "text-slate-700 bg-slate-50 border-slate-200",
  };
}

function getSpeedRateDelta(playbackSpeed: number): number {
  if (playbackSpeed <= 0.8) return -16;
  if (playbackSpeed >= 1.2) return 16;
  return 0;
}

function getMoodBaseProfile(mood: BgmMood): {
  pitchDeltaHz: number;
  rateDeltaPct: number;
  volumePct: number;
  pauseScale: number;
} {
  if (mood === "beat") {
    return { pitchDeltaHz: 3, rateDeltaPct: 9, volumePct: 4, pauseScale: 0.72 };
  }
  if (mood === "drama") {
    return { pitchDeltaHz: -2, rateDeltaPct: -10, volumePct: 0, pauseScale: 1.32 };
  }
  return { pitchDeltaHz: 1, rateDeltaPct: -4, volumePct: 0, pauseScale: 1.0 };
}

function computePauseAfterMs(text: string, pauseScale: number, isQuoted: boolean, hasQuoteFollowing: boolean): number {
  const trimmed = text.trim();
  let baseMs = 150;

  if (trimmed.endsWith("॥")) {
    baseMs = 950;
  } else if (/[?!]$/.test(trimmed)) {
    baseMs = 640;
  } else if (trimmed.endsWith("।") || trimmed.endsWith(".")) {
    baseMs = 560;
  } else if (/[—–]$/.test(trimmed) || trimmed.endsWith("...")) {
    baseMs = 360;
  } else if (/[,;]$/.test(trimmed)) {
    baseMs = 260;
  }

  if (hasQuoteFollowing && !isQuoted) {
    baseMs = Math.max(baseMs, 190);
  }
  if (isQuoted && !/[।?!]$/.test(trimmed)) {
    baseMs = Math.max(baseMs, 320);
  }

  return Math.max(80, Math.min(1300, Math.round(baseMs * pauseScale)));
}

function computePhraseProsody(
  text: string,
  mood: BgmMood,
  playbackSpeed: number,
  options: { isQuoted: boolean; hasQuoteFollowing: boolean; isFinalLine: boolean }
): {
  pitchDeltaHz: number;
  rateDeltaPct: number;
  volumePct: number;
  pauseAfterMs: number;
} {
  const base = getMoodBaseProfile(mood);
  let pitch = base.pitchDeltaHz;
  let rate = base.rateDeltaPct + getSpeedRateDelta(playbackSpeed);
  let volume = base.volumePct;

  const trimmed = text.trim();
  const isDrama = mood === "drama";

  if (trimmed.includes("?")) {
    pitch += isDrama ? 5 : 3;
    rate -= 4;
  }
  if (trimmed.includes("!") || EXCLAIM_ENERGY_RE.test(trimmed)) {
    pitch += isDrama ? 5 : 3;
    rate += 3;
    volume += 8;
  }
  if (SAD_OR_TENDER_RE.test(trimmed)) {
    pitch -= 2;
    rate -= 6;
    volume -= 7;
  } else if (PLAYFUL_RHYTHM_RE.test(trimmed)) {
    pitch += 2;
    rate += 2;
  }

  if (options.isQuoted) {
    pitch += 3;
    volume += 4;
    if (!trimmed.includes("!")) rate -= 2;
  }

  if (trimmed.includes("—") || trimmed.includes("...")) {
    rate -= 4;
  }

  if (trimmed.includes("॥") || options.isFinalLine) {
    // Graceful poetic ritardando & warm descending cadence at endings
    rate -= 7;
    pitch -= 2;
  }

  return {
    pitchDeltaHz: Math.max(-14, Math.min(14, pitch)),
    rateDeltaPct: Math.max(-28, Math.min(32, rate)),
    volumePct: Math.max(-20, Math.min(15, volume)),
    pauseAfterMs: computePauseAfterMs(
      trimmed,
      base.pauseScale,
      options.isQuoted,
      options.hasQuoteFollowing
    ),
  };
}

/**
 * Splits a long text span (> maxLen) into sentence-packed chunks without cutting mid-sentence.
 */
function packSentencesToLimit(raw: string, maxLen: number): string[] {
  if (raw.length <= maxLen) return [raw];
  const sentences =
    raw.match(/(?:\b(?:Mrs|Ms|Mr|Dr)\.|[^।?!.])+(?:[।?!.]+['’”"]*)?|[।?!.]+['’”"]*/g) || [raw];
  const chunks: string[] = [];
  let current = "";

  for (const s of sentences) {
    const trimmed = s.trim();
    if (!trimmed) continue;
    if (!current) {
      current = trimmed;
    } else if (current.length + 1 + trimmed.length <= maxLen) {
      current = `${current} ${trimmed}`;
    } else {
      chunks.push(current);
      current = trimmed;
    }
  }
  if (current) chunks.push(current);
  return chunks.length > 0 ? chunks : [raw];
}

function buildDuetRawPieces(
  cleanBodyText: string,
  lang: string,
  contextSpeaker: DuetSpeaker | null,
  effectiveVoice: string,
  title: string,
  duetSpeaker: DuetSpeaker | null,
  pendingLineSpeaker: DuetSpeaker | null
): RawPiece[] {
  const spans = findQuoteSpans(cleanBodyText);
  const verbRe = lang === "en-US" ? ENGLISH_SPEECH_VERB_RE : BANGLA_SPEECH_VERB_RE;

  if (spans.length === 0) {
    // Handle colon-speech narration lines (e.g. "হারুন মামা খুশি হয়ে বললেন : দারুণ কাজ হয়েছে।")
    const colonMatch = lang === "bn-BD" ? cleanBodyText.match(COLON_SPEECH_LINE_RE) : null;
    if (colonMatch) {
      const beforePart = colonMatch[1].trim();
      const afterPart = colonMatch[2].trim();
      const inferred = inferQuotedSpeaker(
        beforePart,
        "",
        false,
        lang,
        contextSpeaker,
        effectiveVoice
      );
      if (inferred && normalizeTokenForMatch(beforePart) && normalizeTokenForMatch(afterPart)) {
        const pieces: RawPiece[] = [
          { raw: beforePart, isQuoted: false, speakerOverride: null },
        ];
        // Split trailing third-person narration sentence (e.g. "সেও প্যাকেটটা মাটিতে ফেলল।") back to narrator
        const afterSentences = afterPart.match(/[^।?!]+[।?!]*|[^।?!]+$/g) || [afterPart];
        let speechBuf = "";
        let narrBuf = "";
        for (const s of afterSentences) {
          const st = s.trim();
          if (!st) continue;
          if (!narrBuf && /(?:^|\s)(?:সে|সেও|তখন|তারপর|ওদিকে|একটু পর)(?=\s|$)/.test(st) && speechBuf) {
            narrBuf = st;
          } else if (narrBuf) {
            narrBuf = `${narrBuf} ${st}`;
          } else {
            speechBuf = speechBuf ? `${speechBuf} ${st}` : st;
          }
        }
        if (speechBuf) {
          pieces.push({ raw: speechBuf, isQuoted: true, speakerOverride: inferred });
        }
        if (narrBuf) {
          pieces.push({ raw: narrBuf, isQuoted: false, speakerOverride: null });
        }
        return pieces;
      }
    }

    // Handle multi-line quote opening mid-line (e.g. "খাস কামরাতে ... বাদশাহ কহেন, 'শুনুন জনাব তবে,")
    const openQuoteIdx = !title.includes("রাখাল ছেলে") ? findUnclosedQuoteStart(cleanBodyText) : -1;
    if (openQuoteIdx > 0) {
      const beforeOpen = cleanBodyText.slice(0, openQuoteIdx).trim();
      const afterOpen = cleanBodyText.slice(openQuoteIdx).trim();
      if (verbRe.test(beforeOpen) && normalizeTokenForMatch(beforeOpen) && normalizeTokenForMatch(afterOpen)) {
        const inferred = inferQuotedSpeaker(
          beforeOpen,
          "",
          false,
          lang,
          contextSpeaker,
          effectiveVoice
        );
        if (
          inferred &&
          (!duetSpeaker ||
            inferred.persona !== duetSpeaker.persona ||
            inferred.name !== duetSpeaker.name)
        ) {
          return [
            { raw: stripOuterQuotes(beforeOpen).trim(), isQuoted: false, speakerOverride: null },
            { raw: stripOuterQuotes(afterOpen).trim(), isQuoted: true, speakerOverride: inferred },
          ];
        }
      }
    }

    return [{ raw: stripOuterQuotes(cleanBodyText).trim() || cleanBodyText, isQuoted: false, speakerOverride: null }];
  }

  // Only split quotes in Duet mode when the quote actually represents attributed dialogue
  const rawPieces: RawPiece[] = [];
  let cursor = 0;
  let lineContext = contextSpeaker;

  for (let sIdx = 0; sIdx < spans.length; sIdx++) {
    const span = spans[sIdx];
    const rawBefore = cleanBodyText.slice(cursor, span.start);
    const rawQuoteFull = cleanBodyText.slice(span.start, span.end);
    const rawAfter = cleanBodyText.slice(span.end);

    const speaker = inferQuotedSpeaker(
      rawBefore,
      rawAfter,
      span.hasExternalStop,
      lang,
      lineContext,
      effectiveVoice,
      sIdx === 0 ? pendingLineSpeaker : null
    );

    const immediateBefore =
      rawBefore
        .split(/[।?!]+|(?<!\b(?:Ms|Mr|Dr))\.\s+/)
        .map((s) => s.trim())
        .filter(Boolean)
        .pop() || "";
    const hasDialogueCue =
      Boolean(speaker) ||
      verbRe.test(immediateBefore) ||
      (!span.hasExternalStop && verbRe.test(rawAfter.split(/[।?!.]/)[0] || ""));

    if (!hasDialogueCue) {
      continue;
    }

    const beforeClean = stripOuterQuotes(rawBefore).trim();
    if (beforeClean && normalizeTokenForMatch(beforeClean)) {
      rawPieces.push({ raw: beforeClean, isQuoted: false, speakerOverride: null });
    }

    const quoteClean = stripOuterQuotes(rawQuoteFull).trim();
    if (quoteClean && normalizeTokenForMatch(quoteClean)) {
      rawPieces.push({ raw: quoteClean, isQuoted: true, speakerOverride: speaker });
      if (speaker) {
        lineContext = speaker;
      }
    }

    cursor = span.end;
  }

  const tail = stripOuterQuotes(cleanBodyText.slice(cursor)).trim();
  if (tail && normalizeTokenForMatch(tail)) {
    rawPieces.push({ raw: tail, isQuoted: false, speakerOverride: null });
  }

  if (rawPieces.length === 0) {
    return [{ raw: stripOuterQuotes(cleanBodyText).trim() || cleanBodyText, isQuoted: false, speakerOverride: null }];
  }

  return rawPieces;
}

/**
 * Splits a single line into expressive narrator + quoted/sentence sub-segments
 * while tracking exact display token indices for millisecond karaoke alignment.
 */
function splitLineIntoSubSegments(
  itemId: string,
  line: string,
  lineIndex: number,
  voice: string,
  lang: string,
  mood: BgmMood,
  playbackSpeed: number,
  isFinalLine: boolean,
  duetSpeaker: DuetSpeaker | null,
  isDuetMode: boolean,
  contextSpeaker: DuetSpeaker | null = null,
  effectiveVoice: string = voice,
  title: string = "",
  pendingLineSpeaker: DuetSpeaker | null = null
): ExpressiveSegment[] {
  const allTokens = extractLineTokens(line);
  const { prefixLabel, bodyText, bodyStartTokenIndex } = splitScriptPrefix(line);
  const activeTokens = allTokens.slice(bodyStartTokenIndex);
  const cleanBodyText = bodyText || line.trim();

  let rawPieces: RawPiece[];

  if (!isDuetMode) {
    // Solo mode: merge script prefix ("দাদু : ...") cleanly into "দাদু, ..." and avoid mid-quote splits
    const mergedRaw = prefixLabel ? `${prefixLabel}, ${cleanBodyText}` : cleanBodyText;
    const soloText = stripOuterQuotes(mergedRaw).trim() || mergedRaw;
    rawPieces = packSentencesToLimit(soloText, 165).map((chunk) => ({
      raw: chunk,
      isQuoted: false,
      speakerOverride: null,
    }));
  } else {
    rawPieces = buildDuetRawPieces(
      cleanBodyText,
      lang,
      contextSpeaker,
      effectiveVoice,
      title,
      duetSpeaker,
      pendingLineSpeaker
    );
  }

  // Further split very long Duet spans (> 145 chars) at sentence endings (`।`, `?`, `!`, `.`)
  const finalPieces: RawPiece[] = [];
  for (const piece of rawPieces) {
    if (!isDuetMode || piece.raw.length <= 145) {
      if (normalizeTokenForMatch(piece.raw)) {
        finalPieces.push(piece);
      }
      continue;
    }
    for (const chunk of packSentencesToLimit(piece.raw, 145)) {
      if (normalizeTokenForMatch(chunk)) {
        finalPieces.push({ ...piece, raw: chunk });
      }
    }
  }

  // Map UI word tokens sequentially to pieces while skipping punctuation-only tokens (e.g. ":" and "—")
  let tokenCursor = isDuetMode && prefixLabel ? bodyStartTokenIndex : 0;
  const totalTokens = allTokens.length;
  const draftSegments: Array<Omit<ExpressiveSegment, "assetKey">> = [];

  finalPieces.forEach((piece, pIdx) => {
    const isLastPiece = pIdx === finalPieces.length - 1;
    const hasQuoteNext = pIdx + 1 < finalPieces.length && finalPieces[pIdx + 1].isQuoted;
    const cleanSpeechText = stripOuterQuotes(piece.raw).trim();
    if (!cleanSpeechText) return;

    const targets: WordTarget[] = [];
    if (isLastPiece) {
      while (tokenCursor < totalTokens) {
        const displayWord = allTokens[tokenCursor];
        const norm = normalizeTokenForMatch(displayWord);
        if (norm) {
          targets.push({ lineIndex, wordIndex: tokenCursor, displayWord, normalized: norm });
        }
        tokenCursor++;
      }
    } else {
      const meaningfulCount = Math.max(
        1,
        extractLineTokens(piece.raw).filter((t) => normalizeTokenForMatch(t).length > 0).length
      );
      let matched = 0;
      while (matched < meaningfulCount && tokenCursor < totalTokens) {
        const displayWord = allTokens[tokenCursor];
        const norm = normalizeTokenForMatch(displayWord);
        if (norm) {
          targets.push({ lineIndex, wordIndex: tokenCursor, displayWord, normalized: norm });
          matched++;
        }
        tokenCursor++;
      }
      // Advance past any trailing standalone punctuation token before next piece
      while (
        tokenCursor < totalTokens &&
        normalizeTokenForMatch(allTokens[tokenCursor]).length === 0
      ) {
        tokenCursor++;
      }
    }

    // Fallback safety for any sub-segment whose tokens were fully consumed (e.g. unspaced quote boundary)
    if (targets.length === 0 && activeTokens.length > 0) {
      let fallbackIdx = Math.min(totalTokens - 1, Math.max(bodyStartTokenIndex, tokenCursor - 1));
      while (fallbackIdx > bodyStartTokenIndex && !normalizeTokenForMatch(allTokens[fallbackIdx])) {
        fallbackIdx--;
      }
      const fallbackWord = allTokens[fallbackIdx] ?? activeTokens[0];
      const fallbackNorm = normalizeTokenForMatch(fallbackWord);
      if (fallbackNorm) {
        targets.push({
          lineIndex,
          wordIndex: fallbackIdx,
          displayWord: fallbackWord,
          normalized: fallbackNorm,
        });
      }
    }

    const resolvedDuetSpeaker = isDuetMode ? piece.speakerOverride ?? duetSpeaker : null;
    const resolvedVoice = resolvedDuetSpeaker ? resolvedDuetSpeaker.persona : voice;
    const lineIndices = [lineIndex];

    const prosody = computePhraseProsody(cleanSpeechText, mood, playbackSpeed, {
      isQuoted: piece.isQuoted,
      hasQuoteFollowing: hasQuoteNext,
      isFinalLine: isFinalLine && isLastPiece,
    });

    draftSegments.push({
      text: cleanSpeechText,
      voice: resolvedVoice,
      lang,
      mood,
      pitchDeltaHz: prosody.pitchDeltaHz,
      rateDeltaPct: prosody.rateDeltaPct,
      volumePct: prosody.volumePct,
      pauseAfterMs: prosody.pauseAfterMs,
      wordTargets: targets,
      lineIndices,
      duetSpeaker: resolvedDuetSpeaker,
    });
  });

  // Disambiguate assetKey only when the same line emits >1 sub-segment with the same voice
  const voiceTotals = new Map<string, number>();
  for (const seg of draftSegments) {
    voiceTotals.set(seg.voice, (voiceTotals.get(seg.voice) || 0) + 1);
  }
  const voiceSeen = new Map<string, number>();

  return draftSegments.map((seg) => {
    const totalForVoice = voiceTotals.get(seg.voice) || 1;
    const subIdx = voiceSeen.get(seg.voice) || 0;
    voiceSeen.set(seg.voice, subIdx + 1);
    return {
      ...seg,
      assetKey: buildRhymeAssetKey(
        itemId,
        seg.voice,
        seg.lineIndices,
        totalForVoice > 1 ? subIdx : undefined
      ),
    };
  });
}

function isPoetryCategory(item: AudioRhymeStory): boolean {
  return item.category === "ছড়া ও কবিতা" || item.category === "English Rhymes";
}

function isDialogueShiftLine(line: string, lang: string, title: string = ""): boolean {
  const trimmed = line.trim();
  const spans = findQuoteSpans(trimmed);
  const verbRe = lang === "en-US" ? ENGLISH_SPEECH_VERB_RE : BANGLA_SPEECH_VERB_RE;
  if (spans.length === 0) {
    if (COLON_SPEECH_LINE_RE.test(trimmed)) return true;
    if (/[,:—–]\s*$/.test(trimmed) && verbRe.test(trimmed)) return true;
    return !title.includes("রাখাল ছেলে") && hasUnclosedQuoteTail(trimmed) && verbRe.test(trimmed);
  }
  return verbRe.test(trimmed);
}

function isLineGroupEligible(
  line: string,
  item: AudioRhymeStory,
  isDuetMode: boolean
): boolean {
  const trimmed = line.trim();
  if (!trimmed) return false;
  if (SCRIPT_SPEAKER_RE.test(trimmed)) return false;

  const isPoetry = isPoetryCategory(item);
  const maxLineLen = isPoetry ? 85 : 52;
  if (trimmed.length > maxLineLen) return false;

  if (isDuetMode && isDialogueShiftLine(trimmed, item.language, item.title)) {
    return false;
  }

  if (!isPoetry && findQuoteSpans(trimmed).length > 0) {
    return false;
  }

  return true;
}

function canJoinLinePair(
  currTrimmed: string,
  nextTrimmed: string,
  item: AudioRhymeStory,
  isDuetMode: boolean
): boolean {
  if (currTrimmed.endsWith("॥") || currTrimmed.endsWith("।।")) return false;

  const isPoetry = isPoetryCategory(item);
  if (!isPoetry && /[।॥?!.]$/.test(currTrimmed)) return false;

  // Keep antiphonal poem speaker quote turns separated even in Solo mode
  if (
    /[?!।]['’”"]$/.test(currTrimmed) &&
    /^['‘“"]/.test(nextTrimmed)
  ) {
    return false;
  }
  if (!isDuetMode && isPoetry) {
    if (
      isDialogueShiftLine(currTrimmed, item.language, item.title) ||
      isDialogueShiftLine(nextTrimmed, item.language, item.title)
    ) {
      return false;
    }
  }

  return true;
}

function canGroupNextLine(
  lines: string[],
  currentIdx: number,
  nextIdx: number,
  currentChars: number,
  currentGroupLen: number,
  baseVoice: string,
  item: AudioRhymeStory,
  isDuetMode: boolean,
  currDuet: DuetSpeaker | null,
  groupOpenQuoteSpeaker: DuetSpeaker | null
): {
  canGroup: boolean;
  nextOpenQuoteSpeaker: DuetSpeaker | null;
} {
  const isPoetry = isPoetryCategory(item);
  const maxLines = isPoetry ? 4 : 3;
  const maxCombinedChars = isPoetry ? 180 : 115;

  if (nextIdx >= lines.length || currentGroupLen >= maxLines) {
    return { canGroup: false, nextOpenQuoteSpeaker: groupOpenQuoteSpeaker };
  }

  const currTrimmed = lines[currentIdx].trim();
  const nextTrimmed = lines[nextIdx].trim();

  if (!isLineGroupEligible(currTrimmed, item, isDuetMode)) {
    return { canGroup: false, nextOpenQuoteSpeaker: groupOpenQuoteSpeaker };
  }
  if (!isLineGroupEligible(nextTrimmed, item, isDuetMode)) {
    return { canGroup: false, nextOpenQuoteSpeaker: groupOpenQuoteSpeaker };
  }
  if (!canJoinLinePair(currTrimmed, nextTrimmed, item, isDuetMode)) {
    return { canGroup: false, nextOpenQuoteSpeaker: groupOpenQuoteSpeaker };
  }
  if (currentChars + nextTrimmed.length > maxCombinedChars) {
    return { canGroup: false, nextOpenQuoteSpeaker: groupOpenQuoteSpeaker };
  }

  if (isDuetMode && currDuet) {
    const nextRes = resolveLineDuetSpeaker(item, nextIdx, baseVoice, groupOpenQuoteSpeaker);
    if (
      nextRes.duet.persona !== currDuet.persona ||
      nextRes.duet.name !== currDuet.name
    ) {
      return { canGroup: false, nextOpenQuoteSpeaker: groupOpenQuoteSpeaker };
    }
    return { canGroup: true, nextOpenQuoteSpeaker: nextRes.nextOpenQuoteSpeaker };
  }

  return { canGroup: true, nextOpenQuoteSpeaker: groupOpenQuoteSpeaker };
}

function detectTrailingLineSpeechSpeaker(
  item: AudioRhymeStory,
  lineIdx: number,
  effectiveVoice: string,
  contextSpeaker: DuetSpeaker | null
): DuetSpeaker | null {
  const line = item.lines[lineIdx]?.trim() || "";
  if (!line || findQuoteSpans(line).length > 0 || hasUnclosedQuoteTail(line)) {
    return null;
  }
  const verbRe = item.language === "en-US" ? ENGLISH_SPEECH_VERB_RE : BANGLA_SPEECH_VERB_RE;
  if (!/[,:—–]\s*$/.test(line) || !verbRe.test(line)) {
    return null;
  }
  return inferQuotedSpeaker(line, "", false, item.language, contextSpeaker, effectiveVoice);
}

function scanContextSpeakerBeforeLine(
  item: AudioRhymeStory,
  targetLineIdx: number,
  effectiveVoice: string
): DuetSpeaker | null {
  let activeSpeaker: DuetSpeaker | null = null;
  let pendingSpeaker: DuetSpeaker | null = null;
  const limit = Math.min(targetLineIdx, item.lines.length);

  for (let idx = 0; idx < limit; idx++) {
    const line = item.lines[idx].trim();
    if (!line) continue;

    if (SCRIPT_SPEAKER_RE.test(line)) {
      activeSpeaker = detectDuetSpeaker(line, idx, effectiveVoice, item.title, item.language);
      pendingSpeaker = null;
      continue;
    }

    const spans = findQuoteSpans(line);
    if (spans.length > 0) {
      let cursor = 0;
      for (let sIdx = 0; sIdx < spans.length; sIdx++) {
        const span = spans[sIdx];
        const inferred = inferQuotedSpeaker(
          line.slice(cursor, span.start),
          line.slice(span.end),
          span.hasExternalStop,
          item.language,
          activeSpeaker,
          effectiveVoice,
          sIdx === 0 ? pendingSpeaker : null
        );
        if (inferred) activeSpeaker = inferred;
        cursor = span.end;
      }
    } else if (item.language === "bn-BD") {
      const excluded = collectBanglaObjectKeys(line);
      const lineActor = matchBanglaCharacterInClause(line, {
        allowGenitive: false,
        excludedKeys: excluded,
      });
      if (lineActor) activeSpeaker = lineActor;
    }

    pendingSpeaker = detectTrailingLineSpeechSpeaker(item, idx, effectiveVoice, activeSpeaker);
  }

  return activeSpeaker;
}

function resolveLineDuetSpeaker(
  item: AudioRhymeStory,
  lineIdx: number,
  effectiveVoice: string,
  openQuoteSpeaker: DuetSpeaker | null
): {
  duet: DuetSpeaker;
  nextOpenQuoteSpeaker: DuetSpeaker | null;
} {
  const line = item.lines[lineIdx].trim();
  const baseDuet = detectDuetSpeaker(line, lineIdx, effectiveVoice, item.title, item.language);

  // Preserve title-specific antiphonal roles and explicit script prefixes
  if (
    SCRIPT_SPEAKER_RE.test(line) ||
    baseDuet.persona !== effectiveVoice ||
    baseDuet.name !== (item.language === "en-US" ? "Storyteller" : "মূল আবৃত্তিকার")
  ) {
    const stillOpen = hasUnclosedQuoteTail(line) ? baseDuet : null;
    return { duet: baseDuet, nextOpenQuoteSpeaker: stillOpen };
  }

  if (openQuoteSpeaker) {
    const { closesOpenQuote, reopensTailQuote } = advanceOpenQuoteThroughLine(line);
    if (!closesOpenQuote) {
      return { duet: openQuoteSpeaker, nextOpenQuoteSpeaker: openQuoteSpeaker };
    }
    if (reopensTailQuote) {
      const contextBefore = scanContextSpeakerBeforeLine(item, lineIdx, effectiveVoice);
      const reopened = inferQuotedSpeaker(
        line,
        "",
        false,
        item.language,
        contextBefore,
        effectiveVoice
      );
      return {
        duet: openQuoteSpeaker,
        nextOpenQuoteSpeaker: reopened || baseDuet,
      };
    }
    return { duet: openQuoteSpeaker, nextOpenQuoteSpeaker: null };
  }

  if (hasUnclosedQuoteTail(line)) {
    const contextBefore = scanContextSpeakerBeforeLine(item, lineIdx, effectiveVoice);
    const inferred = inferQuotedSpeaker(
      line,
      "",
      false,
      item.language,
      contextBefore,
      effectiveVoice
    );
    if (inferred) {
      return { duet: baseDuet, nextOpenQuoteSpeaker: inferred };
    }
  }

  return { duet: baseDuet, nextOpenQuoteSpeaker: null };
}

/**
 * Transforms an AudioRhymeStory from a given line index into an expressive sequence
 * of grouped couplets / sub-phrases with dynamic pitch, rate, volume, breathing pauses,
 * line-pinned asset keys, and UI word targets for exact WordBoundary karaoke alignment.
 */
export function buildExpressiveSequence(
  item: AudioRhymeStory,
  startIndex: number,
  options: {
    mood: BgmMood;
    playbackSpeed: number;
    effectiveVoice: string;
    isDuetMode: boolean;
    isRepeatMode: boolean;
  }
): ExpressiveSegment[] {
  const { mood, playbackSpeed, effectiveVoice, isDuetMode, isRepeatMode } = options;
  const lines = item.lines;
  const segments: ExpressiveSegment[] = [];
  const start = Math.max(0, startIndex);

  let contextSpeaker: DuetSpeaker | null = isDuetMode
    ? scanContextSpeakerBeforeLine(item, start, effectiveVoice)
    : null;
  let openQuoteSpeaker: DuetSpeaker | null = null;
  let pendingLineSpeaker: DuetSpeaker | null = null;
  if (isDuetMode && start > 0) {
    for (let k = 0; k < start; k++) {
      if (!lines[k]?.trim()) continue;
      openQuoteSpeaker = resolveLineDuetSpeaker(item, k, effectiveVoice, openQuoteSpeaker).nextOpenQuoteSpeaker;
    }
    pendingLineSpeaker = detectTrailingLineSpeechSpeaker(item, start - 1, effectiveVoice, contextSpeaker);
  }

  let i = start;
  while (i < lines.length) {
    const lineTrimmed = lines[i].trim();
    if (!lineTrimmed) {
      i++;
      continue;
    }

    const duetResolution = isDuetMode
      ? resolveLineDuetSpeaker(item, i, effectiveVoice, openQuoteSpeaker)
      : null;
    const duet = duetResolution ? duetResolution.duet : null;
    let lineEndOpenQuote = duetResolution ? duetResolution.nextOpenQuoteSpeaker : null;
    const voice = duet ? duet.persona : effectiveVoice;

    // Attempt rhythmic stanza/couplet grouping in continuous listening mode
    const canStart =
      !isRepeatMode &&
      isLineGroupEligible(lineTrimmed, item, isDuetMode) &&
      !(
        isPoetryCategory(item) &&
        (lineTrimmed.endsWith("॥") || lineTrimmed.endsWith("।।"))
      ) &&
      !(!isPoetryCategory(item) && /[।॥?!.]$/.test(lineTrimmed));

    if (canStart) {
      const groupedIndices = [i];
      let totalChars = lineTrimmed.length;

      while (true) {
        const lastGroupedIdx = groupedIndices[groupedIndices.length - 1];
        const check = canGroupNextLine(
          lines,
          lastGroupedIdx,
          lastGroupedIdx + 1,
          totalChars,
          groupedIndices.length,
          effectiveVoice,
          item,
          isDuetMode,
          duet,
          lineEndOpenQuote
        );
        if (!check.canGroup) break;
        const nextIdx = lastGroupedIdx + 1;
        groupedIndices.push(nextIdx);
        totalChars += lines[nextIdx].trim().length;
        lineEndOpenQuote = check.nextOpenQuoteSpeaker;
      }

      if (groupedIndices.length > 1) {
        const combinedText = groupedIndices
          .map((idx, pos) => {
            const t = lines[idx].trim();
            const isLastInGroup = pos === groupedIndices.length - 1;
            if (isLastInGroup) return stripOuterQuotes(t).trim();
            const cleanLine = stripOuterQuotes(t).trim();
            return /[।॥?!.,;—–\-]$/.test(cleanLine) ? cleanLine : `${cleanLine},`;
          })
          .join(" ");

        const wordTargets: WordTarget[] = [];
        for (const idx of groupedIndices) {
          const tokens = extractLineTokens(lines[idx]);
          tokens.forEach((displayWord, wIdx) => {
            const norm = normalizeTokenForMatch(displayWord);
            if (norm) {
              wordTargets.push({ lineIndex: idx, wordIndex: wIdx, displayWord, normalized: norm });
            }
          });
        }

        const lastIdx = groupedIndices[groupedIndices.length - 1];
        const prosody = computePhraseProsody(combinedText, mood, playbackSpeed, {
          isQuoted: false,
          hasQuoteFollowing: false,
          isFinalLine: lastIdx === lines.length - 1,
        });

        segments.push({
          text: combinedText,
          voice,
          lang: item.language,
          mood,
          pitchDeltaHz: prosody.pitchDeltaHz,
          rateDeltaPct: prosody.rateDeltaPct,
          volumePct: prosody.volumePct,
          pauseAfterMs: prosody.pauseAfterMs,
          wordTargets,
          lineIndices: groupedIndices,
          duetSpeaker: duet,
          assetKey: buildRhymeAssetKey(item.id, voice, groupedIndices),
        });

        openQuoteSpeaker = lineEndOpenQuote;
        if (isDuetMode) {
          contextSpeaker = scanContextSpeakerBeforeLine(item, lastIdx + 1, effectiveVoice);
          pendingLineSpeaker = detectTrailingLineSpeechSpeaker(item, lastIdx, effectiveVoice, contextSpeaker);
        }
        i = lastIdx + 1;
        continue;
      }
    }

    openQuoteSpeaker = lineEndOpenQuote;

    const subSegs = splitLineIntoSubSegments(
      item.id,
      lines[i],
      i,
      voice,
      item.language,
      mood,
      playbackSpeed,
      i === lines.length - 1,
      duet,
      isDuetMode,
      contextSpeaker,
      effectiveVoice,
      item.title,
      pendingLineSpeaker
    );
    segments.push(...subSegs);

    if (isDuetMode) {
      const lastCharSeg = [...subSegs]
        .reverse()
        .find(
          (s) =>
            s.duetSpeaker &&
            s.duetSpeaker.name !== "মূল আবৃত্তিকার" &&
            s.duetSpeaker.name !== "Storyteller"
        );
      if (lastCharSeg?.duetSpeaker) {
        contextSpeaker = lastCharSeg.duetSpeaker;
      } else {
        contextSpeaker = scanContextSpeakerBeforeLine(item, i + 1, effectiveVoice);
      }
      pendingLineSpeaker = detectTrailingLineSpeechSpeaker(item, i, effectiveVoice, contextSpeaker);
    }

    i++;
  }

  return segments;
}

/**
 * Builds an expressive segment for just a single line (used during Listen & Repeat practice
 * or isolated line preview).
 */
export function buildSingleLineSegments(
  item: AudioRhymeStory,
  lineIndex: number,
  options: {
    mood: BgmMood;
    playbackSpeed: number;
    effectiveVoice: string;
    isDuetMode: boolean;
  }
): ExpressiveSegment[] {
  const { mood, playbackSpeed, effectiveVoice, isDuetMode } = options;
  const line = item.lines[lineIndex];
  if (!line || !line.trim()) return [];

  let contextSpeaker: DuetSpeaker | null = null;
  let openQuoteSpeaker: DuetSpeaker | null = null;
  let pendingLineSpeaker: DuetSpeaker | null = null;
  if (isDuetMode) {
    contextSpeaker = scanContextSpeakerBeforeLine(item, lineIndex, effectiveVoice);
    for (let k = 0; k < lineIndex; k++) {
      if (!item.lines[k]?.trim()) continue;
      openQuoteSpeaker = resolveLineDuetSpeaker(item, k, effectiveVoice, openQuoteSpeaker).nextOpenQuoteSpeaker;
    }
    if (lineIndex > 0) {
      pendingLineSpeaker = detectTrailingLineSpeechSpeaker(
        item,
        lineIndex - 1,
        effectiveVoice,
        contextSpeaker
      );
    }
  }

  const duetResolution = isDuetMode
    ? resolveLineDuetSpeaker(item, lineIndex, effectiveVoice, openQuoteSpeaker)
    : null;
  const duet = duetResolution ? duetResolution.duet : null;
  const voice = duet ? duet.persona : effectiveVoice;

  return splitLineIntoSubSegments(
    item.id,
    line,
    lineIndex,
    voice,
    item.language,
    mood,
    playbackSpeed,
    lineIndex === item.lines.length - 1,
    duet,
    isDuetMode,
    contextSpeaker,
    effectiveVoice,
    item.title,
    pendingLineSpeaker
  );
}
