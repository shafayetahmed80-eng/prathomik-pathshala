"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import confetti from "canvas-confetti";
import {
  Play,
  Pause,
  RotateCcw,
  Volume2,
  VolumeX,
  Music,
  Copy,
  Check,
  Sparkles,
  ExternalLink,
  Smartphone,
  Monitor,
  ChevronRight,
  X,
} from "lucide-react";
import { Button } from "@/components/ui";
import { PROMO_AUDIO_BUNDLE } from "@/data/promoAudioBundle";

type SpeakerId = "tithi" | "akash";
type TrackMode = "all" | "student" | "teacher";
type AspectMode = "9:16" | "16:9";
type SceneKind =
  | "hook-room"
  | "conflict-cracks"
  | "solution-room"
  | "student-ladder"
  | "teacher-ladder"
  | "notepad-takeaway";

interface WordTiming {
  text: string;
  offsetMs: number;
  durationMs: number;
}

interface TtsBundle {
  audioUrl?: string;
  audioBase64?: string;
  contentType: string;
  words: WordTiming[];
  durationMs: number;
  provider: string;
}

interface PromoBeat {
  id: string;
  staticHash: string;
  sceneKind: SceneKind;
  chapterLabel: string;
  speaker: SpeakerId;
  voice: "didimoni" | "shikkhok";
  text: string;
  defaultDurationMs: number;
  tracks: TrackMode[];
  activeCardIndex?: number;
}

interface InteractiveModuleCard {
  num: string;
  title: string;
  pill: string;
  metricTop: string;
  metricBottom: string;
  href: string;
  ctaLabel: string;
  demoType: "books-rhymes" | "bornomala" | "quiz" | "exams" | "slides" | "planner";
  demoSummary: string;
}

const BENGALI_DIGITS = ["০", "১", "২", "৩", "৪", "৫", "৬", "৭", "৮", "৯"];

export function toBengaliNumber(n: number): string {
  const safe = Math.max(0, Math.round(n));
  return String(safe)
    .split("")
    .map((ch) => (ch >= "0" && ch <= "9" ? BENGALI_DIGITS[Number(ch)] : ch))
    .join("");
}

const PROMO_BEATS: PromoBeat[] = [
  {
    id: "b1",
    staticHash: "dcc34aaff74da1db7df62aa9",
    sceneKind: "hook-room",
    chapterLabel: "হুক",
    speaker: "tithi",
    voice: "didimoni",
    text: "বাচ্চার বোর্ড বই, ছড়া আর আমার ক্লাসের প্রশ্ন, সবই কি আলাদা সাইটে খুঁজব?",
    defaultDurationMs: 5520,
    tracks: ["all", "student", "teacher"],
  },
  {
    id: "b2",
    staticHash: "af09e613fc39eea1dc6d0891",
    sceneKind: "hook-room",
    chapterLabel: "হুক",
    speaker: "akash",
    voice: "shikkhok",
    text: "আরে না তিথি! দশ জায়গায় খুঁজতে গেলে তো রোজকার আসল সময়টাই নষ্ট হবে!",
    defaultDurationMs: 6144,
    tracks: ["all", "student", "teacher"],
  },
  {
    id: "b3",
    staticHash: "1d0d25566f1424dcee0c4ed1",
    sceneKind: "conflict-cracks",
    chapterLabel: "সমস্যা",
    speaker: "akash",
    voice: "shikkhok",
    text: "বই একখানে, গাইড আরেকখানে, আবার রাত জেগে প্রশ্ন টাইপ, পুরো প্রস্তুতিই এলোমেলো হয়ে যায়।",
    defaultDurationMs: 6336,
    tracks: ["all", "student", "teacher"],
    activeCardIndex: 1,
  },
  {
    id: "b4",
    staticHash: "8765ef6f158d74b87408f739",
    sceneKind: "conflict-cracks",
    chapterLabel: "সমস্যা",
    speaker: "tithi",
    voice: "didimoni",
    text: "একদম ঠিক বলেছ! তাহলে এর সহজ আর গোছানো সমাধান কী?",
    defaultDurationMs: 5328,
    tracks: ["all", "student", "teacher"],
    activeCardIndex: 2,
  },
  {
    id: "b5",
    staticHash: "e11d42d6ddbf6f95188b7f1c",
    sceneKind: "solution-room",
    chapterLabel: "সমাধান",
    speaker: "akash",
    voice: "shikkhok",
    text: "সমাধান হলো প্রাথমিক পাঠশালা! প্রাক-প্রাথমিক থেকে পঞ্চম শ্রেণির সবকিছু এখন এক ছাদের নিচে।",
    defaultDurationMs: 7248,
    tracks: ["all", "student", "teacher"],
  },
  {
    id: "b6",
    staticHash: "a1befcdf0feafd8bff502262",
    sceneKind: "solution-room",
    chapterLabel: "সমাধান",
    speaker: "akash",
    voice: "shikkhok",
    text: "এখানে শিক্ষার্থী মোড আর শিক্ষক স্টুডিও, দুটোই আলাদাভাবে সাজানো আছে।",
    defaultDurationMs: 5184,
    tracks: ["all", "student", "teacher"],
  },
  {
    id: "b7",
    staticHash: "1f8aaf5665946bf3b19fc8b5",
    sceneKind: "student-ladder",
    chapterLabel: "শিক্ষার্থী ল্যাব",
    speaker: "tithi",
    voice: "didimoni",
    text: "বাহ! বাচ্চারা তো এখানে হাত ঘুরিয়ে বর্ণমালা লিখতে পারবে, আবার কারাওকে ছড়া আর কুইজও খেলতে পারবে!",
    defaultDurationMs: 7848,
    tracks: ["all", "student"],
    activeCardIndex: 1,
  },
  {
    id: "b8",
    staticHash: "0a8d1fdc80f756cfe5cbb9b9",
    sceneKind: "student-ladder",
    chapterLabel: "শিক্ষার্থী ল্যাব",
    speaker: "akash",
    voice: "shikkhok",
    text: "শুধু তাই নয়, প্রাক-প্রাথমিক থেকে পঞ্চম শ্রেণির ছেচল্লিশটি সরকারি বোর্ড বই সরাসরি ব্রাউজারেই পড়া যাবে।",
    defaultDurationMs: 6864,
    tracks: ["all", "student"],
    activeCardIndex: 0,
  },
  {
    id: "b9",
    staticHash: "107d6ef5dafe51f82e554e45",
    sceneKind: "teacher-ladder",
    chapterLabel: "শিক্ষক স্টুডিও",
    speaker: "akash",
    voice: "shikkhok",
    text: "আর শিক্ষকদের জন্য আছে চারশো এগারোটি মাল্টিমিডিয়া স্লাইড আর এক ক্লিকে উত্তরমালাসহ প্রশ্নপত্র তৈরির সুবিধা!",
    defaultDurationMs: 7344,
    tracks: ["all", "teacher"],
    activeCardIndex: 0,
  },
  {
    id: "b10",
    staticHash: "4e334225713bdb45dc8f59a0",
    sceneKind: "teacher-ladder",
    chapterLabel: "শিক্ষক স্টুডিও",
    speaker: "tithi",
    voice: "didimoni",
    text: "সাথে এআই লেসন প্ল্যানার, প্রত্যয়নপত্র আর বিরানব্বইটি বই ও শিক্ষক সহায়িকা, ঘণ্টার কাজ তো মিনিটেই শেষ!",
    defaultDurationMs: 7560,
    tracks: ["all", "teacher"],
    activeCardIndex: 2,
  },
  {
    id: "b11",
    staticHash: "e3309307bdeb30a9ea9da388",
    sceneKind: "notepad-takeaway",
    chapterLabel: "মনে রাখা ভালো",
    speaker: "akash",
    voice: "shikkhok",
    text: "তাই মনে রাখা ভালো, শিশুর আনন্দময় শেখা আর শিক্ষকের স্মার্ট প্রস্তুতি এখন একই ঠিকানায় উন্মুক্ত।",
    defaultDurationMs: 6672,
    tracks: ["all", "student", "teacher"],
    activeCardIndex: 0,
  },
  {
    id: "b12",
    staticHash: "49752f0d4f577938cca0fb9b",
    sceneKind: "notepad-takeaway",
    chapterLabel: "মনে রাখা ভালো",
    speaker: "tithi",
    voice: "didimoni",
    text: "আজই ভিজিট করুন প্রাথমিক পাঠশালা! আপনি কোন মোডটি আগে ব্যবহার করবেন?",
    defaultDurationMs: 6000,
    tracks: ["all", "student", "teacher"],
    activeCardIndex: 1,
  },
];

const STUDENT_CARDS: InteractiveModuleCard[] = [
  {
    num: "০১",
    title: "পাঠ্যবই ও কারাওকে ছড়া-গল্প",
    pill: "শব্দে-শব্দে অডিও",
    metricTop: "৪৬টি",
    metricBottom: "বোর্ড বই",
    href: "/rhymes",
    ctaLabel: "ছড়া ও বই খুলুন",
    demoType: "books-rhymes",
    demoSummary: "প্রাক-প্রাথমিক থেকে ৫ম শ্রেণির ৪৬টি সরকারি পাঠ্যবই ও বাউন্সিং-বল কারাওকে ছড়া আবৃত্তি।",
  },
  {
    num: "০২",
    title: "ডিজিটাল বর্ণমালা ও হাতেখড়ি ল্যাব",
    pill: "হাত ঘুরিয়ে লেখা",
    metricTop: "৫০টি",
    metricBottom: "বর্ণ ও ধ্বনি",
    href: "/bornomala",
    ctaLabel: "বর্ণমালা ল্যাব খুলুন",
    demoType: "bornomala",
    demoSummary: "স্বরবর্ণ, ব্যঞ্জনবর্ণ, যুক্তবর্ণ ও ইংরেজি বর্ণ ট্রেসিং ক্যানভাস, অডিও উচ্চারণ ও আর্কেড গেমস।",
  },
  {
    num: "০৩",
    title: "আনন্দ কুইজ ও ব্রেন বুস্টার",
    pill: "তাৎক্ষণিক ব্যাখ্যা",
    metricTop: "১ম–৫ম",
    metricBottom: "শ্রেণি MCQ",
    href: "/quiz",
    ctaLabel: "আনন্দ কুইজ খেলুন",
    demoType: "quiz",
    demoSummary: "পাঠ্যবইভিত্তিক টাইমার কুইজ, সঠিক উত্তরের ব্যাখ্যা এবং স্টার পয়েন্ট অর্জন।",
  },
];

