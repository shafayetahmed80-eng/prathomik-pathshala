"use client";

import { useMemo, useState } from "react";
import { BookOpen, Globe2, MessageSquare, Volume2 } from "lucide-react";
import { toBnDigits } from "@/utils/bnDigits";
import type { DomainVisualStageProps } from "./BanglaSahityaVisualStage";

type BgsStageTab = "studio" | "vocab" | "dialogue";

const CH1_CLIMATE_ITEMS = [
  { title: "জীবাশ্ম জ্বালানি ➔ CO₂", icon: "⛽", detail: "প্রাকৃতিক গ্যাস, ডিজেল ও কয়লা অতিব্যবহারে বায়ুতে কার্বন-ডাই-অক্সাইড বেড়ে তাপমাত্রা ধীরে ধীরে বাড়ছে।" },
  { title: "ভূগর্ভস্থ পানির স্তর হ্রাস", icon: "💧", detail: "মাটির নিচের পানির স্তর নেমে যাওয়ায় কৃষিকাজে সেচের পানি পাওয়া যাচ্ছে না।" },
  { title: "সমুদ্রপৃষ্ঠ ও লবণাক্ততা", icon: "🌊", detail: "বরফ গলে সমুদ্রের উচ্চতা বাড়ছে; উপকূল ডোবা ও ফসলি জমিতে লবণাক্ততা দেখা দিচ্ছে।" },
  { title: "কংক্রিট ব্লক ও প্লাস্টিক কম", icon: "🧱", detail: "কংক্রিট ব্লকের ব্যবহার পরিবেশের ক্ষতি কমায়; পাশাপাশি প্লাস্টিক কমানো ও সৌরশক্তি ব্যবহার জরুরি।" },
];

const CH2_INCLUSION_ITEMS = [
  { title: "দৃষ্টি প্রতিবন্ধিতা", icon: "👁️", detail: "দেখতে অসুবিধা হয়; বই বা বোর্ডের লেখা পড়িয়ে দিয়ে সাহায্য করা যায়।" },
  { title: "শ্রবণ প্রতিবন্ধিতা", icon: "🦻", detail: "শুনতে অসুবিধা হয়; ধীরে ও স্পষ্ট কথা বলা এবং সামনের সারিতে বসতে দেওয়া উচিত।" },
  { title: "বাক প্রতিবন্ধিতা", icon: "💬", detail: "কথা বলায় অসুবিধা; ধৈর্য ধরে ইশারা, অঙ্গভঙ্গি ও লিখে ভাব বিনিময়ে সাহায্য করতে হয়।" },
  { title: "বুদ্ধি ও অটিস্টিক", icon: "🧩", detail: "অটিস্টিক শিশু একই কাজ বারবার করে; বন্ধু হয়ে পাশে দাঁড়ালে সবার নিরাপত্তাবোধ বাড়ে।" },
];

const CH3_ETHNIC_GROUPS = [
  { name: "গারো", society: "মাতৃতান্ত্রিক", festival: "ওয়ানগালা", detail: "জেলা: ময়মনসিংহ-শেরপুর-নেত্রকোণা-টাঙ্গাইল; ভাষা: আচিক; বাড়ি: নকমান্দি; পোশাক: দকমান্দা-দকসারি।" },
  { name: "খাসি", society: "মাতৃতান্ত্রিক", festival: "নং ক্রেম", detail: "সিলেট অঞ্চলে বসবাস; ভাষা: মনখেমে; প্রধান ঐতিহ্যবাহী উৎসব: নং ক্রেম।" },
  { name: "ওঁরাও", society: "পিতৃতান্ত্রিক", festival: "কারাম", detail: "রাজশাহী-দিনাজপুর অঞ্চল; ভাষা: কুড়ুখ ও সাদরি; খাবার: ভাত-মাছ-সবজি; উৎসব: কারাম।" },
  { name: "ম্রো", society: "পিতৃতান্ত্রিক", festival: "চাংক্রান", detail: "বান্দরবান জেলায় বসবাস; জীবিকা: জুম চাষ; ভাষা: ম্রো, ধর্ম: ক্রামা; উৎসব: চাংক্রান।" },
  { name: "সাঁওতাল", society: "পিতৃতান্ত্রিক", festival: "সোহরাই", detail: "দিনাজপুর-রাজশাহী; ভাষা: সাঁওতালি; নারীর পোশাক: পানচি ও পারহাট; উৎসব: সোহরাই।" },
];

