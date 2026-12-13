"use client";

import { useState } from "react";
import {
  Activity,
  BookOpen,
  Briefcase,
  Building2,
  Calendar,
  Coins,
  Compass,
  Droplets,
  Factory,
  Flame,
  Globe,
  HeartHandshake,
  Home,
  MapPin,
  Music,
  Phone,
  RotateCcw,
  Scale,
  Shield,
  Trees,
  Wallet,
} from "lucide-react";
import type { DomainVisualStageProps } from "./BanglaSahityaVisualStage";
import { toBnDigits } from "@/utils/bnDigits";

function BgsTabStrip<T extends string>({
  tabs,
  active,
  onSelect,
}: {
  tabs: readonly { id: T; label: string }[];
  active: T;
  onSelect: (id: T) => void;
}) {
  return (
    <div className="flex flex-wrap gap-2">
      {tabs.map((t) => {
        const isActive = active === t.id;
        return (
          <button
            key={t.id}
            type="button"
            onClick={() => onSelect(t.id)}
            className={`h-8 px-3 rounded-lg text-xs font-medium border transition-colors cursor-pointer ${
              isActive
                ? "bg-[var(--vs-tint)] border-[#14b8a6]/70 text-[#5eead4]"
                : "bg-white/95 shadow-2xs border-[var(--vs-border)] text-slate-600 hover:bg-slate-100 hover:text-slate-900"
            }`}
          >
            {t.label}
          </button>
        );
      })}
    </div>
  );
}

// =========================================================================
// CHAPTER 1: আমাদের পরিবেশ
// =========================================================================
function Ch1EnvLab({
  playChime,
}: Pick<DomainVisualStageProps, "playChime">) {
  const [envTab, setEnvTab] = useState<"natural" | "social" | "seasons">(
    "natural"
  );

  return (
    <div className="flex-1 flex flex-col justify-between gap-3 text-xs">
      <BgsTabStrip
        tabs={[
          { id: "natural", label: "প্রাকৃতিক পরিবেশ" },
          { id: "social", label: "সামাজিক পরিবেশ" },
          { id: "seasons", label: "৬ ঋতু ও সংরক্ষণ" },
        ]}
        active={envTab}
        onSelect={(id) => {
          setEnvTab(id);
          playChime("click");
        }}
      />

      {envTab === "natural" && (
        <div className="bg-white/95 shadow-2xs border border-[var(--vs-border)] rounded-xl p-3 space-y-2">
          <div className="flex items-center gap-2 text-[#5eead4] font-medium">
            <Trees className="w-4 h-4" strokeWidth={1.5} />
            <span>প্রকৃতির নিজের তৈরি উপাদানসমূহ</span>
          </div>
          <div className="grid grid-cols-2 gap-2">
            {[
              "নদ-নদী ও খাল-বিল",
              "হাওড়-বাঁওড় ও পাহাড়-পর্বত",
              "সূর্য, মাটি, পানি ও বায়ু",
              "বিভিন্ন উদ্ভিদ ও প্রাণী",
            ].map((item) => (
              <div
                key={item}
                className="bg-[#F8FAFC] border border-[var(--vs-border)] rounded-lg p-2 text-slate-900"
              >
                {item}
              </div>
            ))}
          </div>
        </div>
      )}

      {envTab === "social" && (
        <div className="bg-white/95 shadow-2xs border border-[var(--vs-border)] rounded-xl p-3 space-y-2">
          <div className="flex items-center gap-2 text-[#5eead4] font-medium">
            <Building2 className="w-4 h-4" strokeWidth={1.5} />
            <span>মানুষের তৈরি সামাজিক উপাদান</span>
          </div>
          <div className="grid grid-cols-2 gap-2">
            {[
              "স্কুল, মাদ্রাসা ও কলেজ",
              "ঘরবাড়ি ও রাস্তাঘাট",
              "যানবাহন ও বিভিন্ন পেশা",
              "সামাজিক ও ধর্মীয় উৎসব",
            ].map((item) => (
              <div
                key={item}
                className="bg-[#F8FAFC] border border-[var(--vs-border)] rounded-lg p-2 text-slate-900"
              >
                {item}
              </div>
            ))}
          </div>
        </div>
      )}

      {envTab === "seasons" && (
        <div className="bg-white/95 shadow-2xs border border-[var(--vs-border)] rounded-xl p-3 space-y-2">
          <div className="grid grid-cols-2 gap-2">
            <div className="bg-[#F8FAFC] border border-[var(--vs-border)] rounded-lg p-2.5">
              <div className="text-[#5eead4] font-medium">অতিবৃষ্টি বনাম অনাবৃষ্টি</div>
              <p className="text-slate-600 mt-1">
                অতিবৃষ্টি → বন্যা ডেকে আনে; অনাবৃষ্টি → খরা সৃষ্টি করে।
              </p>
            </div>
            <div className="bg-[#F8FAFC] border border-[var(--vs-border)] rounded-lg p-2.5">
              <div className="text-[#5eead4] font-medium">ডাস্টবিন ও পাটের ব্যাগ</div>
              <p className="text-slate-600 mt-1">
                গাছ লাগানো, পলিথিন বর্জন এবং ময়লা নির্দিষ্ট ডাস্টবিনে ফেলা জরুরি।
              </p>
            </div>
          </div>
          <div className="text-slate-600">
            ঋতুর ফল: গ্রীষ্ম (আম-কাঁঠাল), বর্ষা (জামরুল-আমড়া), শীত (কমলা-বরই), বারোমাসি (কলা-পেঁপে)।
          </div>
        </div>
      )}
    </div>
  );
}

