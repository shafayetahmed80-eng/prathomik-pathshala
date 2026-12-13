"use client";

import { useState } from "react";
import {
  BarChart3,
  Calculator,
  CheckCircle2,
  Clock,
  Coins,
  Compass,
  Grid,
  Layers,
  MessageSquare,
  RotateCcw,
  Ruler,
  Volume2,
} from "lucide-react";
import type { DomainVisualStageProps } from "./BanglaSahityaVisualStage";
import { toBnDigits } from "@/utils/bnDigits";

type MathTab = "lab" | "formula" | "dialogue";

function TallyGroupSvg({ count }: { count: number }) {
  const bundles = Math.floor(count / 5);
  const rem = count % 5;

  const renderGroup = (strokes: number, crossed: boolean, keyIdx: number) => (
    <svg key={keyIdx} width="34" height="26" viewBox="0 0 34 26" className="shrink-0">
      {[0, 1, 2, 3].map((i) =>
        i < strokes ? (
          <line
            key={i}
            x1={6 + i * 7}
            y1="3"
            x2={6 + i * 7}
            y2="23"
            stroke="#D97706"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
        ) : null
      )}
      {crossed && (
        <line
          x1="2"
          y1="20"
          x2="31"
          y2="6"
          stroke="#10b981"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
      )}
    </svg>
  );

  return (
    <div className="flex flex-wrap items-center gap-2">
      {Array.from({ length: bundles }).map((_, idx) => renderGroup(4, true, idx))}
      {rem > 0 && renderGroup(rem, false, bundles + 1)}
      {count === 0 && <span className="text-xs text-slate-500">০</span>}
    </div>
  );
}

function AnalogClockSvg({ hour, minute }: { hour: number; minute: number }) {
  const hourAngle = ((hour % 12) + minute / 60) * 30;
  const minAngle = minute * 6;
  return (
    <svg width="96" height="96" viewBox="0 0 100 100" className="shrink-0">
      <circle cx="50" cy="50" r="45" fill="#FFFDF6" stroke="#eab308" strokeWidth="2.5" />
      {Array.from({ length: 12 }).map((_, i) => {
        const a = (i * 30 * Math.PI) / 180;
        const x1 = 50 + Math.sin(a) * 37;
        const y1 = 50 - Math.cos(a) * 37;
        const x2 = 50 + Math.sin(a) * 41;
        const y2 = 50 - Math.cos(a) * 41;
        return (
          <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#64748B" strokeWidth="2" />
        );
      })}
      <line
        x1="50"
        y1="50"
        x2={50 + Math.sin((hourAngle * Math.PI) / 180) * 24}
        y2={50 - Math.cos((hourAngle * Math.PI) / 180) * 24}
        stroke="#1E293B"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <line
        x1="50"
        y1="50"
        x2={50 + Math.sin((minAngle * Math.PI) / 180) * 34}
        y2={50 - Math.cos((minAngle * Math.PI) / 180) * 34}
        stroke="#D97706"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <circle cx="50" cy="50" r="3" fill="#eab308" />
    </svg>
  );
}

