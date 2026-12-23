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

const C4_SEASONS = [
  { name: "গ্রীষ্ম", months: "বৈশাখ ও জ্যৈষ্ঠ", emoji: "🥭", note: "মাঠঘাট রোদে চৌচির; আম, জাম, কাঁঠাল ও লিচু পাকে।" },
  { name: "বর্ষা", months: "আষাঢ় ও শ্রাবণ", emoji: "🌧️", note: "নদীনালা পানিতে ভরে যায়; কদম ও কেয়া ফুল ফোটে।" },
  { name: "শরৎ", months: "ভাদ্র ও আশ্বিন", emoji: "🌾", note: "নদীর তীরে সাদা কাশফুল ও নীল আকাশে সাদা মেঘ ভাসে।" },
  { name: "হেমন্ত", months: "কার্তিক ও অগ্রহায়ণ", emoji: "🍚", note: "মাঠে সোনালি আমন ধান কাটা ও নবান্ন উৎসব শুরু হয়।" },
  { name: "শীত", months: "পৌষ ও মাঘ", emoji: "❄️", note: "উত্তুরে বাতাস বয় ও চারদিকে কুয়াশা নামে।" },
  { name: "বসন্ত", months: "ফাল্গুন ও চৈত্র", emoji: "🌺", note: "গাছে গাছে লাল কৃষ্ণচূড়া-শিমুল ও কোকিলের কুহু ডাক।" },
];

const GREETING_TEMPLATES = [
  { occasion: "বাংলা নববর্ষ", recipient: "প্রিয় বন্ধু রাফি", msg: "শুভ বাংলা নববর্ষ! নতুন বছর সবার জীবনে সুখ ও আনন্দ বয়ে আনুক।", sender: "মিতু, ৪র্থ শ্রেণি", color: "from-rose-100 to-amber-100 border-rose-300", emoji: "🎆" },
  { occasion: "জন্মদিন", recipient: "স্নেহের ছোটো ভাই তন্ময়", msg: "তোমাকে জন্মদিনের অনেক অনেক শুভেচ্ছা ও ভালোবাসা।", sender: "তোমার দিদি, ১৮ই কার্তিক", color: "from-violet-100 to-pink-100 border-violet-300", emoji: "🎂" },
  { occasion: "ঈদ / শারদীয় শুভেচ্ছা", recipient: "প্রিয় সহপাঠী নুসরাত", msg: "ঈদ মোবারক! উৎসবের এই পবিত্র দিনটি বয়ে আনুক শান্তি ও সম্প্রীতি।", sender: "সাদিক, ৪র্থ শ্রেণি", color: "from-emerald-100 to-teal-100 border-emerald-300", emoji: "🌙" },
  { occasion: "বিজয় দিবস", recipient: "শ্রদ্ধেয় শিক্ষক ও বন্ধু", msg: "মহান বিজয় দিবসের আন্তরিক শুভেচ্ছা — বাংলা আমাদের গর্ব।", sender: "৪র্থ শ্রেণির শিক্ষার্থী", color: "from-emerald-100 to-rose-100 border-emerald-300", emoji: "🇧🇩" },
];

const BHASHA_PAIRS = [
  { pair: "চিকচিক বালি", type: "চোখ ও স্পর্শ", example: "নদীর চরে রোদে চিকচিক বালি দেখা যায়।" },
  { pair: "খকখক কাশি", type: "শব্দ ও অনুভব", example: "ঠান্ডা লাগলে খকখক করে কাশি ওঠে।" },
  { pair: "টসটসে লিচু", type: "চোখ ও স্বাদ", example: "জ্যৈষ্ঠ মাসে বাগানে লাল টসটসে লিচু পাকে।" },
  { pair: "কুচকুচে কালো", type: "দৃষ্টি বা রং", example: "জাতীয় পাখি দোয়েলের পালক কুচকুচে কালো ও সাদা।" },
  { pair: "ধবধবে সাদা", type: "দৃষ্টি বা রং", example: "শরতে নদীর তীরে ধবধবে সাদা কাশফুল ফোটে।" },
];

