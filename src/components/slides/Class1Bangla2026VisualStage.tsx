"use client";

import { useState } from "react";
import {
  BookOpen,
  Calendar,
  CheckCircle2,
  ClipboardList,
  Layers,
  MessageSquare,
  Sparkles,
  Volume2,
} from "lucide-react";
import { toBnDigits } from "@/utils/bnDigits";
import { stopSpeech } from "@/utils/mobileSpeech";
import { playPoemLinesWithSync } from "@/utils/slideSpeechSync";
import type { DomainVisualStageProps } from "./BanglaSahityaVisualStage";

type StageTab = "lab" | "phonics" | "dialogue";
type PhonicsSubTab = "swara" | "byanjan" | "kar" | "yukta";

const SWARABORNO_C1 = [
  { char: "অ", word: "অশোক", line: "অশোক ফুল ফুটেছে ভাই", note: "পূর্ণমাত্রার প্রথম স্বরবর্ণ" },
  { char: "আ", word: "আম ও আতা", line: "আম খেয়েছি, আতা চাই", note: "আ-কার (া) চিহ্নের মূল বর্ণ" },
  { char: "ই", word: "ইট", line: "ইট রয়েছে সবুজ ঘাসে", note: "হ্রস্ব ই-কার (ি)" },
  { char: "ঈ", word: "ঈগল", line: "ঈগল ওড়ে ওই আকাশে", note: "দীর্ঘ ঈ-কার (ী)" },
  { char: "উ", word: "উট", line: "উট চলেছে দলে দলে", note: "হ্রস্ব উ-কার (ু)" },
  { char: "ঊ", word: "ঊর্মি", line: "ঊর্মি দেখি সাগর জলে (ঊর্মি = ঢেউ)", note: "দীর্ঘ ঊ-কার (ূ)" },
  { char: "ঋ", word: "ঋতু", line: "ঋতু আসে ঋতু যায়; বাংলাদেশে ছয়টি ঋতু", note: "অর্ধমাত্রার ঋ-কার (ৃ)" },
  { char: "এ", word: "একতারা", line: "একতারা বাজে ওই", note: "মাত্রাহীন এ-কার (ে)" },
  { char: "ঐ", word: "ঐরাবত", line: "ঐরাবত যায় কই (ঐরাবত = হাতি)", note: "মাত্রাহীন ঐ-কার (ৈ)" },
  { char: "ও", word: "ওলকপি", line: "ওলকপি খাও", note: "মাত্রাহীন ও-কার (ো)" },
  { char: "ঔ", word: "ঔষধ", line: "ঔষধ দাও", note: "মাত্রাহীন ঔ-কার (ৌ)" },
];

const BYANJANBORNO_GROUPS_C1 = [
  { group: "ক–ঙ", chars: ["ক (কল)", "খ (খই)", "গ (গম)", "ঘ (ঘর)", "ঙ (লাঙল/ব্যাঙ)"] },
  { group: "চ–ঞ", chars: ["চ (চক)", "ছ (ছন)", "জ (জগ)", "ঝ (ঝড়)", "ঞ (মিঞা)"] },
  { group: "ট–ণ", chars: ["ট (টব)", "ঠ (ঠোঙা)", "ড (ডাব)", "ঢ (ঢাক)", "ণ (লবণ/হরিণ)"] },
  { group: "ত–ন", chars: ["ত (তবলা)", "থ (থলে)", "দ (দই)", "ধ (ধনুক)", "ন (নখ)"] },
  { group: "প–ম", chars: ["প (পথ)", "ফ (ফল)", "ব (বক)", "ভ (ভাত)", "ম (মগ)"] },
  { group: "য–হ", chars: ["য (যব)", "র (রস)", "ল (লতা)", "শ (শসা)", "ষ (মহিষ)", "স (সকাল)", "হ (হাত)"] },
  { group: "ড়–ঁ", chars: ["ড় (ঝড়)", "ঢ় (আষাঢ়)", "য় (ময়না)", "ৎ (উৎসব)", "ং (রং)", "ঃ (দুঃখ)", "ঁ (চাঁদ)"] },
];

const KARCHIHNO_C1 = [
  { sign: "া", name: "আ-কার", combo: "ক + া = কা", words: "কাক, কাগজ, খাতা, ছাতা" },
  { sign: "ি", name: "ই-কার", combo: "ঘ + ি = ঘি", words: "ঘি, চিনি, ডিম, পাখি" },
  { sign: "ী", name: "ঈ-কার", combo: "ক + ী = কী", words: "কীট, নীল, বীণা" },
  { sign: "ু", name: "উ-কার", combo: "ঘ + ু = ঘু", words: "ঘুম, ফুল, কুকুর" },
  { sign: "ূ", name: "ঊ-কার", combo: "ক + ূ = কূ", words: "কূপ, ময়ূর, ধূপ" },
  { sign: "ৃ", name: "ঋ-কার", combo: "ত + ৃ = তৃ", words: "ঘৃত, তৃণ, বৃষ্টি" },
  { sign: "ে", name: "এ-কার", combo: "ম + ে = মে", words: "মেঘ, তেল, জেল" },
  { sign: "ৈ", name: "ঐ-কার", combo: "ব + ৈ = বৈ", words: "বৈঠা, শৈবাল, তৈরি" },
  { sign: "ো", name: "ও-কার", combo: "চ + ো = চো", words: "চোখ, ডোবা, ভোর" },
  { sign: "ৌ", name: "ঔ-কার", combo: "ন + ৌ = নৌ", words: "নৌকা, চৌদ্দ" },
];

