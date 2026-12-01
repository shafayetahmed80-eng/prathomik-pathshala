"use client";

import { useState } from "react";
import { Volume2, CheckCircle2, RotateCcw } from "lucide-react";
import { toBnDigits } from "@/utils/bnDigits";
import type { DomainVisualStageProps } from "./BanglaSahityaVisualStage";

const U1_CLAP_WORDS = [
  { parts: ["en", "JOY"], stressIdx: 1, full: "enjoy", bn: "উপভোগ করা" },
  { parts: ["WON", "der", "ful"], stressIdx: 0, full: "wonderful", bn: "চমৎকার" },
  { parts: ["bi", "o", "GRAPH", "ies"], stressIdx: 2, full: "biographies", bn: "জীবনীগ্রন্থ" },
  { parts: ["NEIGH", "bour", "hood"], stressIdx: 0, full: "neighbourhood", bn: "পাড়া / মহল্লা" },
  { parts: ["com", "PU", "ter"], stressIdx: 1, full: "computer", bn: "কম্পিউটার" },
  { parts: ["po", "TA", "to"], stressIdx: 1, full: "potato", bn: "আলু" },
  { parts: ["thir", "TEEN"], stressIdx: 1, full: "thirteen", bn: "তেরো (১৩)" },
  { parts: ["THIR", "ty"], stressIdx: 0, full: "thirty", bn: "ত্রিশ (৩০)" },
];

const U1_INTONATION_ITEMS = [
  { text: "My name is Rina.", dir: "down" as const, rule: "Statement → স্বর নিচে নামে (↘)" },
  { text: "Are you new here?", dir: "up" as const, rule: "Yes/No Question → স্বর ওপরে ওঠে (↗)" },
  { text: "What about your hobby?", dir: "down" as const, rule: "Wh-Question → স্বর নিচে নামে (↘)" },
  { text: "Can you speak English?", dir: "up" as const, rule: "Yes/No Question → স্বর ওপরে ওঠে (↗)" },
  { text: "Do you like fruits?", dir: "up" as const, rule: "Yes/No Question → স্বর ওপরে ওঠে (↗)" },
  { text: "Why are you late today?", dir: "down" as const, rule: "Wh-Question → স্বর নিচে নামে (↘)" },
];

const U2_GARDEN_ZONES = [
  {
    title: "Flower Bed (ফুলের বাগান)",
    emoji: "🌻",
    english: "A swarm of butterflies dances on roses, sunflowers, jasmines and marigolds.",
    bangla: "গোলাপ, সূর্যমুখী, বেলি ও গাঁদা ফুলের ওপর একঝাঁক প্রজাপতি (swarm) নেচে বেড়ায়।",
  },
  {
    title: "Corner Ditch (কোণের ডোবা)",
    emoji: "🐸",
    english: "There is a ditch near the corner of the garden. A group of frogs live there.",
    bangla: "বাগানের কোণের কাছে ছোট ডোবায় একদল ব্যাঙ (a group of frogs) বাস করে।",
  },
  {
    title: "Nearby Trees (পাশের গাছপালা)",
    emoji: "🐦",
    english: "Sometimes, we see a flock of birds sitting on the nearby trees, singing sweet songs.",
    bangla: "পাশের গাছে একঝাঁক পাখি (a flock of birds) বসে মিষ্টি গান গায়।",
  },
  {
    title: "Tools & Compost (যন্ত্র ও জৈব সার)",
    emoji: "🧑‍🌾",
    english: "We use a set of gardening tools like spades, rakes, and sickles, and add compost to make the soil fertile.",
    bangla: "কোদাল, আঁচড়া ও কাস্তে দিয়ে আগাছা পরিষ্কার করে মাটিতে জৈব সার (compost) মেশানো হয়।",
  },
];

const U2_COLLECTIVE_CARDS = [
  { group: "People", phrase: "a band of musicians", bn: "একদল সংগীতশিল্পী", emoji: "🎸" },
  { group: "People", phrase: "a team of actors", bn: "অভিনেতাদের একটি দল", emoji: "🎭" },
  { group: "Animals", phrase: "a swarm of butterflies", bn: "একঝাঁক প্রজাপতি", emoji: "🦋" },
  { group: "Animals", phrase: "a herd of deer", bn: "একপাল হরিণ", emoji: "🦌" },
  { group: "Animals", phrase: "a flock of sheep", bn: "একপাল ভেড়া", emoji: "🐑" },
  { group: "Things", phrase: "a fleet of ships", bn: "জাহাজের বহর", emoji: "🚢" },
  { group: "Things", phrase: "a bunch of flowers", bn: "একগুচ্ছ ফুল", emoji: "💐" },
  { group: "Things", phrase: "a pair of shoes", bn: "একজোড়া জুতা", emoji: "👟" },
];

const U3_ANTONYMS = [
  { word: "strong", opp: "weak", bn: "শক্তিশালী ↔ দুর্বল", emoji: "💪" },
  { word: "dark", opp: "light", bn: "অন্ধকার ↔ আলো", emoji: "💡" },
  { word: "near", opp: "far", bn: "কাছে ↔ দূরে", emoji: "📍" },
  { word: "clean", opp: "dirty", bn: "পরিষ্কার ↔ ময়লা", emoji: "✨" },
  { word: "quiet", opp: "loud", bn: "শান্ত ↔ উঁচু স্বর", emoji: "🤫" },
  { word: "cold", opp: "warm", bn: "ঠান্ডা ↔ উষ্ণ", emoji: "☕" },
];

