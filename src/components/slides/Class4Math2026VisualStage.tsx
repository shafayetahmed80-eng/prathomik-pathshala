"use client";

import React, { useState } from "react";
import { Volume2 } from "lucide-react";
import type { DomainVisualStageProps } from "./BanglaSahityaVisualStage";
import { toBnDigits } from "@/utils/bnDigits";

// Shared compact pill tab selector matching the dark-glass Math & English visual stages
function MathTabBar<T extends string>({
  tabs,
  active,
  onSelect,
}: {
  tabs: readonly { id: T; label: string }[];
  active: T;
  onSelect: (id: T) => void;
}) {
  return (
    <div className="flex flex-wrap gap-1.5">
      {tabs.map((t) => (
        <button
          key={t.id}
          type="button"
          onClick={() => onSelect(t.id)}
          className={`px-2.5 py-1.5 rounded-xl text-xs font-bold transition-colors ${
            active === t.id
              ? "bg-amber-600 text-white shadow-sm"
              : "bg-white shadow-2xs text-slate-700 hover:bg-slate-100"
          }`}
        >
          {t.label}
        </button>
      ))}
    </div>
  );
}

// =========================================================================
// CHAPTER 1: সংখ্যা ও স্থানীয় মান
// =========================================================================
function Ch1PlaceValueStage({ playChime, handleSpeak }: Pick<DomainVisualStageProps, "playChime" | "handleSpeak">) {
  const [tab, setTab] = useState<"comma" | "cards" | "pattern">("comma");
  const [system, setSystem] = useState<"deshi" | "intl">("deshi");
  const [numPresetIdx, setNumPresetIdx] = useState(0);
  const [cardMode, setCardMode] = useState<"max" | "min" | "even" | "odd">("max");
  const [revealedPatternSteps, setRevealedPatternSteps] = useState(1);

  const presets = [
    { raw: "4318507", deshi: "৪৩,১৮,৫০৭", intl: "4,318,507", intlBn: "৪,৩১৮,৫০৭", wordsDeshi: "তেতাল্লিশ লক্ষ আঠারো হাজার পাঁচশত সাত", wordsIntl: "চার মিলিয়ন তিনশত আঠারো হাজার পাঁচশত সাত" },
    { raw: "8405731", deshi: "৮৪,০৫,৭৩১", intl: "8,405,731", intlBn: "৮,৪০৫,৭৩১", wordsDeshi: "চুরাশি লক্ষ পাঁচ হাজার সাতশত একত্রিশ", wordsIntl: "আট মিলিয়ন চারশত পাঁচ হাজার সাতশত একত্রিশ" },
    { raw: "1213212", deshi: "১২,১৩,২১২", intl: "1,213,212", intlBn: "১,২১৩,২১২", wordsDeshi: "বারো লক্ষ তেরো হাজার দুইশত বারো (১২ লক্ষ+১২ হাজার+১২ শত+১২)", wordsIntl: "এক মিলিয়ন দুইশত তেরো হাজার দুইশত বারো" },
    { raw: "10000000", deshi: "১,০০,০০,০০০", intl: "10,000,000", intlBn: "১০,০০০,০০০", wordsDeshi: "এক কোটি (১০০ লক্ষ)", wordsIntl: "দশ মিলিয়ন" },
  ];

  const activePreset = presets[numPresetIdx];
  const digitsPadded = activePreset.raw.padStart(8, "0").split("");
  const places = ["কোটি", "নিযুত", "লক্ষ", "অযুত", "হাজার", "শতক", "দশক", "একক"];

  const cardOutputs = {
    max: { cards: "৭, ৫, ০, ৪, ৮, ১, ৩", result: "৮৭,৫৪,৩১০", note: "সবচেয়ে বড় অঙ্ক বামে ও ০ সবার ডানে বসিয়ে বৃহত্তম সংখ্যা!" },
    min: { cards: "৭, ৫, ০, ৪, ৮, ১, ৩", result: "১০,৩৪,৫৭৮", note: "শুরুতে ০ বসে না! তাই ১-এর পরে ২য় ঘরে ০ বসাতে হয়।" },
    even: { cards: "৪, ৮, ৮, ৬, ০, ৭", result: "৮৮,৭৬,৪০ (৮৮৭৬৪০)", note: "শেষ অঙ্ক ০ (জোড়), বাকি অঙ্কগুলো বড় থেকে ছোট সাজানো!" },
    odd: { cards: "০, ৫, ২, ৮, ৬, ৩", result: "২০,৩৬,৮৫ (২০৩৬৮৫)", note: "ক্ষুদ্রতম বিজোড়: শুরুতে ২, পরে ০, আর শেষে ছোট বিজোড় ৫!" },
  };

  return (
    <div className="flex-1 flex flex-col justify-between gap-2.5">
      <MathTabBar
        tabs={[
          { id: "comma", label: "দেশীয় ও মিলিয়ন কমা" },
          { id: "cards", label: "সংখ্যা কার্ড (বড়/ছোট)" },
          { id: "pattern", label: "ফিবোনাচ্চি প্যাটার্ন" },
        ]}
        active={tab}
        onSelect={(id) => { setTab(id); playChime("click"); }}
      />

      {tab === "comma" && (
        <div className="flex-1 flex flex-col justify-between gap-2 bg-[#F8FAFC] border border-[var(--vs-border)] rounded-2xl p-3">
          <div className="flex flex-wrap gap-1.5">
            {presets.map((p, idx) => (
              <button
                key={p.raw}
                type="button"
                onClick={() => { setNumPresetIdx(idx); playChime("click"); }}
                className={`px-2.5 py-1 rounded-lg text-xs font-bold border ${numPresetIdx === idx ? "bg-amber-600 border-amber-400 text-slate-900" : "bg-white shadow-2xs border-slate-200 text-slate-700"}`}
              >
                {system === "deshi" ? p.deshi : p.intlBn}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-4 sm:grid-cols-8 gap-1">
            {places.map((label, i) => (
              <div key={label} className={`rounded-xl p-1.5 text-center border ${digitsPadded[i] !== "0" || i >= 1 ? "bg-white shadow-2xs border-amber-500/30" : "bg-[#F8FAFC] border-[var(--vs-border)] opacity-50"}`}>
                <div className="text-[10px] text-amber-800 font-bold">{label}</div>
                <div className="text-base font-black text-slate-900">{toBnDigits(digitsPadded[i])}</div>
              </div>
            ))}
          </div>

          <div className="flex items-center justify-between gap-2 flex-wrap bg-white shadow-2xs rounded-xl p-2.5 border border-[var(--vs-border)]">
            <div>
              <div className="flex gap-1.5 mb-1">
                <button
                  type="button"
                  onClick={() => { setSystem("deshi"); playChime("click"); }}
                  className={`px-2 py-0.5 rounded text-[11px] font-bold ${system === "deshi" ? "bg-emerald-600 text-slate-900" : "bg-white shadow-2xs text-slate-700"}`}
                >
                  দেশীয় (৩-২-২)
                </button>
                <button
                  type="button"
                  onClick={() => { setSystem("intl"); playChime("click"); }}
                  className={`px-2 py-0.5 rounded text-[11px] font-bold ${system === "intl" ? "bg-sky-600 text-slate-900" : "bg-white shadow-2xs text-slate-700"}`}
                >
                  আন্তর্জাতিক (৩-৩-৩ মিলিয়ন)
                </button>
              </div>
              <p className="text-sm font-black text-amber-800">{system === "deshi" ? activePreset.deshi : activePreset.intlBn}</p>
              <p className="text-xs text-slate-700">{system === "deshi" ? activePreset.wordsDeshi : activePreset.wordsIntl}</p>
            </div>
            <button
              type="button"
              onClick={() => handleSpeak(system === "deshi" ? activePreset.wordsDeshi : activePreset.wordsIntl)}
              className="p-2 rounded-xl bg-amber-600 hover:bg-amber-500 text-white shrink-0"
              title="শুনুন"
            >
              <Volume2 className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {tab === "cards" && (
        <div className="flex-1 flex flex-col justify-between gap-2 bg-[#F8FAFC] border border-[var(--vs-border)] rounded-2xl p-3">
          <div className="grid grid-cols-2 gap-1.5">
            {([
              ["max", "বৃহত্তম সংখ্যা"],
              ["min", "ক্ষুদ্রতম (সতর্কতা ০!)"],
              ["even", "বৃহত্তম জোড় (পৃ. ২১)"],
              ["odd", "ক্ষুদ্রতম বিজোড় (পৃ. ২১)"],
            ] as const).map(([key, label]) => (
              <button
                key={key}
                type="button"
                onClick={() => { setCardMode(key); playChime("correct"); }}
                className={`px-2.5 py-2 rounded-xl text-xs font-bold border ${cardMode === key ? "bg-emerald-600 border-emerald-400 text-slate-900" : "bg-white shadow-2xs border-[var(--vs-border)] text-slate-700"}`}
              >
                {label}
              </button>
            ))}
          </div>
          <div className="p-3 rounded-xl bg-white shadow-2xs border border-emerald-500/30 space-y-1">
            <p className="text-xs text-slate-600">প্রদত্ত কার্ড: <span className="text-slate-900 font-bold">{cardOutputs[cardMode].cards}</span></p>
            <p className="text-xl font-black text-[#006A4E]">{cardOutputs[cardMode].result}</p>
            <p className="text-xs text-amber-900">{cardOutputs[cardMode].note}</p>
          </div>
        </div>
      )}

      {tab === "pattern" && (
        <div className="flex-1 flex flex-col justify-between gap-2 bg-[#F8FAFC] border border-[var(--vs-border)] rounded-2xl p-3">
          <p className="text-xs font-bold text-amber-800">পাঠ্যবইয়ের প্যাটার্ন (পৃষ্ঠা ২০): পূর্ববর্তী ২টি পদের যোগফল = পরের পদ!</p>
          <div className="flex flex-wrap items-center gap-1.5">
            {["০", "৭", "৭", "১৪", "২১", "৩৫", "৫৬"].map((val, idx) => {
              const hidden = idx >= 4 && idx >= 3 + revealedPatternSteps;
              return (
                <div key={idx} className={`px-3 py-2 rounded-xl border font-black text-sm ${hidden ? "bg-white shadow-2xs border-dashed border-amber-400 text-amber-800" : "bg-white shadow-2xs border-emerald-500/40 text-slate-900"}`}>
                  {hidden ? "❓" : val}
                </div>
              );
            })}
          </div>
          <div className="flex items-center justify-between gap-2">
            <p className="text-xs text-slate-700">যেমন: ৭ + ১৪ = ২১, ১৪ + ২১ = ৩৫, ২১ + ৩৫ = ৫৬</p>
            <button
              type="button"
              onClick={() => { setRevealedPatternSteps((s) => (s >= 3 ? 0 : s + 1)); playChime(revealedPatternSteps >= 2 ? "fanfare" : "correct"); }}
              className="px-3 py-1.5 rounded-xl bg-amber-600 hover:bg-amber-500 text-white text-xs font-bold shrink-0"
            >
              {revealedPatternSteps >= 3 ? "রিসেট" : "পরের পদ দেখো (+১)"}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

// =========================================================================
// CHAPTER 2–4: যোগ-বিয়োগ, গুণ, ভাগ ক্যালকুলেশন বোর্ড
// =========================================================================
function Ch2To4ArithmeticStage({ deckId, playChime, handleSpeak }: Pick<DomainVisualStageProps, "deckId" | "playChime" | "handleSpeak">) {
  const [selectedEx, setSelectedEx] = useState(0);

  const examples = deckId.includes("ch2")
    ? [
        { title: "৪টি সংখ্যার যোগ (পৃ. ৩৮)", expr: "৪৭০২৩৮ + ৮২০৩১ + ২৯৫৬ + ৫১১৬৯", result: "৬,০৬,৩৯৪", steps: ["একক-দশক সোজাসুজি নিচে বসাও", "একক ঘর যোগ: ৮+১+৬+৯ = ২৪ (৪, হাতে ২)", "সর্বমোট যোগফল = ৬,০৬,৩৯৪"] },
        { title: "বিয়োজন-বিয়োজ্য বিয়োগ (পৃ. ৩৮)", expr: "৮৫২০১৬ − ৯৮২০১", result: "৭,৫৩,৮১৫", steps: ["বিয়োজন (৮৫২০১৬) থেকে বিয়োজ্য (৯৮২০১) বাদ", "১০-এর ঘরে ধার নিয়ে ৮-২ ও ৫-৯ হিসাব", "সঠিক বিয়োগফল = ৭,৫৩,৮১৫"] },
        { title: "বয়সের অঙ্ক (মাতা-পিতা-পুত্র)", expr: "পুত্র ১৮, পিতা +২৩, মাতা = পিতা + ৫", result: "মাতার বয়স ৪৬ বছর", steps: ["পিতার বয়স = ১৮ + ২৩ = ৪১ বছর", "মাতা পিতার চেয়ে ৫ বছরের বড়", "মাতার বয়স = ৪১ + ৫ = ৪৬ বছর"] },
      ]
    : deckId.includes("ch3")
    ? [
        { title: "৩ অঙ্কের গুণ (শূন্যসহ, পৃ. ৫৫)", expr: "৪৮৭ × ৬০৯", result: "২,৯৬,৫৮৩", steps: ["৪৮৭ × ৯ = ৪,৩৮৩", "দশকের ঘর ০ তাই শূন্যের ধাপ বাদ (০০০)", "৪৮৭ × ৬০০ = ২,৯২,২০০ → মোট ২,৯৬,৫৮৩"] },
        { title: "সহজ কৌশলে গুণ (পৃ. ৫২)", expr: "২৪ × ৯৯ = ২৪ × (১০০ − ১)", result: "২,৩৭৬", steps: ["৯৯-কে লিখি (১০০ − ১)", "২৪ × ১০০ − ২৪ × ১ = ২৪০০ − ২৪", "সহজ বিয়োগফলে উত্তর = ২,৩৭৬"] },
        { title: "তিন অঙ্কের গুণ ও শূন্য কৌশল", expr: "৩৫০ × ২৩৬", result: "৮২,৬০০", steps: ["ডানের ০ আলাদা রেখে ৩৫ × ২৩৬ গুণ করো", "৩৫ × ২৩৬ = ৮,২৬০", "শেষে ০ বসিয়ে উত্তর = ৮২,৬০০"] },
      ]
    : [
        { title: "ভাজ্য-ভাজক যাচাই (পৃ. ৭২)", expr: "৪৩৮০ ÷ ৬০", result: "ভাগফল ৭৩, ভাগশেষ ০", steps: ["০ কেটে সহজ: ৪৩৮ ÷ ৬", "৬ × ৭ = ৪২, হাতে ১ (১৮), ৬ × ৩ = ১৮", "যাচাই: ৬০ × ৭৩ + ০ = ৪,৩৮০!"] },
        { title: "অবশিষ্ট ভাগশেষ সতর্কতা!", expr: "৮০ ÷ ৩০ (≠ ২ ভাগশেষ ২!)", result: "ভাগফল ২, ভাগশেষ ২০", steps: ["শূন্য কেটে ৮ ÷ ৩ করলে ভাগফল ২, ভাগশেষ ২ থাকে", "কিন্তু মূল ভাগশেষে কাটা শূন্যটি ফিরিয়ে আনতে হয়!", "তাই আসল ভাগশেষ = ২০! (৩০×২+২০ = ৮০)"] },
        { title: "খাতা ও শিক্ষার্থী (পৃ. ৭৩)", expr: "৮৫২ ÷ ৪৮", result: "১৭টি করে, বাকি ৩৬টি", steps: ["৪৮ × ১৭ = ৮১৬টি খাতা বিতরণ হয়", "৮৫২ − ৮১৬ = ৩৬টি খাতা অবশিষ্ট থাকে", "যাচাই: ৪৮ × ১৭ + ৩৬ = ৮৫২!"] },
      ];

  const ex = examples[selectedEx];
  return (
    <div className="flex-1 flex flex-col justify-between gap-2.5 bg-[#F8FAFC] border border-[var(--vs-border)] rounded-2xl p-3">
      <div className="flex flex-wrap gap-1.5">
        {examples.map((item, idx) => (
          <button
            key={item.title}
            type="button"
            onClick={() => { setSelectedEx(idx); playChime("click"); }}
            className={`px-2.5 py-1.5 rounded-xl text-xs font-bold border ${selectedEx === idx ? "bg-amber-600 border-amber-400 text-slate-900" : "bg-white shadow-2xs border-slate-200 text-slate-700"}`}
          >
            {item.title}
          </button>
        ))}
      </div>

      <div className="p-3 rounded-xl bg-white shadow-2xs border border-amber-500/30 space-y-2">
        <div className="flex items-center justify-between gap-2">
          <div>
            <p className="text-xs text-slate-600 font-bold">{ex.title}</p>
            <p className="text-base sm:text-lg font-black text-slate-900">{ex.expr}</p>
          </div>
          <button
            type="button"
            onClick={() => { playChime("correct"); handleSpeak(`${ex.title}। ${ex.result}`); }}
            className="px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-black flex items-center gap-1 shrink-0"
          >
            <Volume2 className="w-3.5 h-3.5" /> {ex.result}
          </button>
        </div>
        <div className="space-y-1 border-t border-[var(--vs-border)] pt-2">
          {ex.steps.map((s, i) => (
            <div key={s} className="text-xs text-slate-800 flex items-start gap-2">
              <span className="px-1.5 py-0.5 rounded bg-amber-500/20 text-amber-800 font-black text-[10px]">{toBnDigits(i + 1)}</span>
              <span>{s}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// =========================================================================
// CHAPTER 5: গাণিতিক প্রতীক ও খোলা বাক্য
// =========================================================================
function Ch5OrderAndOpenSentenceStage({ playChime, handleSpeak }: Pick<DomainVisualStageProps, "playChime" | "handleSpeak">) {
  const [tab, setTab] = useState<"order" | "open">("order");
  const [exprIdx, setExprIdx] = useState(0);
  const [stepIdx, setStepIdx] = useState(0);
  const [boxGuess, setBoxGuess] = useState<number | null>(null);
  const [openProblemIdx, setOpenProblemIdx] = useState(0);

  const expressions = [
    {
      label: "১২ + (১৮ − ৩) ÷ ৫",
      steps: [
        "ধাপ ১ (বন্ধনী): ১৮ − ৩ = ১৫ → এখন ১২ + ১৫ ÷ ৫",
        "ধাপ ২ (ভাগ আগে): ১৫ ÷ ৫ = ৩ → এখন ১২ + ৩",
        "ধাপ ৩ (যোগ শেষে): ১২ + ৩ = ১৫ ✅",
      ],
    },
    {
      label: "(৩৬ − ৬) × ২ ÷ ৫",
      steps: [
        "ধাপ ১ (বন্ধনী): ৩৬ − ৬ = ৩০ → এখন ৩০ × ২ ÷ ৫",
        "ধাপ ২ (বাম থেকে গুণ): ৩০ × ২ = ৬০ → এখন ৬০ ÷ ৫",
        "ধাপ ৩ (ভাগ): ৬০ ÷ ৫ = ১২ ✅",
      ],
    },
    {
      label: "৭৮ − ২ × (৯ + ১৫)",
      steps: [
        "ধাপ ১ (বন্ধনী): ৯ + ১৫ = ২৪ → এখন ৭৮ − ২ × ২৪",
        "ধাপ ২ (গুণ আগে): ২ × ২৪ = ৪৮ → এখন ৭৮ − ৪৮",
        "ধাপ ৩ (বিয়োগ): ৭৮ − ৪৮ = ৩০ ✅",
      ],
    },
  ];

  const openProblems = [
    { prompt: "□ + ১৫ = ২৪ হলে □-এ কত বসবে?", target: 9, options: [7, 9, 11, 39], hint: "২৪ − ১৫ = ৯" },
    { prompt: "৬ × □ = ৪২ হলে □-এ কত বসবে?", target: 7, options: [6, 7, 8, 36], hint: "৪২ ÷ ৬ = ৭" },
    { prompt: "(□ − ৮) ÷ ২ = ১০ হলে □-এ কত বসবে?", target: 28, options: [12, 18, 20, 28], hint: "১০ × ২ = ২০, তারপর ২০ + ৮ = ২৮!" },
  ];

  const activeOpen = openProblems[openProblemIdx];

  return (
    <div className="flex-1 flex flex-col justify-between gap-2.5">
      <MathTabBar
        tabs={[
          { id: "order", label: "গাণিতিক ক্রম ধাপ (×÷ বনাম +−)" },
          { id: "open", label: "খোলা বাক্য (□) সমাধান" },
        ]}
        active={tab}
        onSelect={(id) => { setTab(id); playChime("click"); }}
      />

      {tab === "order" ? (
        <div className="flex-1 flex flex-col justify-between gap-2 bg-[#F8FAFC] border border-[var(--vs-border)] rounded-2xl p-3">
          <div className="flex flex-wrap gap-1.5">
            {expressions.map((ex, idx) => (
              <button
                key={ex.label}
                type="button"
                onClick={() => { setExprIdx(idx); setStepIdx(0); playChime("click"); }}
                className={`px-2.5 py-1.5 rounded-xl text-xs font-bold border ${exprIdx === idx ? "bg-amber-600 border-amber-400 text-slate-900" : "bg-white shadow-2xs border-[var(--vs-border)] text-slate-700"}`}
              >
                {ex.label}
              </button>
            ))}
          </div>

          <div className="space-y-1.5">
            {expressions[exprIdx].steps.map((st, idx) => (
              <div key={st} className={`p-2 rounded-xl border text-xs font-bold transition-all ${idx <= stepIdx ? "bg-emerald-50 border-emerald-500/40 text-emerald-900" : "bg-white/75 border-[var(--vs-border)] text-slate-500"}`}>
                {idx <= stepIdx ? st : `ধাপ ${toBnDigits(idx + 1)} (পরের ধাপে ক্লিক করো)`}
              </div>
            ))}
          </div>

          <div className="flex justify-between items-center gap-2">
            <span className="text-[11px] text-amber-800 font-bold">নিয়ম: ( ) প্রথম → ×/÷ বাম থেকে → +/− শেষে</span>
            <button
              type="button"
              onClick={() => {
                const next = (stepIdx + 1) % 3;
                setStepIdx(next);
                playChime(next === 2 ? "fanfare" : "correct");
              }}
              className="px-3 py-1.5 rounded-xl bg-amber-600 hover:bg-amber-500 text-white text-xs font-bold shrink-0"
            >
              {stepIdx < 2 ? "পরের ধাপ দেখো" : "আবার শুরু করো"}
            </button>
          </div>
        </div>
      ) : (
        <div className="flex-1 flex flex-col justify-between gap-2 bg-[#F8FAFC] border border-[var(--vs-border)] rounded-2xl p-3">
          <div className="flex gap-1.5">
            {openProblems.map((_, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => { setOpenProblemIdx(idx); setBoxGuess(null); playChime("click"); }}
                className={`px-2.5 py-1 rounded-lg text-xs font-bold border ${openProblemIdx === idx ? "bg-sky-600 border-sky-400 text-slate-900" : "bg-white shadow-2xs border-[var(--vs-border)] text-slate-700"}`}
              >
                বাক্য {toBnDigits(idx + 1)}
              </button>
            ))}
          </div>
          <p className="text-sm font-black text-slate-900">{activeOpen.prompt}</p>
          <div className="grid grid-cols-4 gap-1.5">
            {activeOpen.options.map((opt) => {
              const isPicked = boxGuess === opt;
              const isRight = isPicked && opt === activeOpen.target;
              return (
                <button
                  key={opt}
                  type="button"
                  onClick={() => {
                    setBoxGuess(opt);
                    if (opt === activeOpen.target) {
                      playChime("fanfare");
                      handleSpeak(`সঠিক! উত্তর ${toBnDigits(opt)}`);
                    } else {
                      playChime("click");
                    }
                  }}
                  className={`py-2 rounded-xl border text-sm font-black transition-all ${
                    isPicked
                      ? isRight
                        ? "bg-emerald-600 border-emerald-400 text-white"
                        : "bg-rose-600 border-rose-400 text-white"
                      : "bg-white shadow-2xs border-slate-200 text-slate-800 hover:bg-white shadow-2xs"
                  }`}
                >
                  {toBnDigits(opt)}
                </button>
              );
            })}
          </div>
          <p className="text-xs text-amber-900">
            {boxGuess === activeOpen.target
              ? `✅ দারুণ! ${activeOpen.hint}`
              : boxGuess !== null
              ? `আবার ভাবো! সংকেত: ${activeOpen.hint}`
              : "সঠিক সংখ্যাটি বেছে নিয়ে বাক্যটি সত্য করো।"}
          </p>
        </div>
      )}
    </div>
  );
}

// =========================================================================
// CHAPTER 6: গুণিতক, গুণনীয়ক ও মৌলিক সংখ্যা গ্রিড
// =========================================================================
function Ch6MultiplesFactorsStage({ playChime }: Pick<DomainVisualStageProps, "playChime">) {
  const [filterMode, setFilterMode] = useState<"prime" | "m3" | "m5" | "m6">("prime");

  const primes = new Set([2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47]);
  const isHighlighted = (n: number) => {
    if (filterMode === "prime") return primes.has(n);
    if (filterMode === "m3") return n % 3 === 0;
    if (filterMode === "m5") return n % 5 === 0;
    return n % 6 === 0;
  };

  return (
    <div className="flex-1 flex flex-col justify-between gap-2 bg-[#F8FAFC] border border-[var(--vs-border)] rounded-2xl p-3">
      <MathTabBar
        tabs={[
          { id: "prime", label: "মৌলিক সংখ্যা (২–৪৭)" },
          { id: "m3", label: "৩-এর গুণিতক" },
          { id: "m5", label: "৫-এর গুণিতক" },
          { id: "m6", label: "৬-এর গুণিতক (৬, ১২, ৩০...)" },
        ]}
        active={filterMode}
        onSelect={(id) => { setFilterMode(id); playChime("correct"); }}
      />

      <div className="grid grid-cols-10 gap-1">
        {Array.from({ length: 50 }, (_, i) => i + 1).map((n) => {
          const hit = isHighlighted(n);
          const isOne = n === 1;
          return (
            <div
              key={n}
              className={`h-6 sm:h-7 rounded-lg flex items-center justify-center text-[11px] font-black border ${
                isOne
                  ? "bg-white shadow-2xs border-amber-500/50 text-amber-800"
                  : hit
                  ? "bg-emerald-600 border-emerald-400 text-white shadow-sm"
                  : "bg-white shadow-2xs border-[var(--vs-border)] text-slate-500"
              }`}
              title={isOne ? "১ মৌলিক বা যৌগিক কোনোটিই নয়" : toBnDigits(n)}
            >
              {toBnDigits(n)}
            </div>
          );
        })}
      </div>

      <p className="text-[11px] text-amber-900">
        {filterMode === "prime"
          ? "লক্ষ্য করো: '১' মৌলিক ও যৌগিক কোনোটিই নয়! একমাত্র জোড় মৌলিক সংখ্যা '২'।"
          : "সবুজ ঘরগুলো নির্বাচিত সংখ্যার গুণিতক; ৬ ও ১০-এর প্রথম সাধারণ গুণিতক (ল.সা.গু) = ৩০!"}
      </p>
    </div>
  );
}

// =========================================================================
// CHAPTER 7: সাধারণ ভগ্নাংশ বার ল্যাব
// =========================================================================
function Ch7FractionBarStage({ playChime }: Pick<DomainVisualStageProps, "playChime">) {
  const [num, setNum] = useState(3);
  const [den, setDen] = useState(5);

  const gcd = (a: number, b: number): number => (b === 0 ? a : gcd(b, a % b));
  const g = gcd(num, den);
  const simpN = num / g;
  const simpD = den / g;
  const isProper = num < den;

  return (
    <div className="flex-1 flex flex-col justify-between gap-2.5 bg-[#F8FAFC] border border-[var(--vs-border)] rounded-2xl p-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap gap-1">
          {[
            { n: 3, d: 5, label: "৩/৫ (প্রকৃত)" },
            { n: 15, d: 25, label: "১৫/২৫ (= ৩/৫)" },
            { n: 6, d: 8, label: "৬/৮ (= ৩/৪)" },
            { n: 6, d: 5, label: "৬/৫ (অপ্রকৃত)" },
          ].map((preset) => (
            <button
              key={preset.label}
              type="button"
              onClick={() => { setNum(preset.n); setDen(preset.d); playChime("click"); }}
              className="px-2 py-1 rounded-lg bg-white shadow-2xs hover:bg-white shadow-2xs border border-slate-200 text-[11px] font-bold text-amber-800"
            >
              {preset.label}
            </button>
          ))}
        </div>
        <span className={`px-2.5 py-0.5 rounded-full text-[11px] font-black ${isProper ? "bg-emerald-500/20 text-[#006A4E]" : "bg-rose-500/20 text-rose-700"}`}>
          {isProper ? "প্রকৃত ভগ্নাংশ (লব < হর)" : num === den ? "পূর্ণ মান = ১" : "অপ্রকৃত ভগ্নাংশ (লব > হর)"}
        </span>
      </div>

      {/* Interactive Fraction Bar Visualization */}
      <div className="space-y-2">
        <div className="flex items-center justify-between text-xs text-slate-700 font-bold">
          <span>ভগ্নাংশ: <strong className="text-slate-900 text-base">{toBnDigits(num)}/{toBnDigits(den)}</strong></span>
          <span>লঘিষ্ঠ আকার: <strong className="text-[#006A4E] text-base">{toBnDigits(simpN)}/{toBnDigits(simpD)}</strong></span>
        </div>
        <div className="grid gap-1" style={{ gridTemplateColumns: `repeat(${Math.min(den, 12)}, minmax(0, 1fr))` }}>
          {Array.from({ length: Math.min(den, 12) }, (_, i) => (
            <div
              key={i}
              className={`h-7 rounded-md border ${i < Math.min(num, den) ? "bg-rose-500 border-rose-300" : "bg-white shadow-2xs border-slate-200"}`}
            />
          ))}
        </div>
        {den > 12 && (
          <p className="text-[11px] text-amber-800">
            {toBnDigits(num)}/{toBnDigits(den)}-কে {toBnDigits(g)} দিয়ে ভাগ করলে ঠিক {toBnDigits(simpN)}/{toBnDigits(simpD)} পাওয়া যায়!
          </p>
        )}
      </div>

      {/* Controls */}
      <div className="flex flex-wrap items-center gap-3 text-xs font-bold text-slate-800">
        <div className="flex items-center gap-1.5">
          <span>লব:</span>
          <button type="button" onClick={() => { setNum((n) => Math.max(1, n - 1)); playChime("click"); }} className="px-2 py-0.5 rounded bg-white shadow-2xs">−</button>
          <span className="w-5 text-center text-amber-800">{toBnDigits(num)}</span>
          <button type="button" onClick={() => { setNum((n) => Math.min(25, n + 1)); playChime("correct"); }} className="px-2 py-0.5 rounded bg-white shadow-2xs">+</button>
        </div>
        <div className="flex items-center gap-1.5">
          <span>হর:</span>
          <button type="button" onClick={() => { setDen((d) => Math.max(2, d - 1)); playChime("click"); }} className="px-2 py-0.5 rounded bg-white shadow-2xs">−</button>
          <span className="w-5 text-center text-sky-800">{toBnDigits(den)}</span>
          <button type="button" onClick={() => { setDen((d) => Math.min(25, d + 1)); playChime("correct"); }} className="px-2 py-0.5 rounded bg-white shadow-2xs">+</button>
        </div>
      </div>
    </div>
  );
}

// =========================================================================
// CHAPTER 8: দশমিক ভগ্নাংশ ল্যাব
// =========================================================================
function Ch8DecimalStage({ playChime, handleSpeak }: Pick<DomainVisualStageProps, "playChime" | "handleSpeak">) {
  const [tenths, setTenths] = useState(8);
  const [opIdx, setOpIdx] = useState(0);

  const ops = [
    { a: "০.৮", b: "০.২", op: "+", res: "১.০ (বা ১)", note: "৮টি ০.১ + ২টি ০.১ = ১০টি ০.১ = ১" },
    { a: "৭.৬", b: "২.৮", op: "+", res: "১০.৪", note: "দশমাংশ .৬ + .৮ = ১.৪; হাতে ১ নিয়ে ৭+২+১ = ১০.৪" },
    { a: "৫.০", b: "৩.৮", op: "−", res: "১.২", note: "পূর্ণ সংখ্যা ৫-কে ৫.০ লিখে দশমিক বিন্দু সোজা বসাও!" },
    { a: "৩.১ কিমি", b: "২.০ কিমি", op: "+", res: "৫.১ কিমি (পার্থক্য ১.১ কিমি)", note: "সঞ্জয় (পশ্চিম ৩.১ কিমি) + শম্পা (পূর্ব ২ কিমি) = ৫.১ কিমি" },
  ];

  const wholeVal = (tenths / 10).toFixed(1);

  return (
    <div className="flex-1 flex flex-col justify-between gap-2.5 bg-[#F8FAFC] border border-[var(--vs-border)] rounded-2xl p-3">
      <div>
        <div className="flex items-center justify-between text-xs font-bold text-slate-700 mb-1.5">
          <span>দশমাংশ ব্লক ({toBnDigits(tenths)}টি ০.১ = <strong className="text-cyan-800 text-sm">{toBnDigits(wholeVal)}</strong>)</span>
          <div className="flex gap-1">
            <button type="button" onClick={() => { setTenths((t) => Math.max(1, t - 1)); playChime("click"); }} className="px-2 py-0.5 rounded bg-white shadow-2xs text-slate-900">−</button>
            <button type="button" onClick={() => { setTenths((t) => Math.min(18, t + 1)); playChime(tenths + 1 === 10 ? "fanfare" : "correct"); }} className="px-2 py-0.5 rounded bg-white shadow-2xs text-slate-900">+</button>
          </div>
        </div>
        <div className="grid grid-cols-10 gap-1">
          {Array.from({ length: 10 }, (_, i) => (
            <div key={i} className={`h-5 rounded border text-[9px] font-bold flex items-center justify-center ${i < Math.min(tenths, 10) ? "bg-cyan-600 border-cyan-400 text-slate-900" : "bg-white shadow-2xs border-[var(--vs-border)] text-slate-600"}`}>
              ০.১
            </div>
          ))}
        </div>
        {tenths > 10 && (
          <p className="text-[11px] text-[#006A4E] mt-1">১ পূর্ণ + আরও {toBnDigits(tenths - 10)}টি ০.১ = {toBnDigits(wholeVal)}</p>
        )}
      </div>

      <div className="flex flex-wrap gap-1.5">
        {ops.map((item, idx) => (
          <button
            key={item.res}
            type="button"
            onClick={() => { setOpIdx(idx); playChime("click"); handleSpeak(`${item.a} ${item.op === "+" ? "যোগ" : "বিয়োগ"} ${item.b} সমান ${item.res}`); }}
            className={`px-2 py-1 rounded-lg text-[11px] font-bold border ${opIdx === idx ? "bg-amber-600 border-amber-400 text-slate-900" : "bg-white shadow-2xs border-slate-200 text-slate-700"}`}
          >
            {item.a} {item.op} {item.b}
          </button>
        ))}
      </div>

      <div className="p-2.5 rounded-xl bg-white shadow-2xs border border-[var(--vs-border)]">
        <p className="text-sm font-black text-[#006A4E]">উত্তর: {ops[opIdx].res}</p>
        <p className="text-xs text-slate-700">{ops[opIdx].note}</p>
      </div>
    </div>
  );
}

// =========================================================================
// CHAPTER 9: পরিমাপ ও ক্ষেত্রফল-পরিসীমা ল্যাব
// =========================================================================
function Ch9MeasurementStage({ playChime }: Pick<DomainVisualStageProps, "playChime">) {
  const [tab, setTab] = useState<"convert" | "area">("convert");
  const [unitIdx, setUnitIdx] = useState(0);
  const [rectPresetIdx, setRectPresetIdx] = useState(0);

  const conversions = [
    { label: "২.৭ কিমি", value: "২,৭০০ মিটার", rule: "১ কিমি = ১০০০ মি (× ১০০০)" },
    { label: "১.৪০ লিটার", value: "১,৪০০ মিলি = ১৪ ডেসিলিটার", rule: "১ লি = ১০ ডেসি.লি. = ১০০০ মিলি" },
    { label: "৬৫০ গ্রাম", value: "০.৬৫ কেজি", rule: "১ কেজি = ১০০০ গ্রাম (÷ ১০০০)" },
    { label: "১২০ ঘণ্টা", value: "৫ দিন (৮ মি = ৪৮০ সে.)", rule: "১ দিন = ২৪ ঘণ্টা (÷ ২৪)" },
  ];

  const rects = [
    { name: "পাঠ্যবইয়ের দেয়াল (১২ × ৮ মি)", w: 12, h: 8, unit: "মি", peri: 40, area: 96 },
    { name: "বাগান (১১৫ ÷ ৫ = ২৩ × ৫ মি)", w: 23, h: 5, unit: "মি", peri: 56, area: 115 },
    { name: "আয়ত (২৫ × ১৪ সেমি)", w: 25, h: 14, unit: "সেমি", peri: 78, area: 350 },
    { name: "বর্গক্ষেত্র (৮ × ৮ মি)", w: 8, h: 8, unit: "মি", peri: 32, area: 64 },
  ];

  const r = rects[rectPresetIdx];

  return (
    <div className="flex-1 flex flex-col justify-between gap-2.5">
      <MathTabBar
        tabs={[
          { id: "convert", label: "একক রূপান্তর চার্ট" },
          { id: "area", label: "পরিসীমা ও ক্ষেত্রফল বোর্ড" },
        ]}
        active={tab}
        onSelect={(id) => { setTab(id); playChime("click"); }}
      />

      {tab === "convert" ? (
        <div className="flex-1 flex flex-col justify-between gap-2 bg-[#F8FAFC] border border-[var(--vs-border)] rounded-2xl p-3">
          <div className="grid grid-cols-2 gap-1.5">
            {conversions.map((c, idx) => (
              <button
                key={c.label}
                type="button"
                onClick={() => { setUnitIdx(idx); playChime("correct"); }}
                className={`p-2 rounded-xl border text-left ${unitIdx === idx ? "bg-amber-600/20 border-amber-400 text-slate-900" : "bg-white shadow-2xs border-[var(--vs-border)] text-slate-700"}`}
              >
                <div className="text-xs font-black text-amber-800">{c.label}</div>
                <div className="text-[11px] font-bold">{c.value}</div>
              </button>
            ))}
          </div>
          <div className="p-2.5 rounded-xl bg-white shadow-2xs border border-emerald-500/30">
            <p className="text-xs font-bold text-[#006A4E]">রূপান্তর সূত্র: {conversions[unitIdx].rule}</p>
            <p className="text-xs text-slate-700 mt-0.5">অর্ণব (৪ ঘ ৫ মি = ১৪,৭০০ সে.), শান্তা (১ লি ৮০ মিলি), রেজা (১,৫১৫ গ্রাম) — একক মিলিয়ে হিসাব সহজ হয়!</p>
          </div>
        </div>
      ) : (
        <div className="flex-1 flex flex-col justify-between gap-2 bg-[#F8FAFC] border border-[var(--vs-border)] rounded-2xl p-3">
          <div className="flex flex-wrap gap-1.5">
            {rects.map((item, idx) => (
              <button
                key={item.name}
                type="button"
                onClick={() => { setRectPresetIdx(idx); playChime("click"); }}
                className={`px-2 py-1 rounded-lg text-[11px] font-bold border ${rectPresetIdx === idx ? "bg-emerald-600 border-emerald-400 text-slate-900" : "bg-white shadow-2xs border-[var(--vs-border)] text-slate-700"}`}
              >
                {item.name}
              </button>
            ))}
          </div>
          <div className="flex items-center justify-between gap-3 bg-white shadow-2xs rounded-xl p-3 border border-[var(--vs-border)]">
            <div
              className="border-2 border-amber-400 bg-emerald-500/20 flex items-center justify-center text-xs font-black text-slate-900 shrink-0 rounded"
              style={{ width: `${Math.min(130, Math.max(60, r.w * 4))}px`, height: `${Math.min(72, Math.max(44, r.h * 4))}px` }}
            >
              {toBnDigits(r.w)} × {toBnDigits(r.h)} {r.unit}
            </div>
            <div className="space-y-1 text-xs">
              <p className="font-bold text-amber-800">পরিসীমা: <span className="text-slate-900">{toBnDigits(r.peri)} {r.unit}</span></p>
              <p className="font-bold text-[#006A4E]">ক্ষেত্রফল: <span className="text-slate-900">{toBnDigits(r.area)} বর্গ {r.unit}</span></p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// =========================================================================
// CHAPTER 10: জ্যামিতি — ইন্টারেক্টিভ SVG চাঁদা, কোণ ও আকৃতি
// =========================================================================
function Ch10GeometryStage({ playChime, handleSpeak }: Pick<DomainVisualStageProps, "playChime" | "handleSpeak">) {
  const [tab, setTab] = useState<"protractor" | "opposite" | "shapes">("protractor");
  const [angle, setAngle] = useState(90);
  const [shapeIdx, setShapeIdx] = useState(0);

  const angleType =
    angle < 90
      ? "সূক্ষ্মকোণ (< ৯০°)"
      : angle === 90
      ? "সমকোণ (ঠিক ৯০° — লম্ব)"
      : angle < 180
      ? "স্থূলকোণ (৯০° < θ < ১৮০°)"
      : "সরলকোণ (১৮০° = ২ সমকোণ)";

  // Protractor geometry
  const cx = 160;
  const cy = 148;
  const radius = 104;
  const rad = (angle * Math.PI) / 180;
  const rx = cx + radius * Math.cos(rad);
  const ry = cy - radius * Math.sin(rad);
  const arcR = 38;
  const ax = cx + arcR * Math.cos(rad);
  const ay = cy - arcR * Math.sin(rad);

  const shapes = [
    {
      name: "সমবাহু ত্রিভুজ",
      desc: "৩ বাহু সমান • প্রতিটি কোণ ৬০° (মোট ১৮০°)",
      svg: (
        <g>
          <polygon points="100,15 165,120 35,120" fill="rgba(16,185,129,0.28)" stroke="#34d399" strokeWidth="3" strokeLinejoin="round" />
          <text x="100" y="90" textAnchor="middle" fill="#6ee7b7" fontSize="13" fontWeight="bold">৬০° / ৬০° / ৬০°</text>
        </g>
      ),
    },
    {
      name: "সমদ্বিবাহু (৪, ৬, ৬)",
      desc: "২ বাহু সমান ও বিপরীত কোণ সমান",
      svg: (
        <g>
          <polygon points="100,12 145,122 55,122" fill="rgba(245,158,11,0.28)" stroke="#fbbf24" strokeWidth="3" strokeLinejoin="round" />
          <line x1="72" y1="67" x2="82" y2="71" stroke="#fcd34d" strokeWidth="2.5" />
          <line x1="128" y1="67" x2="118" y2="71" stroke="#fcd34d" strokeWidth="2.5" />
        </g>
      ),
    },
    {
      name: "সমকোণী ত্রিভুজ",
      desc: "১টি কোণ ঠিক ৯০° (লম্ব রেখা)",
      svg: (
        <g>
          <polygon points="50,20 50,120 165,120" fill="rgba(56,189,248,0.28)" stroke="#38bdf8" strokeWidth="3" strokeLinejoin="round" />
          <rect x="50" y="104" width="16" height="16" fill="none" stroke="#bae6fd" strokeWidth="2" />
          <text x="72" y="113" fill="#bae6fd" fontSize="11" fontWeight="bold">৯০°</text>
        </g>
      ),
    },
    {
      name: "বর্গ (৪ × ৪ সেমি)",
      desc: "৪ বাহুই সমান • ৪টি কোণই সমকোণ (৯০°)",
      svg: (
        <g>
          <rect x="55" y="22" width="90" height="90" fill="rgba(139,92,246,0.28)" stroke="#a78bfa" strokeWidth="3" strokeLinejoin="round" />
          <rect x="55" y="98" width="14" height="14" fill="none" stroke="#ddd6fe" strokeWidth="2" />
          <text x="100" y="72" textAnchor="middle" fill="#ede9fe" fontSize="13" fontWeight="bold">৪ × ৪ সেমি</text>
        </g>
      ),
    },
    {
      name: "আয়ত (৪ × ৫ সেমি)",
      desc: "বিপরীত বাহু সমান ও সমান্তরাল • ৪ কোণ ৯০°",
      svg: (
        <g>
          <rect x="35" y="28" width="130" height="82" fill="rgba(244,63,94,0.28)" stroke="#fb7185" strokeWidth="3" strokeLinejoin="round" />
          <rect x="35" y="96" width="14" height="14" fill="none" stroke="#fecdd3" strokeWidth="2" />
          <text x="100" y="73" textAnchor="middle" fill="#ffe4e6" fontSize="13" fontWeight="bold">৫ × ৪ সেমি</text>
        </g>
      ),
    },
  ];

  return (
    <div className="flex-1 flex flex-col justify-between gap-2.5">
      <MathTabBar
        tabs={[
          { id: "protractor", label: "ইন্টারেক্টিভ SVG চাঁদা" },
          { id: "opposite", label: "অজানা ও বিপ্রতীপ কোণ" },
          { id: "shapes", label: "ত্রিভুজ ও চতুর্ভুজ" },
        ]}
        active={tab}
        onSelect={(id) => { setTab(id); playChime("click"); }}
      />

      {tab === "protractor" && (
        <div className="flex-1 flex flex-col justify-between gap-2 bg-[#F8FAFC] border border-[var(--vs-border)] rounded-2xl p-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="px-2.5 py-1 rounded-full bg-amber-500/20 text-amber-800 text-xs font-black">
              {toBnDigits(angle)}° — {angleType}
            </span>
            <button
              type="button"
              onClick={() => handleSpeak(`${toBnDigits(angle)} ডিগ্রি, এটি ${angleType}`)}
              className="px-2.5 py-1 rounded-lg bg-white shadow-2xs hover:bg-slate-100 text-slate-900 text-xs font-bold flex items-center gap-1"
            >
              <Volume2 className="w-3.5 h-3.5" /> শুনুন
            </button>
          </div>

          <div className="flex justify-center">
            <svg viewBox="0 0 320 170" className="w-full max-w-[300px] h-auto" aria-label="ইন্টারেক্টিভ চাঁদা ও কোণ চিত্র">
              {/* Protractor Semicircle */}
              <path d="M 56 148 A 104 104 0 0 1 264 148 Z" fill="rgba(30,41,59,0.85)" stroke="#64748b" strokeWidth="1.5" />
              {[0, 30, 60, 90, 120, 150, 180].map((deg) => {
                const rDeg = (deg * Math.PI) / 180;
                const x1 = cx + 94 * Math.cos(rDeg);
                const y1 = cy - 94 * Math.sin(rDeg);
                const x2 = cx + 104 * Math.cos(rDeg);
                const y2 = cy - 104 * Math.sin(rDeg);
                return <line key={deg} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#94a3b8" strokeWidth="1.5" />;
              })}
              {/* Angle Sector */}
              <path
                d={`M ${cx} ${cy} L ${cx + arcR} ${cy} A ${arcR} ${arcR} 0 0 0 ${ax} ${ay} Z`}
                fill="rgba(245,158,11,0.35)"
                stroke="#f59e0b"
                strokeWidth="1.5"
              />
              {/* Base Ray & Moving Ray */}
              <line x1={cx} y1={cy} x2={cx + 112} y2={cy} stroke="#38bdf8" strokeWidth="3" strokeLinecap="round" />
              <line x1={cx} y1={cy} x2={rx} y2={ry} stroke="#fbbf24" strokeWidth="3" strokeLinecap="round" />
              <circle cx={cx} cy={cy} r="4.5" fill="#ffffff" />
            </svg>
          </div>

          <div className="space-y-1.5">
            <input
              type="range"
              min={15}
              max={180}
              step={5}
              value={angle}
              onChange={(e) => setAngle(Number(e.target.value))}
              className="w-full accent-amber-500"
              aria-label="কোণের মান পরিবর্তন স্লাইডার"
            />
            <div className="flex flex-wrap gap-1">
              {[25, 35, 60, 90, 120, 150, 180].map((preset) => (
                <button
                  key={preset}
                  type="button"
                  onClick={() => { setAngle(preset); playChime(preset === 90 ? "fanfare" : "correct"); }}
                  className={`px-2 py-0.5 rounded text-[11px] font-bold ${angle === preset ? "bg-amber-600 text-slate-900" : "bg-white shadow-2xs text-slate-700 border border-slate-200"}`}
                >
                  {toBnDigits(preset)}°
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {tab === "opposite" && (
        <div className="flex-1 flex flex-col justify-between gap-2 bg-[#F8FAFC] border border-[var(--vs-border)] rounded-2xl p-3">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            <div className="p-2.5 rounded-xl bg-white shadow-2xs border border-sky-500/30 space-y-1">
              <p className="text-xs font-black text-sky-800">অজানা কোণ ক (সমকোণের ভেতর)</p>
              <p className="text-sm font-black text-slate-900">৯০° − ৩৫° = ৫৫°</p>
              <p className="text-[11px] text-slate-700">এক সমকোণ ৯০° থেকে পরিচিত ৩৫° বিয়োগ করলেই অজানা ক বের হয়!</p>
            </div>
            <div className="p-2.5 rounded-xl bg-white shadow-2xs border border-emerald-500/30 space-y-1">
              <p className="text-xs font-black text-[#006A4E]">বিপ্রতীপ ও সরলরৈখিক কোণ</p>
              <p className="text-sm font-black text-slate-900">৩০° → বিপ্রতীপ ৩০°, পাশেরটি ১৫০°</p>
              <p className="text-[11px] text-slate-700">১৮০° − ৩০° = ১৫০° এবং মুখোমুখি বিপ্রতীপ কোণ সর্বদা সমান!</p>
            </div>
          </div>
        </div>
      )}

      {tab === "shapes" && (
        <div className="flex-1 flex flex-col justify-between gap-2 bg-[#F8FAFC] border border-[var(--vs-border)] rounded-2xl p-3">
          <div className="flex flex-wrap gap-1">
            {shapes.map((s, idx) => (
              <button
                key={s.name}
                type="button"
                onClick={() => { setShapeIdx(idx); playChime("click"); }}
                className={`px-2 py-1 rounded-lg text-[11px] font-bold border ${shapeIdx === idx ? "bg-violet-600 border-violet-400 text-slate-900" : "bg-white shadow-2xs border-[var(--vs-border)] text-slate-700"}`}
              >
                {s.name}
              </button>
            ))}
          </div>
          <div className="flex items-center justify-between gap-3 bg-white shadow-2xs rounded-xl p-2.5 border border-[var(--vs-border)]">
            <svg viewBox="0 0 200 136" className="w-36 h-24 shrink-0" aria-label={shapes[shapeIdx].name}>
              {shapes[shapeIdx].svg}
            </svg>
            <div className="space-y-1">
              <p className="text-sm font-black text-slate-900">{shapes[shapeIdx].name}</p>
              <p className="text-xs text-[#006A4E]">{shapes[shapeIdx].desc}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// =========================================================================
// CHAPTER 11: উপাত্ত সংগ্রহ, ট্যালি চিহ্ন ও স্তম্ভলেখ ল্যাব
// =========================================================================
function Ch11DataBarStage({ playChime, handleSpeak }: Pick<DomainVisualStageProps, "playChime" | "handleSpeak">) {
  const [tab, setTab] = useState<"books" | "cricket" | "tally">("books");
  const [selectedBar, setSelectedBar] = useState<number | null>(0);
  const [tallyCount, setTallyCount] = useState(8);

  const booksData = [
    { label: "রূপকথা", val: 12, color: "bg-amber-500" },
    { label: "কমিক্স", val: 10, color: "bg-sky-500" },
    { label: "ভ্রমণ", val: 11, color: "bg-emerald-500" },
    { label: "গোয়েন্দা", val: 8, color: "bg-violet-500" },
    { label: "বৈ. কল্প", val: 7, color: "bg-rose-500" },
  ];

  const cricketData = [
    { label: "১ম", val: 9, color: "bg-sky-500" },
    { label: "২য়", val: 11, color: "bg-sky-500" },
    { label: "৩য়", val: 5, color: "bg-emerald-500" },
    { label: "৪র্থ", val: 15, color: "bg-rose-500" },
    { label: "৫ম", val: 10, color: "bg-sky-500" },
    { label: "৬ষ্ঠ", val: 13, color: "bg-amber-500" },
  ];

  const activeChart = tab === "books" ? booksData : cricketData;
  const maxVal = tab === "books" ? 12 : 15;

  const fullBundles = Math.floor(tallyCount / 5);
  const remStrokes = tallyCount % 5;

  return (
    <div className="flex-1 flex flex-col justify-between gap-2.5">
      <MathTabBar
        tabs={[
          { id: "books", label: "বইয়ের পছন্দ (মোট ৪৮)" },
          { id: "cricket", label: "বোলারের ৬ ওভার (৬৩ রান)" },
          { id: "tally", label: "ট্যালি চিহ্ন মেকার" },
        ]}
        active={tab}
        onSelect={(id) => { setTab(id); setSelectedBar(0); playChime("click"); }}
      />

      {tab === "tally" ? (
        <div className="flex-1 flex flex-col justify-between gap-2 bg-[#F8FAFC] border border-[var(--vs-border)] rounded-2xl p-3">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-bold text-slate-700">ট্যালি সংখ্যা: <strong className="text-amber-800 text-lg">{toBnDigits(tallyCount)}</strong></span>
            <div className="flex gap-1.5">
              {[4, 5, 8, 12].map((preset) => (
                <button key={preset} type="button" onClick={() => { setTallyCount(preset); playChime("correct"); }} className="px-2 py-1 rounded-lg bg-white shadow-2xs border border-slate-200 text-xs font-bold text-slate-900">
                  {toBnDigits(preset)}
                </button>
              ))}
              <button type="button" onClick={() => { setTallyCount((c) => Math.max(1, c - 1)); playChime("click"); }} className="px-2 py-1 rounded-lg bg-white shadow-2xs text-slate-900 font-bold">−</button>
              <button type="button" onClick={() => { setTallyCount((c) => Math.min(20, c + 1)); playChime(tallyCount + 1 === 5 ? "fanfare" : "correct"); }} className="px-2 py-1 rounded-lg bg-emerald-600 text-white font-bold">+</button>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-4 bg-white shadow-2xs rounded-xl p-3 border border-[var(--vs-border)] min-h-[68px]">
            {Array.from({ length: fullBundles }, (_, b) => (
              <svg key={b} viewBox="0 0 44 36" className="w-11 h-9" aria-label="ট্যালি ৫-এর গুচ্ছ">
                <line x1="6" y1="4" x2="6" y2="32" stroke="#fbbf24" strokeWidth="3" strokeLinecap="round" />
                <line x1="14" y1="4" x2="14" y2="32" stroke="#fbbf24" strokeWidth="3" strokeLinecap="round" />
                <line x1="22" y1="4" x2="22" y2="32" stroke="#fbbf24" strokeWidth="3" strokeLinecap="round" />
                <line x1="30" y1="4" x2="30" y2="32" stroke="#fbbf24" strokeWidth="3" strokeLinecap="round" />
                <line x1="2" y1="28" x2="36" y2="8" stroke="#34d399" strokeWidth="3" strokeLinecap="round" />
              </svg>
            ))}
            {remStrokes > 0 && (
              <svg viewBox="0 0 40 36" className="w-10 h-9" aria-label="ট্যালি অবশিষ্ট দাগ">
                {Array.from({ length: remStrokes }, (_, i) => (
                  <line key={i} x1={6 + i * 8} y1="4" x2={6 + i * 8} y2="32" stroke="#38bdf8" strokeWidth="3" strokeLinecap="round" />
                ))}
              </svg>
            )}
          </div>
          <p className="text-[11px] text-[#006A4E]">৪টি খাড়া দাগের পর ৫ম দাগটি আড়াআড়ি দিলে ৫-এর পূর্ণ গুচ্ছ তৈরি হয়!</p>
        </div>
      ) : (
        <div className="flex-1 flex flex-col justify-between gap-2 bg-[#F8FAFC] border border-[var(--vs-border)] rounded-2xl p-3">
          <div className="flex items-end justify-between gap-2 h-28 px-2 pt-4 pb-1 bg-white shadow-2xs rounded-xl border border-[var(--vs-border)]">
            {activeChart.map((bar, idx) => {
              const pct = Math.round((bar.val / maxVal) * 100);
              const isSelected = selectedBar === idx;
              return (
                <button
                  key={bar.label}
                  type="button"
                  onClick={() => {
                    setSelectedBar(idx);
                    playChime("correct");
                    handleSpeak(`${bar.label}: ${toBnDigits(bar.val)}`);
                  }}
                  className="flex-1 flex flex-col items-center justify-end h-full gap-1 group"
                >
                  <span className="text-[11px] font-black text-slate-900">{toBnDigits(bar.val)}</span>
                  <div
                    className={`w-full max-w-[34px] rounded-t-lg transition-all ${bar.color} ${isSelected ? "ring-2 ring-white brightness-110" : "opacity-85 group-hover:opacity-100"}`}
                    style={{ height: `${Math.max(18, Math.round(pct * 0.7))}%` }}
                  />
                  <span className="text-[10px] font-bold text-slate-700 truncate max-w-full">{bar.label}</span>
                </button>
              );
            })}
          </div>
          <p className="text-xs text-amber-900 font-bold">
            {tab === "books"
              ? "সর্বোচ্চ পছন্দ: রূপকথার বই (১২ জন) • সর্বনিম্ন: বৈজ্ঞানিক কল্পকাহিনি (৭ জন) • মোট ৪৮ জন"
              : "সর্বোচ্চ: ৪র্থ ওভার (১৫ রান) • সর্বনিম্ন: ৩য় ওভার (৫ রান) • মোট ৯+১১+৫+১৫+১০+১৩ = ৬৩ রান"}
          </p>
        </div>
      )}
    </div>
  );
}

// =========================================================================
// MAIN CLASS 4 MATH 2026 VISUAL STAGE HOST
// =========================================================================
export default function Class4Math2026VisualStage({
  deckId,
  slideId,
  currentSlide,
  deck,
  playChime,
  handleSpeak,
  isFullTheater,
}: DomainVisualStageProps) {
  const renderChapterLab = () => {
    if (deckId.includes("ch1-")) return <Ch1PlaceValueStage playChime={playChime} handleSpeak={handleSpeak} />;
    if (deckId.includes("ch2-") || deckId.includes("ch3-") || deckId.includes("ch4-")) {
      return <Ch2To4ArithmeticStage deckId={deckId} playChime={playChime} handleSpeak={handleSpeak} />;
    }
    if (deckId.includes("ch5-")) return <Ch5OrderAndOpenSentenceStage playChime={playChime} handleSpeak={handleSpeak} />;
    if (deckId.includes("ch6-")) return <Ch6MultiplesFactorsStage playChime={playChime} />;
    if (deckId.includes("ch7-")) return <Ch7FractionBarStage playChime={playChime} />;
    if (deckId.includes("ch8-")) return <Ch8DecimalStage playChime={playChime} handleSpeak={handleSpeak} />;
    if (deckId.includes("ch9-")) return <Ch9MeasurementStage playChime={playChime} />;
    if (deckId.includes("ch10-")) return <Ch10GeometryStage playChime={playChime} handleSpeak={handleSpeak} />;
    return <Ch11DataBarStage playChime={playChime} handleSpeak={handleSpeak} />;
  };

  return (
    <div
      className={`w-full rounded-3xl vs-storybook-canvas border p-4 sm:p-5 flex flex-col justify-between gap-3 text-slate-800 shadow-xs ${
        isFullTheater ? "min-h-[340px]" : ""
      }`}
    >
      {/* Header */}
      <div className="flex items-start justify-between gap-3 border-b border-[var(--vs-border)] pb-2.5">
        <div>
          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-amber-500/20 text-amber-800 text-[11px] font-black border border-amber-500/30">
            🧮 ৪র্থ শ্রেণি গণিত ইন্টারেক্টিভ ল্যাব
          </span>
          <h3 className="text-sm sm:text-base font-black text-slate-900 mt-1 leading-snug">{deck.unit}</h3>
        </div>
        <div className="text-right shrink-0">
          <span className="text-xs font-bold text-slate-600">স্লাইড {toBnDigits(slideId)}/{toBnDigits(deck.totalSlides)}</span>
        </div>
      </div>

      {/* Interactive Manipulative Module */}
      {renderChapterLab()}

      {/* Slide Focus Footer */}
      <div className="flex items-center justify-between gap-2 pt-2 border-t border-[var(--vs-border)] text-[11px] text-slate-700">
        <span className="truncate">{currentSlide.subtitle || currentSlide.title}</span>
        <button
          type="button"
          onClick={() => handleSpeak(currentSlide.content.englishText?.[0] || currentSlide.title)}
          className="px-2.5 py-1 rounded-lg bg-white shadow-2xs hover:bg-slate-100 text-amber-800 font-bold flex items-center gap-1 shrink-0"
        >
          <Volume2 className="w-3.5 h-3.5" /> শুনুন
        </button>
      </div>
    </div>
  );
}