const CH4_LEADERS = [
  { name: "শেরে বাংলা এ কে ফজলুল হক", title: "প্রথম নির্বাচিত প্রধানমন্ত্রী", detail: "অবিভক্ত বাংলার প্রথম নির্বাচিত প্রধানমন্ত্রী। কৃষকদের ঋণমুক্তিতে ঋণ সালিশি বোর্ড গঠন করেন।" },
  { name: "মওলানা ভাসানী", title: "মজলুম জননেতা", detail: "কৃষক-শ্রমিক মেহনতি মানুষের পক্ষে আজীবন সংগ্রাম ও ১৯৫৭ সালে ঐতিহাসিক কাগমারী সম্মেলন আয়োজন করেন।" },
  { name: "হোসেন শহীদ সোহরাওয়ার্দী", title: "গণতন্ত্রের পথিকৃৎ", detail: "বাংলাদেশের অন্যতম প্রধান দল আওয়ামী লীগ গঠনে প্রধান ভূমিকা পালন ও গণতান্ত্রিক সংগ্রাম করেন।" },
  { name: "শেখ মুজিবুর রহমান", title: "বঙ্গবন্ধু", detail: "বাঙালির স্বাধিকার (৬ দফা), ৭ই মার্চের ভাষণ ও ১৯৭১-এর মুক্তিযুদ্ধের মহান নেতৃত্ব দেন।" },
];

const CH5_1971_TIMELINE = [
  { date: "২৫ মার্চ", event: "কালরাত (অপারেশন সার্চলাইট)", desc: "নিরস্ত্র বাঙালির ওপর গণহত্যা শুরুর কলঙ্কিত রাত—২৬শে মার্চ স্বাধীনতার ঘোষণা।" },
  { date: "১০–১৭ এপ্রিল", event: "মুজিবনগর সরকার", desc: "১০ই এপ্রিল প্রথম সরকার গঠন ও ১৭ই এপ্রিল মেহেরপুরে মুজিবনগর সরকারের শপথ গ্রহণ।" },
  { date: "১১ সেক্টর", event: "মুক্তিবাহিনী ও সাধারণ মানুষ", desc: "ছাত্র-কৃষক-পুলিশ-সৈনিক মিলে ১১ সেক্টরে যুদ্ধ; নারী মুক্তিযোদ্ধা তারামন বিবি ও সেতারা বেগম (বীরপ্রতীক)।" },
  { date: "১৫ আগস্ট", event: "অপারেশন জ্যাকপট", desc: "নৌবাহিনীর নৌ-কমান্ডো বাহিনীর দুঃসাহসিক সামুদ্রিক অভিযান।" },
  { date: "১৬ ডিসেম্বর", event: "চূড়ান্ত বিজয় দিবস", desc: "যৌথ বাহিনীর কাছে পাকিস্তানি বাহিনীর আত্মসমর্পণ; ৪ খেতাব: বীরশ্রেষ্ঠ, বীরউত্তম, বীরবিক্রম, বীরপ্রতীক।" },
];

const CH6_HERITAGE_SITES = [
  { place: "মহাস্থানগড়", dist: "বগুড়া", fact: "করতোয়া নদীর তীরে অবস্থিত বাংলার সুপ্রাচীন নগর ধ্বংসাবশেষ।" },
  { place: "উয়ারী-বটেশ্বর", dist: "নরসিংদী", fact: "প্রাচীন সমুদ্র বাণিজ্যের সাথে সম্পর্কিত; রৌপ্যমুদ্রা, পাথরের পুঁতি ও রোলেটেড মৃৎপাত্র মিলেছে।" },
  { place: "পাহাড়পুর", dist: "নওগাঁ", fact: "বিশাল প্রাচীন বৌদ্ধ বিহার ও পোড়ামাটির ফলকচিত্রের জন্য বিখ্যাত।" },
  { place: "ময়নামতি", dist: "কুমিল্লা", fact: "শালবন বিহার ও প্রাচীন বৌদ্ধ সভ্যতার অমূল্য নিদর্শন।" },
  { place: "পানামনগর (সোনারগাঁও)", dist: "নারায়ণগঞ্জ", fact: "মুসলিম সুলতানদের রাজধানী সোনারগাঁওয়ে সুতি-মসলিন বাণিজ্যে গড়ে ওঠা ঐতিহাসিক নগর।" },
  { place: "লালবাগ কেল্লা", dist: "ঢাকা", fact: "মোগল আমলের দুর্গ—যার প্রথম নাম ছিল 'কেল্লা আওরঙ্গবাদ'। দেয়ালে লেখা ও ময়লা ফেলা নিষেধ!" },
];