// =========================================================================
// CHAPTER 2: আমরা সবাই মানুষ
// =========================================================================
function Ch2UnityLab({
  playChime,
}: Pick<DomainVisualStageProps, "playChime">) {
  const [familyView, setFamilyView] = useState<1 | 2>(1);

  return (
    <div className="flex-1 flex flex-col justify-between gap-3 text-xs">
      <div className="bg-white/95 shadow-2xs border border-[var(--vs-border)] rounded-xl p-3 space-y-2.5">
        <div className="flex items-center justify-between">
          <span className="font-medium text-slate-900">
            ছেলে-মেয়ে সমতা যাচাই (পাঠ্যবই তুলনা)
          </span>
          <Scale className="w-4 h-4 text-[#14b8a6]" strokeWidth={1.5} />
        </div>
        <div className="grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={() => {
              setFamilyView(1);
              playChime("correct");
            }}
            className={`h-8 rounded-lg border cursor-pointer transition-colors ${
              familyView === 1
                ? "bg-[var(--vs-tint)] border-[#14b8a6] text-[#5eead4]"
                : "bg-[#F8FAFC] border-[var(--vs-border)] text-slate-600"
            }`}
          >
            পরিবার-১ (সালাম মিয়া)
          </button>
          <button
            type="button"
            onClick={() => {
              setFamilyView(2);
              playChime("click");
            }}
            className={`h-8 rounded-lg border cursor-pointer transition-colors ${
              familyView === 2
                ? "bg-[var(--vs-tint)] border-[#f59e0b] text-amber-800"
                : "bg-[#F8FAFC] border-[var(--vs-border)] text-slate-600"
            }`}
          >
            পরিবার-২ (হাসান আলী)
          </button>
        </div>
        <div className="bg-[#F8FAFC] border border-[var(--vs-border)] rounded-lg p-3 space-y-1">
          <div className="text-slate-900 font-medium">
            {familyView === 1
              ? "মেহেদী ও তিশা মিলেমিশে ঘরের কাজ ও পড়াশোনা করে"
              : "রনি বাইরে খেলা করে আর সানজারা একা ঘরের সব কাজ করে"}
          </div>
          <p className="text-slate-600">
            {familyView === 1
              ? "এখানে ছেলে ও মেয়ের সমান সুযোগ ও সহযোগিতা রয়েছে — এটিই আদর্শ পরিবার।"
              : "ছেলেকে খেলতে দিয়ে মেয়েকে একা কাজে রাখা বৈষম্য — সবার সমান সুযোগ থাকা উচিত।"}
          </p>
        </div>
      </div>

      <div className="bg-white/95 shadow-2xs border border-[var(--vs-border)] rounded-xl p-2.5 space-y-1 text-slate-600">
        <div className="text-[#5eead4] font-medium">
          বৈচিত্র্যে ঐক্য ও বিশেষ চাহিদাসম্পন্ন বন্ধু
        </div>
        <div>
          চাকমা, মারমা, ত্রিপুরা, গারো, সাঁওতাল ও ৪ ধর্মের সব মানুষ সমান। দৃষ্টি, শ্রবণ, বাক বা চলন-চাহিদাসম্পন্ন বন্ধুকে পরেশ, রিদিষা, ইশান ও পুলক চাকমার মতো সাহায্য করতে হয়।
        </div>
      </div>
    </div>
  );
}

