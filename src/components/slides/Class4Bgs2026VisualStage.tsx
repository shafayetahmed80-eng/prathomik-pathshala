"use client";

import { useMemo, useState } from "react";
import { BookOpen, Globe2, MessageSquare, Volume2 } from "lucide-react";
import { toBnDigits } from "@/utils/bnDigits";
import type { DomainVisualStageProps } from "./BanglaSahityaVisualStage";

type BgsStageTab = "studio" | "vocab" | "dialogue";

const CH1_ENV_ITEMS = [
  { title: "সূর্য ও সবুজ উদ্ভিদ", badge: "প্রাকৃতিক শক্তি", detail: "সূর্য সকল শক্তির উৎস; সবুজ উদ্ভিদ সূর্যের আলোয় খাদ্য তৈরি করে এবং পরিবেশবান্ধব সৌরশক্তি কাজে লাগে।" },
  { title: "মাটি ও বৃষ্টির পানি", badge: "প্রাকৃতিক ছাঁকনি", detail: "মাটি ছাঁকনির মতো বৃষ্টির পানি বিশুদ্ধ করে; তবে কীটনাশক, পলিথিন ও চিংড়ি চাষের লবণাক্ততায় মাটি দূষিত হয়।" },
  { title: "নগরায়ণ ও ভূমিধস", badge: "সতর্কতা প্রয়োজন", detail: "নগরায়ণে বায়ুদূষণ বাড়ে, প্রাকৃতিক জ্বালানি অফুরন্ত নয় এবং পাহাড়-গাছ কাটায় ভয়াবহ ভূমিধস হয়।" },
  { title: "সামাজিক ও পানিসম্পদ", badge: "সংরক্ষণ করণীয়", detail: "হাওড়-নদীতে মাছ ধরা ও নৌচলাচলে আয় হয়; জলাশয়ে প্লাস্টিক না ফেলে ও গাছ লাগিয়ে প্রকৃতি বাঁচাতে হবে।" },
];

const CH2_RELIGION_ITEMS = [
  { title: "ইসলাম ধর্ম", badge: "ঈদুল ফিতর ও আজহা", detail: "ইসলাম ধর্মের অনুসারীরা ঈদুল ফিতর ও ঈদুল আজহায় ভ্রাতৃত্ব ও ভালোবাসা বিনিময় করেন।" },
  { title: "হিন্দু ধর্ম", badge: "দুর্গাপূজা ও সরস্বতী", detail: "হিন্দু ধর্মাবলম্বীদের প্রধান ধর্মীয় উৎসব দুর্গাপূজা ও সরস্বতী পূজা সমাজে সম্প্রীতি ছড়ায়।" },
  { title: "বৌদ্ধ ধর্ম", badge: "বুদ্ধপূর্ণিমা", detail: "গৌতম বুদ্ধের জন্মদিন উপলক্ষ্যে বুদ্ধপূর্ণিমা ছাড়াও মধুপূর্ণিমা ও প্রবারণা পূর্ণিমা উদ্‌যাপিত হয়।" },
  { title: "খ্রিষ্টান ধর্ম", badge: "বড়দিন", detail: "খ্রিষ্টান সম্প্রদায়ের প্রধান উৎসব বড়দিন—সকল ধর্মকে শ্রদ্ধা করলে ধর্মীয় সম্প্রীতি ও শান্তি গড়ে ওঠে।" },
];

const CH3_EQUALITY_ITEMS = [
  { title: "সমান সুযোগ ও অধিকার", badge: "পরিবার ও শিক্ষা", detail: "যেকোনো কাজ ও পেশা নির্বাচনে ছেলে ও মেয়ের সমান সুযোগ থাকা উচিত; ঘরের কাজেও সবাই মাকে সাহায্য করবে।" },
  { title: "সমান সক্ষমতা", badge: "কৃষি ও কর্মক্ষেত্র", detail: "কৃষিতে নারী ও পুরুষ উভয়েরই সকল ধরনের কাজ করার সমান সক্ষমতা আছে; একই কাজে সমান মজুরি ন্যায্য।" },
  { title: "মতামত ও নেতৃত্ব", badge: "শ্রেণিকক্ষ ও খেলা", detail: "ক্লাস ক্যাপ্টেন নির্বাচন ও খেলাধুলায় ছেলে-মেয়ে উভয়কেই সমান গুরুত্ব ও মতামতের অধিকার দিতে হবে।" },
  { title: "একসাথে অংশগ্রহণ", badge: "পারস্পরিক সম্মান", detail: "ছেলে-মেয়ে একই সাথে কাজ করলে পরস্পরের সম্মান বাড়ে এবং সমাজ ও দেশের সামগ্রিক উন্নয়ন ত্বরান্বিত হয়।" },
];

