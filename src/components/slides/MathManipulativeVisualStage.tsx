"use client";

import { useState } from "react";
import { Volume2 } from "lucide-react";
import { toBnDigits } from "@/utils/bnDigits";
import type { DomainVisualStageProps } from "./BanglaSahityaVisualStage";

const PP_SHAPES = [
  { name: "গোল (বৃত্ত)", symbol: "⚪", corners: "০টি কোণা", example: "ফুটবল, চাঁদ, চাকা" },
  { name: "তিনকোনা (ত্রিভুজ)", symbol: "🔺", corners: "৩টি কোণা ও ৩টি বাহু", example: "সিঙাড়া, পাহাড়ের চূড়া" },
  { name: "চারকোনা (চতুর্ভুজ)", symbol: "🟦", corners: "৪টি কোণা ও ৪টি বাহু", example: "পাঠ্যবই, ব্ল্যাকবোর্ড, জানালা" },
];

export default function MathManipulativeVisualStage({
  deckId,
  slideId,
  deck,
  playChime,
  handleSpeak,
  isFullTheater = false,
}: DomainVisualStageProps) {
  // Pre-Primary state
  const [ppCount, setPpCount] = useState<number>(5);
  const [ppShapeIdx, setPpShapeIdx] = useState<number>(0);

  // Place-value state (Class 2 & Class 3)
  const [hundreds, setHundreds] = useState<number>(deckId === "c3-math-numbers-addition" ? 3 : 0);
  const [tens, setTens] = useState<number>(4);
  const [ones, setOnes] = useState<number>(5);

  // Fraction state (Class 5)
  const [numerator, setNumerator] = useState<number>(3);
  const [denominator, setDenominator] = useState<number>(4);

  const includeHundreds = deckId === "c3-math-numbers-addition";
  const computedNumber = (includeHundreds ? hundreds * 100 : 0) + tens * 10 + ones;
  const isEven = computedNumber % 2 === 0;

  const isProper = numerator < denominator;
  const wholePart = Math.floor(numerator / denominator);
  const remPart = numerator % denominator;

  return (
    <div
      className={`w-full h-full rounded-3xl vs-storybook-canvas border p-4 sm:p-5 flex flex-col justify-between text-slate-900 shadow-md select-none ${
        isFullTheater ? "min-h-[470px]" : "min-h-[380px]"
      }`}
    >
      {/* Header */}
      <div className="flex items-center justify-between gap-2 pb-3 border-b border-[var(--vs-border)]">
        <div className="flex items-center gap-2.5 min-w-0">
          <span className="w-10 h-10 rounded-2xl bg-amber-500/20 border border-amber-400/40 flex items-center justify-center text-xl shrink-0">
            {deck.thumbnailEmoji || "🔢"}
          </span>
          <div className="min-w-0">
            <span className="text-[11px] font-bold text-amber-800 block truncate">
              {deck.grade} • গণিত ম্যানিপুলেটিভ ল্যাব
            </span>
            <h4 className="text-xs sm:text-sm font-bold text-slate-900 truncate">
              {deck.lesson}
            </h4>
          </div>
        </div>
        <span className="px-2.5 py-1 rounded-full bg-amber-600 text-white text-[11px] font-bold shrink-0">
          স্লাইড {toBnDigits(slideId)}/{toBnDigits(deck.slides.length)}
        </span>
      </div>

      {/* 1. Pre-Primary Counting & Shapes Lab */}
      {deckId === "pp-math-numbers-shapes" && (
        <div className="my-3 flex-1 flex flex-col justify-between gap-3">
          <div className="p-3.5 rounded-2xl bg-white/95 shadow-2xs border border-amber-500/30 space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-amber-800">
                🍎 ছবি গুনে সংখ্যা শিখি (০ থেকে ১০):
              </span>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => {
                    const next = Math.max(0, ppCount - 1);
                    setPpCount(next);
                    playChime("click");
                  }}
                  className="w-8 h-8 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-900 font-bold cursor-pointer"
                >
                  −
                </button>
                <span className="px-3 py-1 rounded-lg bg-amber-500 text-slate-950 font-extrabold text-base">
                  {toBnDigits(ppCount)}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    const next = Math.min(10, ppCount + 1);
                    setPpCount(next);
                    playChime("click");
                  }}
                  className="w-8 h-8 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-bold cursor-pointer"
                >
                  +
                </button>
              </div>
            </div>

            <div className="min-h-[48px] p-2.5 rounded-xl bg-white/95 shadow-2xs border border-slate-200 flex items-center justify-center gap-2 flex-wrap">
              {ppCount === 0 ? (
                <span className="text-xs font-semibold text-slate-600">
                  খালি ঝুড়ি = ০ (শূন্যটি আপেল!)
                </span>
              ) : (
                Array.from({ length: ppCount }).map((_, idx) => (
                  <span key={idx} className="text-2xl">
                    🍎
                  </span>
                ))
              )}
            </div>
          </div>

          <div className="p-3 rounded-2xl bg-white/95 shadow-2xs border border-slate-200 space-y-2">
            <div className="grid grid-cols-3 gap-1.5">
              {PP_SHAPES.map((sh, idx) => (
                <button
                  key={sh.name}
                  type="button"
                  onClick={() => {
                    setPpShapeIdx(idx);
                    playChime("click");
                    handleSpeak(`${sh.name}। ${sh.corners}`);
                  }}
                  className={`p-2 rounded-xl border text-xs font-bold cursor-pointer ${
                    ppShapeIdx === idx
                      ? "bg-amber-500 text-slate-950 border-amber-300"
                      : "bg-white shadow-2xs text-slate-800 border-slate-200"
                  }`}
                >
                  <span className="text-lg block">{sh.symbol}</span>
                  <span>{sh.name}</span>
                </button>
              ))}
            </div>
            <p className="text-xs text-slate-700 text-center">
              <strong className="text-amber-800">{PP_SHAPES[ppShapeIdx].corners}</strong> • উদাহরণ: {PP_SHAPES[ppShapeIdx].example}
            </p>
          </div>
        </div>
      )}

      {/* 2. Class 2 & Class 3 Interactive Place Value Abacus */}
      {(deckId === "c2-math-place-value-addition" ||
        deckId === "c3-math-numbers-addition") && (
        <div className="my-3 flex-1 flex flex-col justify-between gap-3">
          <div
            className={`grid gap-2.5 ${
              includeHundreds ? "grid-cols-3" : "grid-cols-2"
            }`}
          >
            {includeHundreds && (
              <div className="p-3 rounded-2xl bg-white shadow-2xs border border-purple-500/40 text-center space-y-2">
                <span className="text-xs font-bold text-purple-700 block">
                  শতক (×১০০)
                </span>
                <div className="text-2xl font-extrabold text-slate-900">
                  {toBnDigits(hundreds)}
                </div>
                <div className="flex items-center justify-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => {
                      setHundreds((h) => Math.max(0, h - 1));
                      playChime("click");
                    }}
                    className="w-7 h-7 rounded-lg bg-slate-100 hover:bg-slate-200 font-bold cursor-pointer"
                  >
                    −
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setHundreds((h) => Math.min(9, h + 1));
                      playChime("click");
                    }}
                    className="w-7 h-7 rounded-lg bg-purple-600 hover:bg-purple-500 font-bold cursor-pointer"
                  >
                    +
                  </button>
                </div>
              </div>
            )}

            <div className="p-3 rounded-2xl bg-white shadow-2xs border border-emerald-500/40 text-center space-y-2">
              <span className="text-xs font-bold text-[#006A4E] block">
                দশক (×১০)
              </span>
              <div className="text-2xl font-extrabold text-slate-900">
                {toBnDigits(tens)}
              </div>
              <div className="flex items-center justify-center gap-1.5">
                <button
                  type="button"
                  onClick={() => {
                    setTens((t) => Math.max(0, t - 1));
                    playChime("click");
                  }}
                  className="w-7 h-7 rounded-lg bg-slate-100 hover:bg-slate-200 font-bold cursor-pointer"
                >
                  −
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setTens((t) => Math.min(9, t + 1));
                    playChime("click");
                  }}
                  className="w-7 h-7 rounded-lg bg-emerald-600 hover:bg-emerald-500 font-bold cursor-pointer"
                >
                  +
                </button>
              </div>
            </div>

            <div className="p-3 rounded-2xl bg-white shadow-2xs border border-amber-500/40 text-center space-y-2">
              <span className="text-xs font-bold text-amber-800 block">
                একক (×১)
              </span>
              <div className="text-2xl font-extrabold text-slate-900">
                {toBnDigits(ones)}
              </div>
              <div className="flex items-center justify-center gap-1.5">
                <button
                  type="button"
                  onClick={() => {
                    setOnes((o) => Math.max(0, o - 1));
                    playChime("click");
                  }}
                  className="w-7 h-7 rounded-lg bg-slate-100 hover:bg-slate-200 font-bold cursor-pointer"
                >
                  −
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setOnes((o) => Math.min(9, o + 1));
                    playChime("click");
                  }}
                  className="w-7 h-7 rounded-lg bg-amber-600 hover:bg-amber-500 font-bold cursor-pointer"
                >
                  +
                </button>
              </div>
            </div>
          </div>

          <div className="p-3.5 rounded-2xl bg-white/95 shadow-2xs border border-amber-400/30 flex items-center justify-between gap-3 flex-wrap">
            <div>
              <div className="flex items-center gap-2">
                <span className="text-2xl sm:text-3xl font-extrabold text-amber-800">
                  সংখ্যা: {toBnDigits(computedNumber)}
                </span>
                <span
                  className={`px-2 py-0.5 rounded-full text-[11px] font-bold ${
                    isEven
                      ? "bg-emerald-500/20 text-[#006A4E] border border-emerald-400/40"
                      : "bg-sky-500/20 text-sky-800 border border-sky-400/40"
                  }`}
                >
                  {isEven ? "জোড় সংখ্যা" : "বিজোড় সংখ্যা"}
                </span>
              </div>
              <p className="text-xs text-slate-700 mt-1">
                বিস্তারিত মান:{" "}
                {includeHundreds ? `${toBnDigits(hundreds * 100)} + ` : ""}
                {toBnDigits(tens * 10)} + {toBnDigits(ones)} ={" "}
                {toBnDigits(computedNumber)}
              </p>
            </div>
            <button
              type="button"
              onClick={() =>
                handleSpeak(
                  `গঠিত সংখ্যাটি হলো ${toBnDigits(computedNumber)}। এটি একটি ${
                    isEven ? "জোড়" : "বিজোড়"
                  } সংখ্যা।`
                )
              }
              className="px-3 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
            >
              <Volume2 className="w-4 h-4" />
              <span>শুনুন</span>
            </button>
          </div>
        </div>
      )}

      {/* 3. Class 5 Fraction Visualizer */}
      {deckId === "c5-math-common-fractions" && (
        <div className="my-3 flex-1 flex flex-col justify-between gap-3">
          <div className="grid grid-cols-2 gap-2.5">
            <div className="p-3 rounded-2xl bg-white shadow-2xs border border-emerald-500/40 flex items-center justify-between">
              <div>
                <span className="text-[11px] font-bold text-[#006A4E] block">
                  লব (উপরে)
                </span>
                <span className="text-2xl font-extrabold text-slate-900">
                  {toBnDigits(numerator)}
                </span>
              </div>
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => {
                    setNumerator((n) => Math.max(1, n - 1));
                    playChime("click");
                  }}
                  className="w-7 h-7 rounded-lg bg-slate-100 hover:bg-slate-200 font-bold cursor-pointer"
                >
                  −
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setNumerator((n) => Math.min(8, n + 1));
                    playChime("click");
                  }}
                  className="w-7 h-7 rounded-lg bg-emerald-600 hover:bg-emerald-500 font-bold cursor-pointer"
                >
                  +
                </button>
              </div>
            </div>

            <div className="p-3 rounded-2xl bg-white shadow-2xs border border-amber-500/40 flex items-center justify-between">
              <div>
                <span className="text-[11px] font-bold text-amber-800 block">
                  হর (নিচে)
                </span>
                <span className="text-2xl font-extrabold text-slate-900">
                  {toBnDigits(denominator)}
                </span>
              </div>
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => {
                    setDenominator((d) => Math.max(2, d - 1));
                    playChime("click");
                  }}
                  className="w-7 h-7 rounded-lg bg-slate-100 hover:bg-slate-200 font-bold cursor-pointer"
                >
                  −
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setDenominator((d) => Math.min(8, d + 1));
                    playChime("click");
                  }}
                  className="w-7 h-7 rounded-lg bg-amber-600 hover:bg-amber-500 font-bold cursor-pointer"
                >
                  +
                </button>
              </div>
            </div>
          </div>

          {/* Visual Fraction Bar(s) */}
          <div className="p-3.5 rounded-2xl bg-white/95 shadow-2xs border border-slate-200 space-y-2.5">
            <div className="space-y-1.5">
              {Array.from({
                length: Math.max(1, Math.ceil(numerator / denominator)),
              }).map((_, barIdx) => {
                const filledInThisBar = Math.max(
                  0,
                  Math.min(denominator, numerator - barIdx * denominator)
                );
                return (
                  <div
                    key={barIdx}
                    className="grid gap-1"
                    style={{
                      gridTemplateColumns: `repeat(${denominator}, minmax(0, 1fr))`,
                    }}
                  >
                    {Array.from({ length: denominator }).map((__, segIdx) => (
                      <div
                        key={segIdx}
                        className={`h-8 rounded-lg border flex items-center justify-center text-[11px] font-bold transition-colors ${
                          segIdx < filledInThisBar
                            ? "bg-emerald-500 text-slate-950 border-emerald-300"
                            : "bg-white shadow-2xs text-slate-500 border-slate-200"
                        }`}
                      >
                        ১/{toBnDigits(denominator)}
                      </div>
                    ))}
                  </div>
                );
              })}
            </div>

            <div className="flex items-center justify-between gap-2 flex-wrap pt-1">
              <div>
                <span className="text-lg font-extrabold text-amber-800">
                  ভগ্নাংশ: {toBnDigits(numerator)}/{toBnDigits(denominator)}
                </span>
                <span className="ml-2 px-2 py-0.5 rounded-full text-[11px] font-bold bg-purple-500/20 text-purple-900 border border-purple-400/30">
                  {isProper ? "প্রকৃত ভগ্নাংশ (লব < হর)" : "অপ্রকৃত ভগ্নাংশ (লব ≥ হর)"}
                </span>
                {!isProper && (
                  <p className="text-xs text-slate-700 mt-0.5">
                    মান:{" "}
                    {remPart === 0
                      ? `${toBnDigits(wholePart)} (পূর্ণ সংখ্যা)`
                      : `${toBnDigits(wholePart)} সমস্ত ${toBnDigits(remPart)}/${toBnDigits(denominator)} (মিশ্র ভগ্নাংশ)`}
                  </p>
                )}
              </div>
              <button
                type="button"
                onClick={() =>
                  handleSpeak(
                    `${toBnDigits(denominator)} ভাগের ${toBnDigits(numerator)} ভাগ। এটি একটি ${
                      isProper ? "প্রকৃত" : "অপ্রকৃত"
                    } ভগ্নাংশ।`
                  )
                }
                className="px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
              >
                <Volume2 className="w-3.5 h-3.5" />
                <span>ব্যাখ্যা শুনুন</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Footer */}
      <div className="pt-2.5 border-t border-[var(--vs-border)] flex items-center justify-between text-[11px] text-slate-600">
        <span>এনসিটিবি প্রাথমিক গণিত ল্যাব ২০২৬</span>
        <span className="text-amber-800 font-semibold">+ / − বোতামে ক্লিক করে পরীক্ষা করো</span>
      </div>
    </div>
  );
}