export default function Class2Math2026VisualStage({
  deckId,
  currentSlide,
  deck,
  playChime,
  handleSpeak,
}: DomainVisualStageProps) {
  const [tab, setTab] = useState<MathTab>("lab");
  // Ch1
  const [placeIdx, setPlaceIdx] = useState(0);
  // Ch2
  const [calcIdx, setCalcIdx] = useState(0);
  // Ch3
  const [mulRows, setMulRows] = useState(4);
  const [mulCols, setMulCols] = useState(5);
  // Ch4
  const [shapeIdx, setShapeIdx] = useState(0);
  // Ch5
  const [clockIdx, setClockIdx] = useState(0);
  // Ch6
  const [takaTotal, setTakaTotal] = useState(0);
  const [noteCounts, setNoteCounts] = useState<number[]>([]);
  // Ch7
  const [fruitCounts, setFruitCounts] = useState<Record<string, number>>({
    আম: 7,
    কলা: 6,
    লিচু: 8,
    আপেল: 5,
  });

  const placePresets = [
    { val: "৩৪৫", h: "৩ (শত = ৩০০)", t: "৪ (দশ = ৪০)", o: "৫ (এক = ৫)", parity: "বিজোড়" },
    { val: "৫৬২", h: "৫ (শত = ৫০০)", t: "৬ (দশ = ৬০)", o: "২ (এক = ২)", parity: "জোড় (৫৪৮ < ৫৬২)" },
    { val: "১০০০", h: "১০টি শতক ব্লক", t: "০ দশক", o: "০ একক", parity: "জোড় সংখ্যা" },
  ];

  const ch2Problems = [
    { expr: "৪৩ + ৩২ = ৭৫", desc: "এককে ৩+২=৫, দশকে ৪+৩=৭ (হাতে না রেখে যোগ)" },
    { expr: "৪৬৮ + ৩৯৪ = ৮৬২", desc: "এককে ১২ (হাতে ১), দশকে ১৬ (হাতে ১), শতকে ৮" },
    { expr: "২৪১ − ১১৫ = ১২৬", desc: "এককে ১১−৫=৬, দশকে ৩−১=২, শতকে ২−১=১" },
    { expr: "□ − ৫ = ৬ → □ = ১১", desc: "বিপরীত সম্পর্ক: ৬ + ৫ = ১১" },
    { expr: "৬২৫ + ২৭৫ − ৩৫ = ৮৬৫", desc: "আগে ৯০০ মোট, তারপর ৩৫ বিয়োগ = ৮৬৫" },
  ];

  const shapesC4 = [
    { name: "গোল আকৃতি (গোলাকার)", items: "১ টাকার কয়েন, ফুটবল, আংটি, রসগোল্লা", sides: "কোনো কোণা বা সোজা বাহু নেই" },
    { name: "তিনকোনা (ত্রিভুজ আকার)", items: "সমুচা, স্যান্ডউইচ", sides: "৩টি সোজা বাহু ও ৩টি কোণা" },
    { name: "চারকোনা (চতুর্ভুজ আকার)", items: "ম্যাচবাক্স, বই, ইট, পাউরুটি", sides: "৪টি বাহু ও ৪টি কোণা" },
  ];

  const clockPresets = [
    { label: "11:15", h: 11, m: 15, note: "ছোটো কাঁটা ১১-তে, বড়ো কাঁটা ৩-এ (৩×৫ = ১৫ মিনিট)" },
    { label: "11:35", h: 11, m: 35, note: "বড়ো কাঁটা ৭-এ (৭×৫ = ৩৫ মিনিট)" },
    { label: "08:20", h: 8, m: 20, note: "ছোটো কাঁটা ৮-এ, বড়ো কাঁটা ৪-এ (৪×৫ = ২০ মিনিট)" },
    { label: "06:25", h: 6, m: 25, note: "ছোটো কাঁটা ৬-এ, বড়ো কাঁটা ৫-এ (৫×৫ = ২৫ মিনিট)" },
    { label: "07:45", h: 7, m: 45, note: "বড়ো কাঁটা ৯-এ (৯×৫ = ৪৫ মিনিট)" },
  ];

  const vocabList = deck.slides[1]?.content.vocabulary ?? [];
  const dialogueList = deck.slides[2]?.content.dialogue ?? [];

  const totalTallyStudents = Object.values(fruitCounts).reduce((a, b) => a + b, 0);

  return (
    <div className="w-full h-full vs-storybook-canvas border rounded-3xl p-4 sm:p-5 flex flex-col justify-between gap-4 text-slate-900 select-none overflow-y-auto">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--vs-border)] pb-3">
        <div className="min-w-0">
          <div className="flex items-center gap-2 text-xs text-[#eab308] font-medium">
            <Calculator className="w-4 h-4 shrink-0" strokeWidth={1.5} />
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
          className="h-8 px-3 rounded-lg bg-white/95 shadow-2xs hover:bg-[var(--vs-tint)] border border-[var(--vs-border)] text-xs font-medium text-amber-700 inline-flex items-center gap-1.5 transition-colors cursor-pointer"
        >
          <Volume2 className="w-3.5 h-3.5" strokeWidth={1.5} />
          <span>শুনুন</span>
        </button>
      </div>

      {/* Mode Tabs */}
      <div className="flex flex-wrap gap-2">
        {(
          [
            { id: "lab", label: "গণিত ল্যাব", icon: Compass },
            { id: "formula", label: "শব্দার্থ ও নিয়ম", icon: Layers },
            { id: "dialogue", label: "তুলি ও রাফির যুক্তি", icon: MessageSquare },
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
                  ? "bg-[var(--vs-tint)] border-[#eab308]/60 text-amber-700"
                  : "bg-white/95 shadow-2xs border-[var(--vs-border)] text-slate-600 hover:bg-slate-100 hover:text-slate-900"
              }`}
            >
              <Icon className="w-3.5 h-3.5" strokeWidth={1.5} />
              <span>{item.label}</span>
            </button>
          );
        })}
      </div>

      {/* TAB 1: CHAPTER-SPECIFIC LAB */}
      {tab === "lab" && (
        <div className="flex-1 flex flex-col gap-3">
          {/* CH 1: Place Value */}
          {deckId.includes("ch1-numbers") && (
            <div className="bg-white/95 shadow-2xs border border-[var(--vs-border)] rounded-xl p-4 space-y-3">
              <div className="text-xs font-medium text-amber-700">
                ব্লক ও স্থানীয় মান ল্যাব (শত · দশ · এক)
              </div>
              <div className="flex flex-wrap gap-1.5">
                {placePresets.map((p, idx) => (
                  <button
                    key={p.val}
                    type="button"
                    onClick={() => {
                      playChime("click");
                      setPlaceIdx(idx);
                      handleSpeak(`সংখ্যা ${p.val}: ${p.h}, ${p.t}, ${p.o}`);
                    }}
                    className={`h-8 px-3 rounded-lg text-xs font-semibold border transition-colors cursor-pointer tabular-nums ${
                      placeIdx === idx
                        ? "bg-[var(--vs-tint)] border-[#eab308]/70 text-amber-700"
                        : "bg-[#F8FAFC] border-[var(--vs-border)] text-slate-900"
                    }`}
                  >
                    {p.val}
                  </button>
                ))}
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 tabular-nums">
                <div className="bg-[#F8FAFC] border border-[var(--vs-border)] rounded-lg p-2.5">
                  <div className="text-[11px] text-slate-600">শতকের ঘর</div>
                  <div className="text-sm font-semibold text-amber-700 mt-0.5">{placePresets[placeIdx].h}</div>
                </div>
                <div className="bg-[#F8FAFC] border border-[var(--vs-border)] rounded-lg p-2.5">
                  <div className="text-[11px] text-slate-600">দশকের ঘর</div>
                  <div className="text-sm font-semibold text-slate-900 mt-0.5">{placePresets[placeIdx].t}</div>
                </div>
                <div className="bg-[#F8FAFC] border border-[var(--vs-border)] rounded-lg p-2.5">
                  <div className="text-[11px] text-slate-600">একক ও ধরন</div>
                  <div className="text-sm font-semibold text-slate-900 mt-0.5">{placePresets[placeIdx].o} · {placePresets[placeIdx].parity}</div>
                </div>
              </div>
            </div>
          )}

          {/* CH 2: Addition & Subtraction */}
          {deckId.includes("ch2-addition") && (
            <div className="bg-white/95 shadow-2xs border border-[var(--vs-border)] rounded-xl p-4 space-y-3">
              <div className="text-xs font-medium text-amber-700">
                যোগ-বিয়োগ ও বিপরীত সম্পর্ক ধাপে ধাপে সমাধান
              </div>
              <div className="flex flex-wrap gap-1.5 tabular-nums">
                {ch2Problems.map((item, idx) => (
                  <button
                    key={item.expr}
                    type="button"
                    onClick={() => {
                      playChime("click");
                      setCalcIdx(idx);
                      handleSpeak(item.expr);
                    }}
                    className={`h-8 px-2.5 rounded-lg text-xs font-medium border transition-colors cursor-pointer ${
                      calcIdx === idx
                        ? "bg-[var(--vs-tint)] border-[#eab308]/70 text-amber-700"
                        : "bg-[#F8FAFC] border-[var(--vs-border)] text-slate-900"
                    }`}
                  >
                    {item.expr}
                  </button>
                ))}
              </div>
              <div className="bg-[#F8FAFC] border border-[var(--vs-border)] rounded-lg p-3 space-y-1">
                <div className="text-sm font-semibold text-amber-700 tabular-nums">
                  {ch2Problems[calcIdx].expr}
                </div>
                <p className="text-xs sm:text-sm text-slate-900">{ch2Problems[calcIdx].desc}</p>
              </div>
            </div>
          )}

          {/* CH 3: Multiplication 100-dot grid */}
          {deckId.includes("ch3-multiplication") && (
            <div className="bg-white/95 shadow-2xs border border-[var(--vs-border)] rounded-xl p-4 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-1.5 text-xs font-medium text-amber-700">
                  <Grid className="w-4 h-4" strokeWidth={1.5} />
                  <span>১০০ ডটের নামতা ল্যাব (সারি × স্তম্ভ)</span>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    playChime("click");
                    const r = mulRows;
                    setMulRows(mulCols);
                    setMulCols(r);
                  }}
                  className="h-7 px-2.5 rounded bg-[var(--vs-tint)] border border-[var(--vs-border)] text-xs text-amber-700 cursor-pointer"
                >
                  বিনিময় ({toBnDigits(mulCols)}×{toBnDigits(mulRows)})
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-2 text-xs">
                  <div>
                    <div className="flex justify-between text-slate-600 mb-1 tabular-nums">
                      <span>সারি (থালা): {toBnDigits(mulRows)}</span>
                      <span>০ – ১০</span>
                    </div>
                    <input
                      type="range"
                      min={0}
                      max={10}
                      value={mulRows}
                      onChange={(e) => setMulRows(Number(e.target.value))}
                      className="w-full accent-[#eab308]"
                    />
                  </div>
                  <div>
                    <div className="flex justify-between text-slate-600 mb-1 tabular-nums">
                      <span>প্রতি সারিতে ডট: {toBnDigits(mulCols)}</span>
                      <span>০ – ১০</span>
                    </div>
                    <input
                      type="range"
                      min={0}
                      max={10}
                      value={mulCols}
                      onChange={(e) => setMulCols(Number(e.target.value))}
                      className="w-full accent-[#eab308]"
                    />
                  </div>
                  <div className="bg-[#F8FAFC] border border-[var(--vs-border)] rounded-lg p-2.5 text-sm font-semibold text-amber-700 tabular-nums">
                    {toBnDigits(mulRows)} × {toBnDigits(mulCols)} = {toBnDigits(mulRows * mulCols)}
                  </div>
                </div>

                <div className="bg-[#F8FAFC] border border-[var(--vs-border)] rounded-lg p-2.5 flex items-center justify-center">
                  <div className="grid grid-cols-10 gap-1">
                    {Array.from({ length: 100 }).map((_, idx) => {
                      const r = Math.floor(idx / 10);
                      const c = idx % 10;
                      const lit = r < mulRows && c < mulCols;
                      return (
                        <span
                          key={idx}
                          className={`w-2.5 h-2.5 rounded-full transition-colors ${
                            lit ? "bg-[#eab308]" : "bg-[var(--vs-tint)]"
                          }`}
                        />
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* CH 4: Geometry & Patterns */}
          {deckId.includes("ch4-geometry") && (
            <div className="bg-white/95 shadow-2xs border border-[var(--vs-border)] rounded-xl p-4 space-y-3">
              <div className="text-xs font-medium text-amber-700">
                ৩ প্রধান জ্যামিতিক আকৃতি ও বাস্তব বস্তু (পৃ. ১০২–১০৬)
              </div>
              <div className="flex flex-wrap gap-1.5">
                {shapesC4.map((s, idx) => (
                  <button
                    key={s.name}
                    type="button"
                    onClick={() => {
                      playChime("click");
                      setShapeIdx(idx);
                      handleSpeak(`${s.name}: উদাহরণ ${s.items}`);
                    }}
                    className={`h-8 px-2.5 rounded-lg text-xs font-medium border transition-colors cursor-pointer ${
                      shapeIdx === idx
                        ? "bg-[var(--vs-tint)] border-[#eab308]/70 text-amber-700"
                        : "bg-[#F8FAFC] border-[var(--vs-border)] text-slate-900"
                    }`}
                  >
                    {s.name}
                  </button>
                ))}
              </div>
              <div className="bg-[#F8FAFC] border border-[var(--vs-border)] rounded-lg p-3 flex items-center gap-4">
                <svg width="64" height="64" viewBox="0 0 64 64" className="shrink-0">
                  {shapeIdx === 0 && (
                    <circle cx="32" cy="32" r="24" fill="none" stroke="#eab308" strokeWidth="3" />
                  )}
                  {shapeIdx === 1 && (
                    <polygon points="32,8 56,54 8,54" fill="none" stroke="#eab308" strokeWidth="3" />
                  )}
                  {shapeIdx === 2 && (
                    <rect x="10" y="14" width="44" height="36" fill="none" stroke="#eab308" strokeWidth="3" />
                  )}
                </svg>
                <div className="space-y-1">
                  <div className="text-xs text-amber-700 font-semibold">
                    {shapesC4[shapeIdx].sides}
                  </div>
                  <p className="text-xs sm:text-sm text-slate-900">
                    উদাহরণ: {shapesC4[shapeIdx].items}
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* CH 5: Measurement & Clock */}
          {deckId.includes("ch5-measurement") && (
            <div className="bg-white/95 shadow-2xs border border-[var(--vs-border)] rounded-xl p-4 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-1.5 text-xs font-medium text-amber-700">
                  <Clock className="w-4 h-4" strokeWidth={1.5} />
                  <span>সময় ও ঘড়ি ল্যাব (পৃ. ১১৫)</span>
                </div>
                <span className="text-[11px] text-slate-600 flex items-center gap-1">
                  <Ruler className="w-3.5 h-3.5" strokeWidth={1.5} />
                  ১ মি = ১০০ সেমি · ১ কেজি = ১০০০ গ্রাম · লিটার
                </span>
              </div>
              <div className="flex flex-wrap gap-1.5 tabular-nums">
                {clockPresets.map((c, idx) => (
                  <button
                    key={c.label}
                    type="button"
                    onClick={() => {
                      playChime("click");
                      setClockIdx(idx);
                      handleSpeak(`ঘড়িতে সময় ${toBnDigits(c.label)}`);
                    }}
                    className={`h-8 px-2.5 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
                      clockIdx === idx
                        ? "bg-[var(--vs-tint)] border-[#eab308]/70 text-amber-700"
                        : "bg-[#F8FAFC] border-[var(--vs-border)] text-slate-900"
                    }`}
                  >
                    {toBnDigits(c.label)}
                  </button>
                ))}
              </div>
              <div className="bg-[#F8FAFC] border border-[var(--vs-border)] rounded-lg p-3 flex items-center gap-4">
                <AnalogClockSvg
                  hour={clockPresets[clockIdx].h}
                  minute={clockPresets[clockIdx].m}
                />
                <div className="space-y-1">
                  <div className="text-base font-semibold text-amber-700 tabular-nums">
                    ডিজিটাল সময়: {toBnDigits(clockPresets[clockIdx].label)}
                  </div>
                  <p className="text-xs sm:text-sm text-slate-900">
                    {clockPresets[clockIdx].note}
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* CH 6: Bangladeshi Currency ৳ */}
          {deckId.includes("ch6-currency") && (
            <div className="bg-white/95 shadow-2xs border border-[var(--vs-border)] rounded-xl p-4 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-1.5 text-xs font-medium text-amber-700">
                  <Coins className="w-4 h-4" strokeWidth={1.5} />
                  <span>বাংলাদেশি মুদ্রা ও ভাঙতি ল্যাব (সাংকেতিক চিহ্ন: ৳)</span>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    playChime("click");
                    setTakaTotal(0);
                    setNoteCounts([]);
                  }}
                  className="h-7 px-2 rounded bg-[var(--vs-tint)] border border-[var(--vs-border)] text-xs text-slate-600 inline-flex items-center gap-1 cursor-pointer"
                >
                  <RotateCcw className="w-3 h-3" strokeWidth={1.5} />
                  <span>রিসেট</span>
                </button>
              </div>
              <div className="flex flex-wrap gap-1.5 tabular-nums">
                {[1, 2, 5, 10, 20, 50, 100, 200, 500].map((val) => (
                  <button
                    key={val}
                    type="button"
                    onClick={() => {
                      playChime("click");
                      setTakaTotal((t) => t + val);
                      setNoteCounts((prev) => [...prev.slice(-7), val]);
                    }}
                    className="h-8 px-2.5 rounded-lg bg-[#F8FAFC] border border-[var(--vs-border)] hover:border-[#eab308]/60 text-xs font-semibold text-slate-900 transition-colors cursor-pointer"
                  >
                    + ৳{toBnDigits(val)}
                  </button>
                ))}
              </div>
              <div className="bg-[#F8FAFC] border border-[var(--vs-border)] rounded-lg p-3 flex flex-wrap items-center justify-between gap-2 tabular-nums">
                <span className="text-sm font-semibold text-amber-700">
                  মোট যোগফল: ৳{toBnDigits(takaTotal)} টাকা
                </span>
                <span className="text-xs text-slate-600">
                  যোগকৃত নোট: {noteCounts.length > 0 ? noteCounts.map((n) => `৳${toBnDigits(n)}`).join(" + ") : "নোট নির্বাচন করো"}
                </span>
              </div>
            </div>
          )}

          {/* CH 7: Tally Marks Lab */}
          {deckId.includes("ch7-data") && (
            <div className="bg-white/95 shadow-2xs border border-[var(--vs-border)] rounded-xl p-4 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-1.5 text-xs font-medium text-amber-700">
                  <BarChart3 className="w-4 h-4" strokeWidth={1.5} />
                  <span>ট্যালি চিহ্ন ও ফলের সারণি (পৃ. ১২৭–১২৮)</span>
                </div>
                <span className="text-xs text-slate-600 tabular-nums">
                  মোট: {toBnDigits(totalTallyStudents)} জন
                </span>
              </div>
              <div className="space-y-2">
                {Object.entries(fruitCounts).map(([fruit, count]) => (
                  <div
                    key={fruit}
                    className="bg-[#F8FAFC] border border-[var(--vs-border)] rounded-lg p-2.5 flex flex-wrap items-center justify-between gap-3"
                  >
                    <div className="flex items-center gap-3 min-w-[140px]">
                      <span className="text-xs font-semibold text-slate-900 w-12">
                        {fruit}
                      </span>
                      <TallyGroupSvg count={count} />
                    </div>
                    <div className="flex items-center gap-1.5 tabular-nums">
                      <button
                        type="button"
                        onClick={() => {
                          playChime("click");
                          setFruitCounts((prev) => ({
                            ...prev,
                            [fruit]: Math.max(0, prev[fruit] - 1),
                          }));
                        }}
                        className="w-7 h-7 rounded bg-white/95 shadow-2xs border border-[var(--vs-border)] text-xs text-slate-900 cursor-pointer"
                      >
                        -
                      </button>
                      <span className="w-6 text-center text-xs font-semibold text-amber-700">
                        {toBnDigits(count)}
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          playChime("click");
                          setFruitCounts((prev) => ({
                            ...prev,
                            [fruit]: Math.min(15, prev[fruit] + 1),
                          }));
                        }}
                        className="w-7 h-7 rounded bg-white/95 shadow-2xs border border-[var(--vs-border)] text-xs text-slate-900 cursor-pointer"
                      >
                        +
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Always Show Current Slide Points */}
          <div className="bg-white/95 shadow-2xs border border-[var(--vs-border)] rounded-xl p-4 space-y-2">
            <div className="flex items-center justify-between text-xs text-slate-600">
              <span className="tabular-nums">
                স্লাইড ({toBnDigits(currentSlide.id)} / {toBnDigits(deck.totalSlides)})
              </span>
              <span className="text-amber-700">{currentSlide.phase}</span>
            </div>
            <div className="space-y-2">
              {(currentSlide.content.englishText ?? []).map((line, i) => (
                <div
                  key={i}
                  className="bg-[#F8FAFC] border border-[var(--vs-border)] rounded-lg px-3 py-2 text-xs sm:text-sm text-slate-900 leading-relaxed flex items-start gap-2"
                >
                  <CheckCircle2
                    className="w-4 h-4 text-[#eab308] shrink-0 mt-0.5"
                    strokeWidth={1.5}
                  />
                  <span>{line}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: VOCABULARY */}
      {tab === "formula" && (
        <div className="flex-1 bg-white/95 shadow-2xs border border-[var(--vs-border)] rounded-xl p-4 space-y-2.5">
          <div className="text-xs font-medium text-amber-700">
            মূল গাণিতিক শব্দ ও ধারণা
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {vocabList.map((v) => (
              <button
                key={v.word}
                type="button"
                onClick={() => {
                  playChime("click");
                  handleSpeak(`${v.word}: ${v.meaning}`);
                }}
                className="p-2.5 rounded-lg bg-[#F8FAFC] border border-[var(--vs-border)] hover:border-[#eab308]/50 text-left transition-colors cursor-pointer"
              >
                <div className="text-xs font-semibold text-amber-700">{v.word}</div>
                <p className="text-xs text-slate-900 mt-1">{v.meaning}</p>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* TAB 3: TULI & RAFI DIALOGUE */}
      {tab === "dialogue" && (
        <div className="flex-1 bg-white/95 shadow-2xs border border-[var(--vs-border)] rounded-xl p-4 space-y-2">
          <div className="text-xs font-medium text-amber-700">
            তুলি ও রাফির গাণিতিক কথোপকথন
          </div>
          <div className="space-y-2">
            {dialogueList.map((d, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => {
                  playChime("click");
                  handleSpeak(`${d.speaker}: ${d.text}`);
                }}
                className="w-full text-left p-2.5 rounded-lg bg-[#F8FAFC] border border-[var(--vs-border)] hover:border-[#eab308]/50 transition-colors cursor-pointer"
              >
                <span className="text-xs font-semibold text-amber-700">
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