const CH4_ETHNIC_GROUPS = [
  { name: "চাকমা", badge: "উৎসব: বিজু", detail: "রাঙামাটি, বান্দরবান ও খাগড়াছড়িতে বাস; ভাষা: চাঙমা, গ্রামপ্রধান: কারবারি, মাচার ঘর ও জুম চাষ; পোশাক: পিনোন-খাদি ও সিলুম; ধর্মীয় উৎসব: কঠিন চীবর দান।" },
  { name: "মারমা", badge: "উৎসব: সাংগ্রাই", detail: "ভাষা: মারমা, ছেলে-মেয়ে সমান সম্পত্তি পায়; প্রধান উৎসব: সাংগ্রাই (মৈত্রী পানি বর্ষণ); রান্নায় ‘নাপ্পি’ ব্যবহার ও পোশাক থামি-আঞ্জি।" },
  { name: "মণিপুরি", badge: "উৎসব: দোলযাত্রা", detail: "ভাষা: মৈতৈ ও বিষ্ণুপ্রিয়া; উৎসব: রথযাত্রা, দোলযাত্রা ও রাসপূর্ণিমা। পাঙাল মণিপুরিরা ইসলাম ধর্মের অনুসারী।" },
  { name: "ত্রিপুরা", badge: "উৎসব: বৈসু", detail: "দলবদ্ধভাবে বসবাস; ভাষা: ককবরক, নববর্ষ উৎসব: বৈসু; মেয়েদের পোশাক: কোমরের নিচে রিনাই ও উপরে রিসা।" },
];

const CH5_HISTORY_TIMELINE = [
  { year: "১৯৪৭–বৈষম্য", title: "পূর্ব পাকিস্তানের বঞ্চনা", detail: "সেনাবাহিনীতে মাত্র ১০% বাঙালি, শিক্ষা ব্যয় অর্ধেক, পাট-চায়ের মুদ্রা পশ্চিম পাকিস্তানে ব্যয় ও পণ্যের দাম দ্বিগুণ ছিল।" },
  { year: "১৯৫২", title: "ভাষা আন্দোলন (২১ ফেব্রুয়ারি)", detail: "বাংলাকে রাষ্ট্রভাষার দাবিতে রফিক, সালাম, জব্বার, বরকত, শফিউরের আত্মত্যাগ স্বাধিকার সংগ্রামের পথ দেখায়।" },
  { year: "১৯৫৪ ও ১৯৫৬", title: "যুক্তফ্রন্ট ও রাষ্ট্রভাষা", detail: "১৯৫৪-তে শেরে বাংলা, ভাসানী ও সোহরাওয়ার্দীর নেতৃত্বে যুক্তফ্রন্টের জয়; ১৯৫৬ সালে বাংলা রাষ্ট্রভাষার স্বীকৃতি পায়।" },
  { year: "১৯৬৬ ও ১৯৭০", title: "ছয় দফা ও সাধারণ নির্বাচন", detail: "১৯৬৬-তে ছয় দফা দাবি এবং ১৯৭০-এর নির্বাচনে বঙ্গবন্ধুর নেতৃত্বে আওয়ামী লীগ বিপুল ভোটে জয়লাভ করে।" },
];

const CH6_FESTIVALS = [
  { title: "পহেলা বৈশাখ", badge: "বৈশাখ (১লা)", detail: "বাংলা নববর্ষের প্রথম দিন রমনার বটমূলসহ সারা দেশে বর্ষবরণ ও শোভাযাত্রা; মেলায় মাটি-বাঁশের খেলনা বসে।" },
  { title: "হালখাতা", badge: "নতুন হিসাব", detail: "পহেলা বৈশাখে ব্যবসায়ীরা পুরোনো হিসাব চুকিয়ে নতুন খাতা খোলেন এবং ক্রেতাদের মিষ্টি দিয়ে আপ্যায়ন করেন।" },
  { title: "নবান্ন উৎসব", badge: "অগ্রহায়ণ মাস", detail: "নতুন ধান ঘরে তোলা উপলক্ষ্যে কৃষকেরা ঘরে ঘরে পিঠা-পায়েস বানিয়ে নবান্ন আনন্দে মেতে ওঠেন।" },
  { title: "পৌষ মেলা ও সাকরাইন", badge: "শীতকাল", detail: "শীতকালে পৌষ মেলা বসে এবং পুরান ঢাকার ঐতিহ্যবাহী ঘুড়ি ওড়ানো প্রতিযোগিতা ‘সাকরাইন’ নামে পরিচিত।" },
  { title: "বসন্ত উৎসব ও লোকগীতি", badge: "শীতের পরে", detail: "শীতের পর ঋতুরাজ বসন্তে বাসন্তী পোশাক পরা হয়; যাত্রা ও বাউল গান আমাদের চিরায়ত লোকসংস্কৃতি।" },
];

