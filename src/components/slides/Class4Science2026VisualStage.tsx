"use client";

import { useMemo, useState } from "react";
import { BookOpen, FlaskConical, MessageSquare, RotateCcw, Volume2 } from "lucide-react";
import { toBnDigits } from "@/utils/bnDigits";
import type { DomainVisualStageProps } from "./BanglaSahityaVisualStage";

type ScienceStageTab = "lab" | "vocab" | "dialogue";

const CH1_FLOWER_PARTS = [
  { name: "বৃত্তি", emoji: "🌿", role: "সবচেয়ে বাইরের সবুজ অংশ — কুঁড়ি অবস্থায় ফুলের অন্যান্য অংশকে রোদ, বৃষ্টি ও পোকা থেকে রক্ষা করে।" },
  { name: "দলমণ্ডল (পাপড়ি)", emoji: "🌺", role: "রঙিন ও উজ্জ্বল অংশ — পোকামাকড় ও পাখিকে আকর্ষণ করে পরাগায়ন নিশ্চিত করে।" },
  { name: "পুংস্তবক", emoji: "🌼", role: "অত্যাবশ্যকীয় অংশ — এর শীর্ষের পরাগধানীর মধ্যে পরাগরেণু উৎপন্ন হয় (গাছের পাতায় নয়!)।" },
  { name: "স্ত্রীস্তবক (ডিম্বক)", emoji: "🌰", role: "গর্ভাশয়, গর্ভদণ্ড ও গর্ভমুণ্ড নিয়ে গঠিত; ভেতরের ডিম্বক নিষেকের পর বীজে ও গর্ভাশয় ফলে পরিণত হয়!" },
];

const CH2_DISEASES = [
  { name: "ম্যালেরিয়া", cause: "মশার কামড়", type: "প্রাণিবাহিত (সংক্রামক)", symptom: "কাঁপুনি দিয়ে জ্বর আসা; মশারি ব্যবহারে প্রতিরোধ।" },
  { name: "জলাতঙ্ক", cause: "কুকুরের কামড়", type: "প্রাণিবাহিত (সংক্রামক)", symptom: "পানি দেখে ভয় পাওয়া; কুকুর কামড়ালে দ্রুত টিকা নেওয়া চাই।" },
  { name: "ডায়রিয়া", cause: "দূষিত পানি পান", type: "পানিবাহিত (সংক্রামক)", symptom: "ঘনঘন পাতলা পায়খানা ও পানিশূন্যতা; স্যালাইন ও নিরাপদ পানি পান জরুরি।" },
  { name: "চোখ উঠা", cause: "আক্রান্তের সংস্পর্শ", type: "ছোঁয়াচে (সংক্রামক)", symptom: "পিচুটিসহ লাল চোখ; রোগীর তোয়ালে আলাদা ও কালো চশমা ব্যবহার।" },
  { name: "রাতকানা", cause: "ভিটামিন ‘এ’-এর অভাব", type: "অসংক্রামক (জীবাণু নয়)", symptom: "রাতে চোখে ভালোমতো না দেখা; রঙিন শাকসবজি-ফলমূলে প্রতিরোধ।" },
];

const CH3_FIRST_AID = [
  { title: "তড়িতাহত / বিদ্যুৎস্পৃষ্ট", icon: "⚡", step: "খালি হাতে ধরবে না! আগে মেইন সুইচ বন্ধ করবে বা প্লাস্টিক-কাঠের ওপর দাঁড়িয়ে শুকনো কাঠ বা বাঁশ দিয়ে বিচ্ছিন্ন করবে।" },
  { title: "পানিতে ডোবা ব্যক্তি", icon: "🏊", step: "চিত করে শুইয়ে পেটে চাপ দিয়ে পানি বের করো → থুতনি উঁচু করো → নাক চেপে ধরে মুখে মুখ লাগিয়ে বুক ফুলে না ওঠা পর্যন্ত ফুঁ দাও।" },
  { title: "আগুন ও ফানুস সতর্কতা", icon: "🔥", step: "দিয়াশলাই-মোমবাতি-ফানুস নিয়ে খেলা বিপজ্জনক; কাগজ-কাপড় আগুন থেকে দূরে ও খালি হাতে গরম জিনিস না ধরা।" },
  { title: "সাধারণ নিয়ম ও সাপ-সড়ক", icon: "🩹", step: "নিজের নিরাপত্তা নিশ্চিত করে বড়োদের ডাকা, আহতকে নড়াচড়া না করে স্থির রাখা এবং বুকে ব্যথা ও ঘাম হলে দ্রুত বিশেষজ্ঞ ডাক্তারের কাছে নেওয়া।" },
];

