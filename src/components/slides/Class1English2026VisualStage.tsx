"use client";

import { useState } from "react";
import {
  BookOpen,
  ClipboardList,
  Hand,
  Home,
  MessageSquare,
  Sparkles,
  Users,
  Volume2,
} from "lucide-react";
import type { DomainVisualStageProps } from "./BanglaSahityaVisualStage";
import { toBnDigits } from "@/utils/bnDigits";

type EngTab = "lab" | "vocab" | "dialogue";

const ALPHABET_C1 = [
  { letter: "aA", word: "ant / apple" },
  { letter: "bB", word: "bat / ball" },
  { letter: "cC", word: "cat / cow" },
  { letter: "dD", word: "dog / duck" },
  { letter: "eE", word: "egg / eagle" },
  { letter: "fF", word: "fish / frog" },
  { letter: "gG", word: "goat / girl" },
  { letter: "hH", word: "hen / home" },
  { letter: "iI", word: "insects / ice" },
  { letter: "jJ", word: "jug / jeep" },
  { letter: "kK", word: "kite / kingfisher" },
  { letter: "lL", word: "lotus / leaf" },
  { letter: "mM", word: "moon / mango" },
  { letter: "nN", word: "net / nest" },
  { letter: "oO", word: "ox / oil" },
  { letter: "pP", word: "pen / pot" },
  { letter: "qQ", word: "quilt / queen" },
  { letter: "rR", word: "ruler / rat" },
  { letter: "sS", word: "sun / sky" },
  { letter: "tT", word: "tomato / turtle" },
  { letter: "uU", word: "umbrella" },
  { letter: "vV", word: "van" },
  { letter: "wW", word: "water" },
  { letter: "xX", word: "x-ray" },
  { letter: "yY", word: "yoke" },
  { letter: "zZ", word: "zebra" },
];

const BODY_PARTS_U3 = [
  "head", "hair", "ear", "eye", "nose", "neck", "mouth", "shoulders",
  "chest", "arm", "hand", "finger", "knee", "leg", "toes",
];

const SCENES_U4 = [
  {
    id: "village",
    label: "In the Village (L2)",
    items: ["a river", "a field", "a boat", "a net", "a house"],
  },
  {
    id: "city",
    label: "In the City (L3)",
    items: ["a zebra crossing", "a foot over-bridge", "a building", "a footpath", "a bus"],
  },
  {
    id: "home",
    label: "At Village Home (L4)",
    items: ["a mat", "a cock / hen", "a goat", "a tube-well", "a cow"],
  },
  {
    id: "class",
    label: "In the Classroom (L5)",
    items: ["a table", "a bag", "a clock", "a blackboard", "a pen", "a book"],
  },
];

const ANIMALS_U5 = [
  { animal: "Dog", sound: "woof", home: "kennel / yard", familyNote: "Animal Sound L1" },
  { animal: "Cat", sound: "meow", home: "house / lap", familyNote: "Animal Sound L1" },
  { animal: "Duck", sound: "quack", home: "pond / water", familyNote: "Animal Sound L1" },
  { animal: "Hen", sound: "cluck", home: "coop", familyNote: "Animal Sound L1" },
  { animal: "Mouse", sound: "squeak", home: "hole", familyNote: "Animal Sound L1" },
  { animal: "Cow", sound: "moo", home: "cowshed (Mummy Cow L2)", familyNote: "Sound & Home" },
];

const RHYME_HOMES_U5 = [
  { who: "Father Rabbit", where: "burrow" },
  { who: "Mummy Cow", where: "cowshed" },
  { who: "Brother Lion", where: "den" },
  { who: "Sister Parrot", where: "nest" },
  { who: "Baby Spider", where: "web" },
  { who: "Dear Friend (We)", where: "our house" },
];

const FAMILY_TREE_U5 = [
  { member: "Grandfather", bn: "দাদা / নানা", ask: "Who is this? He is my grandfather." },
  { member: "Grandmother", bn: "দাদি / নানি", ask: "Who is this? She is my grandmother." },
  { member: "Father", bn: "বাবা", ask: "Who is this? He is my father." },
  { member: "Mother", bn: "মা", ask: "Who is this? She is my mother." },
  { member: "Brother", bn: "ভাই", ask: "Who is this? He is my brother." },
  { member: "Sister", bn: "বোন", ask: "Who is this? She is my sister." },
];