const CH7_ASIA_REGIONS = [
  { region: "দক্ষিণ এশিয়া", badge: "বাংলাদেশসহ অঞ্চল", detail: "হিমালয় পর্বতমালা, সুন্দরবন (ম্যানগ্রোভ বন), থর মরুভূমি, পদ্মা-ব্রহ্মপুত্র; বাংলা-হিন্দি-উর্দু ও শাড়ি-লুঙ্গি-ভাত-মাছ।" },
  { region: "পূর্ব এশিয়া", badge: "চীন ও জাপান", detail: "এশিয়ার দীর্ঘতম নদী ইয়াংসিকিয়াং, হোয়াংহো ও কুনলুন পর্বত; চীনা-জাপানি ভাষা, বৌদ্ধ ধর্ম, কিমোনো ও ভাত-নুডলস।" },
  { region: "পশ্চিম এশিয়া", badge: "আরব মরুভূমি", detail: "প্রধান ভাষা আরবি ও ইসলাম ধর্ম; আবায়া/কাফতান-বিসত পোশাক ও রুটি-খেজুর এ অঞ্চলের বিশেষ ঐতিহ্য।" },
  { region: "দক্ষিণ-পূর্ব ও উত্তর", badge: "বোর্নিও ও উরাল", detail: "দক্ষিণ-পূর্ব এশিয়ায় বোর্নিও রেইন ফরেস্ট ও ঐতিহ্যবাহী পোশাক ‘সারং’; আফগানিস্তানে হিন্দুকুশ ও উত্তর এশিয়ায় উরাল পর্বত।" },
];

const CH8_RIGHTS = [
  { title: "সামাজিক অধিকার", badge: "জীবন ও শিক্ষা", detail: "শিক্ষালাভ, জীবন রক্ষা, নিজ ধর্ম পালন, মাতৃভাষায় কথা বলা, চিকিৎসা এবং স্নেহ-ভালোবাসা পাওয়ার অধিকার।" },
  { title: "রাজনৈতিক অধিকার", badge: "১৮ ভোট / ২৫ প্রার্থী", detail: "১৮ বছর বয়সে ভোটদান, ২৫ বছর বয়সে নির্বাচনে প্রার্থী হওয়া, মতপ্রকাশ ও আইনের আশ্রয় নেওয়ার অধিকার।" },
  { title: "অর্থনৈতিক অধিকার", badge: "আয় ও মজুরি", detail: "স্বাধীনভাবে আয় করা, চাকরি পাওয়া, ন্যায্য মজুরি, সম্পত্তি ভোগ এবং অবকাশ ও ছুটি ভোগ করার অধিকার।" },
  { title: "সামাজিক দায়িত্ব", badge: "সহানুভূতি ও আইন", detail: "অন্যের মত ধৈর্য নিয়ে শোনা, উৎসবে সহযোগিতা, অসুস্থ সহপাঠীর পাশে দাঁড়ানো এবং রাষ্ট্রের আইন মেনে চলা।" },
];

const CH9_VALUES = [
  { title: "সততা", badge: "‘সবাই বিশ্বাস করে’", detail: "সর্বদা সত্য বলা, প্রতারণা না করা, নিজ দায়িত্ব সঠিকভাবে পালন করা এবং অন্যের জিনিস না বলে না নেওয়া।" },
  { title: "স্বচ্ছতা", badge: "তথ্য গোপন নয়", detail: "কাজের তথ্য ও হিসাব গোপন না করে পরিষ্কারভাবে তুলে ধরা, ভুল হলে অকপটে তা স্বীকার করা।" },
  { title: "দলীয় সিদ্ধান্ত", badge: "আলোচনা ও মতামত", detail: "দলে কাজ করার সময় অন্যের মতামতকে গুরুত্ব দিয়ে আলোচনার মাধ্যমে সিদ্ধান্ত গ্রহণ করা উচিত।" },
  { title: "আস্থা ও জবাবদিহিতা", badge: "সুন্দর সমাজ", detail: "সততা ও স্বচ্ছতা মানুষের মধ্যে জবাবদিহিতা তৈরি করে এবং বিদ্যালয়-সমাজে সবার সাথে সুসম্পর্ক গড়ে তোলে।" },
];