const YUKTABORNO_C1 = [
  { cluster: "প্ত", breakdown: "প + ত", word: "সপ্তাহ", source: "পাঠ ৪৫" },
  { cluster: "ট্র", breakdown: "ট + র-ফলা", word: "ট্রেন", source: "পাঠ ২৫ ও ৪৫" },
  { cluster: "ঙ্গ", breakdown: "ঙ + গ", word: "মঙ্গলবার", source: "পাঠ ৪৫" },
  { cluster: "স্প", breakdown: "স + প", word: "বৃহস্পতিবার", source: "পাঠ ৪৫" },
  { cluster: "ক্র", breakdown: "ক + র-ফলা", word: "শুক্রবার", source: "পাঠ ৪৫" },
  { cluster: "ন্দ", breakdown: "ন + দ", word: "আনন্দ, সুন্দর", source: "পাঠ ৪৯" },
  { cluster: "দ্দ", breakdown: "দ + দ", word: "চৌদ্দ", source: "পাঠ ৫১" },
  { cluster: "স্ত", breakdown: "স + ত", word: "বস্তা, সমস্ত", source: "পাঠ ৫২" },
  { cluster: "ক্ত", breakdown: "ক + ত", word: "মুক্তি", source: "পাঠ ৫২" },
  { cluster: "দ্ধ", breakdown: "দ + ধ", word: "যুদ্ধ", source: "পাঠ ৫২" },
  { cluster: "ম্ব", breakdown: "ম + ব", word: "ডিসেম্বর", source: "পাঠ ৫২" },
  { cluster: "ষ্ট", breakdown: "ষ + ট", word: "কষ্ট", source: "পাঠ ৫২" },
];

const POEM_CARDS_C1: Record<string, { title: string; poet: string; lines: string[] }> = {
  "c1-bangla-l8-9-chhora-o-bagh-rakhal": {
    title: "আতা গাছে তোতা পাখি (পাঠ ৮)",
    poet: "প্রচলিত লোকছড়া",
    lines: [
      "আতা গাছে তোতা পাখি",
      "ডালিম গাছে মউ।",
      "এত ডাকি তবু কথা",
      "কও না কেন বউ।",
    ],
  },
  "c1-bangla-l17-18-itol-bitol-karchihno": {
    title: "ইতল বিতল (পাঠ ১৭)",
    poet: "কবি সুফিয়া কামাল (অংশবিশেষ)",
    lines: [
      "ইতল বিতল গাছের পাতা",
      "গাছের তলায় ব্যাঙের ছাতা",
      "বৃষ্টি পড়ে ভাঙে ছাতা",
      "ডোবায় ডোবে ব্যাঙের মাথা।",
    ],
  },
  "c1-bangla-l23-25-ta-to-na-train": {
    title: "ট্রেন (পাঠ ২৫)",
    poet: "কবি শামসুর রাহমান (অংশবিশেষ)",
    lines: [
      "ঝক ঝকাঝক ট্রেন চলেছে",
      "রাত দুপুরে ওই।",
      "ট্রেন চলেছে, ট্রেন চলেছে",
      "ট্রেনের বাড়ি কই?",
      "একটু জিরোয়, ফের ছুটে যায়",
      "মাঠ পেরুলেই বন।",
      "পুলের ওপর বাজনা বাজে",
      "ঝন ঝনাঝন ঝন।",
    ],
  },
  "c1-bangla-l40-41-mamar-bari-tulir-ghor": {
    title: "মামার বাড়ি (পাঠ ৪০)",
    poet: "পল্লিকবি জসীমউদ্‌দীন",
    lines: [
      "আয় ছেলেরা, আয় মেয়েরা, ফুল তুলিতে যাই",
      "ফুলের মালা গলায় দিয়ে মামার বাড়ি যাই।",
      "ঝড়ের দিনে মামার দেশে আম কুড়াতে সুখ",
      "পাকা জামের শাখায় উঠি রঙিন করি মুখ।",
    ],
  },
  "c1-bangla-l42-43-bhor-holo": {
    title: "ভোর হলো (পাঠ ৪২)",
    poet: "জাতীয় কবি কাজী নজরুল ইসলাম",
    lines: [
      "ভোর হলো দোর খোলো খুকুমণি ওঠো রে",
      "ঐ ডাকে জুঁই-শাখে ফুল-খুকি ছোটো রে",
      "খুলি হাল তুলি পাল ঐ তরী চলল",
      "এইবার এইবার খুকু চোখ খুলল",
      "আলসে নয় সে ওঠে রোজ সকালে",
      "রোজ তাই চাঁদা ভাই টিপ দেয় কপালে।",
    ],
  },
  "c1-bangla-l48-49-chhuti-amader-desh": {
    title: "ছুটি (পাঠ ৪৮)",
    poet: "বিশ্বকবি রবীন্দ্রনাথ ঠাকুর",
    lines: [
      "মেঘের কোলে রোদ হেসেছে",
      "বাদল গেছে টুটি,",
      "আজ আমাদের ছুটি ও ভাই,",
      "আজ আমাদের ছুটি।",
      "কী করি আজ ভেবে না পাই,",
      "পথ হারিয়ে কোন বনে যাই,",
      "কোন মাঠে যে ছুটে বেড়াই,",
      "সকল ছেলে জুটি।",
    ],
  },
};

