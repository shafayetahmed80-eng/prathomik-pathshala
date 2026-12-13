"use client";

import { useState } from "react";
import {
  BookOpen,
  Calendar,
  CheckCircle2,
  ClipboardList,
  Layers,
  MessageSquare,
  Palette,
  ShieldAlert,
  Sparkles,
  Volume2,
} from "lucide-react";
import type { DomainVisualStageProps } from "./BanglaSahityaVisualStage";
import { toBnDigits } from "@/utils/bnDigits";

type EngTab = "lab" | "vocab" | "dialogue";

const ALPHABET_C2 = [
  { letter: "aA", word: "ant" }, { letter: "bB", word: "bat" }, { letter: "cC", word: "cup" },
  { letter: "dD", word: "doll" }, { letter: "eE", word: "ear" }, { letter: "fF", word: "frog" },
  { letter: "gG", word: "goat" }, { letter: "hH", word: "hen" }, { letter: "iI", word: "igloo" },
  { letter: "jJ", word: "jute" }, { letter: "kK", word: "kitten" }, { letter: "lL", word: "lion" },
  { letter: "mM", word: "mango" }, { letter: "nN", word: "net" }, { letter: "oO", word: "orange" },
  { letter: "pP", word: "pen" }, { letter: "qQ", word: "quilt" }, { letter: "rR", word: "rose" },
  { letter: "sS", word: "sun" }, { letter: "tT", word: "telescope" }, { letter: "uU", word: "uniform" },
  { letter: "vV", word: "vase" }, { letter: "wW", word: "wheel" }, { letter: "xX", word: "x-ray" },
  { letter: "yY", word: "yolk" }, { letter: "zZ", word: "zebra" },
];

const WEEKDAYS_C2 = [
  { day: "Sunday", rima: "Father gave Rima a seed.", birds: "There were 2 eggs in a nest." },
  { day: "Monday", rima: "Rima put the seed in soil in a tub.", birds: "Two little birds came out of the eggs." },
  { day: "Tuesday", rima: "Rima watered the seed carefully.", birds: "The two little birds sang sweetly." },
  { day: "Wednesday", rima: "Rima put the tub in bright sunlight.", birds: "They danced merrily in the nest." },
  { day: "Thursday", rima: "Rima watered the tub again.", birds: "They sat quietly on a branch." },
  { day: "Friday", rima: "Rima waited patiently for it to grow.", birds: "They played together happily." },
  { day: "Saturday", rima: "A small plant grew out with 2 leaves.", birds: "The two birds flew away into the sky." },
];

const PHONICS_TESTS_U6 = [
  { mode: "Initial", pair: "ant & apple", verdict: "Same (S)", note: "Both begin with /æ/ (like ash)" },
  { mode: "Initial", pair: "cot & cat", verdict: "Same (S)", note: "Both begin with hard /k/ sound" },
  { mode: "Initial", pair: "mat & fan", verdict: "Different (D)", note: "/m/ vs /f/ initial sound" },
  { mode: "Final", pair: "vat & rat", verdict: "Same (S)", note: "Both end with -t (like cat, bat)" },
  { mode: "Final", pair: "jug & flag", verdict: "Same (S)", note: "Both end with -g sound" },
  { mode: "Final", pair: "tall & bell", verdict: "Same (S)", note: "Both end with -l sound" },
  { mode: "Final", pair: "fan & bus", verdict: "Different (D)", note: "-n vs -s final sound" },
];

const RAINBOW_OBJECTS_U7 = [
  { colour: "Red", hex: "#ef4444", obj: "Red rose", bn: "লাল গোলাপ" },
  { colour: "Orange", hex: "#f97316", obj: "Orange carrot", bn: "কমলা গাজর" },
  { colour: "Yellow", hex: "#eab308", obj: "Yellow banana", bn: "হলুদ কলা" },
  { colour: "Green", hex: "#10b981", obj: "Green parrot", bn: "সবুজ টিয়া" },
  { colour: "Blue", hex: "#38bdf8", obj: "Blue sky", bn: "নীল আকাশ" },
  { colour: "Indigo", hex: "#6366f1", obj: "Indigo kite", bn: "গাঢ় নীল ঘুড়ি" },
  { colour: "Violet", hex: "#a855f7", obj: "Violet balloon", bn: "বেগুনি বেলুন" },
];