const U4_ARTICLE_DRILLS = [
  { blank: "___ uncle", ans: "an", sample: "I have an uncle who is a firefighter.", rule: "'uncle' স্বরধ্বনি (vowel sound) দিয়ে শুরু, তাই 'an'।" },
  { blank: "___ small village", ans: "a", sample: "He lives in a small village.", rule: "'small' ব্যঞ্জনধ্বনি (consonant sound) দিয়ে শুরু, তাই 'a'।" },
  { blank: "___ Meghna river", ans: "the", sample: "The Meghna is a big river.", rule: "নদীর নির্দিষ্ট নামের আগে সর্বদা 'the' বসে।" },
  { blank: "___ old building", ans: "an", sample: "The child was trapped in an old building.", rule: "'old' স্বরধ্বনি দিয়ে শুরু, তাই 'an'।" },
  { blank: "___ elephant", ans: "an", sample: "I saw a lion and an elephant in the zoo.", rule: "'elephant' স্বরধ্বনি দিয়ে শুরু, তাই 'an'।" },
  { blank: "___ sun", ans: "the", sample: "The sun shines brightly in the sky.", rule: "পৃথিবীতে অদ্বিতীয় বস্তুর আগে 'the' বসে।" },
];

const U5_APPLICATION_PARTS = [
  { id: 1, label: "1. Date", line: "21 April 2026", tip: "আবেদনপত্রের একদম ওপরে বাম পাশে তারিখ লিখতে হয়।" },
  { id: 2, label: "2. Recipient", line: "The Headteacher, Raipur Government Primary School, Lakshmipur", tip: "যাঁর কাছে আবেদন করা হচ্ছে তাঁর পদবি ও বিদ্যালয়ের ঠিকানা।" },
  { id: 3, label: "3. Subject", line: "Subject: Application for leave in advance.", tip: "এক লাইনে আবেদনের মূল বিষয় স্পষ্টভাবে লিখতে হয়।" },
  { id: 4, label: "4. Salutation", line: "Dear Sir, / Dear Madam,", tip: "সম্মানসূচক সম্ভাষণ এবং শেষে কমা (,)।" },
  { id: 5, label: "5. Body", line: "With due respect, I would like to state that I am Rashed Alam, a student of Class Five... Therefore, I kindly request you to grant me leave in advance and oblige thereby.", tip: "আবেদনের কারণ ও বিনীত অনুরোধ।" },
  { id: 6, label: "6. Closing", line: "Yours obediently,", tip: "বিদায়ী সৌজন্য প্রকাশ এবং শেষে কমা (,)।" },
  { id: 7, label: "7. Applicant", line: "Rashed Alam • Roll-04, Section-A, Class-Five", tip: "নিচে আবেদনকারীর নাম, রোল, শাখা ও শ্রেণি।" },
];

