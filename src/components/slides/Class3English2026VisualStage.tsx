"use client";

import { useMemo, useState } from "react";
import {
  Activity,
  BookOpen,
  CheckCircle2,
  Droplets,
  Home,
  Languages,
  Layers,
  MessageSquare,
  Palette,
  RotateCcw,
  Sparkles,
  Volume2,
} from "lucide-react";
import { toBnDigits } from "@/utils/bnDigits";
import type { DomainVisualStageProps } from "./BanglaSahityaVisualStage";

type EngStageView = "lab" | "vocab" | "dialogue";

function unitBadgeText(deckId: string): string {
  if (deckId.startsWith("u2")) return "Unit 2 • Friends, Family & Numbers";
  if (deckId.startsWith("u3")) return "Unit 3 • Commands, Requests & Numbers";
  if (deckId.startsWith("u4")) return "Unit 4 • Sounds & Numbers";
  if (deckId.startsWith("u5")) return "Unit 5 • Their Days";
  if (deckId.startsWith("u6")) return "Unit 6 • Cleanliness";
  return "Unit 7 • Save Our Water";
}

// =========================================================================
// PHONICS MINIMAL-PAIR LAB (U4L1 /æ/-/e/, U4L2 /ɪ/-/i:/, U4L4 /ɑː/-/ʌ/)
// =========================================================================
interface VowelPairRow {
  shortWord: string;
  shortPhonetic: string;
  shortBn: string;
  longWord: string;
  longPhonetic: string;
  longBn: string;
}

const VOWEL_LABS: Record<
  string,
  {
    leftLabel: string;
    rightLabel: string;
    tip: string;
    rows: VowelPairRow[];
    extraSentence: string;
  }
> = {
  "u4l1-middle-sounds-ae-e": {
    leftLabel: "/æ/ (Wide Mouth: bag, cat)",
    rightLabel: "/e/ (Mid Open: pen, hen)",
    tip: "In /æ/ the jaw drops wider (bag, mat, hat, cat); in /e/ the sound is shorter and tenser (pen, hen, red, net).",
    extraSentence: "A den and a hen. A red pen on the bed.",
    rows: [
      { shortWord: "bag", shortPhonetic: "/bæɡ/", shortBn: "ব্যাগ", longWord: "beg", longPhonetic: "/beɡ/", longBn: "মিনতি করা" },
      { shortWord: "mat", shortPhonetic: "/mæt/", shortBn: "মাদুর", longWord: "met", longPhonetic: "/met/", longBn: "দেখা হয়েছিল" },
      { shortWord: "bat", shortPhonetic: "/bæt/", shortBn: "ব্যাট", longWord: "bet", longPhonetic: "/bet/", longBn: "বাজি" },
      { shortWord: "hat", shortPhonetic: "/hæt/", shortBn: "টুপি", longWord: "hen", longPhonetic: "/hen/", longBn: "মুরগি" },
      { shortWord: "cat", shortPhonetic: "/kæt/", shortBn: "বিড়াল", longWord: "red", longPhonetic: "/red/", longBn: "লাল" },
      { shortWord: "man", shortPhonetic: "/mæn/", shortBn: "মানুষ", longWord: "net", longPhonetic: "/net/", longBn: "জাল" },
    ],
  },
  "u4l2-middle-sounds-i": {
    leftLabel: "/ɪ/ (Short: tin, hill)",
    rightLabel: "/i:/ (Long: bean, sheep)",
    tip: "Short /ɪ/ is quick and relaxed (tin, pin, hill, pill); long /i:/ stretches the vowel sound twice as long (bean, sleep, sheep, feed).",
    extraSentence: "Sit on a seat. Look at the hill and feed the sheep.",
    rows: [
      { shortWord: "bit", shortPhonetic: "/bɪt/", shortBn: "টুকরো", longWord: "beat", longPhonetic: "/biːt/", longBn: "বাজানো" },
      { shortWord: "sit", shortPhonetic: "/sɪt/", shortBn: "বসা", longWord: "seat", longPhonetic: "/siːt/", longBn: "আসন" },
      { shortWord: "slip", shortPhonetic: "/slɪp/", shortBn: "পিছলে যাওয়া", longWord: "sleep", longPhonetic: "/sliːp/", longBn: "ঘুমানো" },
      { shortWord: "ship", shortPhonetic: "/ʃɪp/", shortBn: "জাহাজ", longWord: "sheep", longPhonetic: "/ʃiːp/", longBn: "ভেড়া" },
      { shortWord: "tin", shortPhonetic: "/tɪn/", shortBn: "টিন", longWord: "bean", longPhonetic: "/biːn/", longBn: "শিম" },
      { shortWord: "pill", shortPhonetic: "/pɪl/", shortBn: "বড়ি", longWord: "feed", longPhonetic: "/fiːd/", longBn: "খাওয়ানো" },
    ],
  },
  "u4l4-middle-sounds-a-u": {
    leftLabel: "/ɑː/ (Open Long: cart, barn)",
    rightLabel: "/ʌ/ (Short Central: cut, bun)",
    tip: "Long /ɑː/ keeps the mouth open deep (cart, heart, bard, card, barn, start); short /ʌ/ is brief and central (cut, hut, bud, hush, bun, mug, jug, nut, shut).",
    extraSentence: "Start by the barn with a card; then eat a bun inside the hut.",
    rows: [
      { shortWord: "cart", shortPhonetic: "/kɑːrt/", shortBn: "ঠেলাগাড়ি", longWord: "cut", longPhonetic: "/kʌt/", longBn: "কাটা" },
      { shortWord: "heart", shortPhonetic: "/hɑːrt/", shortBn: "হৃদয়", longWord: "hut", longPhonetic: "/hʌt/", longBn: "কুঁড়েঘর" },
      { shortWord: "bard", shortPhonetic: "/bɑːrd/", shortBn: "চারণকবি", longWord: "bud", longPhonetic: "/bʌd/", longBn: "কুঁড়ি" },
      { shortWord: "barn", shortPhonetic: "/bɑːrn/", shortBn: "শস্যগোলা", longWord: "bun", longPhonetic: "/bʌn/", longBn: "বনরুটি" },
      { shortWord: "card", shortPhonetic: "/kɑːrd/", shortBn: "কার্ড", longWord: "mug", longPhonetic: "/mʌɡ/", longBn: "মগ" },
      { shortWord: "start", shortPhonetic: "/stɑːrt/", shortBn: "শুরু করা", longWord: "shut", longPhonetic: "/ʃʌt/", longBn: "বন্ধ করা" },
    ],
  },
};