const ROAD_SIGNS_U7 = [
  "Signal ahead", "No horn", "Do not enter", "School ahead", "U-Turn",
  "No U-Turn", "No parking", "Turn right", "Turn left", "Zebra crossing",
];

const ANIMALS_HOME_FOOD_U9 = [
  { animal: "Dog", home: "kennel / doghouse", food: "meat", detail: "Lives in a kennel and eats meat." },
  { animal: "Cow", home: "shed / cowshed", food: "grass", detail: "Domestic animal; gives us fresh milk." },
  { animal: "Monkey", home: "tree", food: "fruits & nuts", detail: "Swings on trees and eats fruits and nuts." },
  { animal: "Parrot", home: "nest / tree hole", food: "fruits", detail: "Green bird living in a nest or tree hole." },
  { animal: "Tiger", home: "lair", food: "meat", detail: "Wild animal resting in its lair." },
  { animal: "Crow", home: "nest", food: "grains & insects", detail: "Smart bird eating grains and insects." },
  { animal: "Deer", home: "forest", food: "grass & leaves", detail: "Gentle forest animal eating grass and leaves." },
];

export default function Class2English2026VisualStage({
  deckId,
  currentSlide,
  deck,
  playChime,
  handleSpeak,
}: DomainVisualStageProps) {
  const [tab, setTab] = useState<EngTab>("lab");
  const [letterIdx, setLetterIdx] = useState(0);
  const [u2Mode, setU2Mode] = useState<"alpha" | "nums">("alpha");
  const [dayIdx, setDayIdx] = useState(0);
  const [u7Mode, setU7Mode] = useState<"rainbow" | "lights" | "signs">("rainbow");
  const [rainbowIdx, setRainbowIdx] = useState(0);
  const [trafficColor, setTrafficColor] = useState<"red" | "yellow" | "green">("red");
  const [articleIdx, setArticleIdx] = useState(0);
  const [animalIdx, setAnimalIdx] = useState(0);
  const [pebbleCount, setPebbleCount] = useState(1);
  const [u10Story, setU10Story] = useState<"crow" | "frogs">("crow");

  const vocabList = deck.slides[2]?.content.vocabulary ?? [];
  const dialogueList = deck.slides[1]?.content.dialogue ?? [];

  const articleItems = [
    { phrase: "a health worker (Rahela)", rule: "'a' before consonant /h/ sound" },
    { phrase: "a farmer (Akbar Ali)", rule: "'a' before consonant /f/ sound" },
    { phrase: "an apple / orange", rule: "'an' before vowel sounds a, e, i, o, u" },
    { phrase: "an eraser / umbrella", rule: "'an' before vowel sounds" },
    { phrase: "the sun / the moon", rule: "'the' for unique things" },
  ];

  return (
    <div className="w-full h-full vs-storybook-canvas border rounded-3xl p-4 sm:p-5 flex flex-col justify-between gap-4 text-slate-900 select-none overflow-y-auto">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--vs-border)] pb-3">
        <div className="min-w-0">
          <div className="flex items-center gap-2 text-xs text-[#38bdf8] font-medium">
            <BookOpen className="w-4 h-4 shrink-0" strokeWidth={1.5} />
            <span className="truncate">
              {deck.grade} • {deck.subject} ({deck.unit})
            </span>
          </div>
          <h3 className="text-sm sm:text-base font-semibold text-slate-900 mt-0.5 truncate">
            {currentSlide.title}
          </h3>
        </div>

        <button
          type="button"
          onClick={() => {
            playChime("click");
            handleSpeak(currentSlide.content.englishText?.[0] || currentSlide.title);
          }}
          className="h-8 px-3 rounded-lg bg-white/95 shadow-2xs hover:bg-[var(--vs-tint)] border border-[var(--vs-border)] text-xs font-medium text-[#7dd3fc] inline-flex items-center gap-1.5 transition-colors cursor-pointer"
        >
          <Volume2 className="w-3.5 h-3.5" strokeWidth={1.5} />
          <span>Listen</span>
        </button>
      </div>

      {/* Top Mode Tabs */}
      <div className="flex flex-wrap gap-2">
        {(
          [
            { id: "lab", label: "Unit Interactive Lab", icon: Sparkles },
            { id: "vocab", label: "Key Words & Meaning", icon: Layers },
            { id: "dialogue", label: "Dialogue & Pairwork", icon: MessageSquare },
          ] as const
        ).map((item) => {
          const Icon = item.icon;
          const active = tab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                playChime("click");
                setTab(item.id);
              }}
              className={`h-8 px-3 rounded-lg text-xs font-medium border inline-flex items-center gap-1.5 transition-colors cursor-pointer ${
                active
                  ? "bg-[var(--vs-tint)] border-[#38bdf8]/60 text-[#7dd3fc]"
                  : "bg-white/95 shadow-2xs border-[var(--vs-border)] text-slate-600 hover:bg-slate-100 hover:text-slate-900"
              }`}
            >
              <Icon className="w-3.5 h-3.5" strokeWidth={1.5} />
              <span>{item.label}</span>
            </button>
          );
        })}
      </div>

      {/* TAB 1: UNIT-AWARE LAB */}
      {tab === "lab" && (
        <div className="flex-1 flex flex-col gap-3">
          {/* UNIT 2: Alphabet & Numbers 1-30 */}
          {deckId.includes("u2-alphabet") && (
            <div className="bg-white/95 shadow-2xs border border-[var(--vs-border)] rounded-xl p-4 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-medium text-[#7dd3fc]">
                  Unit 2 Explorer: aA–zZ & Numbers 1–30
                </span>
                <div className="flex gap-1.5">
                  <button
                    type="button"
                    onClick={() => {
                      playChime("click");
                      setU2Mode("alpha");
                    }}
                    className={`h-7 px-2.5 rounded-md text-xs border transition-colors cursor-pointer ${
                      u2Mode === "alpha"
                        ? "bg-[var(--vs-tint)] border-[#38bdf8]/60 text-[#7dd3fc]"
                        : "bg-[#F8FAFC] border-[var(--vs-border)] text-slate-600"
                    }`}
                  >
                    Alphabet aA–zZ
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      playChime("click");
                      setU2Mode("nums");
                    }}
                    className={`h-7 px-2.5 rounded-md text-xs border transition-colors cursor-pointer ${
                      u2Mode === "nums"
                        ? "bg-[var(--vs-tint)] border-[#38bdf8]/60 text-[#7dd3fc]"
                        : "bg-[#F8FAFC] border-[var(--vs-border)] text-slate-600"
                    }`}
                  >
                    Numbers 1–30
                  </button>
                </div>
              </div>

              {u2Mode === "alpha" ? (
                <>
                  <div className="flex flex-wrap gap-1">
                    {ALPHABET_C2.map((item, idx) => (
                      <button
                        key={item.letter}
                        type="button"
                        onClick={() => {
                          playChime("click");
                          setLetterIdx(idx);
                          handleSpeak(`${item.letter[1]} is for ${item.word}`);
                        }}
                        className={`h-8 px-2 rounded text-xs font-semibold border transition-colors cursor-pointer ${
                          letterIdx === idx
                            ? "bg-[var(--vs-tint)] border-[#38bdf8]/70 text-[#7dd3fc]"
                            : "bg-[#F8FAFC] border-[var(--vs-border)] text-slate-900"
                        }`}
                      >
                        {item.letter}
                      </button>
                    ))}
                  </div>
                  <div className="bg-[#F8FAFC] border border-[var(--vs-border)] rounded-lg p-3 text-sm text-slate-900">
                    Selected: <span className="font-semibold text-[#7dd3fc]">{ALPHABET_C2[letterIdx].letter}</span> —{" "}
                    {ALPHABET_C2[letterIdx].word}
                  </div>
                </>
              ) : (
                <div className="grid grid-cols-6 sm:grid-cols-10 gap-1.5 tabular-nums">
                  {Array.from({ length: 30 }, (_, i) => i + 1).map((n) => (
                    <button
                      key={n}
                      type="button"
                      onClick={() => {
                        playChime("click");
                        handleSpeak(String(n));
                      }}
                      className="h-8 rounded bg-[#F8FAFC] border border-[var(--vs-border)] hover:border-[#38bdf8]/60 text-xs font-semibold text-slate-900 transition-colors cursor-pointer"
                    >
                      {n}
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* UNIT 5: Days of the Week & Seed/Bird Stories */}
          {deckId.includes("u5-days") && (
            <div className="bg-white/95 shadow-2xs border border-[var(--vs-border)] rounded-xl p-4 space-y-3">
              <div className="flex items-center gap-2 text-xs font-medium text-[#7dd3fc]">
                <Calendar className="w-4 h-4" strokeWidth={1.5} />
                <span>7 Days Story Tracker (April 2026 Theme)</span>
              </div>
              <div className="grid grid-cols-4 sm:grid-cols-7 gap-1.5">
                {WEEKDAYS_C2.map((d, idx) => (
                  <button
                    key={d.day}
                    type="button"
                    onClick={() => {
                      playChime("click");
                      setDayIdx(idx);
                      handleSpeak(`On ${d.day}, ${d.rima}`);
                    }}
                    className={`py-1.5 px-1.5 rounded-lg text-[11px] font-medium border transition-colors cursor-pointer ${
                      dayIdx === idx
                        ? "bg-[var(--vs-tint)] border-[#38bdf8]/70 text-[#7dd3fc]"
                        : "bg-[#F8FAFC] border-[var(--vs-border)] text-slate-600"
                    }`}
                  >
                    {d.day.slice(0, 3)}
                  </button>
                ))}
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                <div className="bg-[#F8FAFC] border border-[var(--vs-border)] rounded-lg p-3">
                  <div className="text-[11px] font-medium text-[#7dd3fc]">
                    Rima & the Seed — {WEEKDAYS_C2[dayIdx].day}
                  </div>
                  <p className="text-xs sm:text-sm text-slate-900 mt-1">
                    {WEEKDAYS_C2[dayIdx].rima}
                  </p>
                </div>
                <div className="bg-[#F8FAFC] border border-[var(--vs-border)] rounded-lg p-3">
                  <div className="text-[11px] font-medium text-[#7dd3fc]">
                    Two Little Birds — {WEEKDAYS_C2[dayIdx].day}
                  </div>
                  <p className="text-xs sm:text-sm text-slate-900 mt-1">
                    {WEEKDAYS_C2[dayIdx].birds}
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* UNIT 6: Phonics S/D Detector */}
          {deckId.includes("u6-lets-play") && (
            <div className="bg-white/95 shadow-2xs border border-[var(--vs-border)] rounded-xl p-4 space-y-2.5">
              <div className="text-xs font-medium text-[#7dd3fc]">
                Phonics Sound Matcher — Click a Pair to Hear (Same = S, Different = D)
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {PHONICS_TESTS_U6.map((item) => (
                  <button
                    key={item.pair}
                    type="button"
                    onClick={() => {
                      playChime("click");
                      handleSpeak(`${item.pair}. ${item.verdict}`);
                    }}
                    className="p-2.5 rounded-lg bg-[#F8FAFC] border border-[var(--vs-border)] hover:border-[#38bdf8]/50 text-left transition-colors cursor-pointer"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-semibold text-slate-900">
                        {item.mode}: {item.pair}
                      </span>
                      <span className="text-[11px] font-medium text-[#7dd3fc]">
                        {item.verdict}
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-600 mt-0.5">{item.note}</p>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* UNIT 7: Rainbow, Traffic Lights & Road Signs */}
          {deckId.includes("u7-colours") && (
            <div className="bg-white/95 shadow-2xs border border-[var(--vs-border)] rounded-xl p-4 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-1.5 text-xs font-medium text-[#7dd3fc]">
                  <Palette className="w-4 h-4" strokeWidth={1.5} />
                  <span>Colours, Traffic Lights & Road Signs</span>
                </div>
                <div className="flex flex-wrap gap-1">
                  {(
                    [
                      { id: "rainbow", label: "7 Rainbow" },
                      { id: "lights", label: "Traffic Light" },
                      { id: "signs", label: "Road Signs" },
                    ] as const
                  ).map((m) => (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => {
                        playChime("click");
                        setU7Mode(m.id);
                      }}
                      className={`h-7 px-2 rounded text-xs border transition-colors cursor-pointer ${
                        u7Mode === m.id
                          ? "bg-[var(--vs-tint)] border-[#38bdf8]/60 text-[#7dd3fc]"
                          : "bg-[#F8FAFC] border-[var(--vs-border)] text-slate-600"
                      }`}
                    >
                      {m.label}
                    </button>
                  ))}
                </div>
              </div>

              {u7Mode === "rainbow" && (
                <div className="space-y-2.5">
                  <div className="flex flex-wrap gap-1.5">
                    {RAINBOW_OBJECTS_U7.map((c, idx) => (
                      <button
                        key={c.colour}
                        type="button"
                        onClick={() => {
                          playChime("click");
                          setRainbowIdx(idx);
                          handleSpeak(c.obj);
                        }}
                        className={`h-8 px-2.5 rounded-lg text-xs font-medium border inline-flex items-center gap-1.5 transition-colors cursor-pointer ${
                          rainbowIdx === idx
                            ? "bg-[var(--vs-tint)] border-[#38bdf8]/70 text-slate-900"
                            : "bg-[#F8FAFC] border-[var(--vs-border)] text-slate-600"
                        }`}
                      >
                        <span
                          className="w-2.5 h-2.5 rounded-full shrink-0"
                          style={{ backgroundColor: c.hex }}
                        />
                        <span>{c.colour}</span>
                      </button>
                    ))}
                  </div>
                  <div className="bg-[#F8FAFC] border border-[var(--vs-border)] rounded-lg p-3 text-sm text-slate-900">
                    {RAINBOW_OBJECTS_U7[rainbowIdx].obj} — {RAINBOW_OBJECTS_U7[rainbowIdx].bn}
                  </div>
                </div>
              )}

              {u7Mode === "lights" && (
                <div className="flex flex-wrap items-center gap-3 bg-[#F8FAFC] border border-[var(--vs-border)] rounded-lg p-3">
                  <div className="flex gap-2">
                    {(["red", "yellow", "green"] as const).map((light) => (
                      <button
                        key={light}
                        type="button"
                        onClick={() => {
                          playChime("click");
                          setTrafficColor(light);
                          const msg =
                            light === "red"
                              ? "Red light, I say stop"
                              : light === "yellow"
                              ? "Yellow light, I say wait"
                              : "Green light, I say go";
                          handleSpeak(msg);
                        }}
                        className={`h-8 px-3 rounded-lg text-xs font-semibold border transition-colors cursor-pointer capitalize ${
                          trafficColor === light
                            ? "bg-[var(--vs-tint)] border-[#38bdf8]/70 text-slate-900"
                            : "bg-white/95 shadow-2xs border-[var(--vs-border)] text-slate-600"
                        }`}
                      >
                        {light}
                      </button>
                    ))}
                  </div>
                  <span className="text-sm text-slate-900">
                    {trafficColor === "red"
                      ? "Red light says: STOP right away"
                      : trafficColor === "yellow"
                      ? "Yellow light says: WAIT carefully"
                      : "Green light says: GO safely"}
                  </span>
                </div>
              )}

              {u7Mode === "signs" && (
                <div className="flex flex-wrap gap-1.5">
                  {ROAD_SIGNS_U7.map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => {
                        playChime("click");
                        handleSpeak(s);
                      }}
                      className="h-8 px-2.5 rounded-lg bg-[#F8FAFC] border border-[var(--vs-border)] hover:border-[#38bdf8]/50 text-xs text-slate-900 inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                    >
                      <ShieldAlert className="w-3.5 h-3.5 text-[#38bdf8]" strokeWidth={1.5} />
                      <span>{s}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* UNIT 8: Mita's Family & Articles (a / an / the) */}
          {deckId.includes("u8-my-family") && (
            <div className="bg-white/95 shadow-2xs border border-[var(--vs-border)] rounded-xl p-4 space-y-2.5">
              <div className="text-xs font-medium text-[#7dd3fc]">
                Articles Explorer (a / an / the) & Mita&apos;s Family
              </div>
              <div className="flex flex-wrap gap-1.5">
                {articleItems.map((item, idx) => (
                  <button
                    key={item.phrase}
                    type="button"
                    onClick={() => {
                      playChime("click");
                      setArticleIdx(idx);
                      handleSpeak(item.phrase);
                    }}
                    className={`h-8 px-2.5 rounded-lg text-xs border transition-colors cursor-pointer ${
                      articleIdx === idx
                        ? "bg-[var(--vs-tint)] border-[#38bdf8]/70 text-[#7dd3fc]"
                        : "bg-[#F8FAFC] border-[var(--vs-border)] text-slate-900"
                    }`}
                  >
                    {item.phrase}
                  </button>
                ))}
              </div>
              <div className="bg-[#F8FAFC] border border-[var(--vs-border)] rounded-lg p-3 text-xs sm:text-sm text-slate-900">
                Rule: {articleItems[articleIdx].rule}
              </div>
            </div>
          )}

          {/* UNIT 9: Animal Homes & Foods */}
          {deckId.includes("u9-animals") && (
            <div className="bg-white/95 shadow-2xs border border-[var(--vs-border)] rounded-xl p-4 space-y-2.5">
              <div className="text-xs font-medium text-[#7dd3fc]">
                Animal Homes & Food Finder (Lessons 1–3)
              </div>
              <div className="flex flex-wrap gap-1.5">
                {ANIMALS_HOME_FOOD_U9.map((item, idx) => (
                  <button
                    key={item.animal}
                    type="button"
                    onClick={() => {
                      playChime("click");
                      setAnimalIdx(idx);
                      handleSpeak(
                        `A ${item.animal} lives in a ${item.home} and eats ${item.food}.`
                      );
                    }}
                    className={`h-8 px-2.5 rounded-lg text-xs font-medium border transition-colors cursor-pointer ${
                      animalIdx === idx
                        ? "bg-[var(--vs-tint)] border-[#38bdf8]/70 text-[#7dd3fc]"
                        : "bg-[#F8FAFC] border-[var(--vs-border)] text-slate-900"
                    }`}
                  >
                    {item.animal}
                  </button>
                ))}
              </div>
              <div className="bg-[#F8FAFC] border border-[var(--vs-border)] rounded-lg p-3 space-y-1">
                <div className="text-xs font-medium text-[#7dd3fc]">
                  Home: {ANIMALS_HOME_FOOD_U9[animalIdx].home} • Food:{" "}
                  {ANIMALS_HOME_FOOD_U9[animalIdx].food}
                </div>
                <p className="text-sm text-slate-900">
                  {ANIMALS_HOME_FOOD_U9[animalIdx].detail}
                </p>
              </div>
            </div>
          )}

          {/* UNIT 10: Story Time Sequencer */}
          {deckId.includes("u10-story") && (
            <div className="bg-white/95 shadow-2xs border border-[var(--vs-border)] rounded-xl p-4 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-medium text-[#7dd3fc]">
                  Unit 10 Story Simulator
                </span>
                <div className="flex gap-1.5">
                  <button
                    type="button"
                    onClick={() => {
                      playChime("click");
                      setU10Story("crow");
                    }}
                    className={`h-7 px-2.5 rounded text-xs border transition-colors cursor-pointer ${
                      u10Story === "crow"
                        ? "bg-[var(--vs-tint)] border-[#38bdf8]/60 text-[#7dd3fc]"
                        : "bg-[#F8FAFC] border-[var(--vs-border)] text-slate-600"
                    }`}
                  >
                    The Crow & the Jar
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      playChime("click");
                      setU10Story("frogs");
                    }}
                    className={`h-7 px-2.5 rounded text-xs border transition-colors cursor-pointer ${
                      u10Story === "frogs"
                        ? "bg-[var(--vs-tint)] border-[#38bdf8]/60 text-[#7dd3fc]"
                        : "bg-[#F8FAFC] border-[var(--vs-border)] text-slate-600"
                    }`}
                  >
                    The Boys & the Frogs
                  </button>
                </div>
              </div>

              {u10Story === "crow" ? (
                <div className="bg-[#F8FAFC] border border-[var(--vs-border)] rounded-lg p-3 space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs text-slate-600 tabular-nums">
                      Pebbles dropped: {pebbleCount} / 4
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        playChime("click");
                        setPebbleCount((c) => (c >= 4 ? 1 : c + 1));
                      }}
                      className="h-7 px-2.5 rounded bg-[var(--vs-tint)] border border-[var(--vs-border)] text-xs text-[#7dd3fc] cursor-pointer"
                    >
                      Drop Pebble
                    </button>
                  </div>
                  <div className="w-full h-3 rounded bg-white/95 shadow-2xs overflow-hidden border border-[var(--vs-border)]">
                    <div
                      className="h-full bg-[#38bdf8] transition-all"
                      style={{ width: `${pebbleCount * 25}%` }}
                    />
                  </div>
                  <p className="text-xs text-slate-900">
                    {pebbleCount < 4
                      ? "Water level is rising inside the jar..."
                      : "Water reached the top so the crow drinks. Moral: If there is a will, there is a way."}
                  </p>
                </div>
              ) : (
                <div className="bg-[#F8FAFC] border border-[var(--vs-border)] rounded-lg p-3 space-y-1">
                  <div className="text-xs font-medium text-[#7dd3fc]">
                    Brave Frog at the Village Pond
                  </div>
                  <p className="text-sm text-slate-900">
                    &ldquo;What is play to you is death to us.&rdquo; Boys reply: &ldquo;Sorry, dear Frog.&rdquo;
                  </p>
                  <p className="text-xs text-slate-600">
                    Moral: What is play to one can be death to other.
                  </p>
                </div>
              )}
            </div>
          )}

          {/* Slide Content Lines Card (always visible for every unit & slide) */}
          <div className="bg-white/95 shadow-2xs border border-[var(--vs-border)] rounded-xl p-4 space-y-2.5">
            <div className="flex items-center justify-between text-xs text-slate-600">
              <span>Slide {currentSlide.id} of {deck.totalSlides} ({toBnDigits(currentSlide.id)}/{toBnDigits(deck.totalSlides)})</span>
              <span className="text-[#7dd3fc]">{currentSlide.phase}</span>
            </div>
            <div className="space-y-2">
              {(currentSlide.content.englishText ?? []).map((line, i) => (
                <div
                  key={i}
                  className="bg-[#F8FAFC] border border-[var(--vs-border)] rounded-lg px-3 py-2 text-xs sm:text-sm text-slate-900 leading-relaxed flex items-start gap-2"
                >
                  <CheckCircle2
                    className="w-4 h-4 text-[#38bdf8] shrink-0 mt-0.5"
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

      {/* TAB 2: VOCABULARY */}
      {tab === "vocab" && (
        <div className="flex-1 bg-white/95 shadow-2xs border border-[var(--vs-border)] rounded-xl p-4 space-y-2.5">
          <div className="flex items-center gap-1.5 text-xs font-medium text-[#7dd3fc]">
            <ClipboardList className="w-3.5 h-3.5" strokeWidth={1.5} />
            <span>Unit Vocabulary & Pronunciation</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {vocabList.map((v) => (
              <button
                key={v.word}
                type="button"
                onClick={() => {
                  playChime("click");
                  handleSpeak(v.word);
                }}
                className="p-2.5 rounded-lg bg-[#F8FAFC] border border-[var(--vs-border)] hover:border-[#38bdf8]/50 text-left transition-colors cursor-pointer"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-[#7dd3fc]">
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

      {/* TAB 3: DIALOGUE */}
      {tab === "dialogue" && (
        <div className="flex-1 bg-white/95 shadow-2xs border border-[var(--vs-border)] rounded-xl p-4 space-y-2">
          <div className="text-xs font-medium text-[#7dd3fc]">
            Spoken Practice & Unit Roleplay
          </div>
          <div className="space-y-2">
            {dialogueList.map((d, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => {
                  playChime("click");
                  handleSpeak(`${d.speaker} says: ${d.text}`);
                }}
                className="w-full text-left p-2.5 rounded-lg bg-[#F8FAFC] border border-[var(--vs-border)] hover:border-[#38bdf8]/50 transition-colors cursor-pointer"
              >
                <span className="text-xs font-semibold text-[#7dd3fc]">
                  {d.speaker}:{" "}
                </span>
                <span className="text-xs sm:text-sm text-slate-900">{d.text}</span>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