export default function Class1Bangla2026VisualStage({
  deckId,
  currentSlide,
  deck,
  playChime,
  handleSpeak,
}: DomainVisualStageProps) {
  const [tab, setTab] = useState<StageTab>("lab");
  const [phonicsTab, setPhonicsTab] = useState<PhonicsSubTab>("swara");
  const [swaraIdx, setSwaraIdx] = useState(0);
  const [karIdx, setKarIdx] = useState(0);
  const [yuktaIdx, setYuktaIdx] = useState(0);
  const [habitDone, setHabitDone] = useState<number[]>([0, 1]);
  const [shapeColorMode, setShapeColorMode] = useState<"flag" | "shapla">("flag");
  const [lineKindIdx, setLineKindIdx] = useState(0);
  const [monthIdx, setMonthIdx] = useState(0);
  const [wordChainIdx, setWordChainIdx] = useState(0);
  const [signIdx, setSignIdx] = useState(0);
  const [activePoemLine, setActivePoemLine] = useState(0);
  const [isRecitingPoem, setIsRecitingPoem] = useState(false);

  const vocabList = deck.slides[1]?.content.vocabulary ?? [];
  const dialogueList = deck.slides[3]?.content.dialogue ?? [];
  const poemMeta = POEM_CARDS_C1[deckId];

  const habitsL6 = [
    "দাঁত মাজি",
    "হাত-মুখ ধুই",
    "গোসল করি",
    "খাবার খাই",
    "চুল আঁচড়াই",
    "বই গোছাই",
    "খেলনা গোছাই",
  ];

  const lineTypesL7 = [
    { name: "সোজা রেখা", desc: "বাম থেকে ডানে বা ওপর থেকে নিচে সোজা টান" },
    { name: "আড়াআড়ি রেখা", desc: "এক কোণা থেকে আরেক কোণায় তির্যক দাগ" },
    { name: "বাঁকা ও বৃত্ত", desc: "ঢেউয়ের মতো বাঁকা রেখা এবং গোল বৃত্ত" },
    { name: "জিগজ্যাগ রেখা", desc: "পাহাড়ের চূড়ার মতো ওপর-নিচ জিগজ্যাগ টান" },
  ];

  const banglaMonthsC1 = [
    "বৈশাখ", "জ্যৈষ্ঠ", "আষাঢ়", "শ্রাবণ", "ভাদ্র", "আশ্বিন",
    "কার্তিক", "অগ্রহায়ণ", "পৌষ", "মাঘ", "ফাল্গুন", "চৈত্র",
  ];

  const roadSignsL44 = [
    { label: "মহান বিজয় দিবস", place: "বিদ্যালয় ও জাতীয় স্মারক" },
    { label: "বাংলাদেশ শিশু একাডেমি", place: "শিশুদের সাংস্কৃতিক প্রাঙ্গণ" },
    { label: "এই শহর আমার, আপনার এবং সবার", place: "শহরের মূল সড়ক" },
    { label: "ফুল ছেঁড়া নিষেধ", place: "উদ্যান ও ফুলের বাগান" },
    { label: "শহিদ মিনার / আমরি বাংলা ভাষা", place: "কেন্দ্রীয় শহিদ মিনার" },
    { label: "বইঘর — বই, কাগজ, কলম ও খাতা", place: "বইয়ের দোকান" },
    { label: "এখানে ময়লা ফেলুন — পৌরসভা", place: "পরিচ্ছন্নতা ঝুড়ি" },
  ];

  const wordChainL53 = [
    { player: "অভি", start: "ক", word: "কলম", next: "ম" },
    { player: "তুলি", start: "ম", word: "ময়ূর", next: "র" },
    { player: "রাফি", start: "র", word: "রাত", next: "ত" },
    { player: "মিলি", start: "ত", word: "তাল", next: "ল" },
  ];

  const renderLessonLab = () => {
    if (deckId === "c1-bangla-l1-4-porichoy-sohopathi") {
      return (
        <div className="space-y-3">
          <div className="flex items-center justify-between flex-wrap gap-2">
            <span className="text-xs font-medium text-emerald-700">
              পাঠ ১–৪: জাতীয় পতাকা ও শাপলা রং + সহপাঠী পরিচিতি
            </span>
            <div className="flex gap-1.5">
              {(["flag", "shapla"] as const).map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => {
                    setShapeColorMode(m);
                    playChime("click");
                  }}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors border ${
                    shapeColorMode === m
                      ? "bg-emerald-500/20 border-emerald-500 text-[#006A4E]"
                      : "bg-white/95 shadow-2xs border-[var(--vs-border)] text-slate-600 hover:text-slate-900"
                  }`}
                >
                  {m === "flag" ? "জাতীয় পতাকা (পাঠ ২)" : "শাপলা ফুল (পাঠ ২)"}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div className="bg-white/95 shadow-2xs border border-[var(--vs-border)] rounded-xl p-4 flex flex-col items-center justify-center gap-3">
              {shapeColorMode === "flag" ? (
                <svg width="168" height="104" viewBox="0 0 168 104" className="rounded-lg border border-slate-200">
                  <rect width="168" height="104" fill="#047857" />
                  <circle cx="76" cy="52" r="28" fill="#dc2626" />
                </svg>
              ) : (
                <svg width="140" height="104" viewBox="0 0 140 104">
                  <ellipse cx="70" cy="86" rx="46" ry="10" fill="#10b981" fillOpacity="0.35" stroke="#10b981" strokeWidth="1.5" />
                  <path d="M70 22 L84 68 L56 68 Z" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
                  <path d="M44 42 L70 72 L52 74 Z" fill="#fbcfe8" stroke="#f472b6" strokeWidth="1.2" />
                  <path d="M96 42 L88 74 L70 72 Z" fill="#fbcfe8" stroke="#f472b6" strokeWidth="1.2" />
                </svg>
              )}
              <p className="text-xs text-slate-600 text-center">
                {shapeColorMode === "flag"
                  ? "সবুজ জমিনের মাঝে লাল সূর্য — আমাদের জাতীয় পতাকা"
                  : "বাংলাদেশের জাতীয় ফুল শাপলা — সাদা-গোলাপি পাপড়ি ও সবুজ পাতা"}
              </p>
            </div>
            <div className="bg-white/95 shadow-2xs border border-[var(--vs-border)] rounded-xl p-3.5 space-y-2">
              <div className="text-xs font-medium text-slate-600">শ্রেণিকক্ষের চরিত্র (পাঠ ৩–৪)</div>
              <div className="grid grid-cols-2 gap-2">
                {["খুশি আপা (শিক্ষিকা)", "তপু (সহপাঠী)", "তুলি (সহপাঠী)", "রাফি (বাংলা বই)", "মিলি (সহপাঠী)", "অভি (সহপাঠী)"].map(
                  (person) => (
                    <button
                      key={person}
                      type="button"
                      onClick={() => handleSpeak(person.split(" ")[0])}
                      className="text-left px-2.5 py-2 rounded-lg bg-[#F8FAFC] border border-[var(--vs-border)] hover:border-emerald-500/40 text-xs text-slate-900 transition-colors"
                    >
                      {person}
                    </button>
                  )
                )}
              </div>
              <p className="text-xs text-[#006A4E] pt-1">
                সংলাপ: তোমার হাতে কী বই? আমার বাংলা বই। আমরা একসাথে খেলব ও পড়ব।
              </p>
            </div>
          </div>
        </div>
      );
    }

    if (deckId === "c1-bangla-l5-7-akaanki-o-kaj") {
      return (
        <div className="space-y-3">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div className="bg-white/95 shadow-2xs border border-[var(--vs-border)] rounded-xl p-3.5 space-y-2.5">
              <div className="text-xs font-medium text-emerald-700">
                পাঠ ৬: আমরা কী কী করি ({toBnDigits(habitDone.length)} / ৭)
              </div>
              <div className="grid grid-cols-2 gap-1.5">
                {habitsL6.map((h, i) => {
                  const done = habitDone.includes(i);
                  return (
                    <button
                      key={h}
                      type="button"
                      onClick={() => {
                        setHabitDone((prev) =>
                          prev.includes(i) ? prev.filter((x) => x !== i) : [...prev, i]
                        );
                        playChime("click");
                      }}
                      className={`px-2.5 py-1.5 rounded-lg text-xs text-left flex items-center gap-1.5 border transition-colors ${
                        done
                          ? "bg-emerald-500/15 border-emerald-500/40 text-emerald-900"
                          : "bg-[#F8FAFC] border-[var(--vs-border)] text-slate-600"
                      }`}
                    >
                      <CheckCircle2 className="w-3.5 h-3.5 shrink-0" strokeWidth={1.5} />
                      <span className="truncate">{h}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="bg-white/95 shadow-2xs border border-[var(--vs-border)] rounded-xl p-3.5 space-y-2.5">
              <div className="text-xs font-medium text-sky-700">পাঠ ৭: আঁকাআঁকির রেখা অনুশীলন</div>
              <div className="flex flex-wrap gap-1.5">
                {lineTypesL7.map((lt, idx) => (
                  <button
                    key={lt.name}
                    type="button"
                    onClick={() => setLineKindIdx(idx)}
                    className={`px-2 py-1 rounded-md text-xs border transition-colors ${
                      lineKindIdx === idx
                        ? "bg-emerald-500/20 border-emerald-500 text-emerald-900"
                        : "bg-[#F8FAFC] border-[var(--vs-border)] text-slate-600"
                    }`}
                  >
                    {lt.name}
                  </button>
                ))}
              </div>
              <div className="bg-[#F8FAFC] border border-[var(--vs-border)] rounded-lg p-3 flex items-center justify-between gap-3">
                <svg width="110" height="44" viewBox="0 0 110 44" className="shrink-0">
                  {lineKindIdx === 0 && (
                    <line x1="10" y1="22" x2="100" y2="22" stroke="#10b981" strokeWidth="3" strokeLinecap="round" />
                  )}
                  {lineKindIdx === 1 && (
                    <line x1="15" y1="36" x2="95" y2="8" stroke="#10b981" strokeWidth="3" strokeLinecap="round" />
                  )}
                  {lineKindIdx === 2 && (
                    <circle cx="55" cy="22" r="16" fill="none" stroke="#10b981" strokeWidth="3" />
                  )}
                  {lineKindIdx === 3 && (
                    <polyline
                      points="10,32 30,10 50,32 70,10 90,32 102,16"
                      fill="none"
                      stroke="#10b981"
                      strokeWidth="3"
                      strokeLinejoin="round"
                    />
                  )}
                </svg>
                <div className="text-xs text-slate-900">{lineTypesL7[lineKindIdx].desc}</div>
              </div>
            </div>
          </div>
        </div>
      );
    }

    if (deckId === "c1-bangla-l10-16-swarabarna") {
      const curr = SWARABORNO_C1[swaraIdx];
      return (
        <div className="space-y-3">
          <div className="flex flex-wrap gap-1.5">
            {SWARABORNO_C1.map((item, idx) => (
              <button
                key={item.char}
                type="button"
                onClick={() => {
                  setSwaraIdx(idx);
                  handleSpeak(item.word);
                  playChime("click");
                }}
                className={`w-10 h-10 rounded-lg text-base font-semibold border transition-colors ${
                  swaraIdx === idx
                    ? "bg-[#006A4E] text-white shadow-2xs border-emerald-500"
                    : "bg-white/95 shadow-2xs border-[var(--vs-border)] text-slate-900 hover:border-emerald-500/40"
                }`}
              >
                {item.char}
              </button>
            ))}
          </div>
          <div className="bg-white/95 shadow-2xs border border-[var(--vs-border)] rounded-xl p-4 flex items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-2xl bg-emerald-500/15 border border-emerald-500/40 flex items-center justify-center text-4xl font-bold text-[#006A4E] shrink-0">
                {curr.char}
              </div>
              <div className="space-y-1">
                <div className="text-base font-semibold text-slate-900">{curr.word}</div>
                <div className="text-sm text-[#006A4E]">{curr.line}</div>
                <div className="text-xs text-slate-600">{curr.note}</div>
              </div>
            </div>
            <button
              type="button"
              onClick={() => handleSpeak(curr.line)}
              className="p-2.5 rounded-lg bg-[#F8FAFC] border border-[var(--vs-border)] text-emerald-700 hover:bg-emerald-500/15 transition-colors shrink-0"
              aria-label="শুনুন"
            >
              <Volume2 className="w-4 h-4" strokeWidth={1.5} />
            </button>
          </div>
        </div>
      );
    }

    if (poemMeta) {
      return (
        <div className="space-y-3">
          <div className="flex items-center justify-between flex-wrap gap-2">
            <div>
              <div className="text-xs font-medium text-emerald-700">{poemMeta.title}</div>
              <div className="text-[11px] text-slate-600">{poemMeta.poet}</div>
            </div>
            <button
              type="button"
              onClick={() => {
                playChime("click");
                if (isRecitingPoem) {
                  stopSpeech();
                  setIsRecitingPoem(false);
                  return;
                }
                setActivePoemLine(0);
                setIsRecitingPoem(true);
                playPoemLinesWithSync(poemMeta.lines, {
                  onStart: () => setIsRecitingPoem(true),
                  onLineChange: (idx) => setActivePoemLine(idx),
                  onEnd: () => setIsRecitingPoem(false),
                  onError: () => setIsRecitingPoem(false),
                  onCancel: () => setIsRecitingPoem(false),
                });
              }}
              aria-pressed={isRecitingPoem}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-medium transition-colors cursor-pointer ${
                isRecitingPoem
                  ? "bg-[#006A4E] border-[#00563F] text-white hover:bg-[#005C44]"
                  : "bg-emerald-500/15 border-emerald-500/30 text-[#006A4E] hover:bg-emerald-500/25"
              }`}
            >
              <Volume2 className="w-3.5 h-3.5" strokeWidth={1.5} />
              {isRecitingPoem ? "আবৃত্তি থামান" : "ছড়া শুনুন"}
            </button>
          </div>
          <div className="bg-white/95 shadow-2xs border border-[var(--vs-border)] rounded-xl p-3.5 space-y-1.5">
            {poemMeta.lines.map((ln, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => {
                  setIsRecitingPoem(false);
                  setActivePoemLine(idx);
                  handleSpeak(ln);
                }}
                className={`w-full text-left px-3 py-1.5 rounded-lg text-sm transition-colors flex items-center gap-2.5 cursor-pointer ${
                  activePoemLine === idx
                    ? "bg-emerald-500/15 text-emerald-900 border border-emerald-500/30 font-semibold"
                    : "text-slate-900 hover:bg-slate-50"
                }`}
              >
                <span className="text-xs tabular-nums text-slate-500 w-5">
                  {toBnDigits(idx + 1)}.
                </span>
                <span>{ln}</span>
              </button>
            ))}
          </div>
        </div>
      );
    }

    if (deckId === "c1-bangla-l44-45-jete-jete-sat-din") {
      return (
        <div className="space-y-3">
          <div className="text-xs font-medium text-emerald-700">
            পাঠ ৪৪: পথে পড়া সাইনবোর্ড ও পাঠ ৪৫: ৭ দিনের যুক্তবর্ণ
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div className="bg-white/95 shadow-2xs border border-[var(--vs-border)] rounded-xl p-3.5 space-y-2.5">
              <div className="flex flex-wrap gap-1.5">
                {roadSignsL44.map((s, idx) => (
                  <button
                    key={s.label}
                    type="button"
                    onClick={() => {
                      setSignIdx(idx);
                      playChime("click");
                    }}
                    className={`px-2.5 py-1 rounded-md text-xs border transition-colors ${
                      signIdx === idx
                        ? "bg-emerald-500/20 border-emerald-500 text-emerald-900"
                        : "bg-[#F8FAFC] border-[var(--vs-border)] text-slate-600"
                    }`}
                  >
                    বোর্ড {toBnDigits(idx + 1)}
                  </button>
                ))}
              </div>
              <div className="bg-[#F8FAFC] border border-emerald-500/30 rounded-lg p-3 space-y-1">
                <div className="text-sm font-semibold text-[#006A4E]">
                  {roadSignsL44[signIdx].label}
                </div>
                <div className="text-xs text-slate-600">অবস্থান: {roadSignsL44[signIdx].place}</div>
              </div>
            </div>

            <div className="bg-white/95 shadow-2xs border border-[var(--vs-border)] rounded-xl p-3.5 space-y-2">
              <div className="text-xs font-medium text-slate-600">পাঠ ৪৫-এর ৫ যুক্তবর্ণ</div>
              <div className="space-y-1.5">
                {YUKTABORNO_C1.slice(0, 5).map((y) => (
                  <div
                    key={y.cluster}
                    className="flex items-center justify-between text-xs px-2.5 py-1.5 rounded-lg bg-[#F8FAFC] border border-[var(--vs-border)]"
                  >
                    <span className="font-semibold text-[#006A4E]">
                      {y.cluster} ({y.breakdown})
                    </span>
                    <span className="text-slate-900">{y.word}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      );
    }

    if (deckId === "c1-bangla-l50-51-macher-raja-sonkhya") {
      return (
        <div className="space-y-3">
          <div className="bg-white/95 shadow-2xs border border-[var(--vs-border)] rounded-xl p-3.5 space-y-2.5">
            <div className="flex items-center justify-between flex-wrap gap-2">
              <span className="text-xs font-medium text-emerald-700">
                পাঠ ৫১: বাংলা ১২ মাস ({toBnDigits(monthIdx + 1)}/১২ — {banglaMonthsC1[monthIdx]})
              </span>
              <span className="text-xs text-slate-600 tabular-nums">
                ৪টি = ১ হালি • ৭ বীরশ্রেষ্ঠ • ৮ গ্রহ • ১১ ফুটবল দল • দ্দ (চৌদ্দ)
              </span>
            </div>
            <div className="grid grid-cols-3 sm:grid-cols-6 gap-1.5">
              {banglaMonthsC1.map((m, idx) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => {
                    setMonthIdx(idx);
                    handleSpeak(m);
                  }}
                  className={`px-2 py-1.5 rounded-lg text-xs border transition-colors tabular-nums ${
                    monthIdx === idx
                      ? "bg-[#006A4E] text-white shadow-2xs border-emerald-500 font-semibold"
                      : "bg-[#F8FAFC] border-[var(--vs-border)] text-slate-900 hover:border-emerald-500/40"
                  }`}
                >
                  {toBnDigits(idx + 1)}. {m}
                </button>
              ))}
            </div>
          </div>
        </div>
      );
    }

    if (deckId === "c1-bangla-l52-54-muktijuddho-khela-thikana") {
      const chain = wordChainL53[wordChainIdx];
      return (
        <div className="space-y-3">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div className="bg-white/95 shadow-2xs border border-[var(--vs-border)] rounded-xl p-3.5 space-y-2">
              <div className="text-xs font-medium text-emerald-700">
                পাঠ ৫২: ১৯৭১ মুক্তিযুদ্ধ সময়রেখা
              </div>
              <div className="space-y-1.5 text-xs">
                <div className="px-2.5 py-1.5 rounded-lg bg-[#F8FAFC] border border-[var(--vs-border)] text-slate-900">
                  ২৫শে মার্চ ১৯৭১ — পাকিস্তানি মিলিটারি হামলা
                </div>
                <div className="px-2.5 py-1.5 rounded-lg bg-[#F8FAFC] border border-emerald-500/30 text-[#006A4E]">
                  ২৬শে মার্চ ১৯৭১ — মহান স্বাধীনতা দিবস
                </div>
                <div className="px-2.5 py-1.5 rounded-lg bg-[#F8FAFC] border border-emerald-500/40 text-emerald-900">
                  ১৬ই ডিসেম্বর ১৯৭১ — ৯ মাস যুদ্ধের পর বিজয় দিবস
                </div>
              </div>
            </div>

            <div className="bg-white/95 shadow-2xs border border-[var(--vs-border)] rounded-xl p-3.5 space-y-2.5">
              <div className="text-xs font-medium text-sky-700">পাঠ ৫৩: শব্দ নিয়ে খেলা (শৃঙ্খল)</div>
              <div className="flex flex-wrap gap-1.5">
                {wordChainL53.map((c, idx) => (
                  <button
                    key={c.player}
                    type="button"
                    onClick={() => {
                      setWordChainIdx(idx);
                      handleSpeak(c.word);
                    }}
                    className={`px-2.5 py-1.5 rounded-lg text-xs border transition-colors ${
                      wordChainIdx === idx
                        ? "bg-[#006A4E] text-white shadow-2xs border-emerald-500 font-semibold"
                        : "bg-[#F8FAFC] border-[var(--vs-border)] text-slate-900"
                    }`}
                  >
                    {c.player}: {c.word}
                  </button>
                ))}
              </div>
              <div className="bg-[#F8FAFC] border border-[var(--vs-border)] rounded-lg p-2.5 text-xs text-slate-900">
                খেলোয়াড় <span className="text-[#006A4E] font-semibold">{chain.player}</span> বর্ণ{" "}
                <span className="text-amber-800 font-semibold">{chain.start}</span> দিয়ে বলেছেন{" "}
                <span className="text-[#006A4E] font-semibold">{chain.word}</span> → পরের বর্ণ{" "}
                <span className="text-sky-800 font-semibold">{chain.next}</span>
              </div>
            </div>
          </div>
        </div>
      );
    }

    // Default interactive card builder for consonant / kar lessons (L19-L39, L46-L47)
    const activeKar = KARCHIHNO_C1[karIdx];
    return (
      <div className="space-y-3">
        <div className="flex items-center justify-between flex-wrap gap-2">
          <span className="text-xs font-medium text-emerald-700">
            পাঠ ভিত্তিক বর্ণ, কারচিহ্ন ও আদর্শ পাঠ অনুশীলন
          </span>
        </div>
        <div className="bg-white/95 shadow-2xs border border-[var(--vs-border)] rounded-xl p-3.5 space-y-2.5">
          <div className="flex flex-wrap gap-1.5">
            {KARCHIHNO_C1.map((k, idx) => (
              <button
                key={k.name}
                type="button"
                onClick={() => {
                  setKarIdx(idx);
                  handleSpeak(k.words);
                  playChime("click");
                }}
                className={`px-2.5 py-1.5 rounded-lg text-xs font-medium border transition-colors ${
                  karIdx === idx
                    ? "bg-[#006A4E] text-white shadow-2xs border-emerald-500"
                    : "bg-[#F8FAFC] border-[var(--vs-border)] text-slate-900 hover:border-emerald-500/40"
                }`}
              >
                {k.name} ({k.sign})
              </button>
            ))}
          </div>
          <div className="bg-[#F8FAFC] border border-[var(--vs-border)] rounded-lg p-3 flex items-center justify-between gap-3">
            <div>
              <div className="text-sm font-semibold text-[#006A4E]">{activeKar.combo}</div>
              <div className="text-xs text-slate-600 mt-0.5">পাঠ্যবইয়ের শব্দ: {activeKar.words}</div>
            </div>
            <button
              type="button"
              onClick={() => handleSpeak(activeKar.words)}
              className="p-2 rounded-lg bg-white/95 shadow-2xs border border-[var(--vs-border)] text-emerald-700"
              aria-label="উচ্চারণ শুনুন"
            >
              <Volume2 className="w-4 h-4" strokeWidth={1.5} />
            </button>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="w-full h-full vs-storybook-canvas border rounded-3xl p-4 sm:p-5 flex flex-col justify-between gap-4 text-slate-900 select-none overflow-y-auto">
      {/* Header */}
      <div className="flex items-center justify-between flex-wrap gap-2 border-b border-[var(--vs-border)] pb-3">
        <div className="flex items-center gap-2.5 min-w-0 max-w-full flex-1">
          <div className="w-8 h-8 rounded-lg bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-emerald-700 shrink-0">
            <BookOpen className="w-4 h-4" strokeWidth={1.5} />
          </div>
          <div className="min-w-0 flex-1">
            <h3 className="text-sm font-semibold tracking-tight text-slate-900">
              ১ম শ্রেণি বাংলা পাঠশালা স্টুডিও (NCTB ২০২৬)
            </h3>
            <p className="text-xs text-slate-600 leading-snug break-words">
              {deck.lesson} — স্লাইড {toBnDigits(currentSlide.id)}/{toBnDigits(deck.totalSlides)}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1 bg-white/95 shadow-2xs p-1 rounded-xl border border-[var(--vs-border)]">
          {[
            { id: "lab", label: "পাঠ ল্যাব", icon: Sparkles },
            { id: "phonics", label: "বর্ণ ও কারচিহ্ন", icon: Layers },
            { id: "dialogue", label: "শব্দ ও সংলাপ", icon: MessageSquare },
          ].map((item) => {
            const Icon = item.icon;
            const active = tab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setTab(item.id as StageTab)}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                  active
                    ? "bg-[#006A4E] text-white shadow-2xs"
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

      {/* Main Content */}
      <div className="flex-1 min-h-0 overflow-y-auto pr-1">
        {tab === "lab" && renderLessonLab()}

        {tab === "phonics" && (
          <div className="space-y-3">
            <div className="flex flex-wrap gap-1.5">
              {[
                { id: "swara", label: "স্বরবর্ণ (অ–ঔ)" },
                { id: "byanjan", label: "ব্যঞ্জনবর্ণ (ক–ঁ)" },
                { id: "kar", label: "১০ কারচিহ্ন" },
                { id: "yukta", label: "১ম শ্রেণির যুক্তবর্ণ" },
              ].map((s) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setPhonicsTab(s.id as PhonicsSubTab)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors ${
                    phonicsTab === s.id
                      ? "bg-emerald-500/20 border-emerald-500 text-[#006A4E]"
                      : "bg-white/95 shadow-2xs border-[var(--vs-border)] text-slate-600 hover:text-slate-900"
                  }`}
                >
                  {s.label}
                </button>
              ))}
            </div>

            {phonicsTab === "swara" && (
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {SWARABORNO_C1.map((s) => (
                  <button
                    key={s.char}
                    type="button"
                    onClick={() => handleSpeak(`${s.char} তে ${s.word}`)}
                    className="bg-white/95 shadow-2xs border border-[var(--vs-border)] hover:border-emerald-500/40 rounded-xl p-2.5 text-left transition-colors"
                  >
                    <div className="text-xl font-bold text-[#006A4E]">{s.char}</div>
                    <div className="text-xs text-slate-900 mt-0.5">{s.word}</div>
                  </button>
                ))}
              </div>
            )}

            {phonicsTab === "byanjan" && (
              <div className="space-y-2">
                {BYANJANBORNO_GROUPS_C1.map((grp) => (
                  <div
                    key={grp.group}
                    className="bg-white/95 shadow-2xs border border-[var(--vs-border)] rounded-xl p-3 space-y-1.5"
                  >
                    <div className="text-xs font-medium text-emerald-700">{grp.group}</div>
                    <div className="flex flex-wrap gap-1.5">
                      {grp.chars.map((c) => (
                        <button
                          key={c}
                          type="button"
                          onClick={() => handleSpeak(c)}
                          className="px-2 py-1 rounded-md bg-[#F8FAFC] border border-[var(--vs-border)] text-xs text-slate-900 hover:border-emerald-500/40"
                        >
                          {c}
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {phonicsTab === "kar" && (
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
                {KARCHIHNO_C1.map((k) => (
                  <button
                    key={k.name}
                    type="button"
                    onClick={() => handleSpeak(`${k.name}, ${k.words}`)}
                    className="bg-white/95 shadow-2xs border border-[var(--vs-border)] hover:border-emerald-500/40 rounded-xl p-2.5 text-left transition-colors"
                  >
                    <div className="text-lg font-bold text-[#006A4E]">{k.sign}</div>
                    <div className="text-xs font-medium text-slate-900">{k.name}</div>
                    <div className="text-[11px] text-slate-600 truncate">{k.combo}</div>
                  </button>
                ))}
              </div>
            )}

            {phonicsTab === "yukta" && (
              <div className="space-y-2">
                <div className="flex flex-wrap gap-1.5">
                  {YUKTABORNO_C1.map((y, idx) => (
                    <button
                      key={y.cluster}
                      type="button"
                      onClick={() => {
                        setYuktaIdx(idx);
                        handleSpeak(y.word);
                      }}
                      className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold border transition-colors ${
                        yuktaIdx === idx
                          ? "bg-[#006A4E] text-white shadow-2xs border-emerald-500"
                          : "bg-white/95 shadow-2xs border-[var(--vs-border)] text-slate-900"
                      }`}
                    >
                      {y.cluster} ({y.word})
                    </button>
                  ))}
                </div>
                <div className="bg-white/95 shadow-2xs border border-[var(--vs-border)] rounded-xl p-3 text-xs space-y-1">
                  <div className="text-[#006A4E] font-semibold text-sm">
                    {YUKTABORNO_C1[yuktaIdx].cluster} = {YUKTABORNO_C1[yuktaIdx].breakdown}
                  </div>
                  <div className="text-slate-900">
                    শব্দ: {YUKTABORNO_C1[yuktaIdx].word} • উৎস: {YUKTABORNO_C1[yuktaIdx].source}
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {tab === "dialogue" && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div className="bg-white/95 shadow-2xs border border-[var(--vs-border)] rounded-xl p-3.5 space-y-2">
              <div className="text-xs font-medium text-emerald-700 flex items-center gap-1.5">
                <ClipboardList className="w-3.5 h-3.5" strokeWidth={1.5} />
                পাঠের মূল শব্দার্থ
              </div>
              <div className="space-y-1.5">
                {vocabList.map((v) => (
                  <button
                    key={v.word}
                    type="button"
                    onClick={() => handleSpeak(`${v.word}। ${v.meaning}`)}
                    className="w-full text-left p-2 rounded-lg bg-[#F8FAFC] border border-[var(--vs-border)] hover:border-emerald-500/40 transition-colors"
                  >
                    <div className="flex items-center justify-between text-xs font-semibold text-[#006A4E]">
                      <span>{v.word}</span>
                      <span className="text-slate-500">{v.syllables.join(" · ")}</span>
                    </div>
                    <div className="text-xs text-slate-600 mt-0.5">{v.meaning}</div>
                  </button>
                ))}
              </div>
            </div>

            <div className="bg-white/95 shadow-2xs border border-[var(--vs-border)] rounded-xl p-3.5 space-y-2">
              <div className="text-xs font-medium text-sky-700 flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5" strokeWidth={1.5} />
                শ্রেণিকক্ষের সংলাপ
              </div>
              <div className="space-y-1.5">
                {dialogueList.map((d, idx) => (
                  <div
                    key={idx}
                    className="p-2 rounded-lg bg-[#F8FAFC] border border-[var(--vs-border)] text-xs space-y-0.5"
                  >
                    <div className="font-semibold text-[#006A4E]">{d.speaker}</div>
                    <div className="text-slate-900">{d.text}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