function PhonicsContrastLab({
  deckId,
  playChime,
  handleSpeak,
}: {
  deckId: string;
  playChime: DomainVisualStageProps["playChime"];
  handleSpeak: DomainVisualStageProps["handleSpeak"];
}) {
  const cfg = VOWEL_LABS[deckId] || VOWEL_LABS["u4l1-middle-sounds-ae-e"];
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [activeSide, setActiveSide] = useState<"left" | "right" | "both">("both");
  const activeRow = cfg.rows[selectedIdx % cfg.rows.length];

  return (
    <div className="flex-1 flex flex-col justify-between gap-2.5 text-xs">
      {/* Contrast Mode Toggle */}
      <div className="grid grid-cols-3 gap-1.5 bg-white/95 shadow-2xs border border-[var(--vs-border)] rounded-xl p-1">
        {(
          [
            { id: "both", label: "Side-by-Side Pairs" },
            { id: "left", label: cfg.leftLabel.split(" ")[0] + " Group" },
            { id: "right", label: cfg.rightLabel.split(" ")[0] + " Group" },
          ] as const
        ).map((m) => (
          <button
            key={m.id}
            type="button"
            onClick={() => {
              setActiveSide(m.id);
              playChime("click");
            }}
            className={`h-7 rounded-lg text-[11px] font-medium transition-colors cursor-pointer ${
              activeSide === m.id
                ? "bg-[var(--vs-tint)] border border-[#38bdf8] text-[#7dd3fc]"
                : "border border-transparent text-slate-600 hover:text-slate-900"
            }`}
          >
            {m.label}
          </button>
        ))}
      </div>

      {/* Pair Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-1.5">
        {cfg.rows.map((row, idx) => {
          const isSel = idx === selectedIdx;
          return (
            <button
              key={row.shortWord}
              type="button"
              onClick={() => {
                setSelectedIdx(idx);
                playChime("click");
                const text =
                  activeSide === "left"
                    ? row.shortWord
                    : activeSide === "right"
                    ? row.longWord
                    : `${row.shortWord}. ${row.longWord}`;
                handleSpeak(text);
              }}
              className={`p-2 rounded-xl border text-left transition-colors cursor-pointer ${
                isSel
                  ? "bg-[var(--vs-tint)] border-[#38bdf8]"
                  : "bg-white/95 shadow-2xs border-[var(--vs-border)] hover:border-slate-200"
              }`}
            >
              <div className="flex items-center justify-between gap-1 text-xs font-medium text-slate-900">
                {activeSide !== "right" && <span>{row.shortWord}</span>}
                {activeSide === "both" && (
                  <span className="text-[#85858b] text-[10px]">vs</span>
                )}
                {activeSide !== "left" && (
                  <span className="text-[#7dd3fc]">{row.longWord}</span>
                )}
              </div>
              <div className="text-[10px] text-[#85858b] mt-0.5 truncate">
                {activeSide !== "right" ? row.shortBn : ""}
                {activeSide === "both" ? " • " : ""}
                {activeSide !== "left" ? row.longBn : ""}
              </div>
            </button>
          );
        })}
      </div>

      {/* Spotlight Pair & Pronunciation */}
      <div className="bg-white/95 shadow-2xs border border-[var(--vs-border)] rounded-xl p-3 space-y-2">
        <div className="grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={() => handleSpeak(activeRow.shortWord)}
            className="p-2 rounded-lg bg-[#F8FAFC] border border-[var(--vs-border)] hover:border-[#38bdf8]/60 text-left flex items-center justify-between transition-colors cursor-pointer"
          >
            <div>
              <div className="text-sm font-medium text-slate-900">
                {activeRow.shortWord}
              </div>
              <div className="text-[11px] text-[#85858b]">
                {activeRow.shortPhonetic} • {activeRow.shortBn}
              </div>
            </div>
            <Volume2 className="w-3.5 h-3.5 text-[#7dd3fc] shrink-0" strokeWidth={1.5} />
          </button>

          <button
            type="button"
            onClick={() => handleSpeak(activeRow.longWord)}
            className="p-2 rounded-lg bg-[#F8FAFC] border border-[var(--vs-border)] hover:border-[#38bdf8]/60 text-left flex items-center justify-between transition-colors cursor-pointer"
          >
            <div>
              <div className="text-sm font-medium text-[#7dd3fc]">
                {activeRow.longWord}
              </div>
              <div className="text-[11px] text-[#85858b]">
                {activeRow.longPhonetic} • {activeRow.longBn}
              </div>
            </div>
            <Volume2 className="w-3.5 h-3.5 text-[#7dd3fc] shrink-0" strokeWidth={1.5} />
          </button>
        </div>

        <div className="bg-[#F8FAFC] border border-[var(--vs-border)] rounded-lg px-2.5 py-1.5 flex items-center justify-between gap-2 text-[11px] text-slate-600">
          <span className="truncate">{cfg.tip}</span>
          <button
            type="button"
            onClick={() => handleSpeak(cfg.extraSentence)}
            className="shrink-0 text-[#7dd3fc] hover:text-slate-900 flex items-center gap-1 cursor-pointer"
          >
            <Volume2 className="w-3.5 h-3.5" strokeWidth={1.5} />
            <span>Sentence</span>
          </button>
        </div>
      </div>
    </div>
  );
}

// =========================================================================
// NUMBERS LAB (U2L2 31-50, U2L6 51-70, U3L6 71-90, U4L5 91-100)
// =========================================================================
const NUMBER_WORDS_BASE: Record<number, string> = {
  31: "Thirty-one", 32: "Thirty-two", 35: "Thirty-five", 38: "Thirty-eight", 40: "Forty", 44: "Forty-four", 47: "Forty-seven", 50: "Fifty",
  51: "Fifty-one", 52: "Fifty-two", 55: "Fifty-five", 59: "Fifty-nine", 60: "Sixty", 63: "Sixty-three", 65: "Sixty-five", 70: "Seventy",
  71: "Seventy-one", 75: "Seventy-five", 78: "Seventy-eight", 80: "Eighty", 83: "Eighty-three", 87: "Eighty-seven", 89: "Eighty-nine", 90: "Ninety",
  91: "Ninety-one", 92: "Ninety-two", 93: "Ninety-three", 95: "Ninety-five", 96: "Ninety-six", 98: "Ninety-eight", 99: "Ninety-nine", 100: "One hundred",
};

