"use client";

import React, { useState } from "react";
import { Volume2 } from "lucide-react";
import type { DomainVisualStageProps } from "./BanglaSahityaVisualStage";
import { toBnDigits } from "@/utils/bnDigits";

function Math5TabBar<T extends string>({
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
              ? "bg-emerald-600 text-white shadow-sm"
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
// CHAPTER 1: গুণ ও ভাগ
// =========================================================================
function C5Ch1MultDivStage({ playChime, handleSpeak }: Pick<DomainVisualStageProps, "playChime" | "handleSpeak">) {
  const [idx, setIdx] = useState(0);
  const cases = [
    {
      title: "সহজ গুণ: ৯৯৯ × ৪৫",
      expr: "(১০০০ − ১) × ৪৫ = ৪৫,০০০ − ৪৫",
      result: "৪৪,৯৫৫",
      note: "১০০০ দিয়ে গুণ সহজ; পরে ১×৪৫ বিয়োগ করলেই উত্তর!",
    },
    {
      title: "সহজ গুণ: ৬৫২০ × ১০০১",
      expr: "৬৫২০ × (১০০০ + ১) = ৬৫,২০,০০০ + ৬,৫২০",
      result: "৬৫,২৬,৫২০",
      note: "১০০১-কে (১০০০ + ১) ভেঙে যোগ করলেই নির্ভুল উত্তর।",
    },
    {
      title: "ভাগশেষ সিদ্ধান্ত: ৯৮,০০০ ÷ ৬৫০ গ্রাম চাল",
      expr: "ভাগফল ১৫০ দিন, ভাগশেষ ৫০০ গ্রাম",
      result: "১৫১তম দিনে শেষ (+১)",
      note: "১৫০ দিন চলার পর বাকি ৫০০ গ্রাম লাগবে ১৫১তম দিনে!",
    },
    {
      title: "ভাগশেষ সিদ্ধান্ত: ৭০,০০০ ÷ ১৩৮ তা কাগজ",
      expr: "ভাগফল ৫০৭টি বই, ভাগশেষ ৩৪ তা",
      result: "৫০৭টি পূর্ণ বই",
      note: "অবশিষ্ট ৩৪ তা দিয়ে ১৩৮ তার নতুন বই বাঁধানো যাবে না।",
    },
  ];
  const item = cases[idx];
  return (
    <div className="flex-1 flex flex-col justify-between gap-2.5 bg-[#F8FAFC] border border-[var(--vs-border)] rounded-2xl p-3">
      <div className="flex flex-wrap gap-1.5">
        {cases.map((c, i) => (
          <button
            key={c.title}
            type="button"
            onClick={() => { setIdx(i); playChime("click"); }}
            className={`px-2.5 py-1 rounded-xl text-[11px] font-bold border ${idx === i ? "bg-amber-600 border-amber-400 text-slate-900" : "bg-white shadow-2xs border-slate-200 text-slate-700"}`}
          >
            {c.title}
          </button>
        ))}
      </div>
      <div className="p-3 rounded-xl bg-white shadow-2xs border border-amber-500/30 space-y-1.5">
        <p className="text-xs text-slate-600 font-bold">{item.expr}</p>
        <div className="flex items-center justify-between gap-2">
          <p className="text-lg font-black text-[#006A4E]">{item.result}</p>
          <button
            type="button"
            onClick={() => { playChime("correct"); handleSpeak(`${item.title}। উত্তর ${item.result}`); }}
            className="px-2.5 py-1 rounded-lg bg-white shadow-2xs hover:bg-slate-100 text-amber-800 text-xs font-bold flex items-center gap-1"
          >
            <Volume2 className="w-3.5 h-3.5" /> শুনুন
          </button>
        </div>
        <p className="text-xs text-amber-900">{item.note}</p>
      </div>
    </div>
  );
}

// =========================================================================
// CHAPTER 2: গাণিতিক বাক্য ({ [ ( ) ] } ও খোলা বাক্য ক, খ)
// =========================================================================
function C5Ch2BracketsOpenStage({ playChime, handleSpeak }: Pick<DomainVisualStageProps, "playChime" | "handleSpeak">) {
  const [tab, setTab] = useState<"brackets" | "open">("brackets");
  const [step, setStep] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);

  const steps = [
    "৭ × [ ৬ + { ২৪ − (৯ + ২ − ১) } ] → ১ম বন্ধনী (): ৯+২−১ = ১০",
    "৭ × [ ৬ + { ২৪ − ১০ } ] → ২য় বন্ধনী {}: ২৪ − ১০ = ১৪",
    "৭ × [ ৬ + ১৪ ] → ৩য় বন্ধনী []: ৬ + ১৪ = ২০",
    "সবশেষে গুণ: ৭ × ২০ = ১৪০ ✅",
  ];

  return (
    <div className="flex-1 flex flex-col justify-between gap-2.5">
      <Math5TabBar
        tabs={[
          { id: "brackets", label: "তিন বন্ধনী () {} [] ধাপ" },
          { id: "open", label: "খোলা বাক্য (ক = ?)" },
        ]}
        active={tab}
        onSelect={(id) => { setTab(id); playChime("click"); }}
      />

      {tab === "brackets" ? (
        <div className="flex-1 flex flex-col justify-between gap-2 bg-[#F8FAFC] border border-[var(--vs-border)] rounded-2xl p-3">
          <div className="space-y-1.5">
            {steps.map((s, i) => (
              <div key={s} className={`p-2 rounded-xl border text-xs font-bold ${i <= step ? "bg-emerald-50 border-emerald-500/40 text-emerald-900" : "bg-white shadow-2xs border-[var(--vs-border)] text-slate-500"}`}>
                {i <= step ? s : `ধাপ ${toBnDigits(i + 1)} (পরের ধাপে ক্লিক করো)`}
              </div>
            ))}
          </div>
          <div className="flex items-center justify-between gap-2">
            <span className="text-[11px] text-amber-800 font-bold">ক্রম: () প্রথম → {} দ্বিতীয় → [] তৃতীয়</span>
            <button
              type="button"
              onClick={() => {
                const next = (step + 1) % 4;
                setStep(next);
                playChime(next === 3 ? "fanfare" : "correct");
              }}
              className="px-3 py-1.5 rounded-xl bg-amber-600 hover:bg-amber-500 text-white text-xs font-bold shrink-0"
            >
              {step < 3 ? "পরের ধাপ দেখো" : "পুনরায় দেখো"}
            </button>
          </div>
        </div>
      ) : (
        <div className="flex-1 flex flex-col justify-between gap-2 bg-[#F8FAFC] border border-[var(--vs-border)] rounded-2xl p-3">
          <p className="text-sm font-black text-slate-900">খোলা বাক্য: (৫ × ক) + (২ × ১০) = ১৫৫ হলে ক = কত?</p>
          <p className="text-xs text-slate-600">৫টি খাতা ও ২টি ১০ টাকার কলমের মোট দাম ১৫৫ টাকা</p>
          <div className="grid grid-cols-4 gap-1.5">
            {[20, 25, 27, 31].map((opt) => (
              <button
                key={opt}
                type="button"
                onClick={() => {
                  setPicked(opt);
                  if (opt === 27) {
                    playChime("fanfare");
                    handleSpeak("সঠিক! ক সমান ২৭ টাকা");
                  } else {
                    playChime("click");
                  }
                }}
                className={`py-2 rounded-xl border text-sm font-black ${picked === opt ? (opt === 27 ? "bg-emerald-600 border-emerald-400 text-slate-900" : "bg-rose-600 border-rose-400 text-slate-900") : "bg-white shadow-2xs border-slate-200 text-slate-800"}`}
              >
                {toBnDigits(opt)}
              </button>
            ))}
          </div>
          <p className="text-xs text-amber-900">
            {picked === 27 ? "✅ সঠিক! ৫ × ক = ১৫৫ − ২০ = ১৩৫ → ক = ১৩৫ ÷ ৫ = ২৭ টাকা।" : "সঠিক উত্তরটি বেছে নাও (২০ টাকা বাদ দিলে থাকে ১৩৫)।"}
          </p>
        </div>
      )}
    </div>
  );
}

// =========================================================================
// CHAPTER 3: গুণিতক ও গুণনীয়ক (কার্পেট গ.সা.গু. ও বাস ল.সা.গু.)
// =========================================================================
function C5Ch3HcfLcmStage({ playChime }: Pick<DomainVisualStageProps, "playChime">) {
  const [tab, setTab] = useState<"hcf" | "lcm">("hcf");

  return (
    <div className="flex-1 flex flex-col justify-between gap-2.5">
      <Math5TabBar
        tabs={[
          { id: "hcf", label: "গ.সা.গু.: ৪৮×৩৬ মি বর্গাকার কার্পেট" },
          { id: "lcm", label: "ল.সা.গু.: বাস ১০, ১৫, ২০ মিনিট" },
        ]}
        active={tab}
        onSelect={(id) => { setTab(id); playChime("correct"); }}
      />

      {tab === "hcf" ? (
        <div className="flex-1 flex flex-col justify-between gap-2 bg-[#F8FAFC] border border-[var(--vs-border)] rounded-2xl p-3">
          <div className="flex items-center justify-between text-xs font-bold">
            <span className="text-[#006A4E]">গ.সা.গু.(৪৮, ৩৬) = ১২ মি বাহু</span>
            <span className="text-amber-800">মোট কার্পেট = ৪ × ৩ = ১২টি</span>
          </div>
          <div className="grid grid-cols-4 gap-1 p-2 bg-white shadow-2xs rounded-xl border border-[var(--vs-border)]">
            {Array.from({ length: 12 }, (_, i) => (
              <div key={i} className="h-7 rounded bg-emerald-600/30 border border-emerald-400 flex items-center justify-center text-[10px] font-black text-emerald-900">
                ১২×১২ মি
              </div>
            ))}
          </div>
          <p className="text-[11px] text-slate-700">দৈর্ঘ্যে ৪টি (৪৮÷১২) ও প্রস্থে ৩টি (৩৬÷১২) বর্গাকার কার্পেট ঠিকভাবে বসে যায়!</p>
        </div>
      ) : (
        <div className="flex-1 flex flex-col justify-between gap-2 bg-[#F8FAFC] border border-[var(--vs-border)] rounded-2xl p-3">
          <div className="space-y-1.5 text-xs">
            <div className="p-2 rounded-xl bg-white shadow-2xs border border-[var(--vs-border)] flex justify-between">
              <span className="text-sky-800 font-bold">বাস ১ (১০ মি. পর)</span>
              <span className="text-slate-700">১০, ২০, ৩০, ৪০, ৫০, <strong className="text-amber-800">৬০</strong></span>
            </div>
            <div className="p-2 rounded-xl bg-white shadow-2xs border border-[var(--vs-border)] flex justify-between">
              <span className="text-[#006A4E] font-bold">বাস ২ (১৫ মি. পর)</span>
              <span className="text-slate-700">১৫, ৩০, ৪৫, <strong className="text-amber-800">৬০</strong></span>
            </div>
            <div className="p-2 rounded-xl bg-white shadow-2xs border border-[var(--vs-border)] flex justify-between">
              <span className="text-violet-700 font-bold">বাস ৩ (২০ মি. পর)</span>
              <span className="text-slate-700">২০, ৪০, <strong className="text-amber-800">৬০</strong></span>
            </div>
          </div>
          <p className="text-xs text-amber-900 font-bold">ল.সা.গু = ৬০ মিনিট = ১ ঘণ্টা → সকাল ৭:০০ + ১ = সকাল ৮:০০টায় একত্রে ছাড়বে!</p>
        </div>
      )}
    </div>
  );
}

// =========================================================================
// CHAPTER 4: সাধারণ ভগ্নাংশ (বিপরীত ও ভাগ + হাবিব সাহেব)
// =========================================================================
function C5Ch4FractionOpsStage({ playChime }: Pick<DomainVisualStageProps, "playChime">) {
  const [exIdx, setExIdx] = useState(0);
  const examples = [
    {
      title: "ভগ্নাংশের ভাগ: ২/৩ ÷ ৪/৯",
      steps: "২/৩ × ৯/৪ (২য় ভগ্নাংশ উল্টে) = ১৮/১২ = ৩/২ = ১ ১/২",
      bars: [
        { label: "ভাজ্য ২/৩", pct: 66, color: "bg-sky-500" },
        { label: "বিপরীত ৯/৪", pct: 100, color: "bg-amber-500" },
      ],
    },
    {
      title: "হাবিব সাহেবের ২,০০,০০০ টাকা বণ্টন",
      steps: "নিজে রাখলেন ১/৪ (৫০,০০০) • ২ সন্তান পেল ৩/৮ করে (৭৫,০০০ + ৭৫,০০০)",
      bars: [
        { label: "নিজে ১/৪", pct: 25, color: "bg-slate-200" },
        { label: "সন্তান-১ (৩/৮)", pct: 37.5, color: "bg-emerald-500" },
        { label: "সন্তান-২ (৩/৮)", pct: 37.5, color: "bg-cyan-500" },
      ],
    },
    {
      title: "মিশ্র রূপান্তর: ১৭/৫ ⇄ ৩ ২/৫",
      steps: "১৭ ÷ ৫ = ভাগফল ৩ ও ভাগশেষ ২ → ৩ সমস্ত ২/৫",
      bars: [
        { label: "৩ পূর্ণ (১৫/৫)", pct: 75, color: "bg-rose-500" },
        { label: "বাকি ২/৫", pct: 25, color: "bg-amber-400" },
      ],
    },
  ];

  const active = examples[exIdx];
  return (
    <div className="flex-1 flex flex-col justify-between gap-2.5 bg-[#F8FAFC] border border-[var(--vs-border)] rounded-2xl p-3">
      <div className="flex flex-wrap gap-1.5">
        {examples.map((e, i) => (
          <button
            key={e.title}
            type="button"
            onClick={() => { setExIdx(i); playChime("correct"); }}
            className={`px-2 py-1 rounded-lg text-[11px] font-bold border ${exIdx === i ? "bg-rose-600 border-rose-400 text-slate-900" : "bg-white shadow-2xs border-slate-200 text-slate-700"}`}
          >
            {e.title}
          </button>
        ))}
      </div>
      <div className="p-3 rounded-xl bg-white shadow-2xs border border-[var(--vs-border)] space-y-2.5">
        <p className="text-xs sm:text-sm font-black text-amber-800">{active.steps}</p>
        <div className="flex h-7 w-full rounded-xl overflow-hidden border border-slate-200">
          {active.bars.map((b) => (
            <div key={b.label} className={`${b.color} flex items-center justify-center text-[10px] font-black text-slate-900 px-1 truncate`} style={{ width: `${b.pct}%` }}>
              {b.label}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// =========================================================================
// CHAPTER 5: দশমিক ভগ্নাংশ (গুণ-ভাগ ও ঘর সরানো)
// =========================================================================
function C5Ch5DecimalStage({ playChime }: Pick<DomainVisualStageProps, "playChime">) {
  const [idx, setIdx] = useState(0);
  const items = [
    { label: "০.০৩ × ০.০২", calc: "৩ × ২ = ৬; ২ + ২ = ৪ ঘর বামে দশমিক", ans: "০.০০০৬" },
    { label: "৮৭ × ০.০০১", calc: "০.০০১ গুণ করলে দশমিক বামে ৩ ঘর সরে", ans: "০.০৮৭" },
    { label: "৭২৯ ÷ ২২.৫ (বাগান)", calc: "উভয়কে ×১০ → ৭২৯০ ÷ ২২৫", ans: "৩২.৪ মিটার" },
    { label: "রেজার পরিবার (৩৬.৫ কেজি)", calc: "ভাই ০.৮× (২৯.২) • বাবা ১.৬× (৫৮.৪)", ans: "পার্থক্য ২৯.২ কেজি" },
  ];
  return (
    <div className="flex-1 flex flex-col justify-between gap-2.5 bg-[#F8FAFC] border border-[var(--vs-border)] rounded-2xl p-3">
      <div className="grid grid-cols-2 gap-1.5">
        {items.map((it, i) => (
          <button
            key={it.label}
            type="button"
            onClick={() => { setIdx(i); playChime("click"); }}
            className={`px-2 py-1.5 rounded-xl text-xs font-bold border ${idx === i ? "bg-cyan-600 border-cyan-400 text-slate-900" : "bg-white shadow-2xs border-[var(--vs-border)] text-slate-700"}`}
          >
            {it.label}
          </button>
        ))}
      </div>
      <div className="p-3 rounded-xl bg-white shadow-2xs border border-cyan-500/30 space-y-1">
        <p className="text-xs text-slate-700 font-bold">{items[idx].calc}</p>
        <p className="text-xl font-black text-cyan-800">উত্তর: {items[idx].ans}</p>
      </div>
    </div>
  );
}

// =========================================================================
// CHAPTER 6: শতকরা — ১০০-ঘরের গ্রিড (%) ও সরল মুনাফা
// =========================================================================
function C5Ch6PercentageStage({ playChime, handleSpeak }: Pick<DomainVisualStageProps, "playChime" | "handleSpeak">) {
  const [pct, setPct] = useState(75);
  const [years, setYears] = useState(5);

  // Simple interest preset: Principal 5000 at 8%
  const yearlyInterest = 400;
  const totalInterest = yearlyInterest * years;
  const totalPayable = 5000 + totalInterest;

  return (
    <div className="flex-1 flex flex-col justify-between gap-2 bg-[#F8FAFC] border border-[var(--vs-border)] rounded-2xl p-3">
      <div className="flex flex-wrap items-center justify-between gap-1.5">
        <div className="flex flex-wrap gap-1">
          {[
            { v: 25, t: "১/৪ (২৫%)" },
            { v: 36, t: "৯/২৫ (৩৬%)" },
            { v: 60, t: "৩/৫ (৬০%)" },
            { v: 75, t: "৩/৪ (৭৫%)" },
          ].map((p) => (
            <button
              key={p.v}
              type="button"
              onClick={() => { setPct(p.v); playChime("correct"); }}
              className={`px-2 py-1 rounded-lg text-[11px] font-bold border ${pct === p.v ? "bg-emerald-600 border-emerald-400 text-slate-900" : "bg-white shadow-2xs border-slate-200 text-slate-700"}`}
            >
              {p.t}
            </button>
          ))}
        </div>
        <span className="text-xs font-black text-[#006A4E]">{toBnDigits(pct)} / ১০০ = {toBnDigits(pct)}%</span>
      </div>

      {/* 10x10 SVG/CSS Grid */}
      <div className="grid grid-cols-10 gap-0.5 bg-white shadow-2xs p-1.5 rounded-xl border border-[var(--vs-border)]">
        {Array.from({ length: 100 }, (_, i) => (
          <div key={i} className={`h-2 rounded-[2px] ${i < pct ? "bg-emerald-500" : "bg-white shadow-2xs"}`} />
        ))}
      </div>

      {/* Simple interest slider */}
      <div className="p-2.5 rounded-xl bg-white shadow-2xs border border-amber-500/30 space-y-1">
        <div className="flex items-center justify-between text-xs font-bold">
          <span className="text-amber-800">জসীমের ঋণ (৫০০০ টাকা, ৮%, {toBnDigits(years)} বছর):</span>
          <button type="button" onClick={() => handleSpeak(`${toBnDigits(years)} বছরে মুনাফা ${toBnDigits(totalInterest)} টাকা, মোট ${toBnDigits(totalPayable)} টাকা`)} className="text-sky-800 hover:text-slate-900 flex items-center gap-1">
            <Volume2 className="w-3.5 h-3.5" /> বলো
          </button>
        </div>
        <input type="range" min={1} max={5} value={years} onChange={(e) => { setYears(Number(e.target.value)); playChime("click"); }} className="w-full accent-amber-500" aria-label="বছরের সংখ্যা" />
        <p className="text-xs text-slate-900 font-bold">
          মুনাফা = <span className="text-[#006A4E]">{toBnDigits(totalInterest)} টাকা</span> • মোট পরিশোধ = <span className="text-amber-800">{toBnDigits(totalPayable)} টাকা</span>
        </p>
      </div>
    </div>
  );
}

// =========================================================================
// CHAPTER 7: গড় ভারসাম্য বোর্ড
// =========================================================================
function C5Ch7AverageStage({ playChime }: Pick<DomainVisualStageProps, "playChime">) {
  const [tab, setTab] = useState<"heights" | "innings">("heights");
  const students = [
    { name: "সবুজ", h: 142 },
    { name: "রাখি", h: 144 },
    { name: "মকবুল", h: 137 },
    { name: "সামিয়া", h: 146 },
    { name: "রিতা", h: 141 },
  ];

  return (
    <div className="flex-1 flex flex-col justify-between gap-2.5">
      <Math5TabBar
        tabs={[
          { id: "heights", label: "৫ শিক্ষার্থীর উচ্চতা (গড় ১৪২)" },
          { id: "innings", label: "১০ম ইনিংস (৫৯) ও শিক্ষক (৩৯)" },
        ]}
        active={tab}
        onSelect={(id) => { setTab(id); playChime("click"); }}
      />

      {tab === "heights" ? (
        <div className="flex-1 flex flex-col justify-between gap-2 bg-[#F8FAFC] border border-[var(--vs-border)] rounded-2xl p-3">
          <div className="flex items-end justify-between gap-2 h-28 px-2 pt-4 pb-1 bg-white shadow-2xs rounded-xl border border-[var(--vs-border)] relative">
            {students.map((st) => {
              const barH = 35 + (st.h - 135) * 4;
              return (
                <div key={st.name} className="flex-1 flex flex-col items-center justify-end h-full gap-1">
                  <span className="text-[10px] font-black text-amber-800">{toBnDigits(st.h)}</span>
                  <div className={`w-full max-w-[34px] rounded-t-lg ${st.h >= 142 ? "bg-emerald-500" : "bg-sky-500"}`} style={{ height: `${barH}%` }} />
                  <span className="text-[10px] font-bold text-slate-700">{st.name}</span>
                </div>
              );
            })}
          </div>
          <p className="text-xs text-[#006A4E] font-bold">যোগফল = ৭১০ সেমি ÷ ৫ = গড় ১৪২ সেমি • (সর্বোচ্চ ২ গড় ১৪৫ − সর্বনিম্ন ২ গড় ১৩৯ = ৬ সেমি)</p>
        </div>
      ) : (
        <div className="flex-1 flex flex-col justify-between gap-2 bg-[#F8FAFC] border border-[var(--vs-border)] rounded-2xl p-3">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            <div className="p-2.5 rounded-xl bg-white shadow-2xs border border-emerald-500/30 space-y-1">
              <p className="text-xs font-black text-[#006A4E]">ক্রিকেটারের ১০ম ইনিংস</p>
              <p className="text-xs text-slate-700">১০×৫০ − ৯×৪৯ = ৫০০ − ৪৪১</p>
              <p className="text-base font-black text-slate-900">উত্তর: ৫৯ রান</p>
            </div>
            <div className="p-2.5 rounded-xl bg-white shadow-2xs border border-amber-500/30 space-y-1">
              <p className="text-xs font-black text-amber-800">শিক্ষকের বয়স নির্ণয়</p>
              <p className="text-xs text-slate-700">২৫×১৫ − ২৪×১৪ = ৩৭৫ − ৩৩৬</p>
              <p className="text-base font-black text-slate-900">উত্তর: ৩৯ বছর</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// =========================================================================
// CHAPTER 8: পরিমাপ — সামান্তরিক/ত্রিভুজ SVG ও ২৪-ঘণ্টা ঘড়ি
// =========================================================================
function C5Ch8MeasurementStage({ playChime }: Pick<DomainVisualStageProps, "playChime">) {
  const [tab, setTab] = useState<"area" | "clock">("area");
  const [clockIdx, setClockIdx] = useState(0);
  const clocks = [
    { t12: "অপরাহ্ন ৪:১৫ টা", t24: "১৬:১৫ টা", note: "দুপুর ১২টার পর ৪ ঘণ্টা ১৫ মিনিট → +১২ ঘণ্টা যোগ!" },
    { t12: "রাত ১০:৩০ টা", t24: "২২:৩০ টা", note: "১০:৩০ + ১২:০০ = ২২:৩০ টা।" },
    { t12: "রাত ৯:৪৫ টা", t24: "২১:৪৫ টা", note: "২১:৪৫ − ১২:০০ = রাত ৯:৪৫ টা।" },
    { t12: "ট্রেন: ১০:৫০ → ১৬:২৫", t24: "৫ ঘ ৩৫ মি (২০,১০০ সে.)", note: "১৫:৮৫ − ১০:৫০ = ৫ ঘণ্টা ৩৫ মিনিট!" },
  ];

  return (
    <div className="flex-1 flex flex-col justify-between gap-2.5">
      <Math5TabBar
        tabs={[
          { id: "area", label: "সামান্তরিক ও ত্রিভুজ ক্ষেত্রফল SVG" },
          { id: "clock", label: "২৪-ঘণ্টা ঘড়ি ও অধিবর্ষ" },
        ]}
        active={tab}
        onSelect={(id) => { setTab(id); playChime("click"); }}
      />

      {tab === "area" ? (
        <div className="flex-1 flex items-center justify-between gap-3 bg-[#F8FAFC] border border-[var(--vs-border)] rounded-2xl p-3">
          <svg viewBox="0 0 220 120" className="w-44 h-24 shrink-0" aria-label="সামান্তরিকের অর্ধেক হিসেবে ত্রিভুজ">
            <polygon points="30,100 170,100 195,25 55,25" fill="rgba(245,158,11,0.22)" stroke="#fbbf24" strokeWidth="2.5" strokeLinejoin="round" />
            <polygon points="30,100 170,100 55,25" fill="rgba(16,185,129,0.3)" stroke="#34d399" strokeWidth="2.5" strokeLinejoin="round" />
            <line x1="55" y1="25" x2="55" y2="100" stroke="#f8fafc" strokeWidth="1.5" strokeDasharray="4 3" />
            <text x="100" y="114" textAnchor="middle" fill="#fcd34d" fontSize="11" fontWeight="bold">ভূমি = ৪০ মি</text>
            <text x="80" y="65" fill="#e2e8f0" fontSize="10" fontWeight="bold">উচ্চতা ২৫ মি</text>
          </svg>
          <div className="space-y-1 text-xs">
            <p className="font-black text-amber-800">সামান্তরিক = ৪০ × ২৫ = ১,০০০ বর্গমি</p>
            <p className="font-black text-[#006A4E]">ত্রিভুজ = (ভূমি × উচ্চতা) ÷ ২</p>
            <p className="text-[11px] text-slate-700">১ হেক্টর = ১০,০০০ বর্গমি • ১ এয়র = ১০০ বর্গমি</p>
          </div>
        </div>
      ) : (
        <div className="flex-1 flex flex-col justify-between gap-2 bg-[#F8FAFC] border border-[var(--vs-border)] rounded-2xl p-3">
          <div className="flex flex-wrap gap-1">
            {clocks.map((c, i) => (
              <button key={c.t12} type="button" onClick={() => { setClockIdx(i); playChime("correct"); }} className={`px-2 py-1 rounded-lg text-[11px] font-bold border ${clockIdx === i ? "bg-sky-600 border-sky-400 text-slate-900" : "bg-white shadow-2xs border-slate-200 text-slate-700"}`}>
                {c.t12}
              </button>
            ))}
          </div>
          <div className="p-2.5 rounded-xl bg-white shadow-2xs border border-[var(--vs-border)]">
            <p className="text-base font-black text-sky-800">{clocks[clockIdx].t24}</p>
            <p className="text-xs text-slate-700">{clocks[clockIdx].note}</p>
          </div>
        </div>
      )}
    </div>
  );
}

// =========================================================================
// CHAPTER 9: জ্যামিতি — উচ্চ-কনট্রাস্ট চতুর্ভুজ পরিবার ও বৃত্ত SVG
// =========================================================================
function C5Ch9GeometryStage({ playChime, handleSpeak }: Pick<DomainVisualStageProps, "playChime" | "handleSpeak">) {
  const [shapeIdx, setShapeIdx] = useState(0);

  const shapes = [
    {
      name: "সামান্তরিক",
      desc: "বিপরীত বাহু সমান ও সমান্তরাল • বিপরীত কোণ সমান (৮০°, ১০০°)",
      svg: (
        <g>
          <polygon points="35,105 155,105 180,25 60,25" fill="rgba(56,189,248,0.28)" stroke="#38bdf8" strokeWidth="3" strokeLinejoin="round" />
          <text x="108" y="70" textAnchor="middle" fill="#bae6fd" fontSize="12" fontWeight="bold">৮০° / ১০০°</text>
        </g>
      ),
    },
    {
      name: "রম্বস",
      desc: "৪ বাহুই সমান • বিপরীত সমান্তরাল • কর্ণ সমকোণে সমদ্বিখণ্ডিত",
      svg: (
        <g>
          <polygon points="100,15 160,68 100,120 40,68" fill="rgba(16,185,129,0.28)" stroke="#34d399" strokeWidth="3" strokeLinejoin="round" />
          <line x1="100" y1="15" x2="100" y2="120" stroke="#a7f3d0" strokeWidth="1.8" strokeDasharray="4 3" />
          <line x1="40" y1="68" x2="160" y2="68" stroke="#a7f3d0" strokeWidth="1.8" strokeDasharray="4 3" />
          <rect x="100" y="56" width="11" height="12" fill="none" stroke="#fde047" strokeWidth="1.8" />
        </g>
      ),
    },
    {
      name: "ট্রাপিজিয়াম",
      desc: "অন্তত এক জোড়া বিপরীত বাহু সমান্তরাল (আয়ত ও রম্বসও এর অন্তর্ভুক্ত!)",
      svg: (
        <g>
          <polygon points="28,108 172,108 142,26 58,26" fill="rgba(245,158,11,0.28)" stroke="#fbbf24" strokeWidth="3" strokeLinejoin="round" />
          <text x="100" y="74" textAnchor="middle" fill="#fde68a" fontSize="11" fontWeight="bold">সমান্তরাল জোড়া</text>
        </g>
      ),
    },
    {
      name: "বৃত্ত (ব্যাস = ২r)",
      desc: "১২ সেমি ব্যাসার্ধ → ব্যাস ২৪ সেমি • ৫টি থালা = ১২০ সেমি বাক্স",
      svg: (
        <g>
          <circle cx="100" cy="68" r="50" fill="rgba(139,92,246,0.28)" stroke="#a78bfa" strokeWidth="3" />
          <line x1="50" y1="68" x2="150" y2="68" stroke="#38bdf8" strokeWidth="2.5" />
          <circle cx="100" cy="68" r="4" fill="#fbbf24" />
          <text x="100" y="58" textAnchor="middle" fill="#ede9fe" fontSize="11" fontWeight="bold">ব্যাস (বৃহত্তম জ্যা)</text>
        </g>
      ),
    },
    {
      name: "বর্গ (সকল বর্গই রম্বস)",
      desc: "৪ বাহুই সমান এবং ৪টি কোণই সমকোণ (৯০°)",
      svg: (
        <g>
          <rect x="55" y="20" width="90" height="90" fill="rgba(244,63,94,0.28)" stroke="#fb7185" strokeWidth="3" strokeLinejoin="round" />
          <rect x="55" y="96" width="14" height="14" fill="none" stroke="#ffe4e6" strokeWidth="2" />
          <text x="100" y="70" textAnchor="middle" fill="#ffe4e6" fontSize="12" fontWeight="bold">৯০° × ৪</text>
        </g>
      ),
    },
  ];

  const active = shapes[shapeIdx];

  return (
    <div className="flex-1 flex flex-col justify-between gap-2 bg-[#F8FAFC] border border-[var(--vs-border)] rounded-2xl p-3">
      <div className="flex flex-wrap gap-1">
        {shapes.map((s, idx) => (
          <button
            key={s.name}
            type="button"
            onClick={() => {
              setShapeIdx(idx);
              playChime("correct");
              handleSpeak(`${s.name}। ${s.desc}`);
            }}
            className={`px-2 py-1 rounded-lg text-[11px] font-bold border ${shapeIdx === idx ? "bg-violet-600 border-violet-400 text-slate-900" : "bg-white shadow-2xs border-slate-200 text-slate-700"}`}
          >
            {s.name}
          </button>
        ))}
      </div>
      <div className="flex items-center justify-between gap-3 bg-white shadow-2xs rounded-xl p-2.5 border border-[var(--vs-border)]">
        <svg viewBox="0 0 200 132" className="w-36 h-24 shrink-0" aria-label={active.name}>
          {active.svg}
        </svg>
        <div className="space-y-1">
          <p className="text-sm font-black text-slate-900">{active.name}</p>
          <p className="text-xs text-[#006A4E]">{active.desc}</p>
        </div>
      </div>
    </div>
  );
}

// =========================================================================
// CHAPTER 10: উপাত্ত বিন্যস্তকরণ — SVG পাই চার্ট (%) ও আয়তলেখ
// =========================================================================
function C5Ch10DataStage({ playChime, handleSpeak }: Pick<DomainVisualStageProps, "playChime" | "handleSpeak">) {
  const [tab, setTab] = useState<"pie" | "hist">("pie");
  const [selectedSlice, setSelectedSlice] = useState(0);

  const slices = [
    { label: "গল্পের বই", pct: 50, count: "২৪টি", color: "#f59e0b", d: "M 60 60 L 60 10 A 50 50 0 1 1 60 110 Z" },
    { label: "কৌতুক বই", pct: 25, count: "১২টি", color: "#38bdf8", d: "M 60 60 L 60 110 A 50 50 0 0 1 10 60 Z" },
    { label: "কবিতা বই", pct: 12.5, count: "৬টি", color: "#34d399", d: "M 60 60 L 10 60 A 50 50 0 0 1 24.6 24.6 Z" },
    { label: "ধাঁধার বই", pct: 12.5, count: "৬টি", color: "#a78bfa", d: "M 60 60 L 24.6 24.6 A 50 50 0 0 1 60 10 Z" },
  ];

  const histBars = [
    { range: "১০–১৯", freq: 4, color: "bg-amber-500" },
    { range: "২০–২৯", freq: 3, color: "bg-sky-500" },
    { range: "৩০–৩৯", freq: 2, color: "bg-emerald-500" },
    { range: "৪০–৪৯", freq: 1, color: "bg-violet-500" },
  ];

  return (
    <div className="flex-1 flex flex-col justify-between gap-2.5">
      <Math5TabBar
        tabs={[
          { id: "pie", label: "তাফরিনের ৪৮ বই: পাই চার্ট (%)" },
          { id: "hist", label: "শ্রেণিব্যবধান আয়তলেখ (১০–১৯)" },
        ]}
        active={tab}
        onSelect={(id) => { setTab(id); playChime("click"); }}
      />

      {tab === "pie" ? (
        <div className="flex-1 flex items-center justify-between gap-3 bg-[#F8FAFC] border border-[var(--vs-border)] rounded-2xl p-3">
          <svg viewBox="0 0 120 120" className="w-28 h-28 shrink-0" aria-label="তাফরিনের ৪৮টি বই পাই চার্ট">
            {slices.map((s, i) => (
              <path
                key={s.label}
                d={s.d}
                fill={s.color}
                stroke="#0f172a"
                strokeWidth={selectedSlice === i ? "3" : "1.5"}
                opacity={selectedSlice === i ? 1 : 0.85}
                className="cursor-pointer"
                onClick={() => {
                  setSelectedSlice(i);
                  playChime("correct");
                  handleSpeak(`${s.label} ${toBnDigits(s.pct)} শতাংশ, সংখ্যা ${s.count}`);
                }}
              />
            ))}
          </svg>
          <div className="flex-1 space-y-1">
            {slices.map((s, i) => (
              <button
                key={s.label}
                type="button"
                onClick={() => { setSelectedSlice(i); playChime("click"); }}
                className={`w-full px-2 py-1 rounded-lg text-xs font-bold flex items-center justify-between border ${selectedSlice === i ? "bg-white shadow-2xs border-amber-400 text-slate-900" : "bg-white shadow-2xs border-[var(--vs-border)] text-slate-700"}`}
              >
                <span className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: s.color }} />
                  {s.label}
                </span>
                <span>{toBnDigits(s.pct)}% ({s.count})</span>
              </button>
            ))}
          </div>
        </div>
      ) : (
        <div className="flex-1 flex flex-col justify-between gap-2 bg-[#F8FAFC] border border-[var(--vs-border)] rounded-2xl p-3">
          <div className="flex items-end justify-center h-28 px-4 pt-4 pb-1 bg-white shadow-2xs rounded-xl border border-[var(--vs-border)]">
            {histBars.map((bar) => (
              <div key={bar.range} className="flex-1 flex flex-col items-center justify-end h-full">
                <span className="text-[10px] font-black text-slate-900 mb-0.5">{toBnDigits(bar.freq)}</span>
                <div className={`w-full ${bar.color} border-r border-slate-900`} style={{ height: `${bar.freq * 18}%` }} />
                <span className="text-[10px] font-bold text-slate-700 mt-1">{bar.range}</span>
              </div>
            ))}
          </div>
          <p className="text-xs text-[#006A4E] font-bold">লক্ষ্য করো: আয়তলেখে স্তম্ভগুলো গায়ে গায়ে লাগানো এবং ভূমি = শ্রেণি ব্যবধান (১০)!</p>
        </div>
      )}
    </div>
  );
}

// =========================================================================
// MAIN CLASS 5 MATH 2026 VISUAL STAGE HOST
// =========================================================================
export default function Class5Math2026VisualStage({
  deckId,
  slideId,
  currentSlide,
  deck,
  playChime,
  handleSpeak,
  isFullTheater,
}: DomainVisualStageProps) {
  const renderChapterLab = () => {
    if (deckId.includes("ch1-")) return <C5Ch1MultDivStage playChime={playChime} handleSpeak={handleSpeak} />;
    if (deckId.includes("ch2-")) return <C5Ch2BracketsOpenStage playChime={playChime} handleSpeak={handleSpeak} />;
    if (deckId.includes("ch3-")) return <C5Ch3HcfLcmStage playChime={playChime} />;
    if (deckId.includes("ch4-")) return <C5Ch4FractionOpsStage playChime={playChime} />;
    if (deckId.includes("ch5-")) return <C5Ch5DecimalStage playChime={playChime} />;
    if (deckId.includes("ch6-")) return <C5Ch6PercentageStage playChime={playChime} handleSpeak={handleSpeak} />;
    if (deckId.includes("ch7-")) return <C5Ch7AverageStage playChime={playChime} />;
    if (deckId.includes("ch8-")) return <C5Ch8MeasurementStage playChime={playChime} />;
    if (deckId.includes("ch9-")) return <C5Ch9GeometryStage playChime={playChime} handleSpeak={handleSpeak} />;
    return <C5Ch10DataStage playChime={playChime} handleSpeak={handleSpeak} />;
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
          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-[#006A4E] text-[11px] font-black border border-emerald-500/30">
            🧮 ৫ম শ্রেণি গণিত ইন্টারেক্টিভ ল্যাব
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
          className="px-2.5 py-1 rounded-lg bg-white shadow-2xs hover:bg-slate-100 text-[#006A4E] font-bold flex items-center gap-1 shrink-0"
        >
          <Volume2 className="w-3.5 h-3.5" /> শুনুন
        </button>
      </div>
    </div>
  );
}