const MOYNAMOTI_SITES = [
  {
    name: "শালবন বিহার",
    size: "৫৫০ ফুট × ৫৫০ ফুট (বর্গাকৃতি)",
    rooms: "১১৫টি ভিক্ষু-কক্ষ ও কেন্দ্রীয় মন্দির",
    age: "প্রায় দেড় হাজার বছরের পুরানো (দেব রাজবংশ)",
    detail: "কুমিল্লার ময়নামতিতে অবস্থিত; ১৯৫৫ সালে প্রাচীন সভ্যতা অনুসন্ধানের কাজ শুরু হয়।",
  },
  {
    name: "আনন্দ বিহার (আনন্দ রাজার বাড়ি)",
    size: "প্রতি প্রান্ত ৬৫০ ফুট লম্বা",
    rooms: "ময়নামতির সবচেয়ে বড়ো বিহার",
    age: "বাইরের দেয়ালে পোড়ামাটির টেরাকোটা নকশা",
    detail: "মানুষের কাছে ‘আনন্দ রাজার বাড়ি’ নামে পরিচিত; অন্তত ৩০ জন রাজা এ অঞ্চলে রাজত্ব করেন।",
  },
  {
    name: "ময়নামতি জাদুঘর ও নিদর্শন",
    size: "পাঁচ হাজার বছর আগের হাতিয়ার",
    rooms: "গৌতম বুদ্ধের মূর্তি, মুদ্রা, সিলমোহর ও অলংকার",
    age: "তামার পাতে লেখা রাজার আদেশ (তাম্রশাসন)",
    detail: "টেরাকোটা ফলকে মানুষ, ময়ূর, পদ্মফুল ও পশুপাখির ছবি প্রাচীন সমৃদ্ধ ঐতিহ্য প্রমাণ করে।",
  },
];

const ROKEYA_DATES = [
  { raw: "ডিসেম্বর মাসের ৯ তারিখ (১৮৮০)", ordinal: "৯ই ডিসেম্বর ১৮৮০", event: "রংপুর জেলার পায়রাবন্দ গ্রামে বেগম রোকেয়ার জন্ম" },
  { raw: "জ্যৈষ্ঠ মাসের ২ তারিখ", ordinal: "২রা জ্যৈষ্ঠ", event: "বাংলা তারিখবাচক ‘২রা’ গঠনের নিয়ম" },
  { raw: "আগস্ট মাসের ৫ তারিখ", ordinal: "৫ই আগস্ট", event: "তারিখবাচক শব্দ ‘৫ই’ ও জুলাই স্মৃতি" },
  { raw: "মার্চ মাসের ২৬ তারিখ", ordinal: "২৬শে মার্চ", event: "তারিখবাচক ‘২৬শে’ — বাংলাদেশের মহান স্বাধীনতা দিবস" },
  { raw: "ডিসেম্বর মাসের ১৬ তারিখ", ordinal: "১৬ই ডিসেম্বর", event: "তারিখবাচক ‘১৬ই’ — মহান বিজয় দিবস ও ১৯৩২ সালের ৯ই ডিসেম্বর রোকেয়ার মৃত্যু" },
];

