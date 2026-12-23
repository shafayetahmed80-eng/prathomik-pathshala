"use client";

import { useMemo, useState } from "react";
import { BookOpen, Layers, MessageSquare, Sparkles, Volume2 } from "lucide-react";
import { toBnDigits } from "@/utils/bnDigits";
import { stopSpeech } from "@/utils/mobileSpeech";
import { playPoemLinesWithSync } from "@/utils/slideSpeechSync";
import type { DomainVisualStageProps } from "./BanglaSahityaVisualStage";

type StageTab = "lab" | "yuktaborno" | "dialogue";

interface ParsedYuktaborno {
  cluster: string;
  breakdown: string;
  word: string;
}

interface ParsedOpposite {
  word: string;
  opposite: string;
}

const LETTER_SIX_PARTS = [
  { num: "১", title: "তারিখ ও স্থান", sample: "ঢাকা, ১০ মে ২০২৬", detail: "চিঠির ওপরের ডান কোণে যে স্থান থেকে লেখা হচ্ছে তার নাম ও তারিখ।" },
  { num: "২", title: "সম্ভাষণ", sample: "প্রিয় বন্ধু রাফি,", detail: "বাম পাশে সম্পর্ক অনুযায়ী আদর বা শ্রদ্ধার সম্বোধন ও কমা (, )।" },
  { num: "৩", title: "মূল বক্তব্য", sample: "আশা করি ভালো আছো...", detail: "চিঠির আসল কথা সুন্দর ও গুছিয়ে সহজ ভাষায় লেখা।" },
  { num: "৪", title: "বিদায় সম্ভাষণ", sample: "ইতি, তোমার প্রিয় বন্ধু", detail: "মূল অংশের শেষে বামে বা ডানে ভদ্রতামূলক বিদায় কথা।" },
  { num: "৫", title: "প্রেরকের নাম", sample: "তুলি", detail: "যে চিঠি লিখছে তার নাম ও স্বাক্ষর।" },
  { num: "৬", title: "খাম ও ডাকটিকিট", sample: "বামে প্রেরক • ডানে প্রাপক", detail: "খামের ওপরে ডান কোণে ডাকটিকিট, বামে প্রেরক ও ডানে প্রাপকের ঠিকানা।" },
];

const BACON_PAIRS = [
  { singular: "বইটি", plural: "বইগুলো", rule: "‘টি’ একবচন এবং ‘গুলো’ বহুবচন বোঝায়।" },
  { singular: "গাছ", plural: "গাছগুলো / গাছপালা", rule: "বহুবচন করতে ‘গুলো’ বা ‘পালা’ যুক্ত হয়।" },
  { singular: "পাখি", plural: "পাখিসব / পাখিগুলো", rule: "প্রাণী ও পাখির বহুবচনে ‘সব’ বা ‘গুলো’ বসে।" },
  { singular: "মানুষ", plural: "মানুষেরা", rule: "মানুষ শব্দের সাথে ‘এরা’ যুক্ত করে বহুবচন হয়।" },
  { singular: "পাতাটি", plural: "পাতারা / পাতাগুলো", rule: "একটি বোঝালে পাতাটি, অনেক বোঝালে পাতাগুলো।" },
];