const TEACHER_CARDS: InteractiveModuleCard[] = [
  {
    num: "০১",
    title: "প্রশ্নপত্র ও ওয়ার্কশিট মেকার",
    pill: "উত্তরমালাসহ A4 প্রিন্ট",
    metricTop: "১ ক্লিক",
    metricBottom: "প্রশ্ন তৈরি",
    href: "/exams",
    ctaLabel: "প্রশ্নপত্র তৈরি করুন",
    demoType: "exams",
    demoSummary: "এনসিটিবি ২০২৬ ব্লুপ্রিন্ট অনুসারে অধ্যায়ভিত্তিক প্রশ্নপত্র, ওয়ার্কশিট ও পূর্ণাঙ্গ উত্তরমালা।",
  },
  {
    num: "০২",
    title: "মাল্টিমিডিয়া স্লাইড হাব",
    pill: "প্রজেক্টর ও ভয়েস সিঙ্ক",
    metricTop: "৪১১টি",
    metricBottom: "স্লাইড পাঠ",
    href: "/slides",
    ctaLabel: "স্লাইড হাব চালান",
    demoType: "slides",
    demoSummary: "শ্রেণিকক্ষের প্রজেক্টর ও স্মার্টবোর্ডের জন্য শব্দে-শব্দে উচ্চারণসহ অ্যানিমেটেড স্লাইড ডেক।",
  },
  {
    num: "০৩",
    title: "লেসন প্ল্যানার, সনদ ও সহায়িকা",
    pill: "৫-ধাপীয় সরকারি ছক",
    metricTop: "৯২টি",
    metricBottom: "বই ও গাইড",
    href: "/lesson-planner",
    ctaLabel: "লেসন প্ল্যানার খুলুন",
    demoType: "planner",
    demoSummary: "৪০ মিনিটের পিরিয়ড পাঠ পরিকল্পনা, ৫টি সরকারি প্রত্যয়নপত্র ছক ও ৪৬টি শিক্ষক সহায়িকা।",
  },
];

const SOCIAL_CAPTION_TEXT = `শিশুর বোর্ড বই একখানে, ছড়া আরেকখানে, আবার রাত জেগে পরীক্ষার প্রশ্নপত্র টাইপ? 📚📝
আলাদা আলাদা জায়গায় খুঁজতে গিয়ে রোজকার মূল্যবান সময় নষ্ট না করে সব পান এক ছাদের নিচে!

🎈 প্রাথমিক পাঠশালা (এনসিটিবি ২০২৬ কারিকুলাম):
✅ প্রাক-প্রাথমিক থেকে ৫ম শ্রেণির ৪৬টি বোর্ড বই ও ৪৬টি শিক্ষক সহায়িকা
✅ ডিজিটাল বর্ণমালা হাতেখড়ি ল্যাব, কারাওকে ছড়া ও আনন্দ কুইজ
✅ ৪১১টি মাল্টিমিডিয়া ক্লাসরুম স্লাইড, ১ ক্লিকে প্রশ্নপত্র মেকার ও লেসন প্ল্যানার

আপনি কোন মোডটি আগে ব্যবহার করবেন — শিক্ষার্থী মোড নাকি শিক্ষক স্টুডিও? কমেন্টে জানান! 👇
#প্রাথমিকপাঠশালা #PrathomikPathshala #NCTB2026 #প্রাথমিকশিক্ষা #DigitalClassroom #BangladeshEducation`;

/**
 * Illustrated 2D Editorial Character SVG (modeled on Deskside Diaries' clean vector dialogue style).
 */
function CharacterIllustration({
  character,
  isSpeaking,
  mouthPhase,
}: {
  character: SpeakerId;
  isSpeaking: boolean;
  mouthPhase: number;
}) {
  if (character === "tithi") {
    const mouthOpen = isSpeaking ? 2.2 + (mouthPhase % 3) * 1.9 : 1.1;
    const armLift = isSpeaking ? -4 - (mouthPhase % 2) * 3 : 0;

    return (
      <div
        className={`relative flex flex-col items-center select-none transition-transform duration-300 ${
          isSpeaking ? "scale-[1.03]" : "scale-[0.98] opacity-95"
        }`}
      >
        {/* Floating Speaker Name Pill */}
        <div
          className={`mb-1.5 px-3.5 py-0.5 rounded-full bg-white border-2 text-xs font-extrabold shadow-sm transition-all ${
            isSpeaking
              ? "border-[#7A1F31] text-[#7A1F31] ring-2 ring-[#7A1F31]/20"
              : "border-[#7A1F31]/75 text-[#1E293B]"
          }`}
        >
          তিথি
        </div>

        <svg
          viewBox="0 0 180 280"
          className="w-32 sm:w-36 h-auto drop-shadow-md"
          aria-label="তিথি চরিত্র"
        >
          {/* Back hair bun */}
          <circle cx="58" cy="60" r="16" fill="#1F242D" stroke="#0F172A" strokeWidth="1.8" />
          {/* Neck */}
          <path
            d="M80 86 L80 108 L100 108 L100 86 Z"
            fill="#E3AD8B"
            stroke="#1E293B"
            strokeWidth="1.6"
          />
          {/* Maroon Kameez Torso */}
          <path
            d="M52 114 C56 105 70 103 90 103 C110 103 124 105 128 114 L138 278 L44 278 Z"
            fill="#7B2234"
            stroke="#1E293B"
            strokeWidth="1.8"
          />
          {/* Right resting arm */}
          <path
            d="M52 116 L38 196 L50 198 L60 132"
            fill="#7B2234"
            stroke="#1E293B"
            strokeWidth="1.8"
          />
          {/* Cream Dupatta with maroon border stripes */}
          <path
            d="M58 106 L74 176 L88 176 L72 104 Z"
            fill="#EFE5D4"
            stroke="#1E293B"
            strokeWidth="1.6"
          />
          <path
            d="M120 106 L102 176 L88 176 L108 104 Z"
            fill="#EFE5D4"
            stroke="#1E293B"
            strokeWidth="1.6"
          />
          <path
            d="M46 112 L34 252 L52 254 L62 110 Z"
            fill="#EAE0CD"
            stroke="#1E293B"
            strokeWidth="1.6"
          />
          <line x1="40" y1="240" x2="52" y2="241" stroke="#7B2234" strokeWidth="3" />
          {/* Expressive Left Arm & Hand */}
          <g
            style={{
              transform: `translateY(${armLift}px)`,
              transition: "transform 180ms ease-out",
            }}
          >
            <path
              d="M124 116 L136 168 L156 154 L163 163 L135 186 L116 138"
              fill="#7B2234"
              stroke="#1E293B"
              strokeWidth="1.8"
              strokeLinejoin="round"
            />
            {/* Open expressive hand */}
            <path
              d="M156 154 C163 147 173 146 175 151 C176 155 169 161 163 163 Z"
              fill="#E7B594"
              stroke="#1E293B"
              strokeWidth="1.5"
            />
          </g>

          {/* Head */}
          <path
            d="M66 44 C66 24 114 24 114 48 C114 72 104 90 90 90 C75 90 66 73 66 44 Z"
            fill="#E7B594"
            stroke="#1E293B"
            strokeWidth="1.8"
          />
          {/* Hair waves */}
          <path
            d="M65 52 C62 30 78 18 95 20 C112 22 118 36 115 52 C108 42 100 36 92 34 C82 40 72 45 65 52 Z"
            fill="#1F242D"
            stroke="#0F172A"
            strokeWidth="1.8"
          />
          {/* Bindi */}
          <circle cx="94" cy="49" r="1.7" fill="#7B2234" />
          {/* Eyebrows */}
          <path d="M78 48 Q84 45 89 48" fill="none" stroke="#1E293B" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M98 48 Q103 45 108 48" fill="none" stroke="#1E293B" strokeWidth="1.8" strokeLinecap="round" />
          {/* Eyes */}
          <circle cx="84" cy="54" r="2.3" fill="#0F172A" />
          <circle cx="103" cy="54" r="2.3" fill="#0F172A" />
          {/* Nose */}
          <path d="M94 55 L96 64 L92 65" fill="none" stroke="#1E293B" strokeWidth="1.5" strokeLinecap="round" />
          {/* Animated Mouth */}
          {isSpeaking ? (
            <ellipse
              cx="93"
              cy="74"
              rx="5.2"
              ry={mouthOpen}
              fill="#7B2234"
              stroke="#1E293B"
              strokeWidth="1.4"
            />
          ) : (
            <path
              d="M88 73 Q93 77 99 73"
              fill="none"
              stroke="#1E293B"
              strokeWidth="1.7"
              strokeLinecap="round"
            />
          )}
        </svg>
      </div>
    );
  }

  // Akash character (Right, sage/olive tee, thoughtful chin/explaining gesture)
  const mouthOpen = isSpeaking ? 2.1 + (mouthPhase % 3) * 1.8 : 1.0;
  const handOffset = isSpeaking ? -3 - (mouthPhase % 2) * 2.5 : 0;

  return (
    <div
      className={`relative flex flex-col items-center select-none transition-transform duration-300 ${
        isSpeaking ? "scale-[1.03]" : "scale-[0.98] opacity-95"
      }`}
    >
      {/* Floating Speaker Name Pill */}
      <div
        className={`mb-1.5 px-3.5 py-0.5 rounded-full bg-white border-2 text-xs font-extrabold shadow-sm transition-all ${
          isSpeaking
            ? "border-[#5D7047] text-[#495936] ring-2 ring-[#5D7047]/20"
            : "border-[#5D7047]/75 text-[#1E293B]"
        }`}
      >
        আকাশ
      </div>

      <svg
        viewBox="0 0 180 280"
        className="w-32 sm:w-36 h-auto drop-shadow-md"
        aria-label="আকাশ চরিত্র"
      >
        {/* Neck */}
        <path
          d="M79 84 L79 107 L101 107 L101 84 Z"
          fill="#DDA582"
          stroke="#1E293B"
          strokeWidth="1.6"
        />
        {/* Olive-Sage Crew Tee */}
        <path
          d="M44 114 C50 102 68 99 90 99 C112 99 130 102 136 114 L144 156 L126 160 L123 220 L57 220 L54 160 L38 156 Z"
          fill="#7F8E6B"
          stroke="#1E293B"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
        {/* Collar rim */}
        <path
          d="M74 101 Q90 113 106 101"
          fill="none"
          stroke="#5B6949"
          strokeWidth="3.2"
          strokeLinecap="round"
        />
        {/* Dark Navy Trousers */}
        <path
          d="M58 220 L122 220 L126 278 L94 278 L90 242 L86 278 L54 278 Z"
          fill="#1F2937"
          stroke="#0F172A"
          strokeWidth="1.8"
        />
        {/* Folded lower arm across waist */}
        <path
          d="M126 156 L132 186 L68 186 L68 173 L116 172"
          fill="#DDA582"
          stroke="#1E293B"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        {/* Thoughtful / Explaining Raised Forearm to Chin */}
        <g
          style={{
            transform: `translateY(${handOffset}px)`,
            transition: "transform 180ms ease-out",
          }}
        >
          <path
            d="M46 156 L52 186 L74 182 L82 106 L71 104 L62 168"
            fill="#DDA582"
            stroke="#1E293B"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <circle cx="77" cy="98" r="7" fill="#DDA582" stroke="#1E293B" strokeWidth="1.5" />
        </g>

        {/* Head */}
        <path
          d="M66 42 C66 20 114 20 114 44 C114 71 104 89 89 89 C74 89 66 71 66 42 Z"
          fill="#E2AC8A"
          stroke="#1E293B"
          strokeWidth="1.8"
        />
        {/* Subtle beard/jaw stubble shading */}
        <path
          d="M69 63 C71 81 80 88 89 88 C98 88 107 80 110 63 C105 73 98 77 89 77 C80 77 73 73 69 63 Z"
          fill="#8E6E5D"
          fillOpacity="0.28"
        />
        {/* Neat dark hair */}
        <path
          d="M65 45 C63 22 79 14 96 16 C113 18 118 31 114 47 C110 35 103 30 90 30 C77 30 70 36 65 45 Z"
          fill="#1B222C"
          stroke="#0F172A"
          strokeWidth="1.8"
        />
        {/* Eyebrows */}
        <path d="M73 46 Q79 43 85 46" fill="none" stroke="#1E293B" strokeWidth="2" strokeLinecap="round" />
        <path d="M93 46 Q99 43 105 46" fill="none" stroke="#1E293B" strokeWidth="2" strokeLinecap="round" />
        {/* Eyes */}
        <circle cx="79" cy="52" r="2.3" fill="#0F172A" />
        <circle cx="98" cy="52" r="2.3" fill="#0F172A" />
        {/* Nose */}
        <path d="M87 53 L84 63 L89 64" fill="none" stroke="#1E293B" strokeWidth="1.5" strokeLinecap="round" />
        {/* Animated Mouth */}
        {isSpeaking ? (
          <ellipse
            cx="88"
            cy="73"
            rx="5.2"
            ry={mouthOpen}
            fill="#6B2D2A"
            stroke="#1E293B"
            strokeWidth="1.4"
          />
        ) : (
          <path
            d="M83 72 Q88 75 94 72"
            fill="none"
            stroke="#1E293B"
            strokeWidth="1.7"
            strokeLinecap="round"
          />
        )}
      </svg>
    </div>
  );
}

