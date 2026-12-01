"use client";

import React, { useState, useRef } from "react";
import { Sparkles, RotateCcw, CheckCircle2, Paintbrush } from "lucide-react";

interface ActivityAColoringCanvasProps {
  deckId?: string;
  playChime?: (type: "correct" | "click" | "fanfare") => void;
}

interface PaletteColor {
  id: string;
  name: string;
  hex: string;
  icon: string;
}

const PALETTE_COLORS: PaletteColor[] = [
  { id: "sky", name: "আকাশি নীল", hex: "#38BDF8", icon: "☁️" },
  { id: "green", name: "সবুজ বাগান", hex: "#22C55E", icon: "🌿" },
  { id: "brown", name: "বাদামী ছাদ/মাটি", hex: "#92400E", icon: "🏡" },
  { id: "yellow", name: "সূর্যের হলুদ", hex: "#FACC15", icon: "☀️" },
  { id: "lime", name: "কচি পাতা লাইম", hex: "#84CC16", icon: "🌳" },
  { id: "amber", name: "সোনালী দেয়াল/ভুট্টা", hex: "#F59E0B", icon: "✨" },
  { id: "pink", name: "গোলাপী পোশাক/ফুল", hex: "#EC4899", icon: "🌸" },
  { id: "white", name: "মুছুন (সাদা)", hex: "#FFFFFF", icon: "🧼" },
];

function fireConfetti(particleCount: number, spread: number) {
  void import("canvas-confetti").then((m) => {
    m.default({ particleCount, spread, origin: { y: 0.6 } });
  });
}

