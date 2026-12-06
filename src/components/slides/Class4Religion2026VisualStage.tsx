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

const C4_RELIGION_LAB_DATA: Record<string, ReligionLabConfig> = {
  // ---------------- ইসলাম ও নৈতিক শিক্ষা (৫ অধ্যায়) ----------------
  "c4-isl-ch1-akaid-o-ibadat": {
    heading: "আকাইদ, সালাতের আহকাম-আরকান ও তাজবিদ ল্যাব",
    items: [
      { badge: "জাতি ও ৯৯ সিফাতি", title: "আল্লাহ ও আল-আসমাউল হুসনা", subtitle: "রাহমান • খালিক • রাজ্জাক", detail: "জাতি নাম ‘আল্লাহ’ ও গুণবাচক নাম ৯৯টি; রাহমান গুণে দয়া প্রদর্শন ও ইমানে মুফাসসাল ইমানের বিস্তারিত বিবরণ।" },
      { badge: "বাইরের ও ভিতরের ফরজ", title: "আহকাম ও আরকান", subtitle: "‘আল্লাহু আকবার’ দিয়ে শুরু", detail: "নির্ধারিত ওয়াক্ত, শরীর পবিত্র ও কিবলা হলো আহকাম; তাকবিরে তাহরিমা, রুকু ও সিজদা হলো আরকান।" },
      { badge: "তাজবিদ নিয়ম", title: "জযম, তাশদীদ ও মাদ্দ", subtitle: "ا (আলিফ) • ১ আলিফ টান", detail: "এক হরফ দুইবার পড়তে তাশদীদ, সাকিনে জযম; যেরের পর জযমযুক্ত ইয়া ও খাড়া যেরে ১ আলিফ টান হয়।" },
      { badge: "১০৬তম সূরা • জাকাত", title: "সূরা কুরাইশ ও দারিদ্র্য বিমোচন", subtitle: "৪ আয়াত • মক্কায় অবতীর্ণ", detail: "জাকাত শ্রেণি-বৈষম্য দূর করে ও দারিদ্র্য বিমোচন করে; সালাতে সহিহ কুরআন তিলাওয়াত করা ফরজ।" },
    ],
  },
  "c4-isl-ch2-nobi-rasul-sahabi": {
    heading: "নবি-রাসুল ও সাহাবিগণের আদর্শ স্টুডিও",
    items: [
      { badge: "খলিলুল্লাহ • আবুল মিল্লাত", title: "হজরত ইবরাহিম (আ.)", subtitle: "আত্মত্যাগ ও আনুগত্য", detail: "সকল অবস্থায় আল্লাহর আনুগত্য ও সবচেয়ে প্রিয় জিনিস ত্যাগের আদর্শ; কাবা প্রথম ইবাদতের ঘর (আদম আ.)।" },
      { badge: "কালিমুল্লাহ", title: "হজরত মুসা (আ.)", subtitle: "সত্য ও ন্যায়ের পক্ষে", detail: "ফিরাউনের কবল থেকে বাঁচার পর তুয়া উপত্যকায় নবুয়ত লাভ এবং অত্যাচারের বিরুদ্ধে সাহসিকতার সাথে রুখে দাঁড়ান।" },
      { badge: "আস-সাদিক • সেবাসংঘ", title: "হজরত মুহাম্মদ (স.) ও হিলফুল ফুজুল", subtitle: "কৈশোরকালীন আদর্শ", detail: "কৈশোরে শান্তি-সেবায় ‘হিলফুল ফুজুল’ সেবাসংঘ গঠন এবং কথা ও কাজে নম্রতা, শিষ্টাচার ও অন্যায়ের প্রতিবাদ।" },
      { badge: "জবাবদিহি ও পরহেজগারি", title: "উমর ও আয়েশা (রা.)", subtitle: "সমান মর্যাদা • জ্ঞানচর্চা", detail: "উমর (রা.) গৃহকর্মীর সাথে বসে খেতেন ও জবাবদিহি করতেন; আয়েশা (রা.) পরহেজগারি, নম্রতা ও কুরআন-হাদিস শিক্ষায় আদর্শ।" },
    ],
  },
  "c4-isl-ch3-noitik-o-manobik-gunaboli": {
    heading: "সততা, উদারতা, কর্জে হাসানা ও দেশপ্রেম ল্যাব",
    items: [
      { badge: "ভালো বনাম মন্দ", title: "সত্য বলা ও ক্ষমা", subtitle: "মক্কা বিজয়ের ক্ষমা", detail: "মক্কা বিজয়ের পর মহানবি (স.) সবাইকে ক্ষমা করেন; গিবত, কৃপণতা ও অপব্যয় বর্জনীয় মন্দ কাজ।" },
      { badge: "উদারতা ও কর্জে হাসানা", title: "পরমতসহিষ্ণুতা ও ঋণ-সাহায্য", subtitle: "নিঃস্বার্থ কল্যাণ", detail: "পরমতসহিষ্ণুতা প্রদর্শন এবং কর্জে হাসানার মাধ্যমে অভাবীকে ঋণ দিয়ে ও অসহায়কে দান করে উদারতা প্রকাশ পায়।" },
      { badge: "পরোপকার", title: "জ্ঞান ও অন্ধ-বয়স্ককে সাহায্য", subtitle: "দান-সদকায় আয়ু বৃদ্ধি", detail: "অন্ধ-বয়স্কদের রাস্তা পার করা, সহপাঠীকে পড়া বোঝানো ও জ্ঞান বিতরণ করেও উত্তম পরোপকার করা যায়।" },
      { badge: "মক্কাপ্রেম ও সম্পদ রক্ষা", title: "ইসলামে দেশপ্রেম ও মিতব্যয়িতা", subtitle: "দেশের স্বার্থ আগে", detail: "হিজরতে মক্কার প্রতি মহানবি (স.)-এর ভালোবাসা; গাছ লাগানো, কাগজ-পানি-বিদ্যুতে মিতব্যয়ী হয়ে দেশ সেবা।" },
    ],
  },
  "c4-isl-ch4-dhormiyo-sompriti": {
    heading: "ধর্মীয় সম্প্রীতি ও মদিনা সনদ ল্যাব",
    items: [
      { badge: "সূরা বাকারা", title: "ধর্মে কোন জবরদস্তি নেই", subtitle: "স্বাধীন বিশ্বাস", detail: "পবিত্র কুরআনে ধর্মে দীক্ষিত করতে জোর না করার স্পষ্ট নির্দেশ আছে; সব ধর্মের মানুষকে মর্যাদা দেওয়া ইসলামের শিক্ষা।" },
      { badge: "শান্তিপূর্ণ সহাবস্থান", title: "মদিনা সনদ ও নাজরান", subtitle: "মহানবি (স.)-এর আদর্শ", detail: "মদিনার সব ধর্মের মানুষের অধিকার ও নিরাপত্তা রক্ষায় মদিনা সনদ এবং নাজরানের খ্রিস্টানদের উপাসনার সুযোগ।" },
      { badge: "জেরুজালেমের গির্জা", title: "হজরত উমর ও আবু বকর (রা.)", subtitle: "উপাসনালয়ের সুরক্ষা", detail: "গির্জাকে যেন ভবিষ্যতে মসজিদ করা না হয় সেজন্য উমর (রা.) ভেতরে নামাজ না পড়ে উপাসনালয় সুরক্ষা দেন।" },
      { badge: "আমাদের আচরণ", title: "সহনশীলতা ও সহযোগিতা", subtitle: "অমুসলিম প্রতিবেশী", detail: "অমুসলিম প্রতিবেশীর প্রতি সহানুভূতিশীল-দয়াপূর্ণ আচরণ, কটূক্তি বর্জন ও ভিন্নধর্মী অভাবীকে সাহায্য করা।" },
    ],
  },
  "c4-isl-ch5-jibjogot-o-prokriti": {
    heading: "সৃষ্টিজগৎ, সদকা ও জীববৈচিত্র্য ল্যাব",
    items: [
      { badge: "আল্লাহর নিয়ামত", title: "সূর্য, মৌচাক ও গাছপালা", subtitle: "উপকার ও শুকরিয়া", detail: "সূর্য আলো-তাপ দেয়, মৌচাক মধু দেয় ও গাছ অক্সিজেন-ফল দেয়; আল্লাহর বিধি-বিধান মেনে তাঁর কৃতজ্ঞতা জানাব।" },
      { badge: "বৃক্ষরোপণের সওয়াব", title: "শস্য ও ফসলে সদকা", subtitle: "হাদিসের সুসংবাদ", detail: "লাগানো শস্য বা গাছের ফল মানুষ বা পশুপাখি খেলে তা রোপণকারীর জন্য ‘সদকা’ হিসেবে গণ্য হয়।" },
      { badge: "জীবের প্রতি দয়া", title: "তৃষ্ণার্ত কুকুর ও পশুপাখি", subtitle: "প্রত্যেক প্রাণীতে পুণ্য", detail: "তৃষ্ণার্ত কুকুরকে পানি খাইয়ে গুনাহ মাফের হাদিস শেখায়—বাকশক্তিহীন পশুকে খাদ্য-পানি-আশ্রয় দেওয়া ও নির্যাতন না করা।" },
      { badge: "খলিফার দায়িত্ব", title: "জীববৈচিত্র্য ও পরিচ্ছন্নতা", subtitle: "দূষণমুক্ত পরিবেশ", detail: "জীববৈচিত্র্য পরিবেশের ভারসাম্য রক্ষা করে; যত্রতত্র ময়লা না ফেলে চারপাশ পরিষ্কার ও সবুজ রাখা।" },
    ],
  },

  // ---------------- হিন্দুধর্ম ও নৈতিক শিক্ষা (৫ অধ্যায়) ----------------
  "c4-hin-ch1-sroshta-srishti-upasona": {
    heading: "স্রষ্টা ও জীব, জীবপ্রেম এবং উপাসনা-মন্ত্র ল্যাব",
    items: [
      { badge: "দীর্ঘ পরিবর্তনে সৃষ্টি", title: "স্রষ্টা ও জীবের সম্পর্ক", subtitle: "আত্মারূপে ঈশ্বর", detail: "পরমেশ্বর ঈশ্বর সর্বশক্তিমান ও সর্বত্র বিরাজমান; তিনি জীবের মধ্যে আত্মারূপে অবস্থান করেন।" },
      { badge: "স্বামী বিবেকানন্দ", title: "জীবে প্রেমই ঈশ্বরসেবা", subtitle: "‘বহুরূপে সম্মুখে তোমার’", detail: "সকল জীবে ঈশ্বরের বাস—তাই দরিদ্র, পশুপাখি ও মানুষের সেবা করাই স্বয়ং ঈশ্বরের সেবা।" },
      { badge: "নিকটে বসা • ২ প্রকার", title: "সাকার ও নিরাকার উপাসনা", subtitle: "পদ্মাসন ও সুখাসন", detail: "উপাসনা অর্থ নিকটে বসা (সাকার: প্রতিমা-প্রতীক পূজা; নিরাকার: ধ্যান-জপ); এতে দেহ-মন পবিত্র হয়।" },
      { badge: "প্রার্থনা ও প্রণাম মন্ত্র", title: "‘অসতো মা সদ্গময়...’", subtitle: "সমবেত প্রার্থনা", detail: "‘অসৎ থেকে সতে, অন্ধকার থেকে আলোতে, মৃত্যু থেকে অমৃতে নিয়ে যাও’; সমবেত প্রার্থনায় ভ্রাতৃত্ব বাড়ে।" },
    ],
  },
  "c4-hin-ch2-adarsho-jibonchorit": {
    heading: "গার্গী, বশিষ্ঠ মুনি, শ্রীচৈতন্য ও রাণী রাসমণি ল্যাব",
    items: [
      { badge: "রাজা জনকের যজ্ঞসভা", title: "ব্রহ্মবাদিনী বিদূষী গার্গী", subtitle: "জ্ঞানবলই শ্রেষ্ঠ", detail: "বৈদিক সাহিত্যে নারীদের ভূমিকা গৌরবোজ্জ্বল; গার্গী ব্রহ্মবিদ্যা নিয়ে যাজ্ঞবল্ক্যকে প্রশ্ন করেন।" },
      { badge: "মৈত্রাবরুণি • কামধেনু", title: "বশিষ্ঠ মুনির ক্ষমাশীলতা", subtitle: "অহিংসা ও আশীর্বাদ", detail: "আক্রমণকারী বিশ্বামিত্রকে জয় করেও বশিষ্ঠ মুনি প্রতিশোধ না নিয়ে ক্ষমা ও ব্রহ্মর্ষি আশীর্বাদ করেন।" },
      { badge: "নিমাই • চতুষ্পাঠী", title: "শ্রীচৈতন্যদেব ও বৈষ্ণবগণ", subtitle: "ভেদাভেদহীন প্রেম", detail: "শচীদেবীর পুত্র নিমাই ব্যাকরণ-ন্যায়শাস্ত্রে পণ্ডিত হন ও নিত্যানন্দ-শ্রীবাস-অদ্বৈতদের নিয়ে সাম্য প্রচার করেন।" },
      { badge: "১৭৯৩ খ্রিঃ • দক্ষিণেশ্বর", title: "মানবদরদী রাণী রাসমণি", subtitle: "জলকর মুক্তি ও সড়ক", detail: "দক্ষিণেশ্বর কালীমন্দির ও পুরীর রাস্তা নির্মাণ এবং গঙ্গার ইজারা নিয়ে দরিদ্র জেলেদের জলকর মুক্ত করেন।" },
    ],
  },
  "c4-hin-ch3-noitik-o-manobik-gunaboli": {
    heading: "ত্যাগ, উদারতা, ১৮৯৩ শিকাগো ও সহানুভূতি ল্যাব",
    items: [
      { badge: "ধর্মের অঙ্গ • ত্যাগ", title: "দধীচি মুনি ও পার্থ", subtitle: "বৃত্রাসুর বধ • সোয়েটার দান", detail: "জগতের মঙ্গলে শিবভক্ত দধীচি মুনি নিজ অস্থি দান করে অমর; পার্থ শীতে কাঁপা শিশুকে সোয়েটার দেন।" },
      { badge: "পাণ্ডব ও কৌরব", title: "যুধিষ্ঠিরের উদারতা", subtitle: "চিত্ররথের বন্দিদশা", detail: "ঘোষযাত্রায় গন্ধর্বরাজ চিত্ররথ দুর্যোধনদের বন্দী করলে জ্ঞাতিভাই ভেবে যুধিষ্ঠির তাদের উদ্ধার করেন।" },
      { badge: "১৮৯৩ খ্রিঃ • শিকাগো", title: "বিবেকানন্দের পরমতসহিষ্ণুতা", subtitle: "সহিষ্ণু = সহনশীল", detail: "১৮৯৩ বিশ্বধর্ম মহাসভায় বিবেকানন্দ সব ধর্ম সত্য বলেন; দলীয় কাজে সবার মত শুনে পরমতসহিষ্ণুতা চর্চা।" },
      { badge: "হুইলচেয়ারে স্কুল", title: "সবিতা ও বিশেষ চাহিদা", subtitle: "ভালোবাসা ও সহমর্মিতা", detail: "পোলিওতে পঙ্গু সবিতা ও বাক্-দৃষ্টি-শ্রবণ-অটিস্টিক বন্ধুদের অবহেলা নয়, বিশেষ সহায়তা ও ভালোবাসা দেব।" },
    ],
  },
  "c4-hin-ch4-dhormogrontho-debdebi-tirtho": {
    heading: "বেদ, সাকার দেব-দেবী, অষ্টাঙ্গ যোগ ও তীর্থ ল্যাব",
    items: [
      { badge: "জ্ঞান • ৪ ভাগ", title: "বেদ ও উপনিষদ (বেদান্ত)", subtitle: "ঋগ্বেদে ১০৫৫২ মন্ত্র", detail: "ঋগ্, সাম (১৮০১ গান), যজু ও অথর্ব বেদ ঈশ্বরের বাণী; বেদের শেষ অংশ উপনিষদ (ঈশ-কেন-মুণ্ডক) হলো বেদান্ত।" },
      { badge: "বাহন ও পূজা-শুচিতা", title: "ব্রহ্মা, বিষ্ণু ও শুচিতা", subtitle: "রাজহংস • গরুড় পাখি", detail: "ব্রহ্মার ৩য় হাতে শ্বেতপদ্ম, বাহন রাজহংস ও প্রিয় লাল ফুল; বিষ্ণুর বাহন গরুড়; অভ্যন্তরীণ-বাহ্যিক শুচিতা।" },
      { badge: "যুজ্ ধাতু • ৮ অঙ্গ", title: "পদ্মাসন, সর্বাঙ্গাসন ও শবাসন", subtitle: "সুস্থ দেহ ও মন", detail: "পদ্মাসনে অনিদ্রা দূর, শবাসনে ক্লান্তি-মানসিক চাপ দূর এবং সর্বাঙ্গাসন ৩–৪ বার অভ্যাস থাইরয়েডের জন্য ভালো।" },
      { badge: "জাতীয় ও তীর্থ • সম্প্রীতি", title: "ঢাকেশ্বরী ও চন্দ্রনাথধাম", subtitle: "‘যত মত, তত পথ’", detail: "বল্লাল সেন নির্মিত ঢাকেশ্বরী জাতীয় মন্দির; সীতাকুণ্ডে চন্দ্রনাথধামে শিবচতুর্দশী মেলা; রামকৃষ্ণ—‘যত মত তত পথ’।" },
    ],
  },
  "c4-hin-ch5-jibseba-o-deshprem": {
    heading: "চৈতন্যচরিতামৃত জীবসেবা ও দেশপ্রেম ল্যাব",
    items: [
      { badge: "প্রকৃতি-নির্ভরতা", title: "জীবজগৎ ও প্রকৃতি সংরক্ষণ", subtitle: "মাটি, জল, বায়ু, আলো", detail: "প্রকৃতি ভালো থাকলে আমরা ভালো থাকব; বন ধ্বংস বন্ধ করে গাছ লাগানো ও পশুপাখির যত্ন নেওয়া উচিত।" },
      { badge: "চৈতন্যচরিতামৃত বাণী", title: "জীবসেবাই ঈশ্বরসেবা", subtitle: "‘জীবে দয়া নামে রুচি’", detail: "‘জীবে দয়া নামে রুচি বৈষ্ণব সেবন / ইহা হতে ধর্ম আর নাহি সনাতন’—অসহায় ও বিশেষ চাহিদাসম্পন্নদের সেবা।" },
      { badge: "জন্মভূমিশ্চ স্বর্গাদপি", title: "রাজা কার্তবীর্যার্জুন", subtitle: "অত্যাচারী রাবণ পরাজিত", detail: "মা ও জন্মভূমি স্বর্গের চেয়ে শ্রেষ্ঠ; ধার্মিক কার্তবীর্যার্জুন সৈন্যদের উদ্বুদ্ধ করে রাবণের আক্রমণ থেকে দেশ বাঁচান।" },
      { badge: "স্বদেশপ্রেমের পথ", title: "ভালো কাজে দেশের সম্মান", subtitle: "সূর্যসেন ও প্রীতিলতা", detail: "দেশ আমাদের কাছে মায়ের মতো; কঠোর পরিশ্রম, সততা ও ভালো কাজের মাধ্যমে বিশ্ববাসীর কাছে দেশকে তুলে ধরব।" },
    ],
  },

  // ---------------- বৌদ্ধধর্ম ও নৈতিক শিক্ষা (৫ অধ্যায়) ----------------
  "c4-bud-ch1-goutom-buddher-jibon-sutra": {
    heading: "ধর্মচক্র প্রবর্তন, চতুরার্য সত্য ও সূত্র পিটক ল্যাব",
    items: [
      { badge: "সারনাথের মৃগদাব", title: "ধর্মচক্র প্রবর্তন সূত্র", subtitle: "৫ শিষ্যে প্রথম সংঘ", detail: "কৌণ্ডিন্য, বপ্প, ভদ্দিয়, মহানাম ও অশ্বজিতকে প্রথম দেশনা; চতুরার্য সত্য (দুঃখ, সমুদয়, নিরোধ, উপায়)।" },
      { badge: "দুঃখমুক্তির ৮ পথ", title: "আর্য অষ্টাঙ্গিক মার্গ", subtitle: "দৃষ্টি থেকে সমাধি", detail: "সম্যক দৃষ্টি (যথার্থ জ্ঞান), সংকল্প, বাক্য, কর্ম, জীবিকা, প্রচেষ্টা, স্মৃতি ও সমাধি (চিত্তের একাগ্রতা)।" },
      { badge: "৮০ বছরে কুশীনগর", title: "চাপাল চৈত্য ও অন্তিম বাণী", subtitle: "‘নিজেদের দীপ হও’", detail: "চাপাল চৈত্যে নির্বাণের ঘোষণা; কুশীনগরের শালবনে অন্তিম উপদেশ—‘ধর্মকে শরণ করে অপ্রমাদে কর্তব্য করো’।" },
      { badge: "পালি ত্রিপিটক • ৫ নিকায়", title: "দীর্ঘ ও মধ্যম নিকায়", subtitle: "৩৪ সূত্র ও ১৫২ সূত্র", detail: "সূত্র পিটকের ৫ নিকায়: দীর্ঘ (৩৪ সূত্র, মহাবর্গসহ), মধ্যম (১৫২, সর্বোত্তম), সংযুক্ত, অঙ্গুত্তর ও খুদ্দক।" },
    ],
  },
  "c4-bud-ch2-adarsho-jibonchorit": {
    heading: "আনন্দ থের, কৃশা গৌতমী ও রাজা বিম্বিসার ল্যাব",
    items: [
      { badge: "থের • শ্রুতিধর", title: "আনন্দ থের’র আদর্শ", subtitle: "৮ শর্ত • ১ম সংগীতি", detail: "অমিতোদন ও জনপদকল্যাণীর পুত্র ও সিদ্ধার্থের সমবয়সী; ৮ শর্তে প্রধান সেবক, ভিক্ষুণীসংঘ প্রতিষ্ঠা ও সূত্র পিটক আবৃত্তি।" },
      { badge: "সরিষার বীজ সন্ধান", title: "কৃশা গৌতমীর সত্যোপলব্ধি", subtitle: "মানুষ মরণশীল", detail: "মৃত পুত্রের ঔষধে ‘কেউ মরেনি এমন ঘর’ খুঁজে না পেয়ে বুঝলেন মানুষ মরণশীল; সৎ বন্ধুত্বের উপদেশ দেন।" },
      { badge: "প্রথম বিহারদাতা", title: "মগধের রাজা বিম্বিসার", subtitle: "বেনুবন বিহার • জীবক", detail: "বৌদ্ধ ইতিহাসে প্রথম ‘বেনুবন বিহার’ দান, উপোসথ-বর্ষাবাস প্রচলন ও চিকিৎসক জীবককে সেবায় নিয়োগ।" },
      { badge: "শ্রেষ্ঠী = ব্যবসায়ী", title: "সমকালীন শ্রেষ্ঠী ও রাজা", subtitle: "অনাথপিণ্ডিক ও প্রসেনজিৎ", detail: "থের-থেরী অর্থ ভিক্ষু-ভিক্ষুণী; অনাথপিণ্ডিক-মিগার-ধনঞ্জয়-উগ্রশ্রেষ্ঠীর দানশীলতা ও সেবাব্রত।" },
    ],
  },
  "c4-bud-ch3-nitishikkha-o-kormo": {
    heading: "অষ্টশীল, অষ্টপরিষ্কার দান ও কর্মতত্ত্ব ল্যাব",
    items: [
      { badge: "উপবাস • উপোসথ", title: "অষ্টশীল ও শীলের প্রভাব", subtitle: "উভয়দিকে প্রবাহিত", detail: "উপবাস থাকায় অষ্টশীলকে উপোসথ শীল বলে; শীলের প্রভাব অনুকূল-প্রতিকূল উভয় দিকে প্রবাহিত ও চিত্ত শুদ্ধ করে।" },
      { badge: "ত্রিচীবর সহ ৮ বস্তু", title: "অষ্টপরিষ্কার দানের ফল", subtitle: "বিত্ত • প্রজ্ঞা • নীরোগ", detail: "ত্রিচীবর (সঙ্ঘাটি-উত্তরাসংঘ-অন্তর্বাস), পিণ্ডপাত্র (বিত্তশালী), ক্ষুর (প্রজ্ঞাবান), সূচ-সুতা (বিচক্ষণ), জল ছাকুনি (নীরোগ) ও কটিবন্ধনী।" },
      { badge: "৩ দ্বার • মন", title: "কুশল ও অকুশল কর্ম", subtitle: "কায়, বাক্য ও মন", detail: "কর্মের উৎপত্তিস্থল মন; লোভ-হিংসা বর্জনে কুশল কর্ম শান্তি দেয়, আর অকুশল কর্ম দুঃখ আনে।" },
      { badge: "চণ্ডাশোক ➔ ধর্মাশোক", title: "সম্রাট অশোকের পরিবর্তন", subtitle: "অহিংসার জয়", detail: "হিংসাত্মক যুদ্ধের কারণে পরিচিত চণ্ডাশোক অনুতপ্ত হয়ে রক্তপাত ছেড়ে বুদ্ধের অহিংস ধর্ম গ্রহণ করেন।" },
    ],
  },
  "c4-bud-ch4-puja-utsob-oitihashik-sthan": {
    heading: "আহারপূজা, পূর্ণিমা উৎসব ও মহাবিহার স্টুডিও",
    items: [
      { badge: "পূজা = শ্রদ্ধা", title: "আহার ও পানীয় পূজা", subtitle: "বেলা ১২টার পূর্বে", detail: "পরিচ্ছন্ন হয়ে বেলা ১২টার আগে থালা সাজিয়ে তিনবার পালি গাথা (‘অধিবাসেতু নো ভন্তে...’) বলে বুদ্ধকে নিবেদন।" },
      { badge: "বেসাখ ডে (২০০০)", title: "বৈশাখী ও আষাঢ়ী পূর্ণিমা", subtitle: "৩ মহাঘটনা • বর্ষাবাস", detail: "বৈশাখীতে জন্ম-বুদ্ধত্ব-নির্বাণ (জাতিসংঘ ‘বেসাখ ডে’ ২০০০); আষাঢ়ীতে প্রতিসন্ধি, গৃহত্যাগ, ধর্মপ্রচার ও বর্ষাবাস।" },
      { badge: "নওগাঁ ও কুমিল্লা", title: "পাহাড়পুর ও শালবন বিহার", subtitle: "ধর্মপাল • শ্রীভবদেব", detail: "নওগাঁয় রাজা ধর্মপালের সোমপুর/পাহাড়পুর বিহার ও কুমিল্লায় দেববংশের ৪র্থ রাজা শ্রীভবদেবের শালবন বিহার।" },
      { badge: "ভারতের বিহার ও পাকিস্তান", title: "নালন্দা ও তক্ষশীলা", subtitle: "সম্প্রীতি ও প্রত্নরক্ষণাবেক্ষণ", detail: "বিহারের নালন্দায় বিজ্ঞান-জ্যোতিষ-তর্ক-অর্থশাস্ত্র পড়ানো হতো ও পাকিস্তানে তক্ষশীলা; সব ধর্মের উৎসব-স্থানে শ্রদ্ধা।" },
    ],
  },
  "c4-bud-ch5-jatoke-jib-o-prokriti": {
    heading: "শশক, কুরঙ্গমৃগ ও কপোত জাতক এবং জীববৈচিত্র্য ল্যাব",
    items: [
      { badge: "৫৪৯ জন্ম • ৩ অংশ", title: "জাতক ও খুদ্দক নিকায়", subtitle: "প্রত্যুৎপন্ন • অতীত • সমাবধান", detail: "সিদ্ধার্থ হওয়ার পূর্বে ৫৪৯ বোধিসত্ত্ব জন্মের কাহিনি হলো জাতক; নিজ কর্মের ফল অবহিত করাই প্রধান লক্ষ্য।" },
      { badge: "ইন্দ্রের ব্রাহ্মণ পরীক্ষা", title: "শশক জাতক", subtitle: "দান • শীল • উপোসথ", detail: "শশক, মর্কট, শৃগাল ও উদ্বিড়ালের গল্প—দেবরাজ ইন্দ্রের সামনে আগুনে ঝাঁপ দিলেও শশকের গায়ে তাপ লাগেনি।" },
      { badge: "হরিণ-শতপত্র-কচ্ছপ", title: "কুরঙ্গমৃগ জাতক", subtitle: "একতাবদ্ধ সহযোগিতা", detail: "বন্যপ্রাণী ও বন্ধুরা একত্রে বুদ্ধি-সহযোগিতায় শিকারির ফাঁদ জয় করে—একতা সকল বাধা ও বিপদ থেকে বাঁচায়।" },
      { badge: "কবুতর ও লোভী কাক", title: "কপোত জাতক ও জীববৈচিত্র্য", subtitle: "‘লোভে পাপ, পাপে মৃত্যু’", detail: "মাছ-মাংসের লোভে কাক গরম ঝোলে পড়ে প্রাণ হারায়; লোভ বর্জন করে পরিবেশ ও জীববৈচিত্র্য বাঁচানো উচিত।" },
    ],
  },

  // ---------------- খ্রিষ্টধর্ম ও নৈতিক শিক্ষা (৫ অধ্যায়) ----------------
  "c4-chr-ch1-dosh-agya-o-noitik-shikkha": {
    heading: "সিনাই পর্বতের ১০ আজ্ঞা ও নৈতিক মূল্যবোধ স্টুডিও",
    items: [
      { badge: "২ প্রস্তর ফলক", title: "দশ আজ্ঞা ও প্রাণের মূল্য", subtitle: "মোশীকে দেওয়া বিধান", detail: "সিনাই পর্বতে ঈশ্বর মোশীকে ১০ আজ্ঞা দেন; মানুষ ঈশ্বরের গৌরবের জন্য সৃষ্ট, তাই নির্দোষের প্রাণনাশ নিষেধ।" },
      { badge: "৭ম/৮ম আজ্ঞা", title: "চুরি বর্জন ও স্বর্গের ধন", subtitle: "সৎ উপার্জন • দৃষ্টিপবিত্রতা", detail: "পরের জিনিস না বলে নেওয়াই চুরি; মানুষের শ্রমের ফসল রক্ষা করব। মলয় বাইবেল-প্রার্থনায় সুমনার কাছে ভুল শোধরায়।" },
      { badge: "৪র্থ/৫ম আজ্ঞা", title: "পিতা-মাতার বাধ্যতা", subtitle: "যৌথ পরিবার ও মর্যাদা", detail: "দাদা-দাদি-কাকা-পিসি যৌথ পরিবারের সদস্য; বৃদ্ধ পিতা-মাতার দায়িত্ব নিলে মানুষ নিজেকেই মহিমান্বিত করে।" },
      { badge: "৯ম/১০ম আজ্ঞা", title: "লোভ বর্জন ও সৎপথ", subtitle: "নাথান-দাউদ • যুদাস • শ্যামলা", detail: "টাকার লোভে যুদাস পাপ করে; প্রবক্তা নাথান দাউদকে সচেতন করেন; তিরস্কার সত্ত্বেও শ্যামলা সৎপথে অটল থাকেন।" },
    ],
  },
  "c4-chr-ch2-jishu-ishwor-o-manush": {
    heading: "বাণী-যোহন, নাজারেথ ও সাগরের ঝড় থামানো ল্যাব",
    items: [
      { badge: "রক্তমাংসের বাণী", title: "যোহনের সাক্ষ্য ও অধিকার", subtitle: "আদিতে বাণী ছিল", detail: "যোহন আলোর সাক্ষ্য দেন; বাণী রক্তমাংসের মানুষ হয়ে আসেন ও বিশ্বাসীরা বিনাশ না হয়ে ঈশ্বর-সন্তান হওয়ার অধিকার পায়।" },
      { badge: "নাজারেথ • ১২ বছর", title: "যীশুর মানবীয় জীবন", subtitle: "যোসেফ-মারীয়া • নিস্তারপর্ব", detail: "৩০ বছর বাধ্য হয়ে নাজারেথে বেড়ে ওঠা, ১২ বছরে নিস্তারপর্বে যিরুশালেমে শাস্ত্রগুরুদের মাঝে ও বিধবার শোকে করুণা।" },
      { badge: "সাগরের ওপারে • ৪র্থ প্রহর", title: "‘শান্ত হও, স্থির হও!’", subtitle: "ঝড় স্তব্ধ ও জলে হাঁটা", detail: "নৌকায় বাতাসকে ধমক দিয়ে ঝড় থামানো, মৃতকে জীবনদান ও ৪র্থ প্রহরে জলে হেঁটে পিতরকে বিশ্বাসে দৃঢ় করা।" },
      { badge: "সিমোন পিতরকে ৩ প্রশ্ন", title: "মেষদের পালনের দায়িত্ব", subtitle: "ভালোবাসা ও সেবা", detail: "পিতাকে আনুগত্য দেখিয়ে ক্রুশ মৃত্যু বরণের পর পিতরকে ৩ বার প্রশ্ন করে মেষশাবকদের পালনের দায়িত্ব দেন।" },
    ],
  },
  "c4-chr-ch3-udarota-o-nyay-onyaybodh": {
    heading: "উদারতা, সদাচার, সহমর্মিতা ও ন্যায়বিচার স্টুডিও",
    items: [
      { badge: "২ মুদ্রা • ৫ রুটি-২ মাছ", title: "বিধবা ও ৫০০০ জনকে আহার", subtitle: "আন্দ্রিয় • ১২ ঝুড়ি", detail: "অভাবেও সব দেওয়ায় বিধবার দান শ্রেষ্ঠ; আন্দ্রিয়ের ৫ রুটি ও ২ মাছে ৫০০০ জনকে খাইয়ে ১২ ঝুড়ি তোলা হয়।" },
      { badge: "সুমন • সুরেশ-রতন", title: "সদাচার ও শিশুমর্যাদা", subtitle: "কাফার্নাউমে আশীর্বাদ", detail: "সুমন ভুল স্বীকার করে সত্য বলে; যীশু শিশুদের ভালোবাসেন ও সুরেশ-রতনের মতো নিজেদের ক্ষুদ্র করলে স্বর্গরাজ্যে শ্রেষ্ঠ।" },
      { badge: "লাজার ও চন্দনা-মোহনা", title: "সহমর্মিতা ও দেশপ্রেম", subtitle: "৪ টাকার কর", detail: "মার্থার শোকে গুহা থেকে লাজারকে জীবনদান, মোহনার ডাক্তার বাবার চিকিৎসা ও মাছের মুদ্রায় মন্দিরের কর প্রদান।" },
      { badge: "সক্কেয় • শৌল • ৩ যুবক", title: "রূপান্তর ও শলোমনের বিচার", subtitle: "৭ গুণ আগুন • সত্য জয়", detail: "সক্কেয়ের মন পরিবর্তন ও দামাস্কাসে শৌলের দৃষ্টিলাভ; ৭ গুণ আগুনেও ৩ যুবক রক্ষা পান ও শলোমন প্রকৃত মাকে বিচার করেন।" },
    ],
  },
  "c4-chr-ch4-shantipurno-sohabosthan": {
    heading: "মাদার তেরেজা, ফাদার বব, লাজার ও সংলাপ ল্যাব",
    items: [
      { badge: "৪ ধর্ম • পোপ", title: "ঈশ্বর ও প্রতিবেশী প্রেম", subtitle: "‘আমি তোমাদের বিশ্রাম দেবো’", detail: "বাংলাদেশে ৪ প্রধান ধর্ম ও কাথলিক পোপ; অদৃশ্য ঈশ্বরকে ভালোবাসা প্রতিবেশীর সেবায় প্রকাশিত হয়।" },
      { badge: "এলিজাবেথ • সারাহ্ ইসলাম", title: "সেবার জীবন্ত সাক্ষ্য", subtitle: "কিডনি-কর্নিয়া • মারীয়া", detail: "যুদেয়ায় গর্ভবতী এলিজাবেথকে মারীয়ার ৩ মাস সেবা, মাদার তেরেজার আর্তসেবা ও সারাহ্ ইসলামের কিডনি-কর্নিয়া দান।" },
      { badge: "সাইকেল • ধনী ও লাজার", title: "ফাদার বব ভাই ও উদারতা", subtitle: "বিশ্ব ভ্রাতৃত্ব", detail: "গরিব লাজার স্বর্গে যায় ও বিলাসী ধনী নরকে; সাইকেলে ঘুরে ফাদার বব দরিদ্রের পাশে থেকে মানবতার সেবা করেছেন।" },
      { badge: "ত্রিত্ব ও কুয়োর ধার", title: "সামারীয় নারীর সাথে সংলাপ", subtitle: "অসাম্প্রদায়িক সম্প্রীতি", detail: "এক ঈশ্বরের তিন ব্যক্তি; কুসংস্কার-অন্ধবিশ্বাস-গোঁড়ামি পরিহার করে সামারীয় নারীর সাথে সংলাপের মতো সহাবস্থান।" },
    ],
  },
  "c4-chr-ch5-jolobayu-o-dayitto": {
    heading: "জলবায়ু, নোহের জাহাজ, এদেন উদ্যান ও ‘লাউদাতো সি’",
    items: [
      { badge: "৩০–৩৫ বছরের গড়", title: "আবহাওয়া ও জলবায়ু সংকট", subtitle: "CO₂ ও গ্রিনহাউস গ্যাস", detail: "অপরিকল্পিত শিল্পায়ন ও বন উজাড়ে CO₂ বেড়ে বরফ গলে সমুদ্রপৃষ্ঠ উঠছে এবং তাপপ্রবাহ, খরা ও ব্যাধি বাড়ছে।" },
      { badge: "৪০ দিনের মহাপ্লাবন", title: "নোহর জাহাজ ও বংশরক্ষা", subtitle: "প্রতি প্রাণীর ১ জোড়া", detail: "ঈশ্বরের আজ্ঞায় নোহ বিশাল জাহাজ বানিয়ে পরিবার ও সব প্রাণীর এক জোড়া করে তুলে ৪০ দিনের প্লাবন থেকে বাঁচান।" },
      { badge: "১ম গ্রন্থ আদিপুস্তক", title: "এদেন উদ্যান ও বৃক্ষ-ক্রুশ", subtitle: "জীবনবৃক্ষ ও জ্ঞানবৃক্ষ", detail: "আদিপুস্তকে পূর্বদিকে ফলদ বৃক্ষের এদেন উদ্যান ও রক্ষণাবেক্ষণের নির্দেশ; মুক্তির প্রতীক ক্রুশও বৃক্ষ নির্মিত!" },
      { badge: "‘তোমার প্রশংসা হোক’", title: "পোপ ফ্রান্সিসের লাউদাতো সি", subtitle: "অভিন্ন বসতবাটি রক্ষা", detail: "পোপ ফ্রান্সিস বলেন—‘আমরা সবাই যেন ঈশ্বরের সৃষ্টির যত্ন করি’ এবং বনায়ন ও কার্বন কমিয়ে পৃথিবী বাঁচাই।" },
    ],
  },
};

