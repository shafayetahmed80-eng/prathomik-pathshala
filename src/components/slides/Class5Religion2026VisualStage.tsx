"use client";

import { useMemo, useState } from "react";
import { BookOpen, MessageSquare, Sparkles, Volume2 } from "lucide-react";
import { toBnDigits } from "@/utils/bnDigits";
import type { DomainVisualStageProps } from "./BanglaSahityaVisualStage";

type ReligionStageTab = "studio" | "vocab" | "dialogue";

interface LabCardItem {
  badge: string;
  title: string;
  subtitle: string;
  detail: string;
}

interface ReligionLabConfig {
  heading: string;
  items: LabCardItem[];
}

const ISLAMIC_MAKHRAJ_NOTES = [
  "হামযা (ء): কণ্ঠনালির শুরু থেকে উচ্চারিত হয়।",
  "আইন (ع): কণ্ঠনালির মধ্যখান থেকে উচ্চারিত হয়।",
  "ক্বাফ (ق): জিহ্বার গোড়া উপরের তালুর সাথে লাগিয়ে পড়া হয়।",
  "ইদগাম বা-গুন্নাহ ৪ হরফ: ي (ইয়া), م (মিম), و (ওয়াও), ن (নুন)।",
];

const SHOD_KRITYA_STEPS: LabCardItem[] = [
  { badge: "১. প্রাতঃকৃত্য", title: "ভোরবেলা ঘুম থেকে ওঠা", subtitle: "সূর্যোদয়ের আগে", detail: "পরিচ্ছন্ন হয়ে মাতা-পিতা, গুরুজন ও ঈশ্বরকে স্মরণ ও প্রণাম করা।" },
  { badge: "২. পূর্বাহ্ণকৃত্য", title: "সকালের অধ্যয়ন ও কাজ", subtitle: "সকালবেলা", detail: "মন দিয়ে পাঠাভ্যাস ও গুরুজনদের আদেশ পালন করা।" },
  { badge: "৩. মধ্যাহ্নকৃত্য", title: "স্নান, প্রার্থনা ও আহার", subtitle: "দুপুরবেলা", detail: "পরিচ্ছন্নতা ও পরিমিত সুষম আহার গ্রহণ করা।" },
  { badge: "৪. অপরাহ্ণকৃত্য", title: "খেলাধুলা ও পরোপকার", subtitle: "বিকালবেলা", detail: "বন্ধুদের সাথে মিলন, শরীরচর্চা ও পরিবারের কাজে সাহায্য।" },
  { badge: "৫. সায়ংকৃত্য", title: "সন্ধ্যার প্রার্থনা ও স্তোত্র", subtitle: "সায়াহ্ন (সন্ধ্যা)", detail: "শ্রীচণ্ডী ও গীতার স্তোত্র পাঠ এবং সন্ধ্যাকালীন পড়াশোনা।" },
  { badge: "৬. রাত্রিকৃত্য", title: "পদ্মনাভ স্মরণ ও শয়ন", subtitle: "রাত্রিবেলা", detail: "দিনের কাজ পর্যালোচনা করে শ্রীবিষ্ণুর ‘পদ্মনাভ’ নাম স্মরণ করে ঘুমানো।" },
];

const EIGHTFOLD_SPOKES = [
  { label: "সম্যক দৃষ্টি", desc: "চার আর্যসত্য ও কুশল-অকুশল কর্ম সম্পর্কে সঠিক জ্ঞান।" },
  { label: "সম্যক সংকল্প", desc: "লোভ, হিংসা ও পরনিন্দা ত্যাগ করে অহিংস সৎ সংকল্প।" },
  { label: "সম্যক বাক্য", desc: "সত্য, মধুর ও বিনয়ী কথা বলা; মিথ্যা ও কটূক্তি বর্জন।" },
  { label: "সম্যক কর্ম", desc: "প্রাণিহত্যা ও চুরি বর্জন করে জীবে দয়া ও সৎকর্ম করা।" },
  { label: "সম্যক জীবিকা", desc: "সৎ ও ন্যায়সংগত উপায়ে জীবিকা নির্বাহ করা।" },
  { label: "সম্যক প্রচেষ্টা", desc: "অকুশল কর্ম দূর করে কুশল কর্ম বৃদ্ধির নিরলস চেষ্টা।" },
  { label: "সম্যক স্মৃতি", desc: "সর্বদা সচেতন ও অপ্রমাদের সাথে নিজ কর্তব্য স্মরণ রাখা।" },
  { label: "সম্যক সমাধি", desc: "মনকে স্থির, শান্ত ও একাগ্র রেখে প্রজ্ঞা ও নির্বাণ সাধন।" },
];

const SEVEN_SACRAMENTS: LabCardItem[] = [
  { badge: "১. দীক্ষাস্নান", title: "মণ্ডলীর প্রবেশদ্বার", subtitle: "জল ও পবিত্র আত্মায় নবজন্ম", detail: "আদিপাপ ও ব্যক্তিগত পাপ ক্ষমা করে খ্রীষ্টমণ্ডলীর সদস্য ও ঈশ্বরের সন্তান হওয়া (জর্দনে যীশু)।" },
  { badge: "২. হস্তার্পণ", title: "পবিত্র আত্মার শক্তি", subtitle: "আত্মিক পরিপক্বতা", detail: "বিশপের হস্তার্পণ ও প্রার্থনার মাধ্যমে পবিত্র আত্মার সাত দান ও দৃঢ়তা লাভ।" },
  { badge: "৩. খ্রীষ্টপ্রসাদ", title: "নবসন্ধির প্রভুভোজ", subtitle: "রুটি ও দ্রাক্ষারস", detail: "শেষ ভোজের স্মরণে যীশুর দেহ ও রক্ত গ্রহণ করে আত্মিকভাবে বলবান হওয়া।" },
  { badge: "৪. পুনর্মিলন", title: "পাপ স্বীকার ও ক্ষমা", subtitle: "আত্মিক আরোগ্য", detail: "অনুতপ্ত হয়ে পাপ স্বীকার করলে ঈশ্বর ও মণ্ডলীর সাথে পুনরায় শান্তি ও মিলন।" },
  { badge: "৫. রোগীলেপন", title: "অসুস্থদের শান্তি ও শক্তি", subtitle: "পবিত্র তৈল লেপন", detail: "রোগীলেপন সংস্কারের মাধ্যমে অসুস্থ ও বৃদ্ধ মানুষ দেহমনে শক্তি ও সান্ত্বনা পান।" },
  { badge: "৬. যাজকবরণ", title: "মণ্ডলী সেবার দায়িত্ব", subtitle: "১২ প্রেরিতের উত্তরাধিকার", detail: "বিশপ, যাজক ও ডিকনদের মণ্ডলী পরিচালনা ও খ্রীষ্টবাণী প্রচারের পবিত্র বরণ।" },
  { badge: "৭. বিবাহ", title: "পবিত্র পরিবার গঠন", subtitle: "প্রেম ও বিশ্বস্ততার প্রতিজ্ঞা", detail: "কানার বিবাহোৎসবের মতো পরমেশ্বরের আশীর্বাদে চিরস্থায়ী প্রেমের বন্ধন।" },
];

