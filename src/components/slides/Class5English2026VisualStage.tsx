"use client";

import { useState } from "react";
import { Volume2, CheckCircle2, RotateCcw } from "lucide-react";
import { toBnDigits } from "@/utils/bnDigits";
import type { DomainVisualStageProps } from "./BanglaSahityaVisualStage";

const U1_CLAP_WORDS = [
  { parts: ["en", "JOY"], stressIdx: 1, full: "enjoy", bn: "উপভোগ করা" },
  { parts: ["WON", "der", "ful"], stressIdx: 0, full: "wonderful", bn: "চমৎকার" },
  { parts: ["bi", "o", "GRAPH", "ies"], stressIdx: 2, full: "biographies", bn: "জীবনীগ্রন্থ" },
  { parts: ["NEIGH", "bour", "hood"], stressIdx: 0, full: "neighbourhood", bn: "পাড়া / মহল্লা" },
  { parts: ["com", "PU", "ter"], stressIdx: 1, full: "computer", bn: "কম্পিউটার" },
  { parts: ["po", "TA", "to"], stressIdx: 1, full: "potato", bn: "আলু" },
  { parts: ["thir", "TEEN"], stressIdx: 1, full: "thirteen", bn: "তেরো (১৩)" },
  { parts: ["THIR", "ty"], stressIdx: 0, full: "thirty", bn: "ত্রিশ (৩০)" },
];

const U1_INTONATION_ITEMS = [
  { text: "My name is Rina.", dir: "down" as const, rule: "Statement → স্বর নিচে নামে (↘)" },
  { text: "Are you new here?", dir: "up" as const, rule: "Yes/No Question → স্বর ওপরে ওঠে (↗)" },
  { text: "What about your hobby?", dir: "down" as const, rule: "Wh-Question → স্বর নিচে নামে (↘)" },
  { text: "Can you speak English?", dir: "up" as const, rule: "Yes/No Question → স্বর ওপরে ওঠে (↗)" },
  { text: "Do you like fruits?", dir: "up" as const, rule: "Yes/No Question → স্বর ওপরে ওঠে (↗)" },
  { text: "Why are you late today?", dir: "down" as const, rule: "Wh-Question → স্বর নিচে নামে (↘)" },
];

const U2_GARDEN_ZONES = [
  {
    title: "Flower Bed (ফুলের বাগান)",
    emoji: "🌻",
    english: "A swarm of butterflies dances on roses, sunflowers, jasmines and marigolds.",
    bangla: "গোলাপ, সূর্যমুখী, বেলি ও গাঁদা ফুলের ওপর একঝাঁক প্রজাপতি (swarm) নেচে বেড়ায়।",
  },
  {
    title: "Corner Ditch (কোণের ডোবা)",
    emoji: "🐸",
    english: "There is a ditch near the corner of the garden. A group of frogs live there.",
    bangla: "বাগানের কোণের কাছে ছোট ডোবায় একদল ব্যাঙ (a group of frogs) বাস করে।",
  },
  {
    title: "Nearby Trees (পাশের গাছপালা)",
    emoji: "🐦",
    english: "Sometimes, we see a flock of birds sitting on the nearby trees, singing sweet songs.",
    bangla: "পাশের গাছে একঝাঁক পাখি (a flock of birds) বসে মিষ্টি গান গায়।",
  },
  {
    title: "Tools & Compost (যন্ত্র ও জৈব সার)",
    emoji: "🧑‍🌾",
    english: "We use a set of gardening tools like spades, rakes, and sickles, and add compost to make the soil fertile.",
    bangla: "কোদাল, আঁচড়া ও কাস্তে দিয়ে আগাছা পরিষ্কার করে মাটিতে জৈব সার (compost) মেশানো হয়।",
  },
];

const U2_COLLECTIVE_CARDS = [
  { group: "People", phrase: "a band of musicians", bn: "একদল সংগীতশিল্পী", emoji: "🎸" },
  { group: "People", phrase: "a team of actors", bn: "অভিনেতাদের একটি দল", emoji: "🎭" },
  { group: "Animals", phrase: "a swarm of butterflies", bn: "একঝাঁক প্রজাপতি", emoji: "🦋" },
  { group: "Animals", phrase: "a herd of deer", bn: "একপাল হরিণ", emoji: "🦌" },
  { group: "Animals", phrase: "a flock of sheep", bn: "একপাল ভেড়া", emoji: "🐑" },
  { group: "Things", phrase: "a fleet of ships", bn: "জাহাজের বহর", emoji: "🚢" },
  { group: "Things", phrase: "a bunch of flowers", bn: "একগুচ্ছ ফুল", emoji: "💐" },
  { group: "Things", phrase: "a pair of shoes", bn: "একজোড়া জুতা", emoji: "👟" },
];

const U3_ANTONYMS = [
  { word: "strong", opp: "weak", bn: "শক্তিশালী ↔ দুর্বল", emoji: "💪" },
  { word: "dark", opp: "light", bn: "অন্ধকার ↔ আলো", emoji: "💡" },
  { word: "near", opp: "far", bn: "কাছে ↔ দূরে", emoji: "📍" },
  { word: "clean", opp: "dirty", bn: "পরিষ্কার ↔ ময়লা", emoji: "✨" },
  { word: "quiet", opp: "loud", bn: "শান্ত ↔ উঁচু স্বর", emoji: "🤫" },
  { word: "cold", opp: "warm", bn: "ঠান্ডা ↔ উষ্ণ", emoji: "☕" },
];

const U4_ARTICLE_DRILLS = [
  { blank: "___ uncle", ans: "an", sample: "I have an uncle who is a firefighter.", rule: "'uncle' স্বরধ্বনি (vowel sound) দিয়ে শুরু, তাই 'an'।" },
  { blank: "___ small village", ans: "a", sample: "He lives in a small village.", rule: "'small' ব্যঞ্জনধ্বনি (consonant sound) দিয়ে শুরু, তাই 'a'।" },
  { blank: "___ Meghna river", ans: "the", sample: "The Meghna is a big river.", rule: "নদীর নির্দিষ্ট নামের আগে সর্বদা 'the' বসে।" },
  { blank: "___ old building", ans: "an", sample: "The child was trapped in an old building.", rule: "'old' স্বরধ্বনি দিয়ে শুরু, তাই 'an'।" },
  { blank: "___ elephant", ans: "an", sample: "I saw a lion and an elephant in the zoo.", rule: "'elephant' স্বরধ্বনি দিয়ে শুরু, তাই 'an'।" },
  { blank: "___ sun", ans: "the", sample: "The sun shines brightly in the sky.", rule: "পৃথিবীতে অদ্বিতীয় বস্তুর আগে 'the' বসে।" },
];

const U5_APPLICATION_PARTS = [
  { id: 1, label: "1. Date", line: "21 April 2026", tip: "আবেদনপত্রের একদম ওপরে বাম পাশে তারিখ লিখতে হয়।" },
  { id: 2, label: "2. Recipient", line: "The Headteacher, Raipur Government Primary School, Lakshmipur", tip: "যাঁর কাছে আবেদন করা হচ্ছে তাঁর পদবি ও বিদ্যালয়ের ঠিকানা।" },
  { id: 3, label: "3. Subject", line: "Subject: Application for leave in advance.", tip: "এক লাইনে আবেদনের মূল বিষয় স্পষ্টভাবে লিখতে হয়।" },
  { id: 4, label: "4. Salutation", line: "Dear Sir, / Dear Madam,", tip: "সম্মানসূচক সম্ভাষণ এবং শেষে কমা (,)।" },
  { id: 5, label: "5. Body", line: "With due respect, I would like to state that I am Rashed Alam, a student of Class Five... Therefore, I kindly request you to grant me leave in advance and oblige thereby.", tip: "আবেদনের কারণ ও বিনীত অনুরোধ।" },
  { id: 6, label: "6. Closing", line: "Yours obediently,", tip: "বিদায়ী সৌজন্য প্রকাশ এবং শেষে কমা (,)।" },
  { id: 7, label: "7. Applicant", line: "Rashed Alam • Roll-04, Section-A, Class-Five", tip: "নিচে আবেদনকারীর নাম, রোল, শাখা ও শ্রেণি।" },
];

const U6_INDONESIA_CARDS = [
  {
    title: "17,000+ Islands",
    emoji: "🏝️",
    english: "Indonesia is made up of more than 17,000 islands, including Bali, Java, Sumatra, and Kalimantan.",
    bangla: "ইন্দোনেশিয়া ১৭,০০০-এরও বেশি দ্বীপ নিয়ে গঠিত; প্রধান দ্বীপ বালি, জাভা, সুমাত্রা ও কালিমantan।",
  },
  {
    title: "Bali Sea Beach",
    emoji: "🌊",
    english: "Bali is one of the most popular sea beaches of the world with warm and sunny weather.",
    bangla: "উষ্ণ ও রৌদ্রোজ্জ্বল আবহাওয়ার জন্য বালি বিশ্বের অন্যতম জনপ্রিয় সমুদ্রসৈকত।",
  },
  {
    title: "Jakarta (Capital)",
    emoji: "🏙️",
    english: "Intan lives in Jakarta, the capital city of Indonesia, and speaks Indonesian.",
    bangla: "ইনতান রাজধানী জাকার্তায় বাস করে এবং ইন্দোনেশীয় ভাষায় কথা বলে।",
  },
  {
    title: "Nasi Goreng",
    emoji: "🍛",
    english: "Nasi Goreng is a delicious traditional dish of fried rice with chicken, egg, and vegetables.",
    bangla: "নাসি গোরেং হলো মুরগির মাংস, ডিম ও সবজি মেশানো সুস্বাদু ঐতিহ্যবাহী ফ্রাইড রাইস।",
  },
];

const U6_EMAIL_PARTS = [
  { part: "1. Recipient (To)", sample: "intan_jakarta@gmail.com", bn: "যাকে ইমেইল পাঠানো হচ্ছে তার ইমেইল ঠিকানা।" },
  { part: "2. Subject Line", sample: "About my country Bangladesh", bn: "সংক্ষেপে ইমেইলের মূল বিষয়।" },
  { part: "3. Greetings", sample: "Dear Intan,", bn: "আন্তরিক সম্ভাষণ দিয়ে শুরু।" },
  { part: "4–6. Opening, Body & Closing", sample: "Thank you for your lovely email! Bangladesh is a land of rivers with Cox's Bazar, the Sundarbans, and delicious biryani & pithas. Please visit us soon!", bn: "কুশল বিনিময়, মূল বর্ণনা এবং সমাপনী বাক্য।" },
  { part: "7–8. Close & Sender Name", sample: "Your friend, Shahin", bn: "বিদায়ী সম্ভাষণ ও প্রেরকের নাম।" },
];

const U7_REMAL_SEQUENCE = [
  { code: "c", step: 1, english: "c) Weather announcements warned everyone about Cyclone 'Remal'.", bn: "আবহাওয়া বার্তায় ঘূর্ণিঝড় 'রেমাল'-এর সতর্কবার্তা প্রচার করা হলো।" },
  { code: "a", step: 2, english: "a) Strong winds and heavy rain hit the coastal villages.", bn: "উপকূলীয় গ্রামগুলোতে প্রচণ্ড বাতাস ও ভারী বৃষ্টি শুরু হলো।" },
  { code: "e", step: 3, english: "e) The dense mangrove trees of the Sundarbans slowed down the storm and waves.", bn: "সুন্দরবনের ঘন ম্যানগ্রোভ গাছপালা ঝড় ও উঁচু ঢেউয়ের গতি কমিয়ে দিল।" },
  { code: "d", step: 4, english: "d) Villagers stayed safe inside the cyclone shelter.", bn: "গ্রামবাসী সাইক্লোন শেল্টারে নিরাপদে আশ্রয় নিল।" },
  { code: "b", step: 5, english: "b) Next morning, everyone thanked the Sundarbans for protecting their lives.", bn: "পরদিন সকালে জীবন রক্ষার জন্য সবাই সুন্দরবনের প্রতি কৃতজ্ঞতা জানাল।" },
];

const U8_CLOCK_PRESETS = [
  { label: "9:00 a.m.", hour: 9, min: 0, words: "Nine o'clock in the morning", event: "Started journey from school by bus (সকাল ৯টায় যাত্রা শুরু)" },
  { label: "10:15 a.m.", hour: 10, min: 15, words: "Quarter past ten", event: "Activity 3.2: 15 minutes past 10 in the morning (সোয়া দশটা)" },
  { label: "10:30 a.m.", hour: 10, min: 30, words: "Half past ten", event: "Started visiting the galleries after documentary (সাড়ে দশটা)" },
  { label: "10:45 a.m.", hour: 10, min: 45, words: "Quarter to eleven", event: "Activity 3.2: 15 minutes to 11 in the morning (পৌনে এগারোটা)" },
  { label: "12:30 p.m.", hour: 12, min: 30, words: "Half past twelve (noon)", event: "Left the Liberation War Museum (দুপুর ১২:৩০ মিনিট — p.m.)" },
  { label: "8:45 p.m.", hour: 8, min: 45, words: "Quarter to nine at night", event: "Activity 3.1.1: Evening/night time uses p.m. (রাত ৮:৪৫)" },
];

const U9_SPORTS_FLAGS = [
  { flag: "🟢 Green Flag", side: "West Side (পশ্চিম)", time: "9:30 a.m. (Half past nine)", event: "100-meter race (Girls)", speak: "Girls' 100-meter race starts at half past nine at the green flag area on the west side." },
  { flag: "🔴 Red Flag", side: "East Side (পূর্ব)", time: "9:45 a.m. (Quarter to ten)", event: "100-meter race (Boys)", speak: "Boys' 100-meter race starts from quarter to ten at the red flag area on the east side." },
  { flag: "🔵 Blue Flag", side: "South Side (দক্ষিণ)", time: "10:15 a.m. (Quarter past ten)", event: "Tennis ball throw (Boys)", speak: "Boys' tennis ball throw begins at quarter past ten at the blue flag area on the south side." },
  { flag: "🟡 Yellow Flag", side: "North Side (উত্তর)", time: "10:30 a.m. (Half past ten)", event: "Tennis ball throw (Girls)", speak: "Girls' tennis ball throw starts at half past ten at the yellow flag area on the north side." },
];

const U10_SWING_LEVELS = [
  {
    level: "Stanza 1 • Up in the Air So Blue",
    badge: "🌤️ নীল আকাশে",
    lines: "How do you like to go up in a swing, Up in the air so blue? Oh, I do think it the pleasantest thing Ever a child can do!",
    sights: "শিশুটির কাছে দোলনায় চড়ে নীল বাতাসে ভেসে ওঠা পৃথিবীর সবচেয়ে আনন্দদায়ক কাজ!",
  },
  {
    level: "Stanza 2 • Over the Garden Wall",
    badge: "🏞️ দেয়ালের ওপারে",
    lines: "Up in the air and over the wall, Till I can see so wide, Rivers and trees and cattle and all Over the countryside—",
    sights: "দেয়ালের ওপরে উঠলে নদী (rivers), গাছপালা (trees), গবাদি পশু (cattle) ও বিস্তৃত গ্রামাঞ্চল দেখা যায়।",
  },
  {
    level: "Stanza 3 • Looking Straight Down",
    badge: "🏡 সবুজ বাগান ও ছাদ",
    lines: "Till I look down on the garden green, Down on the roof so brown— Up in the air I go flying again, Up in the air and down!",
    sights: "নিচে নামার সময় সবুজ বাগান (garden green) ও বাদামি ছাদ (roof so brown) দেখে আবার ওপরে উড়ে যাওয়া!",
  },
];

const U10_RHYME_PAIRS = [
  { w1: "swing", w2: "thing", stanza: "Stanza 1", bn: "দোলনা — কাজ/জিনিস" },
  { w1: "blue", w2: "do", stanza: "Stanza 1", bn: "নীল — করা" },
  { w1: "wall", w2: "all", stanza: "Stanza 2", bn: "দেয়াল — সবকিছু" },
  { w1: "wide", w2: "countryside", stanza: "Stanza 2", bn: "প্রশস্ত — গ্রামাঞ্চল" },
  { w1: "brown", w2: "down", stanza: "Stanza 3", bn: "বাদামি — নিচে" },
  { w1: "green", w2: "again", stanza: "Stanza 3 (Near-rhyme)", bn: "সবুজ — আবার" },
];

const U11_PREPOSITION_SCENES = [
  { prep: "in front of", emoji: "🚙🏠", sentence: "The jeep is in front of the house.", bn: "জিপ গাড়িটি বাড়ির সামনে দাঁড়িয়ে আছে।" },
  { prep: "opposite to", emoji: "🏫🌳", sentence: "The school is opposite to the park.", bn: "বিদ্যালয়টি পার্কের ঠিক বিপরীত পাশে অবস্থিত।" },
  { prep: "next to", emoji: "🐄🛖", sentence: "The cow is next to the cow-shed.", bn: "গরুটি গোয়ালঘরের ঠিক পাশে দাঁড়িয়ে আছে।" },
  { prep: "behind", emoji: "👧🌳", sentence: "The girl is behind the tree.", bn: "মেয়েটি গাছের পেছনে দাঁড়িয়ে আছে।" },
  { prep: "outside", emoji: "🦋🪟", sentence: "The butterflies are outside the window.", bn: "প্রজাপতিগুলো জানালার বাইরে উড়ছে।" },
];

const U11_JENNY_MAP_STEPS = [
  { step: 1, spot: "🚉 Start journey (Next to Train station)", dir: "Start next to the Train station and go straight ahead.", bn: "ট্রেন স্টেশনের পাশ থেকে সোজা সামনে এগিয়ে যাও।" },
  { step: 2, spot: "🏦 Turn right at the Crossroads", dir: "Turn right onto the main road past the Bank and Post Office.", bn: "চৌরাস্তার মোড়ে ডানে ঘুরে ব্যাংক ও পোস্ট অফিসের পাশ দিয়ে এগিয়ে যাও।" },
  { step: 3, spot: "🕌 Past Masjid, Library & School", dir: "Walk straight past the Masjid and Library on your left, opposite the School.", bn: "বাম পাশে মসজিদ ও লাইব্রেরি এবং ডান পাশে স্কুল অতিক্রম করো।" },
  { step: 4, spot: "🏛️ English Language Club!", dir: "You will find the English Language Club on your left at the end of the road!", bn: "রাস্তার শেষে বাম পাশে ইংলিশ ল্যাঙ্গুয়েজ ক্লাব পৌঁছে গেছ!" },
];