const MARTYR_TIMELINE = [
  {
    era: "১৮৩১ • ব্রিটিশবিরোধী",
    title: "বাঁশের কেল্লা ও বিপ্লবী আন্দোলন",
    heroes: "শহিদ তিতুমীর, মাস্টারদা সূর্য সেন ও প্রীতিলতা ওয়াদ্দেদার",
    detail: "নারিকেলবাড়িয়ার বাঁশের কেল্লায় তিতুমীর এবং চট্টগ্রামে ইউরোপিয়ান ক্লাব আক্রমণে অগ্নিকন্যা প্রীতিলতা আত্মাহুতি দেন।",
  },
  {
    era: "১৯৫২ • ভাষা আন্দোলন",
    title: "মাতৃভাষা বাংলার মর্যাদা রক্ষা",
    heroes: "সালাম, বরকত, রফিক, জব্বার প্রমুখ",
    detail: "২১শে ফেব্রুয়ারি বাংলাকে রাষ্ট্রভাষা করার দাবিতে বুকের রক্ত দিয়ে মায়ের ভাষার সম্মান রক্ষা করেন।",
  },
  {
    era: "১৯৬৯ • গণ-অভ্যুত্থান",
    title: "স্বৈরশাসনবিরোধী গণজাগরণ",
    heroes: "আসাদ, কিশোর মতিউর, সার্জেন্ট জহুরুল হক, ড. শামসুজ্জোহা ও মা আনোয়ারা বেগম",
    detail: "রাজশাহী বিশ্ববিদ্যালয়ের শিক্ষক ড. মুহম্মদ শামসুজ্জোহা ছাত্রদের বাঁচাতে গিয়ে বুক পেতে প্রাণ দেন।",
  },
  {
    era: "১৯৭১ • মহান মুক্তিযুদ্ধ",
    title: "স্বাধীন বাংলাদেশের অভ্যুদয়",
    heroes: "৩০ লক্ষ শহিদ, ৭ জন বীরশ্রেষ্ঠ ও অগণিত মুক্তিযোদ্ধা",
    detail: "দীর্ঘ নয় মাসের রক্তক্ষয়ী যুদ্ধ ও বীরত্বের বিনিময়ে আমাদের প্রিয় স্বাধীন বাংলাদেশ জন্ম নেয়।",
  },
  {
    era: "১৯৯০ • স্বৈরাচার পতন",
    title: "গণতন্ত্র পুনরুদ্ধারের সংগ্রাম",
    heroes: "শহিদ নূর হোসেন, ডা. শামসুল আলম খান মিলন ও নাজির উদ্দিন জেহাদ",
    detail: "‘গণতন্ত্র মুক্তি পাক’ বুকে-পিঠে লিখে রাজপথে প্রাণ দেন নূর হোসেন।",
  },
  {
    era: "২০২৪ • বৈষম্যবিরোধী অভ্যুত্থান",
    title: "বৈষম্যহীন ও ন্যায্য বাংলাদেশের প্রত্যয়",
    heroes: "শহিদ আবু সাঈদ, মীর মাহফুজুর রহমান মুগ্ধ ও ওয়াসিম আকরাম",
    detail: "রংপুরে আবু সাঈদ, ঢাকায় পানি বিতরণকালে মীর মুগ্ধ ও চট্টগ্রামে ওয়াসিম আকরামসহ বীরেরা প্রাণ উৎসর্গ করেন।",
  },
];

const POSTER_SLOGANS = [
  {
    text: "বেশি বেশি গাছ লাগাই",
    sub: "একটি গাছ মানে হাজার প্রাণের আশ্রয়",
    bg: "from-emerald-100 to-teal-100",
    accent: "text-[#006A4E]",
    emoji: "🌳",
  },
  {
    text: "পাখির জন্য নিরাপদ পৃথিবী গড়ি",
    sub: "কাটা গাছ নয়—সবুজ ডালে পাখির বাসা হোক নিরাপদ",
    bg: "from-sky-100 to-indigo-100",
    accent: "text-sky-800",
    emoji: "🐦",
  },
  {
    text: "পরিবেশ সুন্দর রাখি",
    sub: "নির্দিষ্ট স্থানে ময়লা ফেলি, শব্দদূষণ বন্ধ করি",
    bg: "from-amber-100 to-orange-100",
    accent: "text-amber-800",
    emoji: "🌻",
  },
  {
    text: "গাছ বাঁচলে মানুষ বাঁচবে",
    sub: "অক্সিজেন, ছায়া ও প্রাণের স্পন্দনে সবুজ বাঁচাই",
    bg: "from-lime-100 to-emerald-100",
    accent: "text-emerald-800",
    emoji: "🌿",
  },
];

function parseYuktabornoLine(line?: string): ParsedYuktaborno[] {
  if (!line) return [];
  const raw = line.replace(/^যুক্তবর্ণ বিশ্লেষণ:\s*/, "");
  return raw
    .split("•")
    .map((part) => part.trim())
    .map((part) => {
      const m = part.match(/^(.+?)\s*\((.+?)\)\s*→\s*(.+)$/);
      if (!m) return null;
      return {
        cluster: m[1].trim(),
        breakdown: m[2].trim(),
        word: m[3].trim(),
      };
    })
    .filter((item): item is ParsedYuktaborno => item !== null);
}

function parseOppositesLine(line?: string): ParsedOpposite[] {
  if (!line) return [];
  const raw = line.replace(/^বিপরীত শব্দ:\s*/, "");
  return raw
    .split("•")
    .map((part) => part.trim())
    .map((part) => {
      const m = part.match(/^(.+?)\s*↔\s*(.+)$/);
      if (!m) return null;
      return { word: m[1].trim(), opposite: m[2].trim() };
    })
    .filter((item): item is ParsedOpposite => item !== null);
}