export default function Class1English2026VisualStage({
  deckId,
  currentSlide,
  deck,
  playChime,
  handleSpeak,
}: DomainVisualStageProps) {
  const [tab, setTab] = useState<EngTab>("lab");
  const [greetStep, setGreetStep] = useState(0);
  const [birdsOnWall, setBirdsOnWall] = useState({ peter: true, paul: true });
  const [u2Mode, setU2Mode] = useState<"alpha" | "nums">("alpha");
  const [letterIdx, setLetterIdx] = useState(0);
  const [numberCount, setNumberCount] = useState(4);
  const [bodyIdx, setBodyIdx] = useState(0);
  const [simonActive, setSimonActive] = useState(true);
  const [sceneIdx, setSceneIdx] = useState(0);
  const [u5Mode, setU5Mode] = useState<"sounds" | "homes" | "family">("sounds");
  const [animalIdx, setAnimalIdx] = useState(0);
  const [familyIdx, setFamilyIdx] = useState(0);

  const vocabList = deck.slides[2]?.content.vocabulary ?? [];
  const dialogueList = deck.slides[1]?.content.dialogue ?? [];

  const renderUnitLab = () => {
    if (deckId === "c1-u1-greetings-farewells") {
      const stages = [
        {
          title: "Good Morning (L1–2)",
          line: "Tuly & Rafi / Kaiser & Monika: Good morning, Teacher. Good morning, friend.",
        },
        {
          title: "How Are You? (L3–4)",
          line: "Raju, Sheela, Alam & Shihab: How are you? I'm fine, thank you.",
        },
        {
          title: "Goodbye (L5)",
          line: "Runa, Ratan, Ranu & Robi: It's time to go. Bye, Ranu. Bye bye, Robi.",
        },
      ];
      return (
        <div className="space-y-3">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div className="bg-white/95 shadow-2xs border border-[var(--vs-border)] rounded-xl p-3.5 space-y-2.5">
              <div className="text-xs font-medium text-sky-700">
                Unit 1 Dialogue Steps
              </div>
              <div className="flex flex-wrap gap-1.5">
                {stages.map((st, idx) => (
                  <button
                    key={st.title}
                    type="button"
                    onClick={() => {
                      setGreetStep(idx);
                      handleSpeak(st.line);
                      playChime("click");
                    }}
                    className={`px-2.5 py-1.5 rounded-lg text-xs border transition-colors ${
                      greetStep === idx
                        ? "bg-sky-600 text-white shadow-2xs border-sky-500 font-semibold"
                        : "bg-[#F8FAFC] border-[var(--vs-border)] text-slate-600 hover:text-slate-900"
                    }`}
                  >
                    {st.title}
                  </button>
                ))}
              </div>
              <div className="bg-[#F8FAFC] border border-[var(--vs-border)] rounded-lg p-3 text-xs text-slate-900">
                {stages[greetStep].line}
              </div>
            </div>

            <div className="bg-white/95 shadow-2xs border border-[var(--vs-border)] rounded-xl p-3.5 space-y-2.5">
              <div className="text-xs font-medium text-sky-700">
                Rhyme: Two Little Blackbirds (L6)
              </div>
              <div className="grid grid-cols-2 gap-2">
                {(["peter", "paul"] as const).map((bird) => (
                  <button
                    key={bird}
                    type="button"
                    onClick={() => {
                      setBirdsOnWall((prev) => ({ ...prev, [bird]: !prev[bird] }));
                      handleSpeak(
                        birdsOnWall[bird]
                          ? `Fly away, ${bird === "peter" ? "Peter" : "Paul"}`
                          : `Goodbye, ${bird === "peter" ? "Peter" : "Paul"}`
                      );
                    }}
                    className={`p-2.5 rounded-lg border text-xs transition-colors ${
                      birdsOnWall[bird]
                        ? "bg-sky-500/15 border-sky-500 text-sky-900"
                        : "bg-[#F8FAFC] border-[var(--vs-border)] text-slate-500"
                    }`}
                  >
                    <div className="font-semibold capitalize">{bird}</div>
                    <div>{birdsOnWall[bird] ? "Sitting on a wall" : "Flew away"}</div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      );
    }

    if (deckId === "c1-u2-alphabet-and-numbers") {
      const curr = ALPHABET_C1[letterIdx];
      return (
        <div className="space-y-3">
          <div className="flex items-center justify-between flex-wrap gap-2">
            <span className="text-xs font-medium text-sky-700">
              Unit 2 (L1–21): Alphabet aA–zZ & Numbers 1–10
            </span>
            <div className="flex gap-1.5">
              {(["alpha", "nums"] as const).map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => setU2Mode(m)}
                  className={`px-3 py-1 rounded-lg text-xs font-medium border transition-colors ${
                    u2Mode === m
                      ? "bg-sky-500/20 border-sky-500 text-sky-800"
                      : "bg-white/95 shadow-2xs border-[var(--vs-border)] text-slate-600"
                  }`}
                >
                  {m === "alpha" ? "Alphabet aA–zZ" : "Numbers 1–10"}
                </button>
              ))}
            </div>
          </div>

          {u2Mode === "alpha" ? (
            <div className="space-y-2.5">
              <div className="grid grid-cols-5 xs:grid-cols-7 sm:grid-cols-9 gap-1.5">
                {ALPHABET_C1.map((item, idx) => (
                  <button
                    key={item.letter}
                    type="button"
                    onClick={() => {
                      setLetterIdx(idx);
                      handleSpeak(`${item.letter[1]}. ${item.word}`);
                      playChime("click");
                    }}
                    className={`py-1.5 rounded-md text-xs font-semibold border transition-colors ${
                      letterIdx === idx
                        ? "bg-sky-600 text-white shadow-2xs border-sky-300"
                        : "bg-white/95 shadow-2xs border-[var(--vs-border)] text-slate-900 hover:border-sky-500/40"
                    }`}
                  >
                    {item.letter}
                  </button>
                ))}
              </div>
              <div className="bg-white/95 shadow-2xs border border-[var(--vs-border)] rounded-xl p-3.5 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-sky-500/15 border border-sky-500/40 flex items-center justify-center text-xl font-bold text-sky-800">
                    {curr.letter}
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-slate-900">{curr.word}</div>
                    <div className="text-xs text-slate-600">
                      Class 1 NCTB Textbook Word
                    </div>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => handleSpeak(curr.word)}
                  className="p-2 rounded-lg bg-[#F8FAFC] border border-[var(--vs-border)] text-sky-700"
                  aria-label="Listen"
                >
                  <Volume2 className="w-4 h-4" strokeWidth={1.5} />
                </button>
              </div>
            </div>
          ) : (
            <div className="bg-white/95 shadow-2xs border border-[var(--vs-border)] rounded-xl p-3.5 space-y-2.5">
              <div className="flex flex-wrap gap-1.5">
                {Array.from({ length: 10 }, (_, i) => i + 1).map((n) => (
                  <button
                    key={n}
                    type="button"
                    onClick={() => {
                      setNumberCount(n);
                      handleSpeak(String(n));
                      playChime("click");
                    }}
                    className={`w-9 h-9 rounded-lg text-sm font-bold tabular-nums border transition-colors ${
                      numberCount === n
                        ? "bg-sky-600 text-white shadow-2xs border-sky-300"
                        : "bg-[#F8FAFC] border-[var(--vs-border)] text-slate-900"
                    }`}
                  >
                    {n}
                  </button>
                ))}
              </div>
              <div className="flex flex-wrap gap-1.5 items-center pt-1">
                {Array.from({ length: numberCount }).map((_, idx) => (
                  <span
                    key={idx}
                    className="w-6 h-6 rounded-full bg-sky-400/20 border border-sky-500 text-sky-800 text-xs tabular-nums flex items-center justify-center font-semibold"
                  >
                    {idx + 1}
                  </span>
                ))}
              </div>
              <p className="text-xs text-slate-600">
                Rhyme: One, two, three, four, five, once I caught a fish alive; Six, seven, eight, nine, ten.
              </p>
            </div>
          )}
        </div>
      );
    }

    if (deckId === "c1-u3-classroom-instructions") {
      return (
        <div className="space-y-3">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div className="bg-white/95 shadow-2xs border border-[var(--vs-border)] rounded-xl p-3.5 space-y-2.5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-sky-700">
                  Mouri & Kazi: Simon Says Switch
                </span>
                <button
                  type="button"
                  onClick={() => setSimonActive((s) => !s)}
                  className={`px-2.5 py-1 rounded-md text-xs border transition-colors ${
                    simonActive
                      ? "bg-emerald-500/20 border-emerald-500 text-[#006A4E]"
                      : "bg-amber-500/20 border-amber-500 text-amber-800"
                  }`}
                >
                  {simonActive ? "Simon says: Act" : "No Simon: Wait"}
                </button>
              </div>
              <div className="grid grid-cols-2 gap-1.5">
                {["Stand up, please", "Sit down, please", "Open your book, please", "Look at the board"].map(
                  (cmd) => (
                    <button
                      key={cmd}
                      type="button"
                      onClick={() =>
                        handleSpeak(simonActive ? `Simon says ${cmd}` : cmd)
                      }
                      className="text-left px-2.5 py-2 rounded-lg bg-[#F8FAFC] border border-[var(--vs-border)] hover:border-sky-500/40 text-xs text-slate-900 transition-colors"
                    >
                      {simonActive ? `Simon says: ${cmd}` : cmd}
                    </button>
                  )
                )}
              </div>
            </div>

            <div className="bg-white/95 shadow-2xs border border-[var(--vs-border)] rounded-xl p-3.5 space-y-2">
              <div className="text-xs font-medium text-sky-700 flex items-center gap-1.5">
                <Hand className="w-3.5 h-3.5" strokeWidth={1.5} />
                15 Body Parts (Song: Head, Shoulders, Knees and Toes)
              </div>
              <div className="flex flex-wrap gap-1.5">
                {BODY_PARTS_U3.map((part, idx) => (
                  <button
                    key={part}
                    type="button"
                    onClick={() => {
                      setBodyIdx(idx);
                      handleSpeak(`Touch your ${part}`);
                    }}
                    className={`px-2 py-1 rounded-md text-xs border capitalize transition-colors ${
                      bodyIdx === idx
                        ? "bg-sky-600 text-white shadow-2xs border-sky-300 font-semibold"
                        : "bg-[#F8FAFC] border-[var(--vs-border)] text-slate-900"
                    }`}
                  >
                    {part}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      );
    }

    if (deckId === "c1-u4-questions-and-answers") {
      const sc = SCENES_U4[sceneIdx];
      return (
        <div className="space-y-3">
          <div className="flex flex-wrap gap-1.5">
            {SCENES_U4.map((scene, idx) => (
              <button
                key={scene.id}
                type="button"
                onClick={() => {
                  setSceneIdx(idx);
                  playChime("click");
                }}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors ${
                  sceneIdx === idx
                    ? "bg-sky-600 text-white shadow-2xs border-sky-500 font-semibold"
                    : "bg-white/95 shadow-2xs border-[var(--vs-border)] text-slate-600 hover:text-slate-900"
                }`}
              >
                {scene.label}
              </button>
            ))}
          </div>
          <div className="bg-white/95 shadow-2xs border border-[var(--vs-border)] rounded-xl p-3.5 space-y-2.5">
            <div className="text-xs text-sky-800 font-medium">
              Nue Ching & Nafis ask: What&apos;s this?
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {sc.items.map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => handleSpeak(`What is this? It is ${item}.`)}
                  className="text-left px-3 py-2 rounded-lg bg-[#F8FAFC] border border-[var(--vs-border)] hover:border-sky-500/50 text-xs text-slate-900 transition-colors"
                >
                  It&apos;s {item}
                </button>
              ))}
            </div>
          </div>
        </div>
      );
    }

    // Default: Unit 5 (Animal Sounds, Living Homes & Family Tree)
    return (
      <div className="space-y-3">
        <div className="flex flex-wrap gap-1.5">
          {[
            { id: "sounds", label: "Animal Sounds (L1)", icon: Volume2 },
            { id: "homes", label: "Where Do You Live? (L2)", icon: Home },
            { id: "family", label: "Family Tree (L3)", icon: Users },
          ].map((m) => {
            const Icon = m.icon;
            return (
              <button
                key={m.id}
                type="button"
                onClick={() => setU5Mode(m.id as "sounds" | "homes" | "family")}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors ${
                  u5Mode === m.id
                    ? "bg-sky-500/20 border-sky-500 text-sky-800"
                    : "bg-white/95 shadow-2xs border-[var(--vs-border)] text-slate-600"
                }`}
              >
                <Icon className="w-3.5 h-3.5" strokeWidth={1.5} />
                {m.label}
              </button>
            );
          })}
        </div>

        {u5Mode === "sounds" && (
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
            {ANIMALS_U5.map((a, idx) => (
              <button
                key={a.animal}
                type="button"
                onClick={() => {
                  setAnimalIdx(idx);
                  handleSpeak(`${a.animal} says ${a.sound}`);
                  playChime("click");
                }}
                className={`p-3 rounded-xl border text-left transition-colors ${
                  animalIdx === idx
                    ? "bg-sky-500/15 border-sky-500 text-sky-900"
                    : "bg-white/95 shadow-2xs border-[var(--vs-border)] text-slate-900"
                }`}
              >
                <div className="text-sm font-semibold">{a.animal}</div>
                <div className="text-xs text-sky-800">says {a.sound}</div>
              </button>
            ))}
          </div>
        )}

        {u5Mode === "homes" && (
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
            {RHYME_HOMES_U5.map((h) => (
              <button
                key={h.who}
                type="button"
                onClick={() => handleSpeak(`${h.who} lives in ${h.where}`)}
                className="p-3 rounded-xl bg-white/95 shadow-2xs border border-[var(--vs-border)] hover:border-sky-500/40 text-left transition-colors"
              >
                <div className="text-xs font-semibold text-sky-800">{h.who}</div>
                <div className="text-xs text-slate-900 mt-0.5">lives in {h.where}</div>
              </button>
            ))}
          </div>
        )}

        {u5Mode === "family" && (
          <div className="space-y-2">
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {FAMILY_TREE_U5.map((f, idx) => (
                <button
                  key={f.member}
                  type="button"
                  onClick={() => {
                    setFamilyIdx(idx);
                    handleSpeak(f.ask);
                  }}
                  className={`p-2.5 rounded-xl border text-left transition-colors ${
                    familyIdx === idx
                      ? "bg-sky-500/20 border-sky-500 text-sky-900"
                      : "bg-white/95 shadow-2xs border-[var(--vs-border)] text-slate-900"
                  }`}
                >
                  <div className="text-xs font-semibold">{f.member}</div>
                  <div className="text-[11px] text-slate-600">{f.bn}</div>
                </button>
              ))}
            </div>
            <div className="bg-white/95 shadow-2xs border border-[var(--vs-border)] rounded-lg px-3 py-2 text-xs text-sky-800">
              {FAMILY_TREE_U5[familyIdx].ask}
            </div>
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="w-full h-full vs-storybook-canvas border rounded-3xl p-4 sm:p-5 flex flex-col justify-between gap-4 text-slate-900 select-none overflow-y-auto">
      {/* Header */}
      <div className="flex items-center justify-between flex-wrap gap-2 border-b border-[var(--vs-border)] pb-3">
        <div className="flex items-center gap-2.5 min-w-0 flex-1">
          <div className="w-8 h-8 rounded-lg bg-sky-500/15 border border-sky-500/30 flex items-center justify-center text-sky-700 shrink-0">
            <BookOpen className="w-4 h-4" strokeWidth={1.5} />
          </div>
          <div className="min-w-0 flex-1">
            <h3 className="text-sm font-semibold tracking-tight text-slate-900">
              Class 1 English Interactive Studio (NCTB 2026)
            </h3>
            <p className="text-xs text-slate-600 truncate max-w-full sm:max-w-[480px]">
              {deck.lesson} • Slide {toBnDigits(currentSlide.id)}/{toBnDigits(deck.totalSlides)}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1 bg-white/95 shadow-2xs p-1 rounded-xl border border-[var(--vs-border)]">
          {[
            { id: "lab", label: "Unit Lab", icon: Sparkles },
            { id: "vocab", label: "Key Words", icon: ClipboardList },
            { id: "dialogue", label: "Dialogue", icon: MessageSquare },
          ].map((item) => {
            const Icon = item.icon;
            const active = tab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setTab(item.id as EngTab)}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                  active
                    ? "bg-sky-600 text-white shadow-2xs"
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
        {tab === "lab" && renderUnitLab()}

        {tab === "vocab" && (
          <div className="space-y-2">
            {vocabList.map((v) => (
              <button
                key={v.word}
                type="button"
                onClick={() => handleSpeak(`${v.word}. ${v.example}`)}
                className="w-full text-left bg-white/95 shadow-2xs border border-[var(--vs-border)] hover:border-sky-500/40 rounded-xl p-3 flex items-center justify-between gap-3 transition-colors"
              >
                <div className="space-y-0.5">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-semibold text-sky-800">{v.word}</span>
                    <span className="text-xs text-slate-500">{v.phonetic}</span>
                  </div>
                  <div className="text-xs text-slate-900">{v.meaning}</div>
                  <div className="text-[11px] text-slate-600">{v.example}</div>
                </div>
                <Volume2 className="w-4 h-4 text-sky-700 shrink-0" strokeWidth={1.5} />
              </button>
            ))}
          </div>
        )}

        {tab === "dialogue" && (
          <div className="space-y-2">
            {dialogueList.map((d, idx) => (
              <div
                key={idx}
                className="bg-white/95 shadow-2xs border border-[var(--vs-border)] rounded-xl p-3 flex items-start justify-between gap-3"
              >
                <div className="space-y-0.5">
                  <div className="text-xs font-semibold text-sky-800">{d.speaker}</div>
                  <div className="text-xs text-slate-900">{d.text}</div>
                </div>
                <button
                  type="button"
                  onClick={() => handleSpeak(d.text)}
                  className="p-1.5 rounded-lg bg-[#F8FAFC] border border-[var(--vs-border)] text-sky-700 shrink-0"
                  aria-label="Play dialogue line"
                >
                  <Volume2 className="w-3.5 h-3.5" strokeWidth={1.5} />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
