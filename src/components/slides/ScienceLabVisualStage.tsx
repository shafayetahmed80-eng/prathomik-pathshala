"use client";

import { useState } from "react";
import { Volume2 } from "lucide-react";
import { toBnDigits } from "@/utils/bnDigits";
import type { DomainVisualStageProps } from "./BanglaSahityaVisualStage";

const PLANT_PARTS = [
  {
    name: "ফুল (Flower)",
    emoji: "🌺",
    role: "পরাগায়নের মাধ্যমে ফুল থেকে ফল ও বীজ তৈরি হয়।",
  },
  {
    name: "পাতা (Leaf)",
    emoji: "🍃",
    role: "সূর্যের আলো, পানি ও বায়ুর সাহায্যে উদ্ভিদের খাদ্য তৈরি করে (উদ্ভিদের রান্নাঘর)।",
  },
  {
    name: "ফল ও বীজ (Fruit)",
    emoji: "🥭",
    role: "ফলের ভেতরে বীজ থাকে এবং বীজ থেকে নতুন চারা গাছ জন্মায়।",
  },
  {
    name: "কাণ্ড (Stem)",
    emoji: "🪵",
    role: "ডালপালা, পাতা ও ফল ধরে রাখে এবং মূলের শোষিত পানি পাতায় পৌঁছে দেয়।",
  },
  {
    name: "মূল বা শিকড় (Root)",
    emoji: "🫚",
    role: "উদ্ভিদকে মাটির সাথে শক্তভাবে আটকে রাখে এবং পানি ও খনিজ লবণ শোষণ করে।",
  },
];

const MATTER_STATES = [
  {
    id: "solid",
    label: "❄️ কঠিন (বরফ • ০°C)",
    shape: "নির্দিষ্ট আকার আছে",
    volume: "নির্দিষ্ট আয়তন আছে",
    particles: "কণাগুলো খুব কাছাকাছি ও সুশৃঙ্খলভাবে বাঁধা থাকে।",
    dots: "grid-cols-6 gap-1",
  },
  {
    id: "liquid",
    label: "💧 তরল (পানি • ২৫°C)",
    shape: "নির্দিষ্ট আকার নেই (পাত্রের আকার নেয়)",
    volume: "নির্দিষ্ট আয়তন আছে",
    particles: "কণাগুলো একটু ফাঁকা থাকে এবং সহজে গড়িয়ে চলাচল করতে পারে।",
    dots: "grid-cols-5 gap-2.5",
  },
  {
    id: "gas",
    label: "🔥 বায়বীয় (বাষ্প • ১০০°C)",
    shape: "নির্দিষ্ট আকার নেই",
    volume: "নির্দিষ্ট আয়তন নেই (পুরো জায়গায় ছড়িয়ে পড়ে)",
    particles: "কণাগুলো অনেক দূরে দূরে মুক্তভাবে দ্রুত ছোটাছুটি করে!",
    dots: "grid-cols-4 gap-5",
  },
];

const FOOD_CHAIN_STEPS = [
  {
    name: "সূর্য",
    emoji: "☀️",
    role: "সকল শক্তির মূল উৎস — সবুজ উদ্ভিদ সূর্যের আলো গ্রহণ করে।",
  },
  {
    name: "সবুজ ঘাস (উৎপাদক)",
    emoji: "🌱",
    role: "সালোকসংশ্লেষণ প্রক্রিয়ায় নিজের খাদ্য নিজে তৈরি করে ও অক্সিজেন ছাড়ে।",
  },
  {
    name: "ঘাসফড়িং (তৃণভোজী)",
    emoji: "🦗",
    role: "সবুজ ঘাস ও পাতা খেয়ে শক্তি লাভ করে (প্রথম স্তরের খাদক)।",
  },
  {
    name: "ব্যাঙ",
    emoji: "🐸",
    role: "ঘাসফড়িং ও পোকামাকড় খেয়ে ফসল রক্ষা করে।",
  },
  {
    name: "সাপ",
    emoji: "🐍",
    role: "ব্যাঙ ও ইঁদুর খেয়ে পরিবেশের ভারসাম্য বজায় রাখে।",
  },
  {
    name: "ঈগল",
    emoji: "🦅",
    role: "সাপ ও ছোট প্রাণী শিকার করে (সর্বোচ্চ স্তরের মাংসাশী খাদক)।",
  },
];