// =========================================================================
// CHAPTER 3: আমাদের ইতিহাস
// =========================================================================
function Ch3HistoryLab({
  playChime,
}: Pick<DomainVisualStageProps, "playChime">) {
  const [tab, setTab] = useState<"timeline" | "martyrs">("timeline");
  const [eventIdx, setEventIdx] = useState(0);

  const events = [
    { year: "১৯৪৭–১৯৪৮", detail: "১৯৪৭ সালে দেশভাগ; ১৯৪৮-এ জিন্নাহর উর্দু ঘোষণা ও বাংলার দাবিতে প্রতিবাদ।" },
    { year: "২১ ফেব্রুয়ারি ১৯৫২", detail: "রাষ্ট্রভাষা বাংলার দাবিতে মিছিলে গুলিতে সালাম, বরকত, রফিক ও জব্বার শহিদ; প্রথম শহিদ মিনার।" },
    { year: "১৯৫৬–১৯৬৩", detail: "১৯৫৬ সালে বাংলা রাষ্ট্রভাষা স্বীকৃতি; ১৯৬৩ সালে বর্তমান কেন্দ্রীয় শহিদ মিনার নির্মিত হয়।" },
    { year: "১৯৯৯ ইউনেস্কো", detail: "২১শে ফেব্রুয়ারিকে আন্তর্জাতিক মাতৃভাষা দিবস ঘোষণা। আবদুল গাফ্ফার চৌধুরীর একুশের গান।" },
    { year: "৭–২৬ মার্চ ১৯৭১", detail: "৭ই মার্চ রেসকোর্স ময়দানে ভাষণ; ২৫শে মার্চ কালরাত; ২৬শে মার্চ কালুরঘাট বেতার কেন্দ্র থেকে মেজর জিয়াউর রহমানের ঘোষণা।" },
    { year: "১০ এপ্রিল–১৬ ডিসেম্বর", detail: "১০ই এপ্রিল মুজিবনগর সরকার, মুক্তিবাহিনী গঠন ও ৩০ লক্ষ শহিদের বিনিময়ে ১৬ই ডিসেম্বর বিজয়।" },
  ];

  const martyrs = [
    { name: "আবদুস সালাম", birth: "১৯২৫, লক্ষ্মণপুর (সালাম নগর), ফেনী", parents: "বাবা: মুনশি আবদুল ফাজেল, মা: দৌলতের নেছা" },
    { name: "আবুল বরকত", birth: "১৯২৭, বাবলা, মুর্শিদাবাদ", parents: "বাবা: সামসুজ্জোহা, মা: হাসিনা বিবি" },
    { name: "রফিক উদ্দিন আহমদ", birth: "১৯২৬, পারিল, মানিকগঞ্জ", parents: "বাবা: আবদুল লতিফ, মা: রাফিজা খাতুন" },
    { name: "আবদুল জব্বার", birth: "১৯১৯, পাঁচুয়া, গফরগাঁও, ময়মনসিংহ", parents: "বাবা: হাছেন আলী, মা: সাফাতুন নেছা" },
  ];

  return (
    <div className="flex-1 flex flex-col justify-between gap-3 text-xs">
      <BgsTabStrip
        tabs={[
          { id: "timeline", label: "১৯৪৭–১৯৭১ সময়রেখা" },
          { id: "martyrs", label: "চার ভাষাশহিদ (পৃষ্ঠা ২৩)" },
        ]}
        active={tab}
        onSelect={(id) => {
          setTab(id);
          playChime("click");
        }}
      />

      {tab === "timeline" && (
        <div className="bg-white/95 shadow-2xs border border-[var(--vs-border)] rounded-xl p-3 space-y-2.5">
          <div className="flex flex-wrap gap-1.5">
            {events.map((ev, idx) => (
              <button
                key={ev.year}
                type="button"
                onClick={() => {
                  setEventIdx(idx);
                  playChime("click");
                }}
                className={`h-7 px-2.5 rounded-lg border tabular-nums cursor-pointer transition-colors ${
                  eventIdx === idx
                    ? "bg-[var(--vs-tint)] border-[#14b8a6] text-[#5eead4]"
                    : "bg-[#F8FAFC] border-[var(--vs-border)] text-slate-600"
                }`}
              >
                {ev.year}
              </button>
            ))}
          </div>
          <div className="bg-[#F8FAFC] border border-[var(--vs-border)] rounded-lg p-3 space-y-1">
            <div className="flex items-center gap-2 text-[#5eead4] font-medium">
              <Calendar className="w-4 h-4" strokeWidth={1.5} />
              <span>{events[eventIdx].year}</span>
            </div>
            <p className="text-slate-900 leading-relaxed">{events[eventIdx].detail}</p>
          </div>
        </div>
      )}

      {tab === "martyrs" && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {martyrs.map((m) => (
            <div
              key={m.name}
              className="bg-white/95 shadow-2xs border border-[var(--vs-border)] rounded-xl p-2.5 space-y-1"
            >
              <div className="text-[#5eead4] font-medium">{m.name}</div>
              <div className="text-slate-900 tabular-nums">{m.birth}</div>
              <div className="text-[#85858b]">{m.parents}</div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// =========================================================================
// CHAPTER 4: আমাদের সংস্কৃতি
// =========================================================================
function Ch4CultureLab({
  playChime,
}: Pick<DomainVisualStageProps, "playChime">) {
  const [pillar, setPillar] = useState<0 | 1 | 2 | 3>(0);

  const pillars = [
    {
      name: "খাবার ও পিঠা",
      detail: "ভাত-মাছ-ডালের পাশাপাশি চিতই, ভাপা, দুধ চিতই, পুলি, পাটিসাপটা, মালপোয়া, পাকন, কুলশি, সেমাই পিঠা এবং নৃ-গোষ্ঠীর নাপ্পি, লাসো, থাংরো ও শিংজু।",
    },
    {
      name: "পোশাক বৈচিত্র্য",
      detail: "লুঙ্গি-পাঞ্জাবি-ধুতি ও শাড়ি; চাকমা মেয়েদের পিনোন ও হাদি, মারমাদের থামি ও আঞ্জি এবং গারোদের দকবান্দা ও দকসারি।",
    },
    {
      name: "সংগীত ও নৃত্য",
      detail: "বাউল, জারি, সারি, ভাটিয়ালি, পল্লিগীতি, ভাওয়াইয়া, লালনগীতি ও হাসন রাজার গান; ধামাইল, জারি, সাপুড়ে ও নৃ-গোষ্ঠীর জুম-থালা-বাঁশ-ছাতা নৃত্য।",
    },
    {
      name: "ভাষা ও উৎসব",
      detail: "পৃথিবীতে বাংলা ভাষার অবস্থান ৫ম। প্রধান উৎসব: পহেলা বৈশাখ, বৈসাবি (বিজু ও সাংগ্রাই), নবান্ন, ঈদ, দুর্গাপূজা, বুদ্ধপূর্ণিমা ও ২৫শে ডিসেম্বর বড়দিন।",
    },
  ];

  return (
    <div className="flex-1 flex flex-col justify-between gap-3 text-xs">
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
        {pillars.map((p, idx) => (
          <button
            key={p.name}
            type="button"
            onClick={() => {
              setPillar(idx as 0 | 1 | 2 | 3);
              playChime("click");
            }}
            className={`h-8 px-2 rounded-lg border cursor-pointer transition-colors ${
              pillar === idx
                ? "bg-[var(--vs-tint)] border-[#14b8a6] text-[#5eead4]"
                : "bg-white/95 shadow-2xs border-[var(--vs-border)] text-slate-600"
            }`}
          >
            {p.name}
          </button>
        ))}
      </div>

      <div className="bg-white/95 shadow-2xs border border-[var(--vs-border)] rounded-xl p-3 space-y-2">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-[#5eead4] font-medium">
            <Music className="w-4 h-4" strokeWidth={1.5} />
            <span>{pillars[pillar].name}</span>
          </div>
          <span className="px-2 py-0.5 rounded bg-[var(--vs-tint)] border border-[var(--vs-border)] text-slate-900 tabular-nums">
            বিশ্বে বাংলা ভাষা: ৫ম
          </span>
        </div>
        <p className="text-slate-900 leading-relaxed bg-[#F8FAFC] border border-[var(--vs-border)] rounded-lg p-3">
          {pillars[pillar].detail}
        </p>
      </div>
    </div>
  );
}

// =========================================================================
// CHAPTER 5: মহাদেশ ও মহাসাগর
// =========================================================================
function Ch5AtlasLab({
  playChime,
}: Pick<DomainVisualStageProps, "playChime">) {
  const [view, setView] = useState<"continents" | "oceans">("continents");
  const [contIdx, setContIdx] = useState(6);

  const continents = [
    { name: "১. ওশেনিয়া (অস্ট্রেলিয়া)", fact: "সবচেয়ে ছোট দ্বীপ মহাদেশ ও ক্যাঙ্গারুর আবাস" },
    { name: "২. ইউরোপ", fact: "পৃথিবীর ক্ষুদ্রতম দেশ ভ্যাটিকান সিটি ও স্কিইং খেলা" },
    { name: "৩. এন্টার্কটিকা", fact: "বরফে ঢাকা শীতলতম মহাদেশ ও পেঙ্গুইন পাখি" },
    { name: "৪. দক্ষিণ আমেরিকা", fact: "আমাজন ও বৃহৎ এনাকোন্ডা সাপ" },
    { name: "৫. উত্তর আমেরিকা", fact: "উত্তর অংশে এস্কিমো ও বরফের ইগলু ঘর" },
    { name: "৬. আফ্রিকা", fact: "বৃহত্তম উষ্ণ সাহারা মরুভূমি ও নীল নদ" },
    { name: "৭. এশিয়া (সবচেয়ে বড়ো)", fact: "মাউন্ট এভারেস্ট ও আমাদের প্রিয় বাংলাদেশ" },
  ];

  const oceans = [
    "১. প্রশান্ত মহাসাগর (পৃথিবীর সবচেয়ে বড়ো ও গভীর)",
    "২. আটলান্টিক মহাসাগর (দ্বিতীয় বৃহত্তম)",
    "৩. ভারত মহাসাগর (দক্ষিণে বঙ্গোপসাগরের সাথে যুক্ত)",
    "৪. দক্ষিণ মহাসাগর (এন্টার্কটিকার চারপাশে)",
    "৫. আর্কটিক মহাসাগর (সবচেয়ে ছোট মহাসাগর)",
  ];

  return (
    <div className="flex-1 flex flex-col justify-between gap-3 text-xs">
      <BgsTabStrip
        tabs={[
          { id: "continents", label: "৭ মহাদেশ (ছোটো → বড়ো)" },
          { id: "oceans", label: "৫ মহাসাগর ও জলভাগ" },
        ]}
        active={view}
        onSelect={(id) => {
          setView(id);
          playChime("click");
        }}
      />

      {view === "continents" && (
        <div className="bg-white/95 shadow-2xs border border-[var(--vs-border)] rounded-xl p-3 space-y-2.5">
          <div className="flex flex-wrap gap-1.5">
            {continents.map((c, idx) => (
              <button
                key={c.name}
                type="button"
                onClick={() => {
                  setContIdx(idx);
                  playChime("click");
                }}
                className={`h-7 px-2 rounded-lg border tabular-nums cursor-pointer transition-colors ${
                  contIdx === idx
                    ? "bg-[var(--vs-tint)] border-[#14b8a6] text-[#5eead4]"
                    : "bg-[#F8FAFC] border-[var(--vs-border)] text-slate-600"
                }`}
              >
                {c.name.split(" ")[1]}
              </button>
            ))}
          </div>
          <div className="bg-[#F8FAFC] border border-[var(--vs-border)] rounded-lg p-3 space-y-1">
            <div className="flex items-center gap-2 text-[#5eead4] font-medium">
              <Globe className="w-4 h-4" strokeWidth={1.5} />
              <span>{continents[contIdx].name}</span>
            </div>
            <div className="text-slate-900">{continents[contIdx].fact}</div>
          </div>
        </div>
      )}

      {view === "oceans" && (
        <div className="bg-white/95 shadow-2xs border border-[var(--vs-border)] rounded-xl p-3 space-y-1.5">
          <div className="flex items-center justify-between text-[#5eead4] font-medium mb-1">
            <span>বড়ো থেকে ছোটো ৫ মহাসাগর</span>
            <span className="tabular-nums">১ ভাগ স্থল : ৩ ভাগ জল</span>
          </div>
          {oceans.map((o) => (
            <div
              key={o}
              className="bg-[#F8FAFC] border border-[var(--vs-border)] rounded-lg px-3 py-1.5 text-slate-900"
            >
              {o}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// =========================================================================
// CHAPTER 6: পরিবার ও বিদ্যালয়ে শিশুর ভূমিকা
// =========================================================================
function Ch6FamilySchoolLab({
  playChime,
}: Pick<DomainVisualStageProps, "playChime">) {
  const [helpline, setHelpline] = useState<"999" | "1098">("999");

  return (
    <div className="flex-1 flex flex-col justify-between gap-3 text-xs">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
        <div className="bg-white/95 shadow-2xs border border-[var(--vs-border)] rounded-xl p-3 space-y-1.5">
          <div className="flex items-center gap-1.5 text-[#5eead4] font-medium">
            <Home className="w-4 h-4" strokeWidth={1.5} />
            <span>যৌথ পরিবার ও বিদ্যালয়ে ভূমিকা</span>
          </div>
          <p className="text-slate-600 leading-relaxed">
            ছোটোদের স্নেহ ও দাদা-দাদি-নানা-নানির মতো প্রবীণদের সেবা; বিদ্যালয়ে শ্রেণিকক্ষ ও আগাছা পরিষ্কার এবং বাগানের গাছে পানি দেওয়া।
          </p>
        </div>
        <div className="bg-white/95 shadow-2xs border border-[var(--vs-border)] rounded-xl p-3 space-y-2">
          <div className="flex items-center justify-between text-slate-900 font-medium">
            <span>বিনা খরচে জরুরি হেল্পলাইন</span>
            <Phone className="w-4 h-4 text-[#14b8a6]" strokeWidth={1.5} />
          </div>
          <div className="grid grid-cols-2 gap-1.5">
            <button
              type="button"
              onClick={() => {
                setHelpline("999");
                playChime("correct");
              }}
              className={`h-8 rounded-lg border tabular-nums cursor-pointer transition-colors ${
                helpline === "999"
                  ? "bg-[var(--vs-tint)] border-[#14b8a6] text-[#5eead4]"
                  : "bg-[#F8FAFC] border-[var(--vs-border)] text-slate-600"
              }`}
            >
              ৯৯৯
            </button>
            <button
              type="button"
              onClick={() => {
                setHelpline("1098");
                playChime("click");
              }}
              className={`h-8 rounded-lg border tabular-nums cursor-pointer transition-colors ${
                helpline === "1098"
                  ? "bg-[var(--vs-tint)] border-[#14b8a6] text-[#5eead4]"
                  : "bg-[#F8FAFC] border-[var(--vs-border)] text-slate-600"
              }`}
            >
              ১০৯৮
            </button>
          </div>
          <div className="text-slate-600">
            {helpline === "999"
              ? "পুলিশ, ফায়ার সার্ভিস, হাসপাতাল ও অ্যাম্বুলেন্স সহায়তার জাতীয় নম্বর।"
              : "শিশু সুরক্ষা ও বিপদগ্রস্ত শিশুর সহায়তা হেল্পলাইন নম্বর।"}
          </div>
        </div>
      </div>

      <div className="bg-white/95 shadow-2xs border border-[var(--vs-border)] rounded-xl p-2.5 text-slate-600">
        সতর্কতা: বাড়িতে আগুন, ধারালো ছুরি-বঁটি, খোলা ছাদ ও ভেজা হাতে বৈদ্যুতিক সুইচ থেকে সবসময় দূরে থাকব।
      </div>
    </div>
  );
}

// =========================================================================
// CHAPTER 7: শিশু অধিকার ও নিরাপত্তা
// =========================================================================
function Ch7RightsSafetyLab({
  playChime,
}: Pick<DomainVisualStageProps, "playChime">) {
  const [rightIdx, setRightIdx] = useState(0);

  const rights = [
    "১. নিজের একটি সুন্দর নাম পাওয়া",
    "২. জন্ম নিবন্ধন করার অধিকার",
    "৩. বিদ্যালয়ে শিক্ষার সুযোগ",
    "৪. মা-বাবা ও বড়োদের স্নেহ-ভালোবাসা",
    "৫. পুষ্টিকর খাবার ও চিকিৎসা (কমিউনিটি ক্লিনিকে টিকা)",
    "৬. ছেলে ও মেয়ের সমান সুযোগ (ইহান ও নুসাফা)",
    "৭. খেলাধুলা, বিনোদন ও বিশ্রাম",
    "৮. নিরাপদে বেঁচে থাকার সুরক্ষা",
    "৯. নিজের কথা ও মত প্রকাশ করা",
  ];

  return (
    <div className="flex-1 flex flex-col justify-between gap-3 text-xs">
      <div className="bg-white/95 shadow-2xs border border-[var(--vs-border)] rounded-xl p-3 space-y-2.5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-[#5eead4] font-medium">
            <Shield className="w-4 h-4" strokeWidth={1.5} />
            <span>ইহান ও নুসাফার ৯টি শিশু অধিকার</span>
          </div>
          <span className="tabular-nums text-[#85858b]">সোহরাব হোসেন ও সুবর্ণা আক্তার</span>
        </div>

        <div className="grid grid-cols-3 gap-1.5">
          {rights.map((r, idx) => (
            <button
              key={r}
              type="button"
              onClick={() => {
                setRightIdx(idx);
                playChime("click");
              }}
              className={`px-2 py-1.5 rounded-lg border text-left truncate cursor-pointer transition-colors ${
                rightIdx === idx
                  ? "bg-[var(--vs-tint)] border-[#14b8a6] text-[#5eead4]"
                  : "bg-[#F8FAFC] border-[var(--vs-border)] text-slate-600"
              }`}
            >
              {r}
            </button>
          ))}
        </div>

        <div className="bg-[#F8FAFC] border border-[var(--vs-border)] rounded-lg p-2.5 text-slate-900">
          নির্বাচিত অধিকার: {rights[rightIdx]}
        </div>
      </div>

      <div className="bg-white/95 shadow-2xs border border-[var(--vs-border)] rounded-xl p-2.5 flex flex-wrap justify-between gap-2 text-slate-600">
        <span>অপরিচিত ব্যক্তির চকলেট-খাবার প্রত্যাখ্যান</span>
        <span className="text-[#5eead4]">জেব্রা ক্রসিং ও ফুট ওভারব্রিজ ব্যবহার</span>
      </div>
    </div>
  );
}

// =========================================================================
// CHAPTER 8: নৈতিক ও মানবিক গুণ
// =========================================================================
function Ch8EthicsLab({
  playChime,
}: Pick<DomainVisualStageProps, "playChime">) {
  const [selected, setSelected] = useState(0);

  const deeds = [
    { name: "রাজু", act: "হারিয়ে পাওয়া কলম বন্ধুকে ফেরত দিয়েছে", right: true },
    { name: "রিদিষা", act: "টিফিনের টাকা জমিয়ে গরিবকে সাহায্য করেছে", right: true },
    { name: "নাজিফা", act: "সহপাঠীকে লেখার জন্য নিজের কলম ধার দিয়েছে", right: true },
    { name: "আরিশা", act: "খেলায় সহপাঠীকে ইচ্ছা করে ধাক্কা দিয়েছে", right: false },
    { name: "সাজু", act: "শ্রেণিকক্ষ ও রাস্তায় যত্রতত্র ময়লা ফেলেছে", right: false },
    { name: "ইশান", act: "বন্ধুর পরিষ্কার পোশাকে কালি লাগিয়েছে", right: false },
  ];

  const active = deeds[selected];

  return (
    <div className="flex-1 flex flex-col justify-between gap-3 text-xs">
      <div className="bg-white/95 shadow-2xs border border-[var(--vs-border)] rounded-xl p-3 space-y-2.5">
        <div className="flex items-center justify-between">
          <span className="font-medium text-slate-900">পৃষ্ঠা ৭৩-এর ৬ সহপাঠীর কাজের বিচার</span>
          <HeartHandshake className="w-4 h-4 text-[#14b8a6]" strokeWidth={1.5} />
        </div>
        <div className="grid grid-cols-3 sm:grid-cols-6 gap-1.5">
          {deeds.map((d, idx) => (
            <button
              key={d.name}
              type="button"
              onClick={() => {
                setSelected(idx);
                playChime(d.right ? "correct" : "click");
              }}
              className={`h-8 rounded-lg border cursor-pointer transition-colors ${
                selected === idx
                  ? "bg-[var(--vs-tint)] border-[#14b8a6] text-[#5eead4]"
                  : "bg-[#F8FAFC] border-[var(--vs-border)] text-slate-600"
              }`}
            >
              {d.name}
            </button>
          ))}
        </div>

        <div className="bg-[#F8FAFC] border border-[var(--vs-border)] rounded-lg p-3 space-y-1">
          <div className="flex items-center justify-between">
            <span className="text-slate-900 font-medium">{active.name}-এর কাজ</span>
            <span
              className={`px-2 py-0.5 rounded border ${
                active.right
                  ? "border-[#10b981]/50 text-[#34d399]"
                  : "border-[#f59e0b]/50 text-amber-800"
              }`}
            >
              {active.right ? "ন্যায় ও ভালো কাজ" : "অন্যায় ও বর্জনীয়"}
            </span>
          </div>
          <p className="text-slate-600">{active.act}</p>
        </div>
      </div>

      <div className="bg-white/95 shadow-2xs border border-[var(--vs-border)] rounded-xl p-2.5 text-slate-600">
        সংলাপ তুলনা (পৃ. ৭৫): সাজু-নায়রার অজুহাতের বদলে রাজু-নুহার মতো সত্যবাদিতা, শ্রদ্ধা ও কথা রক্ষা চর্চা করব।
      </div>
    </div>
  );
}

// =========================================================================
// CHAPTER 9: আমাদের দেশ
// =========================================================================
function Ch9CountryLab({
  playChime,
}: Pick<DomainVisualStageProps, "playChime">) {
  const [tab, setTab] = useState<"map" | "resources" | "people">("map");

  const divisions = [
    "ঢাকা",
    "চট্টগ্রাম",
    "রাজশাহী",
    "খুলনা",
    "বরিশাল",
    "সিলেট",
    "রংপুর",
    "ময়মনসিংহ",
  ];

  return (
    <div className="flex-1 flex flex-col justify-between gap-3 text-xs">
      <BgsTabStrip
        tabs={[
          { id: "map", label: "৮ বিভাগ ও সীমানা" },
          { id: "resources", label: "কৃষি ও শিল্প সম্পদ" },
          { id: "people", label: "জনসংখ্যা ও মানবসম্পদ" },
        ]}
        active={tab}
        onSelect={(id) => {
          setTab(id);
          playChime("click");
        }}
      />

      {tab === "map" && (
        <div className="bg-white/95 shadow-2xs border border-[var(--vs-border)] rounded-xl p-3 space-y-2">
          <div className="flex items-center justify-between text-[#5eead4] font-medium">
            <span className="flex items-center gap-1.5">
              <MapPin className="w-4 h-4" strokeWidth={1.5} />
              <span>৮ বিভাগ ও ৬৪ জেলা</span>
            </span>
            <span>উত্তর: পঞ্চগড় • দক্ষিণ: টেকনাফ</span>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
            {divisions.map((div) => (
              <div
                key={div}
                className="bg-[#F8FAFC] border border-[var(--vs-border)] rounded-lg px-2.5 py-1.5 text-center text-slate-900"
              >
                {div}
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === "resources" && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          <div className="bg-white/95 shadow-2xs border border-[var(--vs-border)] rounded-xl p-3 space-y-1">
            <div className="text-[#5eead4] font-medium">কৃষিজাত সম্পদ</div>
            <p className="text-slate-600">
              প্রধান খাদ্য ফসল ধান; অর্থকরী ফসল পাট ও চা; এছাড়া গম, ভুট্টা, সরিষা, ডাল ও তুলা।
            </p>
          </div>
          <div className="bg-white/95 shadow-2xs border border-[var(--vs-border)] rounded-xl p-3 space-y-1">
            <div className="flex items-center gap-1.5 text-[#5eead4] font-medium">
              <Factory className="w-4 h-4" strokeWidth={1.5} />
              <span>শিল্পজাত সম্পদ</span>
            </div>
            <p className="text-slate-600">
              তৈরি পোশাক (ঢাকা-চট্টগ্রামে বেশি ও সর্বাধিক বৈদেশিক মুদ্রা), চিনি, সিমেন্ট, সার ও ঔষধ।
            </p>
          </div>
        </div>
      )}

      {tab === "people" && (
        <div className="bg-white/95 shadow-2xs border border-[var(--vs-border)] rounded-xl p-3 space-y-2">
          <div className="flex items-center justify-between text-[#5eead4] tabular-nums font-medium">
            <span>মোট জনসংখ্যা: ১৬ কোটি ৫১ লক্ষ (বিশ্বে ৮ম)</span>
            <span>নারী ৮.৩৪ • পুরুষ ৮.১৭ কোটি</span>
          </div>
          <p className="text-slate-600">
            মেহেদী হাসান অদক্ষ থাকায় কর্মসংস্থানে পিছিয়ে পড়ে, কিন্তু সাইফুল ইসলাম শিক্ষা ও কম্পিউটার প্রশিক্ষণে দক্ষ মানবসম্পদ হয়ে সফল হন।
          </p>
        </div>
      )}
    </div>
  );
}

// =========================================================================
// CHAPTER 10: বিভিন্ন পেশা
// =========================================================================
function Ch10ProfessionLab({
  playChime,
}: Pick<DomainVisualStageProps, "playChime">) {
  const [sector, setSector] = useState<0 | 1 | 2>(0);

  const sectors = [
    {
      title: "১. যাঁরা উৎপাদন করেন",
      jobs: "কৃষক (ধান-সবজি), জেলে (মাছ), খামারি (হাঁস-মুরগি, গরু-ছাগল, দুধ-ডিম-মাংস)",
    },
    {
      title: "২. যাঁরা তৈরি করেন",
      jobs: "কাঠমিস্ত্রি (আসবাব), কুমোর (মাটির হাঁড়ি), তাঁতি (কাপড়), দর্জি (পোশাক), কামার (লোহার দা-কাস্তে)",
    },
    {
      title: "৩. যাঁরা সেবা দেন",
      jobs: "শিক্ষক, ডাক্তার, নার্স, দোকানদার, চালক, আইনজীবী ও দমকল কর্মী",
    },
  ];

  return (
    <div className="flex-1 flex flex-col justify-between gap-3 text-xs">
      <div className="grid grid-cols-3 gap-2">
        {["উৎপাদনকারী", "নির্মাতা", "সেবাদানকারী"].map((label, idx) => (
          <button
            key={label}
            type="button"
            onClick={() => {
              setSector(idx as 0 | 1 | 2);
              playChime("click");
            }}
            className={`h-8 rounded-lg border cursor-pointer transition-colors ${
              sector === idx
                ? "bg-[var(--vs-tint)] border-[#14b8a6] text-[#5eead4]"
                : "bg-white/95 shadow-2xs border-[var(--vs-border)] text-slate-600"
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      <div className="bg-white/95 shadow-2xs border border-[var(--vs-border)] rounded-xl p-3 space-y-2">
        <div className="flex items-center gap-2 text-[#5eead4] font-medium">
          <Briefcase className="w-4 h-4" strokeWidth={1.5} />
          <span>{sectors[sector].title}</span>
        </div>
        <div className="bg-[#F8FAFC] border border-[var(--vs-border)] rounded-lg p-3 text-slate-900 leading-relaxed">
          {sectors[sector].jobs}
        </div>
        <div className="text-[#85858b]">
          সমাজের কোনো পেশাই ছোটো নয় — প্রতিটি সৎ পেশাজীবীর অবদানই সমাজের জন্য অপরিহার্য।
        </div>
      </div>
    </div>
  );
}

// =========================================================================
// CHAPTER 11: টাকার ব্যবহার
// =========================================================================
function Ch11MoneyLab({
  playChime,
}: Pick<DomainVisualStageProps, "playChime">) {
  const [savedAmount, setSavedAmount] = useState(50);

  const savers = [
    { name: "রাজু", method: "ঈদের সেলামির টাকা জমায়" },
    { name: "অভি", method: "টিফিনের টাকা মাটির ব্যাংকে রাখে" },
    { name: "আরিশা", method: "কয়েন ও পয়সা প্লাস্টিকের কৌটায় জমায়" },
    { name: "নুহা", method: "জন্মদিনের উপহারের টাকা কাঠের বাক্সে জমায়" },
  ];

  return (
    <div className="flex-1 flex flex-col justify-between gap-3 text-xs">
      <div className="bg-white/95 shadow-2xs border border-[var(--vs-border)] rounded-xl p-3 space-y-2">
        <div className="flex items-center justify-between">
          <span className="flex items-center gap-1.5 text-[#5eead4] font-medium">
            <Wallet className="w-4 h-4" strokeWidth={1.5} />
            <span>মাটির ব্যাংক সঞ্চয় সিমুলেটর</span>
          </span>
          <span className="tabular-nums text-sm font-medium text-slate-900">
            মোট সঞ্চয়: {toBnDigits(savedAmount)} টাকা
          </span>
        </div>
        <div className="flex gap-1.5">
          {[10, 20, 50].map((amt) => (
            <button
              key={amt}
              type="button"
              onClick={() => {
                setSavedAmount((s) => s + amt);
                playChime("correct");
              }}
              className="flex-1 h-8 rounded-lg bg-[var(--vs-tint)] border border-[#14b8a6]/60 text-[#5eead4] tabular-nums cursor-pointer hover:bg-[#2a2a30] transition-colors"
            >
              +{toBnDigits(amt)} টাকা জমাও
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-1.5">
        {savers.map((s) => (
          <div
            key={s.name}
            className="bg-white/95 shadow-2xs border border-[var(--vs-border)] rounded-lg px-2.5 py-2"
          >
            <div className="flex items-center gap-1 text-[#5eead4] font-medium">
              <Coins className="w-3.5 h-3.5" strokeWidth={1.5} />
              <span>{s.name}</span>
            </div>
            <div className="text-slate-600 mt-0.5">{s.method}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

// =========================================================================
// CHAPTER 12: জরুরি পরিস্থিতি মোকাবিলা
// =========================================================================
function Ch12DisasterLab({
  playChime,
}: Pick<DomainVisualStageProps, "playChime">) {
  const [drill, setDrill] = useState<"fire" | "flood" | "quake">("fire");

  return (
    <div className="flex-1 flex flex-col justify-between gap-3 text-xs">
      <BgsTabStrip
        tabs={[
          { id: "fire", label: "অগ্নিকাণ্ড ও ৯৯৯" },
          { id: "flood", label: "বন্যা (মমিনের গল্প)" },
          { id: "quake", label: "ভূমিকম্প (৩০–৪০ সে.)" },
        ]}
        active={drill}
        onSelect={(id) => {
          setDrill(id);
          playChime("click");
        }}
      />

      {drill === "fire" && (
        <div className="bg-white/95 shadow-2xs border border-[var(--vs-border)] rounded-xl p-3 space-y-2">
          <div className="flex items-center gap-2 text-[#5eead4] font-medium">
            <Flame className="w-4 h-4" strokeWidth={1.5} />
            <span>অগ্নিকাণ্ডে করণীয়</span>
          </div>
          <p className="text-slate-900 leading-relaxed">
            কারণ: চুলা খোলা রাখা, মশার কয়েল, শর্ট-সার্কিট, গ্যাস লিক ও বাজি-পটকা। কাপড়ে আগুন লাগলে না দৌড়ে মাটিতে গড়াগড়ি দেব, পানি ঢালব এবং ৯৯৯ বা ফায়ার সার্ভিসে জানাব।
          </p>
        </div>
      )}

      {drill === "flood" && (
        <div className="bg-white/95 shadow-2xs border border-[var(--vs-border)] rounded-xl p-3 space-y-2">
          <div className="flex items-center gap-2 text-[#5eead4] font-medium">
            <Droplets className="w-4 h-4" strokeWidth={1.5} />
            <span>বন্যার্ত মমিন ও জরুরি প্রস্তুতি</span>
          </div>
          <p className="text-slate-900 leading-relaxed">
            টানা ১ সপ্তাহ বৃষ্টিতে ডুবে যাওয়ায় মমিন স্কুলের তিনতলায় আশ্রয় নেয় ও দূষিত পানিতে ডায়রিয়া হয়। শুকনো খাবার, খাবার স্যালাইন, পলিথিনে বই রাখা এবং গবাদিপশু বেড়িবাঁধে নেওয়া জরুরি।
          </p>
        </div>
      )}

      {drill === "quake" && (
        <div className="bg-white/95 shadow-2xs border border-[var(--vs-border)] rounded-xl p-3 space-y-2">
          <div className="flex items-center justify-between text-[#5eead4] font-medium">
            <span className="flex items-center gap-1.5">
              <Activity className="w-4 h-4" strokeWidth={1.5} />
              <span>ভূমিকম্প নিরাপত্তা মহড়া</span>
            </span>
            <span className="tabular-nums">স্থায়িত্ব: ৩০–৪০ সেকেন্ড</span>
          </div>
          <p className="text-slate-900 leading-relaxed">
            কম্পনের সময় লিফট বা সিঁড়ি ব্যবহার না করে শক্ত টেবিল, খাট বা বিমের নিচে আশ্রয় নিয়ে হাত বা বালিশ দিয়ে মাথা ঢেকে বসব; থামলে খোলা স্থানে যাব। চাপা পড়লে বাঁশি বা পাইপে আওয়াজ করব।
          </p>
        </div>
      )}
    </div>
  );
}

// =========================================================================
// MAIN CLASS 3 BGS 2026 VISUAL STAGE HOST
// =========================================================================
export default function Class3Bgs2026VisualStage({
  deckId,
  slideId,
  deck,
  playChime,
  isFullTheater,
}: DomainVisualStageProps) {
  const [resetKey, setResetKey] = useState(0);

  const renderChapterLab = () => {
    if (deckId === "c3-bgs-ch1-amader-poribesh") {
      return <Ch1EnvLab playChime={playChime} />;
    }
    if (deckId === "c3-bgs-ch2-amra-shobai-manush") {
      return <Ch2UnityLab playChime={playChime} />;
    }
    if (deckId === "c3-bgs-ch3-amader-itihas") {
      return <Ch3HistoryLab playChime={playChime} />;
    }
    if (deckId === "c3-bgs-ch4-amader-songskriti") {
      return <Ch4CultureLab playChime={playChime} />;
    }
    if (deckId === "c3-bgs-ch5-mohadesh-o-mohasagor") {
      return <Ch5AtlasLab playChime={playChime} />;
    }
    if (deckId === "c3-bgs-ch6-poribar-o-biddaloye-shishur-bhumika") {
      return <Ch6FamilySchoolLab playChime={playChime} />;
    }
    if (deckId === "c3-bgs-ch7-shishu-odhikar-o-nirapotta") {
      return <Ch7RightsSafetyLab playChime={playChime} />;
    }
    if (deckId === "c3-bgs-ch8-noitik-o-manobik-gun") {
      return <Ch8EthicsLab playChime={playChime} />;
    }
    if (deckId === "c3-bgs-ch9-amader-desh") {
      return <Ch9CountryLab playChime={playChime} />;
    }
    if (deckId === "c3-bgs-ch10-bibhinno-pesha") {
      return <Ch10ProfessionLab playChime={playChime} />;
    }
    if (deckId === "c3-bgs-ch11-takar-byabohar") {
      return <Ch11MoneyLab playChime={playChime} />;
    }
    return <Ch12DisasterLab playChime={playChime} />;
  };

  return (
    <div
      key={resetKey}
      className={`w-full vs-storybook-canvas border border-[var(--vs-border)] rounded-2xl p-4 flex flex-col justify-between gap-3 ${
        isFullTheater ? "min-h-[380px]" : "min-h-[340px]"
      }`}
    >
      <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-[var(--vs-border)]">
        <div className="flex items-center gap-2 min-w-0">
          <div className="w-7 h-7 rounded-lg bg-[var(--vs-tint)] border border-[var(--vs-border)] flex items-center justify-center shrink-0">
            <Compass className="w-4 h-4 text-[#14b8a6]" strokeWidth={1.5} />
          </div>
          <div className="min-w-0">
            <div className="text-xs font-medium text-slate-900 truncate">
              {deck.lesson} — সমাজ ও মানচিত্র স্টুডিও
            </div>
            <div className="text-[11px] text-[#85858b] tabular-nums">
              {deck.grade} • স্লাইড {toBnDigits(slideId)} / {toBnDigits(deck.totalSlides)}
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={() => {
            setResetKey((k) => k + 1);
            playChime("click");
          }}
          title="রিসেট করো"
          className="h-7 px-2.5 rounded-lg bg-white/95 shadow-2xs border border-[var(--vs-border)] text-[11px] text-slate-600 hover:text-slate-900 hover:bg-[var(--vs-tint)] flex items-center gap-1 transition-colors cursor-pointer shrink-0"
        >
          <RotateCcw className="w-3.5 h-3.5" strokeWidth={1.5} />
          <span>রিসেট</span>
        </button>
      </div>

      {renderChapterLab()}

      <div className="pt-2 border-t border-[var(--vs-border)] flex items-center justify-between text-[11px] text-[#85858b]">
        <span>NCTB ২০২৬ বাংলাদেশ ও বিশ্বপরিচয়</span>
        <span className="flex items-center gap-1 text-[#5eead4]">
          <BookOpen className="w-3.5 h-3.5 text-[#14b8a6]" strokeWidth={1.5} />
          মানচিত্র, ইতিহাস ও নাগরিক বোর্ড
        </span>
      </div>
    </div>
  );
}
