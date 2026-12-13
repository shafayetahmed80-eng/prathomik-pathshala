export interface PersonaConfig {
  edgeVoice: string;
  basePitchHz: number;
  baseRatePct: number;
}

export const PERSONA_CONFIGS: Record<string, PersonaConfig> = {
  // 6 Authentic Studio Voice Personas (Using all 4 Bengali Neural Voices + Pitch Tuning)
  didimoni: { edgeVoice: "bn-BD-NabanitaNeural", basePitchHz: 3, baseRatePct: -3 },
  shikkhok: { edgeVoice: "bn-BD-PradeepNeural", basePitchHz: -2, baseRatePct: -2 },
  khukumoni: { edgeVoice: "bn-IN-TanishaaNeural", basePitchHz: 10, baseRatePct: 5 },
  kishor: { edgeVoice: "bn-IN-BashkarNeural", basePitchHz: 5, baseRatePct: 6 },
  dadu: { edgeVoice: "bn-BD-PradeepNeural", basePitchHz: -9, baseRatePct: -12 },
  buddy: { edgeVoice: "en-US-AnaNeural", basePitchHz: 0, baseRatePct: 0 },
  // Legacy & English secondary character mappings
  nabanita: { edgeVoice: "bn-BD-NabanitaNeural", basePitchHz: 2, baseRatePct: -4 },
  pradeep: { edgeVoice: "bn-BD-PradeepNeural", basePitchHz: -2, baseRatePct: -2 },
  ana: { edgeVoice: "en-US-AnaNeural", basePitchHz: 0, baseRatePct: 0 },
  guy: { edgeVoice: "en-US-GuyNeural", basePitchHz: -1, baseRatePct: -2 },
  neerja: { edgeVoice: "en-IN-NeerjaNeural", basePitchHz: 1, baseRatePct: -2 },
  prabhat: { edgeVoice: "en-IN-PrabhatNeural", basePitchHz: -1, baseRatePct: -2 },
};

const ENGLISH_VOICE_MAP: Record<string, string> = {
  neerja: "en-IN-NeerjaNeural",
  prabhat: "en-IN-PrabhatNeural",
  guy: "en-US-GuyNeural",
  ana: "en-US-AnaNeural",
  buddy: "en-US-AnaNeural",
};

/**
 * Resolves the Edge Neural voice and baseline prosody for a persona key and language.
 */
export function resolveVoiceConfig(
  voice: string,
  isBengali: boolean,
  isIndianEnglish: boolean
): PersonaConfig {
  const key = voice.trim().toLowerCase();
  const persona = PERSONA_CONFIGS[key];
  if (persona) {
    return persona;
  }

  const edgeVoice = isBengali
    ? key === "pradeep"
      ? "bn-BD-PradeepNeural"
      : "bn-BD-NabanitaNeural"
    : ENGLISH_VOICE_MAP[key] || (isIndianEnglish ? "en-IN-NeerjaNeural" : "en-US-AnaNeural");

  return {
    edgeVoice,
    basePitchHz: isBengali ? 2 : 0,
    baseRatePct: isBengali ? -4 : -2,
  };
}

/**
 * Normalizes Bengali & English recitation text for Neural TTS
 * with clean comma pauses instead of harsh colons or spaced ellipses.
 */
export function sanitizeTextForTTS(raw: string): string {
  return raw
    .replace(/&/g, " এবং ")
    .replace(/[<>{}[\]\\/]/g, " ")
    // Convert parentheticals like "কাক (পাখি)" into natural comma pauses
    .replace(/\s*\(([^)]+)\)/g, ", $1, ")
    .replace(/["'“”‘’]/g, "")
    .replace(/[\u0000-\u0009\u000B-\u001F\u007F-\u009F]/g, "")
    .replace(/॥/g, "। ")
    .replace(/;/g, ", ")
    .replace(/\s*:\s*/g, ", ")
    .replace(/,\s*,+/g, ", ")
    .replace(/,\s*([।?!.])/g, "$1")
    .replace(/([।?!.])\s*,\s*/g, "$1 ")
    .replace(/[ \t]+/g, " ")
    .replace(/\n{2,}/g, "\n")
    .replace(/^[,\s]+|[,\s]+$/g, "")
    .slice(0, 1500);
}

export function formatSignedHz(val: number): string {
  const clamped = Math.max(-30, Math.min(35, Math.round(val)));
  return `${clamped >= 0 ? "+" : ""}${clamped}Hz`;
}

export function formatSignedPercent(val: number, min = -45, max = 45): string {
  const clamped = Math.max(min, Math.min(max, Math.round(val)));
  return `${clamped >= 0 ? "+" : ""}${clamped}%`;
}

export function parseDeltaNumber(raw: string | null, min: number, max: number): number | null {
  if (!raw) return null;
  const match = raw.trim().match(/^([+-]?\d{1,3})/);
  if (!match) return null;
  const num = parseInt(match[1], 10);
  if (!Number.isFinite(num)) return null;
  return Math.max(min, Math.min(max, num));
}
