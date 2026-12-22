"use client";

import { useMemo, useState } from "react";
import { BookOpen, FlaskConical, MessageSquare, Volume2 } from "lucide-react";
import { toBnDigits } from "@/utils/bnDigits";
import type { DomainVisualStageProps } from "./BanglaSahityaVisualStage";

type ScienceStageTab = "lab" | "vocab" | "dialogue";

const CH1_HABITATS = [
  { name: "জলজ (শাপলা)", emoji: "🪷", adapt: "কাণ্ডে বায়ুকুঠুরি ও মোম জাতীয় আবরণ থাকে।", role: "বায়ুকুঠুরি থাকায় শাপলা ও কচুরিপানা পানিতে ভেসে থাকে এবং পচে না।" },
  { name: "সুন্দরবন (সুন্দরী)", emoji: "🌳", adapt: "কাদামাটির ওপরে উঠে আসা 'শ্বাসমূল'।", role: "লবণাক্ত কাদামাটিতে অক্সিজেন গ্রহণের জন্য সুন্দরী ও গরান গাছে শ্বাসমূল থাকে।" },
  { name: "মরুভূমি (ক্যাকটাস)", emoji: "🌵", adapt: "পাতা কাঁটায় পরিণত ও কাণ্ড রসালো পুরু।", role: "পানির অপচয় ঠেকাতে পাতা কাঁটায় রূপ নেয় ও পুরু কাণ্ডে পানি জমিয়ে রাখে।" },
  { name: "মেরু (ভালুক)", emoji: "🐻‍❄️", adapt: "ত্বকের নিচে পুরু চর্বিস্তর ও পশম।", role: "চর্বিস্তর ও ঘন লোম প্রচণ্ড শীত ও বরফের পরিবেশে শরীর গরম রাখে।" },
  { name: "ছায়াময় স্থান (ফার্ন)", emoji: "🌿", adapt: "স্যাঁতসেঁতে ও কম আলোতে জন্মানোর ক্ষমতা।", role: "বড়ো গাছের ছায়ায় স্যাঁতসেঁতে মাটিতে ফার্ন ও মস সহজে জন্মায়।" },
];

const CH2_FOOD_CHAIN = [
  { name: "সূর্য", emoji: "☀️", role: "জীবজগতের সকল শক্তির মূল উৎস।" },
  { name: "সবুজ ঘাস", emoji: "🌱", role: "উৎপাদক: সূর্যালোক ও প্রাণীর ছাড়া CO₂ দিয়ে খাদ্য বানায় ও অক্সিজেন ছাড়ে।" },
  { name: "ঘাসফড়িং", emoji: "🦗", role: "প্রথম শ্রেণির খাদক (তৃণভোজী): সরাসরি সবুজ উদ্ভিদ খায়।" },
  { name: "ব্যাঙ", emoji: "🐸", role: "ঘাসফড়িং খেয়ে ফসল ও পরিবেশের ভারসাম্য রক্ষা করে।" },
  { name: "সাপ", emoji: "🐍", role: "ব্যাঙ ও ইঁদুর খেয়ে খাদ্যশৃঙ্খল সচল রাখে।" },
  { name: "ঈগল", emoji: "🦅", role: "উচ্চস্তরের খাদক; আর পাখি ফল খেয়ে বীজের বিস্তরণ ঘটায়!" },
];

const CH3_NUTRITION_CARDS = [
  { title: "শর্করা (আলু-ভাত)", emoji: "🍚", detail: "কাজ করার মূল শক্তি জোগায়। আলু, ভাত ও রুটি শর্করা জাতীয় খাদ্য।" },
  { title: "আমিষ (মাছ-ডাল)", emoji: "🐟", detail: "দেহের বৃদ্ধি ও ক্ষয়পূরণে সহায়তাকারী পুষ্টি উপাদান হলো আমিষ।" },
  { title: "ভিটামিন-সি (লেবু)", emoji: "🍋", detail: "লেবু ও আমলকীর মতো টক ফলে প্রচুর ভিটামিন-সি থাকে যা রোগ প্রতিরোধ করে।" },
  { title: "কিউরিং (লবণ)", emoji: "🧂", detail: "মাছ-মাংসে লবণ মিশিয়ে জীবাণুর বংশবিস্তার রোধ করে সংরক্ষণের পদ্ধতি!" },
];

const CH4_PUBERTY_CARDS = [
  { title: "মেয়েদের বয়ঃসন্ধিকাল", range: "৮ – ১৩ বছর", detail: "দ্রুত উচ্চতা ও ওজন বৃদ্ধি ও শরীর কিছুটা ভারী হওয়া সম্পূর্ণ স্বাভাবিক।" },
  { title: "ছেলেদের বয়ঃসন্ধিকাল", range: "৯ – ১৬ বছর", detail: "গলার স্বরের পরিবর্তন ও শারীরিক গঠন সুদৃঢ় হওয়া স্বাভাবিক ধাপ।" },
  { title: "ব্যক্তিগত পরিচ্ছন্নতা", range: "প্রতিদিন", detail: "রোগমুক্ত ও সুস্থ থাকতে প্রতিদিন গোসল ও পরিষ্কার পোশাক জরুরি।" },
  { title: "অভিভাবকের পরামর্শ", range: "নিরাপদ সহায়তা", detail: "কোনো পরিবর্তন নিয়ে দুশ্চিন্তা হলে বাবা-মা বা বাসার বড়োদের সাথে কথা বলবে।" },
];

