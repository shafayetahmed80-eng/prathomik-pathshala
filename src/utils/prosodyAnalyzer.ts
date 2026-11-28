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
  return item.lines.some((line) => SCRIPT_SPEAKER_RE.test(line.trim()));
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
    if (lineIndex % 2 === 1 && TRUE_DIALOGUE_TITLES.some((t) => title.includes(t))) {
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
    if (cleanLine.includes("রাখাল ছেলে!")) {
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

  // Only alternate voices on items verified as true dialogue pieces; keep solo lyrical poems steady
  if (TRUE_DIALOGUE_TITLES.some((t) => title.includes(t)) && lineIndex % 2 === 1) {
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
 * Splits a single line into expressive narrator + quoted/sentence sub-segments
 * while tracking exact display token indices for millisecond karaoke alignment.
 */
function splitLineIntoSubSegments(
  line: string,
  lineIndex: number,
  voice: string,
  lang: string,
  mood: BgmMood,
  playbackSpeed: number,
  isFinalLine: boolean,
  duetSpeaker: DuetSpeaker | null,
  isDuetMode: boolean
): ExpressiveSegment[] {
  const allTokens = extractLineTokens(line);
  const { prefixLabel, bodyText, bodyStartTokenIndex } = splitScriptPrefix(line);

  // Strip speaker tag only when Duet Mode visually distinguishes speakers, or keep as short intro phrase
  const activeTokens = allTokens.slice(bodyStartTokenIndex);
  const cleanBodyText = bodyText || line.trim();

  // Check for embedded quotes `'...'` or `‘...’` or `“...”` (min 4 chars so apostrophes like "man's" aren't split)
  const quoteSplitRegex = /(['‘“"][^'’”"\n]{4,}['’”"][?!।.,]?)/g;
  const rawPieces: Array<{ raw: string; isQuoted: boolean }> = [];

  if (!isDuetMode && prefixLabel) {
    // Narrator mode: announce character gently before their line with a short beat
    rawPieces.push({ raw: `${prefixLabel}`, isQuoted: false });
  }

  let cursor = 0;
  let m: RegExpExecArray | null;
  while ((m = quoteSplitRegex.exec(cleanBodyText)) !== null) {
    const before = cleanBodyText.slice(cursor, m.index).replace(/['‘“"’”]/g, "").trim();
    if (before && normalizeTokenForMatch(before)) rawPieces.push({ raw: before, isQuoted: false });
    const quotedClean = m[0].replace(/['‘“"’”]/g, "").trim();
    if (quotedClean && normalizeTokenForMatch(quotedClean)) {
      rawPieces.push({ raw: quotedClean, isQuoted: true });
    }
    cursor = m.index + m[0].length;
  }
  const tail = cleanBodyText.slice(cursor).replace(/['‘“"’”]/g, "").trim();
  if (tail && normalizeTokenForMatch(tail)) rawPieces.push({ raw: tail, isQuoted: false });

  if (rawPieces.length === 0) {
    rawPieces.push({ raw: cleanBodyText.replace(/['‘“"’”]/g, "").trim() || cleanBodyText, isQuoted: false });
  }

  // Further split very long spans (> 135 chars) at sentence endings (`।`, `?`, `!`, `.`)
  const finalPieces: Array<{ raw: string; isQuoted: boolean; isIntroLabel?: boolean }> = [];
  rawPieces.forEach((piece, idx) => {
    const isIntro = !isDuetMode && Boolean(prefixLabel) && idx === 0 && piece.raw === prefixLabel;
    if (isIntro || piece.raw.length <= 135) {
      if (normalizeTokenForMatch(piece.raw) || isIntro) {
        finalPieces.push({ ...piece, isIntroLabel: isIntro });
      }
      return;
    }
    const sentences = piece.raw.match(/[^।?!.]+[।?!.]*/g) || [piece.raw];
    for (const s of sentences) {
      const trimmedS = s.trim();
      if (trimmedS && normalizeTokenForMatch(trimmedS)) {
        finalPieces.push({ raw: trimmedS, isQuoted: piece.isQuoted });
      }
    }
  });

  // Map UI word tokens sequentially to pieces (accounting for optional prefix tokens)
  let tokenCursor = isDuetMode && prefixLabel ? bodyStartTokenIndex : 0;
  const totalTokens = allTokens.length;
  const segments: ExpressiveSegment[] = [];

  finalPieces.forEach((piece, pIdx) => {
    const isLastPiece = pIdx === finalPieces.length - 1;
    const hasQuoteNext = pIdx + 1 < finalPieces.length && finalPieces[pIdx + 1].isQuoted;
    const cleanSpeechText = piece.raw.replace(/['‘“"’”]/g, "").trim();
    if (!cleanSpeechText) return;

    const targets: WordTarget[] = [];
    if (piece.isIntroLabel) {
      // Consume label + optional standalone `:` token
      while (tokenCursor < bodyStartTokenIndex) {
        const displayWord = allTokens[tokenCursor];
        const norm = normalizeTokenForMatch(displayWord);
        if (norm) {
          targets.push({ lineIndex, wordIndex: tokenCursor, displayWord, normalized: norm });
        }
        tokenCursor++;
      }
    } else if (isLastPiece) {
      while (tokenCursor < totalTokens) {
        const displayWord = allTokens[tokenCursor];
        const norm = normalizeTokenForMatch(displayWord);
        if (norm) {
          targets.push({ lineIndex, wordIndex: tokenCursor, displayWord, normalized: norm });
        }
        tokenCursor++;
      }
    } else {
      const approxCount = Math.max(1, extractLineTokens(piece.raw).length);
      const endPos = Math.min(totalTokens - 1, tokenCursor + approxCount);
      while (tokenCursor < endPos && tokenCursor < totalTokens) {
        const displayWord = allTokens[tokenCursor];
        const norm = normalizeTokenForMatch(displayWord);
        if (norm) {
          targets.push({ lineIndex, wordIndex: tokenCursor, displayWord, normalized: norm });
        }
        tokenCursor++;
      }
    }

    // Fallback safety if activeTokens had zero normalizable tokens
    if (targets.length === 0 && activeTokens.length > 0 && pIdx === 0) {
      targets.push({
        lineIndex,
        wordIndex: bodyStartTokenIndex,
        displayWord: activeTokens[0],
        normalized: normalizeTokenForMatch(activeTokens[0]),
      });
    }

    const prosody = computePhraseProsody(cleanSpeechText, mood, playbackSpeed, {
      isQuoted: piece.isQuoted,
      hasQuoteFollowing: hasQuoteNext,
      isFinalLine: isFinalLine && isLastPiece,
    });

    segments.push({
      text: cleanSpeechText,
      voice,
      lang,
      mood,
      pitchDeltaHz: piece.isIntroLabel ? -1 : prosody.pitchDeltaHz,
      rateDeltaPct: prosody.rateDeltaPct,
      volumePct: piece.isIntroLabel ? -4 : prosody.volumePct,
      pauseAfterMs: piece.isIntroLabel ? 190 : prosody.pauseAfterMs,
      wordTargets: targets,
      lineIndices: [lineIndex],
      duetSpeaker,
    });
  });

  return segments;
}

function canGroupNextLine(
  lines: string[],
  currentIdx: number,
  nextIdx: number,
  currentChars: number,
  currentGroupLen: number,
  baseVoice: string,
  item: AudioRhymeStory,
  isDuetMode: boolean
): boolean {
  if (nextIdx >= lines.length || currentGroupLen >= 3) return false;

  const currTrimmed = lines[currentIdx].trim();
  const nextTrimmed = lines[nextIdx].trim();

  // Never cross hard terminal stops, script tags, or embedded quote lines
  if (/[।॥?!.]$/.test(currTrimmed)) return false;
  if (SCRIPT_SPEAKER_RE.test(currTrimmed) || SCRIPT_SPEAKER_RE.test(nextTrimmed)) return false;
  if (/['‘“"][^'’”"\n]{4,}['’”"]/.test(currTrimmed) || /['‘“"][^'’”"\n]{4,}['’”"]/.test(nextTrimmed)) {
    return false;
  }

  // Keep combined couplet compact for snappy synthesis and natural poetic flow
  if (currTrimmed.length > 52 || currentChars + nextTrimmed.length > 115) return false;

  // Never group across a voice change in Duet mode
  if (isDuetMode) {
    const currVoice = detectDuetSpeaker(lines[currentIdx], currentIdx, baseVoice, item.title, item.language).persona;
    const nextVoice = detectDuetSpeaker(lines[nextIdx], nextIdx, baseVoice, item.title, item.language).persona;
    if (currVoice !== nextVoice) return false;
  }

  return true;
}

/**
 * Transforms an AudioRhymeStory from a given line index into an expressive sequence
 * of grouped couplets / sub-phrases with dynamic pitch, rate, volume, breathing pauses,
 * and UI word targets for exact WordBoundary karaoke alignment.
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
  let i = Math.max(0, startIndex);

  while (i < lines.length) {
    const duet = isDuetMode
      ? detectDuetSpeaker(lines[i], i, effectiveVoice, item.title, item.language)
      : null;
    const voice = duet ? duet.persona : effectiveVoice;
    const lineTrimmed = lines[i].trim();

    if (!lineTrimmed) {
      i++;
      continue;
    }

    // Attempt enjambment couplet grouping in continuous listening mode (not Repeat-after-me mode)
    const shouldGroup =
      !isRepeatMode &&
      !/[।॥?!.]$/.test(lineTrimmed) &&
      !SCRIPT_SPEAKER_RE.test(lineTrimmed) &&
      !/['‘“"][^'’”"\n]{4,}['’”"]/.test(lineTrimmed) &&
      lineTrimmed.length <= 52;

    if (shouldGroup) {
      const groupedIndices = [i];
      let totalChars = lineTrimmed.length;

      while (
        canGroupNextLine(
          lines,
          groupedIndices[groupedIndices.length - 1],
          groupedIndices[groupedIndices.length - 1] + 1,
          totalChars,
          groupedIndices.length,
          effectiveVoice,
          item,
          isDuetMode
        )
      ) {
        const nextIdx = groupedIndices[groupedIndices.length - 1] + 1;
        groupedIndices.push(nextIdx);
        totalChars += lines[nextIdx].trim().length;
      }

      if (groupedIndices.length > 1) {
        const combinedText = groupedIndices
          .map((idx, pos) => {
            const t = lines[idx].trim();
            const isLastInGroup = pos === groupedIndices.length - 1;
            if (isLastInGroup) return t;
            return /[,;—–\-]$/.test(t) ? t : `${t},`;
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
        });

        i = lastIdx + 1;
        continue;
      }
    }

    // Single line (or split into expressive quotes/clauses)
    const subSegs = splitLineIntoSubSegments(
      lines[i],
      i,
      voice,
      item.language,
      mood,
      playbackSpeed,
      i === lines.length - 1,
      duet,
      isDuetMode
    );
    segments.push(...subSegs);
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

  const duet = isDuetMode
    ? detectDuetSpeaker(line, lineIndex, effectiveVoice, item.title, item.language)
    : null;
  const voice = duet ? duet.persona : effectiveVoice;

  return splitLineIntoSubSegments(
    line,
    lineIndex,
    voice,
    item.language,
    mood,
    playbackSpeed,
    lineIndex === item.lines.length - 1,
    duet,
    isDuetMode
  );
}