const CH7_SOUTH_ASIA = [
  { country: "বাংলাদেশ", lang: "বাংলা", extra: "ভাত-মাছ, শাড়ি-পাঞ্জাবি ও নতুন ধানের নবান্ন উৎসব; সীমান্তে ভারত ও মিয়ানমার।" },
  { country: "ভুটান ও নেপাল", lang: "জোংখা ও নেপালি", extra: "ভুটানের রাষ্ট্রভাষা জোংখা; নেপালে ডাল-ভাত প্রধান খাবার ও বড়ো উৎসব দশইঁ।" },
  { country: "ভারত ও পাকিস্তান", lang: "হিন্দি ও উর্দু", extra: "উভয়ের সাথে ভাত-রুটি খাবার, শাড়ি-সালোয়ার-কামিজ পোশাক ও উৎসবে দারুণ মিল।" },
  { country: "শ্রীলঙ্কা, মালদ্বীপ, আফগান", lang: "সিংহলি, ধিবেহি, পশতু", extra: "মালদ্বীপের প্রধান উৎসব ঈদ; শ্রীলঙ্কায় ভেসাক পোয়া ও নারিকেল দুধে কিরিবাথ; আফগানে ফেরন পোশাক।" },
];

const CH8_ORGS = [
  { name: "সার্ক (SAARC)", hq: "কাঠমান্ডু", member: "প্রতিষ্ঠাকালীন ৭টি (বর্তমানে ৮টি)", work: "দক্ষিণ এশীয় সহযোগিতা ও একে অপরের সার্বভৌমত্বের প্রতি শ্রদ্ধা।" },
  { name: "ওআইসি (OIC)", hq: "জেদ্দা", member: "সদস্যপদ: ১৯৭৪ সালের ফেব্রুয়ারি", work: "মুসলিম দেশগুলোর সহযোগিতা, সংখ্যালঘু মুসলিম রক্ষা ও বর্ণবাদ নির্মূল।" },
  { name: "জাতিসংঘ (UN)", hq: "নিউইয়র্ক", member: "১৭ সেপ্টেম্বর ১৯৭৪ (১৩৬তম)", work: "বিশ্বশান্তি ও নিরাপত্তা প্রতিষ্ঠা এবং সকল মানুষের মানবিক অধিকার রক্ষা।" },
];

const CH9_RIGHTS = [
  { title: "রাজনৈতিক অধিকার", badge: "১৮ বছরে ভোট", desc: "ভোট প্রদান নাগরিকের রাজনৈতিক অধিকার—১৮ বছর বয়সে সব নাগরিক ভোটাধিকার পায়।" },
  { title: "নাগরিক ও মানবাধিকার", badge: "মর্যাদা ও মত", desc: "স্বাধীনভাবে মত প্রকাশ করা নাগরিক অধিকার ও সবার মর্যাদা পাওয়া মানবাধিকার।" },
  { title: "বুলিং প্রতিরোধ", badge: "দলগত সুরক্ষা", desc: "দলীয় কাজে বাধা বা উপহাস বুলিংয়ের উদাহরণ—সবাই মিলে তা প্রতিরোধ করতে হবে।" },
  { title: "বাল্যবিবাহ ও মোবাইল আসক্তি", badge: "সৃজনশীল কাজ", desc: "সৃজনশীল কর্মকাণ্ড মানসিক স্বাস্থ্য বাড়ায়; শিক্ষা নিশ্চিত করে বাল্যবিবাহ রোধ করতে হয়।" },
];