const CH5_MATTER_MODES = [
  { key: "solid", title: "🧊 কঠিন (বরফ)", gap: 2, desc: "অণুগুলোর পারস্পরিক আকর্ষণ সবচেয়ে বেশি ও খুব কাছাকাছি সাজানো থাকে।" },
  { key: "liquid", title: "💧 তরল (পানি)", gap: 7, desc: "অণুগুলোর আকর্ষণ তুলনামূলক কম; একটু ফাঁকা থাকে ও পাত্রের আকার নেয়।" },
  { key: "gas", title: "☁️ বায়বীয় (জলীয়বাষ্প)", gap: 15, desc: "অণুগুলো সবচেয়ে দূরে দূরে অবস্থান করে এবং চারদিকে ছড়িয়ে পড়ে।" },
];

const CH6_HEAT_MODES = [
  { name: "পরিবহণ (Conduction)", emoji: "🥄", medium: "কঠিন পদার্থ", detail: "কঠিন ধাতব পদার্থের (যেমন চামচ বা পাত্র) এক প্রান্ত থেকে অন্য প্রান্তে তাপ সঞ্চালিত হয়।" },
  { name: "পরিচলন (Convection)", emoji: "🫕", medium: "তরল ও বায়বীয়", detail: "পানি বা বাতাস গরম হয়ে উপরে ওঠে ও ঠান্ডা অংশ নিচে নেমে তাপ ছড়ায়।" },
  { name: "বিকিরণ (Radiation)", emoji: "☀️", medium: "মাধ্যম ছাড়াই!", detail: "শূন্য মহাকাশ পেরিয়ে কোনো জড় মাধ্যম ছাড়াই সূর্য থেকে পৃথিবীতে আলো ও তাপ আসে।" },
];

const CH7_FRICTION_SURFACES = [
  { name: "মসৃণ মেঝে (টাইলস)", pct: 88, friction: "কম ঘর্ষণ বল", detail: "মসৃণ পৃষ্ঠে ঘর্ষণ কম থাকায় মার্বেল অনেক দূর সহজে গড়িয়ে যায়!" },
  { name: "অমসৃণ ঘাস বা বালু", pct: 32, friction: "বেশি ঘর্ষণ বল", detail: "ঘাসে ঘর্ষণ বল গতির বিপরীত দিকে বেশি বাধা দেয় বলে বল দ্রুত থেমে যায়!" },
];

const CH8_LANDFORMS = [
  { name: "সমভূমি", badge: "চাষাবাদের সেরা", detail: "সমুদ্রপৃষ্ঠ থেকে সামান্য উঁচু বিস্তীর্ণ সমতল ভূমি যা ফসল চাষাবাদের জন্য সবচেয়ে উপযোগী।" },
  { name: "মালভূমি", badge: "উঁচু সমতল", detail: "সমুদ্রপৃষ্ঠ হতে কিছুটা উপরে অবস্থিত, উপরিভাগ সমতল ও সামান্য ঢেউ খেলানো ভূমি।" },
  { name: "ভূমিরূপ পরিবর্তন", badge: "প্রাকৃতিক vs মানবসৃষ্ট", detail: "প্রাকৃতিক: ভূমিকম্প ও আগ্নেয়গিরির অগ্ন্যুৎপাত। মানবসৃষ্ট: পাহাড় কাটা (পাহাড় ধ্বস) ও অনিয়ন্ত্রিত নদী খনন (নদীভাঙন)!" },
];

const CH9_3R_CARDS = [
  { code: "Reduce (কমানো)", icon: "🛍️", desc: "পলিথিন ও একবার ব্যবহার্য প্লাস্টিক কম ব্যবহার করে মাটি দূষণ ঠেকানো।" },
  { code: "Reuse (পুনর্ব্যবহার)", icon: "🔁", desc: "কোনো দ্রব্য ফেলে না দিয়ে (বোতল, ব্যাগ, জার) বারবার কাজে লাগানো।" },
  { code: "Recycle (পুনঃপ্রক্রিয়া)", icon: "♻️", desc: "পুরোনো কাগজ বা প্লাস্টিক কারখানায় প্রক্রিয়াজাত করে নতুন দ্রব্য তৈরি করা।" },
  { code: "বনায়ন ও বর্জ্য রোধ", icon: "🌳", desc: "কালো ধোঁয়া ও নদীর তরল শিল্পবর্জ্য রোধ করে বেশি বেশি গাছ লাগানো।" },
];

const CH10_MOTION_MODES = [
  { title: "আহ্নিক গতি (২৪ ঘণ্টা)", subtitle: "দিন ও রাত সংঘটন", detail: "পৃথিবী ২৪ ঘণ্টায় নিজ অক্ষে ঘোরে বলে বাংলাদেশে যখন মধ্যরাত, বিপরীত গোলার্ধের যুক্তরাষ্ট্রে তখন থাকে দিন!" },
  { title: "বার্ষিক গতি (৩৬৫ দিন ৬ ঘণ্টা)", subtitle: "ঋতু পরিবর্তন চক্র", detail: "সূর্যের চারদিকে একবার ঘুরতে লাগে ৩৬৫ দিন ৬ ঘণ্টা। এতে গ্রীষ্মের পর বর্ষা ও ছয় ঋতু আসে।" },
  { title: "জানুয়ারি ও অক্টোবর", subtitle: "উত্তর গোলার্ধের অবস্থান", detail: "জানুয়ারিতে উত্তর গোলার্ধ সূর্য থেকে দূরে থাকে বলে শীতকাল; আর অক্টোবরের শেষে বাংলাদেশে হেমন্তকাল!" },
];