function getSubjectTheme(deckId: string) {
  if (deckId.startsWith("c4-isl-")) {
    return { activeBg: "bg-emerald-600 border-emerald-300", labelText: "text-[#006A4E]", badgeBg: "bg-emerald-600", icon: "☪️" };
  }
  if (deckId.startsWith("c4-hin-")) {
    return { activeBg: "bg-orange-600 border-orange-300", labelText: "text-orange-700", badgeBg: "bg-orange-600", icon: "🕉️" };
  }
  if (deckId.startsWith("c4-bud-")) {
    return { activeBg: "bg-amber-600 border-amber-300", labelText: "text-amber-800", badgeBg: "bg-amber-600", icon: "☸️" };
  }
  return { activeBg: "bg-indigo-600 border-indigo-300", labelText: "text-sky-800", badgeBg: "bg-indigo-600", icon: "✝️" };
}

export default function Class4Religion2026VisualStage({
  deckId,
  slideId,
  deck,
  playChime,
  handleSpeak,
  isFullTheater = false,
}: DomainVisualStageProps) {
  const defaultTab: ReligionStageTab =
    slideId === 2 ? "vocab" : slideId === 4 ? "dialogue" : "studio";

  const [tabOverride, setTabOverride] = useState<{ ctx: string; tab: ReligionStageTab } | null>(null);
  const currentCtx = `${deckId}:${slideId}`;
  const activeTab: ReligionStageTab =
    tabOverride && tabOverride.ctx === currentCtx ? tabOverride.tab : defaultTab;

  const [idx, setIdx] = useState(0);
  const [vocabIdx, setVocabIdx] = useState(0);

  const theme = getSubjectTheme(deckId);
  const labData = C4_RELIGION_LAB_DATA[deckId];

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
    setTabOverride({ ctx: currentCtx, tab });
    playChime("click");
  };

  const renderCardGridLab = (heading: string, items: LabCardItem[]) => {
    const active = items[idx % items.length];
    return (
      <div className="flex-1 flex flex-col justify-between gap-2">
        <span className="text-[11px] font-bold text-slate-700">{heading}</span>
        <div className="grid grid-cols-2 gap-1.5">
          {items.map((item, i) => (
            <button
              key={item.title}
              type="button"
              onClick={() => {
                setIdx(i);
                playChime("click");
                handleSpeak(`${item.title}। ${item.detail}`);
              }}
              className={`p-2 rounded-xl border text-left transition-all cursor-pointer min-w-0 ${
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
              title="বিস্তারিত শুনুন"
            >
              <Volume2 className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    );
  };

  const activeWord = vocabList.length > 0 ? vocabList[vocabIdx % vocabList.length] : null;

  return (
    <div
      className={`w-full rounded-3xl vs-storybook-canvas border shadow-xs p-3.5 sm:p-5 flex flex-col justify-between text-slate-800 select-none ${
        isFullTheater ? "min-h-[430px]" : "min-h-[340px]"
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
              ৪র্থ শ্রেণি • {deck.subject} • NCTB ২০২৬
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
      {activeTab === "studio" && labData && renderCardGridLab(labData.heading, labData.items)}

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
                  <span className="text-sm mr-1">{w.icon || theme.icon}</span>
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
