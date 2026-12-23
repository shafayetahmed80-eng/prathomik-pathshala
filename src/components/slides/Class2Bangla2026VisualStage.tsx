"use client";

import { useMemo, useState } from "react";
import {
  BookOpen,
  Calendar,
  CheckCircle2,
  ClipboardList,
  Layers,
  MessageSquare,
  ShieldCheck,
  Sparkles,
  Volume2,
} from "lucide-react";
import { toBnDigits } from "@/utils/bnDigits";
import { stopSpeech } from "@/utils/mobileSpeech";
import { playPoemLinesWithSync } from "@/utils/slideSpeechSync";
import type { DomainVisualStageProps } from "./BanglaSahityaVisualStage";

type StageTab = "lab" | "phonics" | "dialogue";
type PhonicsSubTab = "kar" | "fola_reph" | "yuktaborno" | "borno";

const SWARABORNO_C2 = ["অ", "আ", "ই", "ঈ", "উ", "ঊ", "ঋ", "এ", "ঐ", "ও", "ঔ"];
const BYANJANBORNO_SAMPLE_C2 = [
  "ক", "খ", "গ", "ঘ", "ঙ", "চ", "ছ", "জ", "ঝ", "ঞ",
  "ট", "ঠ", "ড", "ঢ", "ণ", "ত", "থ", "দ", "ধ", "ন",
  "প", "ফ", "ব", "ভ", "ম", "য", "র", "ল", "শ", "ষ",
  "স", "হ", "ড়", "ঢ়", "য়", "ৎ", "ং", "ঃ", "ঁ",
];

const KARCHIHNO_C2 = [
  { sign: "া", name: "আ-কার", example: "ক + া = কা (কাক)", word: "কাক" },
  { sign: "ি", name: "ই-কার", example: "ক + ি = কি (কিরণ)", word: "কিরণ" },
  { sign: "ী", name: "ঈ-কার", example: "ক + ী = কী (কীট)", word: "কীট" },
  { sign: "ু", name: "উ-কার", example: "ক + ু = কু (কুসুম)", word: "কুসুম" },
  { sign: "ূ", name: "ঊ-কার", example: "ক + ূ = কূ (কূল)", word: "কূল" },
  { sign: "ৃ", name: "ঋ-কার", example: "ত + ৃ = তৃ (তৃণ)", word: "তৃণ" },
  { sign: "ে", name: "এ-কার", example: "ম + ে = মে (মেলা)", word: "মেলা" },
  { sign: "ৈ", name: "ঐ-কার", example: "ব + ৈ = বৈ (বৈশাখ)", word: "বৈশাখ" },
  { sign: "ো", name: "ও-কার", example: "ন + ো = নো (নোলক)", word: "নোলক" },
  { sign: "ৌ", name: "ঔ-কার", example: "ম + ৌ = মৌ (মৌমাছি)", word: "মৌমাছি" },
];

const FOLA_REPH_C2 = [
  { group: "ব-ফলা (্ব)", items: ["স্ব — স্বাধীন", "দ্ব — দ্বিতীয়", "ত্ব — বন্ধুত্ব"] },
  { group: "ম-ফলা (্ম)", items: ["স্ম — স্মরণ", "দ্ম — পদ্মা", "ত্ম — আত্মীয়"] },
  { group: "য-ফলা (্য)", items: ["ব্য — ব্যয়", "ন্য — ধন্যবাদ", "ত্য — সত্য"] },
  { group: "র-ফলা (্র)", items: ["শ্র — শ্রম", "ম্র — নম্র", "দ্র — ভদ্র"] },
  { group: "রেফ (র্)", items: ["র্চ — মার্চ", "র্ণ — বর্ণ", "র্য — সূর্য"] },
];

const YUKTABORNO_L10 = [
  { cluster: "ল্গ", breakdown: "ল + গ", word: "ফাল্গুন" },
  { cluster: "স্ক", breakdown: "স + ক", word: "স্কুল" },
  { cluster: "ন্ধ", breakdown: "ন + ধ", word: "বন্ধু" },
  { cluster: "ন্দ", breakdown: "ন + দ", word: "পছন্দ" },
  { cluster: "ণ্ট", breakdown: "ণ + ট", word: "ঘণ্টা" },
  { cluster: "স্ত", breakdown: "স + ত", word: "রাস্তা" },
  { cluster: "ন্ন", breakdown: "ন + ন", word: "রান্না" },
  { cluster: "ষ্ক", breakdown: "ষ + ক", word: "পরিষ্কার" },
];