const CH11_CLIMATE_ZONES = [
  { region: "উত্তরাঞ্চল (খরা ও তাপদাহ)", emoji: "🏜️", risk: "অনাবৃষ্টি ও তীব্র তাপদাহ", detail: "বাংলাদেশের উত্তরাঞ্চলে খরা বেশি দেখা দেয় ও তীব্র তাপদাহে ফসল উৎপাদন হ্রাস পায়।" },
  { region: "দক্ষিণাঞ্চল ও বঙ্গোপসাগর", emoji: "🌀", risk: "ঘূর্ণিঝড় ও লবণাক্ততা", detail: "দক্ষিণে বঙ্গোপসাগর থাকায় ঘূর্ণিঝড় ও জলোচ্ছ্বাস হয় (স্থলভাগে উঠে দুর্বল হয়) এবং উপকূলে মাটি-পানিতে লবণাক্ততা বাড়ছে।" },
  { region: "উচ্চতা ও বায়ু নিয়ম", emoji: "⛰️", risk: "উচ্চতা বাড়লে তাপমাত্রা কমে", detail: "ভূপৃষ্ঠ থেকে যত উঁচুতে ওঠা যায় তাপমাত্রা তত কমে। বায়ুর আর্দ্রতা জলবায়ুর উপাদান ও শীতকালে শুষ্ক মৌসুমি বায়ু বয়।" },
];

const CH12_TECH_CARDS = [
  { label: "কম্পিউটার ৪ ইউনিট", emoji: "💻", info: "ইনপুট ➔ প্রসেসিং ↔ মেমোরি (স্থায়ী/অস্থায়ী জমা) ➔ আউটপুট।" },
  { label: "ড্রোন (স্বাস্থ্যসেবা)", emoji: "🚁", info: "জরুরি প্রয়োজনে ইনজেকশন বা ভ্যাকসিন দ্রুত হাসপাতালে পৌঁছে দেয়।" },
  { label: "কৃষিতে AI ও রোবট", emoji: "🤖", info: "AI ফসলের রোগ ও সঠিক তথ্য দেয়; তবে রোবট পরিচালনায় উপযুক্ত প্রশিক্ষণ চাই!" },
  { label: "যোগাযোগ ও অ্যানিমেশন", emoji: "🎬", info: "অতীতে রেডিও, এখন হোয়াটসঅ্যাপে ছবি দেখে কথা এবং চরিত্র সৃষ্টিতে অ্যানিমেশন!" },
];

const CH13_HELPLINES = [
  { num: "৯৯৯", name: "জাতীয় জরুরি সেবা", desc: "পুলিশ, ফায়ার সার্ভিস ও জরুরি অ্যাম্বুলেন্স সহায়তার জাতীয় নম্বর ৯৯৯।" },
  { num: "১৬১৬৩", name: "জরুরি অ্যাম্বুলেন্স", desc: "দ্রুত জরুরি অ্যাম্বুলেন্স সেবা পেতে কল করতে হয় ১৬১৬৩ নম্বরে।" },
  { num: "১৬২৬৩", name: "স্বাস্থ্য বাতায়ন", desc: "সরকারি স্বাস্থ্য বিষয়ক পরামর্শ পেতে ১৬২৬৩ নম্বরে কল করতে হয়।" },
  { num: "১৬১২৩", name: "কৃষি কল সেন্টার", desc: "কৃষকদের ফসল, সার ও রোগবালাই পরামর্শের জন্য ১৬১২৩ নম্বর।" },
  { num: "৩৩৩", name: "সরকারি তথ্য ও সেবা", desc: "বিভিন্ন নাগরিক সেবা ও তথ্য জানতে ৩৩৩ হেল্পলাইন।" },
];

