import {
  normalizeTokenForMatch,
  type ExpressiveSegment,
  type WordTarget,
} from "./prosodyAnalyzer";
import {
  playExpressiveSegment,
  unlockMobileAudio,
} from "./mobileSpeech";

export interface SlideWordToken {
  text: string;
  index: number;
  normalized: string;
  isSpeakable: boolean;
}

const BANGLA_CHAR_RE = /[\u0980-\u09FF]/;
const MALE_SPEAKER_RE =
  /Grasshopper|Maker|Student B|Raju|Sunil|Rahat|Saikat|Sagar|Osman|Fazle|Crow|Lion|Father|Doctor|সিংহ|বাঘ|রাখাল|দাদু|নানা|শিক্ষক|মামা|চাচা|বাবা/i;

/**
 * Splits a slide sentence into stable UI tokens while marking standalone
 * punctuation separators (such as poem line dividers `/`, `—`, `|`) as
 * non-speakable so they are excluded from karaoke WordTargets and click-to-speak buttons.
 */
export function tokenizeSlideSentence(sentence: string): SlideWordToken[] {
  const rawTokens = sentence.trim().split(/\s+/).filter(Boolean);
  return rawTokens.map((text, index) => {
    const normalized = normalizeTokenForMatch(text);
    return {
      text,
      index,
      normalized,
      isSpeakable: normalized.length > 0,
    };
  });
}

/**
 * Maps Slide Hub speed selector presets (`0.25`, `0.5`, `0.7`, `0.85`)
 * to server-side Neural TTS `rateDelta` percentages so Edge TTS generates
 * audio and WordBoundary timestamps natively at the chosen pace.
 */
export function mapSlideSpeedToRateDeltaPct(speed: number): number {
  if (!Number.isFinite(speed)) return 0;
  if (speed <= 0.35) return -30;
  if (speed <= 0.55) return -22;
  if (speed <= 0.78) return -12;
  return 0;
}

export interface BuildSlideSegmentParams {
  text: string;
  sentenceIndex: number;
  accentMode: "bd" | "intl";
  speed: number;
  speaker?: string;
  pauseAfterMs?: number;
}

/**
 * Builds an ExpressiveSegment with 1:1 UI token WordTargets for a single
 * Slide Hub sentence or dialogue line (both Bangla and English).
 */
export function buildSlideSentenceSegment(
  params: BuildSlideSegmentParams
): ExpressiveSegment {
  const { text, sentenceIndex, accentMode, speed, speaker, pauseAfterMs = 220 } = params;
  const trimmed = text.trim();
  const isBn = BANGLA_CHAR_RE.test(trimmed);
  const isMaleSpeaker = Boolean(speaker && MALE_SPEAKER_RE.test(speaker));
  const useIndianEnglish = !isBn && accentMode === "bd";

  const lang = isBn ? "bn-BD" : useIndianEnglish ? "en-IN" : "en-US";
  const voice = isBn
    ? isMaleSpeaker
      ? "pradeep"
      : "nabanita"
    : useIndianEnglish
    ? isMaleSpeaker
      ? "prabhat"
      : "neerja"
    : isMaleSpeaker
    ? "guy"
    : "ana";

  const tokens = tokenizeSlideSentence(trimmed);
  const wordTargets: WordTarget[] = tokens
    .filter((t) => t.isSpeakable)
    .map((t) => ({
      lineIndex: sentenceIndex,
      wordIndex: t.index,
      displayWord: t.text,
      normalized: t.normalized,
    }));

  return {
    text: trimmed,
    voice,
    lang,
    pitchDeltaHz: 0,
    rateDeltaPct: mapSlideSpeedToRateDeltaPct(speed),
    volumePct: 0,
    pauseAfterMs,
    wordTargets,
    lineIndices: [sentenceIndex],
    duetSpeaker: null,
  };
}

/**
 * Builds a single multi-line ExpressiveSegment for Visual Stage poem/rhyme boards
 * so reciting the whole poem streams seamlessly in one TTS bundle while emitting
 * real-time WordBoundary line transitions (`onWordHighlight(lineIndex, wordIndex)`).
 */
export function buildPoemLinesSegment(
  lines: string[],
  options?: { speed?: number; voice?: string; lang?: string }
): ExpressiveSegment {
  const cleanLines = lines.map((l) => l.trim());
  const nonEmptyLines = cleanLines.filter(Boolean);
  const joinedText = nonEmptyLines
    .map((line) => (/[।॥?!.]$/.test(line) ? line : `${line}।`))
    .join(" ");

  const isBn = BANGLA_CHAR_RE.test(joinedText);
  const lang = options?.lang || (isBn ? "bn-BD" : "en-IN");
  const voice = options?.voice || (isBn ? "nabanita" : "neerja");

  const wordTargets: WordTarget[] = [];
  const lineIndices: number[] = [];

  cleanLines.forEach((line, lineIdx) => {
    if (!line) return;
    lineIndices.push(lineIdx);
    const tokens = tokenizeSlideSentence(line);
    for (const token of tokens) {
      if (!token.isSpeakable) continue;
      wordTargets.push({
        lineIndex: lineIdx,
        wordIndex: token.index,
        displayWord: token.text,
        normalized: token.normalized,
      });
    }
  });

  return {
    text: joinedText,
    voice,
    lang,
    pitchDeltaHz: 0,
    rateDeltaPct:
      options?.speed !== undefined ? mapSlideSpeedToRateDeltaPct(options.speed) : 0,
    volumePct: 0,
    pauseAfterMs: 250,
    wordTargets,
    lineIndices,
    duetSpeaker: null,
  };
}

export interface PoemSyncCallbacks {
  onLineChange: (lineIdx: number) => void;
  onStart?: () => void;
  onEnd?: () => void;
  onError?: () => void;
  onCancel?: () => void;
}

/**
 * Plays a multi-line visual-stage poem/rhyme using the WordBoundary-synced
 * Expressive audio engine and updates the active line as each verse is recited.
 */
export function playPoemLinesWithSync(
  lines: string[],
  callbacks: PoemSyncCallbacks,
  options?: { speed?: number; voice?: string; lang?: string }
): void {
  if (typeof window === "undefined" || lines.length === 0) return;

  const segment = buildPoemLinesSegment(lines, options);
  if (!segment.text) return;

  unlockMobileAudio();

  let lastLine = -1;
  playExpressiveSegment(segment, {
    onStart: () => {
      callbacks.onStart?.();
      const firstLine = segment.lineIndices[0] ?? 0;
      lastLine = firstLine;
      callbacks.onLineChange(firstLine);
    },
    onWordHighlight: (lineIndex) => {
      if (lineIndex !== lastLine) {
        lastLine = lineIndex;
        callbacks.onLineChange(lineIndex);
      }
    },
    onEnd: () => {
      callbacks.onEnd?.();
    },
    onError: () => {
      callbacks.onError?.();
    },
    onCancel: () => {
      callbacks.onCancel?.();
    },
  });
}