const CH11_TRANSPORT = [
  { mode: "সড়কপথ (বাস-ট্রাক)", tag: "সর্বাধিক ব্যবহৃত", info: "দেশে সবচেয়ে বেশি ব্যবহৃত মাধ্যম; ঢাকা–ময়মনসিংহ যেতে সড়ক ও রেল সহজ পথ।" },
  { mode: "নৌপথ (লঞ্চ-জাহাজ)", tag: "সবচেয়ে কম ব্যয়", info: "ভারী পণ্য পরিবহণে ব্যয় সবচেয়ে কম; চট্টগ্রাম, মোংলা ও পায়রা আমাদের সমুদ্রবন্দর।" },
  { mode: "আকাশপথ (বিমানবন্দর)", tag: "দ্রুততম যোগাযোগ", info: "আন্তর্জাতিক: শাহজালাল, শাহ আমানত ও ওসমানী; অভ্যন্তরীণ: কক্সবাজার, যশোর, রাজশাহী, বরিশাল।" },
  { mode: "জিপিএস (GPS)", tag: "আধুনিক প্রযুক্তি", info: "মানচিত্রে নির্ভুল অবস্থান, হাসপাতাল-স্টেশন ও রুট নির্ণয়ে ব্যবহৃত আধুনিক প্রযুক্তি।" },
];

const CH12_FORESTS = [
  { type: "ক্রান্তীয় চিরসবুজ বন", loc: "চট্টগ্রাম ও সিলেট", desc: "সারা বছর সব সময় গাছে সবুজ পাতা থাকে—যেমন কাপ্তাই ও পার্বত্য চট্টগ্রামের বন।" },
  { type: "পাতাঝরা (শাল) বন", loc: "গাজীপুর ও মধুপুর", desc: "শীতকালে পাতা ঝরে যায় এবং বসন্তে নতুন পাতা গজায়।" },
  { type: "সুন্দরবন ও রাতারগুল", loc: "খুলনা ও সিলেট", desc: "সুন্দরবনে শ্বাসমূল ও ঠেসমূল জন্মে; আর মিঠা পানির জলাবন দেখতে সিলেটের রাতারগুলে যেতে হয়!" },
  { type: "কুয়াকাটা ও কক্সবাজার", loc: "প্রাকৃতিক পর্যটন", desc: "কুয়াকাটায় একই স্থান থেকে সূর্যোদয় ও সূর্যাস্ত দেখা যায়; পর্যটনে কর্মসংস্থান ও অর্থনীতি বাড়ে!" },
];

const CH13_RESOURCES = [
  { cat: "খনিজ সম্পদ", examples: "প্রাকৃতিক গ্যাস, কয়লা", detail: "রান্না-সার-বিদ্যুতে গ্যাস ও কম খরচে বিদ্যুতে কয়লা; সিলেট, হবিগঞ্জ, তিতাস, বাখরাবাদ ও ভোলায় গ্যাসক্ষেত্র।" },
  { cat: "বনজ সম্পদ", examples: "মোম, মধু, সুন্দরী, কাঠ", detail: "আসবাবের কাঠ ও মোম-মধু-সুন্দরী সবই বনজ সম্পদ যা পরিবেশ বাঁচায়।" },
  { cat: "পানি সম্পদ", examples: "নদী-খাল-বৃষ্টি", detail: "কৃষিজমিতে সেচ, মৎস্য চাষ, নৌচলাচল ও বিদ্যুৎ উৎপাদনে নদীর পানি অপরিহার্য।" },
  { cat: "সমুদ্র সম্পদ", examples: "লবণ, সামুদ্রিক মাছ", detail: "লবণ ও মাছ বাংলাদেশের গুরুত্বপূর্ণ সামুদ্রিক সম্পদ; সঠিক উপায়ে আহরণ করা সর্বোত্তম।" },
];

const CH14_HUMAN_CAPITAL = [
  { edu: "কারিগরি শিক্ষা", job: "ইলেকট্রিশিয়ান ও প্রকৌশলী", impact: "যন্ত্রপাতি চালনা ও অধিক বৈদেশিক মুদ্রা অর্জনে দক্ষ জনবল গড়ে তোলে।" },
  { edu: "কৃষি শিক্ষা", job: "কৃষিবিজ্ঞানী", impact: "উন্নত বীজ ও আধুনিক চাষাবাদে দেশের খাদ্যনিরাপত্তা নিশ্চিত করে।" },
  { edu: "বৃত্তিমূলক শিক্ষা", job: "পোল্ট্রি খামারি ও মৎস্য চাষি", impact: "হাতে-কলমে কাজের মাধ্যমে স্বাবলম্বী কর্মসংস্থান সৃষ্টি করে।" },
  { edu: "সাধারণ ও স্বাস্থ্য শিক্ষা", job: "শিক্ষক, অফিস কর্মী ও নার্স", impact: "বিনিয়োগ বৃদ্ধিতে কর্মসংস্থান বাড়ায় এবং সুস্থ শিক্ষিত জাতি গড়ে তোলে।" },
];