const CH4_MATTER_STATES = [
  { key: "solid", title: "🧊 কঠিন (বরফ-পাথর)", gap: 2, shape: "নির্দিষ্ট আকার ও আয়তন আছে", detail: "সহজে গড়িয়ে পড়ে না; পানিতে পাথর ফেললে স্তর ওঠায় প্রমাণ হয় পদার্থ জায়গা দখল করে।" },
  { key: "liquid", title: "💧 তরল (পানি-তেল)", gap: 7, shape: "আয়তন নির্দিষ্ট, আকার নেই", detail: "যে পাত্রে রাখা হয় তার আকার নেয় ও সহজে গড়িয়ে চলে; তাপ দিলে বাষ্পে ও ঠান্ডায় বরফ হয়।" },
  { key: "gas", title: "☁️ গ্যাসীয় (বাতাস-বাষ্প)", gap: 15, shape: "নির্দিষ্ট আকার ও আয়তন নেই", detail: "চারদিকে ছড়িয়ে পড়ে; বেলুন-নিক্তিতে ওজন ও বন্ধ সিরিঞ্জে চাপ দিলে বাতাসের বাধা প্রমাণ হয়!" },
];

const CH5_ENERGY_FORMS = [
  { name: "স্থিতিশক্তি বনাম গতিশক্তি", icon: "🏞️", detail: "পাহাড়ের চূড়ায় গাড়ি বা বাঁধে আটকে থাকা পানিতে ‘স্থিতিশক্তি’; আর লাফ দিলে বা সাইকেল চালালে ‘গতিশক্তি’ তৈরি হয়!" },
  { name: "রাসায়নিক শক্তি", icon: "🔋", detail: "খাদ্য, জ্বালানি তেল, গ্যাস, কয়লা ও ব্যাটারিতে রাসায়নিক শক্তি জমা থাকে।" },
  { name: "শব্দ ও তাপশক্তি", icon: "🔔", detail: "ঘন্টা বাজলে শব্দশক্তি তৈরি হয়; এক বস্তু থেকে অন্য বস্তুতে সহজে যায় তাপশক্তি (ফ্লাক্সে তাপ বাঁচে)।" },
  { name: "বিদ্যুৎ ও সাশ্রয়", icon: "☀️", detail: "উৎস: সৌরকোষ, জেনারেটর, জলবিদ্যুৎ ও বায়ুকল (চাঁদের আলো নয়)। ব্যবহার শেষে বাতি-ফ্যান-চুলা ও ফ্রিজের দরজা বন্ধ রাখা চাই!" },
];

const CH6_FORCES = [
  { label: "⚽ ফুটবলে কিক (ধাক্কা)", effect: "স্থির বস্তু গতিশীল হয়; আর গোলরক্ষকের হাতে চলন্ত বল থামে।" },
  { label: "🚩 রশিতে টান (পতাকা)", effect: "নিচের দিকে টান বল দিলে পতাকা উপরের দিকে উঠে যায়।" },
  { label: "🏊 সাঁতার (পানি ঠেলা)", effect: "হাত-পা দিয়ে পানিকে পেছনে ঠেললে শরীর সামনের দিকে এগোয়।" },
  { label: "🧴 বোতলে চাপ (আকৃতি)", effect: "চাপ প্রয়োগে বস্তুর আকার, আকৃতি ও আয়তনের পরিবর্তন হয়।" },
  { label: "🚲 সাইকেল (গতি ও দিক)", effect: "প্যাডেলে গতি বাড়ে, ব্রেকে থামে ও হ্যান্ডেলে বল প্রয়োগে দিক বদলায়।" },
];

const CH7_RESOURCES = [
  { title: "☀️ নবায়নযোগ্য সম্পদ", detail: "সূর্যের আলো, বায়ুপ্রবাহ ও নদীর পানি — ব্যবহারের ফলে নিঃশেষ হয়ে যায় না।" },
  { title: "🪨 অনবায়নযোগ্য সম্পদ", detail: "কয়লা, প্রাকৃতিক গ্যাস, কঠিন শিলা, সিলিকা বালু ও সাদামাটি — একবার ব্যবহারে নিঃশেষ হয়ে যায়।" },
  { title: "🔁 পুনর্ব্যবহার (Reuse)", detail: "বোতল, ব্যাগ বা মেরামত করা জিনিস ফেলে না দিয়ে বারবার কাজে লাগানো।" },
  { title: "♻️ পুনঃপ্রক্রিয়াকরণ (Recycle)", detail: "পুরোনো কাগজ থেকে মণ্ড বানিয়ে নতুন কাগজ বা প্লাস্টিক-ধাতু গলিয়ে নতুন পণ্য তৈরি।" },
];

const CH8_PLANETS = [
  { name: "বুধ ও শুক্র", icon: "🌡️", desc: "বুধ সূর্যের সবচেয়ে কাছের গ্রহ। শুক্রকে সন্ধ্যাতারা ও শুকতারা বলা হয় এবং এর তাপমাত্রা সবচেয়ে বেশি।" },
  { name: "পৃথিবী ও মঙ্গল", icon: "🌍", desc: "সঠিক দূরত্ব, তরল পানি ও বায়ুমণ্ডলের কারণে পৃথিবী জীবের বাসযোগ্য; মঙ্গল কমলাভ-লাল বলে ‘লাল গ্রহ’।" },
  { name: "বৃহস্পতি ও শনি", icon: "🪐", desc: "সৌরজগতের বড়ো গ্যাসীয় গ্রহ; সূর্যকে কেন্দ্র করে ৮টি গ্রহই নির্দিষ্ট কক্ষপথে ঘুরছে।" },
  { name: "ইউরেনাস ও নেপচুন", icon: "🔵", desc: "বায়ুমণ্ডলে মিথেন গ্যাস থাকায় ইউরেনাসকে নীল দেখায়; আর নেপচুন সূর্য থেকে সবচেয়ে দূরের গ্রহ।" },
];

