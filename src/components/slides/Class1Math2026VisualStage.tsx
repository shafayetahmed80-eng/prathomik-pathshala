"use client";

import { useState } from "react";
import {
  Calculator,
  ClipboardList,
  Coins,
  Compass,
  Grid,
  Layers,
  MessageSquare,
  RotateCcw,
  Scale,
  Volume2,
} from "lucide-react";
import type { DomainVisualStageProps } from "./BanglaSahityaVisualStage";
import { toBnDigits } from "@/utils/bnDigits";

type MathTab = "lab" | "formula" | "dialogue";

function BalanceScaleSvg({ leftWeight, rightWeight }: { leftWeight: number; rightWeight: number }) {
  const tilt = Math.max(-14, Math.min(14, (rightWeight - leftWeight) * 2.5));
  return (
    <svg width="160" height="86" viewBox="0 0 160 86" className="shrink-0">
      <line x1="80" y1="16" x2="80" y2="74" stroke="#475569" strokeWidth="3" />
      <rect x="55" y="72" width="50" height="6" rx="3" fill="#eab308" />
      <g transform={`rotate(${tilt} 80 26)`}>
        <line x1="28" y1="26" x2="132" y2="26" stroke="#1E293B" strokeWidth="2.5" strokeLinecap="round" />
        <circle cx="28" cy="26" r="3" fill="#eab308" />
        <circle cx="132" cy="26" r="3" fill="#eab308" />
        <rect x="16" y="42" width="24" height="10" rx="3" fill="#38bdf8" fillOpacity="0.25" stroke="#38bdf8" />
        <rect x="120" y="42" width="24" height="10" rx="3" fill="#eab308" fillOpacity="0.25" stroke="#eab308" />
        <line x1="28" y1="26" x2="28" y2="42" stroke="#64748B" strokeWidth="1.2" />
        <line x1="132" y1="26" x2="132" y2="42" stroke="#64748B" strokeWidth="1.2" />
      </g>
    </svg>
  );
}

function ShapeSvg({ kind }: { kind: "circle" | "triangle" | "square" }) {
  return (
    <svg width="64" height="64" viewBox="0 0 64 64" className="shrink-0">
      {kind === "circle" && (
        <circle cx="32" cy="32" r="22" fill="#eab308" fillOpacity="0.18" stroke="#eab308" strokeWidth="2.5" />
      )}
      {kind === "triangle" && (
        <polygon points="32,10 54,52 10,52" fill="#10b981" fillOpacity="0.18" stroke="#10b981" strokeWidth="2.5" />
      )}
      {kind === "square" && (
        <rect x="12" y="12" width="40" height="40" rx="2" fill="#38bdf8" fillOpacity="0.18" stroke="#38bdf8" strokeWidth="2.5" />
      )}
    </svg>
  );
}