export default function PromoReelPlayer() {
  const [trackMode, setTrackMode] = useState<TrackMode>("all");
  const [aspectMode, setAspectMode] = useState<AspectMode>("9:16");
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [hasStarted, setHasStarted] = useState<boolean>(false);
  const [isFinished, setIsFinished] = useState<boolean>(false);
  const [voiceEnabled, setVoiceEnabled] = useState<boolean>(true);
  const [musicEnabled, setMusicEnabled] = useState<boolean>(true);
  const [playbackSpeed, setPlaybackSpeed] = useState<1 | 1.15>(1);

  const [beatIndex, setBeatIndex] = useState<number>(0);
  const [beatProgress, setBeatProgress] = useState<number>(0); // 0..1
  const [activeWordIndex, setActiveWordIndex] = useState<number>(0);
  const [mouthPhase, setMouthPhase] = useState<number>(0);

  // Interactive inspected card drawer inside the video stage
  const [inspectedCard, setInspectedCard] = useState<InteractiveModuleCard | null>(null);
  const [quizChoice, setQuizChoice] = useState<number | null>(null);
  const [tracedLetter, setTracedLetter] = useState<"অ" | "ক">("অ");
  const [copiedCaption, setCopiedCaption] = useState<boolean>(false);

  // Audio & animation refs
  const ttsCacheRef = useRef<Map<string, TtsBundle>>(new Map());
  const ttsInflightRef = useRef<Map<string, Promise<TtsBundle | null>>>(new Map());
  const audioElRef = useRef<HTMLAudioElement | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const musicTimerRef = useRef<number | null>(null);
  const rafRef = useRef<number | null>(null);
  const playSessionRef = useRef<number>(0);

  const activeBeats = useMemo(
    () => PROMO_BEATS.filter((b) => b.tracks.includes(trackMode)),
    [trackMode]
  );

  const safeBeatIndex = Math.min(beatIndex, Math.max(0, activeBeats.length - 1));
  const currentBeat = activeBeats[safeBeatIndex] || activeBeats[0];

  const totalEstimatedMs = useMemo(
    () => activeBeats.reduce((acc, b) => acc + b.defaultDurationMs, 0),
    [activeBeats]
  );

  const elapsedEstimatedMs = useMemo(() => {
    let sum = 0;
    for (let i = 0; i < safeBeatIndex; i++) {
      sum += activeBeats[i]?.defaultDurationMs || 0;
    }
    sum += (activeBeats[safeBeatIndex]?.defaultDurationMs || 0) * beatProgress;
    return sum;
  }, [activeBeats, safeBeatIndex, beatProgress]);

  const remainingSeconds = Math.max(
    0,
    Math.ceil((totalEstimatedMs - elapsedEstimatedMs) / 1000 / playbackSpeed)
  );
  const overallProgress = totalEstimatedMs > 0 ? Math.min(1, elapsedEstimatedMs / totalEstimatedMs) : 0;

  const beatWords = useMemo(
    () => currentBeat.text.trim().split(/\s+/).filter(Boolean),
    [currentBeat.text]
  );

  // Subtle Web Audio UI & Ambient Explainer Score
  const ensureAudioContext = useCallback((): AudioContext | null => {
    if (typeof window === "undefined") return null;
    try {
      const Ctx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!Ctx) return null;
      if (!audioCtxRef.current) {
        audioCtxRef.current = new Ctx();
      }
      if (audioCtxRef.current.state === "suspended") {
        audioCtxRef.current.resume().catch(() => {});
      }
      return audioCtxRef.current;
    } catch {
      return null;
    }
  }, []);

  const playSoftUiTone = useCallback(
    (freq = 520, dur = 0.09) => {
      if (!musicEnabled && !voiceEnabled) return;
      const ctx = ensureAudioContext();
      if (!ctx) return;
      try {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "triangle";
        osc.frequency.setValueAtTime(freq, ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(freq * 1.24, ctx.currentTime + dur);
        gain.gain.setValueAtTime(0.045, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + dur);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();
        osc.stop(ctx.currentTime + dur);
      } catch {}
    },
    [ensureAudioContext, musicEnabled, voiceEnabled]
  );

  // Gentle warm marimba-like ambient explainer pulse while playing
  useEffect(() => {
    if (!isPlaying || !musicEnabled) {
      if (musicTimerRef.current) {
        window.clearInterval(musicTimerRef.current);
        musicTimerRef.current = null;
      }
      return;
    }

    const notes = [261.63, 329.63, 392.0, 440.0, 392.0, 329.63]; // Warm C6/9 arpeggio
    let step = 0;

    const tick = () => {
      const ctx = ensureAudioContext();
      if (!ctx || ctx.state !== "running") return;
      try {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "sine";
        const freq = notes[step % notes.length];
        step += 1;
        osc.frequency.setValueAtTime(freq, ctx.currentTime);
        gain.gain.setValueAtTime(0.018, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.0008, ctx.currentTime + 0.42);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();
        osc.stop(ctx.currentTime + 0.44);
      } catch {}
    };

    tick();
    musicTimerRef.current = window.setInterval(tick, 680);

    return () => {
      if (musicTimerRef.current) {
        window.clearInterval(musicTimerRef.current);
        musicTimerRef.current = null;
      }
    };
  }, [isPlaying, musicEnabled, ensureAudioContext]);

  // Resolve Neural Bangladeshi TTS bundle (0ms offline-first in-chunk bundle, zero runtime network calls)
  const fetchBeatBundle = useCallback(async (beat: PromoBeat): Promise<TtsBundle | null> => {
    const embedded = PROMO_AUDIO_BUNDLE[beat.id];
    if (embedded?.audioBase64) {
      return embedded;
    }

    const cached = ttsCacheRef.current.get(beat.id);
    if (cached) return cached;

    const inflight = ttsInflightRef.current.get(beat.id);
    if (inflight) return inflight;

    const promise = (async () => {
      try {
        const controller = new AbortController();
        const timeout = window.setTimeout(() => controller.abort(), 4200);
        const params = new URLSearchParams({
          text: beat.text,
          lang: "bn-BD",
          voice: beat.voice,
          format: "bundle",
        });
        const res = await fetch(`/api/tts?${params.toString()}`, {
          signal: controller.signal,
        });
        window.clearTimeout(timeout);
        if (!res.ok) return null;
        const data = (await res.json()) as TtsBundle;
        if (!data?.audioBase64 && !data?.audioUrl) return null;
        ttsCacheRef.current.set(beat.id, data);
        return data;
      } catch {
        return null;
      } finally {
        ttsInflightRef.current.delete(beat.id);
      }
    })();

    ttsInflightRef.current.set(beat.id, promise);
    return promise;
  }, []);

  const stopActiveAudio = useCallback(() => {
    if (rafRef.current) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    if (audioElRef.current) {
      try {
        audioElRef.current.pause();
        audioElRef.current.src = "";
      } catch {}
      audioElRef.current = null;
    }
  }, []);

  const advanceToNextBeat = useCallback(() => {
    setBeatProgress(0);
    setActiveWordIndex(0);
    if (safeBeatIndex + 1 < activeBeats.length) {
      setBeatIndex(safeBeatIndex + 1);
    } else {
      setIsPlaying(false);
      setIsFinished(true);
      setBeatProgress(1);
      confetti({
        particleCount: 55,
        spread: 65,
        origin: { y: 0.72 },
        colors: ["#006A4E", "#F6D54A", "#E67E22", "#38BDF8"],
      });
    }
  }, [safeBeatIndex, activeBeats.length]);

  // Core Beat Playback Engine (Neural Audio + WordBoundary Karaoke + Fallback Timer)
  useEffect(() => {
    if (!isPlaying) {
      stopActiveAudio();
      return;
    }

    const sessionId = ++playSessionRef.current;
    const beat = activeBeats[safeBeatIndex];
    if (!beat) return;

    const wordsInLine = beat.text.trim().split(/\s+/).filter(Boolean);
    const charWeights = wordsInLine.map((w) => Math.max(2, w.length));
    const totalWeight = charWeights.reduce((a, b) => a + b, 0) || 1;
    const cumulativeThresholds: number[] = [];
    let running = 0;
    for (const w of charWeights) {
      cumulativeThresholds.push(running / totalWeight);
      running += w;
    }

    const computeProportionalWordIdx = (prog: number) => {
      let idx = 0;
      for (let i = 0; i < cumulativeThresholds.length; i++) {
        if (prog >= cumulativeThresholds[i]) idx = i;
      }
      return idx;
    };

    const runFallbackTimer = (durationMs: number) => {
      const adjustedDuration = durationMs / playbackSpeed;
      const startedAt = performance.now();

      const step = (now: number) => {
        if (playSessionRef.current !== sessionId) return;
        const elapsed = now - startedAt;
        const prog = Math.min(1, elapsed / adjustedDuration);
        setBeatProgress(prog);
        setActiveWordIndex(computeProportionalWordIdx(prog));
        setMouthPhase(Math.floor(elapsed / 145));

        if (prog < 1) {
          rafRef.current = requestAnimationFrame(step);
        } else {
          window.setTimeout(() => {
            if (playSessionRef.current === sessionId) {
              advanceToNextBeat();
            }
          }, 220);
        }
      };

      rafRef.current = requestAnimationFrame(step);
    };

    let cancelled = false;

    const startBeat = async () => {
      setBeatProgress(0);
      setActiveWordIndex(0);

      if (!voiceEnabled) {
        runFallbackTimer(beat.defaultDurationMs);
        return;
      }

      // Wait up to 2.2s for TTS bundle; otherwise run smooth visual fallback immediately
      const bundle = await Promise.race([
        fetchBeatBundle(beat),
        new Promise<null>((resolve) => window.setTimeout(() => resolve(null), 2200)),
      ]);

      if (cancelled || playSessionRef.current !== sessionId) return;

      const audioSrc =
        bundle?.audioUrl ||
        (bundle?.audioBase64
          ? `data:${bundle.contentType || "audio/mpeg"};base64,${bundle.audioBase64}`
          : "");

      if (!bundle || !audioSrc) {
        runFallbackTimer(beat.defaultDurationMs);
        return;
      }

      try {
        const audio = new Audio(audioSrc);
        audio.playbackRate = playbackSpeed;
        audioElRef.current = audio;

        const syncLoop = () => {
          if (playSessionRef.current !== sessionId || !audioElRef.current) return;
          const curMs = audio.currentTime * 1000;
          const durMs =
            Number.isFinite(audio.duration) && audio.duration > 0
              ? audio.duration * 1000
              : bundle.durationMs || beat.defaultDurationMs;
          const prog = Math.min(1, curMs / Math.max(400, durMs));
          setBeatProgress(prog);
          setMouthPhase(Math.floor(curMs / 135));

          if (Array.isArray(bundle.words) && bundle.words.length > 0) {
            let boundaryIdx = 0;
            for (let i = 0; i < bundle.words.length; i++) {
              if (curMs + 55 >= bundle.words[i].offsetMs) {
                boundaryIdx = i;
              }
            }
            const mappedIdx = Math.min(
              wordsInLine.length - 1,
              Math.round((boundaryIdx / Math.max(1, bundle.words.length - 1)) * Math.max(0, wordsInLine.length - 1))
            );
            setActiveWordIndex(Math.max(0, mappedIdx));
          } else {
            setActiveWordIndex(computeProportionalWordIdx(prog));
          }

          if (!audio.paused && !audio.ended) {
            rafRef.current = requestAnimationFrame(syncLoop);
          }
        };

        audio.onended = () => {
          if (playSessionRef.current !== sessionId) return;
          setBeatProgress(1);
          setActiveWordIndex(Math.max(0, wordsInLine.length - 1));
          window.setTimeout(() => {
            if (playSessionRef.current === sessionId) {
              advanceToNextBeat();
            }
          }, 240);
        };

        audio.onerror = () => {
          if (playSessionRef.current !== sessionId) return;
          runFallbackTimer(beat.defaultDurationMs);
        };

        await audio.play();
        if (playSessionRef.current === sessionId) {
          rafRef.current = requestAnimationFrame(syncLoop);
        }
      } catch {
        if (playSessionRef.current === sessionId) {
          runFallbackTimer(beat.defaultDurationMs);
        }
      }
    };

    void startBeat();

    return () => {
      cancelled = true;
      stopActiveAudio();
    };
  }, [
    isPlaying,
    safeBeatIndex,
    activeBeats,
    voiceEnabled,
    playbackSpeed,
    fetchBeatBundle,
    stopActiveAudio,
    advanceToNextBeat,
  ]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      playSessionRef.current += 1;
      stopActiveAudio();
      if (musicTimerRef.current) {
        window.clearInterval(musicTimerRef.current);
      }
      if (audioCtxRef.current) {
        audioCtxRef.current.close().catch(() => {});
      }
    };
  }, [stopActiveAudio]);

  const handleTogglePlay = () => {
    ensureAudioContext();
    playSoftUiTone(560, 0.08);
    setInspectedCard(null);
    setHasStarted(true);

    if (isFinished) {
      setIsFinished(false);
      setBeatIndex(0);
      setBeatProgress(0);
      setActiveWordIndex(0);
      setIsPlaying(true);
      return;
    }

    setIsPlaying((prev) => !prev);
  };

  const handleRestart = () => {
    ensureAudioContext();
    playSoftUiTone(480, 0.08);
    stopActiveAudio();
    setInspectedCard(null);
    setIsFinished(false);
    setHasStarted(true);
    setBeatIndex(0);
    setBeatProgress(0);
    setActiveWordIndex(0);
    setIsPlaying(true);
  };

  const handleJumpToBeat = (targetIdx: number) => {
    ensureAudioContext();
    playSoftUiTone(600, 0.07);
    stopActiveAudio();
    setInspectedCard(null);
    setIsFinished(false);
    setHasStarted(true);
    setBeatIndex(Math.max(0, Math.min(activeBeats.length - 1, targetIdx)));
    setBeatProgress(0);
    setActiveWordIndex(0);
    setIsPlaying(true);
  };

  const handleSelectTrack = (nextTrack: TrackMode, jumpToBranch = false) => {
    ensureAudioContext();
    playSoftUiTone(660, 0.1);
    stopActiveAudio();
    setInspectedCard(null);
    setIsFinished(false);
    setTrackMode(nextTrack);

    const nextBeats = PROMO_BEATS.filter((b) => b.tracks.includes(nextTrack));
    if (jumpToBranch) {
      const targetScene: SceneKind =
        nextTrack === "teacher" ? "teacher-ladder" : "student-ladder";
      const foundIdx = nextBeats.findIndex((b) => b.sceneKind === targetScene);
      setBeatIndex(foundIdx >= 0 ? foundIdx : 0);
      setHasStarted(true);
      setIsPlaying(true);
    } else {
      setBeatIndex(0);
      setBeatProgress(0);
      setActiveWordIndex(0);
    }
  };

  const handleInspectCard = (card: InteractiveModuleCard) => {
    playSoftUiTone(700, 0.09);
    stopActiveAudio();
    setIsPlaying(false);
    setQuizChoice(null);
    setInspectedCard(card);
  };

  const handleCopyCaption = async () => {
    try {
      await navigator.clipboard.writeText(SOCIAL_CAPTION_TEXT);
      setCopiedCaption(true);
      playSoftUiTone(740, 0.1);
      window.setTimeout(() => setCopiedCaption(false), 2600);
    } catch {}
  };

  // Unique chapter jump list for current track
  const chapterButtons = useMemo(() => {
    const seen = new Set<SceneKind>();
    const list: Array<{ label: string; firstBeatIdx: number; sceneKind: SceneKind }> = [];
    activeBeats.forEach((b, idx) => {
      if (!seen.has(b.sceneKind)) {
        seen.add(b.sceneKind);
        list.push({ label: b.chapterLabel, firstBeatIdx: idx, sceneKind: b.sceneKind });
      }
    });
    return list;
  }, [activeBeats]);

  // Countdown SVG ring calculations
  const ringRadius = 15;
  const ringCircumference = 2 * Math.PI * ringRadius;
  const ringDashOffset = ringCircumference * overallProgress;

  const isTithiSpeaking = isPlaying && currentBeat.speaker === "tithi";
  const isAkashSpeaking = isPlaying && currentBeat.speaker === "akash";

  return (
    <div className="w-full max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
      {/* 🎬 LEFT / CENTER COLUMN: Interactive Reel Stage */}
      <div
        className={`w-full flex flex-col items-center gap-4 ${
          aspectMode === "16:9" ? "lg:col-span-8" : "lg:col-span-6"
        }`}
      >
        {/* Top Mode & Aspect Switch Bar */}
        <div className="w-full flex flex-wrap items-center justify-between gap-2 bg-white border border-[#DCE6E0] rounded-2xl px-3 py-2 shadow-xs">
          <div className="flex flex-wrap items-center gap-1" role="tablist" aria-label="ভিডিও ট্র্যাক নির্বাচন">
            {(
              [
                { id: "all", label: "পূর্ণাঙ্গ গল্প" },
                { id: "student", label: "🎈 শিক্ষার্থী" },
                { id: "teacher", label: "👩‍🏫 শিক্ষক" },
              ] as Array<{ id: TrackMode; label: string }>
            ).map((tab) => {
              const active = trackMode === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => handleSelectTrack(tab.id, false)}
                  className={`px-2.5 py-1.5 rounded-xl text-xs font-bold transition-all ${
                    active
                      ? "bg-[#006A4E] text-white shadow-xs"
                      : "text-[#334155] hover:bg-[#EEF8F3]"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div className="inline-flex items-center gap-1 bg-[#F5F9F7] p-1 rounded-xl border border-[#DCE6E0]">
            <button
              type="button"
              onClick={() => setAspectMode("9:16")}
              className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-bold transition-colors ${
                aspectMode === "9:16"
                  ? "bg-white text-[#0F172A] shadow-xs border border-[#DCE6E0]"
                  : "text-[#475569] hover:text-[#0F172A]"
              }`}
              title="ফেসবুক রিল / শর্টস ভার্টিক্যাল ভিউ (৯:১৬)"
            >
              <Smartphone className="w-3.5 h-3.5" />
              <span>রিল ৯:১৬</span>
            </button>
            <button
              type="button"
              onClick={() => setAspectMode("16:9")}
              className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-bold transition-colors ${
                aspectMode === "16:9"
                  ? "bg-white text-[#0F172A] shadow-xs border border-[#DCE6E0]"
                  : "text-[#475569] hover:text-[#0F172A]"
              }`}
              title="প্রজেক্টর / ওয়াইডস্ক্রিন ভিউ (১৬:৯)"
            >
              <Monitor className="w-3.5 h-3.5" />
              <span>ওয়াইড ১৬:৯</span>
            </button>
          </div>
        </div>

        {/* 📱 MAIN ANIMATED REEL VIEWPORT */}
        <div
          className={`relative w-full overflow-hidden rounded-[28px] border-[3px] border-[#0F172A] shadow-2xl select-none transition-all duration-300 ${
            aspectMode === "9:16"
              ? "max-w-[390px] aspect-[9/16] min-h-[640px]"
              : "max-w-3xl aspect-[16/10] sm:aspect-[16/9] min-h-[430px]"
          }`}
        >
          {/* SCENE BACKDROPS */}
          {(currentBeat.sceneKind === "hook-room" || currentBeat.sceneKind === "solution-room") && (
            <div
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(180deg, #CFCBC0 0%, #DFDDD2 46%, #CBD2CC 100%)",
              }}
            >
              {/* Daylight Window + Teal Curtains (Deskside Diaries Room Signature) */}
              <div className="absolute inset-x-0 top-20 flex justify-center pointer-events-none">
                <div className="relative w-52 sm:w-60 h-56 rounded-lg bg-gradient-to-b from-[#E6F4F7] via-[#F5FAFB] to-[#D6ECEF] border-4 border-[#F8FAFC] shadow-inner overflow-hidden">
                  {/* Soft outdoor clouds/trees */}
                  <div className="absolute bottom-0 inset-x-0 h-14 bg-[#A8D0C8]/55 rounded-t-full" />
                  <div className="absolute inset-y-0 left-1/2 w-1.5 -translate-x-1/2 bg-[#F8FAFC]" />
                  <div className="absolute inset-x-0 top-1/2 h-1.5 -translate-y-1/2 bg-[#F8FAFC]" />
                </div>
                {/* Left & Right Teal Curtains */}
                <div className="absolute left-6 sm:left-10 top-0 w-12 h-60 rounded-b-xl bg-gradient-to-r from-[#266977] via-[#3A8494] to-[#2B6E7D] border border-[#1B4F5B] shadow-md" />
                <div className="absolute right-6 sm:right-10 top-0 w-12 h-60 rounded-b-xl bg-gradient-to-r from-[#2B6E7D] via-[#3A8494] to-[#266977] border border-[#1B4F5B] shadow-md" />
              </div>
              {/* Wooden Desk Surface at Bottom */}
              <div className="absolute bottom-0 inset-x-0 h-28 bg-gradient-to-b from-[#8A5A36] to-[#6A4326] border-t-4 border-[#54331B]" />
            </div>
          )}

          {(currentBeat.sceneKind === "conflict-cracks" ||
            currentBeat.sceneKind === "student-ladder" ||
            currentBeat.sceneKind === "teacher-ladder") && (
            <div
              className="absolute inset-0"
              style={{
                backgroundColor: "#DCE9E8",
                backgroundImage:
                  "linear-gradient(to right, rgba(19, 80, 91, 0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(19, 80, 91, 0.06) 1px, transparent 1px), radial-gradient(circle at 50% 35%, #F7FBFA 0%, #CEE0DF 85%)",
                backgroundSize: "26px 26px, 26px 26px, 100% 100%",
              }}
            />
          )}

          {currentBeat.sceneKind === "notepad-takeaway" && (
            <div
              className="absolute inset-0"
              style={{
                background:
                  "radial-gradient(circle at 50% 38%, #185E68 0%, #0D3F47 62%, #07272D 100%)",
              }}
            />
          )}

          {/* 🔝 REEL TOP CHROME: Series Pill Badge (Left) + Bengali Countdown Ring (Right) */}
          <div className="relative z-20 flex items-start justify-between px-3.5 pt-3.5">
            <div className="flex items-center gap-2 bg-white/92 backdrop-blur-xs border border-[#13505B]/35 rounded-full pl-1.5 pr-3 py-1 shadow-sm">
              <span className="w-7 h-7 rounded-full bg-[#006A4E] text-white flex items-center justify-center text-sm font-extrabold shadow-xs">
                🎈
              </span>
              <div className="leading-tight">
                <span className="block text-[11px] font-extrabold text-[#0F172A] tracking-tight">
                  পাঠশালা ডায়েরি #০১
                </span>
                <span className="block text-[10px] font-semibold text-[#006A4E]">
                  এনসিটিবি ২০২৬ কারিকুলাম
                </span>
              </div>
            </div>

            <div className="flex items-center gap-1.5">
              {/* Quick Voice Mute Toggle inside Reel */}
              <button
                type="button"
                onClick={() => {
                  setVoiceEnabled((v) => !v);
                  playSoftUiTone(520, 0.06);
                }}
                aria-label={voiceEnabled ? "ভয়েস মিউট করুন" : "ভয়েস চালু করুন"}
                className="w-9 h-9 rounded-full bg-black/35 hover:bg-black/50 text-white backdrop-blur-xs flex items-center justify-center transition-colors"
                title={voiceEnabled ? "কণ্ঠস্বর চালু আছে" : "কণ্ঠস্বর বন্ধ আছে"}
              >
                {voiceEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
              </button>

              {/* Circular Orange Countdown Badge (Deskside Diaries Signature) */}
              <div
                className="relative w-10 h-10 rounded-full bg-white/90 shadow-md flex items-center justify-center"
                title="বাকি সময় (সেকেন্ড)"
              >
                <svg className="w-10 h-10 -rotate-90" viewBox="0 0 38 38">
                  <circle
                    cx="19"
                    cy="19"
                    r={ringRadius}
                    fill="none"
                    stroke="#E2E8F0"
                    strokeWidth="3.2"
                  />
                  <circle
                    cx="19"
                    cy="19"
                    r={ringRadius}
                    fill="none"
                    stroke="#E67E22"
                    strokeWidth="3.2"
                    strokeLinecap="round"
                    strokeDasharray={ringCircumference}
                    strokeDashoffset={ringDashOffset}
                    style={{ transition: "stroke-dashoffset 150ms linear" }}
                  />
                </svg>
                <span className="absolute text-[11px] font-extrabold text-[#0F172A] tabular-nums">
                  {toBengaliNumber(remainingSeconds)}
                </span>
              </div>
            </div>
          </div>

          {/* 🎭 SCENE STAGE CONTENT */}
          <div className="relative z-10 flex flex-col justify-between h-[calc(100%-58px)] px-3.5 pb-3.5 pt-2">
            {/* SCENE 1: HOOK ROOM */}
            {currentBeat.sceneKind === "hook-room" && (
              <>
                <div className="mt-2 mx-auto w-full max-w-[330px] bg-white/95 rounded-2xl border-[1.8px] border-[#13505B] px-4 py-3 shadow-lg flex items-center gap-3 animate-in fade-in zoom-in-95 duration-300">
                  <div className="w-11 h-11 rounded-xl bg-[#EEF8F3] border border-[#006A4E]/30 flex items-center justify-center text-2xl shrink-0">
                    📚
                  </div>
                  <div className="min-w-0 leading-snug">
                    <p className="text-xs font-bold text-[#334155]">
                      বোর্ড বই, ছড়া আর ক্লাসের প্রশ্ন
                    </p>
                    <p className="text-base sm:text-lg font-extrabold text-[#0F172A]">
                      <span className="text-[#0E626A]">&lsquo;দশ জায়গায়&rsquo;</span> ছড়ানো?
                    </p>
                  </div>
                </div>

                <div className="flex items-end justify-between px-1 sm:px-4 mt-auto -mb-2">
                  <CharacterIllustration
                    character="tithi"
                    isSpeaking={isTithiSpeaking}
                    mouthPhase={mouthPhase}
                  />
                  <CharacterIllustration
                    character="akash"
                    isSpeaking={isAkashSpeaking}
                    mouthPhase={mouthPhase}
                  />
                </div>
              </>
            )}

            {/* SCENE 2: CONFLICT — CRACKED CARDS */}
            {currentBeat.sceneKind === "conflict-cracks" && (
              <div className="my-auto space-y-2.5 py-1 animate-in fade-in duration-300">
                <div className="text-center space-y-0.5">
                  <p className="text-xs font-bold text-[#334155]">আলাদা সাইট আর গাইড খুঁজলে</p>
                  <h3 className="text-xl font-extrabold text-[#0E4D53]">
                    নষ্ট হয়{" "}
                    <span className="bg-[#F6D54A] px-2 py-0.5 rounded-md text-[#0F172A]">
                      মূল্যবান সময়!
                    </span>
                  </h3>
                </div>

                <div className="space-y-2 max-w-[345px] mx-auto">
                  {[
                    {
                      num: "০১",
                      title: "পিডিএফ বই ও গাইড আলাদা খোঁজা",
                      tag: "হয়রানি",
                    },
                    {
                      num: "০২",
                      title: "রাত জেগে প্রশ্ন ও লেসন প্ল্যান টাইপ",
                      tag: "সময় নষ্ট",
                    },
                    {
                      num: "০৩",
                      title: "শিশুর হাতেখড়ি ও অগোছালো ভিডিও",
                      tag: "মনোযোগ নষ্ট",
                    },
                  ].map((item, idx) => {
                    const emphasized = (currentBeat.activeCardIndex ?? 0) >= idx;
                    return (
                      <div
                        key={item.num}
                        className={`relative overflow-hidden rounded-2xl bg-white px-3.5 py-2.5 border-[1.8px] transition-all flex items-center justify-between gap-2.5 shadow-sm ${
                          emphasized
                            ? "border-[#C0392B] bg-[#FFF8F7]"
                            : "border-[#94B8B8]"
                        }`}
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          <span
                            className={`w-8 h-8 rounded-xl flex items-center justify-center text-xs font-extrabold text-white shrink-0 ${
                              emphasized ? "bg-[#D6453A]" : "bg-[#6C9A9E]"
                            }`}
                          >
                            {item.num}
                          </span>
                          <div className="min-w-0">
                            <p className="text-xs sm:text-sm font-extrabold text-[#0F172A] truncate">
                              {item.title}
                            </p>
                            <span className="inline-block mt-0.5 px-2 py-0.5 rounded-full bg-[#D6453A] text-white text-[10px] font-bold">
                              {item.tag}
                            </span>
                          </div>
                        </div>

                        {/* Jagged Red Crack Line (Deskside Diaries Broken-Card Signature) */}
                        <svg
                          viewBox="0 0 24 52"
                          className="w-5 h-11 shrink-0 text-[#C0392B]"
                          aria-hidden="true"
                        >
                          <path
                            d="M14 0 L6 14 L16 26 L5 39 L15 52"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2.4"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* SCENE 3: SOLUTION ROOM + INTERACTIVE BRANCHING FORK */}
            {currentBeat.sceneKind === "solution-room" && (
              <>
                <div className="mt-1 mx-auto w-full max-w-[345px] bg-white/96 rounded-2xl border-2 border-[#006A4E] p-3.5 shadow-xl space-y-2.5 animate-in zoom-in-95 duration-300">
                  <div className="flex items-center gap-2.5">
                    <span className="w-10 h-10 rounded-xl bg-[#006A4E] text-white flex items-center justify-center text-xl shadow-xs shrink-0">
                      🎈
                    </span>
                    <div className="min-w-0">
                      <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#006A4E] block">
                        এক ছাদের নিচে পূর্ণাঙ্গ সমাধান
                      </span>
                      <h3 className="text-base font-extrabold text-[#0F172A] leading-tight">
                        প্রাথমিক পাঠশালা
                      </h3>
                    </div>
                  </div>

                  {/* Interactive Branching Fork Inside Video */}
                  <div className="bg-[#EEF8F3] border border-[#CBEADB] rounded-xl p-2 space-y-1.5">
                    <p className="text-[11px] font-bold text-[#00563F] text-center">
                      👆 কোন অংশটি আগে ঘুরে দেখতে চান? ট্যাপ করুন:
                    </p>
                    <div className="grid grid-cols-2 gap-1.5">
                      <button
                        type="button"
                        onClick={() => handleSelectTrack("student", true)}
                        className="px-2.5 py-1.5 rounded-lg bg-white hover:bg-[#006A4E] text-[#0F172A] hover:text-white border border-[#CBEADB] text-xs font-extrabold transition-colors shadow-2xs"
                      >
                        🎈 শিক্ষার্থী ল্যাব
                      </button>
                      <button
                        type="button"
                        onClick={() => handleSelectTrack("teacher", true)}
                        className="px-2.5 py-1.5 rounded-lg bg-white hover:bg-[#0F172A] text-[#0F172A] hover:text-white border border-[#CBEADB] text-xs font-extrabold transition-colors shadow-2xs"
                      >
                        👩‍🏫 শিক্ষক স্টুডিও
                      </button>
                    </div>
                  </div>
                </div>

                <div className="flex items-end justify-between px-1 sm:px-4 mt-auto -mb-2">
                  <CharacterIllustration
                    character="tithi"
                    isSpeaking={isTithiSpeaking}
                    mouthPhase={mouthPhase}
                  />
                  <CharacterIllustration
                    character="akash"
                    isSpeaking={isAkashSpeaking}
                    mouthPhase={mouthPhase}
                  />
                </div>
              </>
            )}

            {/* SCENE 4 & 5: FROSTED GRID INTERACTIVE MODULE LADDERS */}
            {(currentBeat.sceneKind === "student-ladder" ||
              currentBeat.sceneKind === "teacher-ladder") && (
              <div className="my-auto space-y-2.5 py-1 animate-in fade-in duration-300">
                <div className="text-center space-y-0.5">
                  <p className="text-xs font-bold text-[#334155]">
                    {currentBeat.sceneKind === "student-ladder"
                      ? "প্রাক-প্রাথমিক থেকে ৫ম শ্রেণি"
                      : "এনসিটিবি ২০২৬ শিক্ষক স্টুডিও"}
                  </p>
                  <h3 className="text-lg sm:text-xl font-extrabold text-[#0E4D53]">
                    {currentBeat.sceneKind === "student-ladder" ? (
                      <>
                        শিশুর শেখা{" "}
                        <span className="bg-[#F6D54A] px-2 py-0.5 rounded-md text-[#0F172A]">
                          খেলার ছলে
                        </span>
                      </>
                    ) : (
                      <>
                        ক্লাসের প্রস্তুতি{" "}
                        <span className="bg-[#F6D54A] px-2 py-0.5 rounded-md text-[#0F172A]">
                          কয়েক সেকেন্ডে
                        </span>
                      </>
                    )}
                  </h3>
                  <p className="text-[11px] font-semibold text-[#0E626A]">
                    ✨ যেকোনো কার্ডে ট্যাপ করে লাইভ ডেমো দেখুন
                  </p>
                </div>

                <div className="space-y-2 max-w-[350px] mx-auto">
                  {(currentBeat.sceneKind === "student-ladder"
                    ? STUDENT_CARDS
                    : TEACHER_CARDS
                  ).map((card, idx) => {
                    const isHighlighted = (currentBeat.activeCardIndex ?? 0) === idx;
                    return (
                      <button
                        key={card.num}
                        type="button"
                        onClick={() => handleInspectCard(card)}
                        className={`w-full text-left rounded-2xl bg-white px-3 py-2.5 border-2 transition-all flex items-center justify-between gap-2.5 shadow-sm hover:border-[#006A4E] active:scale-[0.99] ${
                          isHighlighted
                            ? "border-[#0B6B74] ring-2 ring-[#0B6B74]/15"
                            : "border-[#9BBABA]"
                        }`}
                      >
                        <div className="flex items-center gap-2.5 min-w-0 flex-1">
                          <span
                            className={`w-8 h-8 rounded-xl flex items-center justify-center text-xs font-extrabold text-white shrink-0 ${
                              isHighlighted ? "bg-[#0B6B74]" : "bg-[#659B9E]"
                            }`}
                          >
                            {card.num}
                          </span>
                          <div className="min-w-0 flex-1 space-y-1">
                            <p className="text-xs sm:text-sm font-extrabold text-[#0F172A] truncate">
                              {card.title}
                            </p>
                            <div className="flex items-center gap-1.5">
                              <span
                                className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                                  isHighlighted
                                    ? "bg-[#0B6B74] text-white"
                                    : "bg-[#EEF6F6] text-[#0E4D53]"
                                }`}
                              >
                                {card.pill}
                              </span>
                              <span className="text-[10px] font-bold text-[#006A4E] underline">
                                ট্রাই করুন
                              </span>
                            </div>
                            {/* Animated Progress Bar (Screenshot 2 style) */}
                            <div className="h-1.5 w-full rounded-full bg-[#E2ECEC] overflow-hidden">
                              <div
                                className="h-full rounded-full bg-[#0B6B74] transition-all duration-500"
                                style={{
                                  width: isHighlighted ? "92%" : idx === 1 ? "68%" : "80%",
                                }}
                              />
                            </div>
                          </div>
                        </div>

                        {/* Right Metric Box */}
                        <div
                          className={`w-13 py-1.5 px-1.5 rounded-xl border text-center shrink-0 ${
                            isHighlighted
                              ? "bg-[#0B6B74] text-white border-[#0B6B74]"
                              : "bg-[#F4F9F9] text-[#0E4D53] border-[#9BBABA]"
                          }`}
                        >
                          <span className="block text-xs font-extrabold leading-tight">
                            {card.metricTop}
                          </span>
                          <span className="block text-[9px] font-semibold opacity-90 leading-tight">
                            {card.metricBottom}
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* SCENE 6: DARK-TEAL SPIRAL NOTEPAD TAKEAWAY (Screenshot 4 Signature) */}
            {currentBeat.sceneKind === "notepad-takeaway" && (
              <div className="my-auto space-y-3 py-1 animate-in zoom-in-95 duration-300">
                <div className="relative mx-auto w-full max-w-[325px] bg-[#F9FBFA] rounded-2xl shadow-2xl border border-white/60 pl-8 pr-4 pt-4 pb-5 text-[#0F172A]">
                  {/* Top-Right Orange Bookmark Ribbon */}
                  <div
                    className="absolute -top-1.5 right-5 w-4 h-11 bg-[#E67E22] shadow-sm"
                    style={{
                      clipPath: "polygon(0 0, 100% 0, 100% 100%, 50% 82%, 0 100%)",
                    }}
                  />

                  {/* Left Metallic Spiral Rings */}
                  <div className="absolute left-1.5 inset-y-3 flex flex-col justify-between pointer-events-none">
                    {Array.from({ length: 10 }).map((_, idx) => (
                      <div key={idx} className="flex items-center">
                        <span className="w-3.5 h-1.5 rounded-full bg-gradient-to-r from-[#64748B] to-[#CBD5E1] shadow-2xs" />
                        <span className="w-2 h-2 rounded-full bg-[#1E293B] -ml-0.5" />
                      </div>
                    ))}
                  </div>

                  {/* Notepad Heading */}
                  <div className="mb-3">
                    <h3 className="text-sm font-extrabold text-[#13505B]">মনে রাখা ভালো</h3>
                    <div className="w-8 h-0.5 bg-[#E67E22] mt-0.5 rounded-full" />
                  </div>

                  {/* Ruled Takeaway Points */}
                  <div className="space-y-3 text-xs sm:text-[13px] font-bold leading-relaxed">
                    <div className="flex items-start gap-2 border-b border-slate-200/80 pb-2">
                      <span className="w-6 h-6 rounded-lg bg-[#E6F4F1] text-[#006A4E] flex items-center justify-center text-xs shrink-0 mt-0.5">
                        📚
                      </span>
                      <p>
                        বোর্ড বই, বর্ণমালা, ছড়া ও কুইজ—শিশুর আনন্দময় শেখা এখন{" "}
                        <span className="bg-[#F6D54A] px-1.5 py-0.5 rounded text-[#0F172A]">
                          একই ঠিকানায় উন্মুক্ত
                        </span>
                      </p>
                    </div>

                    <div className="flex items-start gap-2 border-b border-slate-200/80 pb-2 relative">
                      <span className="w-6 h-6 rounded-lg bg-[#FEF3C7] text-[#B45309] flex items-center justify-center text-xs shrink-0 mt-0.5">
                        📝
                      </span>
                      <p>
                        ৪১১টি স্লাইড, প্রশ্নপত্র ও লেসন প্ল্যান তৈরি করুন{" "}
                        <span className="bg-[#F6D54A] px-1.5 py-0.5 rounded text-[#0F172A]">
                          বিনা মূল্যে এক ক্লিকে!
                        </span>
                      </p>

                      {/* Animated Orange Writing Pencil */}
                      <svg
                        viewBox="0 0 90 24"
                        className="w-16 h-5 absolute -bottom-3 right-1 drop-shadow-sm rotate-[16deg]"
                        style={{
                          transform: `translateX(${isPlaying ? (mouthPhase % 4) * 3 - 6 : 0}px) rotate(16deg)`,
                          transition: "transform 160ms ease-out",
                        }}
                        aria-hidden="true"
                      >
                        <polygon points="0,12 14,6 14,18" fill="#F3D2B3" />
                        <polygon points="0,12 5,10 5,14" fill="#1E293B" />
                        <rect x="14" y="6" width="64" height="12" rx="2" fill="#E67E22" />
                        <rect x="76" y="6" width="10" height="12" rx="3" fill="#F1948A" />
                      </svg>
                    </div>
                  </div>
                </div>

                {/* Direct Interactive CTA Links Inside Final Frame */}
                <div className="grid grid-cols-2 gap-2 max-w-[325px] mx-auto pt-1">
                  <Link
                    href="/books?mode=student"
                    className="px-3 py-2 rounded-xl bg-[#F6D54A] hover:bg-[#FDE047] text-[#0F172A] text-xs font-extrabold text-center shadow-md transition-colors"
                  >
                    🎈 শিক্ষার্থী মোড
                  </Link>
                  <Link
                    href="/exams"
                    className="px-3 py-2 rounded-xl bg-white hover:bg-[#EEF8F3] text-[#0F172A] text-xs font-extrabold text-center shadow-md transition-colors"
                  >
                    👩‍🏫 শিক্ষক স্টুডিও
                  </Link>
                </div>
              </div>
            )}

            {/* 💬 LOWER-MIDDLE SUBTITLE DIALOGUE CARD WITH YELLOW KARAOKE MARKER */}
            <div className="relative z-20 mt-auto pt-2">
              <div
                className={`relative mx-auto max-w-[350px] bg-white/97 rounded-2xl px-4 pt-3.5 pb-3 shadow-xl border-2 transition-colors ${
                  currentBeat.speaker === "tithi"
                    ? "border-[#8B2639]"
                    : "border-[#657C49]"
                }`}
              >
                {/* Speaker Pill Attached to Card Top Corner */}
                <span
                  className={`absolute -top-3 px-3 py-0.5 rounded-full text-[11px] font-extrabold text-white shadow-xs ${
                    currentBeat.speaker === "tithi"
                      ? "left-3.5 bg-[#8B2639]"
                      : "right-3.5 bg-[#6E8450]"
                  }`}
                >
                  {currentBeat.speaker === "tithi" ? "তিথি" : "আকাশ"}
                </span>

                <p className="text-center text-[13.5px] sm:text-[15px] font-bold text-[#0F172A] leading-[1.65]">
                  {beatWords.map((word, idx) => {
                    const isCurrentWord = hasStarted && idx === activeWordIndex;
                    const isPastWord = hasStarted && idx < activeWordIndex;
                    return (
                      <React.Fragment key={`${currentBeat.id}-w-${idx}`}>
                        <span
                          className={`inline-block px-1 rounded-md transition-all duration-100 ${
                            isCurrentWord
                              ? "bg-[#F6D54A] text-[#0F172A] scale-[1.04] shadow-2xs"
                              : isPastWord
                              ? "bg-[#F6D54A]/35 text-[#0F172A]"
                              : "text-[#1E293B]"
                          }`}
                        >
                          {word}
                        </span>{" "}
                      </React.Fragment>
                    );
                  })}
                </p>
              </div>
            </div>
          </div>

          {/* 🧪 INTERACTIVE LIVE TRY-IT OVERLAY DRAWER (Opens when user clicks 01/02/03 cards) */}
          {inspectedCard && (
            <div className="absolute inset-x-2.5 bottom-2.5 z-30 bg-white rounded-2xl border-2 border-[#006A4E] p-3.5 shadow-2xl space-y-2.5 animate-in slide-in-from-bottom-4 duration-200">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <span className="inline-block px-2 py-0.5 rounded-md bg-[#EEF8F3] text-[#006A4E] text-[10px] font-extrabold">
                    ইন্টারেক্টিভ প্রিভিউ • কার্ড {inspectedCard.num}
                  </span>
                  <h4 className="text-sm font-extrabold text-[#0F172A] mt-0.5">
                    {inspectedCard.title}
                  </h4>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setInspectedCard(null);
                    setIsPlaying(true);
                  }}
                  aria-label="প্রিভিউ বন্ধ করুন"
                  className="p-1 rounded-lg text-slate-500 hover:bg-slate-100"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <p className="text-xs text-[#475569] leading-relaxed">
                {inspectedCard.demoSummary}
              </p>

              {/* Mini Interactive Micro-Widget per Module */}
              {inspectedCard.demoType === "quiz" && (
                <div className="p-2.5 rounded-xl bg-[#F5F9F7] border border-[#DCE6E0] space-y-1.5">
                  <p className="text-xs font-bold text-[#0F172A]">
                    🎯 ঝটপট কুইজ: বাংলাদেশের জাতীয় ফুল কোনটি?
                  </p>
                  <div className="grid grid-cols-3 gap-1.5">
                    {["গোলাপ", "শাপলা", "কদম"].map((opt, idx) => {
                      const picked = quizChoice === idx;
                      const correct = idx === 1;
                      return (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => {
                            setQuizChoice(idx);
                            playSoftUiTone(correct ? 780 : 320, 0.1);
                          }}
                          className={`py-1.5 px-2 rounded-lg text-xs font-bold border transition-colors ${
                            picked
                              ? correct
                                ? "bg-[#006A4E] text-white border-[#006A4E]"
                                : "bg-[#FEE2E2] text-[#991B1B] border-[#FCA5A5]"
                              : "bg-white text-[#0F172A] border-[#DCE6E0] hover:border-[#006A4E]"
                          }`}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>
                  {quizChoice !== null && (
                    <p className="text-[11px] font-bold text-[#006A4E]">
                      {quizChoice === 1
                        ? "✅ সঠিক উত্তর! শাপলা আমাদের জাতীয় ফুল।"
                        : "আবার চেষ্টা করো! ইঙ্গিত: জলে ফোটে।"}
                    </p>
                  )}
                </div>
              )}

              {inspectedCard.demoType === "bornomala" && (
                <div className="p-2.5 rounded-xl bg-[#FFFBEB] border border-[#FDE68A] flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    {(["অ", "ক"] as const).map((ch) => (
                      <button
                        key={ch}
                        type="button"
                        onClick={() => {
                          setTracedLetter(ch);
                          playSoftUiTone(680, 0.09);
                        }}
                        className={`w-10 h-10 rounded-xl text-lg font-extrabold border-2 transition-all ${
                          tracedLetter === ch
                            ? "bg-[#006A4E] text-white border-[#006A4E]"
                            : "bg-white text-[#0F172A] border-[#FDE68A]"
                        }`}
                      >
                        {ch}
                      </button>
                    ))}
                    <div className="text-xs">
                      <p className="font-extrabold text-[#0F172A]">
                        {tracedLetter === "অ" ? "অ-তে অজগর / আমলকী" : "ক-তে কলা / কলম"}
                      </p>
                      <p className="text-[11px] text-[#475569]">ট্রেসিং এক্যুরেসি ও উচ্চারণ ল্যাব</p>
                    </div>
                  </div>
                </div>
              )}

              <div className="flex items-center justify-between gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => {
                    setInspectedCard(null);
                    setIsPlaying(true);
                  }}
                  className="px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-[#0F172A] text-xs font-bold"
                >
                  ▶ ভিডিও চালিয়ে যান
                </button>
                <Link
                  href={inspectedCard.href}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-[#006A4E] hover:bg-[#00563F] text-white text-xs font-bold shadow-xs"
                >
                  <span>{inspectedCard.ctaLabel}</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          )}

          {/* ▶️ INITIAL START / REPLAY OVERLAY */}
          {(!hasStarted || isFinished) && !inspectedCard && (
            <div className="absolute inset-0 z-25 bg-[#0F172A]/45 backdrop-blur-[2px] flex flex-col items-center justify-center p-5 text-center">
              <button
                type="button"
                onClick={handleTogglePlay}
                className="group flex flex-col items-center gap-3 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
              >
                <span className="w-18 h-18 rounded-full bg-[#F6D54A] group-hover:bg-[#FDE047] text-[#0F172A] flex items-center justify-center shadow-2xl ring-4 ring-white/80 transition-transform group-hover:scale-105 active:scale-95">
                  {isFinished ? (
                    <RotateCcw className="w-8 h-8 stroke-[2.5]" />
                  ) : (
                    <Play className="w-8 h-8 fill-current ml-1" />
                  )}
                </span>
                <span className="px-4 py-2 rounded-2xl bg-white text-[#0F172A] text-sm font-extrabold shadow-xl border border-[#DCE6E0]">
                  {isFinished
                    ? "↻ প্রমো রিলটি আবার দেখুন"
                    : "▶ শব্দসহ ইন্টারেক্টিভ প্রমো ভিডিও চালান"}
                </span>
              </button>
              <p className="mt-2.5 text-xs font-semibold text-white drop-shadow">
                তিথি ও আকাশের দ্বৈত বাংলা কণ্ঠে • কার্ডে ট্যাপ করে লাইভ ট্রাই করা যাবে
              </p>
            </div>
          )}
        </div>

        {/* 🎛️ PLAYER TRANSPORT & CHAPTER SCRUBBER BAR */}
        <div className="w-full bg-white border border-[#DCE6E0] rounded-2xl p-3.5 shadow-xs space-y-3">
          {/* Progress Bar */}
          <div className="space-y-1.5">
            <div className="h-2 w-full rounded-full bg-[#E2ECE8] overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-[#006A4E] to-[#E67E22] transition-all duration-150"
                style={{ width: `${Math.round(overallProgress * 100)}%` }}
              />
            </div>
            <div className="flex items-center justify-between text-[11px] font-semibold text-[#475569]">
              <span>
                দৃশ্য {toBengaliNumber(safeBeatIndex + 1)} / {toBengaliNumber(activeBeats.length)} •{" "}
                <strong className="text-[#006A4E]">{currentBeat.chapterLabel}</strong>
              </span>
              <span className="tabular-nums">বাকি {toBengaliNumber(remainingSeconds)} সেকেন্ড</span>
            </div>
          </div>

          {/* Primary Transport Buttons */}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Button
                variant="primary"
                size="sm"
                onClick={handleTogglePlay}
                leftIcon={
                  isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />
                }
              >
                <span>{isPlaying ? "বিরতি" : isFinished ? "আবার চালান" : "চালান"}</span>
              </Button>

              <Button
                variant="secondary"
                size="sm"
                onClick={handleRestart}
                leftIcon={<RotateCcw className="w-3.5 h-3.5" />}
              >
                <span>শুরু থেকে</span>
              </Button>
            </div>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => setVoiceEnabled((v) => !v)}
                className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-xs font-bold border transition-colors ${
                  voiceEnabled
                    ? "bg-[#EEF8F3] text-[#00563F] border-[#CBEADB]"
                    : "bg-slate-100 text-slate-500 border-slate-200"
                }`}
              >
                {voiceEnabled ? <Volume2 className="w-3.5 h-3.5" /> : <VolumeX className="w-3.5 h-3.5" />}
                <span>কণ্ঠ</span>
              </button>

              <button
                type="button"
                onClick={() => setMusicEnabled((m) => !m)}
                className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-xs font-bold border transition-colors ${
                  musicEnabled
                    ? "bg-[#FFFBEB] text-[#92400E] border-[#FDE68A]"
                    : "bg-slate-100 text-slate-500 border-slate-200"
                }`}
              >
                <Music className="w-3.5 h-3.5" />
                <span>সুর</span>
              </button>

              <button
                type="button"
                onClick={() => setPlaybackSpeed((s) => (s === 1 ? 1.15 : 1))}
                className="px-2.5 py-1.5 rounded-xl text-xs font-bold border border-[#DCE6E0] bg-white hover:bg-[#F5F9F7] text-[#0F172A] tabular-nums"
                title="প্লেব্যাক গতি"
              >
                {playbackSpeed === 1 ? "১x" : "১.১৫x"}
              </button>
            </div>
          </div>

          {/* Interactive Chapter Jump Pills */}
          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pt-1">
            {chapterButtons.map((ch, idx) => {
              const isActiveChapter = currentBeat.sceneKind === ch.sceneKind;
              return (
                <button
                  key={ch.sceneKind}
                  type="button"
                  onClick={() => handleJumpToBeat(ch.firstBeatIdx)}
                  className={`shrink-0 px-2.5 py-1 rounded-lg text-[11px] font-bold border transition-all ${
                    isActiveChapter
                      ? "bg-[#0F172A] text-white border-[#0F172A]"
                      : "bg-[#F5F9F7] text-[#334155] border-[#DCE6E0] hover:border-[#006A4E]"
                  }`}
                >
                  {toBengaliNumber(idx + 1)}. {ch.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* 📋 RIGHT COLUMN: Reel Analysis Breakdown, Interactive Script & Ready Social Caption */}
      <div
        className={`w-full space-y-4 ${
          aspectMode === "16:9" ? "lg:col-span-4" : "lg:col-span-6"
        }`}
      >
        {/* Card 1: Storytelling & Visual Style Adaptation */}
        <div className="bg-white border border-[#DCE6E0] rounded-2xl p-5 shadow-xs space-y-3">
          <div className="flex items-center gap-2">
            <span className="w-8 h-8 rounded-xl bg-[#EEF8F3] text-[#006A4E] flex items-center justify-center">
              <Sparkles className="w-4 h-4" />
            </span>
            <div>
              <p className="text-[11px] font-bold text-[#006A4E]">রেফারেন্স রিল বিশ্লেষণ ও রূপান্তর</p>
              <h2 className="text-base font-extrabold text-[#0F172A]">
                কথোপকথন ও মোশন-ইনফোগ্রাফিক স্টোরিটেলিং
              </h2>
            </div>
          </div>

          <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">
            শেয়ার করা রিলটির <strong>হুক → সমস্যা → সমাধান → ধাপভিত্তিক কার্ড → নোটপ্যাড টেকঅ্যাওয়ে</strong> কাঠামো অনুসরণ করে প্রাথমিক পাঠশালার বাস্তব ফিচারগুলো দুই চরিত্রের (<strong>তিথি</strong> ও <strong>আকাশ</strong>) প্রাণবন্ত সংলাপে তুলে ধরা হয়েছে:
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
            <div className="p-3 rounded-xl bg-[#F5F9F7] border border-[#DCE6E0] space-y-1">
              <p className="font-extrabold text-[#0F172A]">🎙️ দ্বৈত নিউরাল বাংলা কণ্ঠ</p>
              <p className="text-[#475569] leading-snug">
                তিথি ও আকাশের সংলাপের সাথে শব্দে-শব্দে হলুদ মার্কার হাইলাইট ও কাউন্টডাউন রিং।
              </p>
            </div>
            <div className="p-3 rounded-xl bg-[#F5F9F7] border border-[#DCE6E0] space-y-1">
              <p className="font-extrabold text-[#0F172A]">👆 ভিডিওর ভেতর ইন্টারঅ্যাকশন</p>
              <p className="text-[#475569] leading-snug">
                শিক্ষার্থী/শিক্ষক ট্র্যাক বেছে নেওয়া এবং ০১–০৩ কার্ডে ট্যাপ করে লাইভ কুইজ ও বর্ণমালা ডেমো।
              </p>
            </div>
          </div>
        </div>

        {/* Card 2: Interactive Click-to-Speak Dialogue Transcript */}
        <div className="bg-white border border-[#DCE6E0] rounded-2xl p-5 shadow-xs space-y-3">
          <div className="flex items-center justify-between gap-2">
            <h3 className="text-sm sm:text-base font-extrabold text-[#0F172A]">
              🎬 দৃশ্যভিত্তিক সংলাপ (যেকোনো সংলাপে ক্লিক করে শুনুন)
            </h3>
            <span className="text-[11px] font-bold text-[#006A4E]">
              {toBengaliNumber(activeBeats.length)}টি সংলাপ
            </span>
          </div>

          <div className="max-h-[270px] overflow-y-auto space-y-2 pr-1">
            {activeBeats.map((beat, idx) => {
              const active = idx === safeBeatIndex;
              return (
                <button
                  key={beat.id}
                  type="button"
                  onClick={() => handleJumpToBeat(idx)}
                  className={`w-full text-left p-2.5 rounded-xl border transition-all flex items-start gap-2.5 ${
                    active
                      ? "bg-[#EEF8F3] border-[#006A4E] shadow-2xs"
                      : "bg-white border-[#DCE6E0] hover:bg-[#F5F9F7]"
                  }`}
                >
                  <span
                    className={`px-2 py-0.5 rounded-full text-[10px] font-extrabold text-white shrink-0 mt-0.5 ${
                      beat.speaker === "tithi" ? "bg-[#8B2639]" : "bg-[#6E8450]"
                    }`}
                  >
                    {beat.speaker === "tithi" ? "তিথি" : "আকাশ"}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-bold text-[#0F172A] leading-relaxed">
                      {beat.text}
                    </p>
                    <span className="text-[10px] font-semibold text-[#64748B]">
                      দৃশ্য {toBengaliNumber(idx + 1)} • {beat.chapterLabel}
                    </span>
                  </div>
                  <ChevronRight className="w-4 h-4 text-[#64748B] shrink-0 mt-1" />
                </button>
              );
            })}
          </div>
        </div>

        {/* Card 3: Ready-to-Post Social Reel Caption & Hashtags */}
        <div className="bg-white border border-[#DCE6E0] rounded-2xl p-5 shadow-xs space-y-3">
          <div className="flex items-center justify-between gap-2">
            <div>
              <p className="text-[11px] font-bold text-[#006A4E]">সোশ্যাল মিডিয়া পোস্ট কিট</p>
              <h3 className="text-sm sm:text-base font-extrabold text-[#0F172A]">
                ফেসবুক রিল / ইউটিউব শর্টস ক্যাপশন
              </h3>
            </div>
            <Button
              variant="secondary"
              size="sm"
              onClick={handleCopyCaption}
              leftIcon={
                copiedCaption ? (
                  <Check className="w-3.5 h-3.5 text-[#006A4E]" />
                ) : (
                  <Copy className="w-3.5 h-3.5" />
                )
              }
            >
              <span>{copiedCaption ? "কপি হয়েছে!" : "ক্যাপশন কপি"}</span>
            </Button>
          </div>

          <pre className="whitespace-pre-wrap font-sans text-xs text-[#334155] bg-[#F5F9F7] border border-[#DCE6E0] rounded-xl p-3 leading-relaxed">
            {SOCIAL_CAPTION_TEXT}
          </pre>
        </div>
      </div>
    </div>
  );
}