export default function Class5Science2026VisualStage({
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
  const [subToggle, setSubToggle] = useState(false);
  const [altitudeKm, setAltitudeKm] = useState(1);
  const [vocabIdx, setVocabIdx] = useState(0);

  const vocabList = useMemo(
    () => deck.slides[1]?.content?.vocabulary || [],
    [deck.slides]
  );

  const dialogueList = useMemo(
    () => deck.slides[3]?.content?.dialogue || [],
    [deck.slides]
  );

  const selectTab = (tab: ScienceStageTab) => {
    setTabOverride({ ctx: currentCtx, tab });
    playChime("click");
  };

  const renderChapterLab = () => {
    // অধ্যায় ১: জীবের আবাসস্থল
    if (deckId === "c5-science-ch1-jiber-abashsthol") {
      const active = CH1_HABITATS[selIdx % CH1_HABITATS.length];
      return (
        <div className="flex-1 flex flex-col justify-between gap-2.5">
          <div className="grid grid-cols-2 xs:grid-cols-3 sm:grid-cols-5 gap-1.5">
            {CH1_HABITATS.map((item, idx) => (
              <button
                key={item.name}
                type="button"
                onClick={() => {
                  setSelIdx(idx);
                  playChime("click");
                  handleSpeak(`${item.name}। ${item.role}`);
                }}
                className={`p-1.5 rounded-xl border text-center cursor-pointer transition-all ${
                  idx === selIdx % CH1_HABITATS.length
                    ? "bg-emerald-600 border-emerald-300 text-white"
                    : "bg-white shadow-2xs border-slate-200 text-slate-700"
                }`}
              >
                <span className="text-lg block">{item.emoji}</span>
                <span className="text-[10px] font-bold block truncate">{item.name.split(" ")[0]}</span>
              </button>
            ))}
          </div>
          <div className="p-3.5 rounded-2xl bg-white/95 shadow-2xs border border-emerald-500/30 space-y-2">
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="text-2xl">{active.emoji}</span>
                <div>
                  <h5 className="text-sm font-extrabold text-slate-900">{active.name}</h5>
                  <span className="text-[11px] font-bold text-[#006A4E]">{active.adapt}</span>
                </div>
              </div>
              <button
                type="button"
                onClick={() => handleSpeak(active.role)}
                className="p-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white shrink-0 cursor-pointer"
                title="শুনুন"
              >
                <Volume2 className="w-4 h-4" />
              </button>
            </div>
            <p className="text-xs text-slate-800 leading-relaxed">{active.role}</p>
          </div>
        </div>
      );
    }

    // অধ্যায় ২: খাদ্যশৃঙ্খল ও গ্যাস বিনিময়
    if (deckId === "c5-science-ch2-jib-o-poribesher-nirbhorshilota") {
      const active = CH2_FOOD_CHAIN[selIdx % CH2_FOOD_CHAIN.length];
      return (
        <div className="flex-1 flex flex-col justify-between gap-2.5">
          <div className="grid grid-cols-3 sm:grid-cols-6 gap-1">
            {CH2_FOOD_CHAIN.map((step, idx) => (
              <button
                key={step.name}
                type="button"
                onClick={() => {
                  setSelIdx(idx);
                  playChime("click");
                  handleSpeak(`${step.name}। ${step.role}`);
                }}
                className={`p-1.5 rounded-xl border text-center cursor-pointer transition-all ${
                  idx === selIdx % CH2_FOOD_CHAIN.length
                    ? "bg-emerald-600 border-emerald-300 text-white"
                    : "bg-white shadow-2xs border-slate-200 text-slate-700"
                }`}
              >
                <span className="text-lg block">{step.emoji}</span>
                <span className="text-[10px] font-bold block truncate">{step.name}</span>
              </button>
            ))}
          </div>
          <div className="p-3 rounded-2xl bg-white/95 shadow-2xs border border-emerald-500/30 space-y-2">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="text-2xl">{active.emoji}</span>
                <div>
                  <span className="text-[10px] font-bold text-amber-800 block">
                    ধাপ {toBnDigits((selIdx % CH2_FOOD_CHAIN.length) + 1)} / ৬
                  </span>
                  <h5 className="text-sm font-extrabold text-slate-900">{active.name}</h5>
                </div>
              </div>
              <button
                type="button"
                onClick={() => handleSpeak(active.role)}
                className="p-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white cursor-pointer"
              >
                <Volume2 className="w-4 h-4" />
              </button>
            </div>
            <p className="text-xs text-slate-800">{active.role}</p>
            <div className="px-2.5 py-1.5 rounded-lg bg-white shadow-2xs border border-slate-200 text-[11px] text-[#006A4E] text-center font-semibold">
              উদ্ভিদ CO₂ নেয় ও O₂ ছাড়ে ⇄ প্রাণী O₂ নেয় ও CO₂ ছাড়ে
            </div>
          </div>
        </div>
      );
    }

    // অধ্যায় ৩: খাদ্য ও কিউরিং
    if (deckId === "c5-science-ch3-khadya") {
      const active = CH3_NUTRITION_CARDS[selIdx % CH3_NUTRITION_CARDS.length];
      return (
        <div className="flex-1 flex flex-col justify-between gap-2.5">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
            {CH3_NUTRITION_CARDS.map((item, idx) => (
              <button
                key={item.title}
                type="button"
                onClick={() => {
                  setSelIdx(idx);
                  playChime("click");
                  handleSpeak(`${item.title}। ${item.detail}`);
                }}
                className={`p-2 rounded-xl border text-left cursor-pointer ${
                  idx === selIdx % CH3_NUTRITION_CARDS.length
                    ? "bg-lime-600/30 border-lime-400 text-slate-900"
                    : "bg-white shadow-2xs border-slate-200 text-slate-700"
                }`}
              >
                <span className="text-base mr-1">{item.emoji}</span>
                <span className="text-[11px] font-bold block truncate">{item.title}</span>
              </button>
            ))}
          </div>
          <div className="p-3.5 rounded-2xl bg-white/95 shadow-2xs border border-lime-500/30 space-y-2">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="text-2xl">{active.emoji}</span>
                <h5 className="text-sm font-extrabold text-lime-900">{active.title}</h5>
              </div>
              <button
                type="button"
                onClick={() => handleSpeak(active.detail)}
                className="p-2 rounded-xl bg-emerald-600 text-white cursor-pointer"
              >
                <Volume2 className="w-4 h-4" />
              </button>
            </div>
            <p className="text-xs text-slate-800 leading-relaxed">{active.detail}</p>
            <p className="text-[11px] px-2.5 py-1.5 rounded-lg bg-rose-50 border border-rose-500/30 text-rose-900">
              সতর্কতা: অনিয়মিত খাদ্যাভ্যাস ও ফাস্টফুডে স্থূলতা ও বিষণ্ণতা দেখা দিতে পারে।
            </p>
          </div>
        </div>
      );
    }

    // অধ্যায় ৪: বয়ঃসন্ধিকাল
    if (deckId === "c5-science-ch4-boyoshondhikal") {
      const active = CH4_PUBERTY_CARDS[selIdx % CH4_PUBERTY_CARDS.length];
      return (
        <div className="flex-1 flex flex-col justify-between gap-2.5">
          <div className="grid grid-cols-2 gap-1.5">
            {CH4_PUBERTY_CARDS.map((card, idx) => (
              <button
                key={card.title}
                type="button"
                onClick={() => {
                  setSelIdx(idx);
                  playChime("click");
                  handleSpeak(`${card.title}। ${card.detail}`);
                }}
                className={`p-2 rounded-xl border text-left cursor-pointer ${
                  idx === selIdx % CH4_PUBERTY_CARDS.length
                    ? "bg-violet-500/25 border-violet-400 text-slate-900"
                    : "bg-white shadow-2xs border-slate-200 text-slate-700"
                }`}
              >
                <span className="text-[11px] font-bold block truncate">{card.title}</span>
                <span className="text-[10px] text-amber-800 font-semibold">{card.range}</span>
              </button>
            ))}
          </div>
          <div className="p-3.5 rounded-2xl bg-white/95 shadow-2xs border border-violet-500/30 space-y-1.5">
            <div className="flex items-center justify-between gap-2">
              <span className="text-sm font-extrabold text-violet-900">
                {active.title} ({active.range})
              </span>
              <button
                type="button"
                onClick={() => handleSpeak(active.detail)}
                className="p-1.5 rounded-lg bg-violet-600 text-white cursor-pointer"
              >
                <Volume2 className="w-3.5 h-3.5" />
              </button>
            </div>
            <p className="text-xs text-slate-800 leading-relaxed">{active.detail}</p>
          </div>
        </div>
      );
    }

    // অধ্যায় ৫: পদার্থের গঠন (অণু ও চিনি পৃথকীকরণ)
    if (deckId === "c5-science-ch5-podarther-gothon") {
      const active = CH5_MATTER_MODES[selIdx % CH5_MATTER_MODES.length];
      return (
        <div className="flex-1 flex flex-col justify-between gap-2">
          <div className="grid grid-cols-3 gap-1.5">
            {CH5_MATTER_MODES.map((m, idx) => (
              <button
                key={m.key}
                type="button"
                onClick={() => {
                  setSelIdx(idx);
                  playChime("click");
                  handleSpeak(`${m.title}। ${m.desc}`);
                }}
                className={`p-2 rounded-xl border text-[11px] font-bold cursor-pointer truncate ${
                  idx === selIdx % CH5_MATTER_MODES.length
                    ? "bg-cyan-600 border-cyan-300 text-white"
                    : "bg-white shadow-2xs border-slate-200 text-slate-700"
                }`}
              >
                {m.title}
              </button>
            ))}
          </div>
          <div className="p-3 rounded-2xl bg-white/95 shadow-2xs border border-cyan-500/30 flex items-center justify-between gap-3">
            <svg viewBox="0 0 110 70" className="w-24 h-16 shrink-0" role="img" aria-label={active.title}>
              <rect x="2" y="2" width="106" height="66" rx="10" fill="#0f172a" stroke="#38bdf8" strokeWidth="1.5" />
              {[0, 1, 2].map((row) =>
                [0, 1, 2, 3].map((col) => (
                  <circle
                    key={`${row}-${col}`}
                    cx={22 + col * (12 + active.gap)}
                    cy={17 + row * (10 + active.gap * 0.55)}
                    r="4.5"
                    fill="#38bdf8"
                  />
                ))
              )}
            </svg>
            <div className="min-w-0 space-y-1">
              <p className="text-xs font-bold text-cyan-900">{active.desc}</p>
              <button
                type="button"
                onClick={() => {
                  setSubToggle((p) => !p);
                  playChime("correct");
                  handleSpeak("শরবতে তাপ দিলে পানি বাষ্প হয়ে উড়ে যায় ও তলায় চিনি আলাদা হয়ে থাকে!");
                }}
                className="px-2.5 py-1 rounded-lg bg-amber-600 hover:bg-amber-500 text-white text-[11px] font-bold cursor-pointer"
              >
                {subToggle ? "🍚 তাপ প্রয়োগে চিনি পৃথক হয়েছে!" : "🔥 শরবত থেকে চিনি পৃথক করো"}
              </button>
            </div>
          </div>
        </div>
      );
    }

    // অধ্যায় ৬: শক্তির রূপান্তর ও তাপ সঞ্চালন
    if (deckId === "c5-science-ch6-shoktir-rupantor") {
      const active = CH6_HEAT_MODES[selIdx % CH6_HEAT_MODES.length];
      return (
        <div className="flex-1 flex flex-col justify-between gap-2.5">
          <div className="grid grid-cols-3 gap-1.5">
            {CH6_HEAT_MODES.map((m, idx) => (
              <button
                key={m.name}
                type="button"
                onClick={() => {
                  setSelIdx(idx);
                  playChime("click");
                  handleSpeak(`${m.name}। মাধ্যম ${m.medium}। ${m.detail}`);
                }}
                className={`p-2 rounded-xl border text-center cursor-pointer ${
                  idx === selIdx % CH6_HEAT_MODES.length
                    ? "bg-orange-600 border-orange-300 text-white"
                    : "bg-white shadow-2xs border-slate-200 text-slate-700"
                }`}
              >
                <span className="text-lg block">{m.emoji}</span>
                <span className="text-[11px] font-bold block truncate">{m.name.split(" ")[0]}</span>
              </button>
            ))}
          </div>
          <div className="p-3.5 rounded-2xl bg-white/95 shadow-2xs border border-orange-500/30 space-y-1.5">
            <div className="flex items-center justify-between gap-2">
              <div>
                <h5 className="text-sm font-extrabold text-slate-900">{active.name}</h5>
                <span className="text-[11px] font-bold text-amber-800">মাধ্যম: {active.medium}</span>
              </div>
              <button
                type="button"
                onClick={() => handleSpeak(active.detail)}
                className="p-2 rounded-xl bg-orange-600 text-white cursor-pointer"
              >
                <Volume2 className="w-4 h-4" />
              </button>
            </div>
            <p className="text-xs text-slate-800">{active.detail}</p>
            <p className="text-[11px] text-[#006A4E] bg-white shadow-2xs px-2.5 py-1 rounded-lg border border-slate-200">
              যান্ত্রিক শক্তি = গতিশক্তি + স্থিতিশক্তি • চরকি = বায়ুশক্তি • খাবার/তেল/কয়লা = রাসায়নিক শক্তি
            </p>
          </div>
        </div>
      );
    }

    // অধ্যায় ৭: বলের ধারণা
    if (deckId === "c5-science-ch7-boler-dharona") {
      const active = CH7_FRICTION_SURFACES[selIdx % CH7_FRICTION_SURFACES.length];
      return (
        <div className="flex-1 flex flex-col justify-between gap-2.5">
          <div className="grid grid-cols-2 gap-2">
            {CH7_FRICTION_SURFACES.map((surf, idx) => (
              <button
                key={surf.name}
                type="button"
                onClick={() => {
                  setSelIdx(idx);
                  playChime("click");
                  handleSpeak(`${surf.name}। ${surf.detail}`);
                }}
                className={`p-2 rounded-xl border text-left cursor-pointer ${
                  idx === selIdx % CH7_FRICTION_SURFACES.length
                    ? "bg-sky-600 border-sky-300 text-white"
                    : "bg-white shadow-2xs border-slate-200 text-slate-700"
                }`}
              >
                <span className="text-xs font-bold block truncate">{surf.name}</span>
                <span className="text-[10px] text-amber-900">{surf.friction}</span>
              </button>
            ))}
          </div>
          <div className="p-3.5 rounded-2xl bg-white/95 shadow-2xs border border-sky-500/30 space-y-2">
            <div className="flex items-center justify-between text-xs font-bold">
              <span className="text-sky-900">মার্বেলের অতিক্রান্ত দূরত্ব</span>
              <span className="text-[#006A4E]">{toBnDigits(active.pct)}%</span>
            </div>
            <div className="w-full h-4 rounded-full bg-white shadow-2xs border border-slate-200 p-0.5 overflow-hidden">
              <div
                className="h-full rounded-full bg-gradient-to-r from-sky-500 to-emerald-400 transition-all duration-300"
                style={{ width: `${active.pct}%` }}
              />
            </div>
            <p className="text-xs text-slate-800">{active.detail}</p>
            <button
              type="button"
              onClick={() => {
                setSubToggle((p) => !p);
                playChime("correct");
                handleSpeak("লিভার ও কপিকল সরল যন্ত্রের সাহায্যে কম শক্তিতে ভারী বস্তু সহজে তোলা যায়!");
              }}
              className="px-2.5 py-1 rounded-lg bg-amber-600/90 text-slate-900 text-[11px] font-bold cursor-pointer"
            >
              ⚖️ পেন্সিল ভিত্তিবিন্দু ও কাঠির লিভার তথ্য {subToggle ? "(✓ কম শক্তিতে ভারী বস্তু ওঠে!)" : "দেখো"}
            </button>
          </div>
        </div>
      );
    }

    // অধ্যায় ৮: ভূমিরূপ
    if (deckId === "c5-science-ch8-bhumirup") {
      const active = CH8_LANDFORMS[selIdx % CH8_LANDFORMS.length];
      return (
        <div className="flex-1 flex flex-col justify-between gap-2">
          <div className="grid grid-cols-3 gap-1.5">
            {CH8_LANDFORMS.map((lf, idx) => (
              <button
                key={lf.name}
                type="button"
                onClick={() => {
                  setSelIdx(idx);
                  playChime("click");
                  handleSpeak(`${lf.name}। ${lf.detail}`);
                }}
                className={`p-2 rounded-xl border text-left cursor-pointer ${
                  idx === selIdx % CH8_LANDFORMS.length
                    ? "bg-amber-600 border-amber-300 text-white"
                    : "bg-white shadow-2xs border-slate-200 text-slate-700"
                }`}
              >
                <span className="text-xs font-bold block truncate">{lf.name}</span>
                <span className="text-[10px] text-amber-900 block truncate">{lf.badge}</span>
              </button>
            ))}
          </div>
          <div className="p-3 rounded-2xl bg-white/95 shadow-2xs border border-amber-500/30 space-y-2">
            <svg viewBox="0 0 320 75" className="w-full h-auto max-h-[75px]" role="img" aria-label="পৃথিবীর সমভূমি, মালভূমি ও পাহাড়">
              <rect x="2" y="2" width="316" height="71" rx="8" fill="#0f172a" stroke="#475569" strokeWidth="1" />
              <path d="M 10 62 L 105 62 L 130 34 L 205 34 L 220 55 L 260 14 L 310 62 Z" fill="#15803d" stroke="#86efac" strokeWidth="1.5" />
              <text x="54" y="54" textAnchor="middle" fill="#ecfdf5" fontSize="10" fontWeight="700">সমভূমি</text>
              <text x="166" y="28" textAnchor="middle" fill="#fde68a" fontSize="10" fontWeight="700">মালভূমি</text>
              <text x="262" y="12" textAnchor="middle" fill="#fca5a5" fontSize="10" fontWeight="700">পাহাড়</text>
            </svg>
            <p className="text-xs text-slate-800">{active.detail}</p>
          </div>
        </div>
      );
    }

    // অধ্যায় ৯: পরিবেশ সংরক্ষণ (3R)
    if (deckId === "c5-science-ch9-poribesh-songrokkhon") {
      const active = CH9_3R_CARDS[selIdx % CH9_3R_CARDS.length];
      return (
        <div className="flex-1 flex flex-col justify-between gap-2.5">
          <div className="grid grid-cols-2 gap-1.5">
            {CH9_3R_CARDS.map((card, idx) => (
              <button
                key={card.code}
                type="button"
                onClick={() => {
                  setSelIdx(idx);
                  playChime("click");
                  handleSpeak(`${card.code}। ${card.desc}`);
                }}
                className={`p-2 rounded-xl border text-left cursor-pointer flex items-center gap-1.5 ${
                  idx === selIdx % CH9_3R_CARDS.length
                    ? "bg-emerald-600 border-emerald-300 text-white"
                    : "bg-white shadow-2xs border-slate-200 text-slate-700"
                }`}
              >
                <span className="text-base">{card.icon}</span>
                <span className="text-[11px] font-bold truncate">{card.code}</span>
              </button>
            ))}
          </div>
          <div className="p-3.5 rounded-2xl bg-white/95 shadow-2xs border border-emerald-500/30 space-y-1.5">
            <div className="flex items-center justify-between gap-2">
              <span className="text-sm font-extrabold text-emerald-900">
                {active.icon} {active.code}
              </span>
              <button
                type="button"
                onClick={() => handleSpeak(active.desc)}
                className="p-1.5 rounded-lg bg-emerald-600 text-white cursor-pointer"
              >
                <Volume2 className="w-3.5 h-3.5" />
              </button>
            </div>
            <p className="text-xs text-slate-800 leading-relaxed">{active.desc}</p>
          </div>
        </div>
      );
    }

    // অধ্যায় ১০: পৃথিবীর গতি
    if (deckId === "c5-science-ch10-prithibir-goti") {
      const active = CH10_MOTION_MODES[selIdx % CH10_MOTION_MODES.length];
      return (
        <div className="flex-1 flex flex-col justify-between gap-2">
          <div className="grid grid-cols-3 gap-1.5">
            {CH10_MOTION_MODES.map((m, idx) => (
              <button
                key={m.title}
                type="button"
                onClick={() => {
                  setSelIdx(idx);
                  playChime("click");
                  handleSpeak(`${m.title}। ${m.detail}`);
                }}
                className={`p-2 rounded-xl border text-left cursor-pointer ${
                  idx === selIdx % CH10_MOTION_MODES.length
                    ? "bg-indigo-600 border-indigo-300 text-white"
                    : "bg-white shadow-2xs border-slate-200 text-slate-700"
                }`}
              >
                <span className="text-[11px] font-bold block truncate">{m.title}</span>
                <span className="text-[10px] text-amber-900 block truncate">{m.subtitle}</span>
              </button>
            ))}
          </div>
          <div className="p-3 rounded-2xl bg-white/95 shadow-2xs border border-indigo-500/30 flex items-center gap-3">
            <svg viewBox="0 0 110 70" className="w-24 h-16 shrink-0" role="img" aria-label="সূর্য ও পৃথিবীর গতি">
              <rect x="2" y="2" width="106" height="66" rx="8" fill="#0f172a" stroke="#6366f1" strokeWidth="1.2" />
              <circle cx="28" cy="35" r="14" fill="#f59e0b" />
              <ellipse cx="64" cy="35" rx="34" ry="20" fill="none" stroke="#94a3b8" strokeDasharray="3 3" strokeWidth="1" />
              <circle cx={selIdx % 2 === 0 ? 78 : 88} cy="35" r="9" fill="#0284c7" stroke="#bae6fd" strokeWidth="1.5" />
              <text x="28" y="61" textAnchor="middle" fill="#fde68a" fontSize="8">সূর্য</text>
              <text x="80" y="61" textAnchor="middle" fill="#7dd3fc" fontSize="8">পৃথিবী</text>
            </svg>
            <p className="text-xs text-slate-800 leading-relaxed">{active.detail}</p>
          </div>
        </div>
      );
    }

    // অধ্যায় ১১: জলবায়ু পরিবর্তন
    if (deckId === "c5-science-ch11-jolobayu-poriborton") {
      const active = CH11_CLIMATE_ZONES[selIdx % CH11_CLIMATE_ZONES.length];
      const tempC = 32 - altitudeKm * 6;
      return (
        <div className="flex-1 flex flex-col justify-between gap-2">
          <div className="grid grid-cols-3 gap-1.5">
            {CH11_CLIMATE_ZONES.map((z, idx) => (
              <button
                key={z.region}
                type="button"
                onClick={() => {
                  setSelIdx(idx);
                  playChime("click");
                  handleSpeak(`${z.region}। ${z.detail}`);
                }}
                className={`p-2 rounded-xl border text-left cursor-pointer ${
                  idx === selIdx % CH11_CLIMATE_ZONES.length
                    ? "bg-sky-600 border-sky-300 text-white"
                    : "bg-white shadow-2xs border-slate-200 text-slate-700"
                }`}
              >
                <span className="text-base mr-1">{z.emoji}</span>
                <span className="text-[10px] font-bold block truncate">{z.region}</span>
              </button>
            ))}
          </div>
          <div className="p-3 rounded-2xl bg-white/95 shadow-2xs border border-sky-500/30 space-y-2">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-bold text-amber-800">
                উচ্চতা {toBnDigits(altitudeKm)} কিমি ➔ তাপমাত্রা প্রায় {toBnDigits(tempC)}°C
              </span>
              <input
                type="range"
                min={0}
                max={4}
                value={altitudeKm}
                onChange={(e) => {
                  setAltitudeKm(Number(e.target.value));
                  playChime("click");
                }}
                aria-label="উচ্চতা পরিবর্তন"
                className="w-28 accent-sky-400 cursor-pointer"
              />
            </div>
            <p className="text-xs text-slate-800">{active.detail}</p>
          </div>
        </div>
      );
    }

    // অধ্যায় ১২: আমাদের জীবনে প্রযুক্তি
    if (deckId === "c5-science-ch12-amader-jibone-projukti") {
      const active = CH12_TECH_CARDS[selIdx % CH12_TECH_CARDS.length];
      return (
        <div className="flex-1 flex flex-col justify-between gap-2.5">
          <div className="grid grid-cols-2 gap-1.5">
            {CH12_TECH_CARDS.map((card, idx) => (
              <button
                key={card.label}
                type="button"
                onClick={() => {
                  setSelIdx(idx);
                  playChime("click");
                  handleSpeak(`${card.label}। ${card.info}`);
                }}
                className={`p-2 rounded-xl border text-left cursor-pointer flex items-center gap-1.5 ${
                  idx === selIdx % CH12_TECH_CARDS.length
                    ? "bg-violet-600 border-violet-300 text-white"
                    : "bg-white shadow-2xs border-slate-200 text-slate-700"
                }`}
              >
                <span className="text-base">{card.emoji}</span>
                <span className="text-[11px] font-bold truncate">{card.label}</span>
              </button>
            ))}
          </div>
          <div className="p-3.5 rounded-2xl bg-white/95 shadow-2xs border border-violet-500/30 space-y-1.5">
            <div className="flex items-center justify-between gap-2">
              <span className="text-sm font-extrabold text-violet-900">
                {active.emoji} {active.label}
              </span>
              <button
                type="button"
                onClick={() => handleSpeak(active.info)}
                className="p-1.5 rounded-lg bg-violet-600 text-white cursor-pointer"
              >
                <Volume2 className="w-3.5 h-3.5" />
              </button>
            </div>
            <p className="text-xs text-slate-800 leading-relaxed">{active.info}</p>
          </div>
        </div>
      );
    }

    // অধ্যায় ১৩: সমস্যা সমাধানে ICT ও সরকারি হেল্পলাইন
    const activeHelp = CH13_HELPLINES[selIdx % CH13_HELPLINES.length];
    return (
      <div className="flex-1 flex flex-col justify-between gap-2.5">
        <div className="grid grid-cols-2 xs:grid-cols-3 sm:grid-cols-5 gap-1.5">
          {CH13_HELPLINES.map((h, idx) => (
            <button
              key={h.num}
              type="button"
              onClick={() => {
                setSelIdx(idx);
                playChime("click");
                handleSpeak(`হেল্পলাইন ${h.num}। ${h.name}। ${h.desc}`);
              }}
              className={`py-2 px-1 rounded-xl border text-center cursor-pointer transition-all ${
                idx === selIdx % CH13_HELPLINES.length
                  ? "bg-emerald-600 border-emerald-300 text-white"
                  : "bg-white shadow-2xs border-slate-200 text-[#006A4E]"
              }`}
            >
              <span className="text-xs font-extrabold block">{h.num}</span>
            </button>
          ))}
        </div>
        <div className="p-3.5 rounded-2xl bg-white/95 shadow-2xs border border-emerald-500/30 space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <div>
              <span className="text-[11px] font-bold text-amber-800">সরকারি হেল্পলাইন {activeHelp.num}</span>
              <h5 className="text-sm font-extrabold text-slate-900">{activeHelp.name}</h5>
            </div>
            <button
              type="button"
              onClick={() => handleSpeak(activeHelp.desc)}
              className="p-2 rounded-xl bg-emerald-600 text-white cursor-pointer"
            >
              <Volume2 className="w-4 h-4" />
            </button>
          </div>
          <p className="text-xs text-slate-800">{activeHelp.desc}</p>
        </div>
      </div>
    );
  };

  const activeWord = vocabList[vocabIdx % Math.max(1, vocabList.length)];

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
              ৫ম শ্রেণি • প্রাথমিক বিজ্ঞান ল্যাব • NCTB ২০২৬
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

      {/* Mode Tabs */}
      <div className="grid grid-cols-3 gap-1.5 my-2.5">
        <button
          type="button"
          onClick={() => selectTab("lab")}
          className={`px-2 py-1.5 rounded-xl text-[11px] font-bold border inline-flex items-center justify-center gap-1 cursor-pointer truncate ${
            activeTab === "lab"
              ? "bg-sky-600 border-sky-400 text-white"
              : "bg-white shadow-2xs border-slate-200 text-slate-700"
          }`}
        >
          <FlaskConical className="w-3.5 h-3.5 shrink-0" />
          <span className="truncate">ভার্চুয়াল ল্যাব</span>
        </button>

        <button
          type="button"
          onClick={() => selectTab("vocab")}
          className={`px-2 py-1.5 rounded-xl text-[11px] font-bold border inline-flex items-center justify-center gap-1 cursor-pointer truncate ${
            activeTab === "vocab"
              ? "bg-emerald-600 border-emerald-400 text-white"
              : "bg-white shadow-2xs border-slate-200 text-slate-700"
          }`}
        >
          <BookOpen className="w-3.5 h-3.5 shrink-0" />
          <span className="truncate">মূল বিজ্ঞান শব্দ</span>
        </button>

        <button
          type="button"
          onClick={() => selectTab("dialogue")}
          className={`px-2 py-1.5 rounded-xl text-[11px] font-bold border inline-flex items-center justify-center gap-1 cursor-pointer truncate ${
            activeTab === "dialogue"
              ? "bg-violet-600 border-violet-400 text-white"
              : "bg-white shadow-2xs border-slate-200 text-slate-700"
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
