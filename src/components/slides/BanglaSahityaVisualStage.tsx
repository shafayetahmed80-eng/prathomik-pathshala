"use client";

import { useState } from "react";
import { Volume2 } from "lucide-react";
import type { SlideDeck, SlideItem } from "@/data/slidesTypes";
import { toBnDigits } from "@/utils/bnDigits";
import type { StageChimeType } from "./SlideVisualStageHost";

export interface DomainVisualStageProps {
  deckId: string;
  slideId: number;
  currentSlide: SlideItem;
  deck: SlideDeck;
  playChime: (type: StageChimeType) => void;
  handleSpeak: (text: string) => void;
  isFullTheater?: boolean;
}

const SWARABARNA_DATA = [
  { letter: "অ", word: "অজগর", emoji: "🐍", matra: "পূর্ণমাত্রা", line: "অ-তে অজগরটি আসছে তেড়ে" },
  { letter: "আ", word: "আম", emoji: "🥭", matra: "পূর্ণমাত্রা", line: "আ-তে আমটি আমি খাব পেড়ে" },
  { letter: "ই", word: "ইলিশ", emoji: "🐟", matra: "পূর্ণমাত্রা", line: "ই-তে ইলিশ ভাজা খেতে মজা" },
  { letter: "ঈ", word: "ঈগল", emoji: "🦅", matra: "পূর্ণমাত্রা", line: "ঈ-তে ঈগল হলো পাখির রাজা" },
  { letter: "উ", word: "উট", emoji: "🐪", matra: "পূর্ণমাত্রা", line: "উ-তে উট চলেছে মরুর দেশে" },
  { letter: "ঊ", word: "ঊষা", emoji: "🌅", matra: "পূর্ণমাত্রা", line: "ঊ-তে ঊষা হাসে পূর্ব আকাশে" },
  { letter: "ঋ", word: "ঋতু", emoji: "🌸", matra: "অর্ধমাত্রা", line: "ঋ-তে ষড়ঋতুর দেশ আমাদের" },
  { letter: "এ", word: "একতারা", emoji: "🪕", matra: "মাত্রাহীন", line: "এ-তে একতারাটি বাজে বেশ" },
  { letter: "ঐ", word: "ঐরাবত", emoji: "🐘", matra: "মাত্রাহীন", line: "ঐ-তে ঐরাবতের বড় বেশ" },
  { letter: "ও", word: "ওল", emoji: "🥔", matra: "মাত্রাহীন", line: "ও-তে ওল খেয়ো না ধরবে গলা" },
  { letter: "ঔ", word: "ঔষধ", emoji: "💊", matra: "মাত্রাহীন", line: "ঔ-তে ঔষধ খেতে মিছে বলা" },
];

const SEASONS_DATA = [
  {
    name: "গ্রীষ্ম",
    months: "বৈশাখ ও জ্যৈষ্ঠ",
    emoji: "🥭",
    badge: "মধুমাস ও ফলের সমারোহ",
    desc: "প্রখর রোদ থাকলেও আম, জাম, কাঁঠাল ও লিচুতে ভরে ওঠে বাংলার প্রকৃতি।",
  },
  {
    name: "বর্ষা",
    months: "আষাঢ় ও শ্রাবণ",
    emoji: "🌧️",
    badge: "রিমঝিম বৃষ্টি ও কদম ফুল",
    desc: "আকাশে ঘন কালো মেঘ, ঝমঝম বৃষ্টি, ভরা নদী ও কদম-কেয়া ফুলের সুবাস।",
  },
  {
    name: "শরৎ",
    months: "ভাদ্র ও আশ্বিন",
    emoji: "🌾",
    badge: "নীল আকাশ ও সাদা কাশফুল",
    desc: "নীল আকাশে পেঁজা তুলোর মতো সাদা মেঘ আর নদীর তীরে দোলে সাদা কাশবন।",
  },
  {
    name: "হেমন্ত",
    months: "কার্তিক ও অগ্রহায়ণ",
    emoji: "🍚",
    badge: "সোনালি ধান ও নবান্ন উৎসব",
    desc: "মাঠে পাকা আমন ধানের সোনালি ঢেউ এবং কৃষকের ঘরে ঘরে নবান্নের পিঠা-পায়েস।",
  },
  {
    name: "শীত",
    months: "পৌষ ও মাঘ",
    emoji: "❄️",
    badge: "শিশিরভেজা সকাল ও পিঠাপুলি",
    desc: "কুয়াশাচ্ছন্ন সকাল, খেজুরের মিষ্টি রস, ভাপা পিঠা এবং টাটকা শাকসবজি।",
  },
  {
    name: "বসন্ত",
    months: "ফাল্গুন ও চৈত্র",
    emoji: "🌺",
    badge: "ঋতুরাজ ও কোকিলের কুহুতান",
    desc: "গাছে গাছে কচি সবুজ পাতা, লাল পলাশ-শিমুল ফুল এবং কোকিলের মিষ্টি গান।",
  },
];

