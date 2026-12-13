"use client";

import { useState } from "react";
import {
  AlertTriangle,
  CheckCircle2,
  Compass,
  Cpu,
  Droplets,
  Fish,
  Flame,
  Gauge,
  Hand,
  Layers,
  Leaf,
  Lightbulb,
  Magnet,
  Phone,
  Radio,
  RotateCcw,
  Shield,
  Sliders,
  Sprout,
  Stethoscope,
  Sun,
  Trees,
  Utensils,
  Volume2,
  Zap,
} from "lucide-react";
import type { DomainVisualStageProps } from "./BanglaSahityaVisualStage";
import { toBnDigits } from "@/utils/bnDigits";

function ScienceTabStrip<T extends string>({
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
                ? "bg-[var(--vs-tint)] border-[#06b6d4]/70 text-teal-800"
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
// CHAPTER 1: উদ্ভিদ পরিচিতি
// =========================================================================
function Ch1PlantLab({
  playChime,
  handleSpeak,
}: Pick<DomainVisualStageProps, "playChime" | "handleSpeak">) {
  const [tab, setTab] = useState<"peperomia" | "groups" | "flower">("peperomia");
  const [hourStep, setHourStep] = useState(3);
  const [plantGroup, setPlantGroup] = useState<0 | 1 | 2>(0);
  const [flowerMode, setFlowerMode] = useState<"flowering" | "nonflowering">(
    "flowering"
  );

  const hourSteps = [
    { label: "০ ঘণ্টা", stemPct: 12, note: "পেপেরোমিয়া চারা কেবল লাল খাদ্য-রঙের পানিতে বসানো হলো।" },
    { label: "২ ঘণ্টা", stemPct: 45, note: "মূল দিয়ে পানি শোষিত হয়ে স্বচ্ছ কাণ্ডের নিচের অংশে লাল রং দেখা যাচ্ছে।" },
    { label: "৪ ঘণ্টা", stemPct: 78, note: "কাণ্ড বেয়ে লাল রঙের পানি পাতার ডাঁটা পর্যন্ত পৌঁছে গেছে।" },
    { label: "৬–৭ ঘণ্টা", stemPct: 100, note: "পাতার শিরায় লাল রং স্পষ্ট — মূল থেকে কাণ্ড দিয়ে পানি পাতায় পৌঁছায়।" },
  ];

  const plantGroups = [
    {
      name: "বিরুৎ",
      stem: "নরম ও সবুজ কাণ্ড",
      root: "মাটির উপরের স্তরে ছোট মূল",
      size: "আকারে ছোট",
      examples: "ধান, সরিষা, টমেটো, মরিচ",
    },
    {
      name: "গুল্ম",
      stem: "মাঝারি শক্ত কাণ্ড, গোড়ার কাছ থেকে শাখা",
      root: "মাটির বেশি গভীরে যায় না",
      size: "ঝোপালো ও মাঝারি",
      examples: "গোলাপ, রঙ্গন, জবা",
    },
    {
      name: "বৃক্ষ",
      stem: "দীর্ঘ, মোটা ও শক্ত কাণ্ড",
      root: "শিকড় মাটির অনেক গভীরে যায়",
      size: "বড়ো ও বিশাল",
      examples: "আম, কাঁঠাল, বেল",
    },
  ];

  const activeHour = hourSteps[hourStep];
  const activeGroup = plantGroups[plantGroup];

  return (
    <div className="flex-1 flex flex-col justify-between gap-3">
      <ScienceTabStrip
        tabs={[
          { id: "peperomia", label: "পেপেরোমিয়া পরীক্ষা" },
          { id: "groups", label: "বিরুৎ-গুল্ম-বৃক্ষ" },
          { id: "flower", label: "সপুষ্পক ও অপুষ্পক" },
        ]}
        active={tab}
        onSelect={(id) => {
          setTab(id);
          playChime("click");
        }}
      />

      {tab === "peperomia" && (
        <div className="bg-white/95 shadow-2xs border border-[var(--vs-border)] rounded-xl p-3 space-y-3">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Sprout className="w-4 h-4 text-[#06b6d4]" strokeWidth={1.5} />
              <span className="text-xs font-medium text-slate-900">
                লাল রঙের পানি পরিবহন পর্যবেক্ষণ (পৃষ্ঠা ৩)
              </span>
            </div>
            <span className="text-xs tabular-nums px-2 py-0.5 rounded bg-[var(--vs-tint)] text-teal-800 border border-[var(--vs-border)]">
              {activeHour.label}
            </span>
          </div>

          <div className="grid grid-cols-4 gap-1.5">
            {hourSteps.map((s, idx) => (
              <button
                key={s.label}
                type="button"
                onClick={() => {
                  setHourStep(idx);
                  playChime("click");
                }}
                className={`h-8 rounded-lg text-xs tabular-nums border transition-colors cursor-pointer ${
                  hourStep === idx
                    ? "bg-[var(--vs-tint)] border-[#06b6d4] text-teal-800"
                    : "bg-[#F8FAFC] border-[var(--vs-border)] text-slate-600 hover:text-slate-900"
                }`}
              >
                {s.label}
              </button>
            ))}
          </div>

          <div className="bg-[#F8FAFC] border border-[var(--vs-border)] rounded-lg p-3 flex items-center gap-4">
            <svg viewBox="0 0 80 100" className="w-20 h-24 shrink-0">
              <rect
                x="22"
                y="62"
                width="36"
                height="32"
                rx="4"
                fill="none"
                stroke="#85858b"
                strokeWidth="1.5"
              />
              <rect
                x="24"
                y="74"
                width="32"
                height="18"
                rx="2"
                fill="#e11d48"
                fillOpacity="0.45"
              />
              <path
                d="M40 82 L40 24 M40 48 L24 36 M40 40 L56 28"
                stroke="#34d399"
                strokeWidth="3"
                strokeLinecap="round"
              />
              <line
                x1="40"
                y1="82"
                x2="40"
                y2={82 - (activeHour.stemPct * 58) / 100}
                stroke="#fb7185"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
              <circle
                cx="22"
                cy="34"
                r="7"
                fill={activeHour.stemPct >= 78 ? "#fb7185" : "#34d399"}
                fillOpacity="0.35"
                stroke="#34d399"
                strokeWidth="1.5"
              />
              <circle
                cx="58"
                cy="26"
                r="7"
                fill={activeHour.stemPct === 100 ? "#fb7185" : "#34d399"}
                fillOpacity="0.35"
                stroke="#34d399"
                strokeWidth="1.5"
              />
            </svg>
            <div className="space-y-1.5 flex-1">
              <div className="text-xs font-medium text-teal-800 tabular-nums">
                পানি উত্তোলন মাত্রা: {toBnDigits(activeHour.stemPct)}%
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                {activeHour.note}
              </p>
              <button
                type="button"
                onClick={() => handleSpeak(activeHour.note)}
                className="inline-flex items-center gap-1.5 text-[11px] text-teal-800 hover:text-slate-900 cursor-pointer"
              >
                <Volume2 className="w-3.5 h-3.5" strokeWidth={1.5} />
                পর্যবেক্ষণ শুনুন
              </button>
            </div>
          </div>
        </div>
      )}

      {tab === "groups" && (
        <div className="bg-white/95 shadow-2xs border border-[var(--vs-border)] rounded-xl p-3 space-y-3">
          <div className="grid grid-cols-3 gap-2">
            {plantGroups.map((g, i) => (
              <button
                key={g.name}
                type="button"
                onClick={() => {
                  setPlantGroup(i as 0 | 1 | 2);
                  playChime("click");
                }}
                className={`h-9 rounded-lg text-xs font-medium border transition-colors cursor-pointer ${
                  plantGroup === i
                    ? "bg-[var(--vs-tint)] border-[#06b6d4] text-teal-800"
                    : "bg-[#F8FAFC] border-[var(--vs-border)] text-slate-600 hover:text-slate-900"
                }`}
              >
                {g.name}
              </button>
            ))}
          </div>

          <div className="bg-[#F8FAFC] border border-[var(--vs-border)] rounded-lg p-3 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-slate-900">
                {activeGroup.name} উদ্ভিদ
              </span>
              <Trees className="w-4 h-4 text-[#06b6d4]" strokeWidth={1.5} />
            </div>
            <div className="grid grid-cols-2 gap-2 text-xs">
              <div className="bg-white/95 shadow-2xs border border-[var(--vs-border)] rounded-lg p-2">
                <div className="text-[#85858b] mb-0.5">কাণ্ডের প্রকৃতি</div>
                <div className="text-slate-900">{activeGroup.stem}</div>
              </div>
              <div className="bg-white/95 shadow-2xs border border-[var(--vs-border)] rounded-lg p-2">
                <div className="text-[#85858b] mb-0.5">মূলের গভীরতা</div>
                <div className="text-slate-900">{activeGroup.root}</div>
              </div>
            </div>
            <div className="bg-white/95 shadow-2xs border border-[var(--vs-border)] rounded-lg p-2 text-xs">
              <span className="text-[#85858b]">উদাহরণ: </span>
              <span className="text-teal-800">{activeGroup.examples}</span>
            </div>
          </div>
        </div>
      )}

      {tab === "flower" && (
        <div className="bg-white/95 shadow-2xs border border-[var(--vs-border)] rounded-xl p-3 space-y-3">
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => {
                setFlowerMode("flowering");
                playChime("click");
              }}
              className={`h-9 rounded-lg text-xs font-medium border transition-colors cursor-pointer ${
                flowerMode === "flowering"
                  ? "bg-[var(--vs-tint)] border-[#06b6d4] text-teal-800"
                  : "bg-[#F8FAFC] border-[var(--vs-border)] text-slate-600"
              }`}
            >
              সপুষ্পক (প্রায় ৯০%)
            </button>
            <button
              type="button"
              onClick={() => {
                setFlowerMode("nonflowering");
                playChime("click");
              }}
              className={`h-9 rounded-lg text-xs font-medium border transition-colors cursor-pointer ${
                flowerMode === "nonflowering"
                  ? "bg-[var(--vs-tint)] border-[#06b6d4] text-teal-800"
                  : "bg-[#F8FAFC] border-[var(--vs-border)] text-slate-600"
              }`}
            >
              অপুষ্পক (ফুল হয় না)
            </button>
          </div>

          <div className="bg-[#F8FAFC] border border-[var(--vs-border)] rounded-lg p-3 space-y-2 text-xs">
            <div className="flex items-center gap-2 text-teal-800 font-medium">
              <Leaf className="w-4 h-4 text-[#06b6d4]" strokeWidth={1.5} />
              <span>
                {flowerMode === "flowering"
                  ? "সপুষ্পক উদ্ভিদ (প্রায় ৯০%)"
                  : "অপুষ্পক উদ্ভিদ (ছায়াযুক্ত ও স্যাঁতসেঁতে স্থান)"}
              </span>
            </div>
            <p className="text-slate-600 leading-relaxed">
              {flowerMode === "flowering"
                ? "এদের ফুল ও ফল হয় এবং বীজের মাধ্যমে বংশবিস্তার ঘটে। উদাহরণ: আম, গোলাপ, শাপলা ও ধান।"
                : "এদের ফুল বা ফল হয় না। সাধারণত ছায়াযুক্ত ও স্যাঁতসেঁতে জায়গায় জন্মে। উদাহরণ: ঢেঁকিশাক (ফার্ন) ও মস।"}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

// =========================================================================
// CHAPTER 2: প্রাণী পরিচিতি
// =========================================================================
function Ch2AnimalLab({
  playChime,
  handleSpeak,
}: Pick<DomainVisualStageProps, "playChime" | "handleSpeak">) {
  const [tab, setTab] = useState<"groups" | "spine" | "insect">("groups");
  const [groupIdx, setGroupIdx] = useState(0);
  const [insectChoice, setInsectChoice] = useState<"butterfly" | "spider">(
    "butterfly"
  );

  const vertGroups = [
    { name: "মাছ", breath: "ফুলকা", body: "আঁশ ও পাখনা", ex: "রুই, ইলিশ, কৈ (পানিতে বাস ও ডিম পাড়ে)" },
    { name: "উভচর", breath: "ফুলকা ও ফুসফুস/ত্বক", body: "ভেজা ও মসৃণ ত্বক", ex: "ব্যাঙ (পানিতে জীবন শুরু, ডাঙায় বাস)" },
    { name: "সরীসৃপ", breath: "ফুসফুস", body: "শুষ্ক ও আঁশযুক্ত ত্বক", ex: "সাপ, টিকটিকি, কুমির, কচ্ছপ (বুকে ভর দিয়ে চলে)" },
    { name: "পাখি", breath: "ফুসফুস", body: "পালক ও দুটি ডানা", ex: "মোরগ, চড়ুই, দোয়েল (ডিম পাড়ে, অধিকাংশ উড়ে)" },
    { name: "স্তন্যপায়ী", breath: "ফুসফুস", body: "দেহে লোম বা পশম", ex: "বাঘ, গরু, মানুষ; পানিতে তিমি-ডলফিন ও উড়ে বাদুড়" },
  ];

  const activeVert = vertGroups[groupIdx];

  return (
    <div className="flex-1 flex flex-col justify-between gap-3">
      <ScienceTabStrip
        tabs={[
          { id: "groups", label: "৫ মেরুদণ্ডী দল" },
          { id: "spine", label: "মেরুদণ্ডী ও অমেরুদণ্ডী" },
          { id: "insect", label: "কীটপতঙ্গ বনাম মাকড়সা" },
        ]}
        active={tab}
        onSelect={(id) => {
          setTab(id);
          playChime("click");
        }}
      />

      {tab === "groups" && (
        <div className="bg-white/95 shadow-2xs border border-[var(--vs-border)] rounded-xl p-3 space-y-3">
          <div className="flex flex-wrap gap-1.5">
            {vertGroups.map((v, idx) => (
              <button
                key={v.name}
                type="button"
                onClick={() => {
                  setGroupIdx(idx);
                  playChime("click");
                }}
                className={`h-8 px-2.5 rounded-lg text-xs border transition-colors cursor-pointer ${
                  groupIdx === idx
                    ? "bg-[var(--vs-tint)] border-[#06b6d4] text-teal-800"
                    : "bg-[#F8FAFC] border-[var(--vs-border)] text-slate-600"
                }`}
              >
                {v.name}
              </button>
            ))}
          </div>

          <div className="bg-[#F8FAFC] border border-[var(--vs-border)] rounded-lg p-3 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-slate-900">
                {activeVert.name} শ্রেণি
              </span>
              <Fish className="w-4 h-4 text-[#06b6d4]" strokeWidth={1.5} />
            </div>
            <div className="grid grid-cols-2 gap-2 text-xs">
              <div className="bg-white/95 shadow-2xs border border-[var(--vs-border)] rounded-lg p-2">
                <div className="text-[#85858b]">ত্বক বা আবরণ</div>
                <div className="text-slate-900">{activeVert.body}</div>
              </div>
              <div className="bg-white/95 shadow-2xs border border-[var(--vs-border)] rounded-lg p-2">
                <div className="text-[#85858b]">শ্বাস গ্রহণের অঙ্গ</div>
                <div className="text-slate-900">{activeVert.breath}</div>
              </div>
            </div>
            <div className="text-xs text-teal-800 bg-white/95 shadow-2xs border border-[var(--vs-border)] rounded-lg p-2">
              উদাহরণ: {activeVert.ex}
            </div>
          </div>
        </div>
      )}

      {tab === "spine" && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          <div className="bg-white/95 shadow-2xs border border-[var(--vs-border)] rounded-xl p-3 space-y-2">
            <div className="text-xs font-medium text-teal-800">
              মেরুদণ্ডী প্রাণী (কঙ্কাল ও মেরুদণ্ড আছে)
            </div>
            <ul className="text-xs text-slate-600 space-y-1">
              <li>• মানুষ, বাঘ ও গরু (স্তন্যপায়ী)</li>
              <li>• সাপ ও কুমির (সরীসৃপ)</li>
              <li>• মোরগ, পাখি ও রুই মাছ</li>
              <li>• ব্যাঙ (উভচর প্রাণী)</li>
            </ul>
          </div>
          <div className="bg-white/95 shadow-2xs border border-[var(--vs-border)] rounded-xl p-3 space-y-2">
            <div className="text-xs font-medium text-slate-900">
              অমেরুদণ্ডী প্রাণী (মেরুদণ্ড নেই)
            </div>
            <ul className="text-xs text-slate-600 space-y-1">
              <li>• কেঁচো ও শামুক (নরম দেহ / খোলস)</li>
              <li>• চিংড়ি, কাঁকড়া ও অক্টোপাস</li>
              <li>• প্রজাপতি, মৌমাছি ও ঘাসফড়িং</li>
              <li>• বাইরে শক্ত খোলস থাকলেও হাড় নয়</li>
            </ul>
          </div>
        </div>
      )}

      {tab === "insect" && (
        <div className="bg-white/95 shadow-2xs border border-[var(--vs-border)] rounded-xl p-3 space-y-3">
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => {
                setInsectChoice("butterfly");
                playChime("correct");
                handleSpeak("প্রজাপতি কীটপতঙ্গ, এর ছয়টি পা ও এক জোড়া শুঙ্গ আছে");
              }}
              className={`h-9 rounded-lg text-xs font-medium border transition-colors cursor-pointer ${
                insectChoice === "butterfly"
                  ? "bg-[var(--vs-tint)] border-[#06b6d4] text-teal-800"
                  : "bg-[#F8FAFC] border-[var(--vs-border)] text-slate-600"
              }`}
            >
              প্রজাপতি (কীটপতঙ্গ)
            </button>
            <button
              type="button"
              onClick={() => {
                setInsectChoice("spider");
                playChime("click");
                handleSpeak("মাকড়সার আটটি পা ও শুঙ্গ নেই, তাই এটি কীটপতঙ্গ নয়");
              }}
              className={`h-9 rounded-lg text-xs font-medium border transition-colors cursor-pointer ${
                insectChoice === "spider"
                  ? "bg-[var(--vs-tint)] border-[#06b6d4] text-teal-800"
                  : "bg-[#F8FAFC] border-[var(--vs-border)] text-slate-600"
              }`}
            >
              মাকড়সা (কীটপতঙ্গ নয়)
            </button>
          </div>

          <div className="bg-[#F8FAFC] border border-[var(--vs-border)] rounded-lg p-3 space-y-2 text-xs">
            <div className="flex items-center justify-between">
              <span className="font-medium text-slate-900">
                {insectChoice === "butterfly"
                  ? "কীটপতঙ্গের দেহগঠন (মস্তক, বক্ষ ও উদর)"
                  : "মাকড়সা কেন কীটপতঙ্গ নয়"}
              </span>
              <span className="tabular-nums text-teal-800">
                পা: {insectChoice === "butterfly" ? "৬টি (৩ জোড়া)" : "৮টি (৪ জোড়া)"}
              </span>
            </div>
            <p className="text-slate-600 leading-relaxed">
              {insectChoice === "butterfly"
                ? "প্রজাপতি বা মৌমাছির দেহ ৩টি অংশে (মস্তক, বক্ষ, উদর) ভাগ করা, ৬টি পা ও মাথায় ১ জোড়া অ্যান্টেনা বা শুঙ্গ থাকে।"
                : "মাকড়সার ৮টি পা থাকে এবং অ্যান্টেনা (শুঙ্গ) বা ডানা থাকে না; তাই মাকড়সা কীটপতঙ্গ নয়।"}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

// =========================================================================
// CHAPTER 3: সুস্বাস্থ্যের জন্য খাদ্য
// =========================================================================
function Ch3FoodLab({
  playChime,
}: Pick<DomainVisualStageProps, "playChime">) {
  const [tab, setTab] = useState<"season" | "plate" | "safety">("season");
  const [season, setSeason] = useState<"summer" | "winter" | "all">("summer");
  const [nutrientIdx, setNutrientIdx] = useState(0);

  const seasonalData = {
    summer: {
      fruits: "আম, জাম, কাঁঠাল, বেল, তরমুজ, লিচু, তাল, পেয়ারা, আমড়া, জাম্বুরা, আনারস, লটকন, জামরুল",
      vegs: "পটোল, করলা, ঢেঁড়স, কাঁকরোল, চালকুমড়া, পুঁইশাক",
    },
    winter: {
      fruits: "বরই, কমলা, আমলকী, জলপাই",
      vegs: "শিম, লাউ, মুলা, টমেটো, বাঁধাকপি, ফুলকপি, গাজর, লালশাক, পালংশাক",
    },
    all: {
      fruits: "কলা, পেঁপে, নারিকেল",
      vegs: "পেঁপে, কাঁচকলা, কলমিশাক, কচুশাক",
    },
  };

  const nutrients = [
    { name: "শর্করা", src: "ভাত, রুটি, আলু ও গমের তৈরি খাবার", role: "কাজ করার প্রধান শক্তি জোগায়" },
    { name: "আমিষ", src: "মাছ, মাংস, ডাল, দুধ ও ডিমের সাদা অংশ", role: "দেহ গঠন, বৃদ্ধি ও ক্ষয় পূরণ করে" },
    { name: "চর্বি ও তেল", src: "মাখন, ঘি, তেল ও ডিমের হলুদ কুসুম", role: "শরীরে শক্তি ও তাপ উৎপাদন করে" },
    { name: "ভিটামিন ও খনিজ", src: "রঙিন শাকসবজি, গাজর ও মৌসুমি ফল", role: "রোগ প্রতিরোধ করে (ভিটামিন এ-র অভাবে রাতকানা হয়)" },
    { name: "পানি", src: "নিরাপদ পানযোগ্য পানি, দুধ ও ডাব", role: "খাবার হজম ও শরীর সতেজ রাখে (দুধ সুষম খাদ্য)" },
  ];

  const activeNutrient = nutrients[nutrientIdx];

  return (
    <div className="flex-1 flex flex-col justify-between gap-3">
      <ScienceTabStrip
        tabs={[
          { id: "season", label: "মৌসুমি ফল ও সবজি" },
          { id: "plate", label: "সুষম খাদ্য ও পুষ্টি" },
          { id: "safety", label: "নিরাপদ খাদ্য-পানীয়" },
        ]}
        active={tab}
        onSelect={(id) => {
          setTab(id);
          playChime("click");
        }}
      />

      {tab === "season" && (
        <div className="bg-white/95 shadow-2xs border border-[var(--vs-border)] rounded-xl p-3 space-y-2.5">
          <div className="grid grid-cols-3 gap-2">
            {[
              { id: "summer", label: "গ্রীষ্মকালীন" },
              { id: "winter", label: "শীতকালীন" },
              { id: "all", label: "বারোমাসি" },
            ].map((s) => (
              <button
                key={s.id}
                type="button"
                onClick={() => {
                  setSeason(s.id as "summer" | "winter" | "all");
                  playChime("click");
                }}
                className={`h-8 rounded-lg text-xs border transition-colors cursor-pointer ${
                  season === s.id
                    ? "bg-[var(--vs-tint)] border-[#06b6d4] text-teal-800"
                    : "bg-[#F8FAFC] border-[var(--vs-border)] text-slate-600"
                }`}
              >
                {s.label}
              </button>
            ))}
          </div>

          <div className="space-y-2 text-xs">
            <div className="bg-[#F8FAFC] border border-[var(--vs-border)] rounded-lg p-2.5">
              <div className="text-teal-800 font-medium mb-1">ফল</div>
              <div className="text-slate-900 leading-relaxed">
                {seasonalData[season].fruits}
              </div>
            </div>
            <div className="bg-[#F8FAFC] border border-[var(--vs-border)] rounded-lg p-2.5">
              <div className="text-teal-800 font-medium mb-1">সবজি</div>
              <div className="text-slate-900 leading-relaxed">
                {seasonalData[season].vegs}
              </div>
            </div>
          </div>
        </div>
      )}

      {tab === "plate" && (
        <div className="bg-white/95 shadow-2xs border border-[var(--vs-border)] rounded-xl p-3 space-y-2.5">
          <div className="flex flex-wrap gap-1.5">
            {nutrients.map((n, idx) => (
              <button
                key={n.name}
                type="button"
                onClick={() => {
                  setNutrientIdx(idx);
                  playChime("click");
                }}
                className={`h-8 px-2.5 rounded-lg text-xs border transition-colors cursor-pointer ${
                  nutrientIdx === idx
                    ? "bg-[var(--vs-tint)] border-[#06b6d4] text-teal-800"
                    : "bg-[#F8FAFC] border-[var(--vs-border)] text-slate-600"
                }`}
              >
                {n.name}
              </button>
            ))}
          </div>

          <div className="bg-[#F8FAFC] border border-[var(--vs-border)] rounded-lg p-3 space-y-1.5 text-xs">
            <div className="flex items-center gap-2 text-slate-900 font-medium">
              <Utensils className="w-4 h-4 text-[#06b6d4]" strokeWidth={1.5} />
              <span>{activeNutrient.name}</span>
            </div>
            <div className="text-slate-600">উৎস: {activeNutrient.src}</div>
            <div className="text-teal-800">কাজ: {activeNutrient.role}</div>
          </div>
        </div>
      )}

      {tab === "safety" && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
          <div className="bg-white/95 shadow-2xs border border-[var(--vs-border)] rounded-xl p-3 space-y-1.5">
            <div className="flex items-center gap-1.5 text-teal-800 font-medium">
              <CheckCircle2 className="w-4 h-4" strokeWidth={1.5} />
              <span>নিরাপদ খাবার ও পানীয়</span>
            </div>
            <p className="text-slate-600 leading-relaxed">
              টাটকা ডাবের পানি, ঘরের তৈরি লেবুর শরবত, ধোয়া ফল এবং আটা থেকে তৈরি পরিষ্কার ঘরের খাবার স্বাস্থ্যকর।
            </p>
          </div>
          <div className="bg-white/95 shadow-2xs border border-[var(--vs-border)] rounded-xl p-3 space-y-1.5">
            <div className="flex items-center gap-1.5 text-[#f59e0b] font-medium">
              <AlertTriangle className="w-4 h-4" strokeWidth={1.5} />
              <span>বর্জনীয় ও রোগের ঝুঁকি</span>
            </div>
            <p className="text-slate-600 leading-relaxed">
              রাস্তার খোলা আখের রস, মাছি বসা শরবত ও অতিরিক্ত লবণ-চর্বিযুক্ত চিপস খেলে কলেরা, আমাশয় ও জন্ডিস হতে পারে।
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

// =========================================================================
// CHAPTER 4: পদার্থ
// =========================================================================
function Ch4MatterLab({
  playChime,
}: Pick<DomainVisualStageProps, "playChime">) {
  const [tab, setTab] = useState<"states" | "volume" | "magnet">("states");
  const [stateKey, setStateKey] = useState<"solid" | "liquid" | "gas">("solid");
  const [stoneSize, setStoneSize] = useState<0 | 1 | 2>(1);
  const [poleAlign, setPoleAlign] = useState<"attract" | "repel">("attract");

  const states = {
    solid: {
      title: "কঠিন অবস্থা (বরফ, ইট, কাচ)",
      props: "নিজস্ব নির্দিষ্ট আকৃতি ও আয়তন আছে; কাচ ভঙ্গুর, ধাতুতে ঝনঝন শব্দ হয় ও মোম তাপে গলে।",
      waterLoc: "মেরু অঞ্চল ও উঁচু পর্বতে বরফ হিসেবে পাওয়া যায়।",
    },
    liquid: {
      title: "তরল অবস্থা (পানি, দুধ, তেল)",
      props: "নির্দিষ্ট আয়তন আছে কিন্তু পাত্রভেদে আকৃতি বদলায় ও প্রবাহিত হয়।",
      waterLoc: "নদী, হ্রদ, পুকুর ও সাগরে পানি হিসেবে থাকে।",
    },
    gas: {
      title: "বায়বীয় অবস্থা (বায়ু, জলীয় বাষ্প)",
      props: "নির্দিষ্ট আকৃতি নেই, পুরো পাত্রে ছড়িয়ে পড়ে ও বেলুনে ভরলে ওজন পাওয়া যায়।",
      waterLoc: "আকাশে মেঘ ও শীতে কুয়াশা বা জলীয় বাষ্প হয়ে ভাসে।",
    },
  };

  const waterLevels = [42, 62, 84];
  const stoneLabels = ["খালি পানি (পাথর ছাড়া)", "ছোট পাথর ফেলা", "বড়ো পাথর ফেলা (বেশি আয়তন)"];

  return (
    <div className="flex-1 flex flex-col justify-between gap-3">
      <ScienceTabStrip
        tabs={[
          { id: "states", label: "অবস্থা ও ৪ আকৃতি" },
          { id: "volume", label: "গ্লাসে ওজন-আয়তন" },
          { id: "magnet", label: "চুম্বকের মেরু ল্যাব" },
        ]}
        active={tab}
        onSelect={(id) => {
          setTab(id);
          playChime("click");
        }}
      />

      {tab === "states" && (
        <div className="bg-white/95 shadow-2xs border border-[var(--vs-border)] rounded-xl p-3 space-y-2.5">
          <div className="grid grid-cols-3 gap-2">
            {[
              { id: "solid", label: "কঠিন (বরফ)" },
              { id: "liquid", label: "তরল (পানি)" },
              { id: "gas", label: "বায়বীয় (বাষ্প)" },
            ].map((st) => (
              <button
                key={st.id}
                type="button"
                onClick={() => {
                  setStateKey(st.id as "solid" | "liquid" | "gas");
                  playChime("click");
                }}
                className={`h-8 rounded-lg text-xs border transition-colors cursor-pointer ${
                  stateKey === st.id
                    ? "bg-[var(--vs-tint)] border-[#06b6d4] text-teal-800"
                    : "bg-[#F8FAFC] border-[var(--vs-border)] text-slate-600"
                }`}
              >
                {st.label}
              </button>
            ))}
          </div>

          <div className="bg-[#F8FAFC] border border-[var(--vs-border)] rounded-lg p-3 space-y-1.5 text-xs">
            <div className="font-medium text-teal-800">
              {states[stateKey].title}
            </div>
            <p className="text-slate-900 leading-relaxed">
              {states[stateKey].props}
            </p>
            <p className="text-[#85858b]">{states[stateKey].waterLoc}</p>
            <div className="pt-1 border-t border-[var(--vs-border)] text-slate-600">
              ৪ আকৃতি: ঘনাকার (রুবিক'স কিউব), গোলীয় (ফুটবল), বেলনাকার (ক্যান) ও শঙ্কু (আইসক্রিম কোণ)।
            </div>
          </div>
        </div>
      )}

      {tab === "volume" && (
        <div className="bg-white/95 shadow-2xs border border-[var(--vs-border)] rounded-xl p-3 space-y-2.5">
          <div className="grid grid-cols-3 gap-1.5">
            {["পাথর ছাড়া", "ছোট পাথর", "বড়ো পাথর"].map((label, idx) => (
              <button
                key={label}
                type="button"
                onClick={() => {
                  setStoneSize(idx as 0 | 1 | 2);
                  playChime("click");
                }}
                className={`h-8 rounded-lg text-xs border transition-colors cursor-pointer ${
                  stoneSize === idx
                    ? "bg-[var(--vs-tint)] border-[#06b6d4] text-teal-800"
                    : "bg-[#F8FAFC] border-[var(--vs-border)] text-slate-600"
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          <div className="bg-[#F8FAFC] border border-[var(--vs-border)] rounded-lg p-3 flex items-center gap-4 text-xs">
            <svg viewBox="0 0 70 90" className="w-16 h-20 shrink-0">
              <rect
                x="15"
                y="10"
                width="40"
                height="72"
                rx="4"
                fill="none"
                stroke="#85858b"
                strokeWidth="1.5"
              />
              <rect
                x="17"
                y={80 - waterLevels[stoneSize] * 0.72}
                width="36"
                height={waterLevels[stoneSize] * 0.72}
                rx="2"
                fill="#06b6d4"
                fillOpacity="0.35"
              />
              {stoneSize > 0 && (
                <circle
                  cx="35"
                  cy="70"
                  r={stoneSize === 1 ? "6" : "10"}
                  fill="#64748B"
                />
              )}
            </svg>
            <div className="space-y-1">
              <div className="text-teal-800 font-medium tabular-nums">
                পানির উচ্চতা: {toBnDigits(waterLevels[stoneSize])} মিলি দাগ
              </div>
              <div className="text-slate-900">{stoneLabels[stoneSize]}</div>
              <p className="text-slate-600">
                পাথর জায়গা দখল করে তাই পানির স্তর উপরে ওঠে — এটাই পদার্থের আয়তন।
              </p>
            </div>
          </div>
        </div>
      )}

      {tab === "magnet" && (
        <div className="bg-white/95 shadow-2xs border border-[var(--vs-border)] rounded-xl p-3 space-y-2.5 text-xs">
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => {
                setPoleAlign("attract");
                playChime("correct");
              }}
              className={`h-8 rounded-lg border transition-colors cursor-pointer ${
                poleAlign === "attract"
                  ? "bg-[var(--vs-tint)] border-[#06b6d4] text-teal-800"
                  : "bg-[#F8FAFC] border-[var(--vs-border)] text-slate-600"
              }`}
            >
              বিপরীত মেরু (উত্তর ↔ দক্ষিণ)
            </button>
            <button
              type="button"
              onClick={() => {
                setPoleAlign("repel");
                playChime("click");
              }}
              className={`h-8 rounded-lg border transition-colors cursor-pointer ${
                poleAlign === "repel"
                  ? "bg-[var(--vs-tint)] border-[#06b6d4] text-teal-800"
                  : "bg-[#F8FAFC] border-[var(--vs-border)] text-slate-600"
              }`}
            >
              সমমেরু (উত্তর ↔ উত্তর)
            </button>
          </div>

          <div className="bg-[#F8FAFC] border border-[var(--vs-border)] rounded-lg p-3 space-y-2">
            <div className="flex items-center justify-center gap-3 py-1">
              <div className="flex border border-slate-200 rounded overflow-hidden">
                <span className="px-2.5 py-1 bg-[#06b6d4]/30 text-slate-900">দক্ষিণ</span>
                <span className="px-2.5 py-1 bg-[#ef4444]/30 text-slate-900">উত্তর</span>
              </div>
              <span className="text-teal-800 font-medium">
                {poleAlign === "attract" ? "আকর্ষণ (টানে)" : "বিকর্ষণ (দূরে ঠেলে)"}
              </span>
              <div className="flex border border-slate-200 rounded overflow-hidden">
                <span className="px-2.5 py-1 bg-[#06b6d4]/30 text-slate-900">
                  {poleAlign === "attract" ? "দক্ষিণ" : "উত্তর"}
                </span>
                <span className="px-2.5 py-1 bg-[#ef4444]/30 text-slate-900">
                  {poleAlign === "attract" ? "উত্তর" : "দক্ষিণ"}
                </span>
              </div>
            </div>
            <div className="flex items-center gap-1.5 text-slate-600">
              <Magnet className="w-3.5 h-3.5 text-[#06b6d4]" strokeWidth={1.5} />
              <span>
                ৬ আকৃতি: দণ্ড, অশ্বখুর, ইউ, সিলিন্ডার, রিং, বোতাম। ঝুলন্ত চুম্বক উত্তর-দক্ষিণ মুখ করে থাকে।
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// =========================================================================
// CHAPTER 5: শক্তি
// =========================================================================
function Ch5EnergyLab({
  playChime,
}: Pick<DomainVisualStageProps, "playChime">) {
  const [tab, setTab] = useState<"forms" | "saver">("forms");
  const [formIdx, setFormIdx] = useState(0);
  const [checks, setChecks] = useState<boolean[]>([true, true, false, false]);

  const forms = [
    { name: "আলোক শক্তি", ex: "সূর্য, বৈদ্যুতিক বাতি, ট্রাফিক বাতি ও বাতিঘর", icon: Lightbulb },
    { name: "বিদ্যুৎ শক্তি", ex: "ঘরের পাখা, টিভি, ফ্রিজ ও ব্যাটারির টর্চ", icon: Zap },
    { name: "তাপ শক্তি", ex: "খাবার রান্না, ভেজা কাপড় ও ধান শুকানো, দুই হাতের তালু ঘষা", icon: Flame },
    { name: "শব্দ শক্তি", ex: "ঢোল বাজানো, কথা বলা ও বিদ্যালয়ের ঘণ্টা", icon: Volume2 },
  ];

  const savers = [
    "কক্ষ ছেড়ে যাওয়ার সময় বাতি ও পাখা বন্ধ করা",
    "দিনের বেলা জানালা-পর্দা খুলে সূর্যের আলো ব্যবহার",
    "রান্না শেষ হওয়ামাত্র গ্যাসের চুলা নিভিয়ে দেওয়া",
    "প্রয়োজন ছাড়া ফ্রিজের দরজা খুলে না রাখা",
  ];

  const savedCount = checks.filter(Boolean).length;
  const ActiveIcon = forms[formIdx].icon;

  return (
    <div className="flex-1 flex flex-col justify-between gap-3">
      <ScienceTabStrip
        tabs={[
          { id: "forms", label: "শক্তির ৪ রূপ" },
          { id: "saver", label: "অপচয় রোধ বোর্ড" },
        ]}
        active={tab}
        onSelect={(id) => {
          setTab(id);
          playChime("click");
        }}
      />

      {tab === "forms" && (
        <div className="bg-white/95 shadow-2xs border border-[var(--vs-border)] rounded-xl p-3 space-y-2.5">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
            {forms.map((f, idx) => (
              <button
                key={f.name}
                type="button"
                onClick={() => {
                  setFormIdx(idx);
                  playChime("click");
                }}
                className={`h-8 px-2 rounded-lg text-xs border transition-colors cursor-pointer ${
                  formIdx === idx
                    ? "bg-[var(--vs-tint)] border-[#06b6d4] text-teal-800"
                    : "bg-[#F8FAFC] border-[var(--vs-border)] text-slate-600"
                }`}
              >
                {f.name}
              </button>
            ))}
          </div>
          <div className="bg-[#F8FAFC] border border-[var(--vs-border)] rounded-lg p-3 space-y-2 text-xs">
            <div className="flex items-center gap-2 text-teal-800 font-medium">
              <ActiveIcon className="w-4 h-4 text-[#06b6d4]" strokeWidth={1.5} />
              <span>{forms[formIdx].name}</span>
            </div>
            <p className="text-slate-900 leading-relaxed">{forms[formIdx].ex}</p>
            <p className="text-[#85858b]">
              তেল, গ্যাস ও কয়লার মজুদ সসীম — অপ্রয়োজনীয় ব্যবহার কমানো জরুরি।
            </p>
          </div>
        </div>
      )}

      {tab === "saver" && (
        <div className="bg-white/95 shadow-2xs border border-[var(--vs-border)] rounded-xl p-3 space-y-2.5 text-xs">
          <div className="flex items-center justify-between">
            <span className="text-slate-900 font-medium">শক্তি সাশ্রয় অভ্যাস বাছাই</span>
            <span className="tabular-nums text-teal-800">
              সক্রিয় অভ্যাস: {toBnDigits(savedCount)} / ৪
            </span>
          </div>
          <div className="space-y-1.5">
            {savers.map((label, idx) => (
              <button
                key={label}
                type="button"
                onClick={() => {
                  setChecks((prev) => prev.map((c, i) => (i === idx ? !c : c)));
                  playChime("correct");
                }}
                className={`w-full text-left px-3 py-2 rounded-lg border flex items-center justify-between transition-colors cursor-pointer ${
                  checks[idx]
                    ? "bg-[var(--vs-tint)] border-[#06b6d4]/70 text-slate-900"
                    : "bg-[#F8FAFC] border-[var(--vs-border)] text-[#85858b]"
                }`}
              >
                <span>{label}</span>
                <CheckCircle2
                  className={`w-4 h-4 shrink-0 ${
                    checks[idx] ? "text-[#06b6d4]" : "text-[#52525b]"
                  }`}
                  strokeWidth={1.5}
                />
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

// =========================================================================
// CHAPTER 6: বস্তুর উপর বলের প্রভাব
// =========================================================================
function Ch6ForceLab({
  playChime,
}: Pick<DomainVisualStageProps, "playChime">) {
  const [tab, setTab] = useState<"syringe" | "types" | "effects">("syringe");
  const [compressed, setCompressed] = useState(false);

  return (
    <div className="flex-1 flex flex-col justify-between gap-3">
      <ScienceTabStrip
        tabs={[
          { id: "syringe", label: "মুখ বন্ধ সিরিঞ্জ পরীক্ষা" },
          { id: "types", label: "স্পর্শ ও অস্পর্শ বল" },
          { id: "effects", label: "গতি ও আকৃতি পরিবর্তন" },
        ]}
        active={tab}
        onSelect={(id) => {
          setTab(id);
          playChime("click");
        }}
      />

      {tab === "syringe" && (
        <div className="bg-white/95 shadow-2xs border border-[var(--vs-border)] rounded-xl p-3 space-y-3 text-xs">
          <div className="flex items-center justify-between">
            <span className="text-slate-900 font-medium">
              পিস্টনে চাপ দিয়ে বাতাসের আয়তন পরিবর্তন
            </span>
            <button
              type="button"
              onClick={() => {
                setCompressed((prev) => !prev);
                playChime("click");
              }}
              className="h-8 px-3 rounded-lg bg-[var(--vs-tint)] border border-[#06b6d4] text-teal-800 cursor-pointer transition-colors"
            >
              {compressed ? "পিস্টন ছেড়ে দাও" : "মুখ বন্ধ করে চাপ দাও"}
            </button>
          </div>

          <div className="bg-[#F8FAFC] border border-[var(--vs-border)] rounded-lg p-3 space-y-2">
            <div className="relative h-10 bg-white/95 shadow-2xs border border-[var(--vs-border)] rounded-lg overflow-hidden flex items-center">
              <div
                className="h-full bg-[#06b6d4]/25 border-r-2 border-[#06b6d4] transition-[width] duration-300 flex items-center justify-center text-teal-800 tabular-nums"
                style={{ width: compressed ? "38%" : "78%" }}
              >
                {compressed ? "আয়তন কমেছে (সংকুচিত)" : "স্বাভাবিক বায়ু আয়তন"}
              </div>
              <div className="px-2 text-[11px] text-[#85858b]">পিস্টন ও আঙুলে মুখ বন্ধ</div>
            </div>
            <p className="text-slate-600 leading-relaxed">
              সুঁইহীন প্লাস্টিক সিরিঞ্জের মুখ চেপে ধরে পিস্টন চাপলে বাতাসের আয়তন কমে, ছাড়লে পিস্টন আবার উঠে আসে। সসের বোতল, সাইকেলের পাম্প ও এলপিজি সিলিন্ডারেও এটি কাজ করে।
            </p>
          </div>
        </div>
      )}

      {tab === "types" && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
          <div className="bg-white/95 shadow-2xs border border-[var(--vs-border)] rounded-xl p-3 space-y-1.5">
            <div className="flex items-center gap-1.5 text-teal-800 font-medium">
              <Hand className="w-4 h-4" strokeWidth={1.5} />
              <span>স্পর্শ বল (সরাসরি ছুঁয়ে)</span>
            </div>
            <p className="text-slate-600 leading-relaxed">
              ফুটবলে লাথি, ক্রিকেট ব্যাটে আঘাত, কলমে লেখা এবং মার্বেল থামানো ঘর্ষণ বল — সবই স্পর্শ বল।
            </p>
          </div>
          <div className="bg-white/95 shadow-2xs border border-[var(--vs-border)] rounded-xl p-3 space-y-1.5">
            <div className="flex items-center gap-1.5 text-slate-900 font-medium">
              <Magnet className="w-4 h-4 text-[#06b6d4]" strokeWidth={1.5} />
              <span>অস্পর্শ বল (দূর থেকে)</span>
            </div>
            <p className="text-slate-600 leading-relaxed">
              চুম্বকের চৌম্বক বল ও গাছ থেকে পাকা ফল মাটিতে পড়া পৃথিবীর মহাকর্ষ বল দূর থেকেই ক্রিয়া করে।
            </p>
          </div>
        </div>
      )}

      {tab === "effects" && (
        <div className="bg-white/95 shadow-2xs border border-[var(--vs-border)] rounded-xl p-3 space-y-2 text-xs">
          <div className="text-teal-800 font-medium">ধাক্কা বা টানের ৪ প্রধান প্রভাব</div>
          <div className="grid grid-cols-2 gap-2 text-slate-900">
            <div className="bg-[#F8FAFC] border border-[var(--vs-border)] rounded-lg p-2">
              ১. স্থির মার্বেলে টোকা দিলে সচল হয় ও হাত রাখলে থামে
            </div>
            <div className="bg-[#F8FAFC] border border-[var(--vs-border)] rounded-lg p-2">
              ২. চলন্ত বস্তুর দিক ও বেগ পরিবর্তন করে
            </div>
            <div className="bg-[#F8FAFC] border border-[var(--vs-border)] rounded-lg p-2">
              ৩. কাদামাটি, রাবার ব্যান্ড, স্কেল ও কাগজের আকৃতি বদলায়
            </div>
            <div className="bg-[#F8FAFC] border border-[var(--vs-border)] rounded-lg p-2">
              ৪. কামার হাতুড়িতে পিটিয়ে লোহার আকৃতি গঠন করেন
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// =========================================================================
// CHAPTER 7: পানি
// =========================================================================
function Ch7WaterLab({
  playChime,
}: Pick<DomainVisualStageProps, "playChime">) {
  const [tubewell, setTubewell] = useState<"green" | "red">("green");
  const [glasses, setGlasses] = useState(5);

  return (
    <div className="flex-1 flex flex-col justify-between gap-3 text-xs">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
        <div className="bg-white/95 shadow-2xs border border-[var(--vs-border)] rounded-xl p-3 space-y-2">
          <div className="flex items-center justify-between">
            <span className="font-medium text-slate-900">নলকূপ নিরাপত্তা যাচাই</span>
            <Droplets className="w-4 h-4 text-[#06b6d4]" strokeWidth={1.5} />
          </div>
          <div className="grid grid-cols-2 gap-1.5">
            <button
              type="button"
              onClick={() => {
                setTubewell("green");
                playChime("correct");
              }}
              className={`h-8 rounded-lg border cursor-pointer transition-colors ${
                tubewell === "green"
                  ? "bg-[var(--vs-tint)] border-[#10b981] text-[#34d399]"
                  : "bg-[#F8FAFC] border-[var(--vs-border)] text-slate-600"
              }`}
            >
              সবুজ নলকূপ
            </button>
            <button
              type="button"
              onClick={() => {
                setTubewell("red");
                playChime("click");
              }}
              className={`h-8 rounded-lg border cursor-pointer transition-colors ${
                tubewell === "red"
                  ? "bg-[var(--vs-tint)] border-[#ef4444] text-[#f87171]"
                  : "bg-[#F8FAFC] border-[var(--vs-border)] text-slate-600"
              }`}
            >
              লাল নলকূপ
            </button>
          </div>
          <p className="text-slate-600 leading-relaxed">
            {tubewell === "green"
              ? "সবুজ চিহ্নিত নলকূপ আর্সেনিকমুক্ত ও নিরাপদ; ফোটানো পানি ও বোতলজাত পানিও পানযোগ্য।"
              : "লাল চিহ্নিত নলকূপে আর্সেনিক আছে এবং পুকুর-নদীর দূষিত পানিতে ডায়রিয়া-কলেরা ছড়ায় — পান করা যাবে না।"}
          </p>
        </div>

        <div className="bg-white/95 shadow-2xs border border-[var(--vs-border)] rounded-xl p-3 space-y-2">
          <div className="flex items-center justify-between">
            <span className="font-medium text-slate-900">শরীরে ৬০–৭০% পানি</span>
            <span className="tabular-nums text-teal-800">
              আজ পান: {toBnDigits(glasses)} গ্লাস
            </span>
          </div>
          <div className="flex gap-1.5">
            {[3, 4, 5, 6].map((g) => (
              <button
                key={g}
                type="button"
                onClick={() => {
                  setGlasses(g);
                  playChime(g >= 5 ? "correct" : "click");
                }}
                className={`flex-1 h-8 rounded-lg border tabular-nums cursor-pointer transition-colors ${
                  glasses === g
                    ? "bg-[var(--vs-tint)] border-[#06b6d4] text-teal-800"
                    : "bg-[#F8FAFC] border-[var(--vs-border)] text-slate-600"
                }`}
              >
                {toBnDigits(g)}
              </button>
            ))}
          </div>
          <p className="text-slate-600 leading-relaxed">
            প্রতিদিন কমপক্ষে ৫–৬ গ্লাস নিরাপদ পানি পান করা দরকার। বালতিতে থালা ধুয়ে ও কল বন্ধ রেখে পানির অপচয় রোধ হয়।
          </p>
        </div>
      </div>

      <div className="bg-white/95 shadow-2xs border border-[var(--vs-border)] rounded-xl p-2.5 flex flex-wrap gap-2 justify-between items-center text-slate-600">
        <span>প্রাকৃতিক উৎস: বৃষ্টি (বিশুদ্ধ), নদী, খাল-বিল, হাওড়, হ্রদ, সাগর</span>
        <span className="text-teal-800">মানুষের তৈরি: পুকুর, কুয়া, নলকূপ, কল</span>
      </div>
    </div>
  );
}

// =========================================================================
// CHAPTER 8: মাটি
// =========================================================================
function Ch8SoilLab({
  playChime,
}: Pick<DomainVisualStageProps, "playChime">) {
  const [tab, setTab] = useState<"funnel" | "bottle">("funnel");
  const [soilIdx, setSoilIdx] = useState<0 | 1 | 2>(1);

  const soils = [
    {
      name: "বেলে মাটি",
      color: "হালকা বাদামি বা ধূসর",
      grain: "বড়ো কণা, শুকনো ও দানাময়",
      hold: "পানি তাড়াতাড়ি নেমে যায় (ধারণক্ষমতা খুব কম)",
      drainPct: 86,
      crops: "তরমুজ, চিনাবাদাম, ফুটি, খিরা, শসা",
    },
    {
      name: "দোআঁশ মাটি",
      color: "ছাই বা কালো",
      grain: "নরম ও শুকনো, বিভিন্ন আকারের কণা ও হিউমাস",
      hold: "পানি জমে থাকে না, মাঝারি পানি ধরে",
      drainPct: 48,
      crops: "ধান, গম, ভুট্টা, যব, পাট, আখ",
    },
    {
      name: "এঁটেল মাটি",
      color: "লালচে",
      grain: "সবচেয়ে ছোট কণা, ভিজলে আঠালো",
      hold: "পানি ধারণক্ষমতা সবচেয়ে বেশি (ধীরে নামে)",
      drainPct: 16,
      crops: "শিম, কাঁঠাল এবং মৃৎশিল্প (হাঁড়ি-পাতিল)",
    },
  ];

  const activeSoil = soils[soilIdx];

  return (
    <div className="flex-1 flex flex-col justify-between gap-3 text-xs">
      <ScienceTabStrip
        tabs={[
          { id: "funnel", label: "৩ ফানেল পরীক্ষা" },
          { id: "bottle", label: "বোতলে মাটির স্তর" },
        ]}
        active={tab}
        onSelect={(id) => {
          setTab(id);
          playChime("click");
        }}
      />

      {tab === "funnel" && (
        <div className="bg-white/95 shadow-2xs border border-[var(--vs-border)] rounded-xl p-3 space-y-2.5">
          <div className="grid grid-cols-3 gap-2">
            {soils.map((s, idx) => (
              <button
                key={s.name}
                type="button"
                onClick={() => {
                  setSoilIdx(idx as 0 | 1 | 2);
                  playChime("click");
                }}
                className={`h-8 rounded-lg border cursor-pointer transition-colors ${
                  soilIdx === idx
                    ? "bg-[var(--vs-tint)] border-[#06b6d4] text-teal-800"
                    : "bg-[#F8FAFC] border-[var(--vs-border)] text-slate-600"
                }`}
              >
                {s.name}
              </button>
            ))}
          </div>

          <div className="bg-[#F8FAFC] border border-[var(--vs-border)] rounded-lg p-3 grid grid-cols-1 sm:grid-cols-3 gap-3 items-center">
            <div className="space-y-1">
              <div className="text-[#85858b]">গ্লাসে নেমে আসা পানি</div>
              <div className="h-3 bg-white/95 shadow-2xs border border-[var(--vs-border)] rounded overflow-hidden">
                <div
                  className="h-full bg-[#06b6d4]"
                  style={{ width: `${activeSoil.drainPct}%` }}
                />
              </div>
              <div className="tabular-nums text-teal-800">
                প্রায় {toBnDigits(activeSoil.drainPct)}% নিচে জমে
              </div>
            </div>
            <div className="sm:col-span-2 space-y-1">
              <div className="text-slate-900 font-medium">
                {activeSoil.name} ({activeSoil.color})
              </div>
              <div className="text-slate-600">{activeSoil.grain} — {activeSoil.hold}</div>
              <div className="text-teal-800">প্রধান ফসল: {activeSoil.crops}</div>
            </div>
          </div>
        </div>
      )}

      {tab === "bottle" && (
        <div className="bg-white/95 shadow-2xs border border-[var(--vs-border)] rounded-xl p-3 space-y-1.5">
          <div className="flex items-center gap-2 text-teal-800 font-medium mb-1">
            <Layers className="w-4 h-4" strokeWidth={1.5} />
            <span>কাচের বোতলে মাটি ও পানি ঝাঁকালে ৪ স্তর</span>
          </div>
          {[
            { layer: "১. সবার উপরে ভাসমান", name: "হিউমাস (পচা পাতা ও জৈব অংশ) ও বায়ুর বুদবুদ" },
            { layer: "২. মাঝের উপরে", name: "ঘোলা পানি ও মিহি কণার মিশ্রণ" },
            { layer: "৩. মাঝের নিচে", name: "পলি ও কাদা (হালকা কণা)" },
            { layer: "৪. বোতলের তলায়", name: "ভারী নুড়ি পাথর ও বালি" },
          ].map((row) => (
            <div
              key={row.layer}
              className="bg-[#F8FAFC] border border-[var(--vs-border)] rounded-lg px-3 py-1.5 flex justify-between gap-2"
            >
              <span className="text-teal-800">{row.layer}</span>
              <span className="text-slate-900">{row.name}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// =========================================================================
// CHAPTER 9: জীবনের জন্য সূর্য
// =========================================================================
function Ch9SunLab({
  playChime,
}: Pick<DomainVisualStageProps, "playChime">) {
  const [timeIdx, setTimeIdx] = useState<0 | 1 | 2 | 3>(2);

  const times = [
    {
      time: "সকাল ৯টা",
      len: 76,
      dir: "পশ্চিম দিকে (লম্বা ছায়া)",
      sunX: 82,
      sunY: 36,
    },
    {
      time: "সকাল ১০–১১টা",
      len: 44,
      dir: "পশ্চিম দিকে (ছোট হচ্ছে)",
      sunX: 66,
      sunY: 22,
    },
    {
      time: "দুপুর ১২টা",
      len: 14,
      dir: "ঠিক নিচে (সবচেয়ে খাটো ছায়া)",
      sunX: 50,
      sunY: 14,
    },
    {
      time: "বিকাল ৪টা",
      len: 74,
      dir: "পূর্ব দিকে (আবার লম্বা ছায়া)",
      sunX: 18,
      sunY: 36,
    },
  ];

  const activeTime = times[timeIdx];

  return (
    <div className="flex-1 flex flex-col justify-between gap-3 text-xs">
      <div className="bg-white/95 shadow-2xs border border-[var(--vs-border)] rounded-xl p-3 space-y-2.5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Sun className="w-4 h-4 text-[#06b6d4]" strokeWidth={1.5} />
            <span className="font-medium text-slate-900">
              সূর্যঘড়ি (প্লেট ও স্ট্র) ছায়া পরিমাপ
            </span>
          </div>
          <span className="tabular-nums text-teal-800">{activeTime.time}</span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
          {times.map((t, idx) => (
            <button
              key={t.time}
              type="button"
              onClick={() => {
                setTimeIdx(idx as 0 | 1 | 2 | 3);
                playChime("click");
              }}
              className={`h-8 rounded-lg border tabular-nums cursor-pointer transition-colors ${
                timeIdx === idx
                  ? "bg-[var(--vs-tint)] border-[#06b6d4] text-teal-800"
                  : "bg-[#F8FAFC] border-[var(--vs-border)] text-slate-600"
              }`}
            >
              {t.time}
            </button>
          ))}
        </div>

        <div className="bg-[#F8FAFC] border border-[var(--vs-border)] rounded-lg p-3 space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-slate-600">ছায়ার দিক ও আকার:</span>
            <span className="text-teal-800 font-medium">{activeTime.dir}</span>
          </div>
          <div className="h-2.5 bg-white/95 shadow-2xs border border-[var(--vs-border)] rounded overflow-hidden">
            <div
              className="h-full bg-[#06b6d4]"
              style={{ width: `${activeTime.len}%` }}
            />
          </div>
          <p className="text-[#85858b] leading-relaxed">
            আতশি কাচে কালো কাগজে ছোট বৃত্তে আগুন, সৌর প্যানেল ও সৌর চুল্লি — সবই সূর্যের শক্তি। ঘূর্ণায়মান চেয়ারের উপমা অনুযায়ী পৃথিবী নিজ অক্ষে ঘোরে বলে সূর্য নড়তে দেখা যায়।
          </p>
        </div>
      </div>
    </div>
  );
}

// =========================================================================
// CHAPTER 10: প্রযুক্তির সঙ্গে পরিচয়
// =========================================================================
function Ch10TechLab({
  playChime,
}: Pick<DomainVisualStageProps, "playChime">) {
  const [sector, setSector] = useState<0 | 1 | 2 | 3>(0);

  const sectors = [
    {
      name: "কৃষি প্রযুক্তি",
      icon: Sprout,
      old: "লাঙল ও গরু, কোদাল, কাস্তে, শাবল",
      modern: "ট্রাক্টর, হারভেস্টার (ফসল কাটার যন্ত্র), সেচ পাম্প",
    },
    {
      name: "চিকিৎসা প্রযুক্তি",
      icon: Stethoscope,
      old: "সাধারণ পর্যবেক্ষণ ও কবিরাজি পদ্ধতি",
      modern: "থার্মোমিটার, রক্তচাপ মাপার যন্ত্র, স্টেথোস্কোপ, এক্স-রে, আল্ট্রাসনোগ্রাফি",
    },
    {
      name: "শিক্ষা প্রযুক্তি",
      icon: Cpu,
      old: "কাগজ, কলম ও চক-বোর্ড",
      modern: "মুদ্রণযন্ত্র, টাইপরাইটার, কম্পিউটার ও প্রিন্টার",
    },
    {
      name: "গৃহস্থালি ও যাতায়াত",
      icon: Compass,
      old: "পায়ে হাঁটা, ঘোড়ার গাড়ি ও পালতোলা নৌকা",
      modern: "রাইস কুকার, ফ্রিজ, ওভেন এবং রেল-লঞ্চ-উড়োজাহাজ-রকেট",
    },
  ];

  const active = sectors[sector];
  const Icon = active.icon;

  return (
    <div className="flex-1 flex flex-col justify-between gap-3 text-xs">
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
        {sectors.map((s, idx) => (
          <button
            key={s.name}
            type="button"
            onClick={() => {
              setSector(idx as 0 | 1 | 2 | 3);
              playChime("click");
            }}
            className={`h-8 px-2 rounded-lg border cursor-pointer transition-colors ${
              sector === idx
                ? "bg-[var(--vs-tint)] border-[#06b6d4] text-teal-800"
                : "bg-white/95 shadow-2xs border-[var(--vs-border)] text-slate-600"
            }`}
          >
            {s.name}
          </button>
        ))}
      </div>

      <div className="bg-white/95 shadow-2xs border border-[var(--vs-border)] rounded-xl p-3 space-y-2.5">
        <div className="flex items-center gap-2 text-slate-900 font-medium">
          <Icon className="w-4 h-4 text-[#06b6d4]" strokeWidth={1.5} />
          <span>{active.name}</span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          <div className="bg-[#F8FAFC] border border-[var(--vs-border)] rounded-lg p-2.5">
            <div className="text-[#85858b] mb-0.5">প্রাচীন প্রযুক্তি</div>
            <div className="text-slate-900">{active.old}</div>
          </div>
          <div className="bg-[#F8FAFC] border border-[var(--vs-border)] rounded-lg p-2.5">
            <div className="text-teal-800 mb-0.5">আধুনিক প্রযুক্তি</div>
            <div className="text-slate-900">{active.modern}</div>
          </div>
        </div>
        <div className="flex items-center gap-1.5 text-slate-600">
          <Shield className="w-3.5 h-3.5 text-[#06b6d4]" strokeWidth={1.5} />
          <span>সতর্কতা: কলম-কাঁচি দিয়ে খোঁচা নয়; কম্পিউটারের কাছে খাবার-পানি নয় ও চোখে বিরতি।</span>
        </div>
      </div>
    </div>
  );
}

// =========================================================================
// CHAPTER 11: তথ্য ও যোগাযোগ
// =========================================================================
function Ch11InfoLab({
  playChime,
}: Pick<DomainVisualStageProps, "playChime">) {
  const [tab, setTab] = useState<"coding" | "phone" | "game">("coding");
  const [roadStep, setRoadStep] = useState(0);
  const [tautString, setTautString] = useState(true);

  const steps = [
    "১. জেব্রা ক্রসিংয়ের কাছে নিরাপদ দূরত্বে দাঁড়ানো",
    "২. ডানে, বামে ও আবার ডানে ভালো করে তাকানো",
    "৩. লাল বাতি জ্বলে গাড়ি পুরো থামলে নিশ্চিত হওয়া",
    "৪. সতর্কতার সাথে রাস্তা পার হওয়া",
  ];

  return (
    <div className="flex-1 flex flex-col justify-between gap-3 text-xs">
      <ScienceTabStrip
        tabs={[
          { id: "coding", label: "রাস্তা পারের ৪ ধাপ" },
          { id: "phone", label: "৫ মিটার সহজ টেলিফোন" },
          { id: "game", label: "নোয়াদিয়া গণিত খেলা" },
        ]}
        active={tab}
        onSelect={(id) => {
          setTab(id);
          playChime("click");
        }}
      />

      {tab === "coding" && (
        <div className="bg-white/95 shadow-2xs border border-[var(--vs-border)] rounded-xl p-3 space-y-2">
          <div className="flex items-center justify-between">
            <span className="font-medium text-slate-900">ক্রমিক নির্দেশনা (কোডিং) ধাপ</span>
            <button
              type="button"
              onClick={() => {
                setRoadStep((prev) => (prev + 1) % steps.length);
                playChime("click");
              }}
              className="h-7 px-2.5 rounded-lg bg-[var(--vs-tint)] border border-[#06b6d4] text-teal-800 cursor-pointer"
            >
              পরবর্তী ধাপ
            </button>
          </div>
          <div className="space-y-1.5">
            {steps.map((st, idx) => (
              <div
                key={st}
                onClick={() => {
                  setRoadStep(idx);
                  playChime("click");
                }}
                className={`px-3 py-1.5 rounded-lg border cursor-pointer transition-colors ${
                  roadStep === idx
                    ? "bg-[var(--vs-tint)] border-[#06b6d4] text-teal-800"
                    : idx < roadStep
                    ? "bg-[#F8FAFC] border-[#10b981]/40 text-slate-600"
                    : "bg-[#F8FAFC] border-[var(--vs-border)] text-[#85858b]"
                }`}
              >
                {st}
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === "phone" && (
        <div className="bg-white/95 shadow-2xs border border-[var(--vs-border)] rounded-xl p-3 space-y-2.5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-slate-900 font-medium">
              <Phone className="w-4 h-4 text-[#06b6d4]" strokeWidth={1.5} />
              <span>দুটি কাগজের কাপ ও ৫ মিটার সুতা</span>
            </div>
            <button
              type="button"
              onClick={() => {
                setTautString((p) => !p);
                playChime(tautString ? "click" : "correct");
              }}
              className="h-7 px-2.5 rounded-lg bg-[var(--vs-tint)] border border-[#06b6d4] text-teal-800 cursor-pointer"
            >
              {tautString ? "সুতা ঢিলা করো" : "সুতা টানটান করো"}
            </button>
          </div>
          <div className="bg-[#F8FAFC] border border-[var(--vs-border)] rounded-lg p-3">
            <div className="text-teal-800 font-medium mb-1">
              অবস্থা: {tautString ? "টানটান সুতা — কথা স্পষ্ট শোনা যাচ্ছে" : "ঢিলা সুতা — শব্দ স্পষ্ট পৌঁছায় না"}
            </div>
            <p className="text-slate-600">
              প্রাচীন মাধ্যম (ছবি আঁকা, কবুতর, ধোঁয়ার সংকেত, ঢোল) → আধুনিক মাধ্যম (চিঠি, টেলিফোন, মোবাইল, ই-মেইল, ইন্টারনেট)।
            </p>
          </div>
        </div>
      )}

      {tab === "game" && (
        <div className="bg-white/95 shadow-2xs border border-[var(--vs-border)] rounded-xl p-3 space-y-2">
          <div className="flex items-center gap-2 text-teal-800 font-medium">
            <Radio className="w-4 h-4" strokeWidth={1.5} />
            <span>নোয়াদিয়া সরকারি প্রাথমিক বিদ্যালয় — বল সংগ্রহ খেলা</span>
          </div>
          <div className="grid grid-cols-2 gap-2 tabular-nums">
            <div className="bg-[#F8FAFC] border border-[var(--vs-border)] rounded-lg p-2.5">
              <div className="text-[#85858b]">ধাপ ১ হিসাব</div>
              <div className="text-slate-900 text-sm font-medium mt-0.5">১২ ÷ ৪ = ৩টি বল</div>
            </div>
            <div className="bg-[#F8FAFC] border border-[var(--vs-border)] rounded-lg p-2.5">
              <div className="text-[#85858b]">ধাপ ২ হিসাব</div>
              <div className="text-teal-800 text-sm font-medium mt-0.5">৩ × ৩ + ২ = ১১টি বল</div>
            </div>
          </div>
          <p className="text-slate-600">
            তথ্যের সত্যতা যাচাই করতে এবং অভিভাবক ও শিক্ষকের নির্দেশনা মেনে ইন্টারনেট ব্যবহার করতে হয়।
          </p>
        </div>
      )}
    </div>
  );
}

// =========================================================================
// MAIN CLASS 3 SCIENCE 2026 VISUAL STAGE HOST
// =========================================================================
export default function Class3Science2026VisualStage({
  deckId,
  slideId,
  deck,
  playChime,
  handleSpeak,
  isFullTheater,
}: DomainVisualStageProps) {
  const [resetKey, setResetKey] = useState(0);

  const renderChapterLab = () => {
    if (deckId === "c3-science-ch1-udbhid-porichiti") {
      return <Ch1PlantLab playChime={playChime} handleSpeak={handleSpeak} />;
    }
    if (deckId === "c3-science-ch2-prani-porichiti") {
      return <Ch2AnimalLab playChime={playChime} handleSpeak={handleSpeak} />;
    }
    if (deckId === "c3-science-ch3-susasthyer-jonno-khadya") {
      return <Ch3FoodLab playChime={playChime} />;
    }
    if (deckId === "c3-science-ch4-podartho") {
      return <Ch4MatterLab playChime={playChime} />;
    }
    if (deckId === "c3-science-ch5-shokti") {
      return <Ch5EnergyLab playChime={playChime} />;
    }
    if (deckId === "c3-science-ch6-bostur-upor-boler-probhab") {
      return <Ch6ForceLab playChime={playChime} />;
    }
    if (deckId === "c3-science-ch7-pani") {
      return <Ch7WaterLab playChime={playChime} />;
    }
    if (deckId === "c3-science-ch8-mati") {
      return <Ch8SoilLab playChime={playChime} />;
    }
    if (deckId === "c3-science-ch9-jiboner-jonno-surjo") {
      return <Ch9SunLab playChime={playChime} />;
    }
    if (deckId === "c3-science-ch10-projuktir-shonge-porichoy") {
      return <Ch10TechLab playChime={playChime} />;
    }
    return <Ch11InfoLab playChime={playChime} />;
  };

  return (
    <div
      key={resetKey}
      className={`w-full vs-storybook-canvas border border-[var(--vs-border)] rounded-2xl p-4 flex flex-col justify-between gap-3 ${
        isFullTheater ? "min-h-[380px]" : "min-h-[340px]"
      }`}
    >
      <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-[var(--vs-border)]">
        <div className="flex items-center gap-2 min-w-0">
          <div className="w-7 h-7 rounded-lg bg-[var(--vs-tint)] border border-[var(--vs-border)] flex items-center justify-center shrink-0">
            <Sliders className="w-4 h-4 text-[#06b6d4]" strokeWidth={1.5} />
          </div>
          <div className="min-w-0">
            <div className="text-xs font-medium text-slate-900 truncate">
              {deck.lesson} — বিজ্ঞান অনুসন্ধান ল্যাব
            </div>
            <div className="text-[11px] text-[#85858b] tabular-nums">
              {deck.grade} • স্লাইড {toBnDigits(slideId)} / {toBnDigits(deck.totalSlides)}
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={() => {
            setResetKey((k) => k + 1);
            playChime("click");
          }}
          title="রিসেট করো"
          className="h-7 px-2.5 rounded-lg bg-white/95 shadow-2xs border border-[var(--vs-border)] text-[11px] text-slate-600 hover:text-slate-900 hover:bg-[var(--vs-tint)] flex items-center gap-1 transition-colors cursor-pointer shrink-0"
        >
          <RotateCcw className="w-3.5 h-3.5" strokeWidth={1.5} />
          <span>রিসেট</span>
        </button>
      </div>

      {renderChapterLab()}

      <div className="pt-2 border-t border-[var(--vs-border)] flex items-center justify-between text-[11px] text-[#85858b]">
        <span>NCTB ২০২৬ প্রাথমিক বিজ্ঞান স্টুডিও</span>
        <span className="flex items-center gap-1 text-teal-800">
          <Gauge className="w-3.5 h-3.5 text-[#06b6d4]" strokeWidth={1.5} />
          রেজা ও হিয়া অনুসন্ধান বেঞ্চ
        </span>
      </div>
    </div>
  );
}