export default function ActivityAColoringCanvas({ deckId, playChime }: ActivityAColoringCanvasProps) {
  const isSwingScene = deckId === "c5-u10-poem-the-swing";
  const isSecretSongScene = deckId === "c5-u15-poem-the-secret-song";
  const [activeColor, setActiveColor] = useState<string>(
    isSecretSongScene ? "#EC4899" : isSwingScene ? "#38BDF8" : "#84CC16"
  );
  const [coloredParts, setColoredParts] = useState<Record<string, string>>({});
  const [isAutoColoring, setIsAutoColoring] = useState<boolean>(false);
  const [, setActivePartRipple] = useState<string | null>(null);
  const [celebrated, setCelebrated] = useState<boolean>(false);
  const autoColorTimerRef = useRef<NodeJS.Timeout[]>([]);

  const handleColorPart = (partId: string) => {
    if (isAutoColoring) return;

    setColoredParts((prev) => {
      const next = { ...prev, [partId]: activeColor };

      setActivePartRipple(partId);
      setTimeout(() => setActivePartRipple(null), 400);

      if (playChime) {
        playChime("click");
      }

      const coreParts = isSecretSongScene
        ? ["sky", "sunset", "school", "tree", "rose", "mossStone"]
        : isSwingScene
        ? ["sky", "tree", "garden", "roof", "river", "swingChild"]
        : ["sun", "grass", "grasshopper", "ant", "corn"];
      const allCoreColored = coreParts.every((k) => next[k] && next[k] !== "#FFFFFF");

      if (allCoreColored && !celebrated) {
        setCelebrated(true);
        if (playChime) playChime("fanfare");
        fireConfetti(50, 70);
      }

      return next;
    });
  };

  const handleAutoColorMagic = () => {
    if (isAutoColoring) return;
    setIsAutoColoring(true);
    setCelebrated(false);

    autoColorTimerRef.current.forEach(clearTimeout);
    autoColorTimerRef.current = [];

    const sequence: { partId: string; color: string; delay: number }[] = isSecretSongScene
      ? [
          { partId: "sky", color: "#FEF3C7", delay: 100 },
          { partId: "sunset", color: "#F59E0B", delay: 400 },
          { partId: "lawn", color: "#4ADE80", delay: 700 },
          { partId: "school", color: "#38BDF8", delay: 1000 },
          { partId: "tree", color: "#22C55E", delay: 1300 },
          { partId: "rose", color: "#EC4899", delay: 1600 },
          { partId: "mossStone", color: "#84CC16", delay: 1900 },
        ]
      : isSwingScene
      ? [
          { partId: "sky", color: "#BAE6FD", delay: 100 },
          { partId: "sun", color: "#FDE047", delay: 400 },
          { partId: "river", color: "#38BDF8", delay: 700 },
          { partId: "garden", color: "#4ADE80", delay: 1000 },
          { partId: "wall", color: "#F59E0B", delay: 1300 },
          { partId: "roof", color: "#92400E", delay: 1600 },
          { partId: "tree", color: "#22C55E", delay: 1900 },
          { partId: "swingChild", color: "#EC4899", delay: 2200 },
        ]
      : [
          { partId: "sky", color: "#E0F2FE", delay: 100 },
          { partId: "sun", color: "#FDE047", delay: 400 },
          { partId: "clouds", color: "#F8FAFC", delay: 700 },
          { partId: "hill", color: "#BBF7D0", delay: 1000 },
          { partId: "grass", color: "#4ADE80", delay: 1300 },
          { partId: "corn", color: "#F59E0B", delay: 1600 },
          { partId: "ant", color: "#92400E", delay: 1900 },
          { partId: "grasshopper", color: "#84CC16", delay: 2200 },
          { partId: "flowers", color: "#F472B6", delay: 2500 },
        ];

    sequence.forEach(({ partId, color, delay }) => {
      const t = setTimeout(() => {
        setColoredParts((prev) => ({ ...prev, [partId]: color }));
        setActivePartRipple(partId);
        setTimeout(() => setActivePartRipple(null), 350);
        if (playChime) playChime("click");
      }, delay);
      autoColorTimerRef.current.push(t);
    });

    const finishTimer = setTimeout(() => {
      setIsAutoColoring(false);
      setCelebrated(true);
      if (playChime) playChime("fanfare");
      fireConfetti(60, 80);
    }, isSecretSongScene ? 2200 : isSwingScene ? 2500 : 2800);
    autoColorTimerRef.current.push(finishTimer);
  };

  const handleReset = () => {
    autoColorTimerRef.current.forEach(clearTimeout);
    autoColorTimerRef.current = [];
    setIsAutoColoring(false);
    setColoredParts({});
    setCelebrated(false);
    if (playChime) playChime("click");
  };

  const getPartFill = (partId: string) => coloredParts[partId] || "#FFFFFF";

  return (
    <div className="rounded-3xl border border-purple-200 bg-gradient-to-br from-amber-50/70 via-white to-purple-50/70 p-3 sm:p-5 shadow-xs space-y-3">
      {/* Interactive Controls & Palette Toolbar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 bg-white/95 p-3 rounded-2xl border border-purple-100 shadow-2xs">
        {/* Color Palette Selector */}
        <div className="flex items-center gap-1.5 sm:gap-2 flex-wrap">
          <span className="text-xs font-bold text-slate-700 flex items-center gap-1 mr-1 bg-purple-50 px-2.5 py-1 rounded-xl border border-purple-100">
            <Paintbrush className="w-3.5 h-3.5 text-purple-600" />
            <span>রং নির্বাচন:</span>
          </span>

          {PALETTE_COLORS.map((c) => {
            const isSelected = activeColor === c.hex;
            return (
              <button
                key={c.id}
                type="button"
                onClick={() => {
                  setActiveColor(c.hex);
                  if (playChime) playChime("click");
                }}
                className={`flex items-center justify-center gap-1.5 px-2.5 py-1.5 sm:py-1 rounded-xl text-xs font-semibold transition-all duration-150 touch-manipulation active:translate-y-px border min-h-[36px] min-w-[36px] sm:min-h-0 sm:min-w-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#006A4E] ${
                  isSelected
                    ? "ring-2 ring-[#006A4E]/30 shadow-2xs font-bold border-[#006A4E] bg-[#EEF8F3] text-[#00563F]"
                    : "hover:bg-slate-50 border-slate-200/80 text-slate-700"
                }`}
                title={c.name}
              >
                <span
                  className="w-4 h-4 rounded-full border border-slate-300 shadow-2xs shrink-0"
                  style={{ backgroundColor: c.hex }}
                />
                <span className="hidden sm:inline text-[11px]">{c.name}</span>
              </button>
            );
          })}
        </div>

        {/* Action Controls: Auto-Magic & Reset */}
        <div className="flex items-center gap-2 shrink-0 self-end md:self-auto">
          <button
            type="button"
            onClick={handleAutoColorMagic}
            disabled={isAutoColoring}
            className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all shadow-2xs active:translate-y-px focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#006A4E] ${
              isAutoColoring
                ? "bg-[#EEF8F3] text-[#00563F] border border-[#CBE5D8] cursor-not-allowed opacity-80"
                : "bg-[#006A4E] hover:bg-[#005C44] text-white"
            }`}
            title="একটি ক্লিকে স্বয়ংক্রিয়ভাবে পুরো দৃশ্যপটে রং করার মোশন দেখো"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>{isAutoColoring ? "রং হচ্ছে..." : "ম্যাজিক কালার মোশন"}</span>
          </button>

          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold text-slate-700 bg-white hover:bg-slate-50 border border-slate-200 shadow-2xs transition-all active:translate-y-px focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#006A4E]"
            title="ছবিটি আবার সাদাকালো রেখাচিত্রে ফিরিয়ে নাও"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>সাদাকালো করো</span>
          </button>
        </div>
      </div>

      {/* 🖼️ Interactive SVG Coloring Stage */}
      <div className="relative rounded-2xl bg-white border border-slate-200 shadow-inner overflow-hidden flex items-center justify-center p-1 sm:p-2 touch-manipulation select-none">
        {isSecretSongScene ? (
          <svg
            viewBox="0 0 760 380"
            className="w-full h-auto max-h-[460px] select-none touch-manipulation"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* Sky */}
            <rect
              x="0"
              y="0"
              width="760"
              height="380"
              rx="16"
              fill={getPartFill("sky")}
              onClick={() => handleColorPart("sky")}
              className="cursor-pointer transition-colors duration-300"
              stroke="#cbd5e1"
              strokeWidth="1.5"
            />
            {/* Poster Title Banner */}
            <rect x="175" y="14" width="410" height="32" rx="10" fill="#FFFFFF" stroke="#0f172a" strokeWidth="2" />
            <text x="380" y="35" textAnchor="middle" className="text-[13px] font-bold fill-slate-800">
              The Beautiful Things around Our School
            </text>
            {/* Golden Sunset */}
            <g className="cursor-pointer" onClick={() => handleColorPart("sunset")}>
              <circle cx="655" cy="95" r="36" fill={getPartFill("sunset")} stroke="#1e293b" strokeWidth="3" />
              <text x="655" y="148" textAnchor="middle" className="text-[11px] font-bold fill-slate-700">
                Golden Sunset
              </text>
            </g>
            {/* Green School Lawn */}
            <path
              d="M 0 245 Q 240 215 510 245 T 760 235 L 760 380 L 0 380 Z"
              fill={getPartFill("lawn")}
              onClick={() => handleColorPart("lawn")}
              className="cursor-pointer transition-colors duration-300"
              stroke="#1e293b"
              strokeWidth="3"
            />
            {/* Primary School Building */}
            <g className="cursor-pointer" onClick={() => handleColorPart("school")}>
              <rect x="470" y="170" width="210" height="82" rx="4" fill={getPartFill("school")} stroke="#1e293b" strokeWidth="3" />
              <polygon points="458,172 575,130 692,172" fill="#92400E" stroke="#1e293b" strokeWidth="2.5" />
              <rect x="556" y="206" width="38" height="46" fill="#F8FAFC" stroke="#1e293b" strokeWidth="2" />
              <rect x="495" y="192" width="34" height="28" fill="#F8FAFC" stroke="#1e293b" strokeWidth="2" />
              <rect x="620" y="192" width="34" height="28" fill="#F8FAFC" stroke="#1e293b" strokeWidth="2" />
              <text x="575" y="272" textAnchor="middle" className="text-[11px] font-bold fill-slate-800">
                Our School
              </text>
            </g>
            {/* Big Shade Tree & Night Owl Branch */}
            <g className="cursor-pointer" onClick={() => handleColorPart("tree")}>
              <rect x="112" y="160" width="36" height="145" fill="#92400E" stroke="#1e293b" strokeWidth="3" />
              <path
                d="M 45 168 Q 35 110 88 92 Q 125 52 182 72 Q 235 65 250 118 Q 272 155 225 174 L 62 174 Z"
                fill={getPartFill("tree")}
                stroke="#1e293b"
                strokeWidth="3"
              />
            </g>
            {/* Blooming Rose Bush & Dropping Petals */}
            <g className="cursor-pointer" onClick={() => handleColorPart("rose")}>
              <line x1="295" y1="265" x2="295" y2="330" stroke="#15803d" strokeWidth="4" />
              <circle cx="295" cy="252" r="24" fill={getPartFill("rose")} stroke="#1e293b" strokeWidth="2.5" />
              <circle cx="295" cy="252" r="9" fill="#FDE047" stroke="#1e293b" strokeWidth="1.5" />
              <ellipse cx="268" cy="306" rx="8" ry="5" fill={getPartFill("rose")} stroke="#1e293b" strokeWidth="1.5" />
              <ellipse cx="320" cy="316" rx="8" ry="5" fill={getPartFill("rose")} stroke="#1e293b" strokeWidth="1.5" />
              <text x="295" y="352" textAnchor="middle" className="text-[11px] font-bold fill-slate-800">
                Rose &amp; Petals
              </text>
            </g>
            {/* Moss Creeping Over the Stone */}
            <g className="cursor-pointer" onClick={() => handleColorPart("mossStone")}>
              <ellipse cx="435" cy="322" rx="48" ry="24" fill="#94A3B8" stroke="#1e293b" strokeWidth="2.5" />
              <path
                d="M 398 316 Q 422 292 455 304 Q 478 308 472 322 Q 440 318 398 316 Z"
                fill={getPartFill("mossStone")}
                stroke="#1e293b"
                strokeWidth="2"
              />
              <text x="435" y="362" textAnchor="middle" className="text-[11px] font-bold fill-slate-800">
                Moss on Stone
              </text>
            </g>
          </svg>
        ) : isSwingScene ? (
          <svg
            viewBox="0 0 760 380"
            className="w-full h-auto max-h-[460px] select-none touch-manipulation"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* 1. Air So Blue (Sky) */}
            <rect
              x="0"
              y="0"
              width="760"
              height="380"
              rx="16"
              fill={getPartFill("sky")}
              onClick={() => handleColorPart("sky")}
              className="cursor-pointer transition-colors duration-300"
              stroke="#cbd5e1"
              strokeWidth="1.5"
            />
            {/* Sun */}
            <g onClick={() => handleColorPart("sun")} className="cursor-pointer">
              <circle
                cx="660"
                cy="72"
                r="34"
                fill={getPartFill("sun")}
                stroke="#334155"
                strokeWidth="3"
              />
              <text x="660" y="122" textAnchor="middle" className="text-[11px] font-bold fill-slate-600">
                Air So Blue
              </text>
            </g>
            {/* Garden Green */}
            <path
              d="M 0 235 Q 240 205 490 235 T 760 225 L 760 380 L 0 380 Z"
              fill={getPartFill("garden")}
              onClick={() => handleColorPart("garden")}
              className="cursor-pointer transition-colors duration-300"
              stroke="#1e293b"
              strokeWidth="3"
            />
            {/* Winding River over the Countryside */}
            <path
              d="M 430 232 Q 505 268 470 315 T 575 380 L 655 380 Q 560 315 585 270 T 505 228 Z"
              fill={getPartFill("river")}
              onClick={() => handleColorPart("river")}
              className="cursor-pointer transition-colors duration-300"
              stroke="#1e293b"
              strokeWidth="2.5"
            />
            {/* Garden Wall */}
            <rect
              x="335"
              y="212"
              width="150"
              height="34"
              rx="4"
              fill={getPartFill("wall")}
              onClick={() => handleColorPart("wall")}
              className="cursor-pointer"
              stroke="#1e293b"
              strokeWidth="2.5"
            />
            {/* Cottage with Roof So Brown */}
            <g className="cursor-pointer" onClick={() => handleColorPart("roof")}>
              <rect x="595" y="210" width="115" height="75" fill="#F8FAFC" stroke="#1e293b" strokeWidth="2.5" />
              <polygon
                points="580,212 652,158 725,212"
                fill={getPartFill("roof")}
                stroke="#1e293b"
                strokeWidth="3"
              />
              <rect x="638" y="242" width="28" height="43" fill="#CBD5E1" stroke="#1e293b" strokeWidth="2" />
              <text x="652" y="304" textAnchor="middle" className="text-[11px] font-bold fill-slate-700">
                Roof So Brown
              </text>
            </g>
            {/* Big Tree & Canopy */}
            <g className="cursor-pointer" onClick={() => handleColorPart("tree")}>
              <path
                d="M 105 355 L 120 150 L 265 140 L 265 156 L 158 166 L 168 355 Z"
                fill="#92400E"
                stroke="#1e293b"
                strokeWidth="3"
              />
              <path
                d="M 45 150 Q 35 95 90 80 Q 130 35 195 55 Q 260 40 290 95 Q 325 135 275 165 L 65 165 Z"
                fill={getPartFill("tree")}
                stroke="#1e293b"
                strokeWidth="3"
              />
            </g>
            {/* Child on the Swing */}
            <g className="cursor-pointer" onClick={() => handleColorPart("swingChild")}>
              <line x1="215" y1="158" x2="245" y2="255" stroke="#1e293b" strokeWidth="2.5" />
              <line x1="252" y1="155" x2="282" y2="252" stroke="#1e293b" strokeWidth="2.5" />
              <rect x="236" y="250" width="54" height="9" rx="4" fill="#92400E" stroke="#1e293b" strokeWidth="2" />
              <circle cx="262" cy="204" r="15" fill="#FDE68A" stroke="#1e293b" strokeWidth="2.5" />
              <path d="M 256 206 Q 262 213 268 206" fill="none" stroke="#1e293b" strokeWidth="2" />
              <path
                d="M 244 220 L 280 220 L 288 250 L 238 250 Z"
                fill={getPartFill("swingChild")}
                stroke="#1e293b"
                strokeWidth="2.5"
              />
              <text x="262" y="282" textAnchor="middle" className="text-[12px] font-bold fill-slate-700">
                Up in a Swing!
              </text>
            </g>
            <text x="210" y="352" textAnchor="middle" className="text-[12px] font-bold fill-slate-700">
              Garden Green
            </text>
            <text x="530" y="352" textAnchor="middle" className="text-[12px] font-bold fill-slate-700">
              River
            </text>
          </svg>
        ) : (
        <svg
          viewBox="0 0 760 380"
          className="w-full h-auto max-h-[460px] select-none touch-manipulation"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <filter id="partShadow" x="-10%" y="-10%" width="120%" height="120%">
              <feDropShadow dx="0" dy="2" stdDeviation="2" floodOpacity="0.1" />
            </filter>
          </defs>

          {/* 1. Sky Background */}
          <rect
            x="0"
            y="0"
            width="760"
            height="380"
            rx="16"
            fill={getPartFill("sky")}
            onClick={() => handleColorPart("sky")}
            className="cursor-pointer transition-colors duration-500 hover:opacity-95"
            stroke="#cbd5e1"
            strokeWidth="1.5"
          />

          {/* 2. Clouds */}
          <g
            id="clouds"
            onClick={() => handleColorPart("clouds")}
            className="cursor-pointer transition-colors duration-500 hover:opacity-90"
            fill={getPartFill("clouds")}
            stroke="#475569"
            strokeWidth="2"
            strokeLinejoin="round"
          >
            {/* Cloud 1 */}
            <path d="M 280 75 Q 295 50 325 55 Q 350 40 375 60 Q 395 55 405 75 Q 415 95 390 100 L 290 100 Q 270 95 280 75 Z" />
            {/* Cloud 2 */}
            <path d="M 600 65 Q 615 45 640 50 Q 660 38 680 55 Q 695 50 705 68 Q 715 85 690 90 L 610 90 Q 590 85 600 65 Z" />
          </g>

          {/* 3. The Smiling Summer Sun */}
          <g
            id="sun"
            onClick={() => handleColorPart("sun")}
            className="cursor-pointer transition-all duration-500 hover:scale-105 origin-[110px_90px]"
          >
            {/* Sun Rays */}
            <g stroke="#334155" strokeWidth="3" strokeLinecap="round">
              <line x1="110" y1="35" x2="110" y2="20" />
              <line x1="110" y1="145" x2="110" y2="160" />
              <line x1="55" y1="90" x2="40" y2="90" />
              <line x1="165" y1="90" x2="180" y2="90" />
              <line x1="71" y1="51" x2="60" y2="40" />
              <line x1="149" y1="129" x2="160" y2="140" />
              <line x1="71" y1="129" x2="60" y2="140" />
              <line x1="149" y1="51" x2="160" y2="40" />
            </g>
            {/* Sun Body */}
            <circle
              cx="110"
              cy="90"
              r="38"
              fill={getPartFill("sun")}
              stroke="#334155"
              strokeWidth="3"
            />
            {/* Smiling Sun Face */}
            <ellipse cx="98" cy="84" rx="3.5" ry="4.5" fill="#1e293b" />
            <ellipse cx="122" cy="84" rx="3.5" ry="4.5" fill="#1e293b" />
            {/* Rosy Cheeks */}
            <circle cx="91" cy="94" r="3.5" fill="#fca5a5" opacity="0.6" />
            <circle cx="129" cy="94" r="3.5" fill="#fca5a5" opacity="0.6" />
            {/* Smile Curve */}
            <path
              d="M 100 97 Q 110 108 120 97"
              fill="none"
              stroke="#1e293b"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
          </g>

          {/* 4. Distant Rolling Hill */}
          <path
            id="hill"
            d="M 0 240 Q 200 170 420 215 T 760 210 L 760 300 L 0 300 Z"
            fill={getPartFill("hill")}
            onClick={() => handleColorPart("hill")}
            className="cursor-pointer transition-colors duration-500 hover:opacity-95"
            stroke="#334155"
            strokeWidth="2.5"
          />

          {/* 5. Foreground Grassy Field */}
          <g id="grass" onClick={() => handleColorPart("grass")} className="cursor-pointer">
            <path
              d="M 0 255 Q 180 220 380 255 T 760 240 L 760 380 L 0 380 Z"
              fill={getPartFill("grass")}
              className="transition-colors duration-500 hover:opacity-95"
              stroke="#1e293b"
              strokeWidth="3"
            />
            {/* Tuft of Grass Blades */}
            <path
              d="M 80 260 L 85 240 L 95 260 M 90 260 L 100 235 L 105 260 M 340 270 L 345 248 L 355 270 M 660 255 L 665 235 L 675 255"
              fill="none"
              stroke="#1e293b"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </g>

          {/* 6. Wildflowers on Field */}
          <g
            id="flowers"
            onClick={() => handleColorPart("flowers")}
            className="cursor-pointer transition-colors duration-500"
            fill={getPartFill("flowers")}
            stroke="#1e293b"
            strokeWidth="2"
          >
            {/* Flower 1 */}
            <g transform="translate(60, 310)">
              <circle cx="0" cy="0" r="8" fill={getPartFill("flowers")} />
              <circle cx="0" cy="0" r="3" fill="#FACC15" />
              <line x1="0" y1="8" x2="0" y2="25" stroke="#1e293b" strokeWidth="2" />
            </g>
            {/* Flower 2 */}
            <g transform="translate(430, 320)">
              <circle cx="0" cy="0" r="9" fill={getPartFill("flowers")} />
              <circle cx="0" cy="0" r="3.5" fill="#FACC15" />
              <line x1="0" y1="9" x2="0" y2="28" stroke="#1e293b" strokeWidth="2" />
            </g>
            {/* Flower 3 */}
            <g transform="translate(710, 305)">
              <circle cx="0" cy="0" r="8" fill={getPartFill("flowers")} />
              <circle cx="0" cy="0" r="3" fill="#FACC15" />
              <line x1="0" y1="8" x2="0" y2="25" stroke="#1e293b" strokeWidth="2" />
            </g>
          </g>

          {/* 7. The Cheerful Grasshopper (Dancing & Singing) */}
          <g
            id="grasshopper"
            onClick={() => handleColorPart("grasshopper")}
            className="cursor-pointer transition-all duration-500 hover:scale-102 origin-[230px_230px]"
            filter="url(#partShadow)"
          >
            {/* Grasshopper Antennae */}
            <path
              d="M 215 155 Q 200 120 185 115 M 220 152 Q 215 118 208 110"
              fill="none"
              stroke="#1e293b"
              strokeWidth="2"
              strokeLinecap="round"
            />
            {/* Long Back Jumping Leg */}
            <path
              d="M 260 215 Q 295 160 305 180 Q 300 230 290 270 L 305 275"
              fill="none"
              stroke="#1e293b"
              strokeWidth="5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {/* Front & Mid Legs */}
            <path
              d="M 210 225 L 200 255 L 190 260 M 235 230 L 235 260 L 245 265"
              fill="none"
              stroke="#1e293b"
              strokeWidth="3.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {/* Body / Abdomen */}
            <ellipse
              cx="255"
              cy="205"
              rx="38"
              ry="18"
              transform="rotate(15 255 205)"
              fill={getPartFill("grasshopper")}
              stroke="#1e293b"
              strokeWidth="3"
            />
            {/* Abdomen segments */}
            <line x1="265" y1="192" x2="272" y2="225" stroke="#1e293b" strokeWidth="2" />
            <line x1="278" y1="195" x2="285" y2="223" stroke="#1e293b" strokeWidth="2" />
            {/* Thorax */}
            <ellipse
              cx="225"
              cy="195"
              rx="18"
              ry="16"
              fill={getPartFill("grasshopper")}
              stroke="#1e293b"
              strokeWidth="3"
            />
            {/* Head */}
            <ellipse
              cx="205"
              cy="175"
              rx="17"
              ry="21"
              transform="rotate(-15 205 175)"
              fill={getPartFill("grasshopper")}
              stroke="#1e293b"
              strokeWidth="3"
            />
            {/* Big Cartoon Eye */}
            <circle cx="200" cy="168" r="6" fill="#FFFFFF" stroke="#1e293b" strokeWidth="2" />
            <circle cx="198" cy="168" r="3" fill="#1e293b" />
            {/* Big Singing Smile */}
            <path
              d="M 194 184 Q 202 194 212 186"
              fill="#FFFFFF"
              stroke="#1e293b"
              strokeWidth="2"
              strokeLinecap="round"
            />
            {/* Singing Musical Notes */}
            <g fill="#9333ea" stroke="#9333ea">
              <path d="M 170 145 q 5 -12 12 -5 v 18 a 3 3 0 1 1 -3 -3 h 3 v -10 z" />
              <path d="M 150 160 q 4 -10 10 -4 v 15 a 2.5 2.5 0 1 1 -2.5 -2.5 h 2.5 v -8 z" />
            </g>
            <text x="210" y="295" textAnchor="middle" className="text-[12px] font-bold fill-slate-700">
              Grasshopper
            </text>
          </g>

          {/* 8. The Hardworking Ant Carrying Corn */}
          <g
            id="ant"
            onClick={() => handleColorPart("ant")}
            className="cursor-pointer transition-all duration-500 hover:scale-102 origin-[540px_230px]"
            filter="url(#partShadow)"
          >
            {/* Ant Antennae */}
            <path
              d="M 525 195 Q 520 170 510 165 M 530 193 Q 530 168 522 160"
              fill="none"
              stroke="#1e293b"
              strokeWidth="2"
              strokeLinecap="round"
            />
            {/* Ant Walking Legs */}
            <path
              d="M 545 240 L 535 270 L 525 273 M 555 240 L 555 272 L 565 275 M 575 238 L 585 270 L 595 272"
              fill="none"
              stroke="#1e293b"
              strokeWidth="3.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {/* 3 Body Segments */}
            {/* Abdomen (Back) */}
            <ellipse
              cx="585"
              cy="222"
              rx="24"
              ry="18"
              fill={getPartFill("ant")}
              stroke="#1e293b"
              strokeWidth="3"
            />
            {/* Thorax (Middle) */}
            <ellipse
              cx="555"
              cy="225"
              rx="15"
              ry="13"
              fill={getPartFill("ant")}
              stroke="#1e293b"
              strokeWidth="3"
            />
            {/* Head (Front) */}
            <ellipse
              cx="530"
              cy="210"
              rx="16"
              ry="18"
              fill={getPartFill("ant")}
              stroke="#1e293b"
              strokeWidth="3"
            />
            {/* Smiling Ant Eye */}
            <circle cx="524" cy="204" r="4.5" fill="#FFFFFF" stroke="#1e293b" strokeWidth="1.5" />
            <circle cx="522" cy="204" r="2.2" fill="#1e293b" />
            {/* Determined Smile */}
            <path
              d="M 522 216 Q 528 222 534 216"
              fill="none"
              stroke="#1e293b"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <text x="560" y="295" textAnchor="middle" className="text-[12px] font-bold fill-slate-700">
              Ant
            </text>
          </g>

          {/* 9. The Ear of Corn (Carried by Ant) */}
          <g
            id="corn"
            onClick={() => handleColorPart("corn")}
            className="cursor-pointer transition-all duration-500 hover:scale-105 origin-[555px_175px]"
          >
            {/* Corn Kernels Body */}
            <ellipse
              cx="555"
              cy="175"
              rx="32"
              ry="15"
              transform="rotate(-25 555 175)"
              fill={getPartFill("corn")}
              stroke="#1e293b"
              strokeWidth="3"
            />
            {/* Kernel Grid Lines */}
            <path
              d="M 535 180 L 575 160 M 542 188 L 582 170"
              stroke="#1e293b"
              strokeWidth="1.5"
              opacity="0.7"
            />
            {/* Green Husk / Leaves Wrapping */}
            <path
              d="M 520 185 Q 535 200 550 190 Q 535 180 520 185 Z"
              fill="#22C55E"
              stroke="#1e293b"
              strokeWidth="2"
            />
            <path
              d="M 515 178 Q 530 170 545 175 Q 525 165 515 178 Z"
              fill="#16A34A"
              stroke="#1e293b"
              strokeWidth="2"
            />
          </g>
        </svg>
        )}

        {/* Floating Success Pill when all colored */}
        {celebrated && (
          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 px-4 py-1.5 rounded-full bg-emerald-600 text-white font-bold text-xs shadow-md border border-emerald-400 flex items-center gap-1.5 ">
            <CheckCircle2 className="w-4 h-4 text-emerald-200" />
            <span>অসাধারণ! সম্পূর্ণ ছবিতে রং করা সম্পন্ন হয়েছে! 🎉</span>
          </div>
        )}
      </div>
    </div>
  );
}