export default function Class5English2026VisualStage({
  deckId,
  slideId,
  currentSlide,
  deck,
  playChime,
  handleSpeak,
}: DomainVisualStageProps) {
  // Unit 1 states
  const [u1Tab, setU1Tab] = useState<"library" | "clap" | "intonation">("library");
  const [selectedGenre, setSelectedGenre] = useState<number>(0);
  const [clappedIdx, setClappedIdx] = useState<number>(0);
  const [intIdx, setIntIdx] = useState<number>(0);
  const [intGuess, setIntGuess] = useState<"up" | "down" | null>(null);

  // Unit 2 states
  const [u2Tab, setU2Tab] = useState<"garden" | "collective">("garden");
  const [gardenZoneIdx, setGardenZoneIdx] = useState<number>(0);
  const [collectiveIdx, setCollectiveIdx] = useState<number>(0);

  // Unit 3 states
  const [u3Tab, setU3Tab] = useState<"room" | "antonyms">("room");
  const [isQuietVoice, setIsQuietVoice] = useState<boolean>(true);
  const [isLightOn, setIsLightOn] = useState<boolean>(false);
  const [isWarmWater, setIsWarmWater] = useState<boolean>(true);
  const [isBoardClean, setIsBoardClean] = useState<boolean>(false);
  const [flippedAntonym, setFlippedAntonym] = useState<Record<number, boolean>>({});

  // Unit 4 states
  const [u4Tab, setU4Tab] = useState<"heritage" | "articles">("heritage");
  const [u4CardIdx, setU4CardIdx] = useState<number>(0);
  const [artIdx, setArtIdx] = useState<number>(0);
  const [artChoice, setArtChoice] = useState<string | null>(null);

  // Unit 5 states
  const [u5Tab, setU5Tab] = useState<"election" | "application">("election");
  const [votesCast, setVotesCast] = useState<number>(42);
  const [hasVoted, setHasVoted] = useState<boolean>(false);
  const [appPartIdx, setAppPartIdx] = useState<number>(0);

  // Auto-default tab hints from slideId while keeping manual tab switching interactive
  const activeU1Tab = slideId === 5 || slideId === 6 ? (u1Tab === "library" ? "clap" : u1Tab) : slideId === 7 ? (u1Tab === "library" ? "intonation" : u1Tab) : u1Tab;
  const activeU2Tab = slideId >= 5 ? (u2Tab === "garden" ? "collective" : u2Tab) : u2Tab;
  const activeU3Tab = slideId >= 4 ? (u3Tab === "room" ? "antonyms" : u3Tab) : u3Tab;
  const activeU4Tab = slideId >= 6 ? (u4Tab === "heritage" ? "articles" : u4Tab) : u4Tab;
  const activeU5Tab = slideId >= 6 ? (u5Tab === "election" ? "application" : u5Tab) : u5Tab;

  return (
    <div className="w-full h-full min-h-[380px] rounded-3xl bg-slate-900 text-slate-100 border border-slate-800 p-4 sm:p-5 flex flex-col justify-between gap-4 shadow-md">
      {/* Stage Header */}
      <div className="flex items-start justify-between gap-3 border-b border-slate-800 pb-3">
        <div className="flex items-center gap-2.5 min-w-0">
          <span className="w-10 h-10 rounded-2xl bg-emerald-500/15 border border-emerald-400/30 flex items-center justify-center text-xl shrink-0">
            {currentSlide.imageEmoji.split(" ")[0] || "📘"}
          </span>
          <div className="min-w-0">
            <p className="text-[11px] font-semibold text-emerald-300 truncate">
              {deck.unit} • NCTB ২০২৬ ইন্টারেক্টিভ ল্যাব
            </p>
            <h3 className="text-sm sm:text-base font-bold text-white truncate">
              {currentSlide.title}
            </h3>
          </div>
        </div>
        <span className="px-2.5 py-1 rounded-full bg-sky-500/20 border border-sky-400/30 text-sky-200 text-xs font-bold shrink-0">
          স্লাইড {toBnDigits(slideId)}/{toBnDigits(deck.totalSlides)}
        </span>
      </div>

      {/* ============================================================
          UNIT 1: AT THE LIBRARY
      ============================================================ */}
      {deckId === "c5-u1-at-the-library" && (
        <div className="flex-1 flex flex-col gap-3">
          <div className="flex flex-wrap gap-1.5">
            {[
              { id: "library", label: "📚 লাইব্রেরি কর্নার" },
              { id: "clap", label: "👏 সিলেবল ক্ল্যাপ (3.1)" },
              { id: "intonation", label: "🎵 স্বরের ওঠানামা (↗/↘)" },
            ].map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => {
                  setU1Tab(t.id as "library" | "clap" | "intonation");
                  playChime("click");
                }}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-colors ${
                  activeU1Tab === t.id
                    ? "bg-emerald-600 text-white"
                    : "bg-slate-800 text-slate-300 hover:bg-slate-700"
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          {activeU1Tab === "library" && (
            <div className="flex-1 flex flex-col justify-between gap-3 bg-slate-950/70 border border-slate-800 rounded-2xl p-3.5">
              <div className="grid grid-cols-3 gap-2">
                {[
                  { reader: "Rupa", genre: "Storybooks", emoji: "🧚", line: "I love to read storybooks.", bn: "রুপা গল্পের বই ও সায়েন্স ফিকশন ভালোবাসে।" },
                  { reader: "Omar", genre: "Biographies", emoji: "📜", line: "I enjoy reading biographies of famous people.", bn: "ওমর বিখ্যাত ব্যক্তিদের জীবনী পড়তে পছন্দ করে।" },
                  { reader: "Rina", genre: "Science Fiction", emoji: "🚀", line: "I find science fiction very interesting.", bn: "রিনার কাছে সায়েন্স ফিকশন দারুণ আকর্ষণীয়।" },
                ].map((item, idx) => (
                  <button
                    key={item.genre}
                    type="button"
                    onClick={() => {
                      setSelectedGenre(idx);
                      playChime("click");
                      handleSpeak(item.line);
                    }}
                    className={`p-2.5 rounded-xl border text-left transition-all ${
                      selectedGenre === idx
                        ? "bg-emerald-500/20 border-emerald-400 text-white"
                        : "bg-slate-900 border-slate-800 text-slate-300 hover:border-slate-700"
                    }`}
                  >
                    <div className="text-xl mb-1">{item.emoji}</div>
                    <div className="text-xs font-bold text-white">{item.genre}</div>
                    <div className="text-[11px] text-emerald-300">{item.reader}</div>
                  </button>
                ))}
              </div>
              <div className="rounded-xl bg-slate-900 border border-slate-800 p-3 flex items-center justify-between gap-3">
                <div>
                  <p className="text-xs font-bold text-amber-300">🪪 Library Card Status (Rupa)</p>
                  <p className="text-xs text-slate-300 mt-0.5">
                    &ldquo;No, I couldn&apos;t borrow books today. I am waiting for the library card.&rdquo;
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => handleSpeak("No, I couldn't. I am waiting for the library card.")}
                  className="p-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white shrink-0"
                  title="বাক্যটি শুনুন"
                >
                  <Volume2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {activeU1Tab === "clap" && (
            <div className="flex-1 flex flex-col justify-between gap-3 bg-slate-950/70 border border-slate-800 rounded-2xl p-3.5">
              <p className="text-xs text-slate-300">
                শব্দে ক্লিক করে <span className="text-amber-300 font-bold">বড় হাতের জোরালো সিলেবলে</span> তালি দাও ও উচ্চারণ শোনো:
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {U1_CLAP_WORDS.map((item, idx) => (
                  <button
                    key={item.full}
                    type="button"
                    onClick={() => {
                      setClappedIdx(idx);
                      playChime("correct");
                      handleSpeak(item.full);
                    }}
                    className={`p-2.5 rounded-xl border text-center transition-all ${
                      clappedIdx === idx
                        ? "bg-amber-500/20 border-amber-400"
                        : "bg-slate-900 border-slate-800 hover:border-slate-700"
                    }`}
                  >
                    <div className="text-xs font-bold flex flex-wrap items-center justify-center gap-0.5">
                      {item.parts.map((part, pIdx) => (
                        <span
                          key={`${item.full}-${pIdx}`}
                          className={
                            pIdx === item.stressIdx
                              ? "px-1 py-0.5 rounded bg-amber-400 text-slate-950 font-bold"
                              : "text-slate-300"
                          }
                        >
                          {part}
                          {pIdx < item.parts.length - 1 ? "-" : ""}
                        </span>
                      ))}
                    </div>
                    <div className="text-[11px] text-slate-400 mt-1">{item.bn}</div>
                  </button>
                ))}
              </div>
              <div className="text-xs text-emerald-300 bg-emerald-950/40 border border-emerald-800/50 rounded-xl px-3 py-2 flex items-center justify-between">
                <span>
                  👏 নির্বাচিত শব্দ: <strong>{U1_CLAP_WORDS[clappedIdx].parts.join("-")}</strong> ({U1_CLAP_WORDS[clappedIdx].bn})
                </span>
                <Volume2 className="w-4 h-4 shrink-0" />
              </div>
            </div>
          )}

          {activeU1Tab === "intonation" && (
            <div className="flex-1 flex flex-col justify-between gap-3 bg-slate-950/70 border border-slate-800 rounded-2xl p-3.5">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold text-sky-300">
                  Activity 3.3.1 বাক্য ({toBnDigits(intIdx + 1)}/{toBnDigits(U1_INTONATION_ITEMS.length)})
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setIntIdx((prev) => (prev + 1) % U1_INTONATION_ITEMS.length);
                    setIntGuess(null);
                    playChime("click");
                  }}
                  className="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-bold text-slate-200"
                >
                  পরের বাক্য →
                </button>
              </div>
              <div className="p-3.5 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-between gap-3">
                <p className="text-base sm:text-lg font-bold text-white">
                  &ldquo;{U1_INTONATION_ITEMS[intIdx].text}&rdquo;
                </p>
                <button
                  type="button"
                  onClick={() => handleSpeak(U1_INTONATION_ITEMS[intIdx].text)}
                  className="p-2 rounded-xl bg-sky-600 hover:bg-sky-500 text-white shrink-0"
                  title="বাক্যটি শুনুন"
                >
                  <Volume2 className="w-4 h-4" />
                </button>
              </div>
              <div className="grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => {
                    setIntGuess("up");
                    playChime(U1_INTONATION_ITEMS[intIdx].dir === "up" ? "correct" : "click");
                  }}
                  className={`py-2.5 px-3 rounded-xl border text-xs font-bold transition-all ${
                    intGuess === "up"
                      ? U1_INTONATION_ITEMS[intIdx].dir === "up"
                        ? "bg-emerald-600 border-emerald-400 text-white"
                        : "bg-rose-900/60 border-rose-500 text-rose-100"
                      : "bg-slate-900 border-slate-700 text-slate-200 hover:border-emerald-400"
                  }`}
                >
                  ↗️ Voice Goes UP (ওপরে ওঠে)
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setIntGuess("down");
                    playChime(U1_INTONATION_ITEMS[intIdx].dir === "down" ? "correct" : "click");
                  }}
                  className={`py-2.5 px-3 rounded-xl border text-xs font-bold transition-all ${
                    intGuess === "down"
                      ? U1_INTONATION_ITEMS[intIdx].dir === "down"
                        ? "bg-emerald-600 border-emerald-400 text-white"
                        : "bg-rose-900/60 border-rose-500 text-rose-100"
                      : "bg-slate-900 border-slate-700 text-slate-200 hover:border-sky-400"
                  }`}
                >
                  ↘️ Voice Goes DOWN (নিচে নামে)
                </button>
              </div>
              {intGuess && (
                <p className="text-xs font-semibold text-emerald-300 bg-slate-900 border border-slate-800 rounded-xl px-3 py-2">
                  ✅ সঠিক নিয়ম: {U1_INTONATION_ITEMS[intIdx].rule}
                </p>
              )}
            </div>
          )}
        </div>
      )}

      {/* ============================================================
          UNIT 2: OUR SCHOOL GARDEN
      ============================================================ */}
      {deckId === "c5-u2-our-school-garden" && (
        <div className="flex-1 flex flex-col gap-3">
          <div className="flex flex-wrap gap-1.5">
            {[
              { id: "garden", label: "🌻 স্কুল বাগান পরিক্রমা (1.1)" },
              { id: "collective", label: "🦋 Collective Noun ল্যাব (3.1)" },
            ].map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => {
                  setU2Tab(t.id as "garden" | "collective");
                  playChime("click");
                }}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-colors ${
                  activeU2Tab === t.id
                    ? "bg-emerald-600 text-white"
                    : "bg-slate-800 text-slate-300 hover:bg-slate-700"
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          {activeU2Tab === "garden" ? (
            <div className="flex-1 flex flex-col justify-between gap-3 bg-slate-950/70 border border-slate-800 rounded-2xl p-3.5">
              <div className="grid grid-cols-2 gap-2">
                {U2_GARDEN_ZONES.map((zone, idx) => (
                  <button
                    key={zone.title}
                    type="button"
                    onClick={() => {
                      setGardenZoneIdx(idx);
                      playChime("click");
                      handleSpeak(zone.english);
                    }}
                    className={`p-2.5 rounded-xl border text-left transition-all flex items-center gap-2.5 ${
                      gardenZoneIdx === idx
                        ? "bg-emerald-500/20 border-emerald-400 text-white"
                        : "bg-slate-900 border-slate-800 text-slate-300 hover:border-slate-700"
                    }`}
                  >
                    <span className="text-2xl">{zone.emoji}</span>
                    <span className="text-xs font-bold leading-snug">{zone.title}</span>
                  </button>
                ))}
              </div>
              <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 space-y-1">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold text-emerald-300">
                    {U2_GARDEN_ZONES[gardenZoneIdx].emoji} {U2_GARDEN_ZONES[gardenZoneIdx].title}
                  </span>
                  <button
                    type="button"
                    onClick={() => handleSpeak(U2_GARDEN_ZONES[gardenZoneIdx].english)}
                    className="p-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white"
                    title="ইংরেজি বাক্যটি শুনুন"
                  >
                    <Volume2 className="w-3.5 h-3.5" />
                  </button>
                </div>
                <p className="text-xs text-white font-medium">
                  {U2_GARDEN_ZONES[gardenZoneIdx].english}
                </p>
                <p className="text-[11px] text-slate-400">
                  {U2_GARDEN_ZONES[gardenZoneIdx].bangla}
                </p>
              </div>
            </div>
          ) : (
            <div className="flex-1 flex flex-col justify-between gap-3 bg-slate-950/70 border border-slate-800 rounded-2xl p-3.5">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {U2_COLLECTIVE_CARDS.map((card, idx) => (
                  <button
                    key={card.phrase}
                    type="button"
                    onClick={() => {
                      setCollectiveIdx(idx);
                      playChime("correct");
                      handleSpeak(card.phrase);
                    }}
                    className={`p-2 rounded-xl border text-left transition-all ${
                      collectiveIdx === idx
                        ? "bg-sky-500/20 border-sky-400 text-white"
                        : "bg-slate-900 border-slate-800 text-slate-300 hover:border-slate-700"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-lg">{card.emoji}</span>
                      <span className="text-[10px] px-1.5 py-0.5 rounded bg-slate-800 text-sky-300 font-semibold">
                        {card.group}
                      </span>
                    </div>
                    <p className="text-xs font-bold text-white mt-1 leading-tight">{card.phrase}</p>
                    <p className="text-[11px] text-slate-400 mt-0.5">{card.bn}</p>
                  </button>
                ))}
              </div>
              <div className="px-3 py-2 rounded-xl bg-slate-900 border border-slate-800 text-xs text-sky-200 flex items-center justify-between">
                <span>
                  নির্বাচিত ফ্রেজ: <strong>{U2_COLLECTIVE_CARDS[collectiveIdx].phrase}</strong> — {U2_COLLECTIVE_CARDS[collectiveIdx].bn}
                </span>
                <Volume2 className="w-4 h-4 shrink-0" />
              </div>
            </div>
          )}
        </div>
      )}

      {/* ============================================================
          UNIT 3: BE QUIET, PLEASE
      ============================================================ */}
      {deckId === "c5-u3-be-quiet-please" && (
        <div className="flex-1 flex flex-col gap-3">
          <div className="flex flex-wrap gap-1.5">
            {[
              { id: "room", label: "🤫 রায়ানের রুম সিমুলেটর (1.1)" },
              { id: "antonyms", label: "🔄 বিপরীত শব্দ ও Imperative" },
            ].map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => {
                  setU3Tab(t.id as "room" | "antonyms");
                  playChime("click");
                }}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-colors ${
                  activeU3Tab === t.id
                    ? "bg-emerald-600 text-white"
                    : "bg-slate-800 text-slate-300 hover:bg-slate-700"
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          {activeU3Tab === "room" ? (
            <div className="flex-1 flex flex-col justify-between gap-3 bg-slate-950/70 border border-slate-800 rounded-2xl p-3.5">
              <div className="grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => {
                    const next = !isQuietVoice;
                    setIsQuietVoice(next);
                    playChime(next ? "correct" : "click");
                    handleSpeak(next ? "Speak in a low voice. Don't be noisy." : "Erhan, be quiet, please! My little sister is sleeping.");
                  }}
                  className={`p-3 rounded-xl border text-left transition-all ${
                    isQuietVoice
                      ? "bg-emerald-500/20 border-emerald-400"
                      : "bg-rose-500/20 border-rose-400"
                  }`}
                >
                  <p className="text-xs font-bold text-white">
                    {isQuietVoice ? "🤫 Low Voice (নীরব কণ্ঠ)" : "📢 Loud Voice (উঁচু স্বর!)"}
                  </p>
                  <p className="text-[11px] text-slate-300 mt-1">
                    {isQuietVoice ? "ছোট বোন শান্তিতে ঘুমাচ্ছে 😴" : "সাবধান! ছোট বোনের ঘুম ভেঙে যাবে!"}
                  </p>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    const next = !isLightOn;
                    setIsLightOn(next);
                    playChime("click");
                    handleSpeak(next ? "Let me turn the light on." : "I can't see it. It's dark here.");
                  }}
                  className={`p-3 rounded-xl border text-left transition-all ${
                    isLightOn
                      ? "bg-amber-500/20 border-amber-400"
                      : "bg-slate-900 border-slate-700"
                  }`}
                >
                  <p className="text-xs font-bold text-white">
                    {isLightOn ? "💡 Light ON (আলো জ্বলছে)" : "🌑 Dark Corner (অন্ধকার)"}
                  </p>
                  <p className="text-[11px] text-slate-300 mt-1">
                    {isLightOn ? "বুকশেলফের পাশে ক্যারম বোর্ড দেখা যাচ্ছে!" : "ক্লিক করে বাতি জ্বালাও"}
                  </p>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    const next = !isWarmWater;
                    setIsWarmWater(next);
                    playChime("click");
                    handleSpeak(next ? "I prefer warm water." : "The water is a bit cold.");
                  }}
                  className="p-3 rounded-xl border bg-slate-900 border-slate-700 hover:border-sky-400 text-left transition-all"
                >
                  <p className="text-xs font-bold text-white">
                    {isWarmWater ? "☕ Warm Water (হালকা গরম পানি)" : "🧊 Cold Water (ঠান্ডা পানি)"}
                  </p>
                  <p className="text-[11px] text-slate-300 mt-1">
                    Drink slowly! (ধীরে ধীরে পান করো)
                  </p>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    const next = !isBoardClean;
                    setIsBoardClean(next);
                    playChime(next ? "correct" : "click");
                    handleSpeak(next ? "Done. Let's play. You go first." : "Oh no, the board looks dirty. Let's clean it.");
                  }}
                  className={`p-3 rounded-xl border text-left transition-all ${
                    isBoardClean
                      ? "bg-emerald-500/20 border-emerald-400"
                      : "bg-slate-900 border-slate-700"
                  }`}
                >
                  <p className="text-xs font-bold text-white">
                    {isBoardClean ? "✨ Clean Carrom Board" : "🧹 Dirty Carrom Board"}
                  </p>
                  <p className="text-[11px] text-slate-300 mt-1">
                    {isBoardClean ? "খেলা শুরু করার জন্য প্রস্তুত!" : "ক্লিক করে বোর্ড পরিষ্কার করো"}
                  </p>
                </button>
              </div>
              <p className="text-xs text-slate-300 bg-slate-900 border border-slate-800 rounded-xl px-3 py-2">
                💡 কার্ডগুলোতে ক্লিক করে সংলাপের বিপরীত অবস্থা (loud/quiet, dark/light, cold/warm, dirty/clean) শোনো!
              </p>
            </div>
          ) : (
            <div className="flex-1 flex flex-col justify-between gap-3 bg-slate-950/70 border border-slate-800 rounded-2xl p-3.5">
              <p className="text-xs text-slate-300">
                কার্ডে ক্লিক করে বিপরীত শব্দ (Antonym) উল্টে দেখো ও উচ্চারণ শোনো:
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {U3_ANTONYMS.map((pair, idx) => {
                  const isFlipped = Boolean(flippedAntonym[idx]);
                  return (
                    <button
                      key={pair.word}
                      type="button"
                      onClick={() => {
                        setFlippedAntonym((prev) => ({ ...prev, [idx]: !prev[idx] }));
                        playChime("click");
                        handleSpeak(`${pair.word}, opposite ${pair.opp}`);
                      }}
                      className={`p-2.5 rounded-xl border text-center transition-all ${
                        isFlipped
                          ? "bg-indigo-500/25 border-indigo-400 text-white"
                          : "bg-slate-900 border-slate-800 text-slate-200 hover:border-slate-700"
                      }`}
                    >
                      <div className="text-lg">{pair.emoji}</div>
                      <div className="text-xs font-bold mt-0.5">
                        {pair.word} ↔ <span className="text-emerald-300">{pair.opp}</span>
                      </div>
                      <div className="text-[11px] text-slate-400 mt-0.5">{pair.bn}</div>
                    </button>
                  );
                })}
              </div>
              <div className="px-3 py-2 rounded-xl bg-slate-900 border border-slate-800 text-xs text-emerald-300">
                🗣️ Imperative Formula: <strong>Verb + ...</strong> (Open your book.) | <strong>Don&apos;t + Verb</strong> (Don&apos;t make a noise.) | <strong>Let&apos;s + Verb</strong> (Let&apos;s play carrom.)
              </div>
            </div>
          )}
        </div>
      )}

      {/* ============================================================
          UNIT 4: MY HOME DISTRICT (2026 FATIHA + ARTICLES/CAPITALS)
      ============================================================ */}
      {deckId === "c5-u4-my-home-district" && (
        <div className="flex-1 flex flex-col gap-3">
          <div className="flex flex-wrap gap-1.5">
            {[
              { id: "heritage", label: "🕌 কিশোরগঞ্জ ঐতিহ্য ও গুণীজন" },
              { id: "articles", label: "🅰️ Articles (a, an, the) ল্যাব" },
            ].map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => {
                  setU4Tab(t.id as "heritage" | "articles");
                  playChime("click");
                }}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-colors ${
                  activeU4Tab === t.id
                    ? "bg-emerald-600 text-white"
                    : "bg-slate-800 text-slate-300 hover:bg-slate-700"
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          {activeU4Tab === "heritage" ? (
            <div className="flex-1 flex flex-col justify-between gap-3 bg-slate-950/70 border border-slate-800 rounded-2xl p-3.5">
              <div className="grid grid-cols-2 gap-2">
                {[
                  {
                    title: "নামকরণ (6th Century)",
                    emoji: "📜",
                    en: "Brojakishore or Nandakishore Pramanik established a 'ganj' (business centre) on the Brahmaputra bank.",
                    bn: "‘কিশোর’ ও ‘গঞ্জ’ (ব্যবসাকেন্দ্র) মিলে কিশোরগঞ্জ নামকরণ।",
                  },
                  {
                    title: "ভূগোল ও ৫ নদী",
                    emoji: "🌊",
                    en: "2,688 sq km, 8 municipalities, 13 upazilas. Rivers: Old Brahmaputra, Meghna, Kaalni, Suti and Narasunda.",
                    bn: "আয়তন ২,৬৮৮ বর্গকিমি; শহরের ভেতর দিয়ে বয়ে গেছে নরসুন্দা নদী।",
                  },
                  {
                    title: "সাহিত্য ও শিল্পকলা",
                    emoji: "🪶",
                    en: "Home of Maimansingha Gitika, first female poet Chandrabati, Upendrakishore, Sukumar Roy and painter Zainul Abedin.",
                    bn: "চন্দ্রাবতী, উপেন্দ্রকিশোর, সুকুমার রায় ও শিল্পাচার্য জয়নুল আবেদিনের জন্মভূমি।",
                  },
                  {
                    title: "ঐতিহাসিক স্থানসমূহ",
                    emoji: "🕌",
                    en: "Solakia Eidgah, Shahidi Mosque, Pagla Mosque, Shiva Temple, Fort of Isha Khan in Jangalbari & Shah Mahmud Mosque.",
                    bn: "শোলাকিয়া ঈদগাহ, জঙ্গলবাড়ি দুর্গ, পাগলা ও শাহ মাহমুদ মসজিদ।",
                  },
                ].map((card, idx) => (
                  <button
                    key={card.title}
                    type="button"
                    onClick={() => {
                      setU4CardIdx(idx);
                      playChime("click");
                      handleSpeak(card.en);
                    }}
                    className={`p-2.5 rounded-xl border text-left transition-all ${
                      u4CardIdx === idx
                        ? "bg-teal-500/20 border-teal-400 text-white"
                        : "bg-slate-900 border-slate-800 text-slate-300 hover:border-slate-700"
                    }`}
                  >
                    <div className="text-lg">{card.emoji}</div>
                    <div className="text-xs font-bold text-white mt-0.5">{card.title}</div>
                    <div className="text-[11px] text-slate-400 mt-0.5 line-clamp-2">{card.bn}</div>
                  </button>
                ))}
              </div>
              <div className="px-3 py-2 rounded-xl bg-slate-900 border border-slate-800 text-xs text-teal-200 flex items-center justify-between gap-2">
                <span>👧 Fatiha (Class 5, Tomaltola GPS): &ldquo;I feel proud that I was born in Kishoreganj.&rdquo;</span>
                <button
                  type="button"
                  onClick={() => handleSpeak("I feel proud that I was born in Kishoreganj.")}
                  className="p-1.5 rounded-lg bg-teal-600 hover:bg-teal-500 text-white shrink-0"
                  title="বাক্যটি শুনুন"
                >
                  <Volume2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ) : (
            <div className="flex-1 flex flex-col justify-between gap-3 bg-slate-950/70 border border-slate-800 rounded-2xl p-3.5">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold text-violet-300">
                  Article Tester ({toBnDigits(artIdx + 1)}/{toBnDigits(U4_ARTICLE_DRILLS.length)})
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setArtIdx((prev) => (prev + 1) % U4_ARTICLE_DRILLS.length);
                    setArtChoice(null);
                    playChime("click");
                  }}
                  className="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-bold text-slate-200"
                >
                  পরের প্রশ্ন →
                </button>
              </div>
              <div className="p-3.5 rounded-xl bg-slate-900 border border-slate-800 text-center">
                <p className="text-base sm:text-lg font-bold text-white">
                  {U4_ARTICLE_DRILLS[artIdx].blank}
                </p>
                <p className="text-xs text-slate-400 mt-1">
                  সঠিক Article বেছে নাও:
                </p>
              </div>
              <div className="grid grid-cols-3 gap-2">
                {["a", "an", "the"].map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => {
                      setArtChoice(opt);
                      const ok = opt === U4_ARTICLE_DRILLS[artIdx].ans;
                      playChime(ok ? "correct" : "click");
                      if (ok) handleSpeak(U4_ARTICLE_DRILLS[artIdx].sample);
                    }}
                    className={`py-2 rounded-xl border text-sm font-bold transition-all ${
                      artChoice === opt
                        ? opt === U4_ARTICLE_DRILLS[artIdx].ans
                          ? "bg-emerald-600 border-emerald-400 text-white"
                          : "bg-rose-900/60 border-rose-500 text-rose-100"
                        : "bg-slate-900 border-slate-700 text-white hover:border-violet-400"
                    }`}
                  >
                    {opt}
                  </button>
                ))}
              </div>
              {artChoice && (
                <p className="text-xs text-emerald-300 bg-slate-900 border border-slate-800 rounded-xl px-3 py-2">
                  ✅ <strong>{U4_ARTICLE_DRILLS[artIdx].sample}</strong> — {U4_ARTICLE_DRILLS[artIdx].rule}
                </p>
              )}
            </div>
          )}
        </div>
      )}

      {/* ============================================================
          UNIT 5: STUDENT COUNCIL (ELECTION + 7-PART APPLICATION)
      ============================================================ */}
      {deckId === "c5-u5-student-council" && (
        <div className="flex-1 flex flex-col gap-3">
          <div className="flex flex-wrap gap-1.5">
            {[
              { id: "election", label: "🗳️ নির্বাচন ও Future ('will')" },
              { id: "application", label: "✉️ আবেদনপত্রের ৭ অংশ (5.1)" },
            ].map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => {
                  setU5Tab(t.id as "election" | "application");
                  playChime("click");
                }}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-colors ${
                  activeU5Tab === t.id
                    ? "bg-emerald-600 text-white"
                    : "bg-slate-800 text-slate-300 hover:bg-slate-700"
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          {activeU5Tab === "election" ? (
            <div className="flex-1 flex flex-col justify-between gap-3 bg-slate-950/70 border border-slate-800 rounded-2xl p-3.5">
              <div className="grid grid-cols-3 gap-2 text-center">
                <div className="p-2.5 rounded-xl bg-slate-900 border border-slate-800">
                  <div className="text-base font-bold text-sky-300">Classes 3–5</div>
                  <div className="text-[11px] text-slate-400">ভোটার ও প্রার্থী</div>
                </div>
                <div className="p-2.5 rounded-xl bg-slate-900 border border-slate-800">
                  <div className="text-base font-bold text-amber-300">{toBnDigits(17)} জন</div>
                  <div className="text-[11px] text-slate-400">মোট প্রার্থী (Candidates)</div>
                </div>
                <div className="p-2.5 rounded-xl bg-slate-900 border border-slate-800">
                  <div className="text-base font-bold text-emerald-300">{toBnDigits(7)}টি পদ</div>
                  <div className="text-[11px] text-slate-400">নির্বাচিত পদ (Positions)</div>
                </div>
              </div>

              <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 space-y-1.5">
                <p className="text-xs font-bold text-emerald-300">👩‍🎓 Sadia&apos;s Future Pledges (Simple Future: will + verb)</p>
                {[
                  "I'll assist the teachers to make our school a better place.",
                  "I'll try to keep the school clean.",
                  "I'll help the students with their needs.",
                ].map((pledge) => (
                  <button
                    key={pledge}
                    type="button"
                    onClick={() => {
                      playChime("click");
                      handleSpeak(pledge);
                    }}
                    className="w-full text-left px-2.5 py-1.5 rounded-lg bg-slate-950 hover:bg-slate-800 text-xs text-slate-200 flex items-center justify-between gap-2"
                  >
                    <span>• {pledge}</span>
                    <Volume2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  </button>
                ))}
              </div>

              <div className="flex items-center justify-between gap-3">
                <span className="text-xs text-slate-300">
                  🗳️ ব্যালট বক্সে মোট ভোট: <strong className="text-white">{toBnDigits(votesCast)}</strong>
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    disabled={hasVoted}
                    onClick={() => {
                      setVotesCast((v) => v + 1);
                      setHasVoted(true);
                      playChime("fanfare");
                      handleSpeak("We will vote to choose our student council leaders!");
                    }}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 ${
                      hasVoted
                        ? "bg-emerald-700/50 text-emerald-200 cursor-default"
                        : "bg-pink-600 hover:bg-pink-500 text-white"
                    }`}
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    {hasVoted ? "ভোট সম্পন্ন!" : "ব্যালটে ভোট দাও"}
                  </button>
                  {hasVoted && (
                    <button
                      type="button"
                      onClick={() => setHasVoted(false)}
                      className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300"
                      title="পুনরায় চেষ্টা করো"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </div>
            </div>
          ) : (
            <div className="flex-1 flex flex-col justify-between gap-3 bg-slate-950/70 border border-slate-800 rounded-2xl p-3.5">
              <div className="flex flex-wrap gap-1.5">
                {U5_APPLICATION_PARTS.map((part, idx) => (
                  <button
                    key={part.id}
                    type="button"
                    onClick={() => {
                      setAppPartIdx(idx);
                      playChime("click");
                      handleSpeak(part.line);
                    }}
                    className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition-all ${
                      appPartIdx === idx
                        ? "bg-sky-500 text-slate-950"
                        : "bg-slate-900 border border-slate-800 text-slate-300 hover:border-slate-700"
                    }`}
                  >
                    {part.label}
                  </button>
                ))}
              </div>

              <div className="p-3.5 rounded-xl bg-slate-900 border border-slate-800 space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold text-sky-300">
                    {U5_APPLICATION_PARTS[appPartIdx].label}
                  </span>
                  <button
                    type="button"
                    onClick={() => handleSpeak(U5_APPLICATION_PARTS[appPartIdx].line)}
                    className="p-1.5 rounded-lg bg-sky-600 hover:bg-sky-500 text-white"
                    title="উচ্চারণ শুনুন"
                  >
                    <Volume2 className="w-3.5 h-3.5" />
                  </button>
                </div>
                <p className="text-xs sm:text-sm font-semibold text-white bg-slate-950 border border-slate-800 rounded-lg p-2.5">
                  {U5_APPLICATION_PARTS[appPartIdx].line}
                </p>
                <p className="text-xs text-emerald-300">
                  💡 {U5_APPLICATION_PARTS[appPartIdx].tip}
                </p>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