const CH10_GEOGRAPHY = [
  { title: "পাহাড়ি ভূমি", badge: "বান্দরবান, খাগড়াছড়ি", detail: "দেশের দক্ষিণ-পূর্ব ও উত্তর-পূর্বাঞ্চলে পাহাড়ি ভূমি অবস্থিত; এখানে পাহাড় ও নানা বনজ সম্পদ রয়েছে।" },
  { title: "সোপান ভূমি", badge: "লালমাই ও মধুপুর", detail: "কুমিল্লার লালমাই পাহাড় (পাহাড়ি নয়!) ও ময়মনসিংহ-টাঙ্গাইলের মধুপুর সোপান ভূমি; এখানে শাল, কড়ই ও বহেড়া জন্মে।" },
  { title: "প্লাবন সমভূমি", badge: "ঝালকাঠি ও পিরোজপুর", detail: "দেশের ভূমি উত্তর থেকে দক্ষিণে ঢালু; পদ্মা, মেঘনা ও যমুনার পলিমাটিতে গড়া উর্বর সমতল ভূমি কৃষি অর্থনীতির কেন্দ্র।" },
  { title: "জলপথ ও দেশি পণ্য", badge: "সাশ্রয় ও নদী রক্ষা", detail: "জলপথে পণ্য পরিবহণে খরচ কম; তৈরি পোশাক ও পাটজাত দ্রব্য রপ্তানি হয়—দেশি পণ্য কিনব ও নদী দখল-দূষণ রোধ করব।" },
];

const CH11_CENSUS_STATS = [
  { year: "১০ বছর পরপর", title: "আদমশুমারি নিয়ম", detail: "সাধারণত প্রতি ১০ বছর পরপর দেশের জনসংখ্যা ও জীবনযাত্রার সরকারি গণনা বা আদমশুমারি অনুষ্ঠিত হয়।" },
  { year: "১৬ কোটি ৫৮ লক্ষ", title: "২০২২ আদমশুমারি", detail: "সর্বশেষ আদমশুমারি অনুযায়ী জনসংখ্যা ১৬ কোটি ৫৮ লক্ষ; ঘনত্বে বিশ্বে দশম ও ভারতের চেয়ে ঘনত্ব বেশি।" },
  { year: "১.৫৮% ➔ ১.২২%", title: "বৃদ্ধির হার হ্রাস", detail: "২০০১ (১.৫৮) ও ২০১১ (১.৪৬) থেকে ২০২২ সালে জনসংখ্যা বৃদ্ধির হার সর্বনিম্ন ১.২২%-এ নেমে এসেছে।" },
  { year: "সমস্যা ও দক্ষতা", title: "শিক্ষা-প্রশিক্ষণ", detail: "অধিক জনসংখ্যায় আবাদি জমি কমে ও যানবাহনে চাপ বাড়ে; ছোট পরিবার ও শিক্ষা-প্রশিক্ষণই দক্ষ জনবল তৈরি করে।" },
];

const CH12_PROFESSIONS = [
  { title: "কৃষক ও পোশাকশ্রমিক", badge: "দৈহিক শ্রম বেশি", detail: "দৈহিক শ্রমনির্ভর পেশাগুলো আমাদের খাদ্য ও রপ্তানি পোশাক জোগায়—প্রত্যেক পেশায় দৈহিক ও মানসিক শ্রম ভিন্ন হয়।" },
  { title: "পরিচ্ছন্নতাকর্মী", badge: "দৈহিক শ্রম বেশি", detail: "আমাদের বাড়িঘর, বিদ্যালয় ও পরিবেশ পরিষ্কার-জীবাণুমুক্ত রেখে রোগব্যাধি থেকে দূরে রাখেন; সকল পেশাকে সম্মান করব।" },
  { title: "শিক্ষক, চিকিৎসক ও বিজ্ঞানী", badge: "মানসিক শ্রম বেশি", detail: "জ্ঞান, বুদ্ধি ও মানসিক শ্রমনির্ভর এসব পেশা সমাজের শিক্ষাপ্রতিষ্ঠান, স্বাস্থ্য ও প্রযুক্তির উন্নয়নে অবদান রাখে।" },
  { title: "ট্র্যাফিক ও সৎ বিক্রেতা", badge: "দেশের সেবা", detail: "ট্র্যাফিক পুলিশ যান চলাচল নিয়ন্ত্রণ করেন; দোকানদারের উচিত ন্যায্য মূল্যে ভালো পণ্য বিক্রি—সব শ্রমের লক্ষ্য দেশ সেবা।" },
];