const C1_RHYME_CARDS = [
  {
    title: "আতা গাছের তোতা পাখি",
    emoji: "🦜",
    line: "আতা গাছে তোতা পাখি",
    rhyme: "পাখি — ডাকি (অন্ত্যমিল)",
  },
  {
    title: "ডালিম গাছের মউ",
    emoji: "🐝",
    line: "ডালিম গাছে মউ",
    rhyme: "মউ — বউ (অন্ত্যমিল)",
  },
  {
    title: "বাঘ ও রাখালের শিক্ষা",
    emoji: "🐑",
    line: "সদা সত্য কথা বলব, কখনো মিথ্যা বলব না।",
    rhyme: "সততা ও বিশ্বাস",
  },
];

const C2_SCHOOL_TABS = [
  {
    title: "আমার পরিচয়পত্র",
    emoji: "🪪",
    headline: "নাম: রাফি • শ্রেণি: দ্বিতীয়",
    detail: "বিদ্যালয়: সবুজপুর সরকারি প্রাথমিক বিদ্যালয় • আমরা নিয়মিত স্কুলে যাই।",
  },
  {
    title: "যুক্তবর্ণ বিশ্লেষণ",
    emoji: "✍️",
    headline: "স্ক = স + ক  |  ন্ধ = ন + ধ",
    detail: "স্কুল (স+ক), শ্রেণি (শ+র-ফলা), বন্ধু (ন+ধ), পরিষ্কার (ষ+ক)।",
  },
  {
    title: "পরিচ্ছন্ন বিদ্যালয়",
    emoji: "🌻",
    headline: "ফুলের বাগান ও খেলার মাঠ",
    detail: "ময়লার ঝুড়িতে কাগজ ফেলি, বাগানে পানি দিই ও সহপাঠীদের সাহায্য করি।",
  },
];