const TEEN_TY_PAIRS = [
  { teen: 13, teenWord: "Thirteen", ty: 30, tyWord: "Thirty" },
  { teen: 14, teenWord: "Fourteen", ty: 40, tyWord: "Forty (no u)" },
  { teen: 15, teenWord: "Fifteen", ty: 50, tyWord: "Fifty" },
  { teen: 16, teenWord: "Sixteen", ty: 60, tyWord: "Sixty" },
  { teen: 17, teenWord: "Seventeen", ty: 70, tyWord: "Seventy" },
  { teen: 18, teenWord: "Eighteen", ty: 80, tyWord: "Eighty" },
  { teen: 19, teenWord: "Nineteen", ty: 90, tyWord: "Ninety" },
];

function numberToEnglishWord(n: number): string {
  if (NUMBER_WORDS_BASE[n]) return NUMBER_WORDS_BASE[n];
  if (n === 100) return "One hundred";
  const tensNames: Record<number, string> = {
    3: "Thirty", 4: "Forty", 5: "Fifty", 6: "Sixty", 7: "Seventy", 8: "Eighty", 9: "Ninety",
  };
  const onesNames = ["", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine"];
  const t = Math.floor(n / 10);
  const o = n % 10;
  return o === 0 ? tensNames[t] || String(n) : `${tensNames[t]}-${onesNames[o]}`;
}

function NumbersStudioLab({
  deckId,
  playChime,
  handleSpeak,
}: {
  deckId: string;
  playChime: DomainVisualStageProps["playChime"];
  handleSpeak: DomainVisualStageProps["handleSpeak"];
}) {
  const range =
    deckId === "u2l2-numbers-31-50"
      ? { min: 31, max: 50, picks: [31, 35, 38, 40, 44, 47, 49, 50], note: "Notice spelling: 'Forty' has NO 'u' (unlike four). Count in tens & ones." }
      : deckId === "u2l6-numbers-51-70"
      ? { min: 51, max: 70, picks: [51, 52, 59, 60, 63, 65, 68, 70], note: "Even numbers end in 0, 2, 4, 6, 8. Odd numbers end in 1, 3, 5, 7, 9." }
      : deckId === "u3l6-numbers-71-90"
      ? { min: 71, max: 90, picks: [71, 75, 78, 80, 83, 87, 89, 90], note: "75 pens, 83 pencils, 90 markers — check Previous (-1) and Next (+1) neighbours." }
      : { min: 91, max: 100, picks: [91, 92, 95, 96, 97, 98, 99, 100], note: "91–100 counting + comparing -teen (13–19) vs -ty (30–90) stress." };

  const [selectedNum, setSelectedNum] = useState(range.picks[0]);
  const [parityFilter, setParityFilter] = useState<"all" | "even" | "odd">("all");
  const [showTeenTy, setShowTeenTy] = useState(false);

  const visiblePicks = range.picks.filter((n) => {
    if (parityFilter === "even") return n % 2 === 0;
    if (parityFilter === "odd") return n % 2 !== 0;
    return true;
  });

  const tens = Math.floor(selectedNum / 10);
  const ones = selectedNum % 10;
  const isEven = selectedNum % 2 === 0;

  return (
    <div className="flex-1 flex flex-col justify-between gap-2.5 text-xs">
      {/* Top Filter Row */}
      <div className="flex flex-wrap items-center justify-between gap-1.5">
        <div className="flex items-center gap-1 bg-white/95 shadow-2xs border border-[var(--vs-border)] rounded-lg p-0.5">
          {(["all", "even", "odd"] as const).map((p) => (
            <button
              key={p}
              type="button"
              onClick={() => {
                setParityFilter(p);
                setShowTeenTy(false);
                playChime("click");
              }}
              className={`h-6 px-2 rounded-md text-[11px] font-medium transition-colors cursor-pointer ${
                !showTeenTy && parityFilter === p
                  ? "bg-[var(--vs-tint)] border border-[#38bdf8] text-[#7dd3fc]"
                  : "border border-transparent text-slate-600"
              }`}
            >
              {p === "all" ? `All (${range.min}-${range.max})` : p === "even" ? "Even (জোড়)" : "Odd (বিজোড়)"}
            </button>
          ))}
        </div>

        {deckId === "u4l5-numbers-91-100" && (
          <button
            type="button"
            onClick={() => {
              setShowTeenTy((v) => !v);
              playChime("click");
            }}
            className={`h-7 px-2.5 rounded-lg border text-[11px] font-medium transition-colors cursor-pointer ${
              showTeenTy
                ? "bg-[var(--vs-tint)] border-[#38bdf8] text-[#7dd3fc]"
                : "bg-white/95 shadow-2xs border-[var(--vs-border)] text-slate-600"
            }`}
          >
            -teen vs -ty Explorer
          </button>
        )}
      </div>

      {showTeenTy && deckId === "u4l5-numbers-91-100" ? (
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
          {TEEN_TY_PAIRS.map((pair) => (
            <button
              key={pair.teen}
              type="button"
              onClick={() => {
                playChime("click");
                handleSpeak(`${pair.teen}, ${pair.teenWord}. ${pair.ty}, ${pair.tyWord.replace(" (no u)", "")}`);
              }}
              className="p-2 rounded-xl bg-white/95 shadow-2xs border border-[var(--vs-border)] hover:border-[#38bdf8] text-left transition-colors cursor-pointer"
            >
              <div className="text-xs font-medium text-slate-900 tabular-nums">
                {pair.teen} / <span className="text-[#7dd3fc]">{pair.ty}</span>
              </div>
              <div className="text-[10px] text-[#85858b] mt-0.5 truncate">
                {pair.teenWord} / {pair.tyWord}
              </div>
            </button>
          ))}
        </div>
      ) : (
        <>
          {/* Number Chips */}
          <div className="grid grid-cols-4 gap-1.5">
            {visiblePicks.map((n) => (
              <button
                key={n}
                type="button"
                onClick={() => {
                  setSelectedNum(n);
                  playChime("click");
                  handleSpeak(`${n}. ${numberToEnglishWord(n)}`);
                }}
                className={`h-9 rounded-xl border font-medium tabular-nums transition-colors cursor-pointer ${
                  selectedNum === n
                    ? "bg-[var(--vs-tint)] border-[#38bdf8] text-[#7dd3fc]"
                    : "bg-white/95 shadow-2xs border-[var(--vs-border)] text-slate-900 hover:border-white/[0.2]"
                }`}
              >
                {n}
              </button>
            ))}
          </div>

          {/* Place-Value & Neighbor Card */}
          <div className="bg-white/95 shadow-2xs border border-[var(--vs-border)] rounded-xl p-3 space-y-2">
            <div className="flex items-center justify-between gap-2">
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-lg font-semibold text-slate-900 tabular-nums">
                    {selectedNum}
                  </span>
                  <span className="text-xs font-medium text-[#7dd3fc]">
                    {numberToEnglishWord(selectedNum)}
                  </span>
                </div>
                <div className="text-[11px] text-[#85858b] tabular-nums mt-0.5">
                  {selectedNum === 100 ? "10 tens (1 hundred)" : `${tens} tens + ${ones} ones`} •{" "}
                  {isEven ? "Even (জোড়)" : "Odd (বিজোড়)"}
                </div>
              </div>

              <div className="flex items-center gap-1 shrink-0">
                <button
                  type="button"
                  onClick={() => {
                    const prev = Math.max(1, selectedNum - 1);
                    setSelectedNum(prev);
                    playChime("click");
                    handleSpeak(`${prev}. ${numberToEnglishWord(prev)}`);
                  }}
                  className="h-7 px-2 rounded-lg bg-[#F8FAFC] border border-[var(--vs-border)] text-[11px] text-slate-600 hover:text-slate-900 tabular-nums cursor-pointer"
                >
                  Prev ({selectedNum - 1})
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const next = Math.min(100, selectedNum + 1);
                    setSelectedNum(next);
                    playChime("click");
                    handleSpeak(`${next}. ${numberToEnglishWord(next)}`);
                  }}
                  className="h-7 px-2 rounded-lg bg-[#F8FAFC] border border-[var(--vs-border)] text-[11px] text-slate-600 hover:text-slate-900 tabular-nums cursor-pointer"
                >
                  Next ({Math.min(100, selectedNum + 1)})
                </button>
              </div>
            </div>

            <div className="bg-[#F8FAFC] border border-[var(--vs-border)] rounded-lg px-2.5 py-1.5 text-[11px] text-slate-600">
              {range.note}
            </div>
          </div>
        </>
      )}
    </div>
  );
}