export default function Class5Bangla2026VisualStage({
  deckId,
  slideId,
  deck,
  playChime,
  handleSpeak,
  isFullTheater = false,
}: DomainVisualStageProps) {
  const defaultTabForSlide: StageTab =
    slideId === 3 ? "yuktaborno" : slideId === 4 ? "dialogue" : "lab";

  const [tabOverride, setTabOverride] = useState<{ context: string; tab: StageTab } | null>(null);
  const currentContext = `${deckId}:${slideId}`;
  const activeTab: StageTab =
    tabOverride && tabOverride.context === currentContext ? tabOverride.tab : defaultTabForSlide;

  const [selectedWordIdx, setSelectedWordIdx] = useState(0);
  const [selectedYuktIdx, setSelectedYuktIdx] = useState(0);
  const [selectedPoemLineIdx, setSelectedPoemLineIdx] = useState(0);
  const [isRecitingPoem, setIsRecitingPoem] = useState(false);
  const [letterPartIdx, setLetterPartIdx] = useState(0);
  const [showEnvelope, setShowEnvelope] = useState(false);
  const [pluralSelectedIdx, setPluralSelectedIdx] = useState(0);
  const [pluralFlipped, setPluralFlipped] = useState(false);
  const [eraIdx, setEraIdx] = useState(0);
  const [mediaType, setMediaType] = useState<"poster" | "placard">("poster");
  const [sloganIdx, setSloganIdx] = useState(0);

  const slide1Phase = deck.slides[0]?.phase || "";
  const isPoem = slide1Phase.includes("কবিতা") || slide1Phase.includes("ছড়া");

  const vocabList = useMemo(
    () => deck.slides[1]?.content?.vocabulary || [],
    [deck.slides]
  );

  const poemLines = useMemo(() => {
    const rawLines = deck.slides[1]?.content?.englishText || [];
    return rawLines
      .flatMap((block) => block.split("/").map((line) => line.trim()))
      .filter((line) => line.length > 0);
  }, [deck.slides]);

  const yuktList = useMemo(
    () => parseYuktabornoLine(deck.slides[2]?.content?.englishText?.[0]),
    [deck.slides]
  );

  const oppList = useMemo(
    () => parseOppositesLine(deck.slides[2]?.content?.englishText?.[1]),
    [deck.slides]
  );

  const dialogueList = useMemo(
    () => deck.slides[3]?.content?.dialogue || [],
    [deck.slides]
  );

  const activeWord = vocabList[selectedWordIdx % Math.max(1, vocabList.length)];
  const activeYukt = yuktList[selectedYuktIdx % Math.max(1, yuktList.length)];
  const activePoemLine = poemLines[selectedPoemLineIdx % Math.max(1, poemLines.length)] || "";
  const activeLetterPart = LETTER_SIX_PARTS[letterPartIdx % LETTER_SIX_PARTS.length];
  const activeBacon = BACON_PAIRS[pluralSelectedIdx % BACON_PAIRS.length];
  const activeEra = MARTYR_TIMELINE[eraIdx % MARTYR_TIMELINE.length];
  const activeSlogan = POSTER_SLOGANS[sloganIdx % POSTER_SLOGANS.length];

  const selectTab = (tab: StageTab) => {
    setTabOverride({ context: currentContext, tab });
    playChime("click");
  };

  const renderPrimaryLab = () => {
    // 1. পাঠ ৪: পত্র লিখি — পত্রের ৬ অংশ + খাম প্রদর্শক
    if (deckId === "c5-bangla-l04-potro-likhi") {
      return (
        <div className="flex-1 flex flex-col justify-between gap-2.5">
          <div className="flex items-center justify-between gap-2">
            <span className="text-[11px] font-bold text-amber-800">
              ব্যক্তিগত চিঠির ৬ অংশ ও খাম লেখার নিয়ম
            </span>
            <button
              type="button"
              onClick={() => {
                setShowEnvelope((prev) => !prev);
                playChime("click");
              }}
              className="px-2.5 py-1 rounded-lg bg-amber-500/20 border border-amber-400/50 text-amber-900 text-[11px] font-bold cursor-pointer hover:bg-amber-500/30"
            >
              {showEnvelope ? "পত্রের ৬ অংশ দেখো" : "✉️ খাম ও ডাকটিকিট দেখো"}
            </button>
          </div>

          {showEnvelope ? (
            <div className="p-3 rounded-2xl bg-white/95 shadow-2xs border border-amber-500/30 flex flex-col gap-2">
              <svg viewBox="0 0 360 155" className="w-full h-auto max-h-[155px]" role="img" aria-label="চিঠির খামের নমুনা: বামে প্রেরক ও ডানে প্রাপক">
                <rect x="6" y="6" width="348" height="143" rx="12" fill="#1e293b" stroke="#fbbf24" strokeWidth="2" />
                <line x1="180" y1="20" x2="180" y2="136" stroke="#475569" strokeWidth="1.5" strokeDasharray="4 4" />
                <rect x="296" y="16" width="44" height="32" rx="4" fill="#065f46" stroke="#34d399" strokeWidth="1.5" />
                <text x="318" y="36" textAnchor="middle" fill="#ecfdf5" fontSize="9" fontWeight="700">ডাকটিকিট</text>
                <text x="24" y="34" fill="#fbbf24" fontSize="11" fontWeight="700">প্রেরক (বাম পাশে):</text>
                <text x="24" y="56" fill="#f8fafc" fontSize="11">তুলি, ৫ম শ্রেণি</text>
                <text x="24" y="75" fill="#cbd5e1" fontSize="10">সবুজপুর, ঢাকা-১২০৫</text>
                <text x="196" y="68" fill="#34d399" fontSize="11" fontWeight="700">প্রাপক (ডান পাশে):</text>
                <text x="196" y="88" fill="#f8fafc" fontSize="11">প্রিয় বন্ধু রাফি</text>
                <text x="196" y="106" fill="#cbd5e1" fontSize="10">কলেজ রোড, রাজশাহী-৬০০০</text>
              </svg>
              <p className="text-[11px] text-emerald-900 text-center">
                মনে রেখো: খামের বাম পাশে প্রেরক, ডান পাশে প্রাপক ও ওপরের ডান কোণে ডাকটিকিট!
              </p>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-3 gap-1.5">
                {LETTER_SIX_PARTS.map((part, idx) => {
                  const active = idx === letterPartIdx;
                  return (
                    <button
                      key={part.num}
                      type="button"
                      onClick={() => {
                        setLetterPartIdx(idx);
                        playChime("click");
                        handleSpeak(`${part.title}। ${part.detail}`);
                      }}
                      className={`p-2 rounded-xl border text-left cursor-pointer transition-all ${
                        active
                          ? "bg-amber-500/25 border-amber-400 text-slate-900"
                          : "bg-white/95 shadow-2xs border-slate-200 text-slate-700 hover:border-amber-400/50"
                      }`}
                    >
                      <span className="text-[10px] font-bold text-amber-800 block">{part.num}. {part.title}</span>
                    </button>
                  );
                })}
              </div>
              <div className="p-3 rounded-2xl bg-white/95 shadow-2xs border border-slate-200 space-y-1.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-extrabold text-amber-800">
                    অংশ {activeLetterPart.num}: {activeLetterPart.title}
                  </span>
                  <button
                    type="button"
                    onClick={() => handleSpeak(`${activeLetterPart.title}। ${activeLetterPart.detail}`)}
                    className="p-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white cursor-pointer"
                    title="শুনুন"
                  >
                    <Volume2 className="w-3.5 h-3.5" />
                  </button>
                </div>
                <p className="text-xs sm:text-sm font-bold text-slate-900 bg-white/95 shadow-2xs px-2.5 py-1.5 rounded-lg border border-slate-200">
                  নমুনা: {activeLetterPart.sample}
                </p>
                <p className="text-xs text-slate-700">{activeLetterPart.detail}</p>
              </div>
            </>
          )}
        </div>
      );
    }

    // 2. পাঠ ১৯: ভাষার খেলা — বচন ও অন্ত্যমিল ল্যাব
    if (deckId === "c5-bangla-l19-bhashar-khela") {
      return (
        <div className="flex-1 flex flex-col justify-between gap-2.5">
          <div className="grid grid-cols-2 xs:grid-cols-3 sm:grid-cols-5 gap-1.5">
            {BACON_PAIRS.map((item, idx) => (
              <button
                key={item.singular}
                type="button"
                onClick={() => {
                  setPluralSelectedIdx(idx);
                  setPluralFlipped(false);
                  playChime("click");
                  handleSpeak(`${item.singular} থেকে বহুবচন ${item.plural}`);
                }}
                className={`py-1.5 px-1 rounded-xl text-[11px] font-bold border cursor-pointer truncate ${
                  idx === pluralSelectedIdx
                    ? "bg-violet-500 text-white border-violet-300"
                    : "bg-white shadow-2xs text-slate-700 border-slate-200"
                }`}
              >
                {item.singular}
              </button>
            ))}
          </div>

          <div className="p-3.5 rounded-2xl bg-white/95 shadow-2xs border border-violet-500/30 flex flex-col items-center gap-2 text-center">
            <span className="text-[11px] font-bold text-violet-700 uppercase tracking-wide">
              একবচন ↔ বহুবচন রূপান্তর যন্ত্র
            </span>
            <div className="flex items-center justify-center gap-3 flex-wrap">
              <span className="px-3.5 py-2 rounded-xl bg-white shadow-2xs border border-slate-300 text-sm sm:text-base font-extrabold text-sky-800">
                একবচন: {activeBacon.singular}
              </span>
              <span className="text-lg font-bold text-amber-800">⇄</span>
              <span
                className={`px-3.5 py-2 rounded-xl border text-sm sm:text-base font-extrabold transition-all ${
                  pluralFlipped
                    ? "bg-emerald-500/25 border-emerald-400 text-emerald-900 scale-105"
                    : "bg-white shadow-2xs border-slate-300 text-[#006A4E]"
                }`}
              >
                বহুবচন: {pluralFlipped ? activeBacon.plural : "???"}
              </span>
            </div>
            <p className="text-xs text-slate-700">{activeBacon.rule}</p>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  setPluralFlipped(true);
                  playChime("correct");
                  handleSpeak(`${activeBacon.singular}-এর বহুবচন ${activeBacon.plural}`);
                }}
                className="px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold cursor-pointer"
              >
                বহুবচন দেখাও
              </button>
              <span className="text-[11px] px-2.5 py-1 rounded-lg bg-amber-500/15 border border-amber-400/30 text-amber-900">
                অন্ত্যমিল: কাল / ডাল
              </span>
            </div>
          </div>
        </div>
      );
    }

    // 3. পাঠ ২২: আমরা তোমাদের ভুলব না — সংগ্রামী কালরেখা
    if (deckId === "c5-bangla-l22-amra-tomader-bhulbo-na") {
      return (
        <div className="flex-1 flex flex-col justify-between gap-2.5">
          <div className="grid grid-cols-3 gap-1.5">
            {MARTYR_TIMELINE.map((era, idx) => (
              <button
                key={era.era}
                type="button"
                onClick={() => {
                  setEraIdx(idx);
                  playChime("click");
                  handleSpeak(`${era.era}। ${era.heroes}। ${era.detail}`);
                }}
                className={`p-2 rounded-xl border text-left cursor-pointer transition-all ${
                  idx === eraIdx
                    ? "bg-rose-500/25 border-rose-400 text-slate-900"
                    : "bg-white/95 shadow-2xs border-slate-200 text-slate-700 hover:border-rose-400/50"
                }`}
              >
                <span className="text-[10px] font-bold text-rose-700 block truncate">{era.era}</span>
              </button>
            ))}
          </div>

          <div className="p-3.5 rounded-2xl bg-white/95 shadow-2xs border border-rose-500/30 space-y-2">
            <div className="flex items-start justify-between gap-2">
              <div>
                <span className="text-[11px] font-bold text-rose-700">{activeEra.era}</span>
                <h5 className="text-sm sm:text-base font-extrabold text-slate-900">{activeEra.title}</h5>
              </div>
              <button
                type="button"
                onClick={() => handleSpeak(`${activeEra.title}। ${activeEra.heroes}। ${activeEra.detail}`)}
                className="p-1.5 rounded-lg bg-rose-600 hover:bg-rose-500 text-white shrink-0 cursor-pointer"
                title="বর্ণনা শুনুন"
              >
                <Volume2 className="w-3.5 h-3.5" />
              </button>
            </div>
            <p className="text-xs font-bold text-amber-800 bg-white/95 shadow-2xs px-2.5 py-1.5 rounded-lg border border-slate-200">
              বীর শহিদ: {activeEra.heroes}
            </p>
            <p className="text-xs text-slate-800 leading-relaxed">{activeEra.detail}</p>
          </div>
        </div>
      );
    }

    // 4. পাঠ ২৩: পোস্টার লিখি, প্ল্যাকার্ড লিখি — পোস্টার ও প্ল্যাকার্ড স্টুডিও
    if (deckId === "c5-bangla-l23-poster-likhi-placard-likhi") {
      return (
        <div className="flex-1 flex flex-col justify-between gap-2.5">
          <div className="flex items-center justify-between gap-2 flex-wrap">
            <div className="flex gap-1.5">
              <button
                type="button"
                onClick={() => {
                  setMediaType("poster");
                  playChime("click");
                }}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-bold border cursor-pointer ${
                  mediaType === "poster"
                    ? "bg-emerald-600 border-emerald-400 text-white"
                    : "bg-white shadow-2xs border-slate-200 text-slate-700"
                }`}
              >
                🖼️ পোস্টার (দেয়ালে টাঙানো)
              </button>
              <button
                type="button"
                onClick={() => {
                  setMediaType("placard");
                  playChime("click");
                }}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-bold border cursor-pointer ${
                  mediaType === "placard"
                    ? "bg-amber-600 border-amber-400 text-white"
                    : "bg-white shadow-2xs border-slate-200 text-slate-700"
                }`}
              >
                🪧 প্ল্যাকার্ড (কাঠ-বাঁশে হাতে ধরা)
              </button>
            </div>

            <button
              type="button"
              onClick={() => {
                const next = (sloganIdx + 1) % POSTER_SLOGANS.length;
                setSloganIdx(next);
                playChime("correct");
                handleSpeak(POSTER_SLOGANS[next].text);
              }}
              className="px-2.5 py-1 rounded-lg bg-white shadow-2xs hover:bg-slate-100 border border-slate-300 text-[11px] font-bold text-[#006A4E] cursor-pointer"
            >
              ✨ স্লোগান বদলাও ({toBnDigits(sloganIdx + 1)}/৪)
            </button>
          </div>

          <div className="flex flex-col items-center justify-center flex-1">
            <div
              className={`w-full rounded-2xl bg-gradient-to-br ${activeSlogan.bg} border-2 ${
                mediaType === "poster" ? "border-emerald-400/70 p-4" : "border-amber-400/80 p-3.5"
              } text-center shadow-inner space-y-1.5 relative`}
            >
              <span className="inline-block px-2.5 py-0.5 rounded-full bg-white/85 text-[10px] font-bold text-slate-800 border border-slate-200 shadow-2xs">
                {mediaType === "poster"
                  ? "বড়ো কাগজের পোস্টার — শ্রেণিকক্ষ ও দেয়ালের জন্য"
                  : "শক্ত কাগজ ও বাঁশ-কাঠের ফালির প্ল্যাকার্ড — হাতে ধরার জন্য"}
              </span>
              <div className="text-2xl">{activeSlogan.emoji}</div>
              <p className={`text-base sm:text-lg font-extrabold ${activeSlogan.accent}`}>
                “{activeSlogan.text}”
              </p>
              <p className="text-xs text-slate-800">{activeSlogan.sub}</p>
            </div>
            {mediaType === "placard" && (
              <svg viewBox="0 0 80 34" className="w-16 h-6" aria-hidden="true">
                <rect x="35" y="0" width="10" height="32" rx="2" fill="#d97706" stroke="#fde68a" strokeWidth="1" />
              </svg>
            )}
          </div>
        </div>
      );
    }

    // 5. সকল কবিতা (পাঠ ৩, ৮, ৯, ১৩, ১৫, ১৭, ১৮, ২০) — আবৃত্তি ও ছন্দ মঞ্চ
    if (isPoem && poemLines.length > 0) {
      return (
        <div className="flex-1 flex flex-col justify-between gap-2.5">
          <div className="flex items-center justify-between gap-2">
            <span className="text-[11px] font-bold text-[#006A4E]">
              {slide1Phase.replace(/^১\. পাঠের আবহ ও পূর্বজ্ঞান \(/, "").replace(/\)$/, "")} • ছন্দ ও আবৃত্তি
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
                setSelectedPoemLineIdx(0);
                setIsRecitingPoem(true);
                playPoemLinesWithSync(poemLines, {
                  onStart: () => setIsRecitingPoem(true),
                  onLineChange: (idx) => setSelectedPoemLineIdx(idx),
                  onEnd: () => setIsRecitingPoem(false),
                  onError: () => setIsRecitingPoem(false),
                  onCancel: () => setIsRecitingPoem(false),
                });
              }}
              aria-pressed={isRecitingPoem}
              className={`px-2.5 py-1 rounded-lg text-white text-[11px] font-bold inline-flex items-center gap-1 cursor-pointer transition-colors ${
                isRecitingPoem ? "bg-rose-600 hover:bg-rose-500" : "bg-emerald-600 hover:bg-emerald-500"
              }`}
            >
              <Volume2 className="w-3.5 h-3.5" />
              <span>{isRecitingPoem ? "আবৃত্তি থামান" : "পুরো স্তবক শুনুন"}</span>
            </button>
          </div>

          <div className="space-y-1.5 max-h-[210px] overflow-y-auto pr-1">
            {poemLines.map((line, idx) => {
              const active = idx === selectedPoemLineIdx % poemLines.length;
              return (
                <button
                  key={`${idx}-${line.slice(0, 10)}`}
                  type="button"
                  onClick={() => {
                    setIsRecitingPoem(false);
                    setSelectedPoemLineIdx(idx);
                    playChime("click");
                    handleSpeak(line);
                  }}
                  className={`w-full text-left px-3 py-2 rounded-xl border text-xs sm:text-sm font-semibold transition-all cursor-pointer flex items-center justify-between gap-2 ${
                    active
                      ? "bg-emerald-500/20 border-emerald-400 text-slate-900"
                      : "bg-white/95 shadow-2xs border-slate-200/80 text-slate-800 hover:border-emerald-500/40"
                  }`}
                >
                  <span>
                    <span className="text-emerald-400 mr-1.5 font-bold">{toBnDigits(idx + 1)}.</span>
                    {line}
                  </span>
                  <Volume2 className={`w-3.5 h-3.5 shrink-0 ${active ? "text-[#006A4E]" : "text-slate-600"}`} />
                </button>
              );
            })}
          </div>

          {activePoemLine && (
            <p className="text-[11px] text-amber-900 bg-white/95 shadow-2xs px-3 py-1.5 rounded-xl border border-slate-200 truncate">
              আবৃত্তি চরণ: “{activePoemLine}”
            </p>
          )}
        </div>
      );
    }

    // 6. গদ্য/প্রবন্ধ/নাটিকা ও জীবনচরিত পাঠ — মূল পাঠের শব্দার্থ ও উচ্চারণ স্টুডিও
    return (
      <div className="flex-1 flex flex-col justify-between gap-2.5">
        {vocabList.length > 0 && (
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
            {vocabList.map((item, idx) => {
              const active = idx === selectedWordIdx % vocabList.length;
              return (
                <button
                  key={item.word}
                  type="button"
                  onClick={() => {
                    setSelectedWordIdx(idx);
                    playChime("click");
                    handleSpeak(`${item.word}। অর্থ ${item.meaning}`);
                  }}
                  className={`p-2 rounded-xl border text-left cursor-pointer transition-all ${
                    active
                      ? "bg-emerald-500/25 border-emerald-400 text-slate-900"
                      : "bg-white/95 shadow-2xs border-slate-200 text-slate-700 hover:border-emerald-400/50"
                  }`}
                >
                  <span className="text-sm mr-1">{item.icon || "📘"}</span>
                  <span className="text-xs font-bold">{item.word}</span>
                </button>
              );
            })}
          </div>
        )}

        {activeWord ? (
          <div className="p-3.5 rounded-2xl bg-white/95 shadow-2xs border border-emerald-500/30 space-y-2">
            <div className="flex items-start justify-between gap-2">
              <div>
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="text-xl">{activeWord.icon || "📘"}</span>
                  <span className="text-base sm:text-lg font-extrabold text-slate-900">
                    {activeWord.word}
                  </span>
                  <span className="text-[10px] px-2 py-0.5 rounded-full bg-amber-500/20 border border-amber-400/30 text-amber-900 font-bold">
                    {activeWord.partOfSpeech}
                  </span>
                </div>
                <p className="text-[11px] text-[#006A4E] mt-0.5">
                  শব্দাংশ: {activeWord.syllables.join(" + ")} • উচ্চারণ: {activeWord.phonetic}
                </p>
              </div>
              <button
                type="button"
                onClick={() => handleSpeak(`${activeWord.word}। ${activeWord.meaning}। ${activeWord.example}`)}
                className="p-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white shrink-0 cursor-pointer"
                title="শব্দার্থ শুনুন"
              >
                <Volume2 className="w-4 h-4" />
              </button>
            </div>
            <p className="text-xs sm:text-sm font-semibold text-slate-900">
              অর্থ: {activeWord.meaning}
            </p>
            <p className="text-xs text-slate-700 bg-white/95 shadow-2xs px-2.5 py-1.5 rounded-lg border border-slate-200">
              বাক্য: {activeWord.example}
            </p>
          </div>
        ) : (
          <div className="p-3.5 rounded-2xl bg-white/95 shadow-2xs border border-slate-200 text-xs text-slate-800">
            {deck.slides[0]?.content?.banglaExplanation}
          </div>
        )}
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
          <span className="w-10 h-10 rounded-2xl bg-emerald-500/20 border border-emerald-400/40 flex items-center justify-center text-lg shrink-0">
            {deck.thumbnailEmoji?.split(" ")[0] || "📘"}
          </span>
          <div className="min-w-0">
            <span className="text-[11px] font-bold text-[#006A4E] block truncate">
              ৫ম শ্রেণি • আমার বাংলা বই • NCTB ২০২৬
            </span>
            <h4 className="text-xs sm:text-sm font-bold text-slate-900 truncate">
              {deck.lesson}
            </h4>
          </div>
        </div>
        <span className="px-2.5 py-1 rounded-full bg-emerald-600 text-white text-[11px] font-bold shrink-0">
          স্লাইড {toBnDigits(slideId)}/{toBnDigits(deck.slides.length)}
        </span>
      </div>

      {/* Mode Selector Tabs */}
      <div className="grid grid-cols-3 gap-1.5 my-2.5">
        <button
          type="button"
          onClick={() => selectTab("lab")}
          className={`px-2 py-1.5 rounded-xl text-[11px] font-bold border inline-flex items-center justify-center gap-1 cursor-pointer transition-all truncate ${
            activeTab === "lab"
              ? "bg-emerald-600 border-emerald-400 text-white"
              : "bg-white shadow-2xs border-slate-200 text-slate-700 hover:border-emerald-500/50"
          }`}
        >
          {isPoem ? <Sparkles className="w-3.5 h-3.5 shrink-0" /> : <BookOpen className="w-3.5 h-3.5 shrink-0" />}
          <span className="truncate">{isPoem ? "আবৃত্তি ও মূলভাব" : "পাঠ ও শব্দার্থ"}</span>
        </button>

        <button
          type="button"
          onClick={() => selectTab("yuktaborno")}
          className={`px-2 py-1.5 rounded-xl text-[11px] font-bold border inline-flex items-center justify-center gap-1 cursor-pointer transition-all truncate ${
            activeTab === "yuktaborno"
              ? "bg-amber-600 border-amber-400 text-white"
              : "bg-white shadow-2xs border-slate-200 text-slate-700 hover:border-amber-500/50"
          }`}
        >
          <Layers className="w-3.5 h-3.5 shrink-0" />
          <span className="truncate">যুক্তবর্ণ ও বিপরীত</span>
        </button>

        <button
          type="button"
          onClick={() => selectTab("dialogue")}
          className={`px-2 py-1.5 rounded-xl text-[11px] font-bold border inline-flex items-center justify-center gap-1 cursor-pointer transition-all truncate ${
            activeTab === "dialogue"
              ? "bg-violet-600 border-violet-400 text-white"
              : "bg-white shadow-2xs border-slate-200 text-slate-700 hover:border-violet-500/50"
          }`}
        >
          <MessageSquare className="w-3.5 h-3.5 shrink-0" />
          <span className="truncate">সংলাপ ও শিক্ষা</span>
        </button>
      </div>

      {/* Main Content Stage */}
      {activeTab === "lab" && renderPrimaryLab()}

      {activeTab === "yuktaborno" && (
        <div className="flex-1 flex flex-col justify-between gap-2.5">
          {yuktList.length > 0 && (
            <div className="grid grid-cols-3 xs:grid-cols-5 gap-1.5">
              {yuktList.map((item, idx) => {
                const active = idx === selectedYuktIdx % yuktList.length;
                return (
                  <button
                    key={`${item.cluster}-${item.word}`}
                    type="button"
                    onClick={() => {
                      setSelectedYuktIdx(idx);
                      playChime("click");
                      handleSpeak(`${item.cluster}। ভাঙলে হয় ${item.breakdown}। শব্দ ${item.word}`);
                    }}
                    className={`py-2 px-1 rounded-xl border text-center cursor-pointer transition-all ${
                      active
                        ? "bg-amber-500 text-slate-950 border-amber-300 font-extrabold shadow-sm"
                        : "bg-white shadow-2xs text-amber-900 border-slate-200 font-bold hover:border-amber-400/50"
                    }`}
                  >
                    <span className="text-base block leading-tight">{item.cluster}</span>
                  </button>
                );
              })}
            </div>
          )}

          {activeYukt && (
            <div className="p-3 rounded-2xl bg-white/95 shadow-2xs border border-amber-500/30 flex items-center justify-between gap-2">
              <div className="flex items-center gap-3 min-w-0">
                <span className="w-12 h-12 rounded-2xl bg-amber-500/20 border border-amber-400/40 flex items-center justify-center text-2xl font-extrabold text-amber-800 shrink-0">
                  {activeYukt.cluster}
                </span>
                <div className="min-w-0">
                  <p className="text-xs font-bold text-amber-900">
                    যুক্তবর্ণ বিশ্লেষণ: <span className="text-slate-900">{activeYukt.breakdown}</span>
                  </p>
                  <p className="text-sm font-extrabold text-[#006A4E] truncate">
                    শব্দ: {activeYukt.word}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() =>
                  handleSpeak(`${activeYukt.cluster} ভেঙে হয় ${activeYukt.breakdown}। যেমন ${activeYukt.word}`)
                }
                className="p-2 rounded-xl bg-amber-600 hover:bg-amber-500 text-white shrink-0 cursor-pointer"
                title="শুনুন"
              >
                <Volume2 className="w-4 h-4" />
              </button>
            </div>
          )}

          {oppList.length > 0 && (
            <div className="flex flex-wrap gap-1.5">
              {oppList.map((pair) => (
                <button
                  key={`${pair.word}-${pair.opposite}`}
                  type="button"
                  onClick={() => {
                    playChime("click");
                    handleSpeak(`${pair.word}-এর বিপরীত শব্দ ${pair.opposite}`);
                  }}
                  className="px-2.5 py-1 rounded-xl bg-white shadow-2xs border border-slate-200 hover:border-emerald-400/60 text-[11px] font-semibold text-slate-800 cursor-pointer"
                >
                  <span className="text-sky-800">{pair.word}</span> ↔{" "}
                  <span className="text-[#006A4E]">{pair.opposite}</span>
                </button>
              ))}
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
                    <span className="text-[11px] font-bold text-violet-700 block">
                      {line.speaker}
                    </span>
                    <p className="text-xs text-slate-800 leading-relaxed">{line.text}</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    playChime("click");
                    handleSpeak(`${line.speaker}: ${line.text}`);
                  }}
                  className="p-1.5 rounded-lg bg-violet-600/80 hover:bg-violet-500 text-white shrink-0 cursor-pointer"
                  title="সংলাপ শুনুন"
                >
                  <Volume2 className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>

          <div className="p-2.5 rounded-xl bg-white/95 shadow-2xs border border-slate-200 text-[11px] text-emerald-900">
            <strong>মূল শিক্ষা:</strong> {deck.slides[0]?.teacherNotes || deck.topic}
          </div>
        </div>
      )}

      {/* Footer Note */}
      <div className="pt-2 mt-2 border-t border-[var(--vs-border)] flex items-center justify-between text-[11px] text-slate-600">
        <span className="truncate">{deck.unit}</span>
        <span className="text-emerald-400 font-bold shrink-0">২০ নম্বরের ওয়ার্কশিট যুক্ত</span>
      </div>
    </div>
  );
}