export default function BanglaSahityaVisualStage({
  deckId,
  slideId,
  deck,
  playChime,
  handleSpeak,
  isFullTheater = false,
}: DomainVisualStageProps) {
  const [selectedVowelIdx, setSelectedVowelIdx] = useState<number>(0);
  const [selectedSeasonIdx, setSelectedSeasonIdx] = useState<number>(0);
  const [selectedCardIdx, setSelectedCardIdx] = useState<number>(0);

  const activeVowel = SWARABARNA_DATA[selectedVowelIdx] || SWARABARNA_DATA[0];
  const activeSeason = SEASONS_DATA[selectedSeasonIdx] || SEASONS_DATA[0];

  return (
    <div
      className={`w-full h-full rounded-3xl vs-storybook-canvas border p-4 sm:p-5 flex flex-col justify-between text-slate-900 shadow-md select-none ${
        isFullTheater ? "min-h-[470px]" : "min-h-[380px]"
      }`}
    >
      {/* Top Banner */}
      <div className="flex items-center justify-between gap-2 pb-3 border-b border-[var(--vs-border)]">
        <div className="flex items-center gap-2.5 min-w-0">
          <span className="w-10 h-10 rounded-2xl bg-emerald-500/20 border border-emerald-400/40 flex items-center justify-center text-xl shrink-0">
            {deck.thumbnailEmoji || "অ"}
          </span>
          <div className="min-w-0">
            <span className="text-[11px] font-bold text-[#006A4E] block truncate">
              {deck.grade} • {deck.subject}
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

      {/* Mode 1: Pre-Primary Swarabarna Studio */}
      {deckId === "pp-bangla-swarabarna" && (
        <div className="my-3 flex-1 flex flex-col justify-between gap-3">
          <div className="p-3.5 rounded-2xl bg-white/95 shadow-2xs border border-emerald-500/30 flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <span className="w-16 h-16 rounded-2xl bg-emerald-500/20 border border-emerald-400/40 flex items-center justify-center text-4xl font-extrabold text-[#006A4E]">
                {activeVowel.letter}
              </span>
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-2xl">{activeVowel.emoji}</span>
                  <span className="text-lg sm:text-xl font-bold text-slate-900">
                    {activeVowel.word}
                  </span>
                  <span className="text-[10px] px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-900 border border-amber-400/30 font-semibold">
                    {activeVowel.matra}
                  </span>
                </div>
                <p className="text-xs text-slate-700 mt-1">{activeVowel.line}</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => {
                playChime("click");
                handleSpeak(`${activeVowel.letter}। ${activeVowel.line}`);
              }}
              className="px-3 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold inline-flex items-center gap-1.5 shrink-0 cursor-pointer"
            >
              <Volume2 className="w-4 h-4" />
              <span>শুনুন</span>
            </button>
          </div>

          <div>
            <p className="text-[11px] font-semibold text-[#006A4E] mb-2">
              যেকোনো স্বরবর্ণে ক্লিক করে ছবি ও উচ্চারণ শোনো:
            </p>
            <div className="grid grid-cols-6 sm:grid-cols-11 gap-1.5">
              {SWARABARNA_DATA.map((item, idx) => {
                const active = idx === selectedVowelIdx;
                return (
                  <button
                    key={item.letter}
                    type="button"
                    onClick={() => {
                      setSelectedVowelIdx(idx);
                      playChime("click");
                      handleSpeak(`${item.letter}-তে ${item.word}`);
                    }}
                    className={`py-2 rounded-xl text-sm sm:text-base font-bold border transition-all cursor-pointer ${
                      active
                        ? "bg-emerald-500 text-slate-950 border-emerald-300 shadow-sm"
                        : "bg-white shadow-2xs text-slate-800 border-slate-200 hover:border-emerald-400/60"
                    }`}
                  >
                    {item.letter}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Mode 2: Class 4 Six Seasons Wheel */}
      {deckId === "c4-bangla-rupmoy-bangladesh" && (
        <div className="my-3 flex-1 flex flex-col justify-between gap-3">
          <div className="grid grid-cols-3 sm:grid-cols-6 gap-1.5">
            {SEASONS_DATA.map((s, idx) => {
              const active = idx === selectedSeasonIdx;
              return (
                <button
                  key={s.name}
                  type="button"
                  onClick={() => {
                    setSelectedSeasonIdx(idx);
                    playChime("click");
                    handleSpeak(`${s.name}কাল: ${s.months}। ${s.desc}`);
                  }}
                  className={`p-2 rounded-xl border text-center transition-all cursor-pointer ${
                    active
                      ? "bg-emerald-600 text-white border-emerald-300"
                      : "bg-white shadow-2xs text-slate-700 border-slate-200 hover:bg-slate-100"
                  }`}
                >
                  <span className="text-xl block">{s.emoji}</span>
                  <span className="text-xs font-bold block mt-0.5">{s.name}</span>
                </button>
              );
            })}
          </div>

          <div className="p-4 rounded-2xl bg-white/95 shadow-2xs border border-emerald-500/30 space-y-2">
            <div className="flex items-center justify-between gap-2 flex-wrap">
              <div className="flex items-center gap-2">
                <span className="text-3xl">{activeSeason.emoji}</span>
                <div>
                  <h5 className="text-base sm:text-lg font-bold text-slate-900">
                    {activeSeason.name}কাল ({activeSeason.months})
                  </h5>
                  <span className="text-xs font-semibold text-amber-800">
                    {activeSeason.badge}
                  </span>
                </div>
              </div>
              <button
                type="button"
                onClick={() => handleSpeak(activeSeason.desc)}
                className="px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
              >
                <Volume2 className="w-3.5 h-3.5" />
                <span>বর্ণনা শুনুন</span>
              </button>
            </div>
            <p className="text-xs sm:text-sm text-slate-800 leading-relaxed">
              {activeSeason.desc}
            </p>
          </div>
        </div>
      )}

      {/* Mode 3: Class 1 Rhyme & Class 2 School Studio */}
      {deckId !== "pp-bangla-swarabarna" &&
        deckId !== "c4-bangla-rupmoy-bangladesh" && (
          <div className="my-3 flex-1 flex flex-col justify-between gap-3">
            {(() => {
              const isC1 = deckId === "c1-bangla-ata-gache-tota";
              const items = isC1 ? C1_RHYME_CARDS : C2_SCHOOL_TABS;
              const safeIdx = selectedCardIdx % items.length;

              return (
                <>
                  <div className="grid grid-cols-3 gap-2">
                    {items.map((item, idx) => (
                      <button
                        key={item.title}
                        type="button"
                        onClick={() => {
                          setSelectedCardIdx(idx);
                          playChime("click");
                        }}
                        className={`p-2.5 rounded-xl border text-xs font-bold transition-all cursor-pointer ${
                          safeIdx === idx
                            ? "bg-emerald-600 text-white border-emerald-300"
                            : "bg-white shadow-2xs text-slate-700 border-slate-200 hover:bg-slate-100"
                        }`}
                      >
                        <span className="text-xl block mb-1">{item.emoji}</span>
                        <span>{item.title}</span>
                      </button>
                    ))}
                  </div>

                  <div className="p-4 rounded-2xl bg-white/95 shadow-2xs border border-emerald-500/30 space-y-2">
                    {isC1 ? (
                      <>
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-xs font-bold text-amber-800">
                            {C1_RHYME_CARDS[safeIdx].rhyme}
                          </span>
                          <button
                            type="button"
                            onClick={() => handleSpeak(C1_RHYME_CARDS[safeIdx].line)}
                            className="px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
                          >
                            <Volume2 className="w-3.5 h-3.5" />
                            <span>আবৃত্তি শুনুন</span>
                          </button>
                        </div>
                        <p className="text-base sm:text-lg font-bold text-slate-900">
                          “{C1_RHYME_CARDS[safeIdx].line}”
                        </p>
                      </>
                    ) : (
                      <>
                        <div className="flex items-center justify-between gap-2">
                          <h5 className="text-sm sm:text-base font-bold text-[#006A4E]">
                            {C2_SCHOOL_TABS[safeIdx].headline}
                          </h5>
                          <button
                            type="button"
                            onClick={() =>
                              handleSpeak(
                                `${C2_SCHOOL_TABS[safeIdx].headline}। ${C2_SCHOOL_TABS[safeIdx].detail}`
                              )
                            }
                            className="px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
                          >
                            <Volume2 className="w-3.5 h-3.5" />
                            <span>শুনুন</span>
                          </button>
                        </div>
                        <p className="text-xs sm:text-sm text-slate-800 leading-relaxed">
                          {C2_SCHOOL_TABS[safeIdx].detail}
                        </p>
                      </>
                    )}
                  </div>
                </>
              );
            })()}
          </div>
        )}

      {/* Footer Note */}
      <div className="pt-2.5 border-t border-[var(--vs-border)] flex items-center justify-between text-[11px] text-slate-600">
        <span>এনসিটিবি বাংলা সাহিত্য ও ভাষা স্টুডিও ২০২৬</span>
        <span className="text-[#006A4E] font-semibold">ক্লিক করে উচ্চারণ শুনুন</span>
      </div>
    </div>
  );
}
