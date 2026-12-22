"use client";

import { useMemo, useState } from "react";
import {
  BookOpen,
  CheckCircle2,
  ClipboardList,
  Layers,
  MessageSquare,
  Volume2,
} from "lucide-react";
import { toBnDigits } from "@/utils/bnDigits";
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

const KARCHIHNO_ITEMS = [
  { sign: "া", name: "আ-কার", combos: ["কা — কাক", "জা — জাম", "তা — তারা", "পা — পাতা", "মা — মাটি"] },
  { sign: "ি", name: "ই-কার", combos: ["কি — কিরণ", "জি — জিনিস", "তি — তিথি", "পি — পিঁপড়া", "মি — মিতু"] },
  { sign: "ী", name: "ঈ-কার", combos: ["কী — কীট", "জী — জীবন", "তী — তীব্র", "পী — পীঠ", "মী — মীনা"] },
  { sign: "ু", name: "উ-কার", combos: ["কু — কুসুম", "জু — জুতা", "তু — তুলি", "পু — পুকুর", "মু — মুরগি"] },
  { sign: "ূ", name: "ঊ-কার", combos: ["কূ — কূল", "জূ — জূই", "তূ — তূণ", "পূ — পূজা", "মূ — মূল"] },
  { sign: "ৃ", name: "ঋ-কার", combos: ["কৃ — কৃষি, কৃষক", "তৃ — তৃণ", "পৃ — পৃথিবী", "মৃ — মসৃণ"] },
  { sign: "ে", name: "এ-কার", combos: ["ছে — ছেলে", "মে — মেঘ, মেয়ে", "সে — সেপাই", "বে — বেগুন"] },
  { sign: "ৈ", name: "ঐ-কার", combos: ["শৈ — শৈবাল, শৈশব", "তৈ — তৈরি", "বৈ — বৈশাখ", "দৈ — দৈনিক"] },
  { sign: "ো", name: "ও-কার", combos: ["ভো — ভোর", "মো — মোরগ", "খো — খোকন, খোসা", "ঠোঁ — ঠোঁট"] },
  { sign: "ৌ", name: "ঔ-কার", combos: ["সৌ — সৌরজগৎ", "পৌ — পৌষ", "মৌ — মৌমাছি", "নৌ — নৌকা, কৌটা"] },
];

const FOLACHIHNO_ITEMS = [
  {
    name: "ব-ফলা",
    mark: "্ব",
    examples: [
      { cluster: "দ্ব", word: "দ্বিতীয়", sentence: "আমি খেলায় দ্বিতীয় হয়েছি।" },
      { cluster: "স্ব", word: "স্বাধীন", sentence: "বাংলাদেশ স্বাধীন দেশ।" },
      { cluster: "শ্ব", word: "বিশ্ব", sentence: "বিশ্বে নানা রকম মানুষ বাস করে।" },
    ],
  },
  {
    name: "ম-ফলা",
    mark: "্ম",
    examples: [
      { cluster: "স্ম", word: "স্মরণ", sentence: "আমরা শহিদদের স্মরণ করি।" },
      { cluster: "দ্ম", word: "পদ্ম", sentence: "দিঘির জলে পদ্ম ফুটেছে।" },
      { cluster: "ত্ম", word: "আত্মীয়", sentence: "আত্মীয় এসেছে। বসতে দাও।" },
    ],
  },
  {
    name: "য-ফলা",
    mark: "্য",
    examples: [
      { cluster: "ব্য", word: "ব্যয়", sentence: "আয় বুঝে ব্যয় করি।" },
      { cluster: "ন্য", word: "ধন্যবাদ", sentence: "তোমাকে ধন্যবাদ।" },
      { cluster: "য্য", word: "সাহায্য", sentence: "অপরকে সাহায্য করি।" },
    ],
  },
  {
    name: "র-ফলা",
    mark: "্র",
    examples: [
      { cluster: "গ্র", word: "গ্রহ", sentence: "পৃথিবী একটি গ্রহ।" },
      { cluster: "প্র", word: "প্রতিবেশী", sentence: "প্রতিবেশীর সাথে মিলেমিশে থাকি।" },
      { cluster: "ব্র", word: "তীব্র", sentence: "তীব্র শীত পড়েছে।" },
    ],
  },
];