const CH9_WEATHER = [
  { title: "সাইরাস মেঘ", icon: "🪶", desc: "সাদা পালকের মতো উঁচু মেঘ — ভালো ও শান্ত আবহাওয়ার সংকেত।" },
  { title: "নিম্বাস মেঘ", icon: "🌧️", desc: "ঘন কালো নিচু মেঘ — এই মেঘেই অনেক বেশি বৃষ্টিপাত হয়!" },
  { title: "বাষ্পীভবন ও বৃষ্টি", icon: "♨️", desc: "রোদের তাপে পানি জলীয়বাষ্প হয়ে উপরে উঠে ঠান্ডায় ধূলিকণায় মেঘ ও ভারী ফোঁটায় বৃষ্টি নামায়।" },
  { title: "আর্দ্রতা ও শিশির", icon: "🌿", desc: "বাতাসে আর্দ্রতা বেশি হলে বৃষ্টি বাড়ে; আর কুয়াশা গাছের পাতায় লেগে শিশির হয়।" },
];

const CH10_ICT = [
  { label: "🕊️ প্রাচীন মাধ্যম", detail: "কবুতর ও হাতে লেখা চিঠি হলো তথ্য বিনিময়ের প্রাচীন মাধ্যম।" },
  { label: "💾 সংরক্ষণ ডিভাইস", detail: "ক্যামেরা, কম্পিউটার, ট্যাব, মোবাইল, পেনড্রাইভ, সিডি, ডিভিডি, মেমোরি কার্ড ও হার্ডডিস্ক (কলম উৎস নয়)!" },
  { label: "🛒 ডিজিটাল সেবা", detail: "ইন্টারনেট, ফেসবুক-এক্স-ইমো, অনলাইন পড়াশোনা, ব্যাংকিং ও কেনাবেচা।" },
  { label: "🔐 নিরাপদ ইন্টারনেট", detail: "অপরিচিত কেউ বাসার ঠিকানা চাইলে সাথে সাথে অভিভাবককে জানানো, তথ্য যাচাই করা ও বেশি গেমস না খেলা।" },
];