// =========================================================================
// RAINBOW & CLEANLINESS & RHYME/DIALOGUE INTERACTIVE LABS
// =========================================================================
const RAINBOW_COLOURS = [
  { name: "Red", bn: "লাল", hex: "#ef4444", line: "Red and yellow and pink... Wait, our book uses Indigo and Violet." },
  { name: "Orange", bn: "কমলা", hex: "#f97316", line: "Orange is bright between red and yellow." },
  { name: "Yellow", bn: "হলুদ", hex: "#eab308", line: "Yellow shines warm like sunlight." },
  { name: "Green", bn: "সবুজ", hex: "#22c55e", line: "Green sits right in the middle of the rainbow." },
  { name: "Blue", bn: "নীল", hex: "#3b82f6", line: "Blue stretches wide like the clear sky." },
  { name: "Indigo", bn: "গাঢ় নীল / আসমানি", hex: "#4f46e5", line: "Indigo replaces pink in the true 7-colour prism spectrum." },
  { name: "Violet", bn: "বেগুনি", hex: "#a855f7", line: "Violet finishes the arc instead of purple (p. 108 note)." },
];

function RainbowLab({
  playChime,
  handleSpeak,
}: {
  playChime: DomainVisualStageProps["playChime"];
  handleSpeak: DomainVisualStageProps["handleSpeak"];
}) {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [canVerb, setCanVerb] = useState("sing a rainbow");
  const active = RAINBOW_COLOURS[selectedIdx];

  return (
    <div className="flex-1 flex flex-col justify-between gap-2.5 text-xs">
      {/* 7 Swatches */}
      <div className="grid grid-cols-4 sm:grid-cols-7 gap-1.5">
        {RAINBOW_COLOURS.map((c, idx) => (
          <button
            key={c.name}
            type="button"
            onClick={() => {
              setSelectedIdx(idx);
              playChime("click");
              handleSpeak(`${c.name}. I can see ${c.name.toLowerCase()}.`);
            }}
            className={`p-1.5 rounded-xl border flex flex-col items-center gap-1 transition-colors cursor-pointer ${
              selectedIdx === idx
                ? "bg-[var(--vs-tint)] border-[#38bdf8]"
                : "bg-white/95 shadow-2xs border-[var(--vs-border)] hover:border-white/[0.2]"
            }`}
          >
            <span
              className="w-5 h-5 rounded-full border border-white/20"
              style={{ backgroundColor: c.hex }}
            />
            <span className="text-[10px] font-medium text-slate-900 truncate max-w-full">
              {c.name}
            </span>
          </button>
        ))}
      </div>

      {/* Selected Colour Inspector */}
      <div className="bg-white/95 shadow-2xs border border-[var(--vs-border)] rounded-xl p-3 space-y-2">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span
              className="w-4 h-4 rounded-md shrink-0"
              style={{ backgroundColor: active.hex }}
            />
            <span className="text-sm font-medium text-slate-900">
              {active.name} ({active.bn})
            </span>
          </div>
          <button
            type="button"
            onClick={() => handleSpeak("Red and yellow and indigo and green, violet and orange and blue. I can sing a rainbow.")}
            className="h-7 px-2.5 rounded-lg bg-[var(--vs-tint)] border border-[var(--vs-border)] text-[11px] text-[#7dd3fc] flex items-center gap-1 cursor-pointer"
          >
            <Palette className="w-3.5 h-3.5" strokeWidth={1.5} />
            <span>Sing Verse</span>
          </button>
        </div>
        <p className="text-[11px] text-slate-600">{active.line}</p>

        {/* Modal 'Can' Builder */}
        <div className="bg-[#F8FAFC] border border-[var(--vs-border)] rounded-lg p-2 flex flex-wrap items-center justify-between gap-2">
          <span className="text-[11px] text-slate-900">
            Ability (&apos;Can&apos;):{" "}
            <strong className="text-[#7dd3fc]">I can {canVerb}.</strong>
          </span>
          <div className="flex items-center gap-1">
            {["sing a rainbow", "listen with my ears", "see with my eyes"].map((v) => (
              <button
                key={v}
                type="button"
                onClick={() => {
                  setCanVerb(v);
                  playChime("click");
                  handleSpeak(`I can ${v}.`);
                }}
                className={`h-6 px-2 rounded border text-[10px] cursor-pointer ${
                  canVerb === v
                    ? "bg-[var(--vs-tint)] border-[#38bdf8] text-[#7dd3fc]"
                    : "bg-white/95 shadow-2xs border-[var(--vs-border)] text-slate-600"
                }`}
              >
                {v.split(" ")[0]}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// =========================================================================
// HYGIENE HANDWASHING SORTER (U6L3)
// =========================================================================
function HandwashingLab({
  playChime,
  handleSpeak,
}: {
  playChime: DomainVisualStageProps["playChime"];
  handleSpeak: DomainVisualStageProps["handleSpeak"];
}) {
  const [filter, setFilter] = useState<"before_after" | "after_only">("before_after");
  const situations = [
    { label: "Eating food (খাবার খাওয়া)", cat: "before_after", rule: "Wash hands BEFORE and AFTER eating food." },
    { label: "Touching nose, mouth & eyes", cat: "before_after", rule: "Wash hands BEFORE and AFTER touching nose, mouth or eyes." },
    { label: "Touching a wound (ক্ষতস্থান)", cat: "before_after", rule: "Wash hands BEFORE and AFTER touching a wound." },
    { label: "Using the toilet (টয়লেট ব্যবহার)", cat: "after_only", rule: "Always wash hands with soap AFTER using the toilet." },
    { label: "Coughing, sneezing & garbage", cat: "after_only", rule: "Wash hands AFTER coughing, sneezing or handling garbage." },
    { label: "Playing outside & touching pets", cat: "after_only", rule: "Wash hands AFTER playing outside or touching an animal." },
  ] as const;

  return (
    <div className="flex-1 flex flex-col justify-between gap-2.5 text-xs">
      <div className="grid grid-cols-2 gap-1.5 bg-white/95 shadow-2xs border border-[var(--vs-border)] rounded-xl p-1">
        <button
          type="button"
          onClick={() => {
            setFilter("before_after");
            playChime("click");
          }}
          className={`h-8 rounded-lg text-[11px] font-medium transition-colors cursor-pointer ${
            filter === "before_after"
              ? "bg-[var(--vs-tint)] border border-[#38bdf8] text-[#7dd3fc]"
              : "border border-transparent text-slate-600"
          }`}
        >
          Before &amp; After (আগে ও পরে)
        </button>
        <button
          type="button"
          onClick={() => {
            setFilter("after_only");
            playChime("click");
          }}
          className={`h-8 rounded-lg text-[11px] font-medium transition-colors cursor-pointer ${
            filter === "after_only"
              ? "bg-[var(--vs-tint)] border border-[#38bdf8] text-[#7dd3fc]"
              : "border border-transparent text-slate-600"
          }`}
        >
          After Activity (কাজের পরে)
        </button>
      </div>

      <div className="space-y-1.5">
        {situations
          .filter((s) => s.cat === filter)
          .map((s) => (
            <button
              key={s.label}
              type="button"
              onClick={() => {
                playChime("correct");
                handleSpeak(s.rule);
              }}
              className="w-full p-2.5 rounded-xl bg-white/95 shadow-2xs border border-[var(--vs-border)] hover:border-[#38bdf8] text-left flex items-center justify-between gap-2 transition-colors cursor-pointer"
            >
              <div>
                <div className="text-xs font-medium text-slate-900">{s.label}</div>
                <div className="text-[11px] text-[#85858b] mt-0.5">{s.rule}</div>
              </div>
              <Droplets className="w-4 h-4 text-[#7dd3fc] shrink-0" strokeWidth={1.5} />
            </button>
          ))}
      </div>
    </div>
  );
}

// =========================================================================
// GENERAL BESPOKE TOPIC CARDS FOR REMAINING 7 UNITS (U2L1, U2L4, U3L1, U3L3, U3L5, U4L3, U5L5)
// =========================================================================
interface EnglishCardPoint {
  badge: string;
  title: string;
  english: string;
  banglaNote: string;
}

const ENGLISH_INTERACTIVE_TOPICS: Record<string, EnglishCardPoint[]> = {
  "u2l1-talking-with-friends": [
    { badge: "Dialogue 1", title: "Inviting to Play", english: "Would you like to play with me? Wait, I'll come soon.", banglaNote: "রিশাত ও সুজানা: ভদ্রভাবে খেলার আমন্ত্রণ জানানো।" },
    { badge: "Dialogue 2", title: "Welcoming New Friends", english: "Hi. I'm Faria, a student of Class 3. We live near this school.", banglaNote: "ফারিয়া ও ফারজানা: নতুন বন্ধুর সাথে পরিচয় ও পরিবার নিয়ে কথা।" },
    { badge: "Grammar", title: "Polite Invitation Pattern", english: "Would you like to + [verb] + with me?", banglaNote: "বয়সে সমান বা ছোট-বড় সবাইকে ভদ্রভাবে ডাকতে ব্যবহৃত হয়।" },
    { badge: "Reply", title: "Warm Acceptance", english: "Yes, I would love to play. Nice to meet you.", banglaNote: "বন্ধুত্বপূর্ণ উত্তর দিয়ে খেলা ও আড্ডায় যোগ দেওয়া।" },
  ],
  "u2l4-happy-house": [
    { badge: "Part 1", title: "Roof & Chimney", english: "Here's a roof. It is on top of the happy house.", banglaNote: "Roof (ছাদ): ঘরকে রোদ ও বৃষ্টি থেকে রক্ষা করে।" },
    { badge: "Part 2", title: "Window & Door", english: "Here's a window and a door. Welcome inside.", banglaNote: "Window (জানালা) আলো-বাতাস দেয়; Door (দরজা) প্রবেশপথ।" },
    { badge: "Contractions", title: "It's / Here's", english: "It's = It is. Here's = Here is. It's a happy house for you and me.", banglaNote: "Apostrophe (') দিয়ে দুটি শব্দ সংক্ষিপ্ত করা হয়েছে।" },
    { badge: "Pronouns", title: "you, me, it", english: "It's a house for you and me. I love it.", banglaNote: "বিশেষ্য পদের পরিবর্তে সর্বনাম you, me, it ব্যবহৃত হয়।" },
  ],
  "u3l1-simple-commands": [
    { badge: "Posture", title: "Attention Position", english: "Stand upright. Keep your heels together, toes apart, arms straight down.", banglaNote: "সোজা হয়ে দাঁড়ানো, গোড়ালি একসাথে ও হাত পাশে নামানো।" },
    { badge: "Breathing", title: "Breathing Exercise", english: "Breathe in slowly through your nose and breathe out gently.", banglaNote: "ধীরে শ্বাস নেওয়া ও ছাড়া—মন ও শরীর শান্ত রাখে।" },
    { badge: "Ex 1 & 2", title: "Hands Straight & Neck Turn", english: "Raise hands sideways. Touch shoulders, then turn head left and right.", banglaNote: "ব্যায়াম ১ ও ২: হাত দু'পাশে তোলা ও ঘাড় ঘোরানো।" },
    { badge: "Ex 3", title: "Hands on Waist", english: "Place hands on your waist and stand balanced with classmates.", banglaNote: "ব্যায়াম ৩: কোমরে হাত রেখে সঠিক ভঙ্গিতে দাঁড়ানো।" },
  ],
  "u3l3-hello-hello": [
    { badge: "Stanza 1", title: "Hello Action Commands", english: "Hello, hello. Turn around. Touch the ground.", banglaNote: "আসরে ঘুরে দাঁড়ানো ও মাটি ছুঁয়ে নড়াচড়া করা।" },
    { badge: "Stanza 2", title: "Clap & Stamp", english: "Stretch up high, touch your toes, clap your hands, stamp your feet.", banglaNote: "উপরে হাত তোলা, পায়ের আঙুল ছোঁয়া, হাততালি ও পা ঠোকা।" },
    { badge: "Polite Pattern", title: "Can you + verb + please?", english: "Can you open the window, please? Can you pass me the book, please?", banglaNote: "দৈনন্দিন ভদ্র অনুরোধ গঠনের সহজ নিয়ম।" },
    { badge: "Pair Practice", title: "Classroom Requests", english: "Can you help me carry this bag, please? Yes, of course.", banglaNote: "বন্ধু বা শিক্ষকের সাহায্য চাওয়ার আদর্শ বাক্য।" },
  ],
  "u3l5-making-requests": [
    { badge: "Picture 1", title: "Orange Juice Request", english: "Could I have a glass of orange juice, please? Sure, here you go.", banglaNote: "পানীয় বা খাবার চাওয়ার ভদ্র রীতি।" },
    { badge: "Picture 2", title: "Pencil & Library Book", english: "May I borrow your pencil? Sorry, I am writing with it right now.", banglaNote: "সম্মতি ও ভদ্রভাবে অপারগতা প্রকাশ করা ('Sorry...')।" },
    { badge: "Picture 3", title: "Zainul Park Directions", english: "Excuse me, could you tell me the way to Zainul Park?", banglaNote: "অচেনা জায়গার পথ জিজ্ঞেস করতে 'Excuse me' দিয়ে শুরু।" },
    { badge: "5 Responses", title: "Polite Accept & Decline", english: "Sure / Certainly / Of course / Here you are / I am sorry, I cannot.", banglaNote: "পৃ. ৪৪–৪৫ অনুসারে ৫টি যথাযথ উত্তর।" },
  ],
  "u4l3-row-your-boat": [
    { badge: "Stanza 1", title: "Stream & Dream", english: "Row, row, row your boat, gently down the stream. Merrily, merrily, life is but a dream.", banglaNote: "Gently (ধীরে), Stream (ছোট স্রোত), Merrily (আনন্দে)।" },
    { badge: "Stanza 2", title: "River & Crocodile", english: "Row, row, row your boat, gently down the river. If you see a crocodile, don't forget to shriek.", banglaNote: "Shriek = ভয়ে বা উত্তেজনায় চিৎকার করা।" },
    { badge: "Stanza 3", title: "Sea & Polar Bear", english: "Row, row, row your boat, gently out to sea. If you see a polar bear, shiver at your knee.", banglaNote: "Shiver = ঠান্ডা বা ভয়ে কাঁপা।" },
    { badge: "Stanza 4", title: "Shore & Lion", english: "Row, row, row your boat, gently to the shore. If you see a lion, don't forget to roar.", banglaNote: "Shore (তীর), Roar (সিংহের গর্জন)।" },
  ],
  "u5l5-rain-rain-go-away": [
    { badge: "Chorus", title: "Rain Rain Go Away", english: "Rain, rain, go away. Come again another day.", banglaNote: "১৭শ শতকের জনপ্রিয় ছড়া—আজ খেলব, বৃষ্টি অন্য দিন এসো।" },
    { badge: "Parents", title: "Daddy & Mommy", english: "Our daddy wants to play. Sweet mommy wants to play.", banglaNote: "'Wants' ক্রিয়ায় 's' যুক্ত (3rd person singular)।" },
    { badge: "Siblings", title: "Brother, Sister & Baby", english: "Dear brother, lovely sister and little baby want to play.", banglaNote: "পরিবারের ছোট-বড় সবার খেলার আনন্দ।" },
    { badge: "All Together", title: "All the Family", english: "All the family wants to play. Rain, rain, go away.", banglaNote: "পরিবারের সবাই মিলে আনন্দে সময় কাটানো।" },
  ],
};

function GeneralEnglishTopicLab({
  deckId,
  playChime,
  handleSpeak,
}: {
  deckId: string;
  playChime: DomainVisualStageProps["playChime"];
  handleSpeak: DomainVisualStageProps["handleSpeak"];
}) {
  const cards = ENGLISH_INTERACTIVE_TOPICS[deckId] || ENGLISH_INTERACTIVE_TOPICS["u2l1-talking-with-friends"];
  const [idx, setIdx] = useState(0);
  const [checked, setChecked] = useState<number[]>([0]);
  const current = cards[idx % cards.length];

  return (
    <div className="flex-1 flex flex-col justify-between gap-2.5 text-xs">
      <div className="flex items-center justify-between text-[11px] text-slate-600">
        <span>Tap any card to hear authentic textbook sentences</span>
        <span className="tabular-nums text-[#85858b]">
          Explored {checked.length} / {cards.length}
        </span>
      </div>

      <div className="grid grid-cols-2 gap-1.5">
        {cards.map((c, i) => (
          <button
            key={c.title}
            type="button"
            onClick={() => {
              setIdx(i);
              setChecked((prev) => (prev.includes(i) ? prev : [...prev, i]));
              playChime("click");
              handleSpeak(c.english);
            }}
            className={`p-2 rounded-xl border text-left transition-colors cursor-pointer ${
              i === idx
                ? "bg-[var(--vs-tint)] border-[#38bdf8]"
                : "bg-white/95 shadow-2xs border-[var(--vs-border)] hover:border-white/[0.2]"
            }`}
          >
            <div className="flex items-center justify-between gap-1">
              <span className="text-[10px] font-medium text-[#7dd3fc]">{c.badge}</span>
              {checked.includes(i) && (
                <CheckCircle2 className="w-3.5 h-3.5 text-[#38bdf8]" strokeWidth={1.5} />
              )}
            </div>
            <div className="text-xs font-medium text-slate-900 truncate mt-0.5">
              {c.title}
            </div>
          </button>
        ))}
      </div>

      <div className="bg-white/95 shadow-2xs border border-[var(--vs-border)] rounded-xl p-3 space-y-1.5">
        <div className="flex items-start justify-between gap-2">
          <div>
            <div className="text-[11px] font-medium text-[#7dd3fc]">
              {current.badge} • {current.title}
            </div>
            <p className="text-sm font-medium text-slate-900 mt-1 leading-relaxed">
              {current.english}
            </p>
          </div>
          <button
            type="button"
            onClick={() => handleSpeak(current.english)}
            className="h-7 px-2.5 rounded-lg bg-[var(--vs-tint)] border border-[var(--vs-border)] text-[11px] text-[#7dd3fc] flex items-center gap-1 cursor-pointer shrink-0"
          >
            <Volume2 className="w-3.5 h-3.5" strokeWidth={1.5} />
            <span>Speak</span>
          </button>
        </div>
        <div className="bg-[#F8FAFC] border border-[var(--vs-border)] rounded-lg px-2.5 py-1.5 text-[11px] text-slate-600">
          {current.banglaNote}
        </div>
      </div>
    </div>
  );
}

// =========================================================================
// MAIN CLASS 3 ENGLISH 2026 VISUAL STAGE HOST (ALL 16 GAP LESSONS)
// =========================================================================
export default function Class3English2026VisualStage({
  deckId,
  slideId,
  deck,
  playChime,
  handleSpeak,
  isFullTheater,
}: DomainVisualStageProps) {
  const [view, setView] = useState<EngStageView>("lab");
  const [vocabIdx, setVocabIdx] = useState(0);
  const [resetKey, setResetKey] = useState(0);

  const vocabList = useMemo(() => {
    const found = deck.slides.find((s) => s.content?.vocabulary?.length);
    return found?.content?.vocabulary || [];
  }, [deck]);

  const dialogueList = useMemo(() => {
    const found = deck.slides.find((s) => s.content?.dialogue?.length);
    if (found?.content?.dialogue?.length) return found.content.dialogue;
    const readingLines = deck.slides[1]?.content?.englishText || [];
    const patternLines = deck.slides[3]?.content?.englishText || [];
    return [...readingLines, ...patternLines].slice(0, 6).map((text, idx) => ({
      speaker: idx < readingLines.length ? `Line ${idx + 1}` : `Pattern ${idx - readingLines.length + 1}`,
      team: "Class 3",
      text,
      avatar: "",
    }));
  }, [deck]);

  const activeWord =
    vocabList.length > 0 ? vocabList[vocabIdx % vocabList.length] : null;

  const isPhonics =
    deckId === "u4l1-middle-sounds-ae-e" ||
    deckId === "u4l2-middle-sounds-i" ||
    deckId === "u4l4-middle-sounds-a-u";

  const isNumbers =
    deckId === "u2l2-numbers-31-50" ||
    deckId === "u2l6-numbers-51-70" ||
    deckId === "u3l6-numbers-71-90" ||
    deckId === "u4l5-numbers-91-100";

  const HeaderIcon = isPhonics
    ? Languages
    : deckId === "u7l4-sing-a-rainbow"
    ? Palette
    : deckId === "u6l3-when-to-wash-hands"
    ? Droplets
    : deckId === "u2l4-happy-house"
    ? Home
    : Activity;

  const renderSpecializedLab = () => {
    if (isPhonics) {
      return <PhonicsContrastLab deckId={deckId} playChime={playChime} handleSpeak={handleSpeak} />;
    }
    if (isNumbers) {
      return <NumbersStudioLab deckId={deckId} playChime={playChime} handleSpeak={handleSpeak} />;
    }
    if (deckId === "u7l4-sing-a-rainbow") {
      return <RainbowLab playChime={playChime} handleSpeak={handleSpeak} />;
    }
    if (deckId === "u6l3-when-to-wash-hands") {
      return <HandwashingLab playChime={playChime} handleSpeak={handleSpeak} />;
    }
    return <GeneralEnglishTopicLab deckId={deckId} playChime={playChime} handleSpeak={handleSpeak} />;
  };

  return (
    <div
      key={`${deckId}-${resetKey}`}
      className={`w-full vs-storybook-canvas border border-[var(--vs-border)] rounded-2xl p-4 flex flex-col justify-between gap-3 ${
        isFullTheater ? "min-h-[385px]" : "min-h-[345px]"
      }`}
    >
      {/* Top Bar */}
      <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-[var(--vs-border)]">
        <div className="flex items-center gap-2 min-w-0">
          <div className="w-7 h-7 rounded-lg bg-[var(--vs-tint)] border border-[var(--vs-border)] flex items-center justify-center shrink-0">
            <HeaderIcon className="w-4 h-4 text-[#38bdf8]" strokeWidth={1.5} />
          </div>
          <div className="min-w-0">
            <div className="text-xs font-medium text-slate-900 truncate">
              {deck.lesson} — English Studio
            </div>
            <div className="text-[11px] text-[#85858b] tabular-nums">
              {unitBadgeText(deckId)} • Slide {toBnDigits(slideId)} /{" "}
              {toBnDigits(deck.totalSlides)}
            </div>
          </div>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={() => {
              playChime("click");
              handleSpeak(`${deck.lesson}. ${deck.topic}`);
            }}
            title="Listen to lesson summary"
            className="h-7 px-2.5 rounded-lg bg-white/95 shadow-2xs border border-[var(--vs-border)] text-[11px] text-slate-900 hover:bg-[var(--vs-tint)] flex items-center gap-1 transition-colors cursor-pointer"
          >
            <Volume2 className="w-3.5 h-3.5 text-[#7dd3fc]" strokeWidth={1.5} />
            <span className="hidden sm:inline">Listen</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setView("lab");
              setVocabIdx(0);
              setResetKey((k) => k + 1);
              playChime("click");
            }}
            title="Reset studio"
            className="h-7 px-2 rounded-lg bg-white/95 shadow-2xs border border-[var(--vs-border)] text-[11px] text-slate-600 hover:text-slate-900 hover:bg-[var(--vs-tint)] flex items-center gap-1 transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" strokeWidth={1.5} />
          </button>
        </div>
      </div>

      {/* Mode Bar */}
      <div className="grid grid-cols-3 gap-1.5 bg-white/95 shadow-2xs border border-[var(--vs-border)] rounded-xl p-1">
        <button
          type="button"
          onClick={() => {
            setView("lab");
            playChime("click");
          }}
          className={`h-8 rounded-lg px-2 text-xs font-medium flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${
            view === "lab"
              ? "bg-[var(--vs-tint)] border border-[#38bdf8] text-[#7dd3fc]"
              : "border border-transparent text-slate-600 hover:text-slate-900"
          }`}
        >
          <Layers className="w-3.5 h-3.5 shrink-0" strokeWidth={1.5} />
          <span className="truncate">Interactive Lab</span>
        </button>

        <button
          type="button"
          onClick={() => {
            setView("vocab");
            playChime("click");
          }}
          className={`h-8 rounded-lg px-2 text-xs font-medium flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${
            view === "vocab"
              ? "bg-[var(--vs-tint)] border border-[#38bdf8] text-[#7dd3fc]"
              : "border border-transparent text-slate-600 hover:text-slate-900"
          }`}
        >
          <BookOpen className="w-3.5 h-3.5 shrink-0" strokeWidth={1.5} />
          <span className="truncate">Key Words</span>
        </button>

        <button
          type="button"
          onClick={() => {
            setView("dialogue");
            playChime("click");
          }}
          className={`h-8 rounded-lg px-2 text-xs font-medium flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${
            view === "dialogue"
              ? "bg-[var(--vs-tint)] border border-[#38bdf8] text-[#7dd3fc]"
              : "border border-transparent text-slate-600 hover:text-slate-900"
          }`}
        >
          <MessageSquare className="w-3.5 h-3.5 shrink-0" strokeWidth={1.5} />
          <span className="truncate">Practice Lines</span>
        </button>
      </div>

      {/* BODY */}
      {view === "lab" && renderSpecializedLab()}

      {view === "vocab" && (
        <div className="flex-1 flex flex-col justify-between gap-2.5 text-xs">
          {vocabList.length > 0 && (
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {vocabList.map((w, i) => (
                <button
                  key={w.word}
                  type="button"
                  onClick={() => {
                    setVocabIdx(i);
                    playChime("click");
                    handleSpeak(w.word);
                  }}
                  className={`p-2 rounded-xl border text-left transition-colors cursor-pointer min-w-0 ${
                    i === vocabIdx % vocabList.length
                      ? "bg-[var(--vs-tint)] border-[#38bdf8] text-[#7dd3fc]"
                      : "bg-white/95 shadow-2xs border-[var(--vs-border)] text-slate-600 hover:text-slate-900"
                  }`}
                >
                  <div className="text-[10px] text-[#85858b] truncate">
                    {w.phonetic || w.partOfSpeech}
                  </div>
                  <div className="text-xs font-medium text-slate-900 truncate mt-0.5">
                    {w.word}
                  </div>
                </button>
              ))}
            </div>
          )}

          {activeWord && (
            <div className="bg-white/95 shadow-2xs border border-[var(--vs-border)] rounded-xl p-3 space-y-2">
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <div className="text-sm font-medium text-slate-900">
                    {activeWord.word}
                  </div>
                  <div className="text-[11px] text-[#7dd3fc] mt-0.5">
                    {activeWord.syllables.join(" · ")} • {activeWord.phonetic}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    handleSpeak(`${activeWord.word}. ${activeWord.example}`)
                  }
                  className="h-7 px-2.5 rounded-lg bg-[var(--vs-tint)] border border-[var(--vs-border)] text-[11px] text-slate-900 hover:border-white/[0.2] flex items-center gap-1 cursor-pointer shrink-0"
                >
                  <Volume2 className="w-3.5 h-3.5" strokeWidth={1.5} />
                  <span>Speak</span>
                </button>
              </div>
              <p className="text-xs text-slate-900">{activeWord.meaning}</p>
              <div className="bg-[#F8FAFC] border border-[var(--vs-border)] rounded-lg px-2.5 py-2 text-[11px] text-slate-600">
                Example: {activeWord.example}
              </div>
            </div>
          )}
        </div>
      )}

      {view === "dialogue" && (
        <div className="flex-1 flex flex-col justify-between gap-2 text-xs">
          <div className="space-y-2 max-h-[205px] overflow-y-auto pr-1">
            {dialogueList.map((line, i) => (
              <div
                key={`${line.speaker}-${i}`}
                className="p-2.5 rounded-xl bg-white/95 shadow-2xs border border-[var(--vs-border)] flex items-start justify-between gap-2"
              >
                <div className="flex items-start gap-2.5 min-w-0">
                  <div className="w-6 h-6 rounded-lg bg-[#38bdf8]/15 text-[#7dd3fc] flex items-center justify-center text-[11px] font-medium shrink-0">
                    {line.speaker.slice(0, 1)}
                  </div>
                  <div className="min-w-0">
                    <span className="text-[11px] font-medium block text-[#7dd3fc]">
                      {line.speaker}
                    </span>
                    <p className="text-xs text-slate-900 leading-relaxed mt-0.5">
                      {line.text}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => handleSpeak(line.text)}
                  title="Listen"
                  className="h-9 w-9 sm:h-7 sm:w-7 rounded-lg bg-[var(--vs-tint)] border border-[var(--vs-border)] text-slate-900 hover:border-white/[0.2] flex items-center justify-center shrink-0 cursor-pointer"
                >
                  <Volume2 className="w-3.5 h-3.5" strokeWidth={1.5} />
                </button>
              </div>
            ))}
          </div>

          <div className="p-2.5 rounded-xl bg-white/95 shadow-2xs border border-[var(--vs-border)] text-[11px] text-slate-600 flex items-start gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-[#38bdf8] shrink-0 mt-0.5" strokeWidth={1.5} />
            <span>{deck.slides[0]?.teacherNotes || deck.topic}</span>
          </div>
        </div>
      )}

      {/* Footer */}
      <div className="pt-2 border-t border-[var(--vs-border)] flex items-center justify-between gap-2 text-[11px] text-[#85858b]">
        <span className="truncate">{deck.unit}</span>
        <span className="flex items-center gap-1 text-[#7dd3fc] shrink-0">
          <BookOpen className="w-3.5 h-3.5" strokeWidth={1.5} />
          NCTB 2026 English For Today
        </span>
      </div>
    </div>
  );
}