const SAFETY_SIGNS_C3 = [
  { code: "থামি", meaning: "রাস্তার লাল আটকোণা চিহ্ন দেখলে থামতে হবে", group: "সড়ক" },
  { code: "রেলক্রসিং", meaning: "সামনে রেলক্রসিং — ট্রেন দেখে সাবধানে যাই", group: "সড়ক" },
  { code: "রিকশা নিষেধ", meaning: "এই পথে রিকশা চলাচল নিষেধ", group: "সড়ক" },
  { code: "হাসপাতাল", meaning: "সামনে হাসপাতাল — শান্ত পরিবেশ বজায় রাখি", group: "সতর্কতা" },
  { code: "হর্ন নিষেধ", meaning: "হাসপাতাল ও বিদ্যালয়ের পাশে হর্ন বাজানো নিষেধ", group: "সতর্কতা" },
  { code: "পথচারী", meaning: "জেব্রা ক্রসিংয়ে পথচারী পারাপারের স্থান", group: "সড়ক" },
  { code: "সিগন্যাল বাতি", meaning: "লাল, হলুদ ও সবুজ আলো দেখে রাস্তা পার হই", group: "সড়ক" },
  { code: "ময়লার ঝুড়ি", meaning: "যেখানে সেখানে নয়, এখানে ময়লা ফেলি", group: "পরিচ্ছন্নতা" },
  { code: "টয়লেট", meaning: "নির্দিষ্ট স্বাস্থ্যসম্মত টয়লেট ব্যবহার করি", group: "পরিচ্ছন্নতা" },
  { code: "হাত ধোয়া", meaning: "সাবান ও পানি দিয়ে হাত ধুই এবং পরিচ্ছন্ন থাকি", group: "পরিচ্ছন্নতা" },
];

const POEM_DECK_IDS = new Set([
  "c3-bangla-l8-ami-hobo",
  "c3-bangla-l13-amader-gram",
  "c3-bangla-l16-hasi",
  "c3-bangla-l19-ajikar-shishu",
  "c3-bangla-l22-amar-pon",
  "c3-bangla-l24-talgachh",
  "c3-bangla-l26-adorsho-chhele",
  "c3-bangla-l28-nijer-moto-likhi",
]);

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