export default function Class4Science2026VisualStage({
  deckId,
  slideId,
  deck,
  playChime,
  handleSpeak,
  isFullTheater = false,
}: DomainVisualStageProps) {
  const defaultTab: ScienceStageTab =
    slideId === 2 ? "vocab" : slideId === 4 ? "dialogue" : "lab";

  const [tabOverride, setTabOverride] = useState<{ ctx: string; tab: ScienceStageTab } | null>(null);
  const currentCtx = `${deckId}:${slideId}`;
  const activeTab: ScienceStageTab =
    tabOverride && tabOverride.ctx === currentCtx ? tabOverride.tab : defaultTab;

  const [selIdx, setSelIdx] = useState(0);
  const [toggleMode, setToggleMode] = useState(false);
  const [spriteStep, setSpriteStep] = useState(0);
  const [vocabIdx, setVocabIdx] = useState(0);

  const vocabList = useMemo(() => deck.slides[1]?.content?.vocabulary || [], [deck.slides]);
  const dialogueList = useMemo(() => deck.slides[3]?.content?.dialogue || [], [deck.slides]);
  const activeWord = vocabList[vocabIdx % Math.max(1, vocabList.length)];

  const selectTab = (tab: ScienceStageTab) => {
    setTabOverride({ ctx: currentCtx, tab });
    playChime("click");
  };

  const renderChapterLab = () => {
    // অধ্যায় ১: ফুলের ৪ অংশ ও জীবনচক্র
    if (deckId.startsWith("c4-science-ch1-")) {
      const part = CH1_FLOWER_PARTS[selIdx % CH1_FLOWER_PARTS.length];
      return (
        <div className="flex-1 flex flex-col justify-between gap-2.5">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
            {CH1_FLOWER_PARTS.map((p, idx) => (
              <button
                key={p.name}
                type="button"
                onClick={() => {
                  setSelIdx(idx);
                  playChime("click");
                  handleSpeak(`${p.name}। ${p.role}`);
                }}
                className={`p-2 rounded-xl border text-left cursor-pointer truncate ${
                  idx === selIdx % CH1_FLOWER_PARTS.length
                    ? "bg-emerald-500/25 border-emerald-400 text-slate-900"
                    : "bg-white shadow-2xs border-slate-200 text-slate-700"
                }`}
              >
                <span className="text-sm mr-1">{p.emoji}</span>
                <span className="text-[11px] font-bold">{p.name}</span>
              </button>
            ))}
          </div>
          <div className="p-3.5 rounded-2xl bg-white/95 shadow-2xs border border-emerald-500/30 space-y-2">
            <div className="flex items-center justify-between gap-2">
              <h5 className="text-sm sm:text-base font-extrabold text-[#006A4E]">{part.emoji} {part.name}</h5>
              <button type="button" onClick={() => handleSpeak(`${part.name}। ${part.role}`)} className="p-1.5 rounded-lg bg-emerald-600 text-white cursor-pointer" title="শুনুন">
                <Volume2 className="w-3.5 h-3.5" />
              </button>
            </div>
            <p className="text-xs sm:text-sm text-slate-800 leading-relaxed">{part.role}</p>
            <p className="text-[11px] text-amber-900 bg-white/95 shadow-2xs px-2.5 py-1.5 rounded-lg border border-slate-200">
              বীজের অঙ্কুরোদ্গমের শর্ত: তাপ, আলো, বাতাস ও পানি • উদ্ভিদ-প্রাণী জীবনচক্র: জন্ম → বৃদ্ধি → প্রজনন → মৃত্যু।
            </p>
          </div>
        </div>
      );
    }

    // অধ্যায় ২: রোগ ও বিস্তার
    if (deckId.startsWith("c4-science-ch2-")) {
      const d = CH2_DISEASES[selIdx % CH2_DISEASES.length];
      return (
        <div className="flex-1 flex flex-col justify-between gap-2.5">
          <div className="grid grid-cols-2 xs:grid-cols-3 sm:grid-cols-5 gap-1.5">
            {CH2_DISEASES.map((item, idx) => (
              <button
                key={item.name}
                type="button"
                onClick={() => {
                  setSelIdx(idx);
                  playChime("click");
                  handleSpeak(`${item.name}। কারণ ${item.cause}। ${item.symptom}`);
                }}
                className={`p-1.5 rounded-xl border text-[11px] font-bold cursor-pointer truncate ${
                  idx === selIdx % CH2_DISEASES.length ? "bg-rose-600 border-rose-300 text-slate-900" : "bg-white shadow-2xs border-slate-200 text-slate-700"
                }`}
              >
                {item.name}
              </button>
            ))}
          </div>
          <div className="p-3.5 rounded-2xl bg-white/95 shadow-2xs border border-rose-500/30 space-y-1.5">
            <div className="flex items-center justify-between">
              <span className="text-sm font-extrabold text-slate-900">🩺 {d.name}</span>
              <span className="text-[10px] px-2 py-0.5 rounded-full bg-rose-500/25 border border-rose-400/30 text-rose-900 font-bold">{d.type}</span>
            </div>
            <p className="text-xs text-amber-800 font-bold">কারণ: {d.cause}</p>
            <p className="text-xs text-slate-800 leading-relaxed">লক্ষণ ও করণীয়: {d.symptom}</p>
          </div>
        </div>
      );
    }

    // অধ্যায় ৩: দুর্ঘটনা ও প্রাথমিক চিকিৎসা
    if (deckId.startsWith("c4-science-ch3-")) {
      const f = CH3_FIRST_AID[selIdx % CH3_FIRST_AID.length];
      return (
        <div className="flex-1 flex flex-col justify-between gap-2.5">
          <div className="grid grid-cols-2 gap-1.5">
            {CH3_FIRST_AID.map((item, idx) => (
              <button
                key={item.title}
                type="button"
                onClick={() => {
                  setSelIdx(idx);
                  playChime("click");
                  handleSpeak(`${item.title}। ${item.step}`);
                }}
                className={`p-2 rounded-xl border text-left text-[11px] font-bold cursor-pointer truncate ${
                  idx === selIdx % CH3_FIRST_AID.length ? "bg-amber-600 border-amber-300 text-slate-900" : "bg-white shadow-2xs border-slate-200 text-slate-700"
                }`}
              >
                {item.icon} {item.title}
              </button>
            ))}
          </div>
          <div className="p-3.5 rounded-2xl bg-white/95 shadow-2xs border border-amber-500/30 space-y-2">
            <div className="flex items-center justify-between">
              <h5 className="text-sm font-extrabold text-amber-800">{f.icon} {f.title}</h5>
              <button type="button" onClick={() => handleSpeak(`${f.title}। ${f.step}`)} className="p-1.5 rounded-lg bg-amber-600 text-white cursor-pointer">
                <Volume2 className="w-3.5 h-3.5" />
              </button>
            </div>
            <p className="text-xs text-slate-800 leading-relaxed">{f.step}</p>
          </div>
        </div>
      );
    }

    // অধ্যায় ৪: পদার্থের ৩ অবস্থা
    if (deckId.startsWith("c4-science-ch4-")) {
      const m = CH4_MATTER_STATES[selIdx % CH4_MATTER_STATES.length];
      return (
        <div className="flex-1 flex flex-col justify-between gap-2.5">
          <div className="grid grid-cols-3 gap-1.5">
            {CH4_MATTER_STATES.map((st, idx) => (
              <button
                key={st.key}
                type="button"
                onClick={() => {
                  setSelIdx(idx);
                  playChime("click");
                  handleSpeak(`${st.title}। ${st.shape}। ${st.detail}`);
                }}
                className={`p-2 rounded-xl border text-[11px] font-bold cursor-pointer truncate ${
                  idx === selIdx % CH4_MATTER_STATES.length ? "bg-sky-600 border-sky-300 text-slate-900" : "bg-white shadow-2xs border-slate-200 text-slate-700"
                }`}
              >
                {st.title}
              </button>
            ))}
          </div>
          <div className="p-3 rounded-2xl bg-white/95 shadow-2xs border border-sky-500/30 flex items-center gap-3">
            <svg viewBox="0 0 110 86" className="w-24 h-20 shrink-0 rounded-xl bg-[#F8FAFC] border border-slate-200" role="img" aria-label={m.title}>
              {Array.from({ length: 12 }).map((_, i) => {
                const col = i % 4;
                const row = Math.floor(i / 4);
                const offset = m.gap === 15 ? (i % 2 === 0 ? 5 : -4) : 0;
                const cx = 18 + col * (15 + m.gap * 0.45) + offset;
                const cy = 18 + row * (16 + m.gap * 0.4) - offset * 0.5;
                return <circle key={i} cx={cx} cy={cy} r={6} fill={m.key === "solid" ? "#38bdf8" : m.key === "liquid" ? "#34d399" : "#fbbf24"} />;
              })}
            </svg>
            <div className="min-w-0 space-y-1">
              <h5 className="text-sm font-extrabold text-sky-800">{m.title}</h5>
              <p className="text-xs font-bold text-slate-900">{m.shape}</p>
              <p className="text-[11px] text-slate-800 leading-relaxed">{m.detail}</p>
            </div>
          </div>
        </div>
      );
    }

    // অধ্যায় ৫: শক্তি
    if (deckId.startsWith("c4-science-ch5-")) {
      const e = CH5_ENERGY_FORMS[selIdx % CH5_ENERGY_FORMS.length];
      return (
        <div className="flex-1 flex flex-col justify-between gap-2.5">
          <div className="grid grid-cols-2 gap-1.5">
            {CH5_ENERGY_FORMS.map((item, idx) => (
              <button
                key={item.name}
                type="button"
                onClick={() => {
                  setSelIdx(idx);
                  playChime("click");
                  handleSpeak(`${item.name}। ${item.detail}`);
                }}
                className={`p-2 rounded-xl border text-left text-[11px] font-bold cursor-pointer truncate ${
                  idx === selIdx % CH5_ENERGY_FORMS.length ? "bg-amber-600 border-amber-300 text-slate-900" : "bg-white shadow-2xs border-slate-200 text-slate-700"
                }`}
              >
                {item.icon} {item.name}
              </button>
            ))}
          </div>
          <div className="p-3.5 rounded-2xl bg-white/95 shadow-2xs border border-amber-500/30 space-y-1.5">
            <h5 className="text-sm font-extrabold text-amber-800">{e.icon} {e.name}</h5>
            <p className="text-xs sm:text-sm text-slate-800 leading-relaxed">{e.detail}</p>
          </div>
        </div>
      );
    }

    // অধ্যায় ৬: গতি ও বল
    if (deckId.startsWith("c4-science-ch6-")) {
      const f = CH6_FORCES[selIdx % CH6_FORCES.length];
      return (
        <div className="flex-1 flex flex-col justify-between gap-2.5">
          <div className="flex flex-wrap gap-1.5">
            {CH6_FORCES.map((item, idx) => (
              <button
                key={item.label}
                type="button"
                onClick={() => {
                  setSelIdx(idx);
                  playChime("click");
                  handleSpeak(`${item.label}। ${item.effect}`);
                }}
                className={`px-2.5 py-1.5 rounded-xl border text-[11px] font-bold cursor-pointer ${
                  idx === selIdx % CH6_FORCES.length ? "bg-indigo-600 border-indigo-300 text-slate-900" : "bg-white shadow-2xs border-slate-200 text-slate-700"
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
          <div className="p-3.5 rounded-2xl bg-white/95 shadow-2xs border border-indigo-500/30 space-y-1.5">
            <h5 className="text-sm font-extrabold text-indigo-700">{f.label}</h5>
            <p className="text-xs sm:text-sm text-slate-900">{f.effect}</p>
            <p className="text-[11px] text-[#006A4E]">গতি = সময়ের সাথে অবস্থান পরিবর্তন • বল = ধাক্কা, টান বা চাপ (কারণ)।</p>
          </div>
        </div>
      );
    }

    // অধ্যায় ৭: প্রাকৃতিক সম্পদ
    if (deckId.startsWith("c4-science-ch7-")) {
      const r = CH7_RESOURCES[selIdx % CH7_RESOURCES.length];
      return (
        <div className="flex-1 flex flex-col justify-between gap-2.5">
          <div className="grid grid-cols-2 gap-1.5">
            {CH7_RESOURCES.map((item, idx) => (
              <button
                key={item.title}
                type="button"
                onClick={() => {
                  setSelIdx(idx);
                  playChime("click");
                  handleSpeak(`${item.title}। ${item.detail}`);
                }}
                className={`p-2 rounded-xl border text-left text-[11px] font-bold cursor-pointer truncate ${
                  idx === selIdx % CH7_RESOURCES.length ? "bg-emerald-600 border-emerald-300 text-slate-900" : "bg-white shadow-2xs border-slate-200 text-slate-700"
                }`}
              >
                {item.title}
              </button>
            ))}
          </div>
          <div className="p-3.5 rounded-2xl bg-white/95 shadow-2xs border border-emerald-500/30 space-y-1.5">
            <h5 className="text-sm font-extrabold text-[#006A4E]">{r.title}</h5>
            <p className="text-xs sm:text-sm text-slate-800 leading-relaxed">{r.detail}</p>
          </div>
        </div>
      );
    }

    // অধ্যায় ৮: মহাবিশ্ব (৮ গ্রহ + অমাবস্যা/পূর্ণিমা)
    if (deckId.startsWith("c4-science-ch8-")) {
      const p = CH8_PLANETS[selIdx % CH8_PLANETS.length];
      return (
        <div className="flex-1 flex flex-col justify-between gap-2.5">
          <div className="flex items-center justify-between gap-2 flex-wrap">
            <div className="grid grid-cols-4 gap-1 flex-1">
              {CH8_PLANETS.map((item, idx) => (
                <button
                  key={item.name}
                  type="button"
                  onClick={() => {
                    setSelIdx(idx);
                    playChime("click");
                    handleSpeak(`${item.name}। ${item.desc}`);
                  }}
                  className={`p-1.5 rounded-xl border text-[10px] sm:text-[11px] font-bold cursor-pointer truncate ${
                    idx === selIdx % CH8_PLANETS.length ? "bg-indigo-600 border-indigo-300 text-slate-900" : "bg-white shadow-2xs border-slate-200 text-slate-700"
                  }`}
                >
                  {item.icon} {item.name.split(" ")[0]}
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={() => {
                setToggleMode((prev) => !prev);
                playChime("click");
              }}
              className="px-2.5 py-1.5 rounded-xl bg-amber-500/20 border border-amber-400/50 text-amber-900 text-[11px] font-bold cursor-pointer shrink-0"
            >
              {toggleMode ? "🌑 অমাবস্যা" : "🌕 পূর্ণিমা"}
            </button>
          </div>
          <div className="p-3 rounded-2xl bg-white/95 shadow-2xs border border-indigo-500/30 space-y-1.5">
            <p className="text-xs font-extrabold text-amber-800">
              {toggleMode
                ? "🌑 অমাবস্যা: চাঁদ থাকে সূর্য ও পৃথিবীর মাঝখানে → পৃথিবী থেকে চাঁদ দেখা যায় না।"
                : "🌕 পূর্ণিমা: পৃথিবী থাকে সূর্য ও চাঁদের মাঝখানে → পুরো গোলাকার আলোকিত চাঁদ দেখা যায়!"}
            </p>
            <h5 className="text-xs sm:text-sm font-bold text-sky-800">{p.icon} {p.name}</h5>
            <p className="text-xs text-slate-800">{p.desc}</p>
          </div>
        </div>
      );
    }

    // অধ্যায় ৯: আবহাওয়া
    if (deckId.startsWith("c4-science-ch9-")) {
      const w = CH9_WEATHER[selIdx % CH9_WEATHER.length];
      return (
        <div className="flex-1 flex flex-col justify-between gap-2.5">
          <div className="grid grid-cols-2 gap-1.5">
            {CH9_WEATHER.map((item, idx) => (
              <button
                key={item.title}
                type="button"
                onClick={() => {
                  setSelIdx(idx);
                  playChime("click");
                  handleSpeak(`${item.title}। ${item.desc}`);
                }}
                className={`p-2 rounded-xl border text-left text-[11px] font-bold cursor-pointer truncate ${
                  idx === selIdx % CH9_WEATHER.length ? "bg-cyan-600 border-cyan-300 text-slate-900" : "bg-white shadow-2xs border-slate-200 text-slate-700"
                }`}
              >
                {item.icon} {item.title}
              </button>
            ))}
          </div>
          <div className="p-3.5 rounded-2xl bg-white/95 shadow-2xs border border-cyan-500/30 space-y-1.5">
            <h5 className="text-sm font-extrabold text-cyan-800">{w.icon} {w.title}</h5>
            <p className="text-xs sm:text-sm text-slate-800 leading-relaxed">{w.desc}</p>
            <p className="text-[11px] text-amber-900">আবহাওয়ার ৫ উপাদান: আকাশের অবস্থা, তাপমাত্রা, আর্দ্রতা, বৃষ্টিপাত ও বায়ুপ্রবাহ।</p>
          </div>
        </div>
      );
    }

    // অধ্যায় ১০: তথ্য ও প্রযুক্তি
    if (deckId.startsWith("c4-science-ch10-")) {
      const t = CH10_ICT[selIdx % CH10_ICT.length];
      return (
        <div className="flex-1 flex flex-col justify-between gap-2.5">
          <div className="grid grid-cols-2 gap-1.5">
            {CH10_ICT.map((item, idx) => (
              <button
                key={item.label}
                type="button"
                onClick={() => {
                  setSelIdx(idx);
                  playChime("click");
                  handleSpeak(`${item.label}। ${item.detail}`);
                }}
                className={`p-2 rounded-xl border text-left text-[11px] font-bold cursor-pointer truncate ${
                  idx === selIdx % CH10_ICT.length ? "bg-violet-600 border-violet-300 text-slate-900" : "bg-white shadow-2xs border-slate-200 text-slate-700"
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
          <div className="p-3.5 rounded-2xl bg-white/95 shadow-2xs border border-violet-500/30 space-y-1.5">
            <h5 className="text-sm font-extrabold text-violet-700">{t.label}</h5>
            <p className="text-xs sm:text-sm text-slate-800 leading-relaxed">{t.detail}</p>
          </div>
        </div>
      );
    }

    // অধ্যায় ১১: মিনি স্ক্র্যাচ (Scratch) ব্লক-কোড ও স্প্রাইট সিমুলেটর!
    return (
      <div className="flex-1 flex flex-col justify-between gap-2">
        <div className="grid grid-cols-3 gap-1.5 text-[10px]">
          <div className="p-2 rounded-xl bg-white shadow-2xs border border-slate-200 space-y-1">
            <span className="font-bold text-amber-800 block">১. কোড এলাকা (বামে)</span>
            <span className="block px-1.5 py-0.5 rounded bg-amber-100 text-amber-900 border border-amber-300">⚑ সবুজ পতাকায় ক্লিক</span>
            <span className="block px-1.5 py-0.5 rounded bg-sky-100 text-sky-900 border border-sky-300">গতি: ২০ ধাপ চলো</span>
          </div>
          <div className="p-2 rounded-xl bg-white shadow-2xs border border-slate-200 space-y-1">
            <span className="font-bold text-[#006A4E] block">২. স্ক্রিপ্ট (মাঝে)</span>
            <div className="p-1.5 rounded bg-white shadow-2xs border border-emerald-500/40 text-slate-800 space-y-0.5">
              <div>যখন ⚑ ক্লিক হবে</div>
              <div className="text-sky-800">↳ ২০ ধাপ এগিয়ে যাও</div>
            </div>
          </div>
          <div className="p-2 rounded-xl bg-white shadow-2xs border border-slate-200 flex flex-col justify-between">
            <span className="font-bold text-sky-800 block">৩. স্টেজ / মঞ্চ (ডানে)</span>
            <div className="relative h-9 bg-[#F8FAFC] rounded-lg border border-slate-200 flex items-center px-1.5 overflow-hidden">
              <span
                className="text-lg transition-transform duration-300"
                style={{ transform: `translateX(${Math.min(54, spriteStep * 18)}px)` }}
              >
                🐱
              </span>
            </div>
          </div>
        </div>
        <div className="flex items-center justify-between gap-2 p-2.5 rounded-xl bg-white/95 shadow-2xs border border-emerald-500/30">
          <span className="text-xs text-slate-800">
            স্প্রাইট অবস্থান: <strong className="text-[#006A4E]">{toBnDigits(spriteStep * 20)} ধাপ</strong>
          </span>
          <div className="flex gap-1.5">
            <button
              type="button"
              onClick={() => {
                setSpriteStep((prev) => (prev >= 3 ? 3 : prev + 1));
                playChime("correct");
                handleSpeak(`সবুজ পতাকায় ক্লিক! স্প্রাইট ${(spriteStep + 1) * 20} ধাপ এগিয়ে গেছে।`);
              }}
              className="px-2.5 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-[11px] font-bold cursor-pointer"
            >
              🚩 সবুজ পতাকায় ক্লিক করো
            </button>
            <button
              type="button"
              onClick={() => {
                setSpriteStep(0);
                playChime("click");
              }}
              className="p-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-900 cursor-pointer"
              title="রিসেট"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div
      className={`w-full h-full rounded-3xl vs-storybook-canvas border p-4 sm:p-5 flex flex-col justify-between text-slate-900 shadow-md select-none ${
        isFullTheater ? "min-h-[470px]" : "min-h-[380px]"
      }`}
    >
      {/* Top Banner */}
      <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-[var(--vs-border)]">
        <div className="flex items-center gap-2.5 min-w-0">
          <span className="w-10 h-10 rounded-2xl bg-sky-500/20 border border-sky-400/40 flex items-center justify-center text-lg shrink-0">
            {deck.thumbnailEmoji?.split(" ")[0] || "🔬"}
          </span>
          <div className="min-w-0">
            <span className="text-[11px] font-bold text-sky-800 block truncate">
              ৪র্থ শ্রেণি • প্রাথমিক বিজ্ঞান ল্যাব • NCTB ২০২৬
            </span>
            <h4 className="text-xs sm:text-sm font-bold text-slate-900 truncate">{deck.lesson}</h4>
          </div>
        </div>
        <span className="px-2.5 py-1 rounded-full bg-sky-600 text-white text-[11px] font-bold shrink-0">
          স্লাইড {toBnDigits(slideId)}/{toBnDigits(deck.slides.length)}
        </span>
      </div>

      {/* Mode Tabs */}
      <div className="grid grid-cols-3 gap-1.5 my-2.5">
        <button
          type="button"
          onClick={() => selectTab("lab")}
          className={`px-2 py-1.5 rounded-xl text-[11px] font-bold border inline-flex items-center justify-center gap-1 cursor-pointer truncate ${
            activeTab === "lab" ? "bg-sky-600 border-sky-400 text-slate-900" : "bg-white shadow-2xs border-slate-200 text-slate-700"
          }`}
        >
          <FlaskConical className="w-3.5 h-3.5 shrink-0" />
          <span className="truncate">ভার্চুয়াল ল্যাব</span>
        </button>

        <button
          type="button"
          onClick={() => selectTab("vocab")}
          className={`px-2 py-1.5 rounded-xl text-[11px] font-bold border inline-flex items-center justify-center gap-1 cursor-pointer truncate ${
            activeTab === "vocab" ? "bg-emerald-600 border-emerald-400 text-slate-900" : "bg-white shadow-2xs border-slate-200 text-slate-700"
          }`}
        >
          <BookOpen className="w-3.5 h-3.5 shrink-0" />
          <span className="truncate">মূল বিজ্ঞান শব্দ</span>
        </button>

        <button
          type="button"
          onClick={() => selectTab("dialogue")}
          className={`px-2 py-1.5 rounded-xl text-[11px] font-bold border inline-flex items-center justify-center gap-1 cursor-pointer truncate ${
            activeTab === "dialogue" ? "bg-violet-600 border-violet-400 text-slate-900" : "bg-white shadow-2xs border-slate-200 text-slate-700"
          }`}
        >
          <MessageSquare className="w-3.5 h-3.5 shrink-0" />
          <span className="truncate">অনুসন্ধান ও সংলাপ</span>
        </button>
      </div>

      {/* Main Content Area */}
      {activeTab === "lab" && renderChapterLab()}

      {activeTab === "vocab" && (
        <div className="flex-1 flex flex-col justify-between gap-2.5">
          {vocabList.length > 0 && (
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
              {vocabList.map((word, idx) => (
                <button
                  key={word.word}
                  type="button"
                  onClick={() => {
                    setVocabIdx(idx);
                    playChime("click");
                    handleSpeak(`${word.word}। ${word.meaning}`);
                  }}
                  className={`p-2 rounded-xl border text-left cursor-pointer ${
                    idx === vocabIdx % vocabList.length
                      ? "bg-emerald-500/25 border-emerald-400 text-slate-900"
                      : "bg-white shadow-2xs border-slate-200 text-slate-700"
                  }`}
                >
                  <span className="text-sm mr-1">{word.icon || "🔬"}</span>
                  <span className="text-xs font-bold block truncate">{word.word}</span>
                </button>
              ))}
            </div>
          )}
          {activeWord && (
            <div className="p-3.5 rounded-2xl bg-white/95 shadow-2xs border border-emerald-500/30 space-y-1.5">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <span className="text-base font-extrabold text-slate-900">
                    {activeWord.icon} {activeWord.word}
                  </span>
                  <p className="text-[11px] text-[#006A4E]">
                    শব্দাংশ: {activeWord.syllables.join(" + ")} • {activeWord.partOfSpeech}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => handleSpeak(`${activeWord.word}। ${activeWord.meaning}। ${activeWord.example}`)}
                  className="p-2 rounded-xl bg-emerald-600 text-white shrink-0 cursor-pointer"
                >
                  <Volume2 className="w-4 h-4" />
                </button>
              </div>
              <p className="text-xs font-semibold text-slate-900">সংজ্ঞা: {activeWord.meaning}</p>
              <p className="text-xs text-slate-700 bg-white shadow-2xs px-2.5 py-1.5 rounded-lg border border-slate-200">
                উদাহরণ: {activeWord.example}
              </p>
            </div>
          )}
        </div>
      )}

      {activeTab === "dialogue" && (
        <div className="flex-1 flex flex-col justify-between gap-2">
          <div className="space-y-1.5 max-h-[195px] overflow-y-auto pr-1">
            {dialogueList.map((line, idx) => (
              <div
                key={`${line.speaker}-${idx}`}
                className="p-2.5 rounded-xl bg-white/95 shadow-2xs border border-violet-500/25 flex items-start justify-between gap-2"
              >
                <div className="flex items-start gap-2 min-w-0">
                  <span className="text-lg shrink-0">{line.avatar || "💬"}</span>
                  <div className="min-w-0">
                    <span className="text-[11px] font-bold text-violet-700 block">{line.speaker}</span>
                    <p className="text-xs text-slate-800 leading-relaxed">{line.text}</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => handleSpeak(`${line.speaker}: ${line.text}`)}
                  className="p-1.5 rounded-lg bg-violet-600 text-white shrink-0 cursor-pointer"
                >
                  <Volume2 className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>
          <div className="p-2.5 rounded-xl bg-white/95 shadow-2xs border border-slate-200 text-[11px] text-sky-900">
            <strong>মূল পাঠনির্দেশ:</strong> {deck.slides[0]?.teacherNotes || deck.topic}
          </div>
        </div>
      )}

      {/* Footer */}
      <div className="pt-2 mt-2 border-t border-[var(--vs-border)] flex items-center justify-between text-[11px] text-slate-600">
        <span className="truncate">{deck.unit}</span>
        <span className="text-sky-400 font-bold shrink-0">২০ নম্বরের ওয়ার্কশিট যুক্ত</span>
      </div>
    </div>
  );
}