const TRAFFIC_SIGNS = [
  { title: "বামে মোড় নিষেধ", meaning: "যখন রাস্তার বামে যাওয়া যাবে না", badge: "⛔ ↰", color: "bg-rose-500/20 border-rose-400/50 text-rose-900" },
  { title: "হর্ন বাজানো নিষেধ", meaning: "আশেপাশে স্কুল-কলেজ বা হাসপাতাল থাকলে", badge: "🔇 📯", color: "bg-amber-500/20 border-amber-400/50 text-amber-900" },
  { title: "সর্বোচ্চ গতিসীমা (৪০)", meaning: "সর্বোচ্চ কত জোরে চালানো যাবে নির্দেশ করে", badge: "⭕ ৪০", color: "bg-sky-500/20 border-sky-400/50 text-sky-900" },
  { title: "সামনে স্কুল ও গতিরোধক", meaning: "গাড়ির গতি কমাতে হবে (ছক্কায় ৮৮ ও ৫ নং ঘর)", badge: "🚸 ⚠️", color: "bg-emerald-500/20 border-emerald-400/50 text-emerald-900" },
  { title: "ইউটার্ন ও ওভারটেকিং নিষেধ", meaning: "পুরো ঘুরে আসা বা সামনের গাড়ি পেরোনো নিষেধ", badge: "🚫 ↩️", color: "bg-rose-500/20 border-rose-400/50 text-rose-900" },
  { title: "রাস্তা পারাপার নিষেধ", meaning: "দুর্ঘটনা এড়াতে নিষেধ চিহ্নে পার না হওয়া (৯৮→৬৪)", badge: "🚷 🏥", color: "bg-red-500/20 border-red-400/50 text-red-900" },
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
      return { cluster: m[1].trim(), breakdown: m[2].trim(), word: m[3].trim() };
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

export default function Class4Bangla2026VisualStage({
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
  const [seasonIdx, setSeasonIdx] = useState(0);
  const [cardIdx, setCardIdx] = useState(0);
  const [pairIdx, setPairIdx] = useState(0);
  const [siteIdx, setSiteIdx] = useState(0);
  const [dateIdx, setDateIdx] = useState(0);
  const [signIdx, setSignIdx] = useState(0);
  const [formMode, setFormMode] = useState<"library" | "clean">("library");

  const slide1Phase = deck.slides[0]?.phase || "";
  const isPoem = slide1Phase.includes("কবিতা") || slide1Phase.includes("ছড়া");

  const vocabList = useMemo(() => deck.slides[1]?.content?.vocabulary || [], [deck.slides]);
  const poemLines = useMemo(() => {
    const rawLines = deck.slides[1]?.content?.englishText || [];
    return rawLines
      .flatMap((block) => block.split("/").map((line) => line.trim()))
      .filter((line) => line.length > 0);
  }, [deck.slides]);
  const yuktList = useMemo(() => parseYuktabornoLine(deck.slides[2]?.content?.englishText?.[0]), [deck.slides]);
  const oppList = useMemo(() => parseOppositesLine(deck.slides[2]?.content?.englishText?.[1]), [deck.slides]);
  const dialogueList = useMemo(() => deck.slides[3]?.content?.dialogue || [], [deck.slides]);

  const activeWord = vocabList[selectedWordIdx % Math.max(1, vocabList.length)];
  const activeYukt = yuktList[selectedYuktIdx % Math.max(1, yuktList.length)];
  const activePoemLine = poemLines[selectedPoemLineIdx % Math.max(1, poemLines.length)] || "";

  const selectTab = (tab: StageTab) => {
    setTabOverride({ context: currentContext, tab });
    playChime("click");
  };

  const renderPrimaryLab = () => {
    // ১. পাঠ ১: রূপময় বাংলাদেশ — ষড়ঋতু ও সুন্দরবন গ্যালারি
    if (deckId === "c4-bangla-l1-rupmoy-bangladesh") {
      const s = C4_SEASONS[seasonIdx];
      return (
        <div className="flex-1 flex flex-col justify-between gap-2.5">
          <div className="grid grid-cols-3 sm:grid-cols-6 gap-1">
            {C4_SEASONS.map((item, idx) => (
              <button
                key={item.name}
                type="button"
                onClick={() => {
                  setSeasonIdx(idx);
                  playChime("click");
                  handleSpeak(`${item.name} কাল, ${item.months}। ${item.note}`);
                }}
                className={`py-1.5 px-1 rounded-xl border text-[11px] font-bold cursor-pointer truncate ${
                  idx === seasonIdx
                    ? "bg-emerald-500 text-slate-950 border-emerald-300"
                    : "bg-white shadow-2xs text-slate-700 border-slate-200 hover:border-emerald-400/50"
                }`}
              >
                {item.emoji} {item.name}
              </button>
            ))}
          </div>
          <div className="p-3.5 rounded-2xl bg-white/95 shadow-2xs border border-emerald-500/30 space-y-2">
            <div className="flex items-start justify-between gap-2">
              <div>
                <span className="text-[11px] font-bold text-[#006A4E]">{s.months}</span>
                <h5 className="text-base font-extrabold text-slate-900">{s.emoji} {s.name}কাল</h5>
              </div>
              <button
                type="button"
                onClick={() => handleSpeak(`${s.name} কাল, ${s.months}। ${s.note}`)}
                className="p-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white cursor-pointer shrink-0"
                title="শুনুন"
              >
                <Volume2 className="w-4 h-4" />
              </button>
            </div>
            <p className="text-xs sm:text-sm text-slate-800 leading-relaxed">{s.note}</p>
            <p className="text-[11px] text-amber-900 bg-white/95 shadow-2xs px-2.5 py-1.5 rounded-lg border border-slate-200">
              নদ-নদী ও সুন্দরবন: পদ্মা-মেঘনা-যমুনা → বঙ্গোপসাগরের মোহনায় ইলিশ; সুন্দরবনে সুন্দরী-গোলপাতা ও রয়েল বেঙ্গল টাইগার।
            </p>
          </div>
        </div>
      );
    }

    // ২. পাঠ ৩: শুভেচ্ছা জানাই — শুভেচ্ছা কার্ড মেকার
    if (deckId === "c4-bangla-l3-shuvechha-janai") {
      const t = GREETING_TEMPLATES[cardIdx];
      return (
        <div className="flex-1 flex flex-col justify-between gap-2.5">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
            {GREETING_TEMPLATES.map((item, idx) => (
              <button
                key={item.occasion}
                type="button"
                onClick={() => {
                  setCardIdx(idx);
                  playChime("click");
                  handleSpeak(`${item.occasion}। ${item.recipient}, ${item.msg}`);
                }}
                className={`p-1.5 rounded-xl border text-[11px] font-bold cursor-pointer truncate ${
                  idx === cardIdx
                    ? "bg-rose-500 text-white border-rose-300"
                    : "bg-white shadow-2xs text-slate-700 border-slate-200"
                }`}
              >
                {item.emoji} {item.occasion}
              </button>
            ))}
          </div>
          <div className={`p-3.5 rounded-2xl bg-gradient-to-br ${t.color} border-2 space-y-2 text-center shadow-xs text-slate-900`}>
            <div className="flex items-center justify-between text-[11px] font-bold text-slate-700">
              <span>প্রাপক: {t.recipient}</span>
              <span className="px-2 py-0.5 rounded bg-white/80 border border-slate-200 text-slate-800">{t.emoji} {t.occasion}</span>
            </div>
            <p className="text-sm sm:text-base font-extrabold text-slate-900 py-1">“{t.msg}”</p>
            <div className="flex items-center justify-between text-[11px] text-slate-700 pt-1 border-t border-slate-300/60">
              <span>উপকরণ: মোটা কাগজ, রঙিন কাগজ, কাঁচি ও আঠা</span>
              <span className="font-bold">প্রেরক: {t.sender}</span>
            </div>
          </div>
        </div>
      );
    }

    // ৩. পাঠ ৪: ভাষার খেলা — শব্দজট ও ধ্বনি-মিল ল্যাব
    if (deckId === "c4-bangla-l4-bhashar-khela") {
      const p = BHASHA_PAIRS[pairIdx];
      return (
        <div className="flex-1 flex flex-col justify-between gap-2.5">
          <div className="p-2.5 rounded-xl bg-white/95 shadow-2xs border border-indigo-400/30 flex items-center justify-between gap-2 flex-wrap">
            <span className="text-xs font-bold text-indigo-700">বর্ণগুচ্ছ ‘ল, ত, ব’ থেকে শব্দ:</span>
            <div className="flex gap-1.5 flex-wrap">
              {["বল", "তল", "লতা", "বাতি"].map((w) => (
                <button
                  key={w}
                  type="button"
                  onClick={() => {
                    playChime("correct");
                    handleSpeak(w);
                  }}
                  className="px-2.5 py-0.5 rounded-lg bg-indigo-500/30 border border-indigo-300/40 text-xs font-extrabold text-slate-900 cursor-pointer"
                >
                  {w}
                </button>
              ))}
            </div>
          </div>
          <div className="grid grid-cols-2 xs:grid-cols-3 sm:grid-cols-5 gap-1.5">
            {BHASHA_PAIRS.map((item, idx) => (
              <button
                key={item.pair}
                type="button"
                onClick={() => {
                  setPairIdx(idx);
                  playChime("click");
                  handleSpeak(`${item.pair}। ${item.example}`);
                }}
                className={`p-1.5 rounded-xl border text-[10px] sm:text-[11px] font-bold cursor-pointer truncate ${
                  idx === pairIdx ? "bg-violet-500 text-slate-900 border-violet-300" : "bg-white shadow-2xs text-slate-700 border-slate-200"
                }`}
              >
                {item.pair.split(" ")[0]}
              </button>
            ))}
          </div>
          <div className="p-3 rounded-2xl bg-white/95 shadow-2xs border border-slate-200 space-y-1.5">
            <div className="flex items-center justify-between">
              <span className="text-sm sm:text-base font-extrabold text-[#006A4E]">{p.pair}</span>
              <span className="text-[10px] px-2 py-0.5 rounded-full bg-violet-500/25 text-violet-900 font-bold">ইন্দ্রিয়: {p.type}</span>
            </div>
            <p className="text-xs text-slate-800">{p.example}</p>
          </div>
        </div>
      );
    }

    // ৪. পাঠ ১০: ময়নামতি — শালবন ও আনন্দ বিহারের প্রত্নতত্ত্ব তুলনা
    if (deckId === "c4-bangla-l10-moynamoti") {
      const m = MOYNAMOTI_SITES[siteIdx];
      return (
        <div className="flex-1 flex flex-col justify-between gap-2.5">
          <div className="grid grid-cols-3 gap-1.5">
            {MOYNAMOTI_SITES.map((item, idx) => (
              <button
                key={item.name}
                type="button"
                onClick={() => {
                  setSiteIdx(idx);
                  playChime("click");
                  handleSpeak(`${item.name}। ${item.size}। ${item.detail}`);
                }}
                className={`p-2 rounded-xl border text-[11px] font-bold cursor-pointer truncate ${
                  idx === siteIdx ? "bg-amber-600 text-slate-900 border-amber-300" : "bg-white shadow-2xs text-slate-700 border-slate-200"
                }`}
              >
                {item.name}
              </button>
            ))}
          </div>
          <div className="p-3.5 rounded-2xl bg-white/95 shadow-2xs border border-amber-500/30 space-y-1.5">
            <div className="flex items-center justify-between">
              <h5 className="text-sm sm:text-base font-extrabold text-amber-800">{m.name}</h5>
              <button
                type="button"
                onClick={() => handleSpeak(`${m.name}। ${m.size}। ${m.rooms}। ${m.detail}`)}
                className="p-1.5 rounded-lg bg-amber-600 text-white cursor-pointer"
                title="শুনুন"
              >
                <Volume2 className="w-3.5 h-3.5" />
              </button>
            </div>
            <p className="text-xs font-bold text-slate-900 bg-white/95 shadow-2xs px-2.5 py-1.5 rounded-lg border border-slate-200">
              মাপ ও বৈশিষ্ট্য: {m.size} • {m.rooms}
            </p>
            <p className="text-xs text-[#006A4E] font-semibold">{m.age}</p>
            <p className="text-xs text-slate-800">{m.detail}</p>
          </div>
        </div>
      );
    }

    // ৫. পাঠ ১৮: মহীয়সী নারী — রোকেয়া ও তারিখবাচক শব্দ স্টুডিও
    if (deckId === "c4-bangla-l18-mohiyoshi-nari") {
      const d = ROKEYA_DATES[dateIdx];
      return (
        <div className="flex-1 flex flex-col justify-between gap-2.5">
          <div className="grid grid-cols-2 xs:grid-cols-3 sm:grid-cols-5 gap-1.5">
            {ROKEYA_DATES.map((item, idx) => (
              <button
                key={item.ordinal}
                type="button"
                onClick={() => {
                  setDateIdx(idx);
                  playChime("click");
                  handleSpeak(`${item.ordinal}। ${item.event}`);
                }}
                className={`py-1.5 px-1 rounded-xl border text-[10px] sm:text-[11px] font-bold cursor-pointer truncate ${
                  idx === dateIdx ? "bg-violet-500 text-slate-900 border-violet-300" : "bg-white shadow-2xs text-slate-700 border-slate-200"
                }`}
              >
                {item.ordinal.split(" ")[0]}
              </button>
            ))}
          </div>
          <div className="p-3.5 rounded-2xl bg-white/95 shadow-2xs border border-violet-500/30 space-y-2">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs text-slate-700">{d.raw}</span>
              <span className="text-sm font-extrabold text-amber-800">➔ {d.ordinal}</span>
            </div>
            <p className="text-xs sm:text-sm text-slate-900 font-semibold bg-white/95 shadow-2xs px-3 py-2 rounded-xl border border-slate-200">
              {d.event}
            </p>
            <p className="text-[11px] text-[#006A4E]">
              বেগম রোকেয়া: গভীর রাতে মোমবাতির আলোয় বড়ো ভাই ইব্রাহীম সাবেরের কাছে পড়া ও সাখাওয়াত মেমোরিয়াল স্কুল প্রতিষ্ঠা।
            </p>
          </div>
        </div>
      );
    }

    // ৬. পাঠ ২০: চারদিকে দেখি — সড়ক সংকেত ও মাইলফলক ল্যাব
    if (deckId === "c4-bangla-l20-chardike-dekhi") {
      const sg = TRAFFIC_SIGNS[signIdx];
      return (
        <div className="flex-1 flex flex-col justify-between gap-2.5">
          <div className="p-2 rounded-xl bg-amber-500/15 border border-amber-400/40 flex items-center justify-between text-xs">
            <span className="font-bold text-amber-900">🪨 মাইলফলক: জামালপুর ৩৭ কি.মি.</span>
            <span className="text-slate-800 text-[11px]">সাইনবোর্ডের নিচের লাইনে জায়গার নাম</span>
          </div>
          <div className="grid grid-cols-3 gap-1.5">
            {TRAFFIC_SIGNS.map((item, idx) => (
              <button
                key={item.title}
                type="button"
                onClick={() => {
                  setSignIdx(idx);
                  playChime("click");
                  handleSpeak(`${item.title}। অর্থ: ${item.meaning}`);
                }}
                className={`p-1.5 rounded-xl border text-[11px] font-bold cursor-pointer truncate ${
                  idx === signIdx ? "bg-cyan-600 text-slate-900 border-cyan-300" : "bg-white shadow-2xs text-slate-700 border-slate-200"
                }`}
              >
                {item.badge.split(" ")[0]} {item.title}
              </button>
            ))}
          </div>
          <div className={`p-3 rounded-2xl border ${sg.color} flex items-center justify-between gap-3`}>
            <div>
              <h5 className="text-sm font-extrabold text-slate-900">{sg.badge} — {sg.title}</h5>
              <p className="text-xs mt-1 text-slate-800">সংকেতের অর্থ: {sg.meaning}</p>
            </div>
            <button
              type="button"
              onClick={() => handleSpeak(`${sg.title}। ${sg.meaning}`)}
              className="p-2 rounded-xl bg-white/95 shadow-2xs hover:bg-white shadow-2xs text-slate-900 shrink-0 cursor-pointer"
              title="শুনুন"
            >
              <Volume2 className="w-4 h-4" />
            </button>
          </div>
        </div>
      );
    }

    // ৭. পাঠ ২৩: পাঠাগারের সদস্য হই — সদস্য ফরম ও দেয়াল পত্রিকা স্টুডিও
    if (deckId === "c4-bangla-l23-pathagarer-sodossho-hoi") {
      return (
        <div className="flex-1 flex flex-col justify-between gap-2.5">
          <div className="flex gap-1.5">
            <button
              type="button"
              onClick={() => {
                setFormMode("library");
                playChime("click");
              }}
              className={`flex-1 py-1.5 px-2 rounded-xl text-[11px] font-bold border cursor-pointer ${
                formMode === "library" ? "bg-emerald-600 border-emerald-400 text-slate-900" : "bg-white shadow-2xs border-slate-200 text-slate-700"
              }`}
            >
              📚 পাঠাগার সদস্য ফরম (ফুলপুর স্কুল)
            </button>
            <button
              type="button"
              onClick={() => {
                setFormMode("clean");
                playChime("click");
              }}
              className={`flex-1 py-1.5 px-2 rounded-xl text-[11px] font-bold border cursor-pointer ${
                formMode === "clean" ? "bg-amber-600 border-amber-400 text-slate-900" : "bg-white shadow-2xs border-slate-200 text-slate-700"
              }`}
            >
              🧹 পরিচ্ছন্নতা সংঘ ও দেয়াল পত্রিকা
            </button>
          </div>

          {formMode === "library" ? (
            <div className="p-3 rounded-2xl bg-white/95 shadow-2xs border border-emerald-500/30 space-y-1.5 text-xs">
              <div className="flex justify-between font-bold text-[#006A4E] border-b border-slate-200 pb-1">
                <span>ফুলপুর সরকারি প্রাথমিক বিদ্যালয় পাঠাগার</span>
                <span>১৮ই অক্টোবর ২০২৫</span>
              </div>
              <div className="grid grid-cols-2 gap-1.5 text-[11px] text-slate-800 pt-1">
                <span className="bg-white/95 shadow-2xs px-2 py-1 rounded">১. শিক্ষার্থীর নাম: ________</span>
                <span className="bg-white/95 shadow-2xs px-2 py-1 rounded">২. শ্রেণি ও রোল: ৪র্থ / ___</span>
                <span className="bg-white/95 shadow-2xs px-2 py-1 rounded">৩. পিতা ও মাতার নাম: ____</span>
                <span className="bg-white/95 shadow-2xs px-2 py-1 rounded">৪. অভিভাবকের মোবাইল: ____</span>
              </div>
              <p className="text-[11px] text-amber-900 pt-0.5">
                সমন্বয়ক: সহকারী শিক্ষক জনাব মো. জামসেদ আলি • রাশেদ, তিথি ও মরিয়ম নোটিশ বোর্ডে দেখেছে।
              </p>
            </div>
          ) : (
            <div className="p-3 rounded-2xl bg-white/95 shadow-2xs border border-amber-500/30 space-y-1.5 text-xs">
              <p className="font-bold text-amber-800">বিজ্ঞপ্তি: দেয়াল পত্রিকা (গল্প, কবিতা, ছড়া ও ছবি জমা দিন)</p>
              <p className="text-slate-800 leading-relaxed">
                বিদ্যালয় পরিচ্ছন্ন রাখতে সহপাঠীদের ‘পরিচ্ছন্নতা সংঘ’ ফরম: নাম, পিতার নাম, মাতার নাম, শ্রেণি, রোল, জন্ম-তারিখ, ঠিকানা, অভিভাবকের মোবাইল নম্বর, স্বাক্ষর ও তারিখ।
              </p>
            </div>
          )}
        </div>
      );
    }

    // ৮. সকল কবিতা ও ছড়া — আবৃত্তি ও ছন্দ মঞ্চ
    if (isPoem && poemLines.length > 0) {
      return (
        <div className="flex-1 flex flex-col justify-between gap-2.5">
          <div className="flex items-center justify-between gap-2">
            <span className="text-[11px] font-bold text-[#006A4E] truncate">
              {slide1Phase.replace(/^১\. পাঠের আবহ ও পূর্বজ্ঞান \(/, "").replace(/\)$/, "")} • আবৃত্তি মঞ্চ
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
              className={`px-2.5 py-1 rounded-lg text-white text-[11px] font-bold inline-flex items-center gap-1 cursor-pointer shrink-0 transition-colors ${
                isRecitingPoem ? "bg-rose-600 hover:bg-rose-500" : "bg-emerald-600 hover:bg-emerald-500"
              }`}
            >
              <Volume2 className="w-3.5 h-3.5" />
              <span>{isRecitingPoem ? "আবৃত্তি থামান" : "পুরো অংশ শুনুন"}</span>
            </button>
          </div>
          <div className="space-y-1.5 max-h-[205px] overflow-y-auto pr-1">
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
                    active ? "bg-emerald-500/20 border-emerald-400 text-slate-900" : "bg-white/95 shadow-2xs border-slate-200/80 text-slate-800 hover:border-emerald-500/40"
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

    // ৯. অন্যান্য গদ্য পাঠ — শব্দার্থ ও উচ্চারণ স্টুডিও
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
                    active ? "bg-emerald-500/25 border-emerald-400 text-slate-900" : "bg-white/95 shadow-2xs border-slate-200 text-slate-700 hover:border-emerald-400/50"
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
                  <span className="text-base sm:text-lg font-extrabold text-slate-900">{activeWord.word}</span>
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
            <p className="text-xs sm:text-sm font-semibold text-slate-900">অর্থ: {activeWord.meaning}</p>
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
              ৪র্থ শ্রেণি • আমার বাংলা বই • NCTB ২০২৬
            </span>
            <h4 className="text-xs sm:text-sm font-bold text-slate-900 truncate">{deck.lesson}</h4>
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
          <span className="truncate">{isPoem ? "আবৃত্তি ও মূলভাব" : "পাঠ ও অনুশীলন"}</span>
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
          <span className="truncate">সংলাপ ও মূল্যবোধ</span>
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
                      active ? "bg-amber-500 text-slate-950 border-amber-300 font-extrabold shadow-sm" : "bg-white shadow-2xs text-amber-900 border-slate-200 font-bold hover:border-amber-400/50"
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
                  <p className="text-sm font-extrabold text-[#006A4E] truncate">শব্দ: {activeYukt.word}</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => handleSpeak(`${activeYukt.cluster} ভেঙে হয় ${activeYukt.breakdown}। যেমন ${activeYukt.word}`)}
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
                    <span className="text-[11px] font-bold text-violet-700 block">{line.speaker}</span>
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