const CH16_DISASTER = [
  { code: "বজ্রপাত সুরক্ষা", num: "পাকা ঘর", desc: "খোলা মাঠ বা বড়ো গাছের নিচে না দাঁড়িয়ে দ্রুত পাকা ঘরের ভেতরে আশ্রয় নেওয়া সবচেয়ে নিরাপদ।" },
  { code: "দুর্যোগ পূর্বাভাস", num: "১০৯০", desc: "জলোচ্ছ্বাস বা ঘূর্ণিঝড়ের আগাম সতর্কবার্তা জানার টোল-ফ্রি সরকারি নম্বর ১০৯০।" },
  { code: "জাতীয় জরুরি সেবা", num: "৯৯৯", desc: "উদ্ধার, পুলিশ ও ফায়ার সার্ভিসের জরুরি সহায়তায় কল নম্বর ৯৯৯।" },
  { code: "অ্যাম্বুলেন্স ও প্রস্তুতি", num: "১৬১৬৩", desc: "শুকনো খাবার, বিশুদ্ধ পানি নিয়ে আশ্রয়কেন্দ্রে যাওয়া ও জরুরি অ্যাম্বুলেন্স সহায়তায় ১৬১৬৩।" },
];

export default function Class5Bgs2026VisualStage({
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
  // Ch 10 classroom vote simulator state
  const [votes, setVotes] = useState<[number, number, number]>([6, 4, 2]);
  // Ch 15 budget & banking toggle
  const [includeExtraPen, setIncludeExtraPen] = useState(false);
  const [bankDocMode, setBankDocMode] = useState<"slip" | "cheque">("slip");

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
              className={`p-2 rounded-xl border text-left cursor-pointer transition-all ${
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
            <div>
              <span className="text-[11px] font-bold text-amber-800 block">{active[badgeKey]}</span>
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
    if (deckId === "c5-bgs-ch1-jolobayu-poriborton") {
      return renderGenericCardStudio(CH1_CLIMATE_ITEMS, "title", "icon", "detail", "bg-teal-600 border-teal-300");
    }
    if (deckId === "c5-bgs-ch2-amra-manush") {
      return renderGenericCardStudio(CH2_INCLUSION_ITEMS, "title", "icon", "detail", "bg-violet-600 border-violet-300");
    }
    if (deckId === "c5-bgs-ch3-khudro-nrigoshthi") {
      const active = CH3_ETHNIC_GROUPS[idx % CH3_ETHNIC_GROUPS.length];
      return (
        <div className="flex-1 flex flex-col justify-between gap-2.5">
          <div className="grid grid-cols-2 xs:grid-cols-3 sm:grid-cols-5 gap-1.5">
            {CH3_ETHNIC_GROUPS.map((g, i) => (
              <button
                key={g.name}
                type="button"
                onClick={() => {
                  setIdx(i);
                  playChime("click");
                  handleSpeak(`${g.name}। উৎসব ${g.festival}। ${g.detail}`);
                }}
                className={`p-1.5 rounded-xl border text-center cursor-pointer ${
                  i === idx % CH3_ETHNIC_GROUPS.length
                    ? "bg-emerald-600 border-emerald-300 text-white"
                    : "bg-white shadow-2xs border-slate-200 text-slate-700"
                }`}
              >
                <span className="text-xs font-bold block">{g.name}</span>
                <span className="text-[9px] text-amber-900 block truncate">{g.festival}</span>
              </button>
            ))}
          </div>
          <div className="p-3.5 rounded-2xl bg-white/95 shadow-2xs border border-emerald-500/30 space-y-1.5">
            <div className="flex items-center justify-between gap-2">
              <div>
                <span className="text-[11px] font-bold text-amber-800">
                  সমাজ: {active.society} • প্রধান উৎসব: {active.festival}
                </span>
                <h5 className="text-sm font-extrabold text-slate-900">{active.name} জনগোষ্ঠী</h5>
              </div>
              <button
                type="button"
                onClick={() => handleSpeak(`${active.name}। ${active.detail}`)}
                className="p-2 rounded-xl bg-emerald-600 text-white cursor-pointer"
              >
                <Volume2 className="w-4 h-4" />
              </button>
            </div>
            <p className="text-xs text-slate-800 leading-relaxed">{active.detail}</p>
          </div>
        </div>
      );
    }
    if (deckId === "c5-bgs-ch4-amader-smoronio-neta") {
      return renderGenericCardStudio(CH4_LEADERS, "name", "title", "detail", "bg-amber-600 border-amber-300");
    }
    if (deckId === "c5-bgs-ch5-amader-muktijuddho") {
      const active = CH5_1971_TIMELINE[idx % CH5_1971_TIMELINE.length];
      return (
        <div className="flex-1 flex flex-col justify-between gap-2">
          <div className="grid grid-cols-2 xs:grid-cols-3 sm:grid-cols-5 gap-1.5">
            {CH5_1971_TIMELINE.map((t, i) => (
              <button
                key={t.date}
                type="button"
                onClick={() => {
                  setIdx(i);
                  playChime("click");
                  handleSpeak(`${t.date}। ${t.event}। ${t.desc}`);
                }}
                className={`p-1.5 rounded-xl border text-center cursor-pointer ${
                  i === idx % CH5_1971_TIMELINE.length
                    ? "bg-rose-600 border-rose-300 text-white"
                    : "bg-white shadow-2xs border-slate-200 text-slate-700"
                }`}
              >
                <span className="text-[10px] font-extrabold block truncate">{t.date}</span>
              </button>
            ))}
          </div>
          <div className="p-3 rounded-2xl bg-white/95 shadow-2xs border border-emerald-500/30 flex items-center gap-3">
            <svg viewBox="0 0 90 56" className="w-20 h-14 shrink-0" role="img" aria-label="বাংলাদেশের জাতীয় পতাকা">
              <rect x="2" y="2" width="86" height="52" rx="6" fill="#006A4E" stroke="#34d399" strokeWidth="1.5" />
              <circle cx="40" cy="28" r="14" fill="#F42A41" />
            </svg>
            <div className="min-w-0 space-y-1">
              <span className="text-[11px] font-bold text-rose-700 block">{active.date} — {active.event}</span>
              <p className="text-xs text-slate-800 leading-relaxed">{active.desc}</p>
            </div>
          </div>
        </div>
      );
    }
    if (deckId === "c5-bgs-ch6-oitihashik-sthan-o-nidorshon") {
      return renderGenericCardStudio(CH6_HERITAGE_SITES, "place", "dist", "fact", "bg-amber-600 border-amber-300");
    }
    if (deckId === "c5-bgs-ch7-dakkhin-eshiar-sangskritik-boichitro") {
      return renderGenericCardStudio(CH7_SOUTH_ASIA, "country", "lang", "extra", "bg-sky-600 border-sky-300");
    }
    if (deckId === "c5-bgs-ch8-ancholik-o-antoriatik-songstha") {
      const active = CH8_ORGS[idx % CH8_ORGS.length];
      return (
        <div className="flex-1 flex flex-col justify-between gap-2.5">
          <div className="grid grid-cols-3 gap-1.5">
            {CH8_ORGS.map((org, i) => (
              <button
                key={org.name}
                type="button"
                onClick={() => {
                  setIdx(i);
                  playChime("click");
                  handleSpeak(`${org.name}। সদরদপ্তর ${org.hq}। ${org.work}`);
                }}
                className={`p-2 rounded-xl border text-center cursor-pointer ${
                  i === idx % CH8_ORGS.length
                    ? "bg-indigo-600 border-indigo-300 text-white"
                    : "bg-white shadow-2xs border-slate-200 text-slate-700"
                }`}
              >
                <span className="text-xs font-extrabold block truncate">{org.name}</span>
                <span className="text-[10px] text-amber-900">{org.hq}</span>
              </button>
            ))}
          </div>
          <div className="p-3.5 rounded-2xl bg-white/95 shadow-2xs border border-indigo-500/30 space-y-1.5">
            <div className="flex items-center justify-between gap-2">
              <div>
                <span className="text-[11px] font-bold text-amber-800">{active.member}</span>
                <h5 className="text-sm font-extrabold text-slate-900">{active.name} • সদরদপ্তর: {active.hq}</h5>
              </div>
              <button
                type="button"
                onClick={() => handleSpeak(active.work)}
                className="p-2 rounded-xl bg-indigo-600 text-white cursor-pointer"
              >
                <Volume2 className="w-4 h-4" />
              </button>
            </div>
            <p className="text-xs text-slate-800">{active.work}</p>
          </div>
        </div>
      );
    }
    if (deckId === "c5-bgs-ch9-odhikar-o-kortobbo") {
      return renderGenericCardStudio(CH9_RIGHTS, "title", "badge", "desc", "bg-sky-600 border-sky-300");
    }
    if (deckId === "c5-bgs-ch10-noitik-o-samajik-achoron") {
      const total = votes[0] + votes[1] + votes[2];
      const candidates = [
        { name: "প্রার্থী ক (তুলি)", count: votes[0] },
        { name: "প্রার্থী খ (রাফি)", count: votes[1] },
        { name: "প্রার্থী গ (নাবিল)", count: votes[2] },
      ];
      const castVote = (cIdx: 0 | 1 | 2) => {
        setVotes((prev) => {
          const next: [number, number, number] = [...prev] as [number, number, number];
          next[cIdx] += 1;
          return next;
        });
        playChime("correct");
        handleSpeak(`${candidates[cIdx].name}-কে গণতান্ত্রিক ভোট দেওয়া হয়েছে!`);
      };
      return (
        <div className="flex-1 flex flex-col justify-between gap-2">
          <div className="flex items-center justify-between text-xs font-bold text-[#006A4E]">
            <span>🗳️ শ্রেণিনেতা গণতান্ত্রিক ভোট সিমুলেটর</span>
            <span>মোট ভোট: {toBnDigits(total)}</span>
          </div>
          <div className="space-y-1.5">
            {candidates.map((c, cIdx) => {
              const pct = Math.round((c.count / Math.max(1, total)) * 100);
              return (
                <div key={c.name} className="p-2 rounded-xl bg-white/95 shadow-2xs border border-slate-200 space-y-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold text-slate-900">{c.name} — {toBnDigits(c.count)} ভোট</span>
                    <button
                      type="button"
                      onClick={() => castVote(cIdx as 0 | 1 | 2)}
                      className="px-2.5 py-0.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-[11px] font-bold cursor-pointer"
                    >
                      + ভোট দাও
                    </button>
                  </div>
                  <div className="w-full h-2.5 rounded-full bg-white shadow-2xs overflow-hidden">
                    <div className="h-full bg-emerald-400 transition-all duration-300" style={{ width: `${pct}%` }} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      );
    }
    if (deckId === "c5-bgs-ch11-bangladesher-jogajog-manchitro") {
      return renderGenericCardStudio(CH11_TRANSPORT, "mode", "tag", "info", "bg-cyan-600 border-cyan-300");
    }
    if (deckId === "c5-bgs-ch12-bonobhumi-o-porjoton") {
      return renderGenericCardStudio(CH12_FORESTS, "type", "loc", "desc", "bg-emerald-600 border-emerald-300");
    }
    if (deckId === "c5-bgs-ch13-prakritik-sompod") {
      return renderGenericCardStudio(CH13_RESOURCES, "cat", "examples", "detail", "bg-teal-600 border-teal-300");
    }
    if (deckId === "c5-bgs-ch14-jonoshongkha-o-jonoshompod") {
      return renderGenericCardStudio(CH14_HUMAN_CAPITAL, "edu", "job", "impact", "bg-cyan-600 border-cyan-300");
    }
    if (deckId === "c5-bgs-ch15-byaktigoto-budget-o-bank") {
      const expense = includeExtraPen ? 150 : 135;
      const savings = 170 - expense;
      return (
        <div className="flex-1 flex flex-col justify-between gap-2">
          <div className="flex items-center justify-between gap-2 flex-wrap">
            <span className="text-xs font-bold text-[#006A4E]">📒 ব্যক্তিগত বাজেট (আয় ১৭০ টাকা)</span>
            <button
              type="button"
              onClick={() => {
                setBankDocMode((m) => (m === "slip" ? "cheque" : "slip"));
                playChime("click");
              }}
              className="px-2.5 py-1 rounded-lg bg-amber-600/80 text-slate-900 text-[11px] font-bold cursor-pointer"
            >
              {bankDocMode === "slip" ? "🧾 জমা: স্লিপ লাগে (চেক দেখো)" : "💳 তোলা: চেক লাগে (জমা দেখো)"}
            </button>
          </div>
          <div className="p-3 rounded-2xl bg-white/95 shadow-2xs border border-emerald-500/30 space-y-2">
            <div className="grid grid-cols-3 gap-1.5 text-center">
              <div className="p-2 rounded-xl bg-white shadow-2xs border border-slate-200">
                <span className="text-[10px] text-slate-600 block">মোট আয়</span>
                <span className="text-sm font-extrabold text-sky-800">{toBnDigits(170)}৳</span>
              </div>
              <div className="p-2 rounded-xl bg-white shadow-2xs border border-slate-200">
                <span className="text-[10px] text-slate-600 block">মোট ব্যয়</span>
                <span className="text-sm font-extrabold text-rose-700">{toBnDigits(expense)}৳</span>
              </div>
              <div className="p-2 rounded-xl bg-emerald-50 border border-emerald-500/50">
                <span className="text-[10px] text-[#006A4E] block">উদ্বৃত্ত সঞ্চয়</span>
                <span className="text-sm font-extrabold text-emerald-900">{toBnDigits(savings)}৳</span>
              </div>
            </div>
            <button
              type="button"
              onClick={() => {
                setIncludeExtraPen((p) => !p);
                playChime("click");
                handleSpeak(`মোট আয় ১৭০ টাকা, ব্যয় ${expense} টাকা হলে সঞ্চয় হবে ${savings} টাকা`);
              }}
              className="w-full py-1.5 px-3 rounded-xl bg-teal-600 hover:bg-teal-500 text-white text-xs font-bold cursor-pointer"
            >
              {includeExtraPen ? "খাতা-কলম ১৫৳ শখ বাদ দাও (সঞ্চয় ৩৫৳)" : "+ ১৫৳ বাড়তি খরচ যোগ করে দেখো (সঞ্চয় কমে)"}
            </button>
          </div>
        </div>
      );
    }

    // Ch 16: জরুরি পরিস্থিতি
    const activeEmerg = CH16_DISASTER[idx % CH16_DISASTER.length];
    return (
      <div className="flex-1 flex flex-col justify-between gap-2.5">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
          {CH16_DISASTER.map((item, i) => (
            <button
              key={item.code}
              type="button"
              onClick={() => {
                setIdx(i);
                playChime("click");
                handleSpeak(`${item.code}। ${item.desc}`);
              }}
              className={`p-2 rounded-xl border text-center cursor-pointer ${
                i === idx % CH16_DISASTER.length
                  ? "bg-rose-600 border-rose-300 text-white"
                  : "bg-white shadow-2xs border-slate-200 text-slate-700"
              }`}
            >
              <span className="text-xs font-extrabold block">{item.num}</span>
              <span className="text-[10px] text-amber-900 block truncate">{item.code}</span>
            </button>
          ))}
        </div>
        <div className="p-3.5 rounded-2xl bg-white/95 shadow-2xs border border-rose-500/30 space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <h5 className="text-sm font-extrabold text-slate-900">
              {activeEmerg.code} • {activeEmerg.num}
            </h5>
            <button
              type="button"
              onClick={() => handleSpeak(activeEmerg.desc)}
              className="p-2 rounded-xl bg-rose-600 text-white cursor-pointer"
            >
              <Volume2 className="w-4 h-4" />
            </button>
          </div>
          <p className="text-xs text-slate-800 leading-relaxed">{activeEmerg.desc}</p>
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
              ৫ম শ্রেণি • বাংলাদেশ ও বিশ্বপরিচয় • NCTB ২০২৬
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
                  className={`p-2 rounded-xl border text-left cursor-pointer ${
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
                <div>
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