export default function Class1Math2026VisualStage({
  deckId,
  currentSlide,
  deck,
  playChime,
  handleSpeak,
}: DomainVisualStageProps) {
  const [tab, setTab] = useState<MathTab>("lab");
  // Ch1-2 compare & count
  const [leftItems, setLeftItems] = useState(5);
  const [rightItems, setRightItems] = useState(3);
  // Ch3 0-10 & number bonds
  const [plateCount, setPlateCount] = useState(3);
  // Ch4 & Ch5 add/sub 0-10
  const [opA, setOpA] = useState(6);
  const [opB, setOpB] = useState(2);
  // Ch6 & Ch9-11 tens/ones
  const [tensCount, setTensCount] = useState(2);
  const [onesCount, setOnesCount] = useState(4);
  // Ch7-8 Make 10 strategy
  const [make10Step, setMake10Step] = useState<0 | 1 | 2>(0);
  // Ch12-13 geometry & patterns
  const [shapeIdx, setShapeIdx] = useState(0);
  const [patternIdx, setPatternIdx] = useState(0);
  // Ch14-16 two-digit calc
  const [calcIdx, setCalcIdx] = useState(0);
  // Ch17-18 currency
  const [takaTotal, setTakaTotal] = useState(60);
  const [takaNotes, setTakaNotes] = useState<number[]>([50, 10]);

  const vocabList = deck.slides[1]?.content.vocabulary ?? [];
  const dialogueList = deck.slides[2]?.content.dialogue ?? [];

  const shapesC1: { kind: "circle" | "triangle" | "square"; name: string; ex: string }[] = [
    { kind: "circle", name: "গোল আকৃতি", ex: "চাকা, বল, ১ টাকার কয়েন ও জাতীয় পতাকার লাল বৃত্ত" },
    { kind: "triangle", name: "তিনকোনা আকৃতি", ex: "কাকতাড়ুয়ার টুপি, মাছের লেজ ও সমুচা" },
    { kind: "square", name: "চারকোনা আকৃতি", ex: "বই, দরজা, নোট ও পতাকার সবুজ অংশ" },
  ];

  const patternsC1 = [
    { seq: "ব্যাট · বল · ব্যাট · বল · ?", answer: "ব্যাট (এবং তারপর বল)" },
    { seq: "□ · △ · □ · △ · □ · ?", answer: "△ (তিনকোনা আকৃতি)" },
    { seq: "২ পাতা · ১ ফুল · ২ পাতা · ১ ফুল · ?", answer: "২ পাতা (পরের দল)" },
    { seq: "৫ · ৬ · ৫ · ৬ · ?", answer: "৫ (এবং তারপর ৬)" },
  ];

  const twoDigitProblems = [
    { expr: "৩০ + ২০ = ৫০", note: "৩ দশ + ২ দশ = ৫ দশ (৫০)" },
    { expr: "৪১ + ১৬ = ৫৭", note: "একক ১+৬=৭, দশক ৪+১=৫" },
    { expr: "২৩ + ৫ = ২৮", note: "৫ হলো একক, তাই ৩-এর সাথে যোগ = ২৮" },
    { expr: "২৫ − ১২ = ১৩", note: "রাফি ও তুলি: একক ৫−২=৩, দশক ২−১=১" },
    { expr: "৭৯ − ৪৪ = ৩৫", note: "একক ৯−৪=৫, দশক ৭−৪=৩" },
  ];

  const renderMathLab = () => {
    if (deckId === "c1-math-ch1-2-compare-count") {
      return (
        <div className="space-y-3">
          <div className="bg-white/95 shadow-2xs border border-[var(--vs-border)] rounded-xl p-3.5 space-y-3">
            <div className="flex items-center justify-between flex-wrap gap-2">
              <span className="text-xs font-medium text-amber-700 flex items-center gap-1.5">
                <Scale className="w-3.5 h-3.5" strokeWidth={1.5} />
                তুলনা ও গণনা দাঁড়িপাল্লা (কম-বেশি, হালকা-ভারি)
              </span>
              <span className="text-xs font-semibold text-slate-900 tabular-nums">
                {leftItems > rightItems
                  ? "বাম পাশ বেশি / ভারি"
                  : leftItems < rightItems
                    ? "ডান পাশ বেশি / ভারি"
                    : "দুই পাশ সমান"}
              </span>
            </div>
            <div className="flex flex-col sm:flex-row items-center justify-around gap-4">
              <div className="space-y-1.5 text-center">
                <div className="text-xs text-sky-800 tabular-nums">বাম দল: {toBnDigits(leftItems)}টি</div>
                <div className="flex gap-1.5 justify-center">
                  <button
                    type="button"
                    onClick={() => setLeftItems((v) => Math.max(1, v - 1))}
                    className="w-7 h-7 rounded bg-[#F8FAFC] border border-[var(--vs-border)] text-xs"
                  >
                    −
                  </button>
                  <button
                    type="button"
                    onClick={() => setLeftItems((v) => Math.min(10, v + 1))}
                    className="w-7 h-7 rounded bg-[#F8FAFC] border border-[var(--vs-border)] text-xs"
                  >
                    +
                  </button>
                </div>
              </div>
              <BalanceScaleSvg leftWeight={leftItems} rightWeight={rightItems} />
              <div className="space-y-1.5 text-center">
                <div className="text-xs text-amber-800 tabular-nums">ডান দল: {toBnDigits(rightItems)}টি</div>
                <div className="flex gap-1.5 justify-center">
                  <button
                    type="button"
                    onClick={() => setRightItems((v) => Math.max(1, v - 1))}
                    className="w-7 h-7 rounded bg-[#F8FAFC] border border-[var(--vs-border)] text-xs"
                  >
                    −
                  </button>
                  <button
                    type="button"
                    onClick={() => setRightItems((v) => Math.min(10, v + 1))}
                    className="w-7 h-7 rounded bg-[#F8FAFC] border border-[var(--vs-border)] text-xs"
                  >
                    +
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      );
    }

    if (deckId === "c1-math-ch3-numbers-0-10") {
      return (
        <div className="space-y-3">
          <div className="bg-white/95 shadow-2xs border border-[var(--vs-border)] rounded-xl p-3.5 space-y-3">
            <div className="flex items-center justify-between flex-wrap gap-2">
              <span className="text-xs font-medium text-amber-700">
                শূন্য (০) থেকে ১০-এর ধারণা: প্লেটের ফল বা বল
              </span>
              <div className="flex gap-1.5">
                <button
                  type="button"
                  onClick={() => {
                    setPlateCount((c) => Math.max(0, c - 1));
                    playChime("click");
                  }}
                  className="px-2.5 py-1 rounded bg-[#F8FAFC] border border-[var(--vs-border)] text-xs text-amber-800"
                >
                  ১টি সরাও (−১)
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setPlateCount((c) => Math.min(10, c + 1));
                    playChime("click");
                  }}
                  className="px-2.5 py-1 rounded bg-[#F8FAFC] border border-[var(--vs-border)] text-xs text-[#006A4E]"
                >
                  ১টি রাখো (+১)
                </button>
              </div>
            </div>
            <div className="flex items-center justify-between bg-[#F8FAFC] border border-[var(--vs-border)] rounded-lg p-3">
              <div className="flex flex-wrap gap-1.5 min-h-[28px] items-center">
                {plateCount === 0 ? (
                  <span className="text-xs text-slate-600">প্লেট একদম খালি — মানে ০ (শূন্য)</span>
                ) : (
                  Array.from({ length: plateCount }).map((_, idx) => (
                    <span
                      key={idx}
                      className="w-6 h-6 rounded-full bg-amber-500/20 border border-amber-500 text-amber-950 text-xs tabular-nums flex items-center justify-center"
                    >
                      {toBnDigits(idx + 1)}
                    </span>
                  ))
                )}
              </div>
              <div className="text-2xl font-bold text-amber-800 tabular-nums shrink-0 pl-3">
                {toBnDigits(plateCount)}
              </div>
            </div>
            <div className="text-xs text-slate-600 tabular-nums">
              ১০-এর গঠন: {toBnDigits(plateCount)} + {toBnDigits(10 - plateCount)} = ১০ (১ দশ)
            </div>
          </div>
        </div>
      );
    }

    if (
      deckId === "c1-math-ch4-addition-concept" ||
      deckId === "c1-math-ch5-subtraction-concept"
    ) {
      const isSub = deckId === "c1-math-ch5-subtraction-concept";
      const safeB = isSub ? Math.min(opA, opB) : Math.min(5, opB);
      const res = isSub ? opA - safeB : opA + safeB;
      return (
        <div className="space-y-3">
          <div className="bg-white/95 shadow-2xs border border-[var(--vs-border)] rounded-xl p-3.5 space-y-3">
            <div className="flex items-center justify-between flex-wrap gap-2">
              <span className="text-xs font-medium text-amber-700">
                {isSub ? "ইন্টারেক্টিভ বিয়োগ ও ০-এর পরীক্ষা" : "ইন্টারেক্টিভ যোগ ও ১০ গঠন বোর্ড"}
              </span>
              <span className="text-sm font-bold text-amber-800 tabular-nums">
                {toBnDigits(opA)} {isSub ? "−" : "+"} {toBnDigits(safeB)} = {toBnDigits(res)}
              </span>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="bg-[#F8FAFC] border border-[var(--vs-border)] rounded-lg p-2.5 space-y-1.5">
                <div className="text-xs text-slate-600 tabular-nums">প্রথম সংখ্যা: {toBnDigits(opA)}</div>
                <div className="flex gap-1.5">
                  {[0, 3, 5, 6, 8, 9].map((n) => (
                    <button
                      key={n}
                      type="button"
                      onClick={() => setOpA(n)}
                      className={`px-2 py-1 rounded text-xs tabular-nums border ${
                        opA === n
                          ? "bg-amber-500 text-slate-950 font-semibold shadow-2xs border-amber-300 font-semibold"
                          : "bg-white/95 shadow-2xs border-[var(--vs-border)] text-slate-900"
                      }`}
                    >
                      {toBnDigits(n)}
                    </button>
                  ))}
                </div>
              </div>
              <div className="bg-[#F8FAFC] border border-[var(--vs-border)] rounded-lg p-2.5 space-y-1.5">
                <div className="text-xs text-slate-600 tabular-nums">দ্বিতীয় সংখ্যা: {toBnDigits(safeB)}</div>
                <div className="flex gap-1.5">
                  {[0, 2, 3, 4, 5].map((n) => (
                    <button
                      key={n}
                      type="button"
                      onClick={() => setOpB(n)}
                      className={`px-2 py-1 rounded text-xs tabular-nums border ${
                        safeB === n
                          ? "bg-emerald-600 text-white shadow-2xs border-emerald-300 font-semibold"
                          : "bg-white/95 shadow-2xs border-[var(--vs-border)] text-slate-900"
                      }`}
                    >
                      {toBnDigits(n)}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      );
    }

    if (
      deckId === "c1-math-ch6-numbers-11-20" ||
      deckId === "c1-math-ch9-11-place-value-40"
    ) {
      const is40 = deckId === "c1-math-ch9-11-place-value-40";
      const safeTens = is40 ? Math.max(2, Math.min(4, tensCount)) : 1;
      const safeOnes = safeTens === 4 ? 0 : onesCount;
      const value = safeTens * 10 + safeOnes;
      return (
        <div className="space-y-3">
          <div className="bg-white/95 shadow-2xs border border-[var(--vs-border)] rounded-xl p-3.5 space-y-3">
            <div className="flex items-center justify-between flex-wrap gap-2">
              <span className="text-xs font-medium text-amber-700 flex items-center gap-1.5">
                <Layers className="w-3.5 h-3.5" strokeWidth={1.5} />
                দশকের দল ও এককের ঘুঁটি ({is40 ? "২১–৪০" : "১১–২০"})
              </span>
              <span className="text-base font-bold text-amber-800 tabular-nums">
                {toBnDigits(safeTens)} দশ {toBnDigits(safeOnes)} একক = {toBnDigits(value)}
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="bg-[#F8FAFC] border border-[var(--vs-border)] rounded-lg p-3 space-y-2">
                <div className="text-xs text-slate-600">দশকের স্তম্ভ নির্বাচন</div>
                <div className="flex gap-1.5">
                  {(is40 ? [2, 3, 4] : [1, 2]).map((t) => (
                    <button
                      key={t}
                      type="button"
                      onClick={() => {
                        setTensCount(t);
                        if (!is40 && t === 2) setOnesCount(0);
                        playChime("click");
                      }}
                      className={`px-3 py-1 rounded text-xs tabular-nums border ${
                        (is40 ? safeTens : tensCount) === t
                          ? "bg-amber-500 text-slate-950 font-semibold shadow-2xs border-amber-300 font-semibold"
                          : "bg-white/95 shadow-2xs border-[var(--vs-border)] text-slate-900"
                      }`}
                    >
                      {toBnDigits(t)} দশ ({toBnDigits(t * 10)})
                    </button>
                  ))}
                </div>
              </div>
              <div className="bg-[#F8FAFC] border border-[var(--vs-border)] rounded-lg p-3 space-y-2">
                <div className="text-xs text-slate-600">এককের ঘুঁটি (০ থেকে ৯)</div>
                <div className="flex flex-wrap gap-1">
                  {Array.from({ length: 10 }, (_, i) => i).map((o) => (
                    <button
                      key={o}
                      type="button"
                      onClick={() => {
                        setOnesCount(o);
                        playChime("click");
                      }}
                      className={`w-7 h-7 rounded text-xs tabular-nums border ${
                        safeOnes === o
                          ? "bg-emerald-600 text-white shadow-2xs border-emerald-300 font-semibold"
                          : "bg-white/95 shadow-2xs border-[var(--vs-border)] text-slate-900"
                      }`}
                    >
                      {toBnDigits(o)}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      );
    }

    if (deckId === "c1-math-ch7-8-add-sub-11-20") {
      const stepsText = [
        "ধাপ ১: বাম বক্সে ৯টি আর ডান বক্সে ৪টি বল (৯ + ৪)।",
        "ধাপ ২: ডানের ৪ থেকে ১টি বাম বক্সে এনে ১০ পূর্ণ করি (৯ + ১ = ১০)।",
        "ধাপ ৩: এখন ১০ আর বাকি ৩টি একসাথে মিলে উত্তর হলো ১৩।",
      ];
      return (
        <div className="space-y-3">
          <div className="bg-white/95 shadow-2xs border border-[var(--vs-border)] rounded-xl p-3.5 space-y-3">
            <div className="flex items-center justify-between flex-wrap gap-2">
              <span className="text-xs font-medium text-amber-700">
                ১০-ফ্রেম কৌশল: রাফির বুদ্ধিতে ৯ + ৪ = ১৩
              </span>
              <div className="flex gap-1.5">
                {([0, 1, 2] as const).map((st) => (
                  <button
                    key={st}
                    type="button"
                    onClick={() => {
                      setMake10Step(st);
                      playChime("click");
                    }}
                    className={`px-2.5 py-1 rounded text-xs border tabular-nums ${
                      make10Step === st
                        ? "bg-amber-500 text-slate-950 font-semibold shadow-2xs border-amber-300 font-semibold"
                        : "bg-[#F8FAFC] border-[var(--vs-border)] text-slate-900"
                    }`}
                  >
                    ধাপ {toBnDigits(st + 1)}
                  </button>
                ))}
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="bg-[#F8FAFC] border border-[var(--vs-border)] rounded-lg p-3">
                <div className="text-xs text-slate-600 mb-1.5">প্রথম ১০-ফ্রেম</div>
                <div className="grid grid-cols-5 gap-1.5">
                  {Array.from({ length: 10 }).map((_, idx) => {
                    const filled = idx < 9 || (make10Step >= 1 && idx === 9);
                    return (
                      <div
                        key={idx}
                        className={`h-6 rounded border flex items-center justify-center text-[11px] tabular-nums ${
                          filled
                            ? idx === 9
                              ? "bg-emerald-500/30 border-emerald-500 text-emerald-900"
                              : "bg-amber-500/25 border-amber-500 text-amber-950"
                            : "border-[var(--vs-border)] text-slate-500"
                        }`}
                      >
                        {filled ? toBnDigits(idx + 1) : ""}
                      </div>
                    );
                  })}
                </div>
              </div>
              <div className="bg-[#F8FAFC] border border-[var(--vs-border)] rounded-lg p-3 space-y-2">
                <div className="text-xs text-slate-600">বাকি বলের ঘর</div>
                <div className="flex gap-1.5">
                  {Array.from({ length: make10Step >= 1 ? 3 : 4 }).map((_, idx) => (
                    <div
                      key={idx}
                      className="w-7 h-7 rounded bg-sky-500/20 border border-sky-500 text-sky-900 flex items-center justify-center text-xs tabular-nums"
                    >
                      {toBnDigits(idx + 1)}
                    </div>
                  ))}
                </div>
                <div className="text-xs text-[#006A4E]">{stepsText[make10Step]}</div>
              </div>
            </div>
          </div>
        </div>
      );
    }

    if (deckId === "c1-math-ch12-13-geometry-patterns") {
      const sh = shapesC1[shapeIdx];
      const pt = patternsC1[patternIdx];
      return (
        <div className="space-y-3">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div className="bg-white/95 shadow-2xs border border-[var(--vs-border)] rounded-xl p-3.5 space-y-2.5">
              <div className="text-xs font-medium text-amber-700 flex items-center gap-1.5">
                <Compass className="w-3.5 h-3.5" strokeWidth={1.5} />
                অধ্যায় ১২: ৩টি জ্যামিতিক আকৃতি
              </div>
              <div className="flex gap-1.5">
                {shapesC1.map((s, idx) => (
                  <button
                    key={s.name}
                    type="button"
                    onClick={() => setShapeIdx(idx)}
                    className={`px-2.5 py-1 rounded text-xs border ${
                      shapeIdx === idx
                        ? "bg-amber-500 text-slate-950 font-semibold shadow-2xs border-amber-300 font-semibold"
                        : "bg-[#F8FAFC] border-[var(--vs-border)] text-slate-900"
                    }`}
                  >
                    {s.name}
                  </button>
                ))}
              </div>
              <div className="bg-[#F8FAFC] border border-[var(--vs-border)] rounded-lg p-3 flex items-center gap-3">
                <ShapeSvg kind={sh.kind} />
                <div className="space-y-0.5 text-xs">
                  <div className="font-semibold text-amber-800">{sh.name}</div>
                  <div className="text-slate-900">{sh.ex}</div>
                </div>
              </div>
            </div>

            <div className="bg-white/95 shadow-2xs border border-[var(--vs-border)] rounded-xl p-3.5 space-y-2.5">
              <div className="text-xs font-medium text-emerald-700 flex items-center gap-1.5">
                <Grid className="w-3.5 h-3.5" strokeWidth={1.5} />
                অধ্যায় ১৩: প্যাটার্ন অনুশীলন
              </div>
              <div className="flex flex-wrap gap-1.5">
                {patternsC1.map((p, idx) => (
                  <button
                    key={p.seq}
                    type="button"
                    onClick={() => setPatternIdx(idx)}
                    className={`px-2 py-1 rounded text-xs border tabular-nums ${
                      patternIdx === idx
                        ? "bg-emerald-600 text-white shadow-2xs border-emerald-300 font-semibold"
                        : "bg-[#F8FAFC] border-[var(--vs-border)] text-slate-900"
                    }`}
                  >
                    প্যাটার্ন {toBnDigits(idx + 1)}
                  </button>
                ))}
              </div>
              <div className="bg-[#F8FAFC] border border-[var(--vs-border)] rounded-lg p-3 space-y-1">
                <div className="text-sm font-semibold text-slate-900">{pt.seq}</div>
                <div className="text-xs text-[#006A4E]">উত্তর: {pt.answer}</div>
              </div>
            </div>
          </div>
        </div>
      );
    }

    if (deckId === "c1-math-ch14-16-hundred-add-sub") {
      return (
        <div className="space-y-3">
          <div className="bg-white/95 shadow-2xs border border-[var(--vs-border)] rounded-xl p-3.5 space-y-3">
            <div className="text-xs font-medium text-amber-700">
              অধ্যায় ১৪–১৬: দুই অঙ্কের যোগ ও বিয়োগ (৪১–১০০)
            </div>
            <div className="flex flex-wrap gap-1.5">
              {twoDigitProblems.map((p, idx) => (
                <button
                  key={p.expr}
                  type="button"
                  onClick={() => {
                    setCalcIdx(idx);
                    playChime("click");
                  }}
                  className={`px-2.5 py-1.5 rounded-lg text-xs border tabular-nums ${
                    calcIdx === idx
                      ? "bg-amber-500 text-slate-950 font-semibold shadow-2xs border-amber-300 font-semibold"
                      : "bg-[#F8FAFC] border-[var(--vs-border)] text-slate-900"
                  }`}
                >
                  {p.expr}
                </button>
              ))}
            </div>
            <div className="bg-[#F8FAFC] border border-[var(--vs-border)] rounded-lg p-3 space-y-1">
              <div className="text-lg font-bold text-amber-800 tabular-nums">
                {twoDigitProblems[calcIdx].expr}
              </div>
              <div className="text-xs text-slate-900">{twoDigitProblems[calcIdx].note}</div>
            </div>
          </div>
        </div>
      );
    }

    // Default Ch17-18 Currency & Review
    return (
      <div className="space-y-3">
        <div className="bg-white/95 shadow-2xs border border-[var(--vs-border)] rounded-xl p-3.5 space-y-3">
          <div className="flex items-center justify-between flex-wrap gap-2">
            <span className="text-xs font-medium text-amber-700 flex items-center gap-1.5">
              <Coins className="w-3.5 h-3.5" strokeWidth={1.5} />
              অধ্যায় ১৭–১৮: বাংলাদেশি কয়েন ও নোট গণনা
            </span>
            <div className="flex items-center gap-2">
              <span className="text-sm font-bold text-amber-800 tabular-nums">
                মোট: {toBnDigits(takaTotal)} টাকা
              </span>
              <button
                type="button"
                onClick={() => {
                  setTakaTotal(0);
                  setTakaNotes([]);
                }}
                className="inline-flex items-center gap-1 px-2 py-1 rounded bg-[#F8FAFC] border border-[var(--vs-border)] text-xs text-slate-600 hover:text-slate-900"
              >
                <RotateCcw className="w-3 h-3" strokeWidth={1.5} />
                শূন্য করি
              </button>
            </div>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {[1, 2, 5, 10, 20, 50, 100].map((val) => (
              <button
                key={val}
                type="button"
                onClick={() => {
                  setTakaTotal((t) => t + val);
                  setTakaNotes((prev) => [...prev, val]);
                  playChime("click");
                }}
                className="px-3 py-1.5 rounded-lg bg-[#F8FAFC] border border-[var(--vs-border)] hover:border-amber-500/50 text-xs font-semibold text-amber-950 tabular-nums transition-colors"
              >
                +{toBnDigits(val)} টাকা
              </button>
            ))}
          </div>

          <div className="bg-[#F8FAFC] border border-[var(--vs-border)] rounded-lg p-2.5 text-xs text-slate-600 tabular-nums">
            নোট তালিকা:{" "}
            {takaNotes.length === 0
              ? "উপরে যেকোনো কয়েন বা নোট যোগ করো"
              : takaNotes.map((n) => `${toBnDigits(n)}৳`).join(" + ")}
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="w-full h-full vs-storybook-canvas border rounded-3xl p-4 sm:p-5 flex flex-col justify-between gap-4 text-slate-900 select-none overflow-y-auto">
      {/* Header */}
      <div className="flex items-center justify-between flex-wrap gap-2 border-b border-[var(--vs-border)] pb-3">
        <div className="flex items-center gap-2.5 min-w-0 flex-1">
          <div className="w-8 h-8 rounded-lg bg-amber-500/15 border border-amber-500/30 flex items-center justify-center text-amber-700 shrink-0">
            <Calculator className="w-4 h-4" strokeWidth={1.5} />
          </div>
          <div className="min-w-0 flex-1">
            <h3 className="text-sm font-semibold tracking-tight text-slate-900">
              ১ম শ্রেণি গণিত অনুশীলন স্টুডিও (NCTB ২০২৬)
            </h3>
            <p className="text-xs text-slate-600 truncate max-w-full sm:max-w-[480px]">
              {deck.lesson} • স্লাইড {toBnDigits(currentSlide.id)}/{toBnDigits(deck.totalSlides)}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1 bg-white/95 shadow-2xs p-1 rounded-xl border border-[var(--vs-border)]">
          {[
            { id: "lab", label: "গণিত ল্যাব", icon: Calculator },
            { id: "formula", label: "নিয়ম ও শব্দ", icon: ClipboardList },
            { id: "dialogue", label: "সংলাপ", icon: MessageSquare },
          ].map((item) => {
            const Icon = item.icon;
            const active = tab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setTab(item.id as MathTab)}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                  active
                    ? "bg-amber-500 text-slate-950 font-semibold shadow-2xs"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                <Icon className="w-3.5 h-3.5" strokeWidth={1.5} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 min-h-0 overflow-y-auto pr-1">
        {tab === "lab" && renderMathLab()}

        {tab === "formula" && (
          <div className="space-y-2">
            {vocabList.map((v) => (
              <button
                key={v.word}
                type="button"
                onClick={() => handleSpeak(`${v.word}। ${v.meaning}`)}
                className="w-full text-left bg-white/95 shadow-2xs border border-[var(--vs-border)] hover:border-amber-500/40 rounded-xl p-3 flex items-center justify-between gap-3 transition-colors"
              >
                <div>
                  <div className="text-sm font-semibold text-amber-800">{v.word}</div>
                  <div className="text-xs text-slate-900 mt-0.5">{v.meaning}</div>
                </div>
                <Volume2 className="w-4 h-4 text-amber-700 shrink-0" strokeWidth={1.5} />
              </button>
            ))}
          </div>
        )}

        {tab === "dialogue" && (
          <div className="space-y-2">
            {dialogueList.map((d, idx) => (
              <div
                key={idx}
                className="bg-white/95 shadow-2xs border border-[var(--vs-border)] rounded-xl p-3 space-y-0.5"
              >
                <div className="text-xs font-semibold text-amber-800">{d.speaker}</div>
                <div className="text-xs text-slate-900">{d.text}</div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