const CHAPTER_LAB_DATA: Record<string, ReligionLabConfig> = {
  "c5-isl-ch2-nobi-rasul-sahabi": {
    heading: "নবি-রাসুল ও সাহাবিগণের আদর্শ টাইমলাইন",
    items: [
      { badge: "নবি ও বাদশাহ", title: "হজরত দাউদ (আ.)", subtitle: "যাবুর কিতাব", detail: "বনি ইসরাইল বংশের ন্যায়পরায়ণ বাদশাহ হয়েও নিজ হাতে বর্ম তৈরি করে উপার্জন করতেন।" },
      { badge: "বেথলেহেম", title: "হজরত ঈসা (আ.)", subtitle: "ইনজিল কিতাব", detail: "দোলনায় কথা বলতেন; আল্লাহর মুজিযায় শ্বেতী-কুষ্ঠ রোগী সুস্থ করতেন ও আর্তমানবের সেবা করতেন।" },
      { badge: "আল-আমিন", title: "মহানবি হজরত মুহাম্মদ (স.)", subtitle: "৬১০–৬৩২ খ্রিষ্টাব্দ", detail: "৬১০-এ নবুয়ত, ৬২১-এ মিরাজ, ৬২২-এ মদিনায় হিজরত, মদিনা সনদ ও বিদায় হজের সাম্য ঘোষণা।" },
      { badge: "খুলাফায়ে রাশেদিন", title: "উসমান, আলী ও ফাতেমা (রা.)", subtitle: "জুন্নুরাইন • আসাদুল্লাহ", detail: "উসমান (রা.) বি’র-ই-রুমা কূপ ও কুরআন সংকলন; আলী (রা.) জুলফিকার; ফাতেমা (রা.) এতিমদের অন্নদান।" },
    ],
  },
  "c5-isl-ch3-noitik-o-manobik-gunaboli": {
    heading: "নৈতিক গুণ ও সাহাবিদের ত্যাগের ল্যাব",
    items: [
      { badge: "বায়রুহা বাগান", title: "হজরত আবু তালহা (রা.)", subtitle: "আত্মত্যাগ ও ইছার", detail: "কুরআনের আয়াত শুনে নিজের সবচেয়ে প্রিয় বাগান ‘বায়রুহা’ আল্লাহর সন্তুষ্টির জন্য দান করে দেন।" },
      { badge: "বর্জনীয় পাপ", title: "গিবত ও পরনিন্দা বর্জন", subtitle: "কথা ও কাজে সততা", detail: "কারও অনুপস্থিতিতে দোষচর্চা গুরুতর পাপ; আমানত রক্ষা ও ওয়াদা পালনই মুমিনের বৈশিষ্ট্য।" },
      { badge: "ভিন্নমতে শ্রদ্ধা", title: "পরমতসহিষ্ণুতা", subtitle: "ওহুদ ও উমর (রা.)-এর দৃষ্টান্ত", detail: "অন্যের মতামতকে অবজ্ঞা না করে যুক্তিপূর্ণভাবে শ্রদ্ধা করলে সমাজে সুসম্পর্ক গড়ে ওঠে।" },
      { badge: "ইমানি দায়িত্ব", title: "দেশপ্রেম ও সম্পদ সংরক্ষণ", subtitle: "গাছ, পানি ও জাতীয় সম্পদ", detail: "আইন-শৃঙ্খলা মেনে চলা, সরকারি সম্পত্তি রক্ষা করা ও পরিবেশ সবুজ রাখাই প্রকৃত দেশপ্রেম।" },
    ],
  },
  "c5-isl-ch4-dhormio-sompriti": {
    heading: "সূরা আল-মায়িদা ও ঐতিহাসিক মদিনা সনদ",
    items: [
      { badge: "কুরআনের নির্দেশ", title: "সূরা আল-মায়িদা (আয়াত ৮)", subtitle: "ন্যায়বিচারই তাকওয়া", detail: "কোনো সম্প্রদায়ের সাথে শত্রুতার কারণে ন্যায়বিচার থেকে বিরত থাকা যাবে না; ধর্মে কোনো জবরদস্তি নেই।" },
      { badge: "বিশ্বের প্রথম সংবিধান", title: "মদিনা সনদ (সহিফাত আল মদিনা)", subtitle: "৪৭/৬০ ধারা • এক জাতিগোষ্ঠী", detail: "মুসলিম, ইহুদি, খ্রিষ্টান ও পৌত্তলিক সব নাগরিককে সমান নাগরিক অধিকার ও নিরাপত্তা দেওয়া হয়।" },
      { badge: "ধর্মীয় স্বাধীনতা", title: "উপাসনালয় ও বিশ্বাসের সুরক্ষা", subtitle: "অমুসলিমদের অধিকার", detail: "প্রত্যেকে স্বাধীনভাবে নিজ ধর্ম পালন করবে; অন্য ধর্মের উপাসনালয় বা ধর্মগ্রন্থের প্রতি সম্মান দেখাতে হবে।" },
      { badge: "বিদ্যালয়ে সম্প্রীতি", title: "সহপাঠী ও প্রতিবেশীর সেবা", subtitle: "শান্তিপূর্ণ সহাবস্থান", detail: "অসুস্থ বা বিপদগ্রস্ত ভিন্ন ধর্মের সহপাঠীকে সাহায্য করা এবং উৎসব নিয়ে বিদ্রুপ না করা।" },
    ],
  },
  "c5-isl-ch5-jibjogot-o-prokriti": {
    heading: "কুরআনের প্রাণি-সূরা ও সবুজ পৃথিবী ল্যাব",
    items: [
      { badge: "২০০+ আয়াত", title: "প্রাণীর নামাঙ্কিত সূরা", subtitle: "ফিল • বাকারাহ • নাহল • নামল", detail: "পবিত্র কুরআনে হাতি, গাভি, মৌমাছি ও পিঁপড়ার নামে সূরা রয়েছে; জীববৈচিত্র্য রক্ষায় ২৫% বনভূমি প্রয়োজন।" },
      { badge: "হাদিস ও সদকা", title: "বৃক্ষরোপণ ও পাখির ছানা", subtitle: "অক্সিজেন ও বৃষ্টিপাত", detail: "গাছের ফল প্রাণী খেলে রোপণকারীর জন্য সদকা হয়; নবিজি পাখির ছানাকে মায়ের কাছে ফিরিয়ে দিতে বলেছিলেন।" },
      { badge: "হজরত আবু বকর (রা.)", title: "যুদ্ধক্ষেত্রেও প্রকৃতি রক্ষা", subtitle: "রাষ্ট্রীয় নির্দেশনা", detail: "সেনাবাহিনীকে নির্দেশ দিতেন—গাছ না কাটতে, কৃষিজমি ধ্বংস না করতে ও অযথা পশু হত্যা না করতে।" },
      { badge: "ক্ষুধার্ত প্রাণীর সেবা", title: "দয়া ও জলাশয় সুরক্ষা", subtitle: "তৃষ্ণার্ত কুকুরের ঘটনা", detail: "তৃষ্ণার্ত কুকুরকে পানি খাইয়ে একজন ব্যক্তি আল্লাহর সন্তুষ্টি পান; পানির অপচয় ও দূষণ রোধ করা জরুরি।" },
    ],
  },
  "c5-hin-ch2-obatar-o-jibonchorit": {
    heading: "দশাবতার ও মহামানবদের জীবনচরিত",
    items: [
      { badge: "৬ষ্ঠ অবতার", title: "জমদগ্নিপুত্র পরশুরাম", subtitle: "মহেন্দ্রপর্বতে তপস্যা", detail: "শিবের তপস্যায় পরশু (কুঠার) লাভ ও দুষ্ট দমন শেষে মহেন্দ্রপর্বতে তপস্যায় মগ্ন হন।" },
      { badge: "৭ম অবতার", title: "শ্রীরামচন্দ্র ও ভরত", subtitle: "১৪ বছর বনবাস • পাদুকা-শাসন", detail: "কৈকেয়ীর বরে ১৪ বছর বনবাস; ভরত পাদুকা সিংহাসনে রাখেন ও রাম বিভীষণকে লঙ্কারাজ্য দেন।" },
      { badge: "১৮৯৩ শিকাগো", title: "স্বামী বিবেকানন্দ", subtitle: "‘ওঠো, জাগো...’ • ‘জীবে প্রেম’", detail: "ক্ষেত্রী রাজা প্রদত্ত নাম; ‘শিবজ্ঞানে জীবসেবা’ ও ১৮৯৮-এর প্লেগ মহামারিতে মানবসেবা (মৃত্যু ১৯০২)।" },
      { badge: "১৮১২ ওড়াকান্দি & লোকমাতা", title: "হরিচাঁদ ঠাকুর ও নিবেদিতা", subtitle: "দ্বাদশ আজ্ঞা • বাগবাজার স্কুল", detail: "মতুয়া আচার্য হরিচাঁদ ঠাকুরের ১২ আজ্ঞা; মার্গারেট নোবেলের নারীশিক্ষা-সেবায় রবীন্দ্রনাথের ‘লোকমাতা’ উপাধি।" },
    ],
  },
  "c5-hin-ch3-noitik-o-manobik-gunaboli": {
    heading: "সহমর্মিতা, শ্রদ্ধাবোধ ও যুধিষ্ঠিরের সদাচার",
    items: [
      { badge: "জয়ের কাহিনি", title: "মণিঠাকুরমা ও মলিনামাসি", subtitle: "‘সকলে মিলে ভালো থাকলেই ভালো’", detail: "অসুস্থ ঠাকুরমার সেবা এবং বৃদ্ধা মলিনামাসির বাজারের ব্যাগ বয়ে দিয়ে জয় সহমর্মিতা দেখায়।" },
      { badge: "রামায়ণ দৃষ্টান্ত", title: "দশরথ ও বিশ্বামিত্র মুনি", subtitle: "মারীচ ও সুবাহু বধ", detail: "রাজা দশরথ মুনিকে শ্রদ্ধা জানিয়ে রাম-লক্ষ্মণকে পাঠান এবং রাক্ষস বধ করে যজ্ঞ রক্ষা হয়।" },
      { badge: "পঞ্চপাণ্ডবের জ্যেষ্ঠ", title: "যুধিষ্ঠিরের সদাচার", subtitle: "ভীষ্ম, দ্রোণ ও কৃপাচার্য", detail: "কুরুক্ষেত্র যুদ্ধের আগেও প্রতিপক্ষ প্রবীণ গুরুজনদের প্রণাম করে যুধিষ্ঠির বিজয়ের আশীর্বাদ পান।" },
      { badge: "গুরুর আশীর্বাদ", title: "দ্রোণাচার্যের অমর বাণী", subtitle: "‘যতো ধর্মস্ততো জয়ঃ’", detail: "‘যেখানে ধর্ম সেখানেই কৃষ্ণ, যেখানে কৃষ্ণ সেখানেই জয়’—কথা ও কাজে সদাচারী হলে সবাই ভালোবাসে।" },
    ],
  },
  "c5-hin-ch4-dhormogrontho-debdebi-tirtho": {
    heading: "ধর্মগ্রন্থ, বৈদিক-লৌকিক পূজা ও তীর্থ মানচিত্র",
    items: [
      { badge: "১৮ মহাপুরাণ • ৭০০ শ্লোক", title: "ভাগবত ও গীতা (সপ্তশতী)", subtitle: "শুকদেব – পরীক্ষিৎ", detail: "১২ স্কন্ধের শ্রীমদ্ভাগবত ও মহাভারতের ভীষ্মপর্বের ১৮ অধ্যায়ের গীতা নিষ্কাম কর্মযোগ শেখায়।" },
      { badge: "বৈদিক দেবতা", title: "অগ্নিদেবতা (বৈশ্বানর)", subtitle: "ছাগবাহন • ৭ ঘোড়ার রথ", detail: "তিন রূপ—সূর্য, বিদ্যুৎ ও অগ্নিশিখা; তিন মুখ, চার হাত ও সাত জিহ্বা; যজ্ঞে ঘৃত-তিল দিয়ে পূজা হয়।" },
      { badge: "লৌকিক দেবী", title: "মা মনসা (বিষহরা/পদ্মাবতী)", subtitle: "আষাঢ় কৃষ্ণপঞ্চমী পূজা", detail: "জরৎকারু মুনির পত্নী ও হংসবাহিনী; সর্পদংশন থেকে রক্ষা ও মঙ্গলের জন্য পূজা করা হয়।" },
      { badge: "নবরত্ন • স্নান • রথযাত্রা", title: "কান্তজী, পুরী, লাঙ্গলবন্দ, মথুরা", subtitle: "দিনাজপুর ও ব্রহ্মপুত্র", detail: "ঢেপা তীরে প্রাণনাথ-রামনাথের কান্তজী মন্দির (টেরাকোটা), ব্রহ্মপুত্রে অষ্টমী স্নান ও পুরীতে মহাপ্রসাদ।" },
    ],
  },
  "c5-hin-ch5-jibseba-o-deshprem": {
    heading: "জীবসেবা ও দেশপ্রেম থেকে বিশ্বপ্রেম ল্যাব",
    items: [
      { badge: "কাশীরাজ্যের কাহিনি", title: "শুক পাখির বৃক্ষপ্রেম", subtitle: "দেবরাজ ইন্দ্রের আশীর্বাদ", detail: "শুকিয়ে যাওয়া গাছ না ছাড়ায় ইন্দ্র মুগ্ধ হয়ে শুকানো গাছটি পুনরায় সবুজ ও ফলবতী করে দেন।" },
      { badge: "বালক কৃষ্ণ ও অমল", title: "বানরের ননী ও বিড়ালছানা", subtitle: "নরনারায়ণ সেবা", detail: "শীতের সকালে জলকাদায় ডোবা বিড়ালছানা বাঁচিয়ে অমল ক্লাসে প্রশংসা পায়—জীবেই ঈশ্বর অধিষ্ঠিত।" },
      { badge: "রামায়ণের বাণী", title: "জননী জন্মভূমিশ্চ...", subtitle: "স্বর্গাদপি গরীয়সী", detail: "জন্মদাত্রী মা ও জন্মভূমি স্বর্গের থেকেও শ্রেষ্ঠ—দেশকে ভালোবাসা ধর্মের অঙ্গ।" },
      { badge: "মাহিষ্মতীপুর • মঙ্গলমন্ত্র", title: "বীর প্রবীর ও ‘সর্বে ভবন্তু সুখিনঃ’", subtitle: "দেশপ্রেম ➔ বিশ্বপ্রেম", detail: "রাজা নীলধ্বজ-জনার পুত্র প্রবীর অর্জুনের ঘোড়া বন্দি করে দেশরক্ষার যুদ্ধ করেন; বিশ্বশান্তির প্রার্থনা করেন।" },
    ],
  },
  "c5-bud-ch2-adarsho-jibonchorit": {
    heading: "বৌদ্ধ সংঘ ও গৃহী মনীষীদের জীবনচরিত",
    items: [
      { badge: "নাপিতবংশীয় বিনয়ধর", title: "উপালি থের", subtitle: "প্রথম সংগীতি (৩ মাস পর)", detail: "রাজপুত্রদের অহংকার ভাঙতে সবার আগে দীক্ষা পান ও প্রথম সংগীতিতে বিনয় পিটক আবৃত্তি করেন।" },
      { badge: "প্রথম ভিক্ষুণী", title: "মহাপ্রজাপতি গৌতমী", subtitle: "৫০০ শাক্য নারী • বৈশালী", detail: "দেবদহ রাজপরিবারে জন্ম ও সিদ্ধার্থের পালিকা মা; আনন্দের অনুরোধে নারীদের ভিক্ষুণীসংঘ গড়েন।" },
      { badge: "সুদত্ত শ্রেষ্ঠী", title: "দানবীর অনাথপিণ্ডিক", subtitle: "শ্রাবস্তী ও রাজকুমার জেত", detail: "কোটি স্বর্ণমুদ্রায় রাজকুমার জেতের উদ্যান কিনে জেতবন বিহার গড়েন; বুদ্ধ সেখানে ১৯টি বর্ষাবাস করেন।" },
      { badge: "মানবকল্যাণ শিক্ষা", title: "জন্ম নয়, কর্মেই শ্রেষ্ঠত্ব", subtitle: "বিনয়, ধৈর্য ও দান", detail: "তিন চরিত্রের জীবন থেকে বিনয়ী ও অধ্যবসায়ী হওয়া এবং অভাবীদের নিঃস্বার্থ দান করার শিক্ষা পাই।" },
    ],
  },
  "c5-bud-ch3-doshshil-dan-kormofol": {
    heading: "দশশীল, কঠিন চীবর দান ও কর্মফল ল্যাব",
    items: [
      { badge: "প্রব্রজ্যা শীল", title: "দশশীল ও শ্রমণের নিয়ম", subtitle: "ন্যূনতম বয়স ৭ বছর", detail: "পানাতিপাতা (প্রাণী হত্যা), চুরি, মিথ্যা ও নেশাদ্রব্যসহ ১০টি শীল পালনে নৈতিক চরিত্র গঠিত হয়।" },
      { badge: "জ্ঞাতি সম্মেলন", title: "কঠিন চীবর দান (৮ সুফল)", subtitle: "ত্রৈমাসিক বর্ষাবাসের পর", detail: "আষাঢ়ী থেকে আশ্বিনী বর্ষাবাস শেষে ২৪ ঘণ্টায় বোনা চীবর বিহারে বছরে একবার দান করা হয় (নাগিত স্থবির)।" },
      { badge: "কুশল কর্ম", title: "সুমন চাকমার সততা", subtitle: "রমিজ মিয়ার টাকার ব্যাগ", detail: "পঞ্চম শ্রেণির সুমন কুড়িয়ে পাওয়া রিকশাচালক রমিজ মিয়ার টাকাভর্তি ব্যাগ ফিরিয়ে দিয়ে কুশল কর্ম করে।" },
      { badge: "অকুশল কর্ম বর্জন", title: "দুষ্ট রাখাল বালকের শিক্ষা", subtitle: "যেমন কর্ম, তেমন ফল", detail: "‘বাঘ, বাঘ’ বলে মিথ্যা ডেকে কৃষকদের ঠকানোয় আসল বিপদে কেউ বাঁচাতে আসেনি; কর্মই প্রকৃত আশ্রয়।" },
    ],
  },
  "c5-bud-ch4-achar-onushthan-mohotirtho": {
    heading: "সপ্তমহাস্থান, পূর্ণিমা ও চার মহাতীর্থ মানচিত্র",
    items: [
      { badge: "৭ × ৭ = ৪৯ দিন", title: "সপ্তমহাস্থান বন্দনা", subtitle: "বোধিপালঙ্ক থেকে রাজায়তন", detail: "অশ্বত্থ বৃক্ষতলে বুদ্ধত্বের পর অনিমেষ, চংক্রমণ, রতনঘর, অজপাল ন্যাগ্রোধ ও মুচলিন্দ স্থানে অবস্থান।" },
      { badge: "ভাদ্র ও আশ্বিনী পূর্ণিমা", title: "মধু পূর্ণিমা ও প্রবারণা", subtitle: "পারলেয়্য বন • ফানুস", detail: "পারলেয়্য বনে হাতি কলা ও বানর মধু দেয়; প্রবারণায় ক্ষমা প্রার্থনা ও ফানুস উড়িয়ে সম্প্রীতি উৎসব হয়।" },
      { badge: "১৯৯৭ • ২০০২ ইউনেস্কো", title: "লুম্বিনী ও বুদ্ধগয়া", subtitle: "নেপাল ও ভারত", detail: "নেপালের তরাইয়ে লুম্বিনীতে জন্ম (মায়াদেবী মন্দির) ও বুদ্ধগয়ায় অশ্বত্থ মূলে বুদ্ধত্ব লাভ।" },
      { badge: "৪৩ মিটার ধামেক স্তূপ", title: "সারনাথ ও কুশীনগর", subtitle: "শালবন ও সোমপুর বিহার", detail: "সারনাথে প্রথম ধর্মপ্রচার, কুশীনগরে পরিনির্বাণ; দেশে কুমিল্লার শালবন ও পাহাড়পুরের সোমপুর বিহার।" },
    ],
  },
  "c5-bud-ch5-jatoke-jib-o-prokriti": {
    heading: "জাতকের গল্পবোর্ড ও বনরূপা সূত্র",
    items: [
      { badge: "খুদ্দক নিকায়", title: "জাতক ও প্রাচীন ১৬ জনপদ", subtitle: "৫৫০টি (বাংলায় ৫৪৭টি)", detail: "গৌতম বুদ্ধের পূর্বজন্মের শিক্ষণীয় কাহিনি; এতে প্রাচীন ভারতের ১৬টি জনপদ ও সমাজব্যবস্থার তথ্য রয়েছে।" },
      { badge: "প্রতারণা বর্জন", title: "সিংহচর্ম জাতক (বণিক ও গাধা)", subtitle: "কৃষকবেশী বোধিসত্ত্ব", detail: "গাধাকে সিংহের চামড়া পরিয়ে শস্যখেতে ছাড়লে গাধার ডাকে ধরা পড়ে—প্রতারণার ফল শুভ হয় না।" },
      { badge: "শরীর-সেতু", title: "মহাকপি জাতক (৮০ হাজার বানর)", subtitle: "‘পরোপকারিতাই পরম ধর্ম’", detail: "গঙ্গাতীরে বেতলতা-শরীর দিয়ে সেতু বেঁধে বানরদের বাঁচান; রাজা ব্রহ্মদত্তের সামনে ত্যাগের মহিমা প্রকাশ।" },
      { badge: "৪ গুণ • প্রকৃতি রক্ষা", title: "বানরেন্দ্র জাতক ও বনরূপা সূত্র", subtitle: "সত্য, ধৈর্য, ত্যাগ, বিচক্ষণতা", detail: "পাথরের সাথে কথা বলার বুদ্ধিতে কুমির জয় এবং সংযুক্ত নিকায়ের বনরূপা সূত্রে বনায়ন ও প্রাণী সুরক্ষা।" },
    ],
  },
  "c5-chr-ch1-bishwasmontro-o-jibon": {
    heading: "বিশ্বাসমন্ত্র, অষ্টকল্যাণ বাণী ও জীবন্ত সাক্ষ্য",
    items: [
      { badge: "ত্রিত্ব ঈশ্বর", title: "প্রেরিতিক বিশ্বাসমন্ত্র", subtitle: "পিতা • পুত্র • পবিত্র আত্মা", detail: "মণ্ডলীর মূল শিক্ষা: পিতা সৃষ্টিকর্তা, পুত্র পরিত্রাণদাতা ও পবিত্র আত্মা আমাদের সঠিক পথে চালান।" },
      { badge: "মথি ৫:৩-১০", title: "পর্বতে অষ্টকল্যাণ বাণী", subtitle: "স্বর্গরাজ্যের চাবিকাঠি", detail: "অন্তরে দীন, বিনয়ী, দয়ালু, নির্মলহৃদয় ও শান্তিস্থাপকরা ধন্য; সোনালি ও রুনা-সহপাঠীদের বৃদ্ধসেবা।" },
      { badge: "মথি ২৫:৩১-৪০", title: "শেষ বিচারে ভ্রাতৃপ্রেম", subtitle: "ডান পাশে মেষ • বাম পাশে ছাগ", detail: "ক্ষুধার্ত-তৃষ্ণার্ত-অসুস্থ তুচ্ছতম মানুষের সেবা করলে তা স্বয়ং যীশুর সেবা হিসেবে গণ্য হয়।" },
      { badge: "যাকোব ২ • মার্ক ১৬", title: "আব্রাহাম, স্বর্ণা ও তুষার", subtitle: "সৎকর্মে বিশ্বাসের পূর্ণতা", detail: "আব্রাহাম ঈশ্বরবন্ধু, সিলেটে ঝড়ে স্বর্ণার প্রার্থনা ও মিথ্যা অপবাদের বিরুদ্ধে তুষারের সত্যের সাক্ষ্য।" },
    ],
  },
  "c5-chr-ch2-krushio-mrittu-o-punorutthan": {
    heading: "কালভেরী (গলগথা) থেকে ১২ কিমি এম্মাউস যাত্রা",
    items: [
      { badge: "বিচার ও ক্রুশ", title: "মহাযাজকের প্রাসাদ ও গলগথা", subtitle: "পিতরের আগুন পোহানো", detail: "তিন দিনে মন্দির গড়ার মিথ্যাসাক্ষ্য; সকাল ৯টায় তিনজনের ক্রুশ ও ১২টা–৩টা পর্যন্ত অন্ধকার (গুড ফ্রাইডে)।" },
      { badge: "গমের দানা ও লিটন-লিনা", title: "দুঃখভোগে ধৈর্য ও প্রার্থনা", subtitle: "আনন্দ স্টোরের জর্জ", detail: "অন্যায়ভাবে চাকরি হারালেও জর্জ ও লিটন-লিনা প্রার্থনায় অটল থাকে; লিয়ন-লিমার পুকুরে পুনর্জীবন।" },
      { badge: "তৃতীয় দিন", title: "শূন্য কবর ও মাগদালার মারীয়া", subtitle: "৭ অপদূতমুক্ত নারী", detail: "স্বর্গদূত কবরের পাথর সরান ও পুনরুত্থিত যীশু প্রথম মাগদালার মারীয়াকে দর্শন দেন (ইস্টার সানডে)।" },
      { badge: "১২ কিমি পথ", title: "এম্মাউসে ক্লিওপাস ও সঙ্গী", subtitle: "রুটি ছেঁড়ার চিহ্ন", detail: "মোশী-প্রবক্তাদের শাস্ত্র ব্যাখ্যা ও রুটি ছেঁড়ে দেওয়ায় শিষ্যরা যীশুকে চেনেন এবং গালীলে দেখা পান।" },
    ],
  },
  "c5-chr-ch3-poromotosohishnota-o-sompriti": {
    heading: "পরমতসহিষ্ণুতা, বরতীময় ও দেবাশিসের পাশে বন্ধুরা",
    items: [
      { badge: "বৃদ্ধের চশমা", title: "সহযোগিতা ও পরমতসহিষ্ণুতা", subtitle: "সাধু পৌল ও কলসীয় ৩", detail: "চোখ-নাক-কান বিবাদ করে চশমা ফেলায় বৃদ্ধ অন্ধ হয়ে যান—ভিন্নমতে কোমল আচরণ ও সহভাগিতা দরকার।" },
      { badge: "জেরিখোর পথ", title: "অন্ধ বরতীময় ও দায়ূদ-শৌল", subtitle: "বিশ্বাস ও ক্ষমা", detail: "তিময়ের ছেলে বরতীময় গায়ের চাদর ফেলে উঠে বিশ্বাসে দৃষ্টি পান; দায়ূদ শত্রু শৌলকে ক্ষমা করেন।" },
      { badge: "শ্রেষ্ঠ বিদ্যালয়", title: "পরিবার ও সুক্তি-তৃপ্তির গল্প", subtitle: "মা-বাবার সহনশীলতা", detail: "না বলে তৃপ্তির বাড়ি গেলেও মা-বাবা সুক্তিকে মমতায় সংশোধন করেন—সহনশীলতা শিশুর চরিত্র গড়ে।" },
      { badge: "ভ্রাতৃপ্রেমের দৃষ্টান্ত", title: "দেবাশিসের জন্য মিল্টন-ডেনিস", subtitle: "সম্প্রীতির প্রথম ফল শান্তি", detail: "অসচ্ছল দেবাশিসের সংকোচ দূর করে মিল্টন-ডেনিস টিফিন ভাগ ও মায়ের চিকিৎসার টাকা সংগ্রহ করে।" },
    ],
  },
  "c5-chr-ch5-ishworsrishto-prithibi": {
    heading: "প্যাট্রিক, বাবুল ও ডেভিডের আবাসভূমি সুরক্ষা ল্যাব",
    items: [
      { badge: "মিশনারি স্কুল", title: "প্যাট্রিকের আদর্শ গ্রাম", subtitle: "কলার খোসা ও ডাস্টবিন", detail: "সহপাঠীর নম্র কথায় প্যাট্রিক আর কখনো ময়লা না ফেলার শপথ নেয় ও তার গ্রাম আদর্শ গ্রাম হয়ে ওঠে।" },
      { badge: "দ্বিতীয় বিবরণ ২৫:৪", title: "বাবুল-সৈকতের ঘুঘু পাখি", subtitle: "প্রাণিকুলের প্রতি ভালোবাসা", detail: "আহত ঘুঘুটিকে না মেরে ডাক্তারের মাধ্যমে সুস্থ করে উড়িয়ে দেয়—মানুষ প্রাণীর ওপর নির্ভরশীল।" },
      { badge: "জলবায়ু ও বাগান", title: "রিসাইকেলিং ও ডেভিডের স্কুল", subtitle: "মায়ের আঁচল • কার্বন-মনোক্সাইড", detail: "ঘরকে ‘মায়ের আঁচল’ রেখে আলো-বাতাস, ডেভিডের সবজি-ফুল বাগান, রিসাইকেলিং ও পলিথিন বর্জন।" },
      { badge: "বাইবেল পরিশিষ্ট", title: "ক্যাথলিক বনাম প্রটেস্ট্যান্ট নাম", subtitle: "৫ জোড়া পরিভাষা", detail: "জেরুসালেম/যিরুশালেম, সাক্রামেন্ত/মাণ্ডলিক আচার, দীক্ষাস্নান/অবগাহন, খ্রীষ্টপ্রসাদ/প্রভুরভোজ, মারীয়া/মরিয়ম।" },
    ],
  },
};