const U12_TASTE_ITEMS = [
  { food: "Singara (সিঙাড়া)", emoji: "🥟", taste: "spicy", sentence: "The singara tastes spicy.", bn: "সিঙাড়া খেতে ঝাল ও মসলাদার (spicy)।" },
  { food: "Olive (জলপাই)", emoji: "🫒", taste: "sour", sentence: "Green olives taste sour.", bn: "কাঁচা জলপাই খেতে টক (sour)।" },
  { food: "Ripe Mango (পাকা আম)", emoji: "🥭", taste: "sweet", sentence: "Ripe yellow mangoes taste sweet and delicious.", bn: "পাকা হলুদ আম খেতে মিষ্টি ও সুস্বাদু (sweet)।" },
  { food: "Bitter Gourd (করলা)", emoji: "🥒", taste: "bitter", sentence: "Bitter gourd tastes bitter, but it keeps us healthy.", bn: "করলা খেতে তেতো (bitter), কিন্তু শরীরের জন্য খুব উপকারী।" },
];

const U12_MODAL_DRILLS = [
  { prompt: "We ___ wash foods properly before cooking.", ans: "must", why: "রান্নার আগে খাবার ধোয়া স্বাস্থ্যরক্ষায় বাধ্যতামূলক (compulsory), তাই 'must'।" },
  { prompt: "We ___ eat junk food because it can make us sick.", ans: "shouldn't", why: "ক্ষতিকর খাবার না খাওয়ার পরামর্শ দিতে 'shouldn't' বসে।" },
  { prompt: "We ___ take plenty of fruits and vegetables for energy.", ans: "should", why: "সুস্থ অভ্যাসের পরামর্শ দিতে 'should' বসে।" },
  { prompt: "We ___ always drink pure water.", ans: "must", why: "বিশুদ্ধ পানি পান করা অপরিহার্য, তাই 'must' বসে।" },
];

const U13_WORD_FACTORY = [
  { root: "happy", built: ["unhappy (বিষণ্ন)", "happily (আনন্দে)", "happiness (সুখ)"], speak: "happy, unhappy, happily, happiness" },
  { root: "magic", built: ["magical (জাদুকরী)", "magically (জাদুকরীভাবে)"], speak: "magic, magical, magically" },
  { root: "agree", built: ["disagree (দ্বিমত করা)", "agreement (সম্মতি)", "disagreement (মতভেদ)"], speak: "agree, disagree, disagreement" },
  { root: "create", built: ["recreate (পুনঃসৃষ্টি)", "creation (সৃষ্টি)", "creator (স্রষ্টা)"], speak: "create, recreate, creation" },
  { root: "appear", built: ["disappear (অদৃশ্য হওয়া)", "reappear (পুনরায় দেখা দেওয়া)"], speak: "appear, disappear, reappear" },
  { root: "act", built: ["react (প্রতিক্রিয়া জানানো)", "action (কাজ)", "actor (অভিনেতা)"], speak: "act, react, action, actor" },
];

const U14_DEVICES = [
  { name: "Braille Book", emoji: "📖", use: "Helps people who cannot see read with their fingers.", bn: "দৃষ্টিপ্রতিবন্ধী মানুষেরা আঙুলের স্পর্শে ব্রেইল বই পড়েন।" },
  { name: "10X Magnifying Glass", emoji: "🔍", use: "Makes tiny letters look big and clear for people with low vision.", bn: "ক্ষীণদৃষ্টির মানুষের জন্য ছোট লেখা বড় করে দেখায়।" },
  { name: "Wheelchair", emoji: "♿", use: "Lipi uses a wheelchair to move to school and play chess!", bn: "লিপি হুইলচেয়ারে চলাফেরা করেই স্কুলের দাবা চ্যাম্পিয়ন হয়েছে!" },
  { name: "Hearing Aid", emoji: "🦻", use: "Helps people who have trouble hearing listen clearly.", bn: "শ্রবণজনিত সমস্যায় স্পষ্টভাবে শব্দ শুনতে সাহায্য করে।" },
];

const U14_PROFESSIONS = [
  { subj: "I", verb: "want to be", role: "a primary school teacher", bn: "আমি একজন প্রাথমিক বিদ্যালয়ের শিক্ষক হতে চাই।" },
  { subj: "Lipi", verb: "wants to be", role: "a teacher like Ms. Anita", bn: "লিপি মিস অনীতার মতো একজন শিক্ষক হতে চায়।" },
  { subj: "He", verb: "wants to be", role: "a doctor", bn: "সে একজন চিকিৎসক হতে চায়।" },
  { subj: "She", verb: "wants to be", role: "a painter", bn: "সে একজন চিত্রশিল্পী হতে চায়।" },
  { subj: "We", verb: "want to be", role: "helpful scientists", bn: "আমরা মানবকল্যাণে বিজ্ঞানী হতে চাই।" },
];

const U15_WITNESSES = [
  { creature: "🕷️ The Spider", sight: "Petals drop from the rose", stanza: "Who saw the petals drop from the rose? I, said the spider, But nobody knows.", bn: "মাকড়সা নীরবে গোলাপের পাপড়ি ঝরা দেখেছে।" },
  { creature: "🐟 The Fish", sight: "Sunset flash on a bird", stanza: "Who saw the sunset flash on a bird? I, said the fish, But nobody heard.", bn: "মাছ জলের নিচ থেকে পাখির গায়ে সূর্যাস্তের ঝিলিক দেখেছে।" },
  { creature: "🕊️ The Sea Pigeon", sight: "Fog come over the sea", stanza: "Who saw the fog come over the sea? I, said the sea pigeon, Only me.", bn: "সামুদ্রিক পায়রা সমুদ্রের বুকে কুয়াশা নামতে দেখেছে।" },
  { creature: "🦉 The Night Owl", sight: "First green light of the sun", stanza: "Who saw the first green light of the sun? I, said the night owl, The only one.", bn: "রাতের পেঁচা ভোরের প্রথম সবুজাভ সূর্যালোক দেখেছে।" },
  { creature: "🦊 The Gray Fox", sight: "Moss creep over the stone", stanza: "Who saw the moss creep over the stone? I, said the gray fox, All alone.", bn: "ধূসর শিয়াল একাকী পাথরের ওপর শ্যাওলা জমতে দেখেছে।" },
];

const U15_RHYMES = [
  { w1: "rose", w2: "knows", bn: "গোলাপ — জানে" },
  { w1: "bird", w2: "heard", bn: "পাখি — শুনেছে" },
  { w1: "sea", w2: "me", bn: "সমুদ্র — আমি" },
  { w1: "sun", w2: "one", bn: "সূর্য — একজন" },
  { w1: "stone", w2: "alone", bn: "পাথর — একাকী" },
];

const U16_TREE_STAGES = [
  { stage: "1. Leaves & Shade", emoji: "👑", quote: "Every day the boy gathered leaves to make crowns and slept in her shade.", feeling: "And the tree was happy! 💚", bn: "ছোটবেলায় পাতার মুকুট ও শীতল ছায়ায় খেলাধুলা।" },
  { stage: "2. Apples for Money", emoji: "🍎", quote: "Take my apples, Boy, and sell them in the city.", feeling: "And the tree was happy! 💚", bn: "যৌবনে টাকার প্রয়োজনে সব আপেল দিয়ে দেওয়া।" },
  { stage: "3. Branches for House", emoji: "🏠", quote: "You may cut off my branches and build a house to keep warm.", feeling: "And the tree was happy! 💚", bn: "ঘর তৈরির জন্য নিজের ডালপালা দিয়ে দেওয়া।" },
  { stage: "4. Trunk for Boat", emoji: "🛶", quote: "Cut down my trunk and make a boat to sail away.", feeling: "The tree was happy, but not really... 💔", bn: "দূরে যাওয়ার নৌকা বানাতে মূল কাণ্ডটিও দিয়ে দেওয়া।" },
  { stage: "5. Quiet Old Stump", emoji: "🪵", quote: "Come, Boy, sit down and rest on my old stump.", feeling: "And the tree was truly happy again! 🌟", bn: "বৃদ্ধ বয়সে ক্লান্ত মানুষটিকে গুঁড়িতে বসে বিশ্রামের জায়গা দেওয়া।" },
];

const U16_WH_ITEMS = [
  { wh: "Who", use: "people (ব্যক্তি)", q: "Who loved the tree very much?", ans: "The boy loved the tree very much." },
  { wh: "What", use: "things/actions (বস্তু/কাজ)", q: "What did the boy sell in the city?", ans: "He sold the apples in the city." },
  { wh: "Where", use: "places (স্থান)", q: "Where would he sleep when tired?", ans: "He would sleep in her shade." },
  { wh: "When", use: "time (সময়)", q: "When did the boy come back?", ans: "He came back after a long time." },
  { wh: "Why", use: "reasons (কারণ)", q: "Why could the boy not climb the tree?", ans: "Because he grew up." },
  { wh: "Whose", use: "ownership (মালিকানা)", q: "Whose book is this?", ans: "This is Rina's favourite book." },
];

const U17_PARAGRAPH_PARTS = [
  { label: "1. Topic Sentence", text: "I love playing football.", bn: "অনুচ্ছেদের প্রথম বাক্যে মূল বিষয় পরিচয় করানো হয়।" },
  { label: "2. Supporting Sentences", text: "Football is a fun sport. We get to run around and kick a ball.", bn: "মূল বাক্যকে সমর্থন করে ২টি বাক্য।" },
  { label: "3. Details", text: "Playing football is a teamwork. We pass the ball to our teammates. All players try to score goals.", bn: "দলগত খেলার বিস্তারিত বিবরণ।" },
  { label: "4. Closing Sentence", text: "That is why I like football the most.", bn: "সবশেষে মূল ভাবের সমাপনী বাক্য।" },
];

const U18_PAST_VERBS = [
  { present: "stitch", past: "stitched", kind: "Regular (-ed)", bn: "সেলাই করেছিল" },
  { present: "wrap", past: "wrapped", kind: "Regular (double p + ed)", bn: "গায়ে জড়িয়েছিল" },
  { present: "cherish", past: "cherished", kind: "Regular (-ed)", bn: "সযত্নে লালন করেছিল" },
  { present: "begin", past: "began", kind: "Irregular", bn: "শুরু করেছিল" },
  { present: "make", past: "made", kind: "Irregular", bn: "তৈরি করেছিল" },
  { present: "take", past: "took", kind: "Irregular", bn: "সময় নিয়েছিল" },
  { present: "tell", past: "told", kind: "Irregular", bn: "গল্প বলেছিল" },
  { present: "feel", past: "felt", kind: "Irregular", bn: "অনুভব করেছিল" },
];

const U19_DEGREE_LADDER = [
  { pos: "strong", comp: "stronger", sup: "the strongest", rule: "1 syllable → +er / +est" },
  { pos: "warm", comp: "warmer", sup: "the warmest", rule: "1 syllable → +er / +est" },
  { pos: "happy", comp: "happier", sup: "the happiest", rule: "Ends in -y → ier / iest" },
  { pos: "good", comp: "better", sup: "the best", rule: "Irregular adjective!" },
  { pos: "careful", comp: "more careful", sup: "the most careful", rule: "Multi-syllable → more / most" },
  { pos: "comfortable", comp: "more comfortable", sup: "the most comfortable", rule: "Multi-syllable → more / most" },
];

const U20_FAWN_STORYBOARD = [
  { code: "a", part: "Beginning", badge: "🦌 a) Trapped Fawn", line: "One afternoon, a little spotted fawn was trapped in a hunter's net in the forest.", bn: "বনের ভেতর শিকারির জালে একটি চিত্রা হরিণছানা আটকে পড়েছিল।" },
  { code: "b", part: "Middle (1)", badge: "👦 b) Kind Rescue", line: "A kind boy named Ratan saw the fawn and gently untied the net to free it.", bn: "রতন নামের এক দয়ালু বালক যত্ন করে জাল খুলে হরিণছানাটিকে মুক্ত করল।" },
  { code: "c", part: "Middle (2)", badge: "🌿 c) Running Free", line: "The rescued fawn leaped happily back into the green forest.", bn: "মুক্ত হরিণছানাটি আনন্দে বনের ভেতরে দৌড়ে চলে গেল।" },
  { code: "d", part: "Middle (3)", badge: "🧭 d) Lost at Crossroads", line: "Walking deeper, Ratan lost his way at a forest crossroads and felt worried.", bn: "বনের গভীরে দুটি পথের মোড়ে রতন পথ হারিয়ে চিন্তিত হয়ে পড়ল।" },
  { code: "e", part: "End (1)", badge: "🦌🦌 e) Grateful Friends", line: "Suddenly, the mother deer and the little fawn appeared before him!", bn: "হঠাৎ মা হরিণ ও সেই হরিণছানাটি তার সামনে এসে হাজির হলো!" },
  { code: "f", part: "End (2)", badge: "🏡 f) Guided Home", line: "They guided the kind boy safely out of the forest toward his village home.", bn: "তারা পথ দেখিয়ে দয়ালু বালকটিকে নিরাপদে গ্রামের পথে পৌঁছে দিল।" },
];