export default function ScienceLabVisualStage({
  deckId,
  slideId,
  deck,
  playChime,
  handleSpeak,
  isFullTheater = false,
}: DomainVisualStageProps) {
  const [plantPartIdx, setPlantPartIdx] = useState<number>(1);
  const [matterIdx, setMatterIdx] = useState<number>(0);
  const [chainIdx, setChainIdx] = useState<number>(1);

  return (
    <div
      className={`w-full h-full rounded-3xl vs-storybook-canvas border p-4 sm:p-5 flex flex-col justify-between text-slate-900 shadow-md select-none ${
        isFullTheater ? "min-h-[470px]" : "min-h-[380px]"
      }`}
    >
      {/* Header */}
      <div className="flex items-center justify-between gap-2 pb-3 border-b border-[var(--vs-border)]">
        <div className="flex items-center gap-2.5 min-w-0">
          <span className="w-10 h-10 rounded-2xl bg-sky-500/20 border border-sky-400/40 flex items-center justify-center text-xl shrink-0">
            {deck.thumbnailEmoji || "🔬"}
          </span>
          <div className="min-w-0">
            <span className="text-[11px] font-bold text-sky-800 block truncate">
              {deck.grade} • প্রাথমিক বিজ্ঞান ল্যাব
            </span>
            <h4 className="text-xs sm:text-sm font-bold text-slate-900 truncate">
              {deck.lesson}
            </h4>
          </div>
        </div>
        <span className="px-2.5 py-1 rounded-full bg-sky-600 text-white text-[11px] font-bold shrink-0">
          স্লাইড {toBnDigits(slideId)}/{toBnDigits(deck.slides.length)}
        </span>
      </div>

      {/* 1. Class 3 Plant Anatomy Explorer */}
      {deckId === "c3-science-plants-and-parts" && (
        <div className="my-3 flex-1 flex flex-col justify-between gap-3">
          <div className="grid grid-cols-2 xs:grid-cols-3 sm:grid-cols-5 gap-1.5">
            {PLANT_PARTS.map((p, idx) => (
              <button
                key={p.name}
                type="button"
                onClick={() => {
                  setPlantPartIdx(idx);
                  playChime("click");
                  handleSpeak(`${p.name}। ${p.role}`);
                }}
                className={`p-2 rounded-xl border text-center transition-all cursor-pointer ${
                  plantPartIdx === idx
                    ? "bg-emerald-600 text-white border-emerald-300"
                    : "bg-white shadow-2xs text-slate-700 border-slate-200 hover:bg-slate-100"
                }`}
              >
                <span className="text-xl block">{p.emoji}</span>
                <span className="text-[11px] font-bold block mt-0.5 truncate">
                  {p.name.split(" ")[0]}
                </span>
              </button>
            ))}
          </div>

          <div className="p-4 rounded-2xl bg-white/95 shadow-2xs border border-emerald-500/30 space-y-2">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="text-3xl">{PLANT_PARTS[plantPartIdx].emoji}</span>
                <h5 className="text-sm sm:text-base font-bold text-[#006A4E]">
                  {PLANT_PARTS[plantPartIdx].name}
                </h5>
              </div>
              <button
                type="button"
                onClick={() => handleSpeak(PLANT_PARTS[plantPartIdx].role)}
                className="px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
              >
                <Volume2 className="w-3.5 h-3.5" />
                <span>কাজ শুনুন</span>
              </button>
            </div>
            <p className="text-xs sm:text-sm text-slate-800 leading-relaxed">
              {PLANT_PARTS[plantPartIdx].role}
            </p>
            <div className="pt-2 border-t border-slate-200/80 grid grid-cols-3 gap-1.5 text-[11px] text-center">
              <div className="p-1.5 rounded-lg bg-white shadow-2xs text-emerald-900 font-semibold">
                🌾 বিরুৎ: ধান, মরিচ
              </div>
              <div className="p-1.5 rounded-lg bg-white shadow-2xs text-amber-900 font-semibold">
                🌺 গুল্ম: জবা, গোলাপ
              </div>
              <div className="p-1.5 rounded-lg bg-white shadow-2xs text-sky-900 font-semibold">
                🌳 বৃক্ষ: আম, কাঁঠাল
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 2. Class 4 States of Matter Simulator */}
      {deckId === "c4-science-states-of-matter" && (
        <div className="my-3 flex-1 flex flex-col justify-between gap-3">
          <div className="grid grid-cols-3 gap-1.5">
            {MATTER_STATES.map((st, idx) => (
              <button
                key={st.id}
                type="button"
                onClick={() => {
                  setMatterIdx(idx);
                  playChime("click");
                  handleSpeak(`${st.label}। ${st.shape} এবং ${st.volume}।`);
                }}
                className={`p-2 rounded-xl border text-xs font-bold transition-all cursor-pointer ${
                  matterIdx === idx
                    ? "bg-sky-600 text-white border-sky-300"
                    : "bg-white shadow-2xs text-slate-700 border-slate-200 hover:bg-slate-100"
                }`}
              >
                {st.label}
              </button>
            ))}
          </div>

          <div className="p-3.5 rounded-2xl bg-white/95 shadow-2xs border border-sky-500/30 space-y-2.5">
            <div className="h-20 rounded-xl bg-[#F8FAFC] border border-slate-200 flex items-center justify-center p-3">
              <div className={`grid ${MATTER_STATES[matterIdx].dots}`}>
                {Array.from({ length: 12 }).map((_, dIdx) => (
                  <span
                    key={dIdx}
                    className="w-3 h-3 rounded-full bg-sky-400 shadow-xs block"
                  />
                ))}
              </div>
            </div>
            <div className="grid grid-cols-2 gap-2 text-xs">
              <div className="p-2 rounded-lg bg-white shadow-2xs border border-slate-200">
                <strong className="text-sky-800 block">আকার:</strong>
                <span>{MATTER_STATES[matterIdx].shape}</span>
              </div>
              <div className="p-2 rounded-lg bg-white shadow-2xs border border-slate-200">
                <strong className="text-amber-800 block">আয়তন:</strong>
                <span>{MATTER_STATES[matterIdx].volume}</span>
              </div>
            </div>
            <p className="text-xs text-slate-700">
              {MATTER_STATES[matterIdx].particles}
            </p>
          </div>
        </div>
      )}

      {/* 3. Class 5 Food Chain & Ecosystem Explorer */}
      {deckId === "c5-science-environment-water-cycle" && (
        <div className="my-3 flex-1 flex flex-col justify-between gap-3">
          <div>
            <p className="text-[11px] font-semibold text-sky-800 mb-1.5">
              খাদ্যশৃঙ্খলের প্রতিটি ধাপে ক্লিক করে শক্তির প্রবাহ দেখো:
            </p>
            <div className="grid grid-cols-3 sm:grid-cols-6 gap-1.5">
              {FOOD_CHAIN_STEPS.map((step, idx) => (
                <button
                  key={step.name}
                  type="button"
                  onClick={() => {
                    setChainIdx(idx);
                    playChime("click");
                    handleSpeak(`${step.name}। ${step.role}`);
                  }}
                  className={`p-2 rounded-xl border text-center transition-all cursor-pointer ${
                    chainIdx === idx
                      ? "bg-emerald-600 text-white border-emerald-300"
                      : "bg-white shadow-2xs text-slate-700 border-slate-200 hover:bg-slate-100"
                  }`}
                >
                  <span className="text-xl block">{step.emoji}</span>
                  <span className="text-[10px] font-bold block mt-0.5 truncate">
                    {step.name.split(" ")[0]}
                  </span>
                </button>
              ))}
            </div>
          </div>

          <div className="p-3.5 rounded-2xl bg-white/95 shadow-2xs border border-emerald-500/30 space-y-2">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="text-3xl">{FOOD_CHAIN_STEPS[chainIdx].emoji}</span>
                <div>
                  <span className="text-[10px] font-bold text-amber-800 block">
                    ধাপ {toBnDigits(chainIdx + 1)} / ৬
                  </span>
                  <h5 className="text-sm sm:text-base font-bold text-slate-900">
                    {FOOD_CHAIN_STEPS[chainIdx].name}
                  </h5>
                </div>
              </div>
              <button
                type="button"
                onClick={() => handleSpeak(FOOD_CHAIN_STEPS[chainIdx].role)}
                className="px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
              >
                <Volume2 className="w-3.5 h-3.5" />
                <span>শুনুন</span>
              </button>
            </div>
            <p className="text-xs sm:text-sm text-slate-800">
              {FOOD_CHAIN_STEPS[chainIdx].role}
            </p>
          </div>
        </div>
      )}

      {/* Footer */}
      <div className="pt-2.5 border-t border-[var(--vs-border)] flex items-center justify-between text-[11px] text-slate-600">
        <span>এনসিটিবি প্রাথমিক বিজ্ঞান ভার্চুয়াল ল্যাব ২০২৬</span>
        <span className="text-sky-800 font-semibold">পর্যবেক্ষণ ও পরীক্ষণ মোড</span>
      </div>
    </div>
  );
}
