"use client";

import { useState } from "react";
import {
  BarChart3,
  Calculator,
  Clock,
  Coins,
  Compass,
  Layers,
  RotateCcw,
  Ruler,
  Scale,
  Volume2,
} from "lucide-react";
import type { DomainVisualStageProps } from "./BanglaSahityaVisualStage";
import { toBnDigits } from "@/utils/bnDigits";

function MathTabStrip<T extends string>({
  tabs,
  active,
  onSelect,
}: {
  tabs: readonly { id: T; label: string }[];
  active: T;
  onSelect: (id: T) => void;
}) {
  return (
    <div className="flex flex-wrap gap-2">
      {tabs.map((t) => {
        const isActive = active === t.id;
        return (
          <button
            key={t.id}
            type="button"
            onClick={() => onSelect(t.id)}
            className={`h-8 px-3 rounded-lg text-xs font-medium border transition-colors cursor-pointer ${
              isActive
                ? "bg-[var(--vs-tint)] border-[#f59e0b]/70 text-amber-800"
                : "bg-white/95 shadow-2xs border-[var(--vs-border)] text-slate-600 hover:bg-slate-100 hover:text-slate-900"
            }`}
          >
            {t.label}
          </button>
        );
      })}
    </div>
  );
}

// =========================================================================
// CHAPTER 1: সংখ্যা ও স্থানীয় মান
// =========================================================================
function Ch1PlaceValueLab({
  playChime,
  handleSpeak,
}: Pick<DomainVisualStageProps, "playChime" | "handleSpeak">) {
  const [tab, setTab] = useState<"places" | "compare" | "ordinal">("places");
  const [presetIdx, setPresetIdx] = useState(0);
  const [patternStep, setPatternStep] = useState(3);

  const presets = [
    { raw: "23425", bn: "২৩,৪২৫", words: "তেইশ হাজার চার শত পঁচিশ (ক্রিকেট টিকিট)" },
    { raw: "83473", bn: "৮৩,৪৭৩", words: "তিরাশি হাজার চার শত তিয়াত্তর" },
    { raw: "30605", bn: "৩০,৬০৫", words: "ত্রিশ হাজার ছয় শত পাঁচ" },
    { raw: "100000", bn: "১,০০,০০০", words: "এক লক্ষ বা ১০ অযুত" },
  ];

  const places = ["লক্ষ", "অযুত", "হাজার", "শতক", "দশক", "একক"];
  const active = presets[presetIdx];
  const digits = active.raw.padStart(6, "0").split("");

  const comparePairs = [
    { a: "৩২,৭৪০", op: "<", b: "৩২,৯৪০", note: "অযুত ও হাজার সমান (৩২); শতকে ৭ < ৯" },
    { a: "২৭৭৫", op: ">", b: "২৭৫৭", note: "হাজার-শতক সমান (২৭); দশকে ৭ > ৫" },
    { a: "৯৯,৯৯৯", op: "<", b: "১,০০,০০০", note: "৫ অঙ্ক থেকে ৬ অঙ্ক বড়ো" },
  ];

  const patternSeq = [7, 11, 15, 19, 23, 27];

  return (
    <div className="flex-1 flex flex-col justify-between gap-3">
      <MathTabStrip
        tabs={[
          { id: "places", label: "অযুত-লক্ষ ছক" },
          { id: "compare", label: "তুলনা (< >)" },
          { id: "ordinal", label: "ক্রমবাচক ও প্যাটার্ন" },
        ]}
        active={tab}
        onSelect={(id) => {
          setTab(id);
          playChime("click");
        }}
      />

      {tab === "places" && (
        <div className="bg-white/95 shadow-2xs border border-[var(--vs-border)] rounded-xl p-3 space-y-3">
          <div className="flex flex-wrap gap-1.5">
            {presets.map((p, idx) => (
              <button
                key={p.raw}
                type="button"
                onClick={() => {
                  setPresetIdx(idx);
                  playChime("click");
                }}
                className={`h-8 px-2.5 rounded-lg text-xs font-medium border tabular-nums cursor-pointer ${
                  presetIdx === idx
                    ? "bg-[var(--vs-tint)] border-[#f59e0b]/70 text-amber-800"
                    : "bg-[#F8FAFC] border-[var(--vs-border)] text-slate-600"
                }`}
              >
                {p.bn}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
            {places.map((label, i) => (
              <div
                key={label}
                className="rounded-lg bg-[#F8FAFC] border border-[var(--vs-border)] p-2 text-center"
              >
                <span className="text-[11px] text-[#85858b] block">{label}</span>
                <span className="text-lg font-semibold text-slate-900 tabular-nums block mt-0.5">
                  {toBnDigits(digits[i])}
                </span>
              </div>
            ))}
          </div>

          <div className="p-2.5 rounded-lg bg-[#F8FAFC] border border-[var(--vs-border)] flex items-center justify-between gap-2">
            <span className="text-xs text-slate-900">{active.words}</span>
            <button
              type="button"
              onClick={() => handleSpeak(`${active.bn} অর্থাৎ ${active.words}`)}
              aria-label="সংখ্যা শুনুন"
              className="h-8 w-8 rounded-lg bg-[var(--vs-tint)] border border-[var(--vs-border)] flex items-center justify-center text-[#f59e0b] shrink-0 cursor-pointer"
            >
              <Volume2 className="w-4 h-4" strokeWidth={1.5} />
            </button>
          </div>
        </div>
      )}

      {tab === "compare" && (
        <div className="bg-white/95 shadow-2xs border border-[var(--vs-border)] rounded-xl p-3 space-y-2">
          {comparePairs.map((pair) => (
            <div
              key={pair.a}
              className="p-2.5 rounded-lg bg-[#F8FAFC] border border-[var(--vs-border)] flex flex-col sm:flex-row sm:items-center justify-between gap-1"
            >
              <span className="text-sm font-semibold text-amber-800 tabular-nums">
                {pair.a} {pair.op} {pair.b}
              </span>
              <span className="text-xs text-slate-600">{pair.note}</span>
            </div>
          ))}
        </div>
      )}

      {tab === "ordinal" && (
        <div className="bg-white/95 shadow-2xs border border-[var(--vs-border)] rounded-xl p-3 space-y-3">
          <div className="grid grid-cols-2 xs:grid-cols-3 sm:grid-cols-5 gap-1.5 text-center text-xs">
            {[
              ["১১শ", "একাদশ"],
              ["১২শ", "দ্বাদশ"],
              ["১৩শ", "ত্রয়োদশ"],
              ["১৫শ", "পঞ্চদশ"],
              ["২০শ", "বিংশ"],
            ].map(([short, word]) => (
              <div key={short} className="p-2 rounded-lg bg-[#F8FAFC] border border-[var(--vs-border)]">
                <span className="text-amber-800 font-semibold tabular-nums block">{short}</span>
                <span className="text-slate-600 text-[11px]">{word}</span>
              </div>
            ))}
          </div>
          <div className="p-2.5 rounded-lg bg-[#F8FAFC] border border-[var(--vs-border)] space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs text-slate-600">প্যাটার্ন (+৪ বৃদ্ধি):</span>
              <button
                type="button"
                onClick={() => {
                  playChime("click");
                  setPatternStep((s) => (s >= 6 ? 3 : s + 1));
                }}
                className="h-7 px-2.5 rounded-md bg-[var(--vs-tint)] border border-[var(--vs-border)] text-xs text-amber-800 cursor-pointer"
              >
                পরের পদ দেখাও
              </button>
            </div>
            <div className="flex flex-wrap gap-2 tabular-nums">
              {patternSeq.slice(0, patternStep).map((num, idx) => (
                <span
                  key={num}
                  className={`px-2.5 py-1 rounded-md text-xs font-semibold border ${
                    idx === patternStep - 1
                      ? "bg-[var(--vs-tint)] border-[#f59e0b] text-amber-800"
                      : "bg-white/95 shadow-2xs border-[var(--vs-border)] text-slate-900"
                  }`}
                >
                  {toBnDigits(num)}
                </span>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// =========================================================================
// CHAPTERS 2–4: যোগ, বিয়োগ ও সম্পর্ক ত্রিভুজ
// =========================================================================
function Ch2To4ArithmeticLab({
  deckId,
  playChime,
  handleSpeak,
}: { deckId: string } & Pick<DomainVisualStageProps, "playChime" | "handleSpeak">) {
  const isSub = deckId.includes("ch3-");
  const isRel = deckId.includes("ch4-");

  const [step, setStep] = useState(0);
  const [relMode, setRelMode] = useState<"minuend" | "subtrahend" | "diff">("minuend");

  const examples = isSub
    ? [
        {
          title: "বিয়োজন ৮৭৬৪ − বিয়োজ্য ৩৪১২",
          top: "৮৭৬৪",
          bot: "− ৩৪১২",
          ans: "৫৩৫২",
          steps: ["একক: ৪ − ২ = ২", "দশক: ৬ − ১ = ৫", "শতক: ৭ − ৪ = ৩", "হাজার: ৮ − ৩ = ৫ → বিয়োগফল ৫,৩৫২"],
        },
        {
          title: "শূন্য থেকে ধার (লিচু: ১০০০ − ২৬)",
          top: "১০০০",
          bot: "− ২৬",
          ans: "৯৭৪",
          steps: ["১ হাজার ভেঙে ৯ শত + ৯ দশ + ১০ একক", "একক: ১০ − ৬ = ৪", "দশক: ৯ − ২ = ৭", "শতক: ৯ → মোট ৯৭৪টি লিচু"],
        },
      ]
    : [
        {
          title: "হাতে রেখে যোগ (৩৮৭৬ + ৫৫০৮)",
          top: "৩৮৭৬",
          bot: "+ ৫৫০৮",
          ans: "৯৩৮৪",
          steps: ["একক: ৬+৮ = ১৪ (৪ লিখি, হাতে ১)", "দশক: ১+৭+০ = ৮", "শতক: ৮+৫ = ১৩ (৩ লিখি, হাতে ১)", "হাজার: ১+৩+৫ = ৯ → ৯,৩৮৪"],
        },
        {
          title: "যোগফল ১,০০,০০০ গঠন",
          top: "৩৯৯৮০",
          bot: "+ ৬০০২০",
          ans: "১০০০০০",
          steps: ["একক: ০+০ = ০", "দশক: ৮+২ = ১০ (০, হাতে ১)", "শতক-হাজার: ১+৯ = ১০", "অযুত: ১+৩+৬ = ১০ → ১,০০,০০০"],
        },
      ];

  const activeEx = examples[step % examples.length];

  return (
    <div className="flex-1 flex flex-col justify-between gap-3">
      {isRel ? (
        <div className="bg-white/95 shadow-2xs border border-[var(--vs-border)] rounded-xl p-3 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-slate-600">
              বিয়োজন − বিয়োজ্য = বিয়োগফল (১৪ − ৬ = ৮)
            </span>
          </div>
          <div className="grid grid-cols-3 gap-2">
            {[
              { id: "minuend" as const, title: "বিয়োজন অজানা", eq: "[ ] − ৬ = ৮", ans: "৮ + ৬ = ১৪" },
              { id: "subtrahend" as const, title: "বিয়োজ্য অজানা", eq: "১৪ − [ ] = ৮", ans: "১৪ − ৮ = ৬" },
              { id: "diff" as const, title: "বিয়োগফল", eq: "১৪ − ৬ = [ ]", ans: "৮" },
            ].map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setRelMode(item.id);
                  playChime("click");
                  handleSpeak(`${item.title}। সমাধান: ${item.ans}`);
                }}
                className={`p-2.5 rounded-lg border text-center tabular-nums cursor-pointer ${
                  relMode === item.id
                    ? "bg-[var(--vs-tint)] border-[#f59e0b]/70 text-amber-800"
                    : "bg-[#F8FAFC] border-[var(--vs-border)] text-slate-900"
                }`}
              >
                <span className="text-[11px] text-[#85858b] block">{item.title}</span>
                <span className="text-xs font-semibold block mt-1">{item.eq}</span>
              </button>
            ))}
          </div>
          <div className="p-3 rounded-lg bg-[#F8FAFC] border border-[var(--vs-border)] text-xs text-slate-900 space-y-1 tabular-nums">
            <p className="font-semibold text-amber-800">
              সমাধান সূত্র:{" "}
              {relMode === "minuend"
                ? "বিয়োগফল + বিয়োজ্য = বিয়োজন → ৮ + ৬ = ১৪"
                : relMode === "subtrahend"
                  ? "বিয়োজন − বিয়োগফল = বিয়োজ্য → ১৪ − ৮ = ৬"
                  : "বিয়োজন − বিয়োজ্য = বিয়োগফল → ১৪ − ৬ = ৮"}
            </p>
            <p className="text-slate-600">
              ট্রেন অঙ্ক (পৃ. ৩৮): ১৬৩৭ − ৮৬৫ + ৭৩০ = ১৫০২ জন যাত্রী
            </p>
          </div>
        </div>
      ) : (
        <div className="bg-white/95 shadow-2xs border border-[var(--vs-border)] rounded-xl p-3 space-y-3">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-semibold text-amber-800">{activeEx.title}</span>
            <button
              type="button"
              onClick={() => {
                setStep((s) => (s + 1) % examples.length);
                playChime("click");
              }}
              className="h-7 px-2.5 rounded-lg bg-[var(--vs-tint)] border border-[var(--vs-border)] text-xs text-slate-900 cursor-pointer"
            >
              অন্য উদাহরণ
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="p-3 rounded-lg bg-[#F8FAFC] border border-[var(--vs-border)] font-mono text-right tabular-nums space-y-1">
              <p className="text-sm text-slate-900 tracking-wider">{activeEx.top}</p>
              <p className="text-sm text-[#f59e0b] tracking-wider border-b border-[var(--vs-border)] pb-1">
                {activeEx.bot}
              </p>
              <p className="text-base font-semibold text-slate-900 tracking-wider pt-1">
                {activeEx.ans}
              </p>
            </div>
            <div className="space-y-1">
              {activeEx.steps.map((s) => (
                <div
                  key={s}
                  className="px-2.5 py-1 rounded-md bg-[#F8FAFC] border border-[var(--vs-border)] text-[11px] text-slate-600 tabular-nums"
                >
                  {s}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// =========================================================================
// CHAPTERS 5–8: গুণ, ভাগ, সম্পর্ক ও মিশ্র সমস্যা
// =========================================================================
function Ch5To8MulDivLab({
  deckId,
  playChime,
}: { deckId: string } & Pick<DomainVisualStageProps, "playChime">) {
  const [mulA, setMulA] = useState(13);
  const [mulB, setMulB] = useState(5);
  const [dividend, setDividend] = useState(14);
  const [divisor, setDivisor] = useState(4);

  const isDiv = deckId.includes("ch6-");
  const isRel = deckId.includes("ch7-");
  const isMix = deckId.includes("ch8-");

  const quotient = Math.floor(dividend / divisor);
  const remainder = dividend % divisor;

  if (isDiv) {
    return (
      <div className="bg-white/95 shadow-2xs border border-[var(--vs-border)] rounded-xl p-3 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-medium text-slate-600">
            ভাজ্য ÷ ভাজক যাচাই (অবশিষ্ট &lt; ভাজক)
          </span>
          <div className="flex gap-1.5">
            {[
              { d: 14, v: 4 },
              { d: 19, v: 3 },
              { d: 26, v: 5 },
              { d: 43, v: 7 },
            ].map((item) => (
              <button
                key={item.d}
                type="button"
                onClick={() => {
                  setDividend(item.d);
                  setDivisor(item.v);
                  playChime("click");
                }}
                className={`h-7 px-2 rounded-md text-xs border tabular-nums cursor-pointer ${
                  dividend === item.d
                    ? "bg-[var(--vs-tint)] border-[#f59e0b] text-amber-800"
                    : "bg-[#F8FAFC] border-[var(--vs-border)] text-slate-600"
                }`}
              >
                {toBnDigits(item.d)} ÷ {toBnDigits(item.v)}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-4 gap-2 text-center tabular-nums">
          {[
            ["ভাজ্য", toBnDigits(dividend)],
            ["ভাজক", toBnDigits(divisor)],
            ["ভাগফল", toBnDigits(quotient)],
            ["অবশিষ্ট", toBnDigits(remainder)],
          ].map(([k, v]) => (
            <div key={k} className="p-2 rounded-lg bg-[#F8FAFC] border border-[var(--vs-border)]">
              <span className="text-[11px] text-[#85858b] block">{k}</span>
              <span className="text-base font-semibold text-slate-900">{v}</span>
            </div>
          ))}
        </div>
        <p className="text-xs text-amber-800 tabular-nums">
          সূত্র যাচাই: {toBnDigits(divisor)} × {toBnDigits(quotient)} + {toBnDigits(remainder)} = {toBnDigits(dividend)} (অবশিষ্ট {toBnDigits(remainder)} &lt; ভাজক {toBnDigits(divisor)})
        </p>
      </div>
    );
  }

  if (isRel || isMix) {
    const cards = isRel
      ? [
          { q: "১২ ÷ ২ × ৬", step1: "১২ ÷ ২ = ৬ (বাম থেকে ডান)", ans: "৬ × ৬ = ৩৬" },
          { q: "১২টি কলম ৯৬ টাকা → ৩২টি কলম", step1: "১টি কলম = ৯৬ ÷ ১২ = ৮ টাকা", ans: "৮ × ৩২ = ২৫৬ টাকা" },
          { q: "৪০টি পেনসিল ৫ ভাগের ২ ভাগ", step1: "৪০ ÷ ৫ = ৮টি (১ ভাগ)", ans: "৮ × ২ = ১৬টি" },
        ]
      : [
          { q: "৫ পেনসিল (২০ টাকা) + ১ খাতা (১৫০)", step1: "৫ পেনসিল = ২০ × ৫ = ১০০ টাকা", ans: "১০০ + ১৫০ = ২৫০ টাকা" },
          { q: "৪ তরমুজ (১৮৫ টাকা) ও ৭৫০ টাকা", step1: "৪ তরমুজ = ১৮৫ × ৪ = ৭৪০ টাকা", ans: "ফেরত: ৭৫০ − ৭৪০ = ১০ টাকা" },
          { q: "৫৫০ আম, ৪৬ কাঁচা, বাকি ৮ জনে", step1: "পাকা আম = ৫৫০ − ৪৬ = ৫০৪টি", ans: "প্রত্যেকে: ৫০৪ ÷ ৮ = ৬৩টি" },
        ];
    return (
      <div className="bg-white/95 shadow-2xs border border-[var(--vs-border)] rounded-xl p-3 space-y-2">
        {cards.map((c) => (
          <div
            key={c.q}
            className="p-2.5 rounded-lg bg-[#F8FAFC] border border-[var(--vs-border)] space-y-0.5 tabular-nums"
          >
            <p className="text-xs font-semibold text-slate-900">{c.q}</p>
            <p className="text-[11px] text-slate-600">ধাপ ১: {c.step1}</p>
            <p className="text-xs font-medium text-amber-800">ধাপ ২: {c.ans}</p>
          </div>
        ))}
      </div>
    );
  }

  // Chapter 5: Multiplication Split (13×5, 14×6, 21×13)
  const tens = Math.floor(mulA / 10) * 10;
  const ones = mulA % 10;
  return (
    <div className="bg-white/95 shadow-2xs border border-[var(--vs-border)] rounded-xl p-3 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs font-medium text-slate-600">ভেঙে গুণের কৌশল (১১–১৫ ও ২ অঙ্ক)</span>
        <div className="flex gap-1.5">
          {[
            [13, 5],
            [14, 6],
            [17, 3],
            [23, 3],
          ].map(([a, b]) => (
            <button
              key={`${a}-${b}`}
              type="button"
              onClick={() => {
                setMulA(a);
                setMulB(b);
                playChime("click");
              }}
              className={`h-7 px-2 rounded-md text-xs border tabular-nums cursor-pointer ${
                mulA === a && mulB === b
                  ? "bg-[var(--vs-tint)] border-[#f59e0b] text-amber-800"
                  : "bg-[#F8FAFC] border-[var(--vs-border)] text-slate-600"
              }`}
            >
              {toBnDigits(a)} × {toBnDigits(b)}
            </button>
          ))}
        </div>
      </div>

      <div className="p-3 rounded-lg bg-[#F8FAFC] border border-[var(--vs-border)] grid grid-cols-3 gap-2 text-center tabular-nums">
        <div>
          <span className="text-[11px] text-[#85858b] block">দশক অংশ</span>
          <span className="text-xs font-semibold text-slate-900">
            {toBnDigits(tens)} × {toBnDigits(mulB)} = {toBnDigits(tens * mulB)}
          </span>
        </div>
        <div>
          <span className="text-[11px] text-[#85858b] block">একক অংশ</span>
          <span className="text-xs font-semibold text-slate-900">
            {toBnDigits(ones)} × {toBnDigits(mulB)} = {toBnDigits(ones * mulB)}
          </span>
        </div>
        <div>
          <span className="text-[11px] text-[#85858b] block">মোট গুণফল</span>
          <span className="text-sm font-semibold text-amber-800">
            {toBnDigits(mulA * mulB)}
          </span>
        </div>
      </div>
    </div>
  );
}

// =========================================================================
// CHAPTER 9: ভগ্নাংশ
// =========================================================================
function Ch9FractionLab({ playChime }: Pick<DomainVisualStageProps, "playChime">) {
  const [den, setDen] = useState(5);
  const [num, setNum] = useState(3);
  const [eqIdx, setEqIdx] = useState(0);

  const equivPairs = [
    { a: "১/২", b: "২/৪", cross: "২×২ = ৪ এবং ১×৪ = ৪", same: true },
    { a: "৩/৪", b: "৯/১২", cross: "৪×৯ = ৩৬ এবং ৩×১২ = ৩৬", same: true },
    { a: "২/৫", b: "৩/১০", cross: "৫×৩ = ১৫ ও ২×১০ = ২০", same: false },
  ];

  return (
    <div className="flex-1 flex flex-col justify-between gap-3">
      <div className="bg-white/95 shadow-2xs border border-[var(--vs-border)] rounded-xl p-3 space-y-3">
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs font-medium text-slate-600 tabular-nums">
            ভগ্নাংশের ফিতা: {toBnDigits(num)}/{toBnDigits(den)} (লব {toBnDigits(num)}, হর {toBnDigits(den)})
          </span>
          <div className="flex gap-1">
            {[2, 4, 5, 8].map((d) => (
              <button
                key={d}
                type="button"
                onClick={() => {
                  setDen(d);
                  setNum(Math.min(num, d));
                  playChime("click");
                }}
                className={`h-7 px-2 rounded-md text-xs border tabular-nums cursor-pointer ${
                  den === d
                    ? "bg-[var(--vs-tint)] border-[#f59e0b] text-amber-800"
                    : "bg-[#F8FAFC] border-[var(--vs-border)] text-slate-600"
                }`}
              >
                {toBnDigits(d)} ভাগ
              </button>
            ))}
          </div>
        </div>

        <div className="grid gap-1" style={{ gridTemplateColumns: `repeat(${den}, minmax(0, 1fr))` }}>
          {Array.from({ length: den }).map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => {
                setNum(i + 1);
                playChime("click");
              }}
              className={`h-8 rounded-md border text-xs font-medium tabular-nums cursor-pointer ${
                i < num
                  ? "bg-[#f59e0b]/25 border-[#f59e0b] text-amber-800"
                  : "bg-[#F8FAFC] border-[var(--vs-border)] text-[#85858b]"
              }`}
            >
              ১/{toBnDigits(den)}
            </button>
          ))}
        </div>

        <div className="p-2.5 rounded-lg bg-[#F8FAFC] border border-[var(--vs-border)] flex items-center justify-between gap-2">
          <div className="text-xs tabular-nums">
            <span className="text-slate-900 font-semibold">
              {equivPairs[eqIdx].a} ও {equivPairs[eqIdx].b}
            </span>
            <span className="text-slate-600 block text-[11px]">
              বজ্রগুণন: {equivPairs[eqIdx].cross} →{" "}
              {equivPairs[eqIdx].same ? "সমতুল ভগ্নাংশ" : "সমতুল নয়"}
            </span>
          </div>
          <button
            type="button"
            onClick={() => {
              setEqIdx((i) => (i + 1) % equivPairs.length);
              playChime("click");
            }}
            className="h-7 px-2.5 rounded-md bg-[var(--vs-tint)] border border-[var(--vs-border)] text-xs text-amber-800 shrink-0 cursor-pointer"
          >
            পরের জোড়া
          </button>
        </div>
      </div>
    </div>
  );
}

// =========================================================================
// CHAPTER 10: বাংলাদেশি মুদ্রা
// =========================================================================
function Ch10CurrencyLab({ playChime }: Pick<DomainVisualStageProps, "playChime">) {
  const [totalPoisha, setTotalPoisha] = useState(6575); // ৬৫ টাকা ৭৫ পয়সা default (Bokul's book)

  const taka = Math.floor(totalPoisha / 100);
  const poisha = totalPoisha % 100;

  const coins = [
    { label: "২৫ পয়সা", val: 25 },
    { label: "৫০ পয়সা", val: 50 },
    { label: "৫ টাকা", val: 500 },
    { label: "১০ টাকা", val: 1000 },
    { label: "২০ টাকা", val: 2000 },
    { label: "৫০ টাকা", val: 5000 },
  ];

  return (
    <div className="bg-white/95 shadow-2xs border border-[var(--vs-border)] rounded-xl p-3 space-y-3">
      <div className="flex items-center justify-between gap-2">
        <span className="text-xs font-medium text-slate-600 flex items-center gap-1.5">
          <Coins className="w-4 h-4 text-[#f59e0b]" strokeWidth={1.5} />
          ১০০ পয়সা = ১ টাকা হিসাব ট্রে
        </span>
        <button
          type="button"
          onClick={() => {
            setTotalPoisha(0);
            playChime("click");
          }}
          className="h-7 px-2 rounded-md bg-[#F8FAFC] border border-[var(--vs-border)] text-xs text-slate-600 flex items-center gap-1 cursor-pointer"
        >
          <RotateCcw className="w-3 h-3" strokeWidth={1.5} /> শূন্য করো
        </button>
      </div>

      <div className="p-3 rounded-lg bg-[#F8FAFC] border border-[var(--vs-border)] text-center tabular-nums">
        <span className="text-xs text-[#85858b] block">মোট অর্থ (স্বয়ংক্রিয় রূপান্তর)</span>
        <span className="text-xl font-semibold text-amber-800">
          {toBnDigits(taka)} টাকা {toBnDigits(poisha)} পয়সা
        </span>
      </div>

      <div className="grid grid-cols-3 gap-2">
        {coins.map((c) => (
          <button
            key={c.label}
            type="button"
            onClick={() => {
              setTotalPoisha((p) => p + c.val);
              playChime("click");
            }}
            className="h-8 rounded-lg bg-[#F8FAFC] border border-[var(--vs-border)] hover:border-[#f59e0b]/60 text-xs font-medium text-slate-900 cursor-pointer"
          >
            + {c.label}
          </button>
        ))}
      </div>
    </div>
  );
}

// =========================================================================
// CHAPTER 11: পরিমাপ (দৈর্ঘ্য, ওজন ও সময়)
// =========================================================================
function Ch11MeasurementLab({ playChime }: Pick<DomainVisualStageProps, "playChime">) {
  const [tab, setTab] = useState<"length" | "weight" | "time">("length");
  const [meters, setMeters] = useState(5);
  const [timeIdx, setTimeIdx] = useState(0);

  const times = [
    { clock: "২:৩৩", label: "২টা বেজে ৩৩ মিনিট", note: "পাঠ্যবই পৃ. ১২৬" },
    { clock: "৮:৩০", label: "সকাল সাড়ে ৮টা", note: "৮টা বেজে ৩০ মিনিট" },
    { clock: "২:৪৫", label: "দুপুর পৌনে ৩টা", note: "২টা বেজে ৪৫ মিনিট" },
    { clock: "১০:১৫", label: "সকাল সোয়া ১০টা", note: "১০টা বেজে ১৫ মিনিট" },
  ];

  return (
    <div className="flex-1 flex flex-col justify-between gap-3">
      <MathTabStrip
        tabs={[
          { id: "length", label: "দৈর্ঘ্য স্কেল" },
          { id: "weight", label: "ওজন ও বাটখারা" },
          { id: "time", label: "ঘড়ি ও সময়" },
        ]}
        active={tab}
        onSelect={(id) => {
          setTab(id);
          playChime("click");
        }}
      />

      {tab === "length" && (
        <div className="bg-white/95 shadow-2xs border border-[var(--vs-border)] rounded-xl p-3 space-y-3 tabular-nums">
          <div className="flex items-center justify-between">
            <span className="text-xs text-slate-600 flex items-center gap-1.5">
              <Ruler className="w-4 h-4 text-[#f59e0b]" strokeWidth={1.5} />
              মিটার থেকে সেন্টিমিটার ও মিলিমিটার
            </span>
            <div className="flex gap-1.5">
              {[2, 5, 16, 20].map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => {
                    setMeters(m);
                    playChime("click");
                  }}
                  className={`h-7 px-2 rounded-md text-xs border cursor-pointer ${
                    meters === m
                      ? "bg-[var(--vs-tint)] border-[#f59e0b] text-amber-800"
                      : "bg-[#F8FAFC] border-[var(--vs-border)] text-slate-600"
                  }`}
                >
                  {toBnDigits(m)} মি
                </button>
              ))}
            </div>
          </div>
          <div className="grid grid-cols-3 gap-2 text-center">
            <div className="p-2 rounded-lg bg-[#F8FAFC] border border-[var(--vs-border)]">
              <span className="text-[11px] text-[#85858b] block">মিটার</span>
              <span className="text-sm font-semibold text-slate-900">{toBnDigits(meters)} মি</span>
            </div>
            <div className="p-2 rounded-lg bg-[#F8FAFC] border border-[var(--vs-border)]">
              <span className="text-[11px] text-[#85858b] block">সেন্টিমিটার (×১০০)</span>
              <span className="text-sm font-semibold text-amber-800">{toBnDigits(meters * 100)} সেমি</span>
            </div>
            <div className="p-2 rounded-lg bg-[#F8FAFC] border border-[var(--vs-border)]">
              <span className="text-[11px] text-[#85858b] block">মিলিমিটার (×১০০০)</span>
              <span className="text-sm font-semibold text-slate-900">{toBnDigits(meters * 1000)} মিমি</span>
            </div>
          </div>
        </div>
      )}

      {tab === "weight" && (
        <div className="bg-white/95 shadow-2xs border border-[var(--vs-border)] rounded-xl p-3 space-y-2 tabular-nums">
          <div className="flex items-center gap-1.5 text-xs text-slate-600">
            <Scale className="w-4 h-4 text-[#f59e0b]" strokeWidth={1.5} />
            <span>আদর্শ বাটখারা দিয়ে ৬৫০ গ্রাম ওজনের দুটি উপায় (পৃ. ১২৪)</span>
          </div>
          <div className="p-2.5 rounded-lg bg-[#F8FAFC] border border-[var(--vs-border)] text-xs space-y-1">
            <p className="text-slate-900">১ম উপায়: ৫০০ গ্রাম + ১০০ গ্রাম + ৫০ গ্রাম = ৬৫০ গ্রাম</p>
            <p className="text-amber-800">২য় উপায়: এক পাল্লায় ৫০০ + ২০০ গ্রাম (৭০০ গ্রাম), বস্তুর পাশে ৫০ গ্রাম</p>
            <p className="text-slate-600">১ কিলোগ্রাম (কেজি) = ১,০০০ গ্রাম | ৮ কেজি ৪৪৭ গ্রাম = ৮,৪৪৭ গ্রাম</p>
          </div>
        </div>
      )}

      {tab === "time" && (
        <div className="bg-white/95 shadow-2xs border border-[var(--vs-border)] rounded-xl p-3 space-y-2.5 tabular-nums">
          <div className="flex flex-wrap gap-1.5">
            {times.map((t, idx) => (
              <button
                key={t.clock}
                type="button"
                onClick={() => {
                  setTimeIdx(idx);
                  playChime("click");
                }}
                className={`h-7 px-2.5 rounded-md text-xs border cursor-pointer ${
                  timeIdx === idx
                    ? "bg-[var(--vs-tint)] border-[#f59e0b] text-amber-800"
                    : "bg-[#F8FAFC] border-[var(--vs-border)] text-slate-600"
                }`}
              >
                {t.clock}
              </button>
            ))}
          </div>
          <div className="p-2.5 rounded-lg bg-[#F8FAFC] border border-[var(--vs-border)] flex items-center justify-between">
            <div>
              <p className="text-sm font-semibold text-amber-800">{times[timeIdx].label}</p>
              <p className="text-xs text-slate-600">{times[timeIdx].note}</p>
            </div>
            <Clock className="w-5 h-5 text-[#f59e0b]" strokeWidth={1.5} />
          </div>
        </div>
      )}
    </div>
  );
}

// =========================================================================
// CHAPTER 12: জ্যামিতি
// =========================================================================
function Ch12GeometryLab({ playChime }: Pick<DomainVisualStageProps, "playChime">) {
  const [angleType, setAngleType] = useState<"acute" | "right" | "obtuse" | "straight">("right");

  const angles = {
    acute: { name: "সূক্ষ্মকোণ", deg: "৬০°", rule: "এক সমকোণের চেয়ে ছোটো কোণ", path: "M 30 90 L 130 90 M 30 90 L 80 35" },
    right: { name: "সমকোণ", deg: "৯০°", rule: "কাগজ দুবার আড়াআড়ি ভাঁজের কোণ", path: "M 30 90 L 130 90 M 30 90 L 30 25" },
    obtuse: { name: "স্থূলকোণ", deg: "১২০°", rule: "এক সমকোণ থেকে বড়ো ও সরলকোণের চেয়ে ছোটো", path: "M 55 90 L 135 90 M 55 90 L 20 35" },
    straight: { name: "সরলকোণ", deg: "১৮০°", rule: "পাশাপাশি দুইটি সমকোণ মিলে ১ সরলকোণ", path: "M 20 90 L 140 90" },
  };

  const cur = angles[angleType];

  return (
    <div className="bg-white/95 shadow-2xs border border-[var(--vs-border)] rounded-xl p-3 space-y-3">
      <div className="grid grid-cols-4 gap-1.5">
        {(["acute", "right", "obtuse", "straight"] as const).map((k) => (
          <button
            key={k}
            type="button"
            onClick={() => {
              setAngleType(k);
              playChime("click");
            }}
            className={`h-8 px-2 rounded-lg text-xs font-medium border cursor-pointer ${
              angleType === k
                ? "bg-[var(--vs-tint)] border-[#f59e0b] text-amber-800"
                : "bg-[#F8FAFC] border-[var(--vs-border)] text-slate-600"
            }`}
          >
            {angles[k].name}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 items-center p-3 rounded-lg bg-[#F8FAFC] border border-[var(--vs-border)]">
        <svg viewBox="0 0 160 105" className="w-full max-w-[160px] h-24 mx-auto" aria-label={cur.name}>
          <path d={cur.path} stroke="#f59e0b" strokeWidth="3" strokeLinecap="round" fill="none" />
          <circle cx={angleType === "obtuse" ? 55 : angleType === "straight" ? 80 : 30} cy={90} r="3.5" fill="#0F172A" />
        </svg>
        <div className="space-y-1">
          <p className="text-sm font-semibold text-amber-800 tabular-nums">
            {cur.name} ({cur.deg})
          </p>
          <p className="text-xs text-slate-600">{cur.rule}</p>
          <p className="text-[11px] text-[#85858b]">সব বর্গই আয়ত (৪ কোণ সমকোণ, ৪ বাহু সমান)</p>
        </div>
      </div>
    </div>
  );
}

// =========================================================================
// CHAPTER 13: উপাত্ত সংগ্রহ ও বিন্যস্তকরণ (ট্যালি ও চিত্রলেখ)
// =========================================================================
function Ch13DataLab({ playChime }: Pick<DomainVisualStageProps, "playChime">) {
  const [counts, setCounts] = useState([5, 4, 6, 7]); // আপেল, কলা, পেয়ারা, আনারস (পৃ. ১৫১)
  const fruits = ["আপেল", "কলা", "পেয়ারা", "আনারস"];

  const renderTallyGroups = (n: number) => {
    const groups = Math.floor(n / 5);
    const rem = n % 5;
    return (
      <span className="inline-flex items-center gap-2 font-mono text-xs text-amber-800 tabular-nums">
        {Array.from({ length: groups }).map((_, g) => (
          <span key={g} className="relative inline-block tracking-widest border-b border-slate-200">
            ||||
            <span className="absolute inset-0 flex items-center justify-center text-[#f59e0b] font-bold">/</span>
          </span>
        ))}
        {rem > 0 && <span>{"|".repeat(rem)}</span>}
      </span>
    );
  };

  return (
    <div className="bg-white/95 shadow-2xs border border-[var(--vs-border)] rounded-xl p-3 space-y-2.5">
      <div className="flex items-center justify-between text-xs text-slate-600">
        <span className="flex items-center gap-1.5">
          <BarChart3 className="w-4 h-4 text-[#f59e0b]" strokeWidth={1.5} />
          ট্যালি চিহ্ন (৫-এর দল) ও চিত্রলেখ (পৃ. ১৫০–১৫১)
        </span>
      </div>
      <div className="space-y-1.5">
        {fruits.map((name, idx) => (
          <div
            key={name}
            className="h-9 px-2.5 rounded-lg bg-[#F8FAFC] border border-[var(--vs-border)] flex items-center justify-between gap-2"
          >
            <span className="text-xs font-medium text-slate-900 w-16 shrink-0">{name}</span>
            <div className="flex-1 flex items-center">{renderTallyGroups(counts[idx])}</div>
            <div className="flex items-center gap-1.5 shrink-0 tabular-nums">
              <button
                type="button"
                onClick={() => {
                  setCounts((prev) => prev.map((v, i) => (i === idx ? Math.max(1, v - 1) : v)));
                  playChime("click");
                }}
                className="w-6 h-6 rounded bg-[var(--vs-tint)] text-xs text-slate-600 cursor-pointer"
              >
                −
              </button>
              <span className="text-xs font-semibold text-slate-900 w-5 text-center">
                {toBnDigits(counts[idx])}
              </span>
              <button
                type="button"
                onClick={() => {
                  setCounts((prev) => prev.map((v, i) => (i === idx ? Math.min(12, v + 1) : v)));
                  playChime("click");
                }}
                className="w-6 h-6 rounded bg-[var(--vs-tint)] text-xs text-amber-800 cursor-pointer"
              >
                +
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// =========================================================================
// MAIN CLASS 3 MATH 2026 VISUAL STAGE HOST
// =========================================================================
export default function Class3Math2026VisualStage({
  deckId,
  slideId,
  currentSlide,
  deck,
  playChime,
  handleSpeak,
  isFullTheater,
}: DomainVisualStageProps) {
  const renderChapterLab = () => {
    if (deckId.includes("ch1-")) return <Ch1PlaceValueLab playChime={playChime} handleSpeak={handleSpeak} />;
    if (deckId.includes("ch2-") || deckId.includes("ch3-") || deckId.includes("ch4-")) {
      return <Ch2To4ArithmeticLab deckId={deckId} playChime={playChime} handleSpeak={handleSpeak} />;
    }
    if (
      deckId.includes("ch5-") ||
      deckId.includes("ch6-") ||
      deckId.includes("ch7-") ||
      deckId.includes("ch8-")
    ) {
      return <Ch5To8MulDivLab deckId={deckId} playChime={playChime} />;
    }
    if (deckId.includes("ch9-")) return <Ch9FractionLab playChime={playChime} />;
    if (deckId.includes("ch10-")) return <Ch10CurrencyLab playChime={playChime} />;
    if (deckId.includes("ch11-")) return <Ch11MeasurementLab playChime={playChime} />;
    if (deckId.includes("ch12-")) return <Ch12GeometryLab playChime={playChime} />;
    return <Ch13DataLab playChime={playChime} />;
  };

  const getHeaderIcon = () => {
    if (deckId.includes("ch10-")) return <Coins className="w-4 h-4 text-[#f59e0b]" strokeWidth={1.5} />;
    if (deckId.includes("ch11-")) return <Ruler className="w-4 h-4 text-[#f59e0b]" strokeWidth={1.5} />;
    if (deckId.includes("ch12-")) return <Compass className="w-4 h-4 text-[#f59e0b]" strokeWidth={1.5} />;
    if (deckId.includes("ch13-")) return <BarChart3 className="w-4 h-4 text-[#f59e0b]" strokeWidth={1.5} />;
    if (deckId.includes("ch9-")) return <Layers className="w-4 h-4 text-[#f59e0b]" strokeWidth={1.5} />;
    return <Calculator className="w-4 h-4 text-[#f59e0b]" strokeWidth={1.5} />;
  };

  return (
    <div
      className={`w-full rounded-2xl bg-[#F8FAFC] border border-[var(--vs-border)] p-4 flex flex-col justify-between gap-3 text-slate-900 ${
        isFullTheater ? "min-h-[360px]" : ""
      }`}
    >
      {/* Header */}
      <div className="flex items-start justify-between gap-3 pb-3 border-b border-[var(--vs-border)]">
        <div className="min-w-0">
          <div className="flex items-center gap-2 text-xs text-[#85858b]">
            {getHeaderIcon()}
            <span>তৃতীয় শ্রেণি · প্রাথমিক গণিত ল্যাব</span>
          </div>
          <h3 className="text-sm sm:text-base font-semibold text-slate-900 truncate mt-1">
            {deck.unit}
          </h3>
        </div>
        <span className="text-xs font-medium text-slate-600 tabular-nums shrink-0 pt-0.5">
          স্লাইড {toBnDigits(slideId)}/{toBnDigits(deck.totalSlides)}
        </span>
      </div>

      {/* Manipulative Module */}
      {renderChapterLab()}

      {/* Footer */}
      <div className="flex items-center justify-between gap-2 pt-3 border-t border-[var(--vs-border)] text-xs text-slate-600">
        <span className="truncate">{currentSlide.subtitle || currentSlide.title}</span>
        <button
          type="button"
          onClick={() => handleSpeak(currentSlide.content.englishText?.[0] || currentSlide.title)}
          className="h-8 px-2.5 rounded-lg bg-[var(--vs-tint)] hover:bg-[#2c2c31] border border-[var(--vs-border)] text-amber-800 font-medium flex items-center gap-1.5 shrink-0 cursor-pointer"
        >
          <Volume2 className="w-3.5 h-3.5" strokeWidth={1.5} />
          <span>শুনুন</span>
        </button>
      </div>
    </div>
  );
}