export default function Class5English2026VisualStage({
  deckId,
  slideId,
  currentSlide,
  deck,
  playChime,
  handleSpeak,
}: DomainVisualStageProps) {
  // Unit 1 states
  const [u1Tab, setU1Tab] = useState<"library" | "clap" | "intonation">("library");
  const [selectedGenre, setSelectedGenre] = useState<number>(0);
  const [clappedIdx, setClappedIdx] = useState<number>(0);
  const [intIdx, setIntIdx] = useState<number>(0);
  const [intGuess, setIntGuess] = useState<"up" | "down" | null>(null);

  // Unit 2 states
  const [u2Tab, setU2Tab] = useState<"garden" | "collective">("garden");
  const [gardenZoneIdx, setGardenZoneIdx] = useState<number>(0);
  const [collectiveIdx, setCollectiveIdx] = useState<number>(0);

  // Unit 3 states
  const [u3Tab, setU3Tab] = useState<"room" | "antonyms">("room");
  const [isQuietVoice, setIsQuietVoice] = useState<boolean>(true);
  const [isLightOn, setIsLightOn] = useState<boolean>(false);
  const [isWarmWater, setIsWarmWater] = useState<boolean>(true);
  const [isBoardClean, setIsBoardClean] = useState<boolean>(false);
  const [flippedAntonym, setFlippedAntonym] = useState<Record<number, boolean>>({});

  // Unit 4 states
  const [u4Tab, setU4Tab] = useState<"heritage" | "articles">("heritage");
  const [u4CardIdx, setU4CardIdx] = useState<number>(0);
  const [artIdx, setArtIdx] = useState<number>(0);
  const [artChoice, setArtChoice] = useState<string | null>(null);

  // Unit 5 states
  const [u5Tab, setU5Tab] = useState<"election" | "application">("election");
  const [votesCast, setVotesCast] = useState<number>(42);
  const [hasVoted, setHasVoted] = useState<boolean>(false);
  const [appPartIdx, setAppPartIdx] = useState<number>(0);

  // Unit 6 states
  const [u6Tab, setU6Tab] = useState<"indonesia" | "email" | null>(null);
  const [u6CardIdx, setU6CardIdx] = useState<number>(0);
  const [u6EmailIdx, setU6EmailIdx] = useState<number>(0);
  const [emailSent, setEmailSent] = useState<boolean>(false);

  // Unit 7 states
  const [u7Tab, setU7Tab] = useState<"mangrove" | "remal" | null>(null);
  const [stormShieldActive, setStormShieldActive] = useState<boolean>(true);
  const [remalStepIdx, setRemalStepIdx] = useState<number>(0);

  // Unit 8 states
  const [u8Tab, setU8Tab] = useState<"clock" | "forms" | null>(null);
  const [clockIdx, setClockIdx] = useState<number>(1);
  const [formDocType, setFormDocType] = useState<"museum" | "departure">("museum");

  // Unit 9 states
  const [u9Tab, setU9Tab] = useState<"sports" | "pa" | null>(null);
  const [flagIdx, setFlagIdx] = useState<number>(0);
  const [paChannel, setPaChannel] = useState<"train" | "metro" | "notice">("train");

  // Unit 10 states
  const [u10Tab, setU10Tab] = useState<"swing" | "rhymes" | null>(null);
  const [swingLevelIdx, setSwingLevelIdx] = useState<number>(0);
  const [rhymeIdx, setRhymeIdx] = useState<number>(0);

  // Unit 11 states
  const [u11Tab, setU11Tab] = useState<"requests" | "map" | null>(null);
  const [u11PrepIdx, setU11PrepIdx] = useState<number>(0);
  const [u11MapStep, setU11MapStep] = useState<number>(0);

  // Unit 12 states
  const [u12Tab, setU12Tab] = useState<"tastes" | "modals" | null>(null);
  const [u12TasteIdx, setU12TasteIdx] = useState<number>(0);
  const [u12ModalIdx, setU12ModalIdx] = useState<number>(0);
  const [u12ModalPick, setU12ModalPick] = useState<string | null>(null);

  // Unit 13 states
  const [u13Tab, setU13Tab] = useState<"balance" | "affixes" | null>(null);
  const [u13HealthyMode, setU13HealthyMode] = useState<boolean>(true);
  const [u13RootIdx, setU13RootIdx] = useState<number>(0);

  // Unit 14 states
  const [u14Tab, setU14Tab] = useState<"lipi" | "professions" | null>(null);
  const [u14DeviceIdx, setU14DeviceIdx] = useState<number>(2);
  const [u14ProfIdx, setU14ProfIdx] = useState<number>(1);

  // Unit 15 states
  const [u15Tab, setU15Tab] = useState<"witnesses" | "rhymes" | null>(null);
  const [u15WitnessIdx, setU15WitnessIdx] = useState<number>(0);
  const [u15RhymeIdx, setU15RhymeIdx] = useState<number>(0);

  // Unit 16 states
  const [u16Tab, setU16Tab] = useState<"tree" | "wh" | null>(null);
  const [u16StageIdx, setU16StageIdx] = useState<number>(0);
  const [u16WhIdx, setU16WhIdx] = useState<number>(0);

  // Unit 17 states
  const [u17Tab, setU17Tab] = useState<"air" | "paragraph" | null>(null);
  const [u17GreenMode, setU17GreenMode] = useState<boolean>(true);
  const [u17ParaIdx, setU17ParaIdx] = useState<number>(0);

  // Unit 18 states
  const [u18Tab, setU18Tab] = useState<"kantha" | "past" | null>(null);
  const [u18MotifIdx, setU18MotifIdx] = useState<number>(0);
  const [u18VerbIdx, setU18VerbIdx] = useState<number>(0);

  // Unit 19 states
  const [u19Tab, setU19Tab] = useState<"contest" | "degrees" | null>(null);
  const [u19WinnerSun, setU19WinnerSun] = useState<boolean>(false);
  const [u19DegIdx, setU19DegIdx] = useState<number>(3);

  // Unit 20 states
  const [u20Tab, setU20Tab] = useState<"crow" | "fawn" | null>(null);
  const [pebbleCount, setPebbleCount] = useState<number>(1);
  const [fawnStepIdx, setFawnStepIdx] = useState<number>(0);

  // Auto-default tab hints from slideId while keeping manual tab switching interactive
  const activeU1Tab = slideId === 5 || slideId === 6 ? (u1Tab === "library" ? "clap" : u1Tab) : slideId === 7 ? (u1Tab === "library" ? "intonation" : u1Tab) : u1Tab;
  const activeU2Tab = slideId >= 5 ? (u2Tab === "garden" ? "collective" : u2Tab) : u2Tab;
  const activeU3Tab = slideId >= 4 ? (u3Tab === "room" ? "antonyms" : u3Tab) : u3Tab;
  const activeU4Tab = slideId >= 6 ? (u4Tab === "heritage" ? "articles" : u4Tab) : u4Tab;
  const activeU5Tab = slideId >= 6 ? (u5Tab === "election" ? "application" : u5Tab) : u5Tab;
  const activeU6Tab = u6Tab ?? (slideId >= 4 ? "email" : "indonesia");
  const activeU7Tab = u7Tab ?? (slideId >= 5 ? "remal" : "mangrove");
  const activeU8Tab = u8Tab ?? (slideId >= 6 ? "forms" : "clock");
  const activeU9Tab = u9Tab ?? (slideId >= 4 ? "pa" : "sports");
  const activeU10Tab = u10Tab ?? (slideId >= 5 ? "rhymes" : "swing");
  const activeU11Tab = u11Tab ?? (slideId >= 7 ? "map" : "requests");
  const activeU12Tab = u12Tab ?? (slideId >= 6 ? "modals" : "tastes");
  const activeU13Tab = u13Tab ?? (slideId >= 4 ? "affixes" : "balance");
  const activeU14Tab = u14Tab ?? (slideId >= 5 ? "professions" : "lipi");
  const activeU15Tab = u15Tab ?? (slideId >= 4 ? "rhymes" : "witnesses");
  const activeU16Tab = u16Tab ?? (slideId >= 5 ? "wh" : "tree");
  const activeU17Tab = u17Tab ?? (slideId >= 5 ? "paragraph" : "air");
  const activeU18Tab = u18Tab ?? (slideId >= 4 ? "past" : "kantha");
  const activeU19Tab = u19Tab ?? (slideId >= 4 ? "degrees" : "contest");
  const activeU20Tab = u20Tab ?? (slideId >= 5 ? "fawn" : "crow");

  const activeClock = U8_CLOCK_PRESETS[clockIdx];
  const minuteAngle = activeClock.min * 6;
  const hourAngle = ((activeClock.hour % 12) + activeClock.min / 60) * 30;

  return (
    <div className="w-full h-full min-h-[380px] rounded-3xl vs-storybook-canvas text-slate-800 border border-[var(--vs-border)] p-4 sm:p-5 flex flex-col justify-between gap-4 shadow-md">
      {/* Stage Header */}
      <div className="flex items-start justify-between gap-3 border-b border-[var(--vs-border)] pb-3">
        <div className="flex items-center gap-2.5 min-w-0">
          <span className="w-10 h-10 rounded-2xl bg-emerald-500/15 border border-emerald-400/30 flex items-center justify-center text-xl shrink-0">
            {currentSlide.imageEmoji.split(" ")[0] || "📘"}
          </span>
          <div className="min-w-0">
            <p className="text-[11px] font-semibold text-[#006A4E] truncate">
              {deck.unit} • NCTB ২০২৬ ইন্টারেক্টিভ ল্যাব
            </p>
            <h3 className="text-sm sm:text-base font-bold text-slate-900 truncate">
              {currentSlide.title}
            </h3>
          </div>
        </div>
        <span className="px-2.5 py-1 rounded-full bg-sky-500/20 border border-sky-400/30 text-sky-900 text-xs font-bold shrink-0">
          স্লাইড {toBnDigits(slideId)}/{toBnDigits(deck.totalSlides)}
        </span>
      </div>

      {/* ============================================================
          UNIT 1: AT THE LIBRARY
      ============================================================ */}
      {deckId === "c5-u1-at-the-library" && (
        <div className="flex-1 flex flex-col gap-3">
          <div className="flex flex-wrap gap-1.5">
            {[
              { id: "library", label: "📚 লাইব্রেরি কর্নার" },
              { id: "clap", label: "👏 সিলেবল ক্ল্যাপ (3.1)" },
              { id: "intonation", label: "🎵 স্বরের ওঠানামা (↗/↘)" },
            ].map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => {
                  setU1Tab(t.id as "library" | "clap" | "intonation");
                  playChime("click");
                }}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-colors ${
                  activeU1Tab === t.id
                    ? "bg-emerald-600 text-white"
                    : "bg-white shadow-2xs text-slate-700 hover:bg-slate-100"
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          {activeU1Tab === "library" && (
            <div className="flex-1 flex flex-col justify-between gap-3 bg-[#F8FAFC] border border-[var(--vs-border)] rounded-2xl p-3.5">
              <div className="grid grid-cols-3 gap-2">
                {[
                  { reader: "Rupa", genre: "Storybooks", emoji: "🧚", line: "I love to read storybooks.", bn: "রুপা গল্পের বই ও সায়েন্স ফিকশন ভালোবাসে।" },
                  { reader: "Omar", genre: "Biographies", emoji: "📜", line: "I enjoy reading biographies of famous people.", bn: "ওমর বিখ্যাত ব্যক্তিদের জীবনী পড়তে পছন্দ করে।" },
                  { reader: "Rina", genre: "Science Fiction", emoji: "🚀", line: "I find science fiction very interesting.", bn: "রিনার কাছে সায়েন্স ফিকশন দারুণ আকর্ষণীয়।" },
                ].map((item, idx) => (
                  <button
                    key={item.genre}
                    type="button"
                    onClick={() => {
                      setSelectedGenre(idx);
                      playChime("click");
                      handleSpeak(item.line);
                    }}
                    className={`p-2.5 rounded-xl border text-left transition-all ${
                      selectedGenre === idx
                        ? "bg-emerald-500/20 border-emerald-400 text-slate-900"
                        : "bg-white shadow-2xs border-[var(--vs-border)] text-slate-700 hover:border-slate-200"
                    }`}
                  >
                    <div className="text-xl mb-1">{item.emoji}</div>
                    <div className="text-xs font-bold text-slate-900">{item.genre}</div>
                    <div className="text-[11px] text-[#006A4E]">{item.reader}</div>
                  </button>
                ))}
              </div>
              <div className="rounded-xl bg-white shadow-2xs border border-[var(--vs-border)] p-3 flex items-center justify-between gap-3">
                <div>
                  <p className="text-xs font-bold text-amber-800">🪪 Library Card Status (Rupa)</p>
                  <p className="text-xs text-slate-700 mt-0.5">
                    &ldquo;No, I couldn&apos;t borrow books today. I am waiting for the library card.&rdquo;
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => handleSpeak("No, I couldn't. I am waiting for the library card.")}
                  className="p-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white shrink-0"
                  title="বাক্যটি শুনুন"
                >
                  <Volume2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {activeU1Tab === "clap" && (
            <div className="flex-1 flex flex-col justify-between gap-3 bg-[#F8FAFC] border border-[var(--vs-border)] rounded-2xl p-3.5">
              <p className="text-xs text-slate-700">
                শব্দে ক্লিক করে <span className="text-amber-800 font-bold">বড় হাতের জোরালো সিলেবলে</span> তালি দাও ও উচ্চারণ শোনো:
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {U1_CLAP_WORDS.map((item, idx) => (
                  <button
                    key={item.full}
                    type="button"
                    onClick={() => {
                      setClappedIdx(idx);
                      playChime("correct");
                      handleSpeak(item.full);
                    }}
                    className={`p-2.5 rounded-xl border text-center transition-all ${
                      clappedIdx === idx
                        ? "bg-amber-500/20 border-amber-400"
                        : "bg-white shadow-2xs border-[var(--vs-border)] hover:border-slate-200"
                    }`}
                  >
                    <div className="text-xs font-bold flex flex-wrap items-center justify-center gap-0.5">
                      {item.parts.map((part, pIdx) => (
                        <span
                          key={`${item.full}-${pIdx}`}
                          className={
                            pIdx === item.stressIdx
                              ? "px-1 py-0.5 rounded bg-amber-400 text-slate-950 font-bold"
                              : "text-slate-700"
                          }
                        >
                          {part}
                          {pIdx < item.parts.length - 1 ? "-" : ""}
                        </span>
                      ))}
                    </div>
                    <div className="text-[11px] text-slate-600 mt-1">{item.bn}</div>
                  </button>
                ))}
              </div>
              <div className="text-xs text-[#006A4E] bg-emerald-50 border border-emerald-300 rounded-xl px-3 py-2 flex items-center justify-between">
                <span>
                  👏 নির্বাচিত শব্দ: <strong>{U1_CLAP_WORDS[clappedIdx].parts.join("-")}</strong> ({U1_CLAP_WORDS[clappedIdx].bn})
                </span>
                <Volume2 className="w-4 h-4 shrink-0" />
              </div>
            </div>
          )}

          {activeU1Tab === "intonation" && (
            <div className="flex-1 flex flex-col justify-between gap-3 bg-[#F8FAFC] border border-[var(--vs-border)] rounded-2xl p-3.5">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold text-sky-800">
                  Activity 3.3.1 বাক্য ({toBnDigits(intIdx + 1)}/{toBnDigits(U1_INTONATION_ITEMS.length)})
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setIntIdx((prev) => (prev + 1) % U1_INTONATION_ITEMS.length);
                    setIntGuess(null);
                    playChime("click");
                  }}
                  className="px-2.5 py-1 rounded-lg bg-white shadow-2xs hover:bg-slate-100 text-xs font-bold text-slate-800"
                >
                  পরের বাক্য →
                </button>
              </div>
              <div className="p-3.5 rounded-xl bg-white shadow-2xs border border-[var(--vs-border)] flex items-center justify-between gap-3">
                <p className="text-base sm:text-lg font-bold text-slate-900">
                  &ldquo;{U1_INTONATION_ITEMS[intIdx].text}&rdquo;
                </p>
                <button
                  type="button"
                  onClick={() => handleSpeak(U1_INTONATION_ITEMS[intIdx].text)}
                  className="p-2 rounded-xl bg-sky-600 hover:bg-sky-500 text-white shrink-0"
                  title="বাক্যটি শুনুন"
                >
                  <Volume2 className="w-4 h-4" />
                </button>
              </div>
              <div className="grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => {
                    setIntGuess("up");
                    playChime(U1_INTONATION_ITEMS[intIdx].dir === "up" ? "correct" : "click");
                  }}
                  className={`py-2.5 px-3 rounded-xl border text-xs font-bold transition-all ${
                    intGuess === "up"
                      ? U1_INTONATION_ITEMS[intIdx].dir === "up"
                        ? "bg-emerald-600 border-emerald-400 text-white"
                        : "bg-rose-100 border-rose-500 text-rose-900"
                      : "bg-white shadow-2xs border-slate-200 text-slate-800 hover:border-emerald-400"
                  }`}
                >
                  ↗️ Voice Goes UP (ওপরে ওঠে)
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setIntGuess("down");
                    playChime(U1_INTONATION_ITEMS[intIdx].dir === "down" ? "correct" : "click");
                  }}
                  className={`py-2.5 px-3 rounded-xl border text-xs font-bold transition-all ${
                    intGuess === "down"
                      ? U1_INTONATION_ITEMS[intIdx].dir === "down"
                        ? "bg-emerald-600 border-emerald-400 text-white"
                        : "bg-rose-100 border-rose-500 text-rose-900"
                      : "bg-white shadow-2xs border-slate-200 text-slate-800 hover:border-sky-400"
                  }`}
                >
                  ↘️ Voice Goes DOWN (নিচে নামে)
                </button>
              </div>
              {intGuess && (
                <p className="text-xs font-semibold text-[#006A4E] bg-white shadow-2xs border border-[var(--vs-border)] rounded-xl px-3 py-2">
                  ✅ সঠিক নিয়ম: {U1_INTONATION_ITEMS[intIdx].rule}
                </p>
              )}
            </div>
          )}
        </div>
      )}

      {/* ============================================================
          UNIT 2: OUR SCHOOL GARDEN
      ============================================================ */}
      {deckId === "c5-u2-our-school-garden" && (
        <div className="flex-1 flex flex-col gap-3">
          <div className="flex flex-wrap gap-1.5">
            {[
              { id: "garden", label: "🌻 স্কুল বাগান পরিক্রমা (1.1)" },
              { id: "collective", label: "🦋 Collective Noun ল্যাব (3.1)" },
            ].map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => {
                  setU2Tab(t.id as "garden" | "collective");
                  playChime("click");
                }}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-colors ${
                  activeU2Tab === t.id
                    ? "bg-emerald-600 text-white"
                    : "bg-white shadow-2xs text-slate-700 hover:bg-slate-100"
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          {activeU2Tab === "garden" ? (
            <div className="flex-1 flex flex-col justify-between gap-3 bg-[#F8FAFC] border border-[var(--vs-border)] rounded-2xl p-3.5">
              <div className="grid grid-cols-2 gap-2">
                {U2_GARDEN_ZONES.map((zone, idx) => (
                  <button
                    key={zone.title}
                    type="button"
                    onClick={() => {
                      setGardenZoneIdx(idx);
                      playChime("click");
                      handleSpeak(zone.english);
                    }}
                    className={`p-2.5 rounded-xl border text-left transition-all flex items-center gap-2.5 ${
                      gardenZoneIdx === idx
                        ? "bg-emerald-500/20 border-emerald-400 text-slate-900"
                        : "bg-white shadow-2xs border-[var(--vs-border)] text-slate-700 hover:border-slate-200"
                    }`}
                  >
                    <span className="text-2xl">{zone.emoji}</span>
                    <span className="text-xs font-bold leading-snug">{zone.title}</span>
                  </button>
                ))}
              </div>
              <div className="p-3 rounded-xl bg-white shadow-2xs border border-[var(--vs-border)] space-y-1">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold text-[#006A4E]">
                    {U2_GARDEN_ZONES[gardenZoneIdx].emoji} {U2_GARDEN_ZONES[gardenZoneIdx].title}
                  </span>
                  <button
                    type="button"
                    onClick={() => handleSpeak(U2_GARDEN_ZONES[gardenZoneIdx].english)}
                    className="p-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white"
                    title="ইংরেজি বাক্যটি শুনুন"
                  >
                    <Volume2 className="w-3.5 h-3.5" />
                  </button>
                </div>
                <p className="text-xs text-slate-900 font-medium">
                  {U2_GARDEN_ZONES[gardenZoneIdx].english}
                </p>
                <p className="text-[11px] text-slate-600">
                  {U2_GARDEN_ZONES[gardenZoneIdx].bangla}
                </p>
              </div>
            </div>
          ) : (
            <div className="flex-1 flex flex-col justify-between gap-3 bg-[#F8FAFC] border border-[var(--vs-border)] rounded-2xl p-3.5">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {U2_COLLECTIVE_CARDS.map((card, idx) => (
                  <button
                    key={card.phrase}
                    type="button"
                    onClick={() => {
                      setCollectiveIdx(idx);
                      playChime("correct");
                      handleSpeak(card.phrase);
                    }}
                    className={`p-2 rounded-xl border text-left transition-all ${
                      collectiveIdx === idx
                        ? "bg-sky-500/20 border-sky-400 text-slate-900"
                        : "bg-white shadow-2xs border-[var(--vs-border)] text-slate-700 hover:border-slate-200"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-lg">{card.emoji}</span>
                      <span className="text-[10px] px-1.5 py-0.5 rounded bg-white shadow-2xs text-sky-800 font-semibold">
                        {card.group}
                      </span>
                    </div>
                    <p className="text-xs font-bold text-slate-900 mt-1 leading-tight">{card.phrase}</p>
                    <p className="text-[11px] text-slate-600 mt-0.5">{card.bn}</p>
                  </button>
                ))}
              </div>
              <div className="px-3 py-2 rounded-xl bg-white shadow-2xs border border-[var(--vs-border)] text-xs text-sky-900 flex items-center justify-between">
                <span>
                  নির্বাচিত ফ্রেজ: <strong>{U2_COLLECTIVE_CARDS[collectiveIdx].phrase}</strong> — {U2_COLLECTIVE_CARDS[collectiveIdx].bn}
                </span>
                <Volume2 className="w-4 h-4 shrink-0" />
              </div>
            </div>
          )}
        </div>
      )}

      {/* ============================================================
          UNIT 3: BE QUIET, PLEASE
      ============================================================ */}
      {deckId === "c5-u3-be-quiet-please" && (
        <div className="flex-1 flex flex-col gap-3">
          <div className="flex flex-wrap gap-1.5">
            {[
              { id: "room", label: "🤫 রায়ানের রুম সিমুলেটর (1.1)" },
              { id: "antonyms", label: "🔄 বিপরীত শব্দ ও Imperative" },
            ].map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => {
                  setU3Tab(t.id as "room" | "antonyms");
                  playChime("click");
                }}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-colors ${
                  activeU3Tab === t.id
                    ? "bg-emerald-600 text-white"
                    : "bg-white shadow-2xs text-slate-700 hover:bg-slate-100"
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          {activeU3Tab === "room" ? (
            <div className="flex-1 flex flex-col justify-between gap-3 bg-[#F8FAFC] border border-[var(--vs-border)] rounded-2xl p-3.5">
              <div className="grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => {
                    const next = !isQuietVoice;
                    setIsQuietVoice(next);
                    playChime(next ? "correct" : "click");
                    handleSpeak(next ? "Speak in a low voice. Don't be noisy." : "Erhan, be quiet, please! My little sister is sleeping.");
                  }}
                  className={`p-3 rounded-xl border text-left transition-all ${
                    isQuietVoice
                      ? "bg-emerald-500/20 border-emerald-400"
                      : "bg-rose-500/20 border-rose-400"
                  }`}
                >
                  <p className="text-xs font-bold text-slate-900">
                    {isQuietVoice ? "🤫 Low Voice (নীরব কণ্ঠ)" : "📢 Loud Voice (উঁচু স্বর!)"}
                  </p>
                  <p className="text-[11px] text-slate-700 mt-1">
                    {isQuietVoice ? "ছোট বোন শান্তিতে ঘুমাচ্ছে 😴" : "সাবধান! ছোট বোনের ঘুম ভেঙে যাবে!"}
                  </p>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    const next = !isLightOn;
                    setIsLightOn(next);
                    playChime("click");
                    handleSpeak(next ? "Let me turn the light on." : "I can't see it. It's dark here.");
                  }}
                  className={`p-3 rounded-xl border text-left transition-all ${
                    isLightOn
                      ? "bg-amber-500/20 border-amber-400"
                      : "bg-white shadow-2xs border-slate-200"
                  }`}
                >
                  <p className="text-xs font-bold text-slate-900">
                    {isLightOn ? "💡 Light ON (আলো জ্বলছে)" : "🌑 Dark Corner (অন্ধকার)"}
                  </p>
                  <p className="text-[11px] text-slate-700 mt-1">
                    {isLightOn ? "বুকশেলফের পাশে ক্যারম বোর্ড দেখা যাচ্ছে!" : "ক্লিক করে বাতি জ্বালাও"}
                  </p>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    const next = !isWarmWater;
                    setIsWarmWater(next);
                    playChime("click");
                    handleSpeak(next ? "I prefer warm water." : "The water is a bit cold.");
                  }}
                  className="p-3 rounded-xl border bg-white shadow-2xs border-slate-200 hover:border-sky-400 text-left transition-all"
                >
                  <p className="text-xs font-bold text-slate-900">
                    {isWarmWater ? "☕ Warm Water (হালকা গরম পানি)" : "🧊 Cold Water (ঠান্ডা পানি)"}
                  </p>
                  <p className="text-[11px] text-slate-700 mt-1">
                    Drink slowly! (ধীরে ধীরে পান করো)
                  </p>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    const next = !isBoardClean;
                    setIsBoardClean(next);
                    playChime(next ? "correct" : "click");
                    handleSpeak(next ? "Done. Let's play. You go first." : "Oh no, the board looks dirty. Let's clean it.");
                  }}
                  className={`p-3 rounded-xl border text-left transition-all ${
                    isBoardClean
                      ? "bg-emerald-500/20 border-emerald-400"
                      : "bg-white shadow-2xs border-slate-200"
                  }`}
                >
                  <p className="text-xs font-bold text-slate-900">
                    {isBoardClean ? "✨ Clean Carrom Board" : "🧹 Dirty Carrom Board"}
                  </p>
                  <p className="text-[11px] text-slate-700 mt-1">
                    {isBoardClean ? "খেলা শুরু করার জন্য প্রস্তুত!" : "ক্লিক করে বোর্ড পরিষ্কার করো"}
                  </p>
                </button>
              </div>
              <p className="text-xs text-slate-700 bg-white shadow-2xs border border-[var(--vs-border)] rounded-xl px-3 py-2">
                💡 কার্ডগুলোতে ক্লিক করে সংলাপের বিপরীত অবস্থা (loud/quiet, dark/light, cold/warm, dirty/clean) শোনো!
              </p>
            </div>
          ) : (
            <div className="flex-1 flex flex-col justify-between gap-3 bg-[#F8FAFC] border border-[var(--vs-border)] rounded-2xl p-3.5">
              <p className="text-xs text-slate-700">
                কার্ডে ক্লিক করে বিপরীত শব্দ (Antonym) উল্টে দেখো ও উচ্চারণ শোনো:
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {U3_ANTONYMS.map((pair, idx) => {
                  const isFlipped = Boolean(flippedAntonym[idx]);
                  return (
                    <button
                      key={pair.word}
                      type="button"
                      onClick={() => {
                        setFlippedAntonym((prev) => ({ ...prev, [idx]: !prev[idx] }));
                        playChime("click");
                        handleSpeak(`${pair.word}, opposite ${pair.opp}`);
                      }}
                      className={`p-2.5 rounded-xl border text-center transition-all ${
                        isFlipped
                          ? "bg-indigo-500/25 border-indigo-400 text-slate-900"
                          : "bg-white shadow-2xs border-[var(--vs-border)] text-slate-800 hover:border-slate-200"
                      }`}
                    >
                      <div className="text-lg">{pair.emoji}</div>
                      <div className="text-xs font-bold mt-0.5">
                        {pair.word} ↔ <span className="text-[#006A4E]">{pair.opp}</span>
                      </div>
                      <div className="text-[11px] text-slate-600 mt-0.5">{pair.bn}</div>
                    </button>
                  );
                })}
              </div>
              <div className="px-3 py-2 rounded-xl bg-white shadow-2xs border border-[var(--vs-border)] text-xs text-[#006A4E]">
                🗣️ Imperative Formula: <strong>Verb + ...</strong> (Open your book.) | <strong>Don&apos;t + Verb</strong> (Don&apos;t make a noise.) | <strong>Let&apos;s + Verb</strong> (Let&apos;s play carrom.)
              </div>
            </div>
          )}
        </div>
      )}

      {/* ============================================================
          UNIT 4: MY HOME DISTRICT (2026 FATIHA + ARTICLES/CAPITALS)
      ============================================================ */}
      {deckId === "c5-u4-my-home-district" && (
        <div className="flex-1 flex flex-col gap-3">
          <div className="flex flex-wrap gap-1.5">
            {[
              { id: "heritage", label: "🕌 কিশোরগঞ্জ ঐতিহ্য ও গুণীজন" },
              { id: "articles", label: "🅰️ Articles (a, an, the) ল্যাব" },
            ].map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => {
                  setU4Tab(t.id as "heritage" | "articles");
                  playChime("click");
                }}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-colors ${
                  activeU4Tab === t.id
                    ? "bg-emerald-600 text-white"
                    : "bg-white shadow-2xs text-slate-700 hover:bg-slate-100"
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          {activeU4Tab === "heritage" ? (
            <div className="flex-1 flex flex-col justify-between gap-3 bg-[#F8FAFC] border border-[var(--vs-border)] rounded-2xl p-3.5">
              <div className="grid grid-cols-2 gap-2">
                {[
                  {
                    title: "নামকরণ (6th Century)",
                    emoji: "📜",
                    en: "Brojakishore or Nandakishore Pramanik established a 'ganj' (business centre) on the Brahmaputra bank.",
                    bn: "‘কিশোর’ ও ‘গঞ্জ’ (ব্যবসাকেন্দ্র) মিলে কিশোরগঞ্জ নামকরণ।",
                  },
                  {
                    title: "ভূগোল ও ৫ নদী",
                    emoji: "🌊",
                    en: "2,688 sq km, 8 municipalities, 13 upazilas. Rivers: Old Brahmaputra, Meghna, Kaalni, Suti and Narasunda.",
                    bn: "আয়তন ২,৬৮৮ বর্গকিমি; শহরের ভেতর দিয়ে বয়ে গেছে নরসুন্দা নদী।",
                  },
                  {
                    title: "সাহিত্য ও শিল্পকলা",
                    emoji: "🪶",
                    en: "Home of Maimansingha Gitika, first female poet Chandrabati, Upendrakishore, Sukumar Roy and painter Zainul Abedin.",
                    bn: "চন্দ্রাবতী, উপেন্দ্রকিশোর, সুকুমার রায় ও শিল্পাচার্য জয়নুল আবেদিনের জন্মভূমি।",
                  },
                  {
                    title: "ঐতিহাসিক স্থানসমূহ",
                    emoji: "🕌",
                    en: "Solakia Eidgah, Shahidi Mosque, Pagla Mosque, Shiva Temple, Fort of Isha Khan in Jangalbari & Shah Mahmud Mosque.",
                    bn: "শোলাকিয়া ঈদগাহ, জঙ্গলবাড়ি দুর্গ, পাগলা ও শাহ মাহমুদ মসজিদ।",
                  },
                ].map((card, idx) => (
                  <button
                    key={card.title}
                    type="button"
                    onClick={() => {
                      setU4CardIdx(idx);
                      playChime("click");
                      handleSpeak(card.en);
                    }}
                    className={`p-2.5 rounded-xl border text-left transition-all ${
                      u4CardIdx === idx
                        ? "bg-teal-500/20 border-teal-400 text-slate-900"
                        : "bg-white shadow-2xs border-[var(--vs-border)] text-slate-700 hover:border-slate-200"
                    }`}
                  >
                    <div className="text-lg">{card.emoji}</div>
                    <div className="text-xs font-bold text-slate-900 mt-0.5">{card.title}</div>
                    <div className="text-[11px] text-slate-600 mt-0.5 line-clamp-2">{card.bn}</div>
                  </button>
                ))}
              </div>
              <div className="px-3 py-2 rounded-xl bg-white shadow-2xs border border-[var(--vs-border)] text-xs text-teal-900 flex items-center justify-between gap-2">
                <span>👧 Fatiha (Class 5, Tomaltola GPS): &ldquo;I feel proud that I was born in Kishoreganj.&rdquo;</span>
                <button
                  type="button"
                  onClick={() => handleSpeak("I feel proud that I was born in Kishoreganj.")}
                  className="p-1.5 rounded-lg bg-teal-600 hover:bg-teal-500 text-white shrink-0"
                  title="বাক্যটি শুনুন"
                >
                  <Volume2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ) : (
            <div className="flex-1 flex flex-col justify-between gap-3 bg-[#F8FAFC] border border-[var(--vs-border)] rounded-2xl p-3.5">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold text-violet-700">
                  Article Tester ({toBnDigits(artIdx + 1)}/{toBnDigits(U4_ARTICLE_DRILLS.length)})
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setArtIdx((prev) => (prev + 1) % U4_ARTICLE_DRILLS.length);
                    setArtChoice(null);
                    playChime("click");
                  }}
                  className="px-2.5 py-1 rounded-lg bg-white shadow-2xs hover:bg-slate-100 text-xs font-bold text-slate-800"
                >
                  পরের প্রশ্ন →
                </button>
              </div>
              <div className="p-3.5 rounded-xl bg-white shadow-2xs border border-[var(--vs-border)] text-center">
                <p className="text-base sm:text-lg font-bold text-slate-900">
                  {U4_ARTICLE_DRILLS[artIdx].blank}
                </p>
                <p className="text-xs text-slate-600 mt-1">
                  সঠিক Article বেছে নাও:
                </p>
              </div>
              <div className="grid grid-cols-3 gap-2">
                {["a", "an", "the"].map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => {
                      setArtChoice(opt);
                      const ok = opt === U4_ARTICLE_DRILLS[artIdx].ans;
                      playChime(ok ? "correct" : "click");
                      if (ok) handleSpeak(U4_ARTICLE_DRILLS[artIdx].sample);
                    }}
                    className={`py-2 rounded-xl border text-sm font-bold transition-all ${
                      artChoice === opt
                        ? opt === U4_ARTICLE_DRILLS[artIdx].ans
                          ? "bg-emerald-600 border-emerald-400 text-white"
                          : "bg-rose-100 border-rose-500 text-rose-900"
                        : "bg-white shadow-2xs border-slate-200 text-slate-900 hover:border-violet-400"
                    }`}
                  >
                    {opt}
                  </button>
                ))}
              </div>
              {artChoice && (
                <p className="text-xs text-[#006A4E] bg-white shadow-2xs border border-[var(--vs-border)] rounded-xl px-3 py-2">
                  ✅ <strong>{U4_ARTICLE_DRILLS[artIdx].sample}</strong> — {U4_ARTICLE_DRILLS[artIdx].rule}
                </p>
              )}
            </div>
          )}
        </div>
      )}

      {/* ============================================================
          UNIT 5: STUDENT COUNCIL (ELECTION + 7-PART APPLICATION)
      ============================================================ */}
      {deckId === "c5-u5-student-council" && (
        <div className="flex-1 flex flex-col gap-3">
          <div className="flex flex-wrap gap-1.5">
            {[
              { id: "election", label: "🗳️ নির্বাচন ও Future ('will')" },
              { id: "application", label: "✉️ আবেদনপত্রের ৭ অংশ (5.1)" },
            ].map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => {
                  setU5Tab(t.id as "election" | "application");
                  playChime("click");
                }}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-colors ${
                  activeU5Tab === t.id
                    ? "bg-emerald-600 text-white"
                    : "bg-white shadow-2xs text-slate-700 hover:bg-slate-100"
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          {activeU5Tab === "election" ? (
            <div className="flex-1 flex flex-col justify-between gap-3 bg-[#F8FAFC] border border-[var(--vs-border)] rounded-2xl p-3.5">
              <div className="grid grid-cols-3 gap-2 text-center">
                <div className="p-2.5 rounded-xl bg-white shadow-2xs border border-[var(--vs-border)]">
                  <div className="text-base font-bold text-sky-800">Classes 3–5</div>
                  <div className="text-[11px] text-slate-600">ভোটার ও প্রার্থী</div>
                </div>
                <div className="p-2.5 rounded-xl bg-white shadow-2xs border border-[var(--vs-border)]">
                  <div className="text-base font-bold text-amber-800">{toBnDigits(17)} জন</div>
                  <div className="text-[11px] text-slate-600">মোট প্রার্থী (Candidates)</div>
                </div>
                <div className="p-2.5 rounded-xl bg-white shadow-2xs border border-[var(--vs-border)]">
                  <div className="text-base font-bold text-[#006A4E]">{toBnDigits(7)}টি পদ</div>
                  <div className="text-[11px] text-slate-600">নির্বাচিত পদ (Positions)</div>
                </div>
              </div>

              <div className="p-3 rounded-xl bg-white shadow-2xs border border-[var(--vs-border)] space-y-1.5">
                <p className="text-xs font-bold text-[#006A4E]">👩‍🎓 Sadia&apos;s Future Pledges (Simple Future: will + verb)</p>
                {[
                  "I'll assist the teachers to make our school a better place.",
                  "I'll try to keep the school clean.",
                  "I'll help the students with their needs.",
                ].map((pledge) => (
                  <button
                    key={pledge}
                    type="button"
                    onClick={() => {
                      playChime("click");
                      handleSpeak(pledge);
                    }}
                    className="w-full text-left px-2.5 py-1.5 rounded-lg bg-[#F8FAFC] hover:bg-white shadow-2xs text-xs text-slate-800 flex items-center justify-between gap-2"
                  >
                    <span>• {pledge}</span>
                    <Volume2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  </button>
                ))}
              </div>

              <div className="flex items-center justify-between gap-3">
                <span className="text-xs text-slate-700">
                  🗳️ ব্যালট বক্সে মোট ভোট: <strong className="text-slate-900">{toBnDigits(votesCast)}</strong>
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    disabled={hasVoted}
                    onClick={() => {
                      setVotesCast((v) => v + 1);
                      setHasVoted(true);
                      playChime("fanfare");
                      handleSpeak("We will vote to choose our student council leaders!");
                    }}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 ${
                      hasVoted
                        ? "bg-emerald-700/50 text-emerald-900 cursor-default"
                        : "bg-pink-600 hover:bg-pink-500 text-white"
                    }`}
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    {hasVoted ? "ভোট সম্পন্ন!" : "ব্যালটে ভোট দাও"}
                  </button>
                  {hasVoted && (
                    <button
                      type="button"
                      onClick={() => setHasVoted(false)}
                      className="p-1.5 rounded-lg bg-white shadow-2xs hover:bg-slate-100 text-slate-700"
                      title="পুনরায় চেষ্টা করো"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </div>
            </div>
          ) : (
            <div className="flex-1 flex flex-col justify-between gap-3 bg-[#F8FAFC] border border-[var(--vs-border)] rounded-2xl p-3.5">
              <div className="flex flex-wrap gap-1.5">
                {U5_APPLICATION_PARTS.map((part, idx) => (
                  <button
                    key={part.id}
                    type="button"
                    onClick={() => {
                      setAppPartIdx(idx);
                      playChime("click");
                      handleSpeak(part.line);
                    }}
                    className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition-all ${
                      appPartIdx === idx
                        ? "bg-sky-500 text-slate-950"
                        : "bg-white shadow-2xs border border-[var(--vs-border)] text-slate-700 hover:border-slate-200"
                    }`}
                  >
                    {part.label}
                  </button>
                ))}
              </div>

              <div className="p-3.5 rounded-xl bg-white shadow-2xs border border-[var(--vs-border)] space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold text-sky-800">
                    {U5_APPLICATION_PARTS[appPartIdx].label}
                  </span>
                  <button
                    type="button"
                    onClick={() => handleSpeak(U5_APPLICATION_PARTS[appPartIdx].line)}
                    className="p-1.5 rounded-lg bg-sky-600 hover:bg-sky-500 text-white"
                    title="উচ্চারণ শুনুন"
                  >
                    <Volume2 className="w-3.5 h-3.5" />
                  </button>
                </div>
                <p className="text-xs sm:text-sm font-semibold text-slate-900 bg-[#F8FAFC] border border-[var(--vs-border)] rounded-lg p-2.5">
                  {U5_APPLICATION_PARTS[appPartIdx].line}
                </p>
                <p className="text-xs text-[#006A4E]">
                  💡 {U5_APPLICATION_PARTS[appPartIdx].tip}
                </p>
              </div>
            </div>
          )}
        </div>
      )}

      {/* ============================================================
          UNIT 6: AN EMAIL FROM INDONESIA
      ============================================================ */}
      {deckId === "c5-u6-email-from-indonesia" && (
        <div className="flex-1 flex flex-col gap-3">
          <div className="flex flex-wrap gap-1.5">
            {[
              { id: "indonesia", label: "🏝️ ইন্দোনেশিয়া এক্সপ্লোরার" },
              { id: "email", label: "📧 ৯-অংশের ইমেইল কম্পোজার (3.1)" },
            ].map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => {
                  setU6Tab(t.id as "indonesia" | "email");
                  playChime("click");
                }}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-colors ${
                  activeU6Tab === t.id
                    ? "bg-sky-600 text-white"
                    : "bg-white shadow-2xs text-slate-700 hover:bg-slate-100"
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          {activeU6Tab === "indonesia" ? (
            <div className="flex-1 flex flex-col justify-between gap-3 bg-[#F8FAFC] border border-[var(--vs-border)] rounded-2xl p-3.5">
              <div className="grid grid-cols-2 gap-2">
                {U6_INDONESIA_CARDS.map((card, idx) => (
                  <button
                    key={card.title}
                    type="button"
                    onClick={() => {
                      setU6CardIdx(idx);
                      playChime("click");
                      handleSpeak(card.english);
                    }}
                    className={`p-2.5 rounded-xl border text-left transition-all ${
                      u6CardIdx === idx
                        ? "bg-sky-500/20 border-sky-400 text-slate-900"
                        : "bg-white shadow-2xs border-[var(--vs-border)] text-slate-700 hover:border-slate-200"
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <span className="text-lg">{card.emoji}</span>
                      <span className="text-xs font-bold">{card.title}</span>
                    </div>
                  </button>
                ))}
              </div>

              <div className="p-3 rounded-xl bg-white shadow-2xs border border-[var(--vs-border)] space-y-1.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold text-sky-800">
                    {U6_INDONESIA_CARDS[u6CardIdx].emoji} {U6_INDONESIA_CARDS[u6CardIdx].title}
                  </span>
                  <button
                    type="button"
                    onClick={() => handleSpeak(U6_INDONESIA_CARDS[u6CardIdx].english)}
                    className="p-1.5 rounded-lg bg-sky-600 hover:bg-sky-500 text-white"
                    title="উচ্চারণ শুনুন"
                  >
                    <Volume2 className="w-3.5 h-3.5" />
                  </button>
                </div>
                <p className="text-xs sm:text-sm font-semibold text-slate-900">
                  {U6_INDONESIA_CARDS[u6CardIdx].english}
                </p>
                <p className="text-xs text-[#006A4E]">
                  {U6_INDONESIA_CARDS[u6CardIdx].bangla}
                </p>
              </div>
            </div>
          ) : (
            <div className="flex-1 flex flex-col justify-between gap-3 bg-[#F8FAFC] border border-[var(--vs-border)] rounded-2xl p-3.5">
              <div className="flex flex-wrap gap-1.5">
                {U6_EMAIL_PARTS.map((ep, idx) => (
                  <button
                    key={ep.part}
                    type="button"
                    onClick={() => {
                      setU6EmailIdx(idx);
                      playChime("click");
                      handleSpeak(ep.sample);
                    }}
                    className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition-all ${
                      u6EmailIdx === idx
                        ? "bg-amber-400 text-slate-950"
                        : "bg-white shadow-2xs border border-[var(--vs-border)] text-slate-700 hover:border-slate-200"
                    }`}
                  >
                    {ep.part}
                  </button>
                ))}
              </div>

              <div className="p-3 rounded-xl bg-white shadow-2xs border border-[var(--vs-border)] space-y-1.5">
                <p className="text-xs font-bold text-amber-800">
                  {U6_EMAIL_PARTS[u6EmailIdx].part}
                </p>
                <p className="text-xs sm:text-sm font-semibold text-slate-900 bg-[#F8FAFC] border border-[var(--vs-border)] rounded-lg p-2">
                  {U6_EMAIL_PARTS[u6EmailIdx].sample}
                </p>
                <p className="text-xs text-slate-700">
                  💡 {U6_EMAIL_PARTS[u6EmailIdx].bn}
                </p>
              </div>

              <div className="flex items-center justify-between gap-2">
                <span className="text-xs text-slate-700">
                  9. Send Button (পাঠানোর বাটন)
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setEmailSent(true);
                      playChime("fanfare");
                      handleSpeak("Email sent to Intan in Jakarta!");
                    }}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 ${
                      emailSent
                        ? "bg-emerald-600/40 border border-emerald-400/50 text-emerald-900"
                        : "bg-sky-600 hover:bg-sky-500 text-white"
                    }`}
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    {emailSent ? "Sent to Jakarta! ✓" : "SEND EMAIL"}
                  </button>
                  {emailSent && (
                    <button
                      type="button"
                      onClick={() => setEmailSent(false)}
                      className="p-1.5 rounded-lg bg-white shadow-2xs hover:bg-slate-100 text-slate-700"
                      title="রিসেট"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* ============================================================
          UNIT 7: THE SUNDARBANS
      ============================================================ */}
      {deckId === "c5-u7-the-sundarbans" && (
        <div className="flex-1 flex flex-col gap-3">
          <div className="flex flex-wrap gap-1.5">
            {[
              { id: "mangrove", label: "🐅 ম্যানগ্রোভ ঢাল ও বন্যপ্রাণী" },
              { id: "remal", label: "🌪️ ঘূর্ণিঝড় 'রেমাল' ক্রম (3.1)" },
            ].map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => {
                  setU7Tab(t.id as "mangrove" | "remal");
                  playChime("click");
                }}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-colors ${
                  activeU7Tab === t.id
                    ? "bg-emerald-600 text-white"
                    : "bg-white shadow-2xs text-slate-700 hover:bg-slate-100"
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          {activeU7Tab === "mangrove" ? (
            <div className="flex-1 flex flex-col justify-between gap-3 bg-[#F8FAFC] border border-[var(--vs-border)] rounded-2xl p-3.5">
              <div className="grid grid-cols-3 gap-2">
                {[
                  { icon: "🐅", name: "Royal Bengal Tiger", line: "The Sundarbans is famous for the Royal Bengal Tiger." },
                  { icon: "🦌", name: "Spotted Deer", line: "Spotted deer, monkeys, crocodiles, and colourful birds live here." },
                  { icon: "🌿", name: "Sundari Mangrove", line: "Dense mangrove trees grow in salty coastal water and hold the soil." },
                ].map((item) => (
                  <button
                    key={item.name}
                    type="button"
                    onClick={() => {
                      playChime("click");
                      handleSpeak(item.line);
                    }}
                    className="p-2.5 rounded-xl bg-white shadow-2xs border border-[var(--vs-border)] hover:border-emerald-500/60 text-left transition-colors"
                  >
                    <div className="text-lg">{item.icon}</div>
                    <p className="text-xs font-bold text-slate-900 mt-1">{item.name}</p>
                  </button>
                ))}
              </div>

              <div className="p-3 rounded-xl bg-white shadow-2xs border border-[var(--vs-border)] flex flex-col gap-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold text-[#006A4E]">
                    🛡️ প্রাকৃতিক ঘূর্ণিঝড় ঢাল সিমুলেটর (Mangrove Storm Shield)
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      const next = !stormShieldActive;
                      setStormShieldActive(next);
                      playChime(next ? "correct" : "click");
                      handleSpeak(
                        next
                          ? "Strong mangrove trees slow down cyclones and high waves to protect coastal people!"
                          : "Without mangrove trees, cyclones hit coastal villages with full force."
                      );
                    }}
                    className={`px-2.5 py-1 rounded-lg text-xs font-bold ${
                      stormShieldActive
                        ? "bg-emerald-600 text-white"
                        : "bg-rose-600 text-white"
                    }`}
                  >
                    {stormShieldActive ? "🌳 ম্যানগ্রোভ ঢাল সক্রিয়" : "⚠️ গাছপালা ছাড়া উপকূল"}
                  </button>
                </div>
                <p className="text-xs text-slate-800">
                  {stormShieldActive
                    ? "✅ ঘন সুন্দরী ও কেওড়া গাছের প্রাচীর ঘূর্ণিঝড়ের বাতাস ও জলোচ্ছ্বাসের শক্তি কমিয়ে উপকূলীয় গ্রাম ও মানুষের জীবন রক্ষা করে।"
                    : "⚠️ বনের গাছ কেটে ফেললে মাটি ক্ষয়ে যায় এবং ঘূর্ণিঝড় ও জলোচ্ছ্বাস সরাসরি গ্রামে আঘাত হানে!"}
                </p>
              </div>
            </div>
          ) : (
            <div className="flex-1 flex flex-col justify-between gap-3 bg-[#F8FAFC] border border-[var(--vs-border)] rounded-2xl p-3.5">
              <div className="flex flex-wrap gap-1.5">
                {U7_REMAL_SEQUENCE.map((item, idx) => (
                  <button
                    key={item.code}
                    type="button"
                    onClick={() => {
                      setRemalStepIdx(idx);
                      playChime("click");
                      handleSpeak(item.english);
                    }}
                    className={`px-2.5 py-1.5 rounded-xl text-xs font-bold transition-all ${
                      remalStepIdx === idx
                        ? "bg-emerald-500 text-slate-950"
                        : "bg-white shadow-2xs border border-[var(--vs-border)] text-slate-700 hover:border-slate-200"
                    }`}
                  >
                    ধাপ {toBnDigits(item.step)} ({item.code})
                  </button>
                ))}
              </div>

              <div className="p-3.5 rounded-xl bg-white shadow-2xs border border-[var(--vs-border)] space-y-1.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold text-amber-800">
                    সঠিক ক্রম: c → a → e → d → b (পৃষ্ঠা ৩৮ • Activity 3.1)
                  </span>
                  <button
                    type="button"
                    onClick={() => handleSpeak(U7_REMAL_SEQUENCE[remalStepIdx].english)}
                    className="p-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white"
                    title="উচ্চারণ শুনুন"
                  >
                    <Volume2 className="w-3.5 h-3.5" />
                  </button>
                </div>
                <p className="text-xs sm:text-sm font-semibold text-slate-900">
                  {U7_REMAL_SEQUENCE[remalStepIdx].english}
                </p>
                <p className="text-xs text-[#006A4E]">
                  {U7_REMAL_SEQUENCE[remalStepIdx].bn}
                </p>
              </div>
            </div>
          )}
        </div>
      )}

      {/* ============================================================
          UNIT 8: A FIELD TRIP TO REMEMBER
      ============================================================ */}
      {deckId === "c5-u8-field-trip-to-remember" && (
        <div className="flex-1 flex flex-col gap-3">
          <div className="flex flex-wrap gap-1.5">
            {[
              { id: "clock", label: "🕙 অ্যানালগ ঘড়ি ও সময় (3.1–3.2)" },
              { id: "forms", label: "📋 রেজিস্ট্রেশন ও ডিপার্চার কার্ড (4.1–5.1)" },
            ].map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => {
                  setU8Tab(t.id as "clock" | "forms");
                  playChime("click");
                }}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-colors ${
                  activeU8Tab === t.id
                    ? "bg-amber-500 text-slate-950"
                    : "bg-white shadow-2xs text-slate-700 hover:bg-slate-100"
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          {activeU8Tab === "clock" ? (
            <div className="flex-1 grid grid-cols-1 sm:grid-cols-[140px_1fr] gap-3 bg-[#F8FAFC] border border-[var(--vs-border)] rounded-2xl p-3.5 items-center">
              <div className="flex flex-col items-center justify-center">
                <svg viewBox="0 0 120 120" className="w-28 h-28">
                  <circle cx="60" cy="60" r="54" fill="#0f172a" stroke="#38bdf8" strokeWidth="4" />
                  {[12, 3, 6, 9].map((num) => {
                    const rad = ((num * 30 - 90) * Math.PI) / 180;
                    const x = 60 + 40 * Math.cos(rad);
                    const y = 64 + 40 * Math.sin(rad);
                    return (
                      <text
                        key={num}
                        x={x}
                        y={y}
                        textAnchor="middle"
                        fill="#e2e8f0"
                        fontSize="11"
                        fontWeight="700"
                      >
                        {num}
                      </text>
                    );
                  })}
                  <line
                    x1="60"
                    y1="60"
                    x2={60 + 26 * Math.sin((hourAngle * Math.PI) / 180)}
                    y2={60 - 26 * Math.cos((hourAngle * Math.PI) / 180)}
                    stroke="#fbbf24"
                    strokeWidth="4"
                    strokeLinecap="round"
                  />
                  <line
                    x1="60"
                    y1="60"
                    x2={60 + 38 * Math.sin((minuteAngle * Math.PI) / 180)}
                    y2={60 - 38 * Math.cos((minuteAngle * Math.PI) / 180)}
                    stroke="#34d399"
                    strokeWidth="3"
                    strokeLinecap="round"
                  />
                  <circle cx="60" cy="60" r="4" fill="#f8fafc" />
                </svg>
                <span className="mt-1 text-xs font-bold text-amber-800">{activeClock.label}</span>
              </div>

              <div className="flex flex-col justify-between gap-2.5">
                <div className="flex flex-wrap gap-1.5">
                  {U8_CLOCK_PRESETS.map((preset, idx) => (
                    <button
                      key={preset.label}
                      type="button"
                      onClick={() => {
                        setClockIdx(idx);
                        playChime("click");
                        handleSpeak(`It is ${preset.words}.`);
                      }}
                      className={`px-2.5 py-1 rounded-lg text-xs font-bold ${
                        clockIdx === idx
                          ? "bg-sky-500 text-slate-950"
                          : "bg-white shadow-2xs border border-[var(--vs-border)] text-slate-700 hover:border-slate-200"
                      }`}
                    >
                      {preset.label}
                    </button>
                  ))}
                </div>

                <div className="p-2.5 rounded-xl bg-white shadow-2xs border border-[var(--vs-border)] space-y-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs sm:text-sm font-bold text-slate-900">
                      It is {activeClock.words} ({activeClock.label})
                    </span>
                    <button
                      type="button"
                      onClick={() => handleSpeak(`It is ${activeClock.words}.`)}
                      className="p-1.5 rounded-lg bg-sky-600 hover:bg-sky-500 text-white"
                      title="সময়টি শুনুন"
                    >
                      <Volume2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  <p className="text-xs text-[#006A4E]">{activeClock.event}</p>
                </div>
              </div>
            </div>
          ) : (
            <div className="flex-1 flex flex-col justify-between gap-3 bg-[#F8FAFC] border border-[var(--vs-border)] rounded-2xl p-3.5">
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setFormDocType("museum");
                    playChime("click");
                  }}
                  className={`flex-1 py-1.5 rounded-xl text-xs font-bold ${
                    formDocType === "museum"
                      ? "bg-emerald-600 text-white"
                      : "bg-white shadow-2xs border border-[var(--vs-border)] text-slate-700"
                  }`}
                >
                  🏛️ জাদুঘর রেজিস্ট্রেশন ফর্ম (4.1)
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setFormDocType("departure");
                    playChime("click");
                  }}
                  className={`flex-1 py-1.5 rounded-xl text-xs font-bold ${
                    formDocType === "departure"
                      ? "bg-sky-600 text-white"
                      : "bg-white shadow-2xs border border-[var(--vs-border)] text-slate-700"
                  }`}
                >
                  ✈️ ইমিগ্রেশন ডিপার্চার কার্ড (5.1)
                </button>
              </div>

              {formDocType === "museum" ? (
                <div className="p-3 rounded-xl bg-white shadow-2xs border border-[var(--vs-border)] grid grid-cols-2 gap-2 text-xs">
                  <div>
                    <span className="text-slate-600">Student Name:</span>
                    <p className="font-bold text-slate-900">Farhana Ahmed</p>
                  </div>
                  <div>
                    <span className="text-slate-600">Class & Roll:</span>
                    <p className="font-bold text-slate-900">Class 5 • Roll 07</p>
                  </div>
                  <div>
                    <span className="text-slate-600">School:</span>
                    <p className="font-bold text-[#006A4E]">Palashpur Govt. Primary School</p>
                  </div>
                  <div>
                    <span className="text-slate-600">Venue & Emergency:</span>
                    <p className="font-bold text-amber-800">Agargaon, Dhaka • 017XXXXXXXX</p>
                  </div>
                </div>
              ) : (
                <div className="p-3 rounded-xl bg-white shadow-2xs border border-[var(--vs-border)] grid grid-cols-2 gap-2 text-xs">
                  <div>
                    <span className="text-slate-600">Name (BLOCK LETTERS):</span>
                    <p className="font-bold text-slate-900">FARHANA AHMED</p>
                  </div>
                  <div>
                    <span className="text-slate-600">Nationality:</span>
                    <p className="font-bold text-[#006A4E]">BANGLADESHI</p>
                  </div>
                  <div>
                    <span className="text-slate-600">Passport Number:</span>
                    <p className="font-bold text-sky-800">B01234567</p>
                  </div>
                  <div>
                    <span className="text-slate-600">Flight Number:</span>
                    <p className="font-bold text-amber-800">BG037 (Dhaka Airport)</p>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {/* ============================================================
          UNIT 9: GET READY TO LISTEN
      ============================================================ */}
      {deckId === "c5-u9-get-ready-to-listen" && (
        <div className="flex-1 flex flex-col gap-3">
          <div className="flex flex-wrap gap-1.5">
            {[
              { id: "sports", label: "🚩 ক্রীড়া মাঠের ৪ পতাকা (1.2)" },
              { id: "pa", label: "📢 ট্রেন, মেট্রোরেল ও নোটিশ (3.1–4.1)" },
            ].map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => {
                  setU9Tab(t.id as "sports" | "pa");
                  playChime("click");
                }}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-colors ${
                  activeU9Tab === t.id
                    ? "bg-indigo-600 text-white"
                    : "bg-white shadow-2xs text-slate-700 hover:bg-slate-100"
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          {activeU9Tab === "sports" ? (
            <div className="flex-1 flex flex-col justify-between gap-3 bg-[#F8FAFC] border border-[var(--vs-border)] rounded-2xl p-3.5">
              <div className="grid grid-cols-2 gap-2">
                {U9_SPORTS_FLAGS.map((f, idx) => (
                  <button
                    key={f.flag}
                    type="button"
                    onClick={() => {
                      setFlagIdx(idx);
                      playChime("click");
                      handleSpeak(f.speak);
                    }}
                    className={`p-2.5 rounded-xl border text-left transition-all ${
                      flagIdx === idx
                        ? "bg-indigo-500/25 border-indigo-400 text-slate-900"
                        : "bg-white shadow-2xs border-[var(--vs-border)] text-slate-700 hover:border-slate-200"
                    }`}
                  >
                    <p className="text-xs font-bold">{f.flag}</p>
                    <p className="text-[11px] text-slate-600">{f.side}</p>
                  </button>
                ))}
              </div>

              <div className="p-3 rounded-xl bg-white shadow-2xs border border-[var(--vs-border)] space-y-1">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold text-amber-800">
                    {U9_SPORTS_FLAGS[flagIdx].flag} • {U9_SPORTS_FLAGS[flagIdx].side}
                  </span>
                  <button
                    type="button"
                    onClick={() => handleSpeak(U9_SPORTS_FLAGS[flagIdx].speak)}
                    className="p-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white"
                    title="ঘোষণা শুনুন"
                  >
                    <Volume2 className="w-3.5 h-3.5" />
                  </button>
                </div>
                <p className="text-xs sm:text-sm font-bold text-slate-900">
                  {U9_SPORTS_FLAGS[flagIdx].event} — {U9_SPORTS_FLAGS[flagIdx].time}
                </p>
                <p className="text-xs text-[#006A4E]">
                  🤝 Cub-scout volunteers are ready to guide all students!
                </p>
              </div>
            </div>
          ) : (
            <div className="flex-1 flex flex-col justify-between gap-3 bg-[#F8FAFC] border border-[var(--vs-border)] rounded-2xl p-3.5">
              <div className="flex flex-wrap gap-1.5">
                {[
                  { id: "train", label: "🚆 Rangpur Express" },
                  { id: "metro", label: "🚇 Dhaka Metro Rail" },
                  { id: "notice", label: "📌 Wall Magazine Notice" },
                ].map((ch) => (
                  <button
                    key={ch.id}
                    type="button"
                    onClick={() => {
                      setPaChannel(ch.id as "train" | "metro" | "notice");
                      playChime("click");
                    }}
                    className={`px-2.5 py-1.5 rounded-xl text-xs font-bold ${
                      paChannel === ch.id
                        ? "bg-emerald-600 text-white"
                        : "bg-white shadow-2xs border border-[var(--vs-border)] text-slate-700"
                    }`}
                  >
                    {ch.label}
                  </button>
                ))}
              </div>

              {paChannel === "train" && (
                <div className="p-3 rounded-xl bg-white shadow-2xs border border-[var(--vs-border)] space-y-1.5">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-sky-800">🚉 Platform Number 2 • Bound for Dhaka</span>
                    <button
                      type="button"
                      onClick={() =>
                        handleSpeak(
                          "Attention, please. The Rangpur Express, bound for Dhaka, is now ready for boarding on Platform Number 2. It is scheduled to depart in 15 minutes."
                        )
                      }
                      className="p-1.5 rounded-lg bg-sky-600 hover:bg-sky-500 text-white"
                      title="স্টেশন ঘোষণা শুনুন"
                    >
                      <Volume2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  <p className="text-xs text-slate-900">
                    যাত্রী: <strong>Nishat</strong> (Rangpur → Dhaka) • ছাড়ার সময়: <strong>in 15 minutes</strong>
                  </p>
                </div>
              )}

              {paChannel === "metro" && (
                <div className="p-3 rounded-xl bg-white shadow-2xs border border-[var(--vs-border)] space-y-1.5">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-[#006A4E]">🚇 Motijheel → Uttara North</span>
                    <button
                      type="button"
                      onClick={() =>
                        handleSpeak(
                          "Please, stand clear of the doors. This train is bound for Uttara North. Next station is Bangladesh Secretariat. Doors will open on the left. Please, mind the gap."
                        )
                      }
                      className="p-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white"
                      title="মেট্রো ঘোষণা শুনুন"
                    >
                      <Volume2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  <p className="text-xs text-slate-900">
                    পরবর্তী স্টেশন: <strong>Bangladesh Secretariat</strong> • দরজা খুলবে: <strong>Left side</strong> • সতর্কতা: <strong>Mind the gap & belongings</strong>
                  </p>
                </div>
              )}

              {paChannel === "notice" && (
                <div className="p-3 rounded-xl bg-white shadow-2xs border border-[var(--vs-border)] space-y-1">
                  <p className="text-xs font-bold text-amber-800">📌 NOTICE — School Wall Magazine (Activity 4.1)</p>
                  <p className="text-xs text-slate-900">
                    Submit stories, rhymes, poems, or jokes (max 150 words) to your Class Teacher by 15 May 2026!
                  </p>
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {/* ============================================================
          UNIT 10: POEM: THE SWING
      ============================================================ */}
      {deckId === "c5-u10-poem-the-swing" && (
        <div className="flex-1 flex flex-col gap-3">
          <div className="flex flex-wrap gap-1.5">
            {[
              { id: "swing", label: "🌳 দোলনার ৩ উচ্চতা ও আবৃত্তি (1.1)" },
              { id: "rhymes", label: "🎵 ছন্দমিল শব্দজোড়া (2.2)" },
            ].map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => {
                  setU10Tab(t.id as "swing" | "rhymes");
                  playChime("click");
                }}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-colors ${
                  activeU10Tab === t.id
                    ? "bg-sky-600 text-white"
                    : "bg-white shadow-2xs text-slate-700 hover:bg-slate-100"
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          {activeU10Tab === "swing" ? (
            <div className="flex-1 flex flex-col justify-between gap-3 bg-[#F8FAFC] border border-[var(--vs-border)] rounded-2xl p-3.5">
              <div className="grid grid-cols-3 gap-2">
                {U10_SWING_LEVELS.map((lvl, idx) => (
                  <button
                    key={lvl.level}
                    type="button"
                    onClick={() => {
                      setSwingLevelIdx(idx);
                      playChime("click");
                      handleSpeak(lvl.lines);
                    }}
                    className={`p-2 rounded-xl border text-left transition-all ${
                      swingLevelIdx === idx
                        ? "bg-sky-500/20 border-sky-400 text-slate-900"
                        : "bg-white shadow-2xs border-[var(--vs-border)] text-slate-700 hover:border-slate-200"
                    }`}
                  >
                    <p className="text-xs font-bold">{lvl.badge}</p>
                    <p className="text-[10px] text-slate-600 mt-0.5">Stanza {idx + 1}</p>
                  </button>
                ))}
              </div>

              <div className="p-3 rounded-xl bg-white shadow-2xs border border-[var(--vs-border)] space-y-1.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold text-sky-800">
                    {U10_SWING_LEVELS[swingLevelIdx].level}
                  </span>
                  <button
                    type="button"
                    onClick={() => handleSpeak(U10_SWING_LEVELS[swingLevelIdx].lines)}
                    className="p-1.5 rounded-lg bg-sky-600 hover:bg-sky-500 text-white"
                    title="স্তবকটি শুনুন"
                  >
                    <Volume2 className="w-3.5 h-3.5" />
                  </button>
                </div>
                <p className="text-xs sm:text-sm font-semibold italic text-slate-900">
                  &ldquo;{U10_SWING_LEVELS[swingLevelIdx].lines}&rdquo;
                </p>
                <p className="text-xs text-[#006A4E]">
                  {U10_SWING_LEVELS[swingLevelIdx].sights}
                </p>
              </div>
            </div>
          ) : (
            <div className="flex-1 flex flex-col justify-between gap-3 bg-[#F8FAFC] border border-[var(--vs-border)] rounded-2xl p-3.5">
              <div className="grid grid-cols-3 gap-2">
                {U10_RHYME_PAIRS.map((pair, idx) => (
                  <button
                    key={pair.w1}
                    type="button"
                    onClick={() => {
                      setRhymeIdx(idx);
                      playChime("correct");
                      handleSpeak(`${pair.w1}, ${pair.w2}`);
                    }}
                    className={`p-2 rounded-xl border text-center transition-all ${
                      rhymeIdx === idx
                        ? "bg-violet-500/25 border-violet-400 text-slate-900"
                        : "bg-white shadow-2xs border-[var(--vs-border)] text-slate-700 hover:border-slate-200"
                    }`}
                  >
                    <p className="text-xs font-bold">
                      {pair.w1} — {pair.w2}
                    </p>
                  </button>
                ))}
              </div>

              <div className="p-3 rounded-xl bg-white shadow-2xs border border-[var(--vs-border)] flex items-center justify-between gap-3">
                <div>
                  <p className="text-xs font-bold text-violet-700">
                    {U10_RHYME_PAIRS[rhymeIdx].stanza} • Rhyming Pair
                  </p>
                  <p className="text-sm font-bold text-slate-900">
                    {U10_RHYME_PAIRS[rhymeIdx].w1} ↔ {U10_RHYME_PAIRS[rhymeIdx].w2}
                  </p>
                  <p className="text-xs text-[#006A4E]">{U10_RHYME_PAIRS[rhymeIdx].bn}</p>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    handleSpeak(
                      `${U10_RHYME_PAIRS[rhymeIdx].w1} rhymes with ${U10_RHYME_PAIRS[rhymeIdx].w2}`
                    )
                  }
                  className="p-2 rounded-xl bg-violet-600 hover:bg-violet-500 text-white shrink-0"
                  title="ছন্দজোড়া উচ্চারণ শুনুন"
                >
                  <Volume2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* ============================================================
          UNIT 11: MAKING REQUESTS
      ============================================================ */}
      {deckId === "c5-u11-making-requests" && (
        <div className="flex-1 flex flex-col gap-3">
          <div className="flex flex-wrap gap-1.5">
            {[
              { id: "requests", label: "🙏 অনুরোধ ও Prepositions (3.1–3.3)" },
              { id: "map", label: "🗺️ জেনির ইংলিশ ক্লাব ম্যাপ (4.3)" },
            ].map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => {
                  setU11Tab(t.id as "requests" | "map");
                  playChime("click");
                }}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-colors ${
                  activeU11Tab === t.id
                    ? "bg-sky-600 text-white"
                    : "bg-white shadow-2xs text-slate-700 hover:bg-slate-100"
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          {activeU11Tab === "requests" ? (
            <div className="flex-1 flex flex-col justify-between gap-3 bg-[#F8FAFC] border border-[var(--vs-border)] rounded-2xl p-3.5">
              <div className="flex flex-wrap gap-1.5">
                {U11_PREPOSITION_SCENES.map((sc, idx) => (
                  <button
                    key={sc.prep}
                    type="button"
                    onClick={() => {
                      setU11PrepIdx(idx);
                      playChime("click");
                      handleSpeak(sc.sentence);
                    }}
                    className={`px-2.5 py-1.5 rounded-xl text-xs font-bold ${
                      u11PrepIdx === idx
                        ? "bg-emerald-500 text-slate-950"
                        : "bg-white shadow-2xs border border-[var(--vs-border)] text-slate-700"
                    }`}
                  >
                    {sc.emoji} {sc.prep}
                  </button>
                ))}
              </div>

              <div className="p-3 rounded-xl bg-white shadow-2xs border border-[var(--vs-border)] space-y-1.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold text-sky-800">
                    Preposition: &ldquo;{U11_PREPOSITION_SCENES[u11PrepIdx].prep}&rdquo; (Activity 3.3)
                  </span>
                  <button
                    type="button"
                    onClick={() => handleSpeak(U11_PREPOSITION_SCENES[u11PrepIdx].sentence)}
                    className="p-1.5 rounded-lg bg-sky-600 hover:bg-sky-500 text-white"
                    title="উচ্চারণ শুনুন"
                  >
                    <Volume2 className="w-3.5 h-3.5" />
                  </button>
                </div>
                <p className="text-xs sm:text-sm font-semibold text-slate-900">
                  {U11_PREPOSITION_SCENES[u11PrepIdx].sentence}
                </p>
                <p className="text-xs text-[#006A4E]">
                  {U11_PREPOSITION_SCENES[u11PrepIdx].bn}
                </p>
              </div>
            </div>
          ) : (
            <div className="flex-1 flex flex-col justify-between gap-3 bg-[#F8FAFC] border border-[var(--vs-border)] rounded-2xl p-3.5">
              <div className="grid grid-cols-2 gap-2">
                {U11_JENNY_MAP_STEPS.map((st, idx) => (
                  <button
                    key={st.step}
                    type="button"
                    onClick={() => {
                      setU11MapStep(idx);
                      playChime(idx === 3 ? "fanfare" : "click");
                      handleSpeak(st.dir);
                    }}
                    className={`p-2 rounded-xl border text-left transition-all ${
                      u11MapStep === idx
                        ? "bg-sky-500/20 border-sky-400 text-slate-900"
                        : "bg-white shadow-2xs border-[var(--vs-border)] text-slate-700"
                    }`}
                  >
                    <p className="text-[11px] font-bold">{st.spot}</p>
                  </button>
                ))}
              </div>

              <div className="p-3 rounded-xl bg-white shadow-2xs border border-[var(--vs-border)] space-y-1">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-amber-800">
                    ধাপ {toBnDigits(U11_JENNY_MAP_STEPS[u11MapStep].step)}/৪ • Jenny&apos;s Route (Page 60)
                  </span>
                  <button
                    type="button"
                    onClick={() => handleSpeak(U11_JENNY_MAP_STEPS[u11MapStep].dir)}
                    className="p-1.5 rounded-lg bg-sky-600 hover:bg-sky-500 text-white"
                    title="পথনির্দেশনা শুনুন"
                  >
                    <Volume2 className="w-3.5 h-3.5" />
                  </button>
                </div>
                <p className="text-xs sm:text-sm font-semibold text-slate-900">
                  {U11_JENNY_MAP_STEPS[u11MapStep].dir}
                </p>
                <p className="text-xs text-[#006A4E]">
                  {U11_JENNY_MAP_STEPS[u11MapStep].bn}
                </p>
              </div>
            </div>
          )}
        </div>
      )}

      {/* ============================================================
          UNIT 12: EATING HEALTHY
      ============================================================ */}
      {deckId === "c5-u12-eating-healthy" && (
        <div className="flex-1 flex flex-col gap-3">
          <div className="flex flex-wrap gap-1.5">
            {[
              { id: "tastes", label: "🥭 ৪ ধরনের স্বাদ ও Adjective (2.2)" },
              { id: "modals", label: "✉️ Modal Verbs ও নুসাইরের চিঠি (3.3)" },
            ].map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => {
                  setU12Tab(t.id as "tastes" | "modals");
                  playChime("click");
                }}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-colors ${
                  activeU12Tab === t.id
                    ? "bg-emerald-600 text-white"
                    : "bg-white shadow-2xs text-slate-700 hover:bg-slate-100"
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          {activeU12Tab === "tastes" ? (
            <div className="flex-1 flex flex-col justify-between gap-3 bg-[#F8FAFC] border border-[var(--vs-border)] rounded-2xl p-3.5">
              <div className="grid grid-cols-2 gap-2">
                {U12_TASTE_ITEMS.map((item, idx) => (
                  <button
                    key={item.food}
                    type="button"
                    onClick={() => {
                      setU12TasteIdx(idx);
                      playChime("click");
                      handleSpeak(item.sentence);
                    }}
                    className={`p-2.5 rounded-xl border text-left transition-all ${
                      u12TasteIdx === idx
                        ? "bg-emerald-500/20 border-emerald-400 text-slate-900"
                        : "bg-white shadow-2xs border-[var(--vs-border)] text-slate-700"
                    }`}
                  >
                    <p className="text-xs font-bold">
                      {item.emoji} {item.food}
                    </p>
                    <p className="text-[11px] text-amber-800 mt-0.5">Adjective: {item.taste}</p>
                  </button>
                ))}
              </div>

              <div className="p-3 rounded-xl bg-white shadow-2xs border border-[var(--vs-border)] space-y-1">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-[#006A4E]">
                    {U12_TASTE_ITEMS[u12TasteIdx].emoji} {U12_TASTE_ITEMS[u12TasteIdx].food}
                  </span>
                  <button
                    type="button"
                    onClick={() => handleSpeak(U12_TASTE_ITEMS[u12TasteIdx].sentence)}
                    className="p-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white"
                    title="বাক্যটি শুনুন"
                  >
                    <Volume2 className="w-3.5 h-3.5" />
                  </button>
                </div>
                <p className="text-xs sm:text-sm font-semibold text-slate-900">
                  {U12_TASTE_ITEMS[u12TasteIdx].sentence}
                </p>
                <p className="text-xs text-slate-700">{U12_TASTE_ITEMS[u12TasteIdx].bn}</p>
              </div>
            </div>
          ) : (
            <div className="flex-1 flex flex-col justify-between gap-3 bg-[#F8FAFC] border border-[var(--vs-border)] rounded-2xl p-3.5">
              <div className="flex flex-wrap gap-1.5">
                {U12_MODAL_DRILLS.map((_, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => {
                      setU12ModalIdx(idx);
                      setU12ModalPick(null);
                      playChime("click");
                    }}
                    className={`px-2.5 py-1 rounded-lg text-xs font-bold ${
                      u12ModalIdx === idx
                        ? "bg-amber-400 text-slate-950"
                        : "bg-white shadow-2xs border border-[var(--vs-border)] text-slate-700"
                    }`}
                  >
                    বাক্য {toBnDigits(idx + 1)}
                  </button>
                ))}
              </div>

              <div className="p-3 rounded-xl bg-white shadow-2xs border border-[var(--vs-border)] space-y-2">
                <p className="text-xs sm:text-sm font-bold text-slate-900">
                  {U12_MODAL_DRILLS[u12ModalIdx].prompt}
                </p>
                <div className="flex gap-2">
                  {["should", "shouldn't", "must"].map((m) => {
                    const isCorrect = m === U12_MODAL_DRILLS[u12ModalIdx].ans;
                    const picked = u12ModalPick === m;
                    return (
                      <button
                        key={m}
                        type="button"
                        onClick={() => {
                          setU12ModalPick(m);
                          playChime(isCorrect ? "correct" : "click");
                          if (isCorrect) {
                            handleSpeak(
                              U12_MODAL_DRILLS[u12ModalIdx].prompt.replace("___", m)
                            );
                          }
                        }}
                        className={`px-3 py-1.5 rounded-xl text-xs font-bold border ${
                          picked
                            ? isCorrect
                              ? "bg-emerald-600 border-emerald-400 text-white"
                              : "bg-rose-600 border-rose-400 text-white"
                            : "bg-[#F8FAFC] border-slate-200 text-slate-800 hover:border-sky-400"
                        }`}
                      >
                        {m}
                      </button>
                    );
                  })}
                </div>
                {u12ModalPick && (
                  <p className="text-xs text-[#006A4E]">
                    💡 {U12_MODAL_DRILLS[u12ModalIdx].why}
                  </p>
                )}
              </div>
            </div>
          )}
        </div>
      )}

      {/* ============================================================
          UNIT 13: QUALITY TIME TOGETHER
      ============================================================ */}
      {deckId === "c5-u13-quality-time-together" && (
        <div className="flex-1 flex flex-col gap-3">
          <div className="flex flex-wrap gap-1.5">
            {[
              { id: "balance", label: "👨‍👩‍👧‍👦 স্ক্রিন বনাম ফ্যামিলি টাইম (1.1)" },
              { id: "affixes", label: "🧩 Prefix ও Suffix কারখানা (3.1)" },
            ].map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => {
                  setU13Tab(t.id as "balance" | "affixes");
                  playChime("click");
                }}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-colors ${
                  activeU13Tab === t.id
                    ? "bg-teal-600 text-white"
                    : "bg-white shadow-2xs text-slate-700 hover:bg-slate-100"
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          {activeU13Tab === "balance" ? (
            <div className="flex-1 flex flex-col justify-between gap-3 bg-[#F8FAFC] border border-[var(--vs-border)] rounded-2xl p-3.5">
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setU13HealthyMode(false);
                    playChime("click");
                    handleSpeak("Using the tablet too much made Naima and Masuk tired and grumpy.");
                  }}
                  className={`flex-1 py-2 rounded-xl text-xs font-bold ${
                    !u13HealthyMode
                      ? "bg-rose-600 text-white"
                      : "bg-white shadow-2xs border border-[var(--vs-border)] text-slate-700"
                  }`}
                >
                  📱 অতিরিক্ত ট্যাবলেট আসক্তি
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setU13HealthyMode(true);
                    playChime("correct");
                    handleSpeak("Every weekend, the family sat together and shared funny stories. Their home became full of joy!");
                  }}
                  className={`flex-1 py-2 rounded-xl text-xs font-bold ${
                    u13HealthyMode
                      ? "bg-emerald-600 text-white"
                      : "bg-white shadow-2xs border border-[var(--vs-border)] text-slate-700"
                  }`}
                >
                  🏸 পারিবারিক আনন্দ ও খেলাধুলা
                </button>
              </div>

              <div className="p-3.5 rounded-xl bg-white shadow-2xs border border-[var(--vs-border)] space-y-1.5">
                <p className="text-xs sm:text-sm font-bold text-slate-900">
                  {u13HealthyMode
                    ? "🌟 Quality Time: Badminton, Football & Weekend Family Stories!"
                    : "⚠️ Screen Addiction: Grumpy mood, rubbing eyes & sleepless nights!"}
                </p>
                <p className="text-xs text-[#006A4E]">
                  {u13HealthyMode
                    ? "নাইমা ও মাসুক মা-বাবার অনুমতি ছাড়া ট্যাবলেট না ধরার প্রতিজ্ঞা করল এবং বন্ধু রানার সাথে মাঠে খেলাধুলায় ফিরে এল।"
                    : "ইতালি থেকে আসা কালো ট্যাবলেটে সারাক্ষণ ইউটিউব ও গেম খেলায় তাদের ঘুম, চোখ ও পড়াশোনার ক্ষতি হচ্ছিল।"}
                </p>
              </div>
            </div>
          ) : (
            <div className="flex-1 flex flex-col justify-between gap-3 bg-[#F8FAFC] border border-[var(--vs-border)] rounded-2xl p-3.5">
              <div className="flex flex-wrap gap-1.5">
                {U13_WORD_FACTORY.map((item, idx) => (
                  <button
                    key={item.root}
                    type="button"
                    onClick={() => {
                      setU13RootIdx(idx);
                      playChime("click");
                      handleSpeak(item.speak);
                    }}
                    className={`px-2.5 py-1.5 rounded-xl text-xs font-bold ${
                      u13RootIdx === idx
                        ? "bg-violet-500 text-white"
                        : "bg-white shadow-2xs border border-[var(--vs-border)] text-slate-700"
                    }`}
                  >
                    Root: {item.root}
                  </button>
                ))}
              </div>

              <div className="p-3 rounded-xl bg-white shadow-2xs border border-[var(--vs-border)] space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-amber-800">
                    মূল শব্দ: &ldquo;{U13_WORD_FACTORY[u13RootIdx].root}&rdquo; (Activity 3.1.1)
                  </span>
                  <button
                    type="button"
                    onClick={() => handleSpeak(U13_WORD_FACTORY[u13RootIdx].speak)}
                    className="p-1.5 rounded-lg bg-violet-600 hover:bg-violet-500 text-white"
                    title="শব্দগুলো শুনুন"
                  >
                    <Volume2 className="w-3.5 h-3.5" />
                  </button>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {U13_WORD_FACTORY[u13RootIdx].built.map((b) => (
                    <span
                      key={b}
                      className="px-2.5 py-1 rounded-lg bg-[#F8FAFC] border border-[var(--vs-border)] text-xs font-semibold text-[#006A4E]"
                    >
                      {b}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* ============================================================
          UNIT 14: THE CHAMPION GIRL
      ============================================================ */}
      {deckId === "c5-u14-the-champion-girl" && (
        <div className="flex-1 flex flex-col gap-3">
          <div className="flex flex-wrap gap-1.5">
            {[
              { id: "lipi", label: "♟️ সহায়ক উপকরণ ও চ্যাম্পিয়ন লিপি (1.2–1.3)" },
              { id: "professions", label: "👩‍🏫 ভবিষ্যৎ পেশা: want / wants to be (3.1)" },
            ].map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => {
                  setU14Tab(t.id as "lipi" | "professions");
                  playChime("click");
                }}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-colors ${
                  activeU14Tab === t.id
                    ? "bg-indigo-600 text-white"
                    : "bg-white shadow-2xs text-slate-700 hover:bg-slate-100"
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          {activeU14Tab === "lipi" ? (
            <div className="flex-1 flex flex-col justify-between gap-3 bg-[#F8FAFC] border border-[var(--vs-border)] rounded-2xl p-3.5">
              <div className="grid grid-cols-2 gap-2">
                {U14_DEVICES.map((dev, idx) => (
                  <button
                    key={dev.name}
                    type="button"
                    onClick={() => {
                      setU14DeviceIdx(idx);
                      playChime("click");
                      handleSpeak(dev.use);
                    }}
                    className={`p-2 rounded-xl border text-left transition-all ${
                      u14DeviceIdx === idx
                        ? "bg-indigo-500/25 border-indigo-400 text-slate-900"
                        : "bg-white shadow-2xs border-[var(--vs-border)] text-slate-700"
                    }`}
                  >
                    <p className="text-xs font-bold">
                      {dev.emoji} {dev.name}
                    </p>
                  </button>
                ))}
              </div>

              <div className="p-3 rounded-xl bg-white shadow-2xs border border-[var(--vs-border)] space-y-1">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-amber-800">
                    {U14_DEVICES[u14DeviceIdx].emoji} {U14_DEVICES[u14DeviceIdx].name}
                  </span>
                  <button
                    type="button"
                    onClick={() => handleSpeak(U14_DEVICES[u14DeviceIdx].use)}
                    className="p-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white"
                    title="বর্ণনা শুনুন"
                  >
                    <Volume2 className="w-3.5 h-3.5" />
                  </button>
                </div>
                <p className="text-xs sm:text-sm font-semibold text-slate-900">
                  {U14_DEVICES[u14DeviceIdx].use}
                </p>
                <p className="text-xs text-[#006A4E]">{U14_DEVICES[u14DeviceIdx].bn}</p>
              </div>
            </div>
          ) : (
            <div className="flex-1 flex flex-col justify-between gap-3 bg-[#F8FAFC] border border-[var(--vs-border)] rounded-2xl p-3.5">
              <div className="flex flex-wrap gap-1.5">
                {U14_PROFESSIONS.map((pr, idx) => (
                  <button
                    key={pr.subj}
                    type="button"
                    onClick={() => {
                      setU14ProfIdx(idx);
                      playChime("click");
                      handleSpeak(`${pr.subj} ${pr.verb} ${pr.role}.`);
                    }}
                    className={`px-2.5 py-1.5 rounded-xl text-xs font-bold ${
                      u14ProfIdx === idx
                        ? "bg-emerald-500 text-slate-950"
                        : "bg-white shadow-2xs border border-[var(--vs-border)] text-slate-700"
                    }`}
                  >
                    {pr.subj} → {pr.verb}
                  </button>
                ))}
              </div>

              <div className="p-3 rounded-xl bg-white shadow-2xs border border-[var(--vs-border)] space-y-1.5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-sky-800">
                    Future Profession Structure (Page 77)
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      handleSpeak(
                        `${U14_PROFESSIONS[u14ProfIdx].subj} ${U14_PROFESSIONS[u14ProfIdx].verb} ${U14_PROFESSIONS[u14ProfIdx].role}.`
                      )
                    }
                    className="p-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white"
                    title="বাক্যটি শুনুন"
                  >
                    <Volume2 className="w-3.5 h-3.5" />
                  </button>
                </div>
                <p className="text-sm font-bold text-slate-900">
                  {U14_PROFESSIONS[u14ProfIdx].subj}{" "}
                  <span className="text-amber-800 underline">
                    {U14_PROFESSIONS[u14ProfIdx].verb}
                  </span>{" "}
                  {U14_PROFESSIONS[u14ProfIdx].role}.
                </p>
                <p className="text-xs text-[#006A4E]">{U14_PROFESSIONS[u14ProfIdx].bn}</p>
              </div>
            </div>
          )}
        </div>
      )}

      {/* ============================================================
          UNIT 15: POEM: THE SECRET SONG
      ============================================================ */}
      {deckId === "c5-u15-poem-the-secret-song" && (
        <div className="flex-1 flex flex-col gap-3">
          <div className="flex flex-wrap gap-1.5">
            {[
              { id: "witnesses", label: "🦉 প্রকৃতির ৫ নীরব সাক্ষী (1.2)" },
              { id: "rhymes", label: "🎵 ৫ জোড়া ছন্দমিল শব্দ (2.2)" },
            ].map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => {
                  setU15Tab(t.id as "witnesses" | "rhymes");
                  playChime("click");
                }}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-colors ${
                  activeU15Tab === t.id
                    ? "bg-rose-600 text-white"
                    : "bg-white shadow-2xs text-slate-700 hover:bg-slate-100"
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          {activeU15Tab === "witnesses" ? (
            <div className="flex-1 flex flex-col justify-between gap-3 bg-[#F8FAFC] border border-[var(--vs-border)] rounded-2xl p-3.5">
              <div className="flex flex-wrap gap-1.5">
                {U15_WITNESSES.map((w, idx) => (
                  <button
                    key={w.creature}
                    type="button"
                    onClick={() => {
                      setU15WitnessIdx(idx);
                      playChime("click");
                      handleSpeak(w.stanza);
                    }}
                    className={`px-2.5 py-1.5 rounded-xl text-xs font-bold ${
                      u15WitnessIdx === idx
                        ? "bg-rose-500 text-white"
                        : "bg-white shadow-2xs border border-[var(--vs-border)] text-slate-700"
                    }`}
                  >
                    {w.creature}
                  </button>
                ))}
              </div>

              <div className="p-3 rounded-xl bg-white shadow-2xs border border-[var(--vs-border)] space-y-1.5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-amber-800">
                    {U15_WITNESSES[u15WitnessIdx].creature} → {U15_WITNESSES[u15WitnessIdx].sight}
                  </span>
                  <button
                    type="button"
                    onClick={() => handleSpeak(U15_WITNESSES[u15WitnessIdx].stanza)}
                    className="p-1.5 rounded-lg bg-rose-600 hover:bg-rose-500 text-white"
                    title="স্তবকটি শুনুন"
                  >
                    <Volume2 className="w-3.5 h-3.5" />
                  </button>
                </div>
                <p className="text-xs sm:text-sm italic font-semibold text-slate-900">
                  &ldquo;{U15_WITNESSES[u15WitnessIdx].stanza}&rdquo;
                </p>
                <p className="text-xs text-[#006A4E]">{U15_WITNESSES[u15WitnessIdx].bn}</p>
              </div>
            </div>
          ) : (
            <div className="flex-1 flex flex-col justify-between gap-3 bg-[#F8FAFC] border border-[var(--vs-border)] rounded-2xl p-3.5">
              <div className="grid grid-cols-3 gap-2">
                {U15_RHYMES.map((pair, idx) => (
                  <button
                    key={pair.w1}
                    type="button"
                    onClick={() => {
                      setU15RhymeIdx(idx);
                      playChime("correct");
                      handleSpeak(`${pair.w1}, ${pair.w2}`);
                    }}
                    className={`p-2 rounded-xl border text-center ${
                      u15RhymeIdx === idx
                        ? "bg-violet-500/25 border-violet-400 text-slate-900"
                        : "bg-white shadow-2xs border-[var(--vs-border)] text-slate-700"
                    }`}
                  >
                    <p className="text-xs font-bold">
                      {pair.w1} — {pair.w2}
                    </p>
                  </button>
                ))}
              </div>

              <div className="p-3 rounded-xl bg-white shadow-2xs border border-[var(--vs-border)] flex items-center justify-between">
                <div>
                  <p className="text-sm font-bold text-slate-900">
                    {U15_RHYMES[u15RhymeIdx].w1} ↔ {U15_RHYMES[u15RhymeIdx].w2}
                  </p>
                  <p className="text-xs text-[#006A4E]">{U15_RHYMES[u15RhymeIdx].bn}</p>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    handleSpeak(
                      `${U15_RHYMES[u15RhymeIdx].w1} rhymes with ${U15_RHYMES[u15RhymeIdx].w2}`
                    )
                  }
                  className="p-2 rounded-xl bg-violet-600 hover:bg-violet-500 text-white"
                  title="উচ্চারণ শুনুন"
                >
                  <Volume2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* ============================================================
          UNIT 16: THE GIVING TREE
      ============================================================ */}
      {deckId === "c5-u16-the-giving-tree" && (
        <div className="flex-1 flex flex-col gap-3">
          <div className="flex flex-wrap gap-1.5">
            {[
              { id: "tree", label: "🌳 দাতা বৃক্ষের ৫ ধাপ (1.2)" },
              { id: "wh", label: "❓ Wh-Questions স্টুডিও (3.1)" },
            ].map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => {
                  setU16Tab(t.id as "tree" | "wh");
                  playChime("click");
                }}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-colors ${
                  activeU16Tab === t.id
                    ? "bg-emerald-600 text-white"
                    : "bg-white shadow-2xs text-slate-700 hover:bg-slate-100"
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          {activeU16Tab === "tree" ? (
            <div className="flex-1 flex flex-col justify-between gap-3 bg-[#F8FAFC] border border-[var(--vs-border)] rounded-2xl p-3.5">
              <div className="flex flex-wrap gap-1.5">
                {U16_TREE_STAGES.map((st, idx) => (
                  <button
                    key={st.stage}
                    type="button"
                    onClick={() => {
                      setU16StageIdx(idx);
                      playChime("click");
                      handleSpeak(st.quote);
                    }}
                    className={`px-2.5 py-1.5 rounded-xl text-xs font-bold ${
                      u16StageIdx === idx
                        ? "bg-emerald-500 text-slate-950"
                        : "bg-white shadow-2xs border border-[var(--vs-border)] text-slate-700"
                    }`}
                  >
                    {st.emoji} {st.stage}
                  </button>
                ))}
              </div>

              <div className="p-3 rounded-xl bg-white shadow-2xs border border-[var(--vs-border)] space-y-1.5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-amber-800">
                    {U16_TREE_STAGES[u16StageIdx].feeling}
                  </span>
                  <button
                    type="button"
                    onClick={() => handleSpeak(U16_TREE_STAGES[u16StageIdx].quote)}
                    className="p-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white"
                    title="বাক্যটি শুনুন"
                  >
                    <Volume2 className="w-3.5 h-3.5" />
                  </button>
                </div>
                <p className="text-xs sm:text-sm font-semibold text-slate-900">
                  &ldquo;{U16_TREE_STAGES[u16StageIdx].quote}&rdquo;
                </p>
                <p className="text-xs text-[#006A4E]">{U16_TREE_STAGES[u16StageIdx].bn}</p>
              </div>
            </div>
          ) : (
            <div className="flex-1 flex flex-col justify-between gap-3 bg-[#F8FAFC] border border-[var(--vs-border)] rounded-2xl p-3.5">
              <div className="flex flex-wrap gap-1.5">
                {U16_WH_ITEMS.map((item, idx) => (
                  <button
                    key={item.wh}
                    type="button"
                    onClick={() => {
                      setU16WhIdx(idx);
                      playChime("click");
                      handleSpeak(item.q);
                    }}
                    className={`px-2.5 py-1.5 rounded-xl text-xs font-bold ${
                      u16WhIdx === idx
                        ? "bg-sky-500 text-slate-950"
                        : "bg-white shadow-2xs border border-[var(--vs-border)] text-slate-700"
                    }`}
                  >
                    {item.wh}?
                  </button>
                ))}
              </div>

              <div className="p-3 rounded-xl bg-white shadow-2xs border border-[var(--vs-border)] space-y-1">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-sky-800">
                    {U16_WH_ITEMS[u16WhIdx].wh} → asks about {U16_WH_ITEMS[u16WhIdx].use}
                  </span>
                  <button
                    type="button"
                    onClick={() => handleSpeak(U16_WH_ITEMS[u16WhIdx].q)}
                    className="p-1.5 rounded-lg bg-sky-600 hover:bg-sky-500 text-white"
                    title="প্রশ্নটি শুনুন"
                  >
                    <Volume2 className="w-3.5 h-3.5" />
                  </button>
                </div>
                <p className="text-xs sm:text-sm font-bold text-slate-900">
                  Q: {U16_WH_ITEMS[u16WhIdx].q}
                </p>
                <p className="text-xs text-[#006A4E]">A: {U16_WH_ITEMS[u16WhIdx].ans}</p>
              </div>
            </div>
          )}
        </div>
      )}

      {/* ============================================================
          UNIT 17: THE AIR WE SHARE
      ============================================================ */}
      {deckId === "c5-u17-the-air-we-share" && (
        <div className="flex-1 flex flex-col gap-3">
          <div className="flex flex-wrap gap-1.5">
            {[
              { id: "air", label: "🌍 বায়ুদূষণ বনাম নির্মল বাতাস (1.1)" },
              { id: "paragraph", label: "📝 অনুচ্ছেদ গঠন ধাপ (3.1)" },
            ].map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => {
                  setU17Tab(t.id as "air" | "paragraph");
                  playChime("click");
                }}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-colors ${
                  activeU17Tab === t.id
                    ? "bg-teal-600 text-white"
                    : "bg-white shadow-2xs text-slate-700 hover:bg-slate-100"
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          {activeU17Tab === "air" ? (
            <div className="flex-1 flex flex-col justify-between gap-3 bg-[#F8FAFC] border border-[var(--vs-border)] rounded-2xl p-3.5">
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setU17GreenMode(false);
                    playChime("click");
                    handleSpeak("Burning coal, oil, and natural gas causes air pollution, asthma, global warming, and harms the ozone layer.");
                  }}
                  className={`flex-1 py-2 rounded-xl text-xs font-bold ${
                    !u17GreenMode
                      ? "bg-rose-600 text-white"
                      : "bg-white shadow-2xs border border-[var(--vs-border)] text-slate-700"
                  }`}
                >
                  🏭 জীবাশ্ম জ্বালানি ও ধোঁয়া
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setU17GreenMode(true);
                    playChime("correct");
                    handleSpeak("Trees absorb harmful gases and release oxygen! Walking and cycling keep the air clean.");
                  }}
                  className={`flex-1 py-2 rounded-xl text-xs font-bold ${
                    u17GreenMode
                      ? "bg-emerald-600 text-white"
                      : "bg-white shadow-2xs border border-[var(--vs-border)] text-slate-700"
                  }`}
                >
                  🌱 বৃক্ষরোপণ ও সাইকেল চলাচল
                </button>
              </div>

              <div className="p-3.5 rounded-xl bg-white shadow-2xs border border-[var(--vs-border)] space-y-1.5">
                <p className="text-xs sm:text-sm font-bold text-slate-900">
                  {u17GreenMode
                    ? "🌳 Clean Air Action: Trees absorb harmful gases & filter pollutants!"
                    : "⚠️ Fossil Fuels (Coal, Oil, Gas): Causes Asthma, Global Warming & Ozone Harm!"}
                </p>
                <p className="text-xs text-[#006A4E]">
                  {u17GreenMode
                    ? "বেশি করে গাছ লাগানো এবং অল্প দূরত্বে হেঁটে বা সাইকেলে যাতায়াত করলে জীবাশ্ম জ্বালানি পোড়ানো কমে ও বাতাস নির্মল থাকে।"
                    : "কলকারখানা ও গাড়ির ধোঁয়ায় হাঁপানি (asthma), ব্রঙ্কাইটিস ও পৃথিবীর তাপমাত্রা বৃদ্ধি (global warming) ঘটে।"}
                </p>
              </div>
            </div>
          ) : (
            <div className="flex-1 flex flex-col justify-between gap-3 bg-[#F8FAFC] border border-[var(--vs-border)] rounded-2xl p-3.5">
              <div className="flex flex-wrap gap-1.5">
                {U17_PARAGRAPH_PARTS.map((pt, idx) => (
                  <button
                    key={pt.label}
                    type="button"
                    onClick={() => {
                      setU17ParaIdx(idx);
                      playChime("click");
                      handleSpeak(pt.text);
                    }}
                    className={`px-2.5 py-1 rounded-lg text-[11px] font-bold ${
                      u17ParaIdx === idx
                        ? "bg-amber-400 text-slate-950"
                        : "bg-white shadow-2xs border border-[var(--vs-border)] text-slate-700"
                    }`}
                  >
                    {pt.label}
                  </button>
                ))}
              </div>

              <div className="p-3 rounded-xl bg-white shadow-2xs border border-[var(--vs-border)] space-y-1.5">
                <p className="text-xs font-bold text-amber-800">
                  My Favourite Sport • {U17_PARAGRAPH_PARTS[u17ParaIdx].label}
                </p>
                <p className="text-xs sm:text-sm font-semibold text-slate-900">
                  &ldquo;{U17_PARAGRAPH_PARTS[u17ParaIdx].text}&rdquo;
                </p>
                <p className="text-xs text-[#006A4E]">{U17_PARAGRAPH_PARTS[u17ParaIdx].bn}</p>
              </div>
            </div>
          )}
        </div>
      )}

      {/* ============================================================
          UNIT 18: NAKSHI KANTHA
      ============================================================ */}
      {deckId === "c5-u18-nakshi-kantha" && (
        <div className="flex-1 flex flex-col gap-3">
          <div className="flex flex-wrap gap-1.5">
            {[
              { id: "kantha", label: "🧵 নকশিকাঁথার বুনন ও গল্প (1.2)" },
              { id: "past", label: "⏳ Past Simple ক্রিয়া ল্যাব (3.1)" },
            ].map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => {
                  setU18Tab(t.id as "kantha" | "past");
                  playChime("click");
                }}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-colors ${
                  activeU18Tab === t.id
                    ? "bg-rose-600 text-white"
                    : "bg-white shadow-2xs text-slate-700 hover:bg-slate-100"
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          {activeU18Tab === "kantha" ? (
            <div className="flex-1 flex flex-col justify-between gap-3 bg-[#F8FAFC] border border-[var(--vs-border)] rounded-2xl p-3.5">
              <div className="grid grid-cols-3 gap-2">
                {[
                  { title: "🪡 Old Sarees", line: "Grandmother began by gathering colourful pieces of old sarees.", bn: "পুরোনো রঙিন শাড়ির টুকরো জড়ো করে বুননের শুরু।" },
                  { title: "🌸 Flowers & Birds", line: "She stitched a beautiful pattern of flowers and birds over many days and nights.", bn: "অনেক দিন-রাত ধরে ফুল ও পাখির নকশা সেলাই।" },
                  { title: "🗽 Gift to Adiba", line: "Sent to Adiba in New York as a symbol of love and Bangladeshi tradition.", bn: "নিউ ইয়র্কে আদীবার কাছে পাঠানো দাদির ভালোবাসা ও ঐতিহ্যের প্রতীক।" },
                ].map((m, idx) => (
                  <button
                    key={m.title}
                    type="button"
                    onClick={() => {
                      setU18MotifIdx(idx);
                      playChime("click");
                      handleSpeak(m.line);
                    }}
                    className={`p-2 rounded-xl border text-left ${
                      u18MotifIdx === idx
                        ? "bg-rose-500/25 border-rose-400 text-slate-900"
                        : "bg-white shadow-2xs border-[var(--vs-border)] text-slate-700"
                    }`}
                  >
                    <p className="text-xs font-bold">{m.title}</p>
                  </button>
                ))}
              </div>

              <div className="p-3 rounded-xl bg-white shadow-2xs border border-[var(--vs-border)] space-y-1">
                <p className="text-xs sm:text-sm font-semibold text-slate-900">
                  {[
                    "Grandmother began by gathering colourful pieces of old sarees.",
                    "She stitched a beautiful pattern of flowers and birds over many days and nights.",
                    "Sent to Adiba in New York as a symbol of love and Bangladeshi tradition.",
                  ][u18MotifIdx]}
                </p>
                <p className="text-xs text-[#006A4E]">
                  {[
                    "পুরোনো রঙিন শাড়ির টুকরো জড়ো করে বুননের শুরু।",
                    "অনেক দিন-রাত ধরে ফুল ও পাখির নকশা সেলাই।",
                    "নিউ ইয়র্কে আদীবার কাছে পাঠানো দাদির ভালোবাসা ও ঐতিহ্যের প্রতীক।",
                  ][u18MotifIdx]}
                </p>
              </div>
            </div>
          ) : (
            <div className="flex-1 flex flex-col justify-between gap-3 bg-[#F8FAFC] border border-[var(--vs-border)] rounded-2xl p-3.5">
              <div className="grid grid-cols-4 gap-1.5">
                {U18_PAST_VERBS.map((v, idx) => (
                  <button
                    key={v.present}
                    type="button"
                    onClick={() => {
                      setU18VerbIdx(idx);
                      playChime("correct");
                      handleSpeak(`${v.present}, ${v.past}`);
                    }}
                    className={`p-2 rounded-xl border text-center ${
                      u18VerbIdx === idx
                        ? "bg-indigo-500/30 border-indigo-400 text-slate-900"
                        : "bg-white shadow-2xs border-[var(--vs-border)] text-slate-700"
                    }`}
                  >
                    <p className="text-xs font-bold">{v.present}</p>
                  </button>
                ))}
              </div>

              <div className="p-3 rounded-xl bg-white shadow-2xs border border-[var(--vs-border)] flex items-center justify-between">
                <div>
                  <span className="text-[11px] font-bold text-amber-800">
                    {U18_PAST_VERBS[u18VerbIdx].kind} • Page 99
                  </span>
                  <p className="text-sm font-bold text-slate-900">
                    {U18_PAST_VERBS[u18VerbIdx].present} →{" "}
                    <span className="text-[#006A4E]">{U18_PAST_VERBS[u18VerbIdx].past}</span>
                  </p>
                  <p className="text-xs text-slate-700">{U18_PAST_VERBS[u18VerbIdx].bn}</p>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    handleSpeak(
                      `${U18_PAST_VERBS[u18VerbIdx].present}, past form ${U18_PAST_VERBS[u18VerbIdx].past}`
                    )
                  }
                  className="p-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white"
                  title="উচ্চারণ শুনুন"
                >
                  <Volume2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* ============================================================
          UNIT 19: THE WIND AND THE SUN
      ============================================================ */}
      {deckId === "c5-u19-the-wind-and-the-sun" && (
        <div className="flex-1 flex flex-col gap-3">
          <div className="flex flex-wrap gap-1.5">
            {[
              { id: "contest", label: "💨 বাতাস বনাম ☀️ সূর্য (1.1)" },
              { id: "degrees", label: "📏 বিশেষণের ৩ স্তর ল্যাব (3.1)" },
            ].map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => {
                  setU19Tab(t.id as "contest" | "degrees");
                  playChime("click");
                }}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-colors ${
                  activeU19Tab === t.id
                    ? "bg-amber-500 text-slate-950"
                    : "bg-white shadow-2xs text-slate-700 hover:bg-slate-100"
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          {activeU19Tab === "contest" ? (
            <div className="flex-1 flex flex-col justify-between gap-3 bg-[#F8FAFC] border border-[var(--vs-border)] rounded-2xl p-3.5">
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setU19WinnerSun(false);
                    playChime("click");
                    handleSpeak("The wind blew its strongest gust, but the shivering man zipped his jacket higher to cover his nose!");
                  }}
                  className={`flex-1 py-2 rounded-xl text-xs font-bold ${
                    !u19WinnerSun
                      ? "bg-sky-600 text-white"
                      : "bg-white shadow-2xs border border-[var(--vs-border)] text-slate-700"
                  }`}
                >
                  💨 প্রচণ্ড ঝড়ো বাতাস
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setU19WinnerSun(true);
                    playChime("fanfare");
                    handleSpeak("The sun gently shone down and increased the temperature. Sweating, the man removed his jacket! The sun won!");
                  }}
                  className={`flex-1 py-2 rounded-xl text-xs font-bold ${
                    u19WinnerSun
                      ? "bg-amber-500 text-slate-950"
                      : "bg-white shadow-2xs border border-[var(--vs-border)] text-slate-700"
                  }`}
                >
                  ☀️ সূর্যের উষ্ণ রোদ (বিজয়ী!)
                </button>
              </div>

              <div className="p-3.5 rounded-xl bg-white shadow-2xs border border-[var(--vs-border)] space-y-1">
                <p className="text-xs sm:text-sm font-bold text-slate-900">
                  {u19WinnerSun
                    ? "☀️ Sun Wins! The man began to sweat, removed his jacket & rested under the tallest tree."
                    : "🥶 Cold Storm Fails! The man shivered and zipped his winter jacket higher."}
                </p>
                <p className="text-xs text-[#006A4E]">
                  {u19WinnerSun
                    ? "কোমল উষ্ণতায় মানুষটি স্বেচ্ছায় জ্যাকেট খুলে ফেলল—জোরজবরদস্তির চেয়ে সদয় আচরণ বেশি শক্তিশালী!"
                    : "বাতাস যত জোরে ঝড় তুলল, মানুষটি তত শক্ত করে জ্যাকেট আঁকড়ে ধরল।"}
                </p>
              </div>
            </div>
          ) : (
            <div className="flex-1 flex flex-col justify-between gap-3 bg-[#F8FAFC] border border-[var(--vs-border)] rounded-2xl p-3.5">
              <div className="flex flex-wrap gap-1.5">
                {U19_DEGREE_LADDER.map((d, idx) => (
                  <button
                    key={d.pos}
                    type="button"
                    onClick={() => {
                      setU19DegIdx(idx);
                      playChime("click");
                      handleSpeak(`${d.pos}, ${d.comp}, ${d.sup}`);
                    }}
                    className={`px-2.5 py-1 rounded-lg text-xs font-bold ${
                      u19DegIdx === idx
                        ? "bg-amber-400 text-slate-950"
                        : "bg-white shadow-2xs border border-[var(--vs-border)] text-slate-700"
                    }`}
                  >
                    {d.pos}
                  </button>
                ))}
              </div>

              <div className="p-3 rounded-xl bg-white shadow-2xs border border-[var(--vs-border)] space-y-1.5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-sky-800">
                    Rule: {U19_DEGREE_LADDER[u19DegIdx].rule}
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      handleSpeak(
                        `${U19_DEGREE_LADDER[u19DegIdx].pos}, ${U19_DEGREE_LADDER[u19DegIdx].comp}, ${U19_DEGREE_LADDER[u19DegIdx].sup}`
                      )
                    }
                    className="p-1.5 rounded-lg bg-amber-500 text-slate-950"
                    title="উচ্চারণ শুনুন"
                  >
                    <Volume2 className="w-3.5 h-3.5" />
                  </button>
                </div>
                <div className="grid grid-cols-3 gap-2 text-center text-xs font-bold">
                  <div className="p-2 rounded-lg bg-[#F8FAFC] border border-[var(--vs-border)] text-slate-800">
                    {U19_DEGREE_LADDER[u19DegIdx].pos}
                  </div>
                  <div className="p-2 rounded-lg bg-[#F8FAFC] border border-sky-500/40 text-sky-800">
                    {U19_DEGREE_LADDER[u19DegIdx].comp}
                  </div>
                  <div className="p-2 rounded-lg bg-[#F8FAFC] border border-amber-400/50 text-amber-800">
                    {U19_DEGREE_LADDER[u19DegIdx].sup}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* ============================================================
          UNIT 20: WRITING A STORY
      ============================================================ */}
      {deckId === "c5-u20-writing-a-story" && (
        <div className="flex-1 flex flex-col gap-3">
          <div className="flex flex-wrap gap-1.5">
            {[
              { id: "crow", label: "🐦‍⬛ কাক ও কলসি সিমুলেটর (2.1)" },
              { id: "fawn", label: "🦌 হরিণছানা উদ্ধার স্টোরিবোর্ড (4.1)" },
            ].map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => {
                  setU20Tab(t.id as "crow" | "fawn");
                  playChime("click");
                }}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-colors ${
                  activeU20Tab === t.id
                    ? "bg-emerald-600 text-white"
                    : "bg-white shadow-2xs text-slate-700 hover:bg-slate-100"
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          {activeU20Tab === "crow" ? (
            <div className="flex-1 flex flex-col justify-between gap-3 bg-[#F8FAFC] border border-[var(--vs-border)] rounded-2xl p-3.5">
              <div className="flex items-center justify-between gap-3">
                <div className="space-y-1">
                  <p className="text-xs font-bold text-sky-800">
                    🏺 কলসিতে ফেলা নুড়িপাথর (Pebbles): {toBnDigits(pebbleCount)}/৫
                  </p>
                  <p className="text-xs text-slate-800">
                    {pebbleCount >= 5
                      ? "💧 The water rose to the brim! The crow drank happily!"
                      : "🪨 ঠোঁট দিয়ে কলসিতে আরও নুড়িপাথর ফেলো যেন পানি ওপরে ওঠে!"}
                  </p>
                </div>
                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    disabled={pebbleCount >= 5}
                    onClick={() => {
                      const next = Math.min(5, pebbleCount + 1);
                      setPebbleCount(next);
                      playChime(next === 5 ? "fanfare" : "correct");
                      if (next === 5) {
                        handleSpeak("The water rose to the brim of the jar. The crow drank the water and flew away happily!");
                      }
                    }}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold ${
                      pebbleCount >= 5
                        ? "bg-emerald-700/50 text-emerald-900 cursor-default"
                        : "bg-sky-600 hover:bg-sky-500 text-white"
                    }`}
                  >
                    + নুড়িপাথর ফেলো
                  </button>
                  <button
                    type="button"
                    onClick={() => setPebbleCount(0)}
                    className="p-1.5 rounded-lg bg-white shadow-2xs hover:bg-slate-100 text-slate-700"
                    title="রিসেট"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              <div className="w-full h-7 rounded-full bg-white shadow-2xs border border-slate-200 overflow-hidden p-1">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-sky-500 to-cyan-400 transition-all duration-300"
                  style={{ width: `${20 + pebbleCount * 16}%` }}
                />
              </div>

              <div className="grid grid-cols-4 gap-1.5 text-[11px] text-center font-bold">
                <span className="p-1.5 rounded-lg bg-white shadow-2xs border border-[var(--vs-border)] text-amber-800">1. Title</span>
                <span className="p-1.5 rounded-lg bg-white shadow-2xs border border-[var(--vs-border)] text-sky-800">2. Beginning</span>
                <span className="p-1.5 rounded-lg bg-white shadow-2xs border border-[var(--vs-border)] text-violet-700">3. Middle</span>
                <span className="p-1.5 rounded-lg bg-white shadow-2xs border border-[var(--vs-border)] text-[#006A4E]">4. End</span>
              </div>
            </div>
          ) : (
            <div className="flex-1 flex flex-col justify-between gap-3 bg-[#F8FAFC] border border-[var(--vs-border)] rounded-2xl p-3.5">
              <div className="grid grid-cols-3 gap-1.5">
                {U20_FAWN_STORYBOARD.map((panel, idx) => (
                  <button
                    key={panel.code}
                    type="button"
                    onClick={() => {
                      setFawnStepIdx(idx);
                      playChime(idx === 5 ? "fanfare" : "click");
                      handleSpeak(panel.line);
                    }}
                    className={`p-2 rounded-xl border text-left ${
                      fawnStepIdx === idx
                        ? "bg-emerald-500/25 border-emerald-400 text-slate-900"
                        : "bg-white shadow-2xs border-[var(--vs-border)] text-slate-700"
                    }`}
                  >
                    <p className="text-[11px] font-bold truncate">{panel.badge}</p>
                  </button>
                ))}
              </div>

              <div className="p-3 rounded-xl bg-white shadow-2xs border border-[var(--vs-border)] space-y-1">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-amber-800">
                    {U20_FAWN_STORYBOARD[fawnStepIdx].part} • Picture ({U20_FAWN_STORYBOARD[fawnStepIdx].code})
                  </span>
                  <button
                    type="button"
                    onClick={() => handleSpeak(U20_FAWN_STORYBOARD[fawnStepIdx].line)}
                    className="p-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white"
                    title="বাক্যটি শুনুন"
                  >
                    <Volume2 className="w-3.5 h-3.5" />
                  </button>
                </div>
                <p className="text-xs sm:text-sm font-semibold text-slate-900">
                  {U20_FAWN_STORYBOARD[fawnStepIdx].line}
                </p>
                <p className="text-xs text-[#006A4E]">{U20_FAWN_STORYBOARD[fawnStepIdx].bn}</p>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