const SIX_SEASONS_C2 = [
  { name: "গ্রীষ্ম", months: "বৈশাখ ও জ্যৈষ্ঠ", notes: "গরম, কালবৈশাখি ও আম-জাম-কাঁঠাল" },
  { name: "বর্ষা", months: "আষাঢ় ও শ্রাবণ", notes: "অঝোর বৃষ্টি, ব্যাঙ ও কদম-দোলনচাঁপা" },
  { name: "শরৎ", months: "ভাদ্র ও আশ্বিন", notes: "নীল আকাশ, সাদা মেঘ ও কাশফুল" },
  { name: "হেমন্ত", months: "কার্তিক ও অগ্রহায়ণ", notes: "সোনালি ধান, নবান্ন ও পিঠা-পায়েস" },
  { name: "শীত", months: "পৌষ ও মাঘ", notes: "কুয়াশা, শাকসবজি ও গাছের পাতা ঝরা" },
  { name: "বসন্ত", months: "ফাল্গুন ও চৈত্র", notes: "নানা ফুল, কোকিলের ডাক — ঋতুর রাজা" },
];

const SAFETY_SIGNS_L9 = [
  { title: "ঝুড়িতে ময়লা ফেলি", detail: "যেখানে সেখানে আবর্জনা না ফেলে নির্দিষ্ট ঝুড়িতে ফেলি" },
  { title: "টয়লেট ব্যবহার করি", detail: "সর্বদা পরিষ্কার-পরিচ্ছন্ন টয়লেট ব্যবহার করি" },
  { title: "হাত ধুই, পরিচ্ছন্ন থাকি", detail: "সাবান ও পরিষ্কার পানি দিয়ে দুই হাত ভালোভাবে ধুই" },
  { title: "জেব্রা ক্রসিংয়ে পারাপার", detail: "রাস্তার সাদা-কালো ডোরাকাটা পথ দেখে রাস্তা পার হই" },
  { title: "মিলেমিশে থাকি", detail: "শ্রেণিকক্ষে ও মাঠে সবার সাথে বন্ধুত্ব বজায় রাখি" },
];

const POEM_META_C2: Record<string, { poet: string; lines: string[] }> = {
  "c2-bangla-l6-ay-dekhe-ja-nach": {
    poet: "কবি সুফিয়া কামাল",
    lines: [
      "গাঙের পানি ছলছলায়",
      "খোকন সোনা কলকলায়",
      "গাঙের ইলিশ মাছ –",
      "বলে ডেকে, খোকন মণি",
      "আয় দেখে যা নাচ।",
    ],
  },
  "c2-bangla-l11-ekusher-gan": {
    poet: "গীতিকার আবদুল গাফফার চৌধুরী",
    lines: [
      "আমার ভাইয়ের রক্তে রাঙানো একুশে ফেব্রুয়ারি",
      "আমি কি ভুলিতে পারি",
      "ছেলেহারা শত মায়ের অশ্রু-গড়া এ ফেব্রুয়ারি",
      "আমি কি ভুলিতে পারি",
      "আমার সোনার দেশের রক্তে রাঙানো ফেব্রুয়ারি",
      "আমি কি ভুলিতে পারি ॥",
    ],
  },
  "c2-bangla-l15-kajer-anondo": {
    poet: "কবি নবকৃষ্ণ ভট্টাচার্য",
    lines: [
      "মৌমাছি — ওই ফুল ফোটে বনে, যাই মধু আহরণে।",
      "ছোটো পাখি — এখন না কবো কথা, আনিয়াছি তৃণলতা, আপনার বাসা আগে বুনি।",
      "পিপীলিকা — শীতের সঞ্চয় চাই, খাদ্য খুঁজিতেছে তাই, ছয় পায়ে পিলপিল চলি।",
    ],
  },
  "c2-bangla-l19-projapoti": {
    poet: "কাজী নজরুল ইসলাম (অংশবিশেষ)",
    lines: [
      "প্রজাপতি! প্রজাপতি! কোথায় পেলে ভাই",
      "এমন রঙিন পাখা —",
      "টুলটুলে বন-ফুলে মধু খাও",
      "সোনালি-রুপালি পরাগ-মাখা।",
    ],
  },
  "c2-bangla-l23-amader-chhoto-nodi": {
    poet: "বিশ্বকবি রবীন্দ্রনাথ ঠাকুর (অংশবিশেষ)",
    lines: [
      "আমাদের ছোটো নদী চলে বাঁকে বাঁকে / বৈশাখ মাসে তার হাঁটুজল থাকে।",
      "পার হয়ে যায় গরু, পার হয় গাড়ি, / দুই ধার উঁচু তার, ঢালু তার পাড়ি।",
      "চিকচিক করে বালি, কোথা নাই কাদা, / এক ধারে কাশবন ফুলে ফুলে সাদা।",
    ],
  },
  "c2-bangla-l26-muktisena": {
    poet: "কবি সুকুমার বড়ুয়া (অংশবিশেষ)",
    lines: [
      "ধন্য সবাই ধন্য",
      "অস্ত্র ধরে যুদ্ধ করে",
      "মাতৃভূমির জন্য।",
    ],
  },
};