function getSubjectTheme(deckId: string) {
  if (deckId.startsWith("c5-isl-")) {
    return { activeBg: "bg-emerald-600 border-emerald-300", labelText: "text-[#006A4E]", badgeBg: "bg-emerald-600", icon: "☪️" };
  }
  if (deckId.startsWith("c5-hin-")) {
    return { activeBg: "bg-orange-600 border-orange-300", labelText: "text-orange-700", badgeBg: "bg-orange-600", icon: "🕉️" };
  }
  if (deckId.startsWith("c5-bud-")) {
    return { activeBg: "bg-amber-600 border-amber-300", labelText: "text-amber-800", badgeBg: "bg-amber-600", icon: "☸️" };
  }
  return { activeBg: "bg-indigo-600 border-indigo-300", labelText: "text-sky-800", badgeBg: "bg-indigo-600", icon: "✝️" };
}

export default function Class5Religion2026VisualStage({
  deckId,
  slideId,
  deck,
  playChime,
  handleSpeak,
  isFullTheater = false,
}: DomainVisualStageProps) {
  const [activeTab, setActiveTab] = useState<ReligionStageTab>("studio");
  const [idx, setIdx] = useState(0);
  const [vocabIdx, setVocabIdx] = useState(0);
  const [zakatWealth, setZakatWealth] = useState(80000);

  const theme = getSubjectTheme(deckId);

  const vocabList = useMemo(() => {
    for (const s of deck.slides) {
      if (s.content.vocabulary && s.content.vocabulary.length > 0) {
        return s.content.vocabulary;
      }
    }
    return [];
  }, [deck]);

  const dialogueList = useMemo(() => {
    for (const s of deck.slides) {
      if (s.content.dialogue && s.content.dialogue.length > 0) {
        return s.content.dialogue;
      }
    }
    return [];
  }, [deck]);

  const selectTab = (tab: ReligionStageTab) => {
    setActiveTab(tab);
    playChime("click");
  };

  const renderCardGridLab = (heading: string, items: LabCardItem[], colsClass = "grid-cols-2") => {
    const active = items[idx % items.length];
    return (
      <div className="flex-1 flex flex-col justify-between gap-2">
        <span className="text-[11px] font-bold text-slate-700">{heading}</span>
        <div className={`grid ${colsClass} gap-1.5`}>
          {items.map((item, i) => (
            <button
              key={item.title}
              type="button"
              onClick={() => {
                setIdx(i);
                playChime("click");
                handleSpeak(`${item.title}। ${item.detail}`);
              }}
              className={`p-2 rounded-xl border text-left transition-all cursor-pointer ${
                i === idx % items.length
                  ? `${theme.activeBg} text-white`
                  : "bg-white shadow-2xs border-slate-200 text-slate-700 hover:bg-slate-100/80"
              }`}
            >
              <span className="text-[10px] font-bold opacity-85 block truncate">{item.badge}</span>
              <span className="text-xs font-extrabold block truncate">{item.title}</span>
            </button>
          ))}
        </div>
        {active && (
          <div className="p-3 rounded-2xl bg-white/95 shadow-2xs border border-slate-300/60 flex items-start justify-between gap-2">
            <div className="min-w-0">
              <span className={`text-[11px] font-bold ${theme.labelText} block truncate`}>
                {active.badge} • {active.subtitle}
              </span>
              <h5 className="text-sm font-extrabold text-slate-900">{active.title}</h5>
              <p className="text-xs text-slate-800 leading-relaxed mt-0.5">{active.detail}</p>
            </div>
            <button
              type="button"
              onClick={() => handleSpeak(`${active.title}। ${active.detail}`)}
              className={`p-2 rounded-xl ${theme.badgeBg} text-white shrink-0 cursor-pointer`}
            >
              <Volume2 className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    );
  };

  const renderChapterStudio = () => {
    if (deckId === "c5-isl-ch1-akaid-o-ibadat") {
      const zakatDue = Math.round(zakatWealth / 40);
      const note = ISLAMIC_MAKHRAJ_NOTES[idx % ISLAMIC_MAKHRAJ_NOTES.length];
      return (
        <div className="flex-1 flex flex-col justify-between gap-2.5">
          <div className="p-3 rounded-2xl bg-white/95 shadow-2xs border border-emerald-500/30 space-y-2">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-bold text-[#006A4E]">
                🤲 জাকাত হিসাব ল্যাব (১/৪০ অংশ = ২.৫%)
              </span>
              <button
                type="button"
                onClick={() =>
                  handleSpeak(
                    `নিসাব সম্পদ ${toBnDigits(zakatWealth)} টাকা হলে ৪০ ভাগের ১ ভাগ অর্থাৎ জাকাত দিতে হবে ${toBnDigits(zakatDue)} টাকা।`
                  )
                }
                className="px-2.5 py-1 rounded-lg bg-emerald-600 text-white text-[11px] font-bold cursor-pointer inline-flex items-center gap-1"
              >
                <Volume2 className="w-3.5 h-3.5" /> শোনো
              </button>
            </div>
            <div className="grid grid-cols-3 gap-1.5">
              {[40000, 80000, 200000].map((amt) => (
                <button
                  key={amt}
                  type="button"
                  onClick={() => {
                    setZakatWealth(amt);
                    playChime("click");
                  }}
                  className={`py-1.5 px-2 rounded-xl text-[11px] font-bold border cursor-pointer ${
                    zakatWealth === amt
                      ? "bg-emerald-600 border-emerald-300 text-white"
                      : "bg-white shadow-2xs border-slate-200 text-slate-700"
                  }`}
                >
                  সম্পদ {toBnDigits(amt / 1000)} হাজার ৳
                </button>
              ))}
            </div>
            <div className="grid grid-cols-2 gap-2 text-center bg-white/95 shadow-2xs p-2 rounded-xl border border-slate-200">
              <div>
                <span className="text-[10px] text-slate-600 block">বছরান্তে গচ্ছিত সম্পদ</span>
                <strong className="text-sm text-slate-900">{toBnDigits(zakatWealth)} টাকা</strong>
              </div>
              <div>
                <span className="text-[10px] text-amber-800 block">প্রদেয় জাকাত (৮ খাতে)</span>
                <strong className="text-sm text-[#006A4E]">{toBnDigits(zakatDue)} টাকা</strong>
              </div>
            </div>
          </div>

          <div className="p-2.5 rounded-xl bg-white/95 shadow-2xs border border-slate-200 flex items-center justify-between gap-2">
            <div className="min-w-0">
              <span className="text-[10px] font-bold text-amber-800 block">১৭ মাখরাজ ও তাজবিদ</span>
              <p className="text-xs text-slate-800 leading-snug">{note}</p>
            </div>
            <button
              type="button"
              onClick={() => {
                const next = (idx + 1) % ISLAMIC_MAKHRAJ_NOTES.length;
                setIdx(next);
                playChime("click");
                handleSpeak(ISLAMIC_MAKHRAJ_NOTES[next]);
              }}
              className="px-2.5 py-1.5 rounded-lg bg-slate-100 text-slate-900 text-[11px] font-bold shrink-0 cursor-pointer"
            >
              পরের মাখরাজ ➔
            </button>
          </div>
        </div>
      );
    }

    if (deckId === "c5-hin-ch1-srishtikorta-o-sworup") {
      return renderCardGridLab("নিত্যকর্ম (ষড়্‌কৃত্য) দৈনিক অনুশাসন চক্র", SHOD_KRITYA_STEPS, "grid-cols-2 sm:grid-cols-3");
    }

    if (deckId === "c5-bud-ch1-goutom-buddho-o-shikkha") {
      const spokeIdx = idx % EIGHTFOLD_SPOKES.length;
      const spoke = EIGHTFOLD_SPOKES[spokeIdx];
      return (
        <div className="flex-1 flex flex-col justify-between gap-2">
          <div className="p-2.5 rounded-2xl bg-white/95 shadow-2xs border border-amber-500/30 flex items-center gap-3">
            <svg viewBox="0 0 80 80" className="w-16 h-16 shrink-0" aria-label="আর্য অষ্টাঙ্গিক মার্গ ধর্মচক্র">
              <circle cx="40" cy="40" r="32" fill="#1e293b" stroke="#f59e0b" strokeWidth="3.5" />
              <circle cx="40" cy="40" r="8" fill="#f59e0b" />
              {Array.from({ length: 8 }).map((_, s) => {
                const ang = (s * 45 * Math.PI) / 180;
                const x2 = 40 + 30 * Math.cos(ang);
                const y2 = 40 + 30 * Math.sin(ang);
                return (
                  <line
                    key={s}
                    x1="40"
                    y1="40"
                    x2={x2}
                    y2={y2}
                    stroke={s === spokeIdx ? "#34d399" : "#fbbf24"}
                    strokeWidth={s === spokeIdx ? "3" : "1.8"}
                  />
                );
              })}
            </svg>
            <div className="min-w-0">
              <span className="text-[11px] font-bold text-amber-800 block">
                অঙ্গ {toBnDigits(spokeIdx + 1)} / ৮ • মধ্যম পন্থা
              </span>
              <h5 className="text-sm font-extrabold text-slate-900">{spoke.label}</h5>
              <p className="text-xs text-slate-800 leading-snug">{spoke.desc}</p>
            </div>
          </div>

          <div className="grid grid-cols-4 gap-1">
            {EIGHTFOLD_SPOKES.map((sp, i) => (
              <button
                key={sp.label}
                type="button"
                onClick={() => {
                  setIdx(i);
                  playChime("click");
                  handleSpeak(`${sp.label}। ${sp.desc}`);
                }}
                className={`p-1.5 rounded-lg border text-[10px] font-bold truncate cursor-pointer ${
                  i === spokeIdx
                    ? "bg-amber-600 border-amber-300 text-white"
                    : "bg-white shadow-2xs border-slate-200 text-slate-700"
                }`}
              >
                {sp.label}
              </button>
            ))}
          </div>
        </div>
      );
    }

    if (deckId === "c5-chr-ch4-sacrament-o-mulobodh") {
      return renderCardGridLab("খ্রীষ্টমণ্ডলীর ৭টি সাক্রামেন্ত ও তাৎপর্য", SEVEN_SACRAMENTS, "grid-cols-2 sm:grid-cols-4");
    }

    const labData = CHAPTER_LAB_DATA[deckId];
    if (labData) {
      return renderCardGridLab(labData.heading, labData.items, "grid-cols-2");
    }

    return null;
  };

  const activeWord = vocabList.length > 0 ? vocabList[vocabIdx % vocabList.length] : null;

  return (
    <div
      className={`w-full rounded-3xl vs-storybook-canvas border shadow-xs p-3.5 sm:p-5 flex flex-col justify-between text-slate-800 ${
        isFullTheater ? "min-h-[380px]" : "min-h-[315px]"
      }`}
    >
      {/* Header */}
      <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-[var(--vs-border)]">
        <div className="flex items-center gap-2 min-w-0">
          <span className="w-9 h-9 rounded-xl bg-white shadow-2xs border border-slate-200 flex items-center justify-center text-lg shrink-0">
            {deck.thumbnailEmoji?.split(" ")[0] || theme.icon}
          </span>
          <div className="min-w-0">
            <span className={`text-[11px] font-bold ${theme.labelText} block truncate`}>
              ৫ম শ্রেণি • {deck.subject} • NCTB ২০২৬
            </span>
            <h4 className="text-xs sm:text-sm font-bold text-slate-900 truncate">{deck.lesson}</h4>
          </div>
        </div>
        <span className={`px-2.5 py-1 rounded-full ${theme.badgeBg} text-slate-900 text-[11px] font-bold shrink-0`}>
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
              ? `${theme.activeBg} text-white`
              : "bg-white shadow-2xs border-slate-200 text-slate-700"
          }`}
        >
          <Sparkles className="w-3.5 h-3.5 shrink-0" />
          <span className="truncate">পাঠ ও নৈতিক ল্যাব</span>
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
                  <span className="text-sm mr-1">{w.icon || theme.icon}</span>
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
          <div className="p-2.5 rounded-xl bg-white/95 shadow-2xs border border-slate-200 text-[11px] text-amber-900">
            <strong>নৈতিক শিক্ষা:</strong> {deck.slides[0]?.teacherNotes || deck.topic}
          </div>
        </div>
      )}

      {/* Footer */}
      <div className="pt-2 mt-2 border-t border-[var(--vs-border)] flex items-center justify-between text-[11px] text-slate-600">
        <span className="truncate">{deck.unit}</span>
        <span className={`${theme.labelText} font-bold shrink-0`}>২০ নম্বরের ওয়ার্কশিট যুক্ত</span>
      </div>
    </div>
  );
}