const CH14_CHECKLIST = [
  { id: "c1", text: "রান্নার পর চুলা, দিয়াশলাই ও মশার কয়েলের আগুন সম্পূর্ণ নেভানো", tag: "অগ্নিকাণ্ড রোধ" },
  { id: "c2", text: "ঘূর্ণিঝড়ের ১০ নম্বর বিপদসংকেত শুনলে চুলা ও মেইন সুইচ বন্ধ করা", tag: "পূর্বপ্রস্তুতি" },
  { id: "c3", text: "জরুরি দলিলপত্র পানি-নিরোধক কৌটায় ও গবাদিপশু নিরাপদ স্থানে রাখা", tag: "সুরক্ষা" },
  { id: "c4", text: "শুকনো খাবার, বিশুদ্ধ পানি, টর্চ ও ওষুধ নিয়ে ঝড়ের আগেই আশ্রয়কেন্দ্রে যাওয়া", tag: "জরুরি ব্যাগ" },
];

export default function Class4Bgs2026VisualStage({
  deckId,
  slideId,
  deck,
  playChime,
  handleSpeak,
  isFullTheater = false,
}: DomainVisualStageProps) {
  const defaultTab: BgsStageTab =
    slideId === 2 ? "vocab" : slideId === 4 ? "dialogue" : "studio";

  const [tabOverride, setTabOverride] = useState<{ ctx: string; tab: BgsStageTab } | null>(null);
  const currentCtx = `${deckId}:${slideId}`;
  const activeTab: BgsStageTab =
    tabOverride && tabOverride.ctx === currentCtx ? tabOverride.tab : defaultTab;

  const [idx, setIdx] = useState(0);
  const [vocabIdx, setVocabIdx] = useState(0);
  // Ch13 weekly savings simulator state
  const [tiffinSaved, setTiffinSaved] = useState(true);
  const [noSpendDay, setNoSpendDay] = useState(true);
  const [bargainSaved, setBargainSaved] = useState(false);
  // Ch14 disaster readiness checklist
  const [checkedIds, setCheckedIds] = useState<string[]>(["c1", "c4"]);

  const vocabList = useMemo(() => deck.slides[1]?.content?.vocabulary || [], [deck.slides]);
  const dialogueList = useMemo(() => deck.slides[3]?.content?.dialogue || [], [deck.slides]);

  const selectTab = (tab: BgsStageTab) => {
    setTabOverride({ ctx: currentCtx, tab });
    playChime("click");
  };

  const renderGenericCardStudio = <T extends { [key: string]: string }>(
    items: T[],
    titleKey: keyof T,
    badgeKey: keyof T,
    detailKey: keyof T,
    accentClasses: string
  ) => {
    const active = items[idx % items.length];
    return (
      <div className="flex-1 flex flex-col justify-between gap-2.5">
        <div className={`grid ${items.length >= 5 ? "grid-cols-2 sm:grid-cols-3" : "grid-cols-2"} gap-1.5`}>
          {items.map((item, i) => (
            <button
              key={item[titleKey]}
              type="button"
              onClick={() => {
                setIdx(i);
                playChime("click");
                handleSpeak(`${item[titleKey]}। ${item[detailKey]}`);
              }}
              className={`p-2 rounded-xl border text-left cursor-pointer transition-all min-w-0 ${
                i === idx % items.length
                  ? `${accentClasses} text-white`
                  : "bg-white shadow-2xs border-slate-200 text-slate-700 hover:border-teal-500/50"
              }`}
            >
              <span className="text-[11px] font-bold block truncate">{item[titleKey]}</span>
              <span className="text-[10px] text-amber-900 block truncate">{item[badgeKey]}</span>
            </button>
          ))}
        </div>
        <div className="p-3.5 rounded-2xl bg-white/95 shadow-2xs border border-teal-500/30 space-y-1.5">
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0">
              <span className="text-[11px] font-bold text-amber-800 block truncate">{active[badgeKey]}</span>
              <h5 className="text-sm font-extrabold text-slate-900">{active[titleKey]}</h5>
            </div>
            <button
              type="button"
              onClick={() => handleSpeak(`${active[titleKey]}। ${active[detailKey]}`)}
              className="p-2 rounded-xl bg-teal-600 hover:bg-teal-500 text-white shrink-0 cursor-pointer"
              title="বিস্তারিত শুনুন"
            >
              <Volume2 className="w-4 h-4" />
            </button>
          </div>
          <p className="text-xs text-slate-800 leading-relaxed">{active[detailKey]}</p>
        </div>
      </div>
    );
  };

  const renderChapterStudio = () => {
    if (deckId.startsWith("c4-bgs-ch1-")) {
      return renderGenericCardStudio(CH1_ENV_ITEMS, "title", "badge", "detail", "bg-emerald-600 border-emerald-300");
    }
    if (deckId.startsWith("c4-bgs-ch2-")) {
      return renderGenericCardStudio(CH2_RELIGION_ITEMS, "title", "badge", "detail", "bg-violet-600 border-violet-300");
    }
    if (deckId.startsWith("c4-bgs-ch3-")) {
      return renderGenericCardStudio(CH3_EQUALITY_ITEMS, "title", "badge", "detail", "bg-rose-600 border-rose-300");
    }
    if (deckId.startsWith("c4-bgs-ch4-")) {
      return renderGenericCardStudio(CH4_ETHNIC_GROUPS, "name", "badge", "detail", "bg-teal-600 border-teal-300");
    }
    if (deckId.startsWith("c4-bgs-ch5-")) {
      return renderGenericCardStudio(CH5_HISTORY_TIMELINE, "title", "year", "detail", "bg-rose-700 border-rose-300");
    }
    if (deckId.startsWith("c4-bgs-ch6-")) {
      return renderGenericCardStudio(CH6_FESTIVALS, "title", "badge", "detail", "bg-amber-600 border-amber-300");
    }
    if (deckId.startsWith("c4-bgs-ch7-")) {
      return renderGenericCardStudio(CH7_ASIA_REGIONS, "region", "badge", "detail", "bg-sky-600 border-sky-300");
    }
    if (deckId.startsWith("c4-bgs-ch8-")) {
      return renderGenericCardStudio(CH8_RIGHTS, "title", "badge", "detail", "bg-indigo-600 border-indigo-300");
    }
    if (deckId.startsWith("c4-bgs-ch9-")) {
      return renderGenericCardStudio(CH9_VALUES, "title", "badge", "detail", "bg-emerald-600 border-emerald-300");
    }
    if (deckId.startsWith("c4-bgs-ch10-")) {
      return renderGenericCardStudio(CH10_GEOGRAPHY, "title", "badge", "detail", "bg-teal-600 border-teal-300");
    }
    if (deckId.startsWith("c4-bgs-ch11-")) {
      return renderGenericCardStudio(CH11_CENSUS_STATS, "title", "year", "detail", "bg-violet-600 border-violet-300");
    }
    if (deckId.startsWith("c4-bgs-ch12-")) {
      return renderGenericCardStudio(CH12_PROFESSIONS, "title", "badge", "detail", "bg-amber-600 border-amber-300");
    }
    if (deckId.startsWith("c4-bgs-ch13-")) {
      const weeklyTotal = (tiffinSaved ? 40 : 0) + (noSpendDay ? 30 : 0) + (bargainSaved ? 20 : 0);
      return (
        <div className="flex-1 flex flex-col justify-between gap-2.5">
          <div className="p-3 rounded-2xl bg-white/95 shadow-2xs border border-amber-500/30 space-y-2">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-bold text-amber-800">🏺 সাপ্তাহিক মাটির ব্যাংক সঞ্চয় হিসাব</span>
              <span className="px-2 py-0.5 rounded-full bg-emerald-600 text-[11px] font-extrabold text-white shrink-0">
                মোট ৳{toBnDigits(weeklyTotal)}/সপ্তাহ
              </span>
            </div>
            <div className="space-y-1.5">
              <button
                type="button"
                onClick={() => {
                  setTiffinSaved((v) => !v);
                  playChime("click");
                }}
                className={`w-full p-2 rounded-xl border text-left text-xs font-bold flex items-center justify-between cursor-pointer ${
                  tiffinSaved ? "bg-emerald-600/30 border-emerald-400 text-slate-900" : "bg-white shadow-2xs border-slate-200 text-slate-600"
                }`}
              >
                <span>{tiffinSaved ? "✅" : "⬜"} টিফিন ও উপহার থেকে সঞ্চয়</span>
                <span>+৳৪০</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setNoSpendDay((v) => !v);
                  playChime("click");
                }}
                className={`w-full p-2 rounded-xl border text-left text-xs font-bold flex items-center justify-between cursor-pointer ${
                  noSpendDay ? "bg-emerald-600/30 border-emerald-400 text-slate-900" : "bg-white shadow-2xs border-slate-200 text-slate-600"
                }`}
              >
                <span>{noSpendDay ? "✅" : "⬜"} সপ্তাহে ১টি ‘ব্যয়হীন দিন’ পালন</span>
                <span>+৳৩০</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setBargainSaved((v) => !v);
                  playChime("click");
                }}
                className={`w-full p-2 rounded-xl border text-left text-xs font-bold flex items-center justify-between cursor-pointer ${
                  bargainSaved ? "bg-emerald-600/30 border-emerald-400 text-slate-900" : "bg-white shadow-2xs border-slate-200 text-slate-600"
                }`}
              >
                <span>{bargainSaved ? "✅" : "⬜"} দোকানে দরদাম যাচাই ও চুলা-কল সাশ্রয়</span>
                <span>+৳২০</span>
              </button>
            </div>
            <p className="text-[11px] text-slate-800 bg-white/95 shadow-2xs p-2 rounded-xl border border-slate-200">
              মাসে প্রায় ৳{toBnDigits(weeklyTotal * 4)} সঞ্চয়! পুরানো কাপড়-খেলনা ফেলে না দিয়ে অন্যকে দেব এবং বোতলের পানি অপচয় করব না।
            </p>
          </div>
        </div>
      );
    }

    // Chapter 14: Disaster & 999 Readiness Checklist
    const checkedCount = checkedIds.length;
    const toggleItem = (id: string, text: string) => {
      setCheckedIds((prev) =>
        prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
      );
      playChime("click");
      handleSpeak(text);
    };

    return (
      <div className="flex-1 flex flex-col justify-between gap-2.5">
        <div className="p-3 rounded-2xl bg-white/95 shadow-2xs border border-rose-500/35 space-y-2">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-bold text-rose-700">🚨 ঘূর্ণিঝড় (১০ নং সংকেত) ও অগ্নিকাণ্ড প্রস্তুতি</span>
            <span className="px-2 py-0.5 rounded-full bg-rose-600 text-[11px] font-bold text-white shrink-0">
              হেল্পলাইন ৯৯৯ • {toBnDigits(checkedCount)}/{toBnDigits(CH14_CHECKLIST.length)}
            </span>
          </div>
          <div className="space-y-1.5">
            {CH14_CHECKLIST.map((item) => {
              const active = checkedIds.includes(item.id);
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => toggleItem(item.id, `${item.tag}: ${item.text}`)}
                  className={`w-full p-2 rounded-xl border text-left text-[11px] font-semibold flex items-start justify-between gap-2 cursor-pointer ${
                    active ? "bg-rose-600/25 border-rose-400 text-slate-900" : "bg-white shadow-2xs border-slate-200 text-slate-700"
                  }`}
                >
                  <span className="leading-snug">{active ? "✅" : "⬜"} {item.text}</span>
                  <span className="text-[10px] text-amber-800 shrink-0">{item.tag}</span>
                </button>
              );
            })}
          </div>
          <p className="text-[11px] text-amber-900 bg-white/95 shadow-2xs p-2 rounded-xl border border-slate-200">
            লবণাক্ততা বৃদ্ধিতে উপকূলে কৃষি উৎপাদন ব্যাহত হয়; বাসা ও বিদ্যালয়ে অগ্নিনির্বাপণ সামগ্রী প্রস্তুত রাখা জরুরি।
          </p>
        </div>
      </div>
    );
  };

  const activeWord = vocabList[vocabIdx % Math.max(1, vocabList.length)];

  return (
    <div
      className={`w-full h-full rounded-3xl vs-storybook-canvas border p-4 sm:p-5 flex flex-col justify-between text-slate-900 shadow-md select-none ${
        isFullTheater ? "min-h-[470px]" : "min-h-[380px]"
      }`}
    >
      {/* Top Banner */}
      <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-[var(--vs-border)]">
        <div className="flex items-center gap-2.5 min-w-0">
          <span className="w-10 h-10 rounded-2xl bg-teal-500/20 border border-teal-400/40 flex items-center justify-center text-lg shrink-0">
            {deck.thumbnailEmoji?.split(" ")[0] || "🌏"}
          </span>
          <div className="min-w-0">
            <span className="text-[11px] font-bold text-teal-800 block truncate">
              ৪র্থ শ্রেণি • বাংলাদেশ ও বিশ্বপরিচয় • NCTB ২০২৬
            </span>
            <h4 className="text-xs sm:text-sm font-bold text-slate-900 truncate">{deck.lesson}</h4>
          </div>
        </div>
        <span className="px-2.5 py-1 rounded-full bg-teal-600 text-white text-[11px] font-bold shrink-0">
          স্লাইড {toBnDigits(slideId)}/{toBnDigits(deck.slides.length)}
        </span>
      </div>

      {/* Tabs */}
      <div className="grid grid-cols-3 gap-1.5 my-2.5">
        <button
          type="button"
          onClick={() => selectTab("studio")}
          className={`px-2 py-1.5 rounded-xl text-[11px] font-bold border inline-flex items-center justify-center gap-1 cursor-pointer truncate ${
            activeTab === "studio"
              ? "bg-teal-600 border-teal-400 text-white"
              : "bg-white shadow-2xs border-slate-200 text-slate-700"
          }`}
        >
          <Globe2 className="w-3.5 h-3.5 shrink-0" />
          <span className="truncate">সমাজ ও মানচিত্র ল্যাব</span>
        </button>

        <button
          type="button"
          onClick={() => selectTab("vocab")}
          className={`px-2 py-1.5 rounded-xl text-[11px] font-bold border inline-flex items-center justify-center gap-1 cursor-pointer truncate ${
            activeTab === "vocab"
              ? "bg-emerald-600 border-emerald-400 text-white"
              : "bg-white shadow-2xs border-slate-200 text-slate-700"
          }`}
        >
          <BookOpen className="w-3.5 h-3.5 shrink-0" />
          <span className="truncate">মূল পরিভাষা</span>
        </button>

        <button
          type="button"
          onClick={() => selectTab("dialogue")}
          className={`px-2 py-1.5 rounded-xl text-[11px] font-bold border inline-flex items-center justify-center gap-1 cursor-pointer truncate ${
            activeTab === "dialogue"
              ? "bg-violet-600 border-violet-400 text-white"
              : "bg-white shadow-2xs border-slate-200 text-slate-700"
          }`}
        >
          <MessageSquare className="w-3.5 h-3.5 shrink-0" />
          <span className="truncate">সংলাপ ও মূল্যবোধ</span>
        </button>
      </div>

      {/* Main Content */}
      {activeTab === "studio" && renderChapterStudio()}

      {activeTab === "vocab" && (
        <div className="flex-1 flex flex-col justify-between gap-2.5">
          {vocabList.length > 0 && (
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
              {vocabList.map((w, i) => (
                <button
                  key={w.word}
                  type="button"
                  onClick={() => {
                    setVocabIdx(i);
                    playChime("click");
                    handleSpeak(`${w.word}। ${w.meaning}`);
                  }}
                  className={`p-2 rounded-xl border text-left cursor-pointer min-w-0 ${
                    i === vocabIdx % vocabList.length
                      ? "bg-emerald-500/25 border-emerald-400 text-slate-900"
                      : "bg-white shadow-2xs border-slate-200 text-slate-700"
                  }`}
                >
                  <span className="text-sm mr-1">{w.icon || "🌏"}</span>
                  <span className="text-xs font-bold block truncate">{w.word}</span>
                </button>
              ))}
            </div>
          )}
          {activeWord && (
            <div className="p-3.5 rounded-2xl bg-white/95 shadow-2xs border border-emerald-500/30 space-y-1.5">
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <span className="text-base font-extrabold text-slate-900">
                    {activeWord.icon} {activeWord.word}
                  </span>
                  <p className="text-[11px] text-[#006A4E]">
                    শব্দাংশ: {activeWord.syllables.join(" + ")} • {activeWord.partOfSpeech}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => handleSpeak(`${activeWord.word}। ${activeWord.meaning}। ${activeWord.example}`)}
                  className="p-2 rounded-xl bg-emerald-600 text-white shrink-0 cursor-pointer"
                >
                  <Volume2 className="w-4 h-4" />
                </button>
              </div>
              <p className="text-xs font-semibold text-slate-900">অর্থ: {activeWord.meaning}</p>
              <p className="text-xs text-slate-700 bg-white shadow-2xs px-2.5 py-1.5 rounded-lg border border-slate-200">
                উদাহরণ: {activeWord.example}
              </p>
            </div>
          )}
        </div>
      )}

      {activeTab === "dialogue" && (
        <div className="flex-1 flex flex-col justify-between gap-2">
          <div className="space-y-1.5 max-h-[195px] overflow-y-auto pr-1">
            {dialogueList.map((line, i) => (
              <div
                key={`${line.speaker}-${i}`}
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
                  onClick={() => handleSpeak(`${line.speaker}: ${line.text}`)}
                  className="p-1.5 rounded-lg bg-violet-600 text-white shrink-0 cursor-pointer"
                >
                  <Volume2 className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>
          <div className="p-2.5 rounded-xl bg-white/95 shadow-2xs border border-slate-200 text-[11px] text-teal-900">
            <strong>নাগরিক শিক্ষা:</strong> {deck.slides[0]?.teacherNotes || deck.topic}
          </div>
        </div>
      )}

      {/* Footer */}
      <div className="pt-2 mt-2 border-t border-[var(--vs-border)] flex items-center justify-between text-[11px] text-slate-600">
        <span className="truncate">{deck.unit}</span>
        <span className="text-teal-400 font-bold shrink-0">২০ নম্বরের ওয়ার্কশিট যুক্ত</span>
      </div>
    </div>
  );
}