const KAJ_TIMELINE_L27 = [
  { year: "১৮৯৯ (২৫শে মে)", desc: "বর্ধমান জেলার চুরুলিয়া গ্রামে কাজী নজরুল ইসলামের জন্ম (ডাকনাম দুখু মিয়া)।" },
  { year: "৮ বছর বয়স", desc: "পিতৃবিয়োগ; লেটো গানের দল ও আসানসোলের রুটির দোকানে কাজ শুরু।" },
  { year: "ময়মনসিংহ ও করাচি", desc: "দারোগার সাথে ময়মনসিংহে পড়াশোনা, প্রথম বিশ্বযুদ্ধে করাচি গমন ও স্বাধীনতার লেখায় জেল।" },
  { year: "১৯৭৬ (২৯শে আগস্ট)", desc: "মৃত্যু এবং ঢাকা বিশ্ববিদ্যালয় কেন্দ্রীয় মসজিদের পাশে সমাধি।" },
];

export default function Class2Bangla2026VisualStage({
  deckId,
  currentSlide,
  deck,
  playChime,
  handleSpeak,
}: DomainVisualStageProps) {
  const [stageTab, setStageTab] = useState<StageTab>("lab");
  const [phonicsSub, setPhonicsSub] = useState<PhonicsSubTab>(
    deckId.includes("l7-karchihno")
      ? "kar"
      : deckId.includes("l12-folachihno") || deckId.includes("l13-reph")
      ? "fola_reph"
      : deckId.includes("l5-abar-pori")
      ? "borno"
      : "yuktaborno"
  );
  const [selectedKarIdx, setSelectedKarIdx] = useState(0);
  const [selectedSeasonIdx, setSelectedSeasonIdx] = useState(0);
  const [selectedSignIdx, setSelectedSignIdx] = useState(0);
  const [chainStep, setChainStep] = useState(1);
  const [selectedVerbIdx, setSelectedVerbIdx] = useState(0);
  const [dalimStep, setDalimStep] = useState(0);
  const [selectedTimelineIdx, setSelectedTimelineIdx] = useState(0);
  const [activePoemLine, setActivePoemLine] = useState(0);
  const [isRecitingPoem, setIsRecitingPoem] = useState(false);

  const poemData = POEM_META_C2[deckId];
  const slide3Text = deck.slides[2]?.content.englishText?.[0] ?? "";
  const slide3Opposites = deck.slides[2]?.content.englishText?.[1] ?? "";
  const vocabList = deck.slides[1]?.content.vocabulary ?? [];
  const dialogueList = deck.slides[3]?.content.dialogue ?? [];

  const extractedClusters = useMemo(() => {
    const raw = slide3Text.includes(":") ? slide3Text.split(":").slice(1).join(":") : slide3Text;
    return raw
      .split("•")
      .map((item) => item.trim())
      .filter(Boolean);
  }, [slide3Text]);

  const activeKar = KARCHIHNO_C2[selectedKarIdx];
  const activeSeason = SIX_SEASONS_C2[selectedSeasonIdx];
  const activeSign = SAFETY_SIGNS_L9[selectedSignIdx];

  const verbPairs = [
    { pronoun: "আমি", verb: "খাই", sentence: "আমি প্রতিদিন পুষ্টিকর খাবার খাই" },
    { pronoun: "তুমি", verb: "পড়ো", sentence: "তুমি মনোযোগ দিয়ে বই পড়ো" },
    { pronoun: "সে", verb: "খেলে", sentence: "সে বিকেলে বন্ধুদের সাথে খেলে" },
    { pronoun: "তুলি", verb: "যায়", sentence: "তুলি মায়ের সাথে ঘর গোছায় ও স্কুলে যায়" },
    { pronoun: "বাবা", verb: "করেন", sentence: "বাবা তপুর সাথে বাজার করেন" },
  ];

  const wordChainItems = [
    { speaker: "শুরু", word: "নদী", line: "মূল শব্দ: নদী" },
    { speaker: "ঝিমিত", word: "নৌকা", line: "নদীর কূলে নৌকা ভাসে।" },
    { speaker: "মিলি", word: "বাড়ি", line: "নৌকায় করে বাড়িতে যাই।" },
    { speaker: "রাফি", word: "পুরনো", line: "বাড়িটা অনেক পুরনো।" },
    { speaker: "তিথি", word: "গল্প", line: "পুরনো দিনের গল্প শুনতে ভালো লাগে।" },
  ];

  const dalimStages = [
    { title: "অচিনপুরের ঘুম", text: "ডালিমকুমার পঙ্খিরাজ ঘোড়ায় চড়ে অচিনপুরে এসে গাছের নিচে ঘুমান; ব্যাঙ্গমা-ব্যাঙ্গমি কঙ্কাবতীর খবর দেয়।" },
    { title: "সাত সাগর তেরো নদী", text: "রাক্ষসপুরীতে সোনার পালঙ্কে কঙ্কাবতী — মাথার কাছে রুপার কাঠি ও পায়ের কাছে সোনার কাঠি অদলবদল করে তাকে জাগান।" },
    { title: "ভ্রমর ও মুক্তি", text: "রাক্ষস এলে পালঙ্কের নিচে টিনের কৌটার ভেতরের ভ্রমর তরবারি দিয়ে কেটে কঙ্কাবতীকে মুক্ত করা হয়।" },
  ];

  return (
    <div className="w-full h-full vs-storybook-canvas border rounded-3xl p-4 sm:p-5 flex flex-col justify-between gap-4 text-slate-900 select-none overflow-y-auto">
      {/* Top Studio Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--vs-border)] pb-3">
        <div className="min-w-0">
          <div className="flex items-center gap-2 text-xs text-[#10b981] font-medium">
            <BookOpen className="w-4 h-4 shrink-0" strokeWidth={1.5} />
            <span className="truncate">
              {deck.grade} • {deck.subject} ({deck.unit})
            </span>
          </div>
          <h3 className="text-sm sm:text-base font-semibold text-slate-900 mt-0.5 truncate">
            {currentSlide.title}
          </h3>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => {
              playChime("click");
              handleSpeak(
                currentSlide.content.englishText?.[0] || currentSlide.title
              );
            }}
            className="h-8 px-3 rounded-lg bg-white/95 shadow-2xs hover:bg-[var(--vs-tint)] border border-[var(--vs-border)] text-xs font-medium text-[#6ee7b7] inline-flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            <Volume2 className="w-3.5 h-3.5" strokeWidth={1.5} />
            <span>পাঠ শুনুন</span>
          </button>
        </div>
      </div>

      {/* Mode Switcher */}
      <div className="flex flex-wrap gap-2">
        {(
          [
            { id: "lab", label: "পাঠ ল্যাব", icon: Sparkles },
            { id: "phonics", label: "বর্ণ, কার ও যুক্তবর্ণ", icon: Layers },
            { id: "dialogue", label: "শব্দার্থ ও সংলাপ", icon: MessageSquare },
          ] as const
        ).map((tab) => {
          const Icon = tab.icon;
          const active = stageTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => {
                playChime("click");
                setStageTab(tab.id);
              }}
              className={`h-8 px-3 rounded-lg text-xs font-medium border inline-flex items-center gap-1.5 transition-colors cursor-pointer ${
                active
                  ? "bg-[var(--vs-tint)] border-[#10b981]/60 text-[#6ee7b7]"
                  : "bg-white/95 shadow-2xs border-[var(--vs-border)] text-slate-600 hover:bg-slate-100 hover:text-slate-900"
              }`}
            >
              <Icon className="w-3.5 h-3.5" strokeWidth={1.5} />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* TAB 1: CONTEXTUAL INTERACTIVE LESSON LAB */}
      {stageTab === "lab" && (
        <div className="flex-1 flex flex-col gap-3">
          {/* Poem Lessons */}
          {poemData ? (
            <div className="bg-white/95 shadow-2xs border border-[var(--vs-border)] rounded-xl p-4 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-medium text-[#6ee7b7]">
                  আবৃত্তি বোর্ড — {poemData.poet}
                </span>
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
                    playPoemLinesWithSync(poemData.lines, {
                      onStart: () => setIsRecitingPoem(true),
                      onLineChange: (idx) => setActivePoemLine(idx),
                      onEnd: () => setIsRecitingPoem(false),
                      onError: () => setIsRecitingPoem(false),
                      onCancel: () => setIsRecitingPoem(false),
                    });
                  }}
                  aria-pressed={isRecitingPoem}
                  className={`h-8 px-3 rounded-md border text-xs font-medium transition-colors cursor-pointer ${
                    isRecitingPoem
                      ? "bg-[#006A4E] border-[#00563F] text-white"
                      : "bg-[var(--vs-tint)] border-[var(--vs-border)] text-slate-900 hover:border-[#10b981]/60"
                  }`}
                >
                  {isRecitingPoem ? "আবৃত্তি থামান" : "পুরো কবিতা শুনুন"}
                </button>
              </div>
              <div className="space-y-1.5 bg-[#F8FAFC] border border-[var(--vs-border)] rounded-lg p-3">
                {poemData.lines.map((line, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => {
                      setIsRecitingPoem(false);
                      setActivePoemLine(i);
                      handleSpeak(line);
                    }}
                    className={`w-full text-left px-2.5 py-1.5 rounded-lg text-sm leading-relaxed transition-colors cursor-pointer ${
                      activePoemLine === i
                        ? "bg-emerald-500/15 text-emerald-950 border border-emerald-500/30 font-semibold"
                        : "text-slate-900 hover:bg-white"
                    }`}
                  >
                    {line}
                  </button>
                ))}
              </div>
            </div>
          ) : deckId.includes("l3-amar-bari") ? (
            <div className="bg-white/95 shadow-2xs border border-[var(--vs-border)] rounded-xl p-4 space-y-3">
              <div className="text-xs font-medium text-[#6ee7b7]">
                কর্তা অনুযায়ী ক্রিয়াপদ অনুশীলন (পাঠ ৩)
              </div>
              <div className="flex flex-wrap gap-2">
                {verbPairs.map((pair, idx) => (
                  <button
                    key={pair.pronoun}
                    type="button"
                    onClick={() => {
                      playChime("click");
                      setSelectedVerbIdx(idx);
                      handleSpeak(pair.sentence);
                    }}
                    className={`h-8 px-3 rounded-lg text-xs font-medium border transition-colors cursor-pointer ${
                      selectedVerbIdx === idx
                        ? "bg-[var(--vs-tint)] border-[#10b981]/60 text-[#6ee7b7]"
                        : "bg-[#F8FAFC] border-[var(--vs-border)] text-slate-600"
                    }`}
                  >
                    {pair.pronoun} → {pair.verb}
                  </button>
                ))}
              </div>
              <div className="bg-[#F8FAFC] border border-[var(--vs-border)] rounded-lg p-3 text-sm text-slate-900">
                {verbPairs[selectedVerbIdx].sentence}
              </div>
            </div>
          ) : deckId.includes("l4-dalimkumar") ? (
            <div className="bg-white/95 shadow-2xs border border-[var(--vs-border)] rounded-xl p-4 space-y-3">
              <div className="text-xs font-medium text-[#6ee7b7]">
                ডালিমকুমার ও কঙ্কাবতী — ৩ ধাপে গল্প (পাঠ ৪)
              </div>
              <div className="flex flex-wrap gap-2">
                {dalimStages.map((st, idx) => (
                  <button
                    key={st.title}
                    type="button"
                    onClick={() => {
                      playChime("click");
                      setDalimStep(idx);
                    }}
                    className={`h-8 px-3 rounded-lg text-xs font-medium border transition-colors cursor-pointer ${
                      dalimStep === idx
                        ? "bg-[var(--vs-tint)] border-[#10b981]/60 text-[#6ee7b7]"
                        : "bg-[#F8FAFC] border-[var(--vs-border)] text-slate-600"
                    }`}
                  >
                    {toBnDigits(idx + 1)}. {st.title}
                  </button>
                ))}
              </div>
              <div className="bg-[#F8FAFC] border border-[var(--vs-border)] rounded-lg p-3 text-sm leading-relaxed text-slate-900">
                {dalimStages[dalimStep].text}
              </div>
            </div>
          ) : deckId.includes("l9-dekhe-bujhe") ? (
            <div className="bg-white/95 shadow-2xs border border-[var(--vs-border)] rounded-xl p-4 space-y-3">
              <div className="flex items-center gap-2 text-xs font-medium text-[#6ee7b7]">
                <ShieldCheck className="w-4 h-4" strokeWidth={1.5} />
                <span>৫টি ভালো অভ্যাস ও সড়ক নিরাপত্তা চিহ্ন (পাঠ ৯)</span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {SAFETY_SIGNS_L9.map((item, idx) => (
                  <button
                    key={item.title}
                    type="button"
                    onClick={() => {
                      playChime("click");
                      setSelectedSignIdx(idx);
                      handleSpeak(`${item.title}. ${item.detail}`);
                    }}
                    className={`h-8 px-2.5 rounded-lg text-xs border transition-colors cursor-pointer ${
                      selectedSignIdx === idx
                        ? "bg-[var(--vs-tint)] border-[#10b981]/60 text-[#6ee7b7]"
                        : "bg-[#F8FAFC] border-[var(--vs-border)] text-slate-600"
                    }`}
                  >
                    {toBnDigits(idx + 1)}. {item.title}
                  </button>
                ))}
              </div>
              <div className="bg-[#F8FAFC] border border-[var(--vs-border)] rounded-lg p-3 text-sm text-slate-900">
                {activeSign.detail}
              </div>
            </div>
          ) : deckId.includes("l21-chhoy-ritu") ? (
            <div className="bg-white/95 shadow-2xs border border-[var(--vs-border)] rounded-xl p-4 space-y-3">
              <div className="flex items-center gap-2 text-xs font-medium text-[#6ee7b7]">
                <Calendar className="w-4 h-4" strokeWidth={1.5} />
                <span>বাংলাদেশের ৬ ঋতু ও ১২ বাংলা মাস চক্র (পাঠ ২১)</span>
              </div>
              <div className="grid grid-cols-3 sm:grid-cols-6 gap-1.5">
                {SIX_SEASONS_C2.map((s, idx) => (
                  <button
                    key={s.name}
                    type="button"
                    onClick={() => {
                      playChime("click");
                      setSelectedSeasonIdx(idx);
                      handleSpeak(`${s.name} কাল, মাস ${s.months}, বৈশিষ্ট্য ${s.notes}`);
                    }}
                    className={`py-2 px-2 rounded-lg text-xs font-medium border transition-colors cursor-pointer ${
                      selectedSeasonIdx === idx
                        ? "bg-[var(--vs-tint)] border-[#10b981]/60 text-[#6ee7b7]"
                        : "bg-[#F8FAFC] border-[var(--vs-border)] text-slate-600"
                    }`}
                  >
                    {s.name}
                  </button>
                ))}
              </div>
              <div className="bg-[#F8FAFC] border border-[var(--vs-border)] rounded-lg p-3 space-y-1">
                <div className="text-xs font-semibold text-[#6ee7b7]">
                  {activeSeason.name} কাল • মাস: {activeSeason.months}
                </div>
                <p className="text-sm text-slate-900">{activeSeason.notes}</p>
              </div>
            </div>
          ) : deckId.includes("l27-dukhu-miyar") ? (
            <div className="bg-white/95 shadow-2xs border border-[var(--vs-border)] rounded-xl p-4 space-y-3">
              <div className="text-xs font-medium text-[#6ee7b7]">
                জাতীয় কবি কাজী নজরুল ইসলাম (দুখু মিয়া) — জীবনপঞ্জি (পাঠ ২৭)
              </div>
              <div className="flex flex-wrap gap-1.5">
                {KAJ_TIMELINE_L27.map((node, idx) => (
                  <button
                    key={node.year}
                    type="button"
                    onClick={() => {
                      playChime("click");
                      setSelectedTimelineIdx(idx);
                      handleSpeak(`${node.year}: ${node.desc}`);
                    }}
                    className={`h-8 px-2.5 rounded-lg text-xs border transition-colors cursor-pointer tabular-nums ${
                      selectedTimelineIdx === idx
                        ? "bg-[var(--vs-tint)] border-[#10b981]/60 text-[#6ee7b7]"
                        : "bg-[#F8FAFC] border-[var(--vs-border)] text-slate-600"
                    }`}
                  >
                    {node.year}
                  </button>
                ))}
              </div>
              <div className="bg-[#F8FAFC] border border-[var(--vs-border)] rounded-lg p-3 text-sm text-slate-900">
                {KAJ_TIMELINE_L27[selectedTimelineIdx].desc}
              </div>
            </div>
          ) : deckId.includes("l29-bakyo-niye-khela") ? (
            <div className="bg-white/95 shadow-2xs border border-[var(--vs-border)] rounded-xl p-4 space-y-3">
              <div className="text-xs font-medium text-[#6ee7b7]">
                শব্দ-শিকল ও বাক্য খেলা (পাঠ ২৯)
              </div>
              <div className="flex flex-wrap gap-1.5">
                {wordChainItems.map((item, idx) => (
                  <button
                    key={item.word}
                    type="button"
                    onClick={() => {
                      playChime("click");
                      setChainStep(idx);
                      handleSpeak(item.line);
                    }}
                    className={`h-8 px-2.5 rounded-lg text-xs border transition-colors cursor-pointer ${
                      chainStep === idx
                        ? "bg-[var(--vs-tint)] border-[#10b981]/60 text-[#6ee7b7]"
                        : "bg-[#F8FAFC] border-[var(--vs-border)] text-slate-600"
                    }`}
                  >
                    {item.speaker}: {item.word}
                  </button>
                ))}
              </div>
              <div className="bg-[#F8FAFC] border border-[var(--vs-border)] rounded-lg p-3 text-sm text-slate-900">
                {wordChainItems[chainStep].line}
              </div>
            </div>
          ) : null}

          {/* Always Show Current Slide's Verified Text Cards */}
          <div className="bg-white/95 shadow-2xs border border-[var(--vs-border)] rounded-xl p-4 space-y-2.5">
            <div className="flex items-center justify-between text-xs text-slate-600">
              <span>স্লাইড সারসংক্ষেপ ({toBnDigits(currentSlide.id)} / {toBnDigits(deck.totalSlides)})</span>
              <span className="text-[#6ee7b7]">{currentSlide.phase}</span>
            </div>
            <div className="space-y-2">
              {(currentSlide.content.englishText ?? []).map((line, i) => (
                <div
                  key={i}
                  className="bg-[#F8FAFC] border border-[var(--vs-border)] rounded-lg px-3 py-2 text-xs sm:text-sm text-slate-900 leading-relaxed flex items-start gap-2"
                >
                  <CheckCircle2
                    className="w-4 h-4 text-[#10b981] shrink-0 mt-0.5"
                    strokeWidth={1.5}
                  />
                  <span>{line}</span>
                </div>
              ))}
            </div>
            {currentSlide.content.banglaExplanation && (
              <p className="text-xs text-slate-600 leading-relaxed pt-1 border-t border-[var(--vs-border)]">
                {currentSlide.content.banglaExplanation}
              </p>
            )}
          </div>
        </div>
      )}

      {/* TAB 2: PHONICS / KAR / FOLA / REPH / YUKTABORNO / BORNOMALA */}
      {stageTab === "phonics" && (
        <div className="flex-1 flex flex-col gap-3">
          <div className="flex flex-wrap gap-1.5">
            {(
              [
                { id: "kar", label: "১০ কারচিহ্ন (পাঠ ৭)" },
                { id: "fola_reph", label: "৪ ফলা ও রেফ (পাঠ ১২–১৩)" },
                { id: "yuktaborno", label: "যুক্তবর্ণ (পাঠ ১০ ও আজকের পাঠ)" },
                { id: "borno", label: "৫০ বর্ণমালা (পাঠ ৫)" },
              ] as const
            ).map((sub) => (
              <button
                key={sub.id}
                type="button"
                onClick={() => {
                  playChime("click");
                  setPhonicsSub(sub.id);
                }}
                className={`h-8 px-2.5 rounded-lg text-xs border transition-colors cursor-pointer ${
                  phonicsSub === sub.id
                    ? "bg-[var(--vs-tint)] border-[#10b981]/60 text-[#6ee7b7]"
                    : "bg-white/95 shadow-2xs border-[var(--vs-border)] text-slate-600"
                }`}
              >
                {sub.label}
              </button>
            ))}
          </div>

          {phonicsSub === "kar" && (
            <div className="bg-white/95 shadow-2xs border border-[var(--vs-border)] rounded-xl p-4 space-y-3">
              <div className="grid grid-cols-5 sm:grid-cols-10 gap-1.5">
                {KARCHIHNO_C2.map((k, idx) => (
                  <button
                    key={k.name}
                    type="button"
                    onClick={() => {
                      playChime("click");
                      setSelectedKarIdx(idx);
                      handleSpeak(`${k.name} দিয়ে ${k.word}`);
                    }}
                    className={`h-10 rounded-lg text-sm font-semibold border transition-colors cursor-pointer ${
                      selectedKarIdx === idx
                        ? "bg-[var(--vs-tint)] border-[#10b981]/70 text-[#6ee7b7]"
                        : "bg-[#F8FAFC] border-[var(--vs-border)] text-slate-900"
                    }`}
                  >
                    {k.sign}
                  </button>
                ))}
              </div>
              <div className="bg-[#F8FAFC] border border-[var(--vs-border)] rounded-lg p-3 flex flex-wrap items-center justify-between gap-2">
                <div>
                  <div className="text-xs text-[#6ee7b7] font-medium">
                    {activeKar.name}
                  </div>
                  <div className="text-sm text-slate-900 mt-0.5">
                    {activeKar.example}
                  </div>
                </div>
                <span className="px-2.5 py-1 rounded-md bg-[var(--vs-tint)] border border-[var(--vs-border)] text-xs font-semibold text-slate-900">
                  উদাহরণ: {activeKar.word}
                </span>
              </div>
            </div>
          )}

          {phonicsSub === "fola_reph" && (
            <div className="bg-white/95 shadow-2xs border border-[var(--vs-border)] rounded-xl p-4 space-y-2.5">
              {FOLA_REPH_C2.map((group) => (
                <div
                  key={group.group}
                  className="bg-[#F8FAFC] border border-[var(--vs-border)] rounded-lg p-2.5 flex flex-wrap items-center justify-between gap-2"
                >
                  <span className="text-xs font-semibold text-[#6ee7b7]">
                    {group.group}
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {group.items.map((ex) => (
                      <button
                        key={ex}
                        type="button"
                        onClick={() => {
                          playChime("click");
                          handleSpeak(ex);
                        }}
                        className="px-2 py-1 rounded bg-white/95 shadow-2xs border border-[var(--vs-border)] text-xs text-slate-900 hover:border-[#10b981]/50 transition-colors cursor-pointer"
                      >
                        {ex}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}

          {phonicsSub === "yuktaborno" && (
            <div className="bg-white/95 shadow-2xs border border-[var(--vs-border)] rounded-xl p-4 space-y-3">
              <div>
                <div className="text-xs font-medium text-[#6ee7b7] mb-2">
                  পাঠ ১০-এর ৮টি মূল যুক্তবর্ণ
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {YUKTABORNO_L10.map((y) => (
                    <button
                      key={y.cluster}
                      type="button"
                      onClick={() => {
                        playChime("click");
                        handleSpeak(`${y.cluster} সমান ${y.breakdown}, শব্দ ${y.word}`);
                      }}
                      className="p-2 rounded-lg bg-[#F8FAFC] border border-[var(--vs-border)] hover:border-[#10b981]/50 text-left transition-colors cursor-pointer"
                    >
                      <div className="text-sm font-semibold text-[#6ee7b7]">{y.cluster}</div>
                      <div className="text-[11px] text-slate-600">{y.breakdown}</div>
                      <div className="text-xs text-slate-900 mt-0.5">{y.word}</div>
                    </button>
                  ))}
                </div>
              </div>

              {extractedClusters.length > 0 && (
                <div className="pt-2 border-t border-[var(--vs-border)] space-y-1.5">
                  <div className="text-xs font-medium text-slate-600">
                    এই পাঠের বিশেষ ভাষা ও বিপরীত শব্দ
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {extractedClusters.map((c, idx) => (
                      <span
                        key={idx}
                        className="px-2.5 py-1 rounded-md bg-[#F8FAFC] border border-[var(--vs-border)] text-xs text-slate-900"
                      >
                        {c}
                      </span>
                    ))}
                  </div>
                  {slide3Opposites && (
                    <p className="text-xs text-slate-600 pt-1">{slide3Opposites}</p>
                  )}
                </div>
              )}
            </div>
          )}

          {phonicsSub === "borno" && (
            <div className="bg-white/95 shadow-2xs border border-[var(--vs-border)] rounded-xl p-4 space-y-3">
              <div>
                <div className="text-xs font-medium text-[#6ee7b7] mb-1.5">
                  ১১টি স্বরবর্ণ (অ – ঔ)
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {SWARABORNO_C2.map((ch) => (
                    <button
                      key={ch}
                      type="button"
                      onClick={() => {
                        playChime("click");
                        handleSpeak(ch);
                      }}
                      className="w-8 h-8 rounded-md bg-[#F8FAFC] border border-[var(--vs-border)] text-sm font-semibold text-slate-900 hover:border-[#10b981]/60 transition-colors cursor-pointer"
                    >
                      {ch}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <div className="text-xs font-medium text-[#6ee7b7] mb-1.5">
                  ৩৯টি ব্যঞ্জনবর্ণ (ক – ঁ)
                </div>
                <div className="flex flex-wrap gap-1">
                  {BYANJANBORNO_SAMPLE_C2.map((ch) => (
                    <button
                      key={ch}
                      type="button"
                      onClick={() => {
                        playChime("click");
                        handleSpeak(ch);
                      }}
                      className="w-7 h-7 rounded bg-[#F8FAFC] border border-[var(--vs-border)] text-xs font-medium text-slate-900 hover:border-[#10b981]/60 transition-colors cursor-pointer"
                    >
                      {ch}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* TAB 3: KEY VOCABULARY & DIALOGUE */}
      {stageTab === "dialogue" && (
        <div className="flex-1 flex flex-col gap-3">
          {vocabList.length > 0 && (
            <div className="bg-white/95 shadow-2xs border border-[var(--vs-border)] rounded-xl p-4 space-y-2">
              <div className="flex items-center gap-1.5 text-xs font-medium text-[#6ee7b7]">
                <ClipboardList className="w-3.5 h-3.5" strokeWidth={1.5} />
                <span>পাঠের মূল শব্দার্থ ({toBnDigits(vocabList.length)}টি)</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {vocabList.map((v) => (
                  <button
                    key={v.word}
                    type="button"
                    onClick={() => {
                      playChime("click");
                      handleSpeak(`${v.word} অর্থ ${v.meaning}`);
                    }}
                    className="p-2.5 rounded-lg bg-[#F8FAFC] border border-[var(--vs-border)] hover:border-[#10b981]/50 text-left transition-colors cursor-pointer"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-semibold text-[#6ee7b7]">
                        {v.word}
                      </span>
                      <span className="text-[11px] text-slate-500">
                        {v.syllables.join(" · ")}
                      </span>
                    </div>
                    <p className="text-xs text-slate-900 mt-1">{v.meaning}</p>
                  </button>
                ))}
              </div>
            </div>
          )}

          {dialogueList.length > 0 && (
            <div className="bg-white/95 shadow-2xs border border-[var(--vs-border)] rounded-xl p-4 space-y-2">
              <div className="text-xs font-medium text-slate-600">
                চরিত্র সংলাপ ও ভূমিকাভিনয়
              </div>
              <div className="space-y-2">
                {dialogueList.map((d, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => {
                      playChime("click");
                      handleSpeak(`${d.speaker} বলেছেন: ${d.text}`);
                    }}
                    className="w-full text-left p-2.5 rounded-lg bg-[#F8FAFC] border border-[var(--vs-border)] hover:border-[#10b981]/50 transition-colors cursor-pointer"
                  >
                    <span className="text-xs font-semibold text-[#6ee7b7]">
                      {d.speaker}:{" "}
                    </span>
                    <span className="text-xs sm:text-sm text-slate-900">
                      {d.text}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