function parseOppositeLine(line?: string): ParsedOpposite[] {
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

export default function Class3Bangla2026VisualStage({
  deckId,
  slideId,
  currentSlide,
  deck,
  playChime,
  handleSpeak,
  isFullTheater,
}: DomainVisualStageProps) {
  const defaultTab: StageTab =
    slideId === 3 ? "yuktaborno" : slideId === 4 || slideId === 5 ? "dialogue" : "lab";
  const [userTab, setUserTab] = useState<StageTab | null>(null);
  const [karIdx, setKarIdx] = useState(0);
  const [folaIdx, setFolaIdx] = useState(0);
  const [signIdx, setSignIdx] = useState(0);
  const [punctIdx, setPunctIdx] = useState(0);
  const [vocabIdx, setVocabIdx] = useState(0);
  const [yuktIdx, setYuktIdx] = useState(0);
  const [stanzaIdx, setStanzaIdx] = useState(0);
  const [formEvent, setFormEvent] = useState("গল্প বলা");
  const [formName, setFormName] = useState("ঝিমিত");

  const activeTab = userTab ?? defaultTab;
  const vocabList = useMemo(
    () => deck.slides[1]?.content?.vocabulary ?? [],
    [deck.slides]
  );
  const yuktList = useMemo(
    () => parseYuktabornoLine(deck.slides[2]?.content?.englishText?.[0]),
    [deck.slides]
  );
  const oppList = useMemo(
    () => parseOppositeLine(deck.slides[2]?.content?.englishText?.[1]),
    [deck.slides]
  );
  const dialogueList = useMemo(
    () => deck.slides[3]?.content?.dialogue ?? [],
    [deck.slides]
  );
  const readingParagraphs = useMemo(
    () => deck.slides[1]?.content?.englishText ?? deck.slides[0]?.content?.englishText ?? [],
    [deck.slides]
  );

  const safeVocabIdx = vocabList.length > 0 ? Math.min(vocabIdx, vocabList.length - 1) : 0;
  const activeVocab = vocabList[safeVocabIdx];
  const safeYuktIdx = yuktList.length > 0 ? Math.min(yuktIdx, yuktList.length - 1) : 0;
  const activeYukt = yuktList[safeYuktIdx];

  const isPoem = POEM_DECK_IDS.has(deckId);
  const isKar = deckId === "c3-bangla-l4-karchihno";
  const isFola = deckId === "c3-bangla-l5-folachihno";
  const isSigns = deckId === "c3-bangla-l6-dekhe-bujhe-kaj";
  const isPunct = deckId === "c3-bangla-l10-bakyo-pori-o-likhi";
  const isForm = deckId === "c3-bangla-l29-protijogitay-nam-likhi";

  const punctSamples = [
    { raw: "মামা আপনি কেমন আছেন", fixed: "মামা, আপনি কেমন আছেন?", rule: "সম্বোধনে কমা ও প্রশ্নে প্রশ্নচিহ্ন" },
    { raw: "কী সুন্দর সকাল", fixed: "কী সুন্দর সকাল!", rule: "বিস্ময় ও আনন্দে বিস্ময়চিহ্ন" },
    { raw: "বাহ্ দারুণ খেলেছ", fixed: "বাহ্! দারুণ খেলেছ!", rule: "প্রশংসাসূচক শব্দের পর বিস্ময়চিহ্ন" },
    { raw: "আহা ব্যথা পেলে বুঝি", fixed: "আহা, ব্যথা পেলে বুঝি!", rule: "সহানুভূতি প্রকাশে কমা ও শেষে বিস্ময়চিহ্ন" },
  ];

  const selectTab = (tab: StageTab) => {
    playChime("click");
    setUserTab(tab);
  };

  return (
    <div
      className={`w-full h-full flex flex-col justify-between vs-storybook-canvas border border-[var(--vs-border)] rounded-2xl p-4 text-slate-900 ${
        isFullTheater ? "min-h-[380px]" : ""
      }`}
    >
      {/* Header */}
      <div className="flex items-start justify-between gap-3 pb-3 border-b border-[var(--vs-border)]">
        <div className="min-w-0">
          <div className="flex items-center gap-2 text-xs text-[#85858b] font-normal">
            <BookOpen className="w-4 h-4 text-[#10b981] shrink-0" strokeWidth={1.5} />
            <span>তৃতীয় শ্রেণি · আমার বাংলা বই</span>
          </div>
          <h3 className="text-sm sm:text-base font-semibold text-slate-900 truncate mt-1">
            {deck.lesson}
          </h3>
        </div>
        <span className="text-xs font-medium text-slate-600 tabular-nums shrink-0 pt-0.5">
          স্লাইড {toBnDigits(slideId)}/{toBnDigits(deck.totalSlides)}
        </span>
      </div>

      {/* Mode Switcher */}
      <div className="grid grid-cols-3 gap-2 my-3">
        {[
          { id: "lab" as const, label: "পাঠ স্টুডিও", icon: BookOpen },
          { id: "yuktaborno" as const, label: "যুক্তবর্ণ ও বিপরীত", icon: Layers },
          { id: "dialogue" as const, label: "সংলাপ ও অনুশীলন", icon: MessageSquare },
        ].map((tab) => {
          const Icon = tab.icon;
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => selectTab(tab.id)}
              className={`h-9 px-2.5 rounded-lg text-xs font-medium flex items-center justify-center gap-1.5 border transition-colors cursor-pointer ${
                active
                  ? "bg-[var(--vs-tint)] border-[#10b981]/60 text-slate-900"
                  : "bg-white/95 shadow-2xs border-[var(--vs-border)] text-slate-600 hover:bg-slate-100 hover:text-slate-900"
              }`}
            >
              <Icon
                className={`w-4 h-4 shrink-0 ${active ? "text-[#10b981]" : "text-[#85858b]"}`}
                strokeWidth={1.5}
              />
              <span className="truncate">{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Interactive Workspace */}
      {activeTab === "lab" && (
        <div className="flex-1 flex flex-col justify-between gap-3">
          {isKar ? (
            <div className="bg-white/95 shadow-2xs border border-[var(--vs-border)] rounded-xl p-3 space-y-3">
              <p className="text-xs font-medium text-slate-600">
                ১০টি কারচিহ্ন বেছে বর্ণের সাথে শব্দ দেখো
              </p>
              <div className="grid grid-cols-3 xs:grid-cols-5 gap-2">
                {KARCHIHNO_ITEMS.map((item, idx) => (
                  <button
                    key={item.name}
                    type="button"
                    onClick={() => {
                      setKarIdx(idx);
                      playChime("click");
                      handleSpeak(`${item.name}। ${item.combos[0]}`);
                    }}
                    className={`py-2 rounded-lg border text-center transition-colors cursor-pointer ${
                      karIdx === idx
                        ? "bg-[var(--vs-tint)] border-[#10b981] text-[#6ee7b7]"
                        : "bg-[#F8FAFC] border-[var(--vs-border)] text-slate-600 hover:text-slate-900"
                    }`}
                  >
                    <span className="text-base font-semibold block leading-tight">{item.sign}</span>
                    <span className="text-[11px] font-normal block mt-0.5">{item.name}</span>
                  </button>
                ))}
              </div>
              <div className="p-3 rounded-lg bg-[#F8FAFC] border border-[var(--vs-border)] space-y-1.5">
                <p className="text-xs font-medium text-[#6ee7b7]">
                  {KARCHIHNO_ITEMS[karIdx].name} ({KARCHIHNO_ITEMS[karIdx].sign}) যুক্ত শব্দ
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {KARCHIHNO_ITEMS[karIdx].combos.map((c) => (
                    <button
                      key={c}
                      type="button"
                      onClick={() => handleSpeak(c)}
                      className="px-2.5 py-1 rounded-md bg-[var(--vs-tint)] border border-[var(--vs-border)] text-xs font-normal text-slate-900 hover:border-[#10b981]/50 cursor-pointer"
                    >
                      {c}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          ) : isFola ? (
            <div className="bg-white/95 shadow-2xs border border-[var(--vs-border)] rounded-xl p-3 space-y-3">
              <div className="grid grid-cols-4 gap-2">
                {FOLACHIHNO_ITEMS.map((item, idx) => (
                  <button
                    key={item.name}
                    type="button"
                    onClick={() => {
                      setFolaIdx(idx);
                      playChime("click");
                    }}
                    className={`py-2 px-2 rounded-lg border text-xs font-medium transition-colors cursor-pointer ${
                      folaIdx === idx
                        ? "bg-[var(--vs-tint)] border-[#10b981] text-[#6ee7b7]"
                        : "bg-[#F8FAFC] border-[var(--vs-border)] text-slate-600 hover:text-slate-900"
                    }`}
                  >
                    {item.name}
                  </button>
                ))}
              </div>
              <div className="space-y-2">
                {FOLACHIHNO_ITEMS[folaIdx].examples.map((ex) => (
                  <button
                    key={ex.word}
                    type="button"
                    onClick={() => {
                      playChime("click");
                      handleSpeak(`${ex.word}। ${ex.sentence}`);
                    }}
                    className="w-full p-2.5 rounded-lg bg-[#F8FAFC] border border-[var(--vs-border)] hover:border-[#10b981]/40 flex items-center justify-between gap-2 text-left cursor-pointer"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span className="w-9 h-9 rounded-lg bg-[var(--vs-tint)] border border-[var(--vs-border)] flex items-center justify-center text-sm font-semibold text-[#6ee7b7] shrink-0">
                        {ex.cluster}
                      </span>
                      <div className="min-w-0">
                        <p className="text-xs font-semibold text-slate-900">{ex.word}</p>
                        <p className="text-xs text-slate-600 truncate">{ex.sentence}</p>
                      </div>
                    </div>
                    <Volume2 className="w-4 h-4 text-[#85858b] shrink-0" strokeWidth={1.5} />
                  </button>
                ))}
              </div>
            </div>
          ) : isSigns ? (
            <div className="bg-white/95 shadow-2xs border border-[var(--vs-border)] rounded-xl p-3 space-y-3">
              <p className="text-xs font-medium text-slate-600">
                পাঠ্যবইয়ের ১০টি প্রতীক স্পর্শ করে নিয়ম জানো
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
                {SAFETY_SIGNS_C3.map((s, idx) => (
                  <button
                    key={s.code}
                    type="button"
                    onClick={() => {
                      setSignIdx(idx);
                      playChime("click");
                      handleSpeak(`${s.code}। ${s.meaning}`);
                    }}
                    className={`p-2 rounded-lg border text-xs font-medium transition-colors cursor-pointer ${
                      signIdx === idx
                        ? "bg-[var(--vs-tint)] border-[#10b981] text-slate-900"
                        : "bg-[#F8FAFC] border-[var(--vs-border)] text-slate-600 hover:text-slate-900"
                    }`}
                  >
                    {s.code}
                  </button>
                ))}
              </div>
              <div className="p-3 rounded-lg bg-[#F8FAFC] border border-[var(--vs-border)] flex items-center justify-between gap-3">
                <div>
                  <span className="text-[11px] font-medium text-[#10b981]">
                    শ্রেণি: {SAFETY_SIGNS_C3[signIdx].group}
                  </span>
                  <p className="text-sm font-medium text-slate-900 mt-0.5">
                    {SAFETY_SIGNS_C3[signIdx].meaning}
                  </p>
                </div>
                <Volume2 className="w-4 h-4 text-slate-600 shrink-0" strokeWidth={1.5} />
              </div>
            </div>
          ) : isPunct ? (
            <div className="bg-white/95 shadow-2xs border border-[var(--vs-border)] rounded-xl p-3 space-y-3">
              <div className="grid grid-cols-2 gap-2">
                {punctSamples.map((p, idx) => (
                  <button
                    key={p.raw}
                    type="button"
                    onClick={() => {
                      setPunctIdx(idx);
                      playChime("click");
                      handleSpeak(p.fixed);
                    }}
                    className={`p-2 rounded-lg border text-left text-xs transition-colors cursor-pointer ${
                      punctIdx === idx
                        ? "bg-[var(--vs-tint)] border-[#10b981] text-slate-900"
                        : "bg-[#F8FAFC] border-[var(--vs-border)] text-slate-600"
                    }`}
                  >
                    {p.raw}
                  </button>
                ))}
              </div>
              <div className="p-3 rounded-lg bg-[#F8FAFC] border border-[var(--vs-border)] space-y-1">
                <span className="text-[11px] text-[#10b981] font-medium">
                  সঠিক বিরামচিহ্ন ({punctSamples[punctIdx].rule})
                </span>
                <p className="text-sm font-semibold text-slate-900">
                  {punctSamples[punctIdx].fixed}
                </p>
              </div>
            </div>
          ) : isForm ? (
            <div className="bg-white/95 shadow-2xs border border-[var(--vs-border)] rounded-xl p-3 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-[#10b981] flex items-center gap-1.5">
                  <ClipboardList className="w-4 h-4" strokeWidth={1.5} />
                  কুসুমপুর সরকারি প্রাথমিক বিদ্যালয় · ফরম অনুশীলন
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                <label className="text-xs text-slate-600 space-y-1 block">
                  <span>প্রতিযোগীর নাম</span>
                  <input
                    type="text"
                    value={formName}
                    onChange={(e) => setFormName(e.target.value)}
                    className="w-full h-9 px-2.5 rounded-lg bg-[#F8FAFC] border border-[var(--vs-border)] text-xs text-slate-900"
                  />
                </label>
                <div className="text-xs text-slate-600 space-y-1">
                  <span>অংশগ্রহণের বিষয় (বিজ্ঞপ্তি ক–চ)</span>
                  <div className="flex flex-wrap gap-1.5">
                    {["দেশের গান", "গল্প বলা", "ছড়াগান", "কবিতা আবৃত্তি", "নাচ", "ছবি আঁকা"].map((ev) => (
                      <button
                        key={ev}
                        type="button"
                        onClick={() => {
                          setFormEvent(ev);
                          playChime("click");
                        }}
                        className={`px-2 py-1 rounded-md text-[11px] border cursor-pointer ${
                          formEvent === ev
                            ? "bg-[var(--vs-tint)] border-[#10b981] text-[#6ee7b7]"
                            : "bg-[#F8FAFC] border-[var(--vs-border)] text-slate-600"
                        }`}
                      >
                        {ev}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
              <div className="p-2.5 rounded-lg bg-[#F8FAFC] border border-[var(--vs-border)] text-xs text-slate-900 flex items-center justify-between gap-2">
                <span>
                  প্রস্তুত ফরম: {formName || "শিক্ষার্থী"} · তৃতীয় শ্রেণি · বিষয়: {formEvent}
                </span>
                <CheckCircle2 className="w-4 h-4 text-[#10b981] shrink-0" strokeWidth={1.5} />
              </div>
            </div>
          ) : (
            <div className="bg-white/95 shadow-2xs border border-[var(--vs-border)] rounded-xl p-3 space-y-2.5">
              {/* Warm Khata Stanza / Reading Card */}
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-medium text-[#10b981]">
                  {isPoem ? "সম্পূর্ণ কবিতা পাঠ (স্তবকভিত্তিক)" : "পাঠ্যাংশ ও মূল কথা"}
                </span>
                {readingParagraphs.length > 1 && (
                  <div className="flex items-center gap-1.5">
                    {readingParagraphs.map((_, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => {
                          setStanzaIdx(idx);
                          playChime("click");
                        }}
                        className={`px-2 py-1 rounded-md text-[11px] font-medium border tabular-nums cursor-pointer ${
                          (stanzaIdx % readingParagraphs.length) === idx
                            ? "bg-[var(--vs-tint)] border-[#10b981] text-slate-900"
                            : "bg-[#F8FAFC] border-[var(--vs-border)] text-[#85858b]"
                        }`}
                      >
                        অংশ {toBnDigits(idx + 1)}
                      </button>
                    ))}
                  </div>
                )}
              </div>
              <div className="p-3 rounded-lg bg-[#F8FAFC] border border-[#efe9de]/[0.08] space-y-2">
                <p className="text-xs sm:text-sm text-[#efe9de] leading-relaxed font-normal">
                  {readingParagraphs[stanzaIdx % Math.max(1, readingParagraphs.length)]}
                </p>
                <div className="flex justify-end">
                  <button
                    type="button"
                    onClick={() => {
                      playChime("click");
                      handleSpeak(
                        readingParagraphs[stanzaIdx % Math.max(1, readingParagraphs.length)] ||
                          deck.topic
                      );
                    }}
                    className="h-8 px-2.5 rounded-lg bg-[var(--vs-tint)] hover:bg-[#2c2c31] border border-[var(--vs-border)] text-xs font-medium text-[#6ee7b7] flex items-center gap-1.5 cursor-pointer"
                  >
                    <Volume2 className="w-3.5 h-3.5" strokeWidth={1.5} />
                    <span>আবৃত্তি ও পাঠ শুনুন</span>
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Vocabulary Bar across all Bangla lessons */}
          {vocabList.length > 0 && (
            <div className="bg-white/95 shadow-2xs border border-[var(--vs-border)] rounded-xl p-3 space-y-2.5">
              <div className="flex flex-wrap gap-1.5">
                {vocabList.map((v, idx) => (
                  <button
                    key={v.word}
                    type="button"
                    onClick={() => {
                      playChime("click");
                      setVocabIdx(idx);
                      handleSpeak(`${v.word} অর্থ ${v.meaning}`);
                    }}
                    className={`h-8 px-2.5 rounded-lg text-xs font-medium border transition-colors cursor-pointer ${
                      safeVocabIdx === idx
                        ? "bg-[var(--vs-tint)] border-[#10b981] text-slate-900"
                        : "bg-[#F8FAFC] border-[var(--vs-border)] text-slate-600 hover:text-slate-900"
                    }`}
                  >
                    {v.word}
                  </button>
                ))}
              </div>
              {activeVocab && (
                <div className="flex items-start justify-between gap-2 pt-1 border-t border-[var(--vs-border)]">
                  <div className="min-w-0 space-y-0.5">
                    <p className="text-xs font-semibold text-[#6ee7b7]">
                      {activeVocab.word} — {activeVocab.meaning}
                    </p>
                    <p className="text-xs text-slate-600 leading-snug">{activeVocab.example}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleSpeak(`${activeVocab.word}। অর্থ: ${activeVocab.meaning}। ${activeVocab.example}`)}
                    aria-label="শব্দের অর্থ শুনুন"
                    className="h-8 w-8 rounded-lg bg-[var(--vs-tint)] hover:bg-[#2c2c31] border border-[var(--vs-border)] flex items-center justify-center text-[#10b981] shrink-0 cursor-pointer"
                  >
                    <Volume2 className="w-4 h-4" strokeWidth={1.5} />
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {activeTab === "yuktaborno" && (
        <div className="flex-1 flex flex-col justify-between gap-3">
          {yuktList.length > 0 && (
            <div className="bg-white/95 shadow-2xs border border-[var(--vs-border)] rounded-xl p-3 space-y-3">
              <p className="text-xs font-medium text-slate-600">
                যুক্তবর্ণ চিহ্ন স্পর্শ করে ভাঙা রূপ ও শব্দ দেখো
              </p>
              <div className="grid grid-cols-4 sm:grid-cols-5 gap-2">
                {yuktList.map((item, idx) => (
                  <button
                    key={`${item.cluster}-${idx}`}
                    type="button"
                    onClick={() => {
                      playChime("click");
                      setYuktIdx(idx);
                      handleSpeak(`${item.cluster} ভেঙে হয় ${item.breakdown}। উদাহরণ ${item.word}`);
                    }}
                    className={`h-11 rounded-lg border text-base font-semibold transition-colors cursor-pointer ${
                      safeYuktIdx === idx
                        ? "bg-[var(--vs-tint)] border-[#10b981] text-[#6ee7b7]"
                        : "bg-[#F8FAFC] border-[var(--vs-border)] text-slate-900 hover:border-white/20"
                    }`}
                  >
                    {item.cluster}
                  </button>
                ))}
              </div>
              {activeYukt && (
                <div className="p-3 rounded-lg bg-[#F8FAFC] border border-[var(--vs-border)] flex items-center justify-between gap-3">
                  <div className="min-w-0 space-y-0.5">
                    <p className="text-xs text-slate-600">
                      বিশ্লেষণ: <span className="font-semibold text-slate-900">{activeYukt.breakdown}</span>
                    </p>
                    <p className="text-sm font-semibold text-[#6ee7b7]">
                      নতুন শব্দ: {activeYukt.word}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      handleSpeak(`${activeYukt.cluster} ভেঙে হয় ${activeYukt.breakdown}। যেমন ${activeYukt.word}`)
                    }
                    aria-label="যুক্তবর্ণ শুনুন"
                    className="h-9 w-9 rounded-lg bg-[var(--vs-tint)] border border-[var(--vs-border)] flex items-center justify-center text-[#10b981] shrink-0 cursor-pointer"
                  >
                    <Volume2 className="w-4 h-4" strokeWidth={1.5} />
                  </button>
                </div>
              )}
            </div>
          )}

          {oppList.length > 0 && (
            <div className="bg-white/95 shadow-2xs border border-[var(--vs-border)] rounded-xl p-3 space-y-2">
              <p className="text-xs font-medium text-slate-600">বিপরীত শব্দ জোড়া</p>
              <div className="flex flex-wrap gap-2">
                {oppList.map((pair) => (
                  <button
                    key={`${pair.word}-${pair.opposite}`}
                    type="button"
                    onClick={() => {
                      playChime("click");
                      handleSpeak(`${pair.word}-এর বিপরীত শব্দ ${pair.opposite}`);
                    }}
                    className="h-8 px-2.5 rounded-lg bg-[#F8FAFC] border border-[var(--vs-border)] hover:border-[#10b981]/50 text-xs font-medium text-slate-900 cursor-pointer"
                  >
                    <span>{pair.word}</span>
                    <span className="text-[#85858b] mx-1.5">↔</span>
                    <span className="text-[#6ee7b7]">{pair.opposite}</span>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {activeTab === "dialogue" && (
        <div className="flex-1 flex flex-col justify-between gap-3">
          <div className="space-y-2 max-h-[210px] overflow-y-auto pr-1">
            {dialogueList.map((line, idx) => (
              <div
                key={`${line.speaker}-${idx}`}
                className="p-2.5 rounded-xl bg-white/95 shadow-2xs border border-[var(--vs-border)] flex items-start justify-between gap-2.5"
              >
                <div className="min-w-0 space-y-0.5">
                  <span className="text-xs font-semibold text-[#6ee7b7] block">
                    {line.speaker}
                  </span>
                  <p className="text-xs text-slate-900 leading-relaxed">{line.text}</p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    playChime("click");
                    handleSpeak(`${line.speaker}: ${line.text}`);
                  }}
                  aria-label="সংলাপ শুনুন"
                  className="h-8 w-8 rounded-lg bg-[var(--vs-tint)] hover:bg-[#2c2c31] border border-[var(--vs-border)] flex items-center justify-center text-[#10b981] shrink-0 cursor-pointer"
                >
                  <Volume2 className="w-3.5 h-3.5" strokeWidth={1.5} />
                </button>
              </div>
            ))}
          </div>

          <div className="p-2.5 rounded-xl bg-white/95 shadow-2xs border border-[var(--vs-border)] text-xs text-slate-600">
            <span className="font-medium text-slate-900">মূল ভাবনা: </span>
            {deck.slides[0]?.content?.banglaExplanation || deck.topic}
          </div>
        </div>
      )}

      {/* Footer */}
      <div className="pt-3 mt-3 border-t border-[var(--vs-border)] flex items-center justify-between gap-2 text-xs text-[#85858b]">
        <span className="truncate">{deck.unit}</span>
        <span className="text-[#10b981] font-medium shrink-0">২০ নম্বরের ওয়ার্কশিট</span>
      </div>
    </div>
  );
}
