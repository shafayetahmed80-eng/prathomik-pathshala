"use client";

import React, { useState } from "react";
import { Volume2 } from "lucide-react";
import type { DomainVisualStageProps } from "./BanglaSahityaVisualStage";

const BN_DIGITS = ["০", "১", "২", "৩", "৪", "৫", "৬", "৭", "৮", "৯"];
function toBnDigits(n: number | string): string {
  return String(n)
    .split("")
    .map((ch) => {
      const code = ch.charCodeAt(0) - 48;
      return code >= 0 && code <= 9 ? BN_DIGITS[code] : ch;
    })
    .join("");
}

// Shared compact tab bar inside the dark-glass interactive stage
function StageTabBar<T extends string>({
  tabs,
  active,
  onSelect,
}: {
  tabs: readonly { id: T; label: string }[];
  active: T;
  onSelect: (id: T) => void;
}) {
  return (
    <div className="flex flex-wrap gap-1.5">
      {tabs.map((t) => (
        <button
          key={t.id}
          type="button"
          onClick={() => onSelect(t.id)}
          className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-colors ${
            active === t.id
              ? "bg-emerald-600 text-white shadow-sm"
              : "bg-white shadow-2xs text-slate-700 hover:bg-slate-100"
          }`}
        >
          {t.label}
        </button>
      ))}
    </div>
  );
}

// ==================== UNIT DATA TABLES ====================

const U1_PROFILES = [
  {
    name: "Mrs. Nasima Begum",
    role: "Class 4 English Teacher",
    emoji: "👩‍🏫",
    selfLine: "Good morning, students. I'm Nasima Begum, your English teacher.",
    peerLine: "She is Mrs. Nasima Begum. She welcomes Class 4 students warmly.",
    bn: "মিসেস নাসিমা বেগম চতুর্থ শ্রেণির ইংরেজি শিক্ষক।",
  },
  {
    name: "Shuvo",
    role: "9 years • Likes making kites",
    emoji: "👦",
    selfLine: "I'm Shuvo. I'm 9 years old. I like to make kites.",
    peerLine: "He is Shuvo. He is 9 years old. He likes to make kites.",
    bn: "শুভ ৯ বছর বয়সী এবং ঘুড়ি বানাতে ভালোবাসে।",
  },
  {
    name: "Fariha",
    role: "Lives in Safipur • Plays with friends",
    emoji: "👧",
    selfLine: "I'm Fariha. I live in Safipur. I like to play with my friends.",
    peerLine: "She is Fariha. She lives in Safipur. She likes to play with her friends.",
    bn: "ফারিহা সফিপুরে থাকে এবং বন্ধুদের সাথে খেলতে পছন্দ করে।",
  },
];

const U1_TIME_GREETINGS = [
  { slot: "Morning (5:00 – 11:59 a.m.)", icon: "🌅", greeting: "Good morning!", bn: "ভোর থেকে দুপুর ১২টার আগ পর্যন্ত 'Good morning' বলি।" },
  { slot: "Noon (12:00 – 2:00 p.m.)", icon: "☀️", greeting: "Good noon! / Hello!", bn: "দুপুর ১২টা থেকে ২টা পর্যন্ত সময়কালকে Noon বলা হয়।" },
  { slot: "Afternoon (After 2:00 p.m.)", icon: "🌤️", greeting: "Good afternoon!", bn: "দুপুর ২টার পর থেকে সূর্যাস্ত পর্যন্ত 'Good afternoon' বলি।" },
  { slot: "Evening (After sunset)", icon: "🌇", greeting: "Good evening!", bn: "সূর্য ডোবার পর কারো সাথে দেখা হলে 'Good evening' বলি।" },
  { slot: "Night (Before sleep / parting)", icon: "🌙", greeting: "Good night!", bn: "রাতে বিদায় নিতে বা ঘুমাতে যাওয়ার সময় 'Good night' বলি।" },
];

const U2_SONG_LINES = [
  { line: "Good morning! Good morning!", bn: "শুভ সকাল! শুভ সকাল!" },
  { line: "How are you today?", bn: "আজ তুমি কেমন আছো?" },
  { line: "I'm fine, I'm fine.", bn: "আমি ভালো আছি, আমি ভালো আছি।" },
  { line: "I wish you a good day.", bn: "তোমার দিনটি শুভ হোক, এই কামনা করি।" },
  { line: "Hurrah!", bn: "হুররে! (আনন্দের ধ্বনি)" },
];

const U2_CLOSING_WISHES = [
  { wish: "Have a great day!", reply: "Thank you, you too!", bn: "তোমার দিনটি দারুণ কাটুক!" },
  { wish: "Wishing you a wonderful day!", reply: "Thanks! Same to you!", bn: "তোমার জন্য অপূর্ব একটি দিনের শুভকামনা!" },
  { wish: "Have a good day!", reply: "Thank you very much!", bn: "তোমার দিনটি শুভ হোক!" },
  { wish: "Have a nice day!", reply: "Thanks, goodbye!", bn: "তোমার দিনটি সুন্দর হোক!" },
  { wish: "Enjoy your day!", reply: "Thank you, you enjoy yours too!", bn: "দিনটি আনন্দে উপভোগ করো!" },
];

const U3_ASSEMBLY_STEPS = [
  { step: 1, title: "Recite from Holy Books", emoji: "📖", line: "At the beginning of the daily assembly, we recite from the holy books.", bn: "সমাবেশের শুরুতে আমরা পবিত্র ধর্মগ্রন্থ থেকে পাঠ করি।" },
  { step: 2, title: "Sing Anthem & Salute Flag", emoji: "🇧🇩", line: "Then we sing our national anthem and salute to the national flag.", bn: "এরপর জাতীয় সংগীত গাই এবং জাতীয় পতাকাকে স্যালুট জানাই।" },
  { step: 3, title: "Repeat the Oath", emoji: "🫡", line: "We also repeat the oath after the assembly leader.", bn: "সমাবেশ পরিচালকের সাথে সুর মিলিয়ে শপথবাক্য পাঠ করি।" },
  { step: 4, title: "Physical Exercises", emoji: "🤸", line: "Finally, we do physical exercises before going to class.", bn: "সবশেষে শরীর সতেজ রাখতে শারীরিক ব্যায়াম করি।" },
];

const U3_PREP_DRILLS = [
  { sentence: "I study ___ Azimia Government Primary School.", ans: "at", why: "নির্দিষ্ট বিদ্যালয় বা ছোট প্রতিষ্ঠানের আগে 'at' বসে।" },
  { sentence: "Razib's school is ___ Chandpur.", ans: "in", why: "বড় জেলা বা শহরের নামের আগে 'in' বসে।" },
  { sentence: "Our school starts with assembly ___ the morning.", ans: "in", why: "দিনের দীর্ঘ অংশের ('the morning') আগে 'in' বসে।" },
  { sentence: "___ the beginning, we recite from holy books.", ans: "At", why: "'at the beginning' একটি নির্দিষ্ট বিন্দু/মুহূর্ত বোঝায়।" },
];

const U4_CONTRACTIONS = [
  { full: "I am", short: "I'm", dropped: "a", example: "I'm excited about our annual sports!" },
  { full: "What is", short: "What's", dropped: "i", example: "What's your favourite event?" },
  { full: "How are", short: "How're", dropped: "a", example: "How're you feeling before the race?" },
  { full: "How is", short: "How's", dropped: "i", example: "How's Rahat preparing for long jump?" },
  { full: "It is", short: "It's", dropped: "i", example: "It's fun to join skipping together!" },
  { full: "We are", short: "We're", dropped: "a", example: "We're cheering for our classmates!" },
];

const U5_SALINE_STEPS = [
  { label: "1. Pure Water (½ Litre)", emoji: "💧", detail: "Take half a litre (500 ml) of clean pure drinking water in a clean jug.", bn: "পরিষ্কার পাত্রে আধা লিটার বিশুদ্ধ খাবার পানি নাও।" },
  { label: "2. Salt (3-Finger Pinch)", emoji: "🧂", detail: "Add one pinch of salt measured with three fingers carefully.", bn: "তিন আঙুলে ধরা এক চিমটি পরিষ্কার লবণ মেশাও।" },
  { label: "3. Gur or Sugar (Handful)", emoji: "🍯", detail: "Add one handful of gur or white sugar for quick energy.", bn: "এক মুঠো আখের গুড় বা পরিষ্কার চিনি যোগ করো।" },
  { label: "4. Stir & Finish in 12 hrs!", emoji: "🥄", detail: "Stir well with a clean spoon. Always finish the oral saline within 12 hours!", bn: "ভালোভাবে গুলিয়ে অবশ্যই ১২ ঘণ্টার মধ্যে পান করে শেষ করতে হবে!" },
];

const U5_ARTICLE_DRILLS = [
  { phrase: "___ little doctor", ans: "a", why: "'little' ব্যঞ্জনধ্বনি (l) দিয়ে শুরু, তাই 'a'।" },
  { phrase: "___ emergency phone call", ans: "an", why: "'emergency' স্বরধ্বনি (e) দিয়ে শুরু, তাই 'an'।" },
  { phrase: "___ hour (60 minutes)", ans: "an", why: "'hour'-এ 'h' অনুচ্চারিত ও স্বরধ্বনি ('আ'), তাই 'an'!" },
  { phrase: "___ earth we live on", ans: "the", why: "পৃথিবী অদ্বিতীয় ও নির্দিষ্ট, তাই 'the'।" },
];

const U6_STRESS_WORDS = [
  { full: "FA-ther", parts: ["FA", "ther"], bn: "বাবা" },
  { full: "STU-dent", parts: ["STU", "dent"], bn: "শিক্ষার্থী" },
  { full: "TI-ger", parts: ["TI", "ger"], bn: "বাঘ" },
  { full: "TA-ble", parts: ["TA", "ble"], bn: "টেবিল" },
  { full: "MOR-ning", parts: ["MOR", "ning"], bn: "সকাল" },
  { full: "TEA-cher", parts: ["TEA", "cher"], bn: "শিক্ষক" },
  { full: "PEN-cil", parts: ["PEN", "cil"], bn: "পেন্সিল" },
  { full: "GAR-den", parts: ["GAR", "den"], bn: "বাগান" },
  { full: "POS-ter", parts: ["POS", "ter"], bn: "পোস্টার" },
];

const U6_NUMBERS_CARDS = [
  { fig: "120", word: "One hundred and twenty", note: "Riad bought 2 exercise books for 120 taka", kind: "Cardinal" },
  { fig: "400", word: "Four hundred", note: "Riad paid 400 taka for fresh fruits", kind: "Cardinal" },
  { fig: "550", word: "Five hundred and fifty", note: "550 people work in Riad's jute factory", kind: "Cardinal" },
  { fig: "1000", word: "One thousand", note: "Riad bought shoes for his son for 1000 taka", kind: "Cardinal" },
  { fig: "11th", word: "Eleventh", note: "Ordinal 11th ends with -th", kind: "Ordinal" },
  { fig: "12th", word: "Twelfth (ve → f + th!)", note: "December (12th month) — Riad's job became permanent", kind: "Ordinal" },
  { fig: "20th", word: "Twentieth (y → ieth)", note: "Careful spelling: twen-ti-eth!", kind: "Ordinal" },
  { fig: "21st / 22nd / 23rd", word: "Twenty-first / -second / -third", note: "Uses -st, -nd, -rd just like 1st, 2nd, 3rd!", kind: "Ordinal" },
  { fig: "30th", word: "Thirtieth", note: "Final ordinal of Activity 5.8 (11th–30th)", kind: "Ordinal" },
];

const U7_CLOCK_PRESETS = [
  { label: "6:30 a.m.", hour: 6, min: 30, words: "Half past six", event: "Morning wake-up & brushing teeth (a.m.)" },
  { label: "9:00 a.m.", hour: 9, min: 0, words: "Nine o'clock", event: "Jerin's Bangla class & Friday campaign start (a.m.)" },
  { label: "10:00 a.m.", hour: 10, min: 0, words: "Ten o'clock", event: "Jerin's Art and Craft class (a.m.)" },
  { label: "12:30 p.m.", hour: 12, min: 30, words: "Half past twelve", event: "Friday cleanliness campaign finishes at noon+ (p.m.!)" },
  { label: "4:30 p.m.", hour: 4, min: 30, words: "Half past four", event: "Activity 4.2 afternoon play clock (p.m.)" },
  { label: "9:15 p.m.", hour: 9, min: 15, words: "A quarter past nine", event: "Night study & bedtime preparation (p.m.)" },
];

const U8_FAMILY_MEMBERS = [
  { name: "Mr. Amir Ahmed (70)", role: "Grandfather", emoji: "👴", info: "Lives with them and spends joyful time with grandchildren." },
  { name: "Mrs. Razia Ahmed (64)", role: "Grandmother", emoji: "👵", info: "Loves caring for Rahat and Rita and telling stories." },
  { name: "Mr. Rakib Ahmed (39)", role: "Father", emoji: "👨", info: "Runs a grocery shop in the Rangpur village market." },
  { name: "Mrs. Nasrin Ahmed (34)", role: "Mother", emoji: "👩", info: "Works at the Upazila Family Planning Centre." },
  { name: "Rahat (9)", role: "Class 4 • Kazipara GPS", emoji: "👦", info: "Lives in Rangpur; loves visiting his uncle's house to play with cousins." },
  { name: "Rita (7)", role: "Class 2 • Younger Sister", emoji: "👧", info: "Rahat's younger sister; also studies at Kazipara Govt. Primary School." },
];

const U8_PRONOUN_PAIRS = [
  { subj: "I", obj: "me", sentence: "Mummy and daddy love me. / I love my family." },
  { subj: "He", obj: "him", sentence: "He is Rahat. / We gave him a storybook." },
  { subj: "She", obj: "her", sentence: "She is Rita. / Rahat helps her with homework." },
  { subj: "We", obj: "us", sentence: "We go to Kazipara School. / Grandpa tells us stories." },
  { subj: "They", obj: "them", sentence: "They are cousins. / Rahat plays with them." },
];

const U9_GRAMMAR_PACK = {
  plurals: [
    { sg: "class", pl: "classes (+ -es)", note: "শব্দের শেষে s/sh/ch থাকলে -es বসে।" },
    { sg: "bush", pl: "bushes (+ -es)", note: "sh দিয়ে শেষ হওয়ায় -es যোগ হয়েছে।" },
    { sg: "wolf", pl: "wolves (f → ves)", note: "শেষে f/fe থাকলে বদলে -ves হয়!" },
    { sg: "life", pl: "lives (fe → ves)", note: "leaf → leaves, life → lives একই নিয়ম।" },
    { sg: "water / rice / furniture", pl: "Uncountable (No -s!)", note: "অগণনাযোগ্য বিশেষ্যের বহুবচন হয় না।" },
  ],
  opposites: [
    { w: "Small", opp: "Big" },
    { w: "In front of", opp: "Behind" },
    { w: "Regularly", opp: "Irregularly" },
    { w: "Fast", opp: "Slow" },
    { w: "Strong", opp: "Weak" },
    { w: "Near", opp: "Far" },
  ],
  pastVerbs: [
    { v1: "want / discuss", v2: "wanted / discussed", type: "Regular (+ -ed)" },
    { v1: "is", v2: "was", type: "Irregular" },
    { v1: "run", v2: "ran", type: "Irregular" },
    { v1: "say", v2: "said", type: "Irregular" },
    { v1: "do / eat", v2: "did / ate", type: "Irregular" },
  ],
};

const U10_LETTER_PARTS = [
  { num: 1, part: "Sender's Address", text: "44, Aftabnagar, Badda, Dhaka", bn: "পত্রলেখকের (প্রেরকের) ঠিকানা" },
  { num: 2, part: "Date", text: "01 April, 2026", bn: "চিঠি লেখার তারিখ" },
  { num: 3, part: "Salutation", text: "Dear Hasib,", bn: "আন্তরিক সম্ভাষণ (শেষে কমা!)" },
  { num: 4, part: "First Paragraph", text: "I was very glad to hear from you in your last letter.", bn: "প্রথম অনুচ্ছেদ: কুশল ও কৃতজ্ঞতা" },
  { num: 5, part: "Body Paragraph", text: "I spend free time in my vegetable garden growing tomatoes, beans, and cucumbers from small seeds.", bn: "মূল বক্তব্য: সবজি বাগানের বিবরণ" },
  { num: 6, part: "Last Paragraph", text: "Please visit Dhaka sometime and taste our fresh garden vegetables! Write back soon!", bn: "শেষ অনুচ্ছেদ: দাওয়াত ও প্রত্যুত্তর কামনা" },
  { num: 7, part: "Closing", text: "Your friend,", bn: "বিদায় সম্ভাষণ (শেষে কমা!)" },
  { num: 8, part: "Signature", text: "Mamun", bn: "প্রেরকের নাম / স্বাক্ষর" },
];

const U11_SAFARI_SPOTS = [
  { spot: "🎟️ Entry Gate", line: "They started early in the morning and collected entry tickets at the gate.", bn: "সকালবেলা প্রবেশদ্বারে টিকিট সংগ্রহ করা হয়।" },
  { spot: "🚐 Fenced Minibus", line: "The park authority arranged a minibus with a protective fence to drive around safely.", bn: "সুরক্ষিত তারের বেড়াযুক্ত মিনিবাসে পুরো পার্ক ঘোরা হয়।" },
  { spot: "🦁 Lions & Birds", line: "Tarek spotted lions relaxing calmly on the grass and colourful birds everywhere.", bn: "ঘাসে বিশ্রাম নেওয়া সিংহ ও রঙিন পাখি দেখা গেল।" },
  { spot: "🐘 Spraying Elephants", line: "Elephants were spraying cool water playfully with their long trunks!", bn: "হাতিগুলো লম্বা শুঁড় দিয়ে মজা করে পানি ছিটাচ্ছিল!" },
  { spot: "📘 Home Creations (Present Perfect)", line: "Back home, Tarek has written an article, drawn pictures, and made a photo album!", bn: "বাড়ি ফিরে তারেক প্রবন্ধ লিখেছে, ছবি এঁকেছে এবং অ্যালবাম বানিয়েছে।" },
];

const U12_EXPRESSION_GROUPS = [
  { cat: "1. Greetings", phrases: "Hi! • Hello! • Good morning!", bn: "দেখা হওয়ার শুরুতে সম্ভাষণ জানাতে" },
  { cat: "2. Introducing", phrases: "I'm Biplob. • Meet my friend Rubel.", bn: "নিজের ও বন্ধুর পরিচয় দিতে" },
  { cat: "3. Getting to Know", phrases: "Where do you live? • Do you like football?", bn: "নতুন বন্ধুর পছন্দ-অপছন্দ জানতে" },
  { cat: "4. Making Plans", phrases: "Let's play! • Do you want to join?", bn: "একসাথে খেলা বা কাজের পরিকল্পনা করতে" },
  { cat: "5. Disagreeing Politely", phrases: "Thanks, but I'm not very good at football.", bn: "ভদ্রভাবে অপারগতা বা দ্বিমত জানাতে" },
  { cat: "6. Showing Positivity", phrases: "Sure! • It's OK! • That's fine! • Don't worry!", bn: "সহমত ও বন্ধুকে সাহস জোগাতে" },
  { cat: "7. Ending Conversation", phrases: "See you tomorrow! • Take care! • Bye!", bn: "আলাপ শেষে বিদায় নিতে" },
];

const U13_BOOK_FAIR_SEQ = [
  { word: "First,", text: "First, we'll meet at the park on Saturday morning.", emoji: "🏞️", bn: "প্রথমে শনিবার সকালে পার্কে মিলিত হবো।" },
  { word: "Next,", text: "Next, we'll go straight to the fairground together.", emoji: "🚶", bn: "এরপর সোজা বইমেলা প্রাঙ্গণে যাব।" },
  { word: "Then,", text: "Then, we'll walk around the book stalls and find story books, comics & magazines.", emoji: "📚", bn: "তারপর রঙিন স্টল ঘুরে পছন্দের বই দেখব।" },
  { word: "After that,", text: "After that, we'll sit together and enjoy tasty snacks.", emoji: "🥪", bn: "তারপর সবাই একসাথে বসে নাস্তা করব।" },
  { word: "Finally,", text: "Finally, in the evening, we'll leave the fairground happily.", emoji: "🌆", bn: "সবশেষে সন্ধ্যাবেলা আনন্দের সাথে মেলা থেকে ফিরব।" },
];

const U13_FORMS = {
  biplob: {
    title: "LIBRARY MEMBERSHIP FORM (Mirpur Govt. Primary School)",
    rows: [
      { k: "Name", v: "Biplob Barua" },
      { k: "Father / Mother", v: "Sajal Barua / Konica Barua" },
      { k: "Date of Birth", v: "04 January 2016" },
      { k: "School & Class", v: "Mirpur Govt. Primary School • Class 4, Roll 9" },
      { k: "Home Address", v: "Barua Bari, Ward-32, Mirpur" },
    ],
  },
  kaniz: {
    title: "JUNIOR ENGLISH OLYMPIAD FORM (Activity 5.2)",
    rows: [
      { k: "Name", v: "Kaniz Fatema" },
      { k: "Father / Mother", v: "Abdul Karim / Sharmin Akhter" },
      { k: "Date of Birth", v: "29 December 2016" },
      { k: "School & Class", v: "Rampura Govt. Primary School • Class 4, Sec A, Roll 12" },
      { k: "Hobby", v: "Watching cartoons" },
    ],
  },
};

const U14_STANZAS = [
  {
    name: "Stanza 1 • River & Soil Hurt",
    rhyme: "bright–daylight • sore–before",
    lines: [
      "Once the river was clear and bright,",
      "Now hides its tears from sunny daylight.",
      "The sky seems dim, the soil has sore,",
      "The trees can't dance just like before.",
    ],
    bn: "স্বচ্ছ নদী এখন লুকিয়ে কাঁদে; ম্লান আকাশ ও ক্ষতবিক্ষত মাটিতে গাছেরা আগের মতো নাচতে পারে না।",
  },
  {
    name: "Stanza 2 • Birds, Flowers & Ocean",
    rhyme: "fade–shade • pain–rain",
    lines: [
      "The birds aren't seen near, the flowers get fade,",
      "In smoky air with heavy dark shade.",
      "The ocean cries loud because of pain,",
      "With a lot of waste instead of rain.",
    ],
    bn: "ধোঁয়াটে বাতাসে ফুল মলিন হয়ে যায়; বৃষ্টির বদলে বর্জ্য পড়ায় সাগর যন্ত্রণায় কাঁদে।",
  },
  {
    name: "Stanza 3 • Hope & Our Promise",
    rhyme: "right–sight • sea–me",
    lines: [
      "But a small effort can make it right,",
      "That can give us a beautiful sight.",
      "Let's love our earth, both land and sea,",
      "And make it safe for you and me.",
    ],
    bn: "কিন্তু একটি ছোট প্রচেষ্টায় আবার সব সুন্দর হতে পারে—চলো স্থল ও সাগরকে সবার জন্য নিরাপদ করি!",
  },
];

const U15_POLLUTION_TYPES = [
  { type: "Water Pollution", emoji: "🌊", cause: "People throwing trash and dirty drain water flowing into river Buriganga.", fix: "Throw rubbish in dustbins & stop drain waste in rivers." },
  { type: "Air Pollution", emoji: "💨", cause: "Black smoke from old cars, buses & factories making breathing hard.", fix: "Plant more trees & keep vehicle engines clean." },
  { type: "Sound Pollution", emoji: "📢", cause: "Loud vehicle horns and airplanes hurting ears on busy roads.", fix: "Follow quiet zones & avoid needless honking near schools." },
  { type: "Soil Pollution", emoji: "🌱", cause: "Plastic bags and waste dumped carelessly on the open ground.", fix: "Recycle plastics & use organic compost." },
];

const U16_NEPAL_FACTS = [
  { title: "1,310 Mountains", emoji: "🏔️", en: "Nepal is a beautiful country with 1,310 mountains including Mount Everest, the highest peak!", bn: "নেপালে মাউন্ট এভারেস্ট সহ ১,৩১০টি পর্বত রয়েছে।" },
  { title: "Kathmandu Temples", emoji: "🛕", en: "Kathmandu is the capital city famous for many old and large colourful temples.", bn: "রাজধানী কাঠমান্ডু প্রাচীন ও বিশাল মন্দিরের জন্য বিখ্যাত।" },
  { title: "15-Day Dashain", emoji: "🪁", en: "Biraj's favourite festival Dashain lasts 15 days with singing, dancing, feasting, kites & tika!", bn: "দশাইন উৎসব ১৫ দিন চলে—নাচ, গান, ঘুড়ি ওড়ানো ও টিকা পরার আনন্দ।" },
  { title: "Friendship at Airport", emoji: "✈️", en: "Zarin met friendly Nepalese boy Biraj Thapa at the airport while visiting with parents.", bn: "বিমানবন্দরে জারিনের সাথে নেপালি বন্ধু বিরাজ থাপার পরিচয় হয়।" },
];

const U17_PLACES = [
  { name: "Mount Everest (1953)", country: "Nepal", emoji: "🏔️", line: "Sir Edmund Hillary and Tenzing Norgay were the first climbers to reach the summit in 1953.", bn: "১৯৫৩ সালে হিলারি ও তেনজিং প্রথম এভারেস্ট জয় করেন।" },
  { name: "Phewa Lake (Pokhara)", country: "Nepal", emoji: "🚤", line: "Tourists enjoy boat rides on Phewa Lake and see mountain reflections in clear water.", bn: "পোখারার ফেওয়া হ্রদে নৌকা ভ্রমণ ও পাহাড়ের প্রতিবিম্ব দেখা যায়।" },
  { name: "Chitwan National Park", country: "Nepal", emoji: "🦏", line: "Visitors spot wild elephants, rhinos, tigers, and colourful birds in Chitwan Park.", bn: "চিতওয়ান পার্কে হাতি, গন্ডার, বাঘ ও রঙিন পাখি দেখা যায়।" },
  { name: "Cox's Bazar & Sundarbans", country: "Bangladesh", emoji: "🐅", line: "Bangladesh shines with Cox's Bazar longest sea beach, Ahsan Manzil, Bandarban hills & the Sundarbans!", bn: "বাংলাদেশের গর্ব কক্সবাজার, সুন্দরবন, আহসান মঞ্জিল, বান্দরবান ও ষাটগম্বুজ!" },
];

const U17_FIX_SENTENCES = [
  { raw: "nepal is the land of mountains", fixed: "Nepal is the land of mountains.", rule: "বাক্যের প্রথম অক্ষর + দেশের নাম Capital ('N'), শেষে ফুলস্টপ (.)।" },
  { raw: "sir edmund hillary climbed mount everest in 1953", fixed: "Sir Edmund Hillary climbed Mount Everest in 1953.", rule: "উপাধি, ব্যক্তির নাম এবং পর্বতের নাম Capital Letter।" },
  { raw: "coxs bazar is a famous beach in bangladesh", fixed: "Cox's Bazar is a famous beach in Bangladesh.", rule: "Cox's-এ Apostrophe ('), স্থানের নাম ও দেশের নাম Capital।" },
];

const U18_JAR_STAGES = [
  { stage: 1, title: "Stage 1 • Ordinary Jar at Spring", emoji: "🏺💧", line: "The little girl ran through dark woods to a cool spring for her very ill mother.", bn: "গভীর বনের ঝরনা থেকে অসুস্থ মায়ের জন্য পানি আনতে গেল ছোট্ট মেয়েটি।" },
  { stage: 2, title: "Stage 2 • Silver Jar (Dog)", emoji: "🐕🪙", line: "She gave water to a thirsty dog — her jar turned into a SILVER JAR with more water!", bn: "পিপাসার্ত কুকুরকে পানি খাওয়াতেই কলসটি বেশি পানিসহ রুপার কলস হয়ে গেল!" },
  { stage: 3, title: "Stage 3 • Gold Jar (Old Woman)", emoji: "👵🏆", line: "An old woman was begging for cold water — helping her turned the jar into GOLD with sparkling water!", bn: "তৃষ্ণার্ত বৃদ্ধাকে পানি দিতেই কলসটি ঝলমলে পানিসহ সোনার কলস হলো!" },
  { stage: 4, title: "Stage 4 • Diamond Jar of Gems (Mother)", emoji: "👩‍👧💎", line: "She quenched her sick mother's thirst — the gold jar turned into a DIAMOND JAR full of shining gems!", bn: "মায়ের পিপাসা মেটাতেই কলস বদলে হীরা-মাণিক্যপূর্ণ হীরার কলসে পরিণত হলো!" },
];

export default function Class4English2026VisualStage({
  deckId,
  slideId,
  currentSlide,
  deck,
  playChime,
  handleSpeak,
}: DomainVisualStageProps) {
  // Interactive states per unit
  const [u1Tab, setU1Tab] = useState<"idcards" | "greetings" | null>(null);
  const [u1Idx, setU1Idx] = useState<number>(0);
  const [u1PeerMode, setU1PeerMode] = useState<boolean>(false);
  const [u1TimeIdx, setU1TimeIdx] = useState<number>(0);

  const [u2Tab, setU2Tab] = useState<"song" | "wishes" | null>(null);
  const [u2LineIdx, setU2LineIdx] = useState<number>(0);
  const [u2WishIdx, setU2WishIdx] = useState<number>(0);

  const [u3Tab, setU3Tab] = useState<"assembly" | "prep" | null>(null);
  const [u3StepIdx, setU3StepIdx] = useState<number>(0);
  const [u3PrepIdx, setU3PrepIdx] = useState<number>(0);
  const [u3PrepGuess, setU3PrepGuess] = useState<string | null>(null);

  const [u4Tab, setU4Tab] = useState<"events" | "contractions" | null>(null);
  const [u4ContIdx, setU4ContIdx] = useState<number>(0);

  const [u5Tab, setU5Tab] = useState<"saline" | "articles" | null>(null);
  const [u5SalineStep, setU5SalineStep] = useState<number>(0);
  const [u5ArtIdx, setU5ArtIdx] = useState<number>(0);
  const [u5ArtGuess, setU5ArtGuess] = useState<string | null>(null);

  const [u6Tab, setU6Tab] = useState<"stress" | "numbers" | null>(null);
  const [u6WordIdx, setU6WordIdx] = useState<number>(0);
  const [u6NumIdx, setU6NumIdx] = useState<number>(0);

  const [u7Tab, setU7Tab] = useState<"clock" | "ampm" | null>(null);
  const [u7ClockIdx, setU7ClockIdx] = useState<number>(1);

  const [u8Tab, setU8Tab] = useState<"tree" | "pronouns" | null>(null);
  const [u8FamIdx, setU8FamIdx] = useState<number>(4);
  const [u8PronIdx, setU8PronIdx] = useState<number>(0);

  const [u9Tab, setU9Tab] = useState<"garden" | "grammar" | null>(null);
  const [u9GramSub, setU9GramSub] = useState<"plurals" | "opposites" | "past">("past");

  const [u10Tab, setU10Tab] = useState<"parts" | "envelope" | null>(null);
  const [u10PartIdx, setU10PartIdx] = useState<number>(0);
  const [u10ReplyMode, setU10ReplyMode] = useState<boolean>(false);

  const [u11Tab, setU11Tab] = useState<"safari" | "organiser" | null>(null);
  const [u11SpotIdx, setU11SpotIdx] = useState<number>(0);
  const [u11DestIdx, setU11DestIdx] = useState<number>(0);

  const [u12Tab, setU12Tab] = useState<"playground" | "phrases" | null>(null);
  const [u12CatIdx, setU12CatIdx] = useState<number>(0);

  const [u13Tab, setU13Tab] = useState<"sequence" | "forms" | null>(null);
  const [u13SeqIdx, setU13SeqIdx] = useState<number>(0);
  const [u13FormKey, setU13FormKey] = useState<"biplob" | "kaniz">("biplob");

  const [u14Tab, setU14Tab] = useState<"poem" | "earth" | null>(null);
  const [u14StanzaIdx, setU14StanzaIdx] = useState<number>(0);
  const [u14HappyMode, setU14HappyMode] = useState<boolean>(true);

  const [u15Tab, setU15Tab] = useState<"pollutions" | "continuous" | null>(null);
  const [u15PollIdx, setU15PollIdx] = useState<number>(0);
  const [u15Subj, setU15Subj] = useState<number>(0);

  const [u16Tab, setU16Tab] = useState<"nepal" | "grammar" | null>(null);
  const [u16FactIdx, setU16FactIdx] = useState<number>(0);
  const [u16QIdx, setU16QIdx] = useState<number>(0);

  const [u17Tab, setU17Tab] = useState<"atlas" | "capitals" | null>(null);
  const [u17PlaceIdx, setU17PlaceIdx] = useState<number>(0);
  const [u17FixIdx, setU17FixIdx] = useState<number>(0);
  const [u17FixedShown, setU17FixedShown] = useState<boolean>(false);

  const [u18Tab, setU18Tab] = useState<"jar" | "pastcont" | null>(null);
  const [u18StageIdx, setU18StageIdx] = useState<number>(0);
  const [u18TenseSubj, setU18TenseSubj] = useState<number>(0);

  // Slide-aware default tabs
  const activeU1 = u1Tab ?? (slideId >= 4 ? "greetings" : "idcards");
  const activeU2 = u2Tab ?? (slideId >= 4 ? "wishes" : "song");
  const activeU3 = u3Tab ?? (slideId >= 5 ? "prep" : "assembly");
  const activeU4 = u4Tab ?? (slideId >= 4 ? "contractions" : "events");
  const activeU5 = u5Tab ?? (slideId >= 5 ? "articles" : "saline");
  const activeU6 = u6Tab ?? (slideId >= 5 ? "numbers" : "stress");
  const activeU7 = u7Tab ?? (slideId >= 6 ? "ampm" : "clock");
  const activeU8 = u8Tab ?? (slideId >= 4 ? "pronouns" : "tree");
  const activeU9 = u9Tab ?? (slideId >= 4 ? "grammar" : "garden");
  const activeU10 = u10Tab ?? (slideId >= 4 ? "envelope" : "parts");
  const activeU11 = u11Tab ?? (slideId >= 5 ? "organiser" : "safari");
  const activeU12 = u12Tab ?? (slideId >= 4 ? "phrases" : "playground");
  const activeU13 = u13Tab ?? (slideId >= 4 ? "forms" : "sequence");
  const activeU14 = u14Tab ?? (slideId >= 5 ? "earth" : "poem");
  const activeU15 = u15Tab ?? (slideId >= 4 ? "continuous" : "pollutions");
  const activeU16 = u16Tab ?? (slideId >= 4 ? "grammar" : "nepal");
  const activeU17 = u17Tab ?? (slideId >= 4 ? "capitals" : "atlas");
  const activeU18 = u18Tab ?? (slideId >= 5 ? "pastcont" : "jar");

  const activeClock = U7_CLOCK_PRESETS[u7ClockIdx];
  const minAngle = activeClock.min * 6;
  const hourAngle = ((activeClock.hour % 12) + activeClock.min / 60) * 30;

  return (
    <div className="w-full h-full min-h-[380px] rounded-3xl vs-storybook-canvas text-slate-800 border border-[var(--vs-border)] p-4 sm:p-5 flex flex-col justify-between gap-4 shadow-md">
      {/* Stage Header */}
      <div className="flex items-start justify-between gap-3 border-b border-[var(--vs-border)] pb-3">
        <div className="flex items-center gap-2.5 min-w-0">
          <span className="w-10 h-10 rounded-2xl bg-sky-500/15 border border-sky-400/30 flex items-center justify-center text-xl shrink-0">
            {currentSlide.imageEmoji.split(" ")[0] || "📘"}
          </span>
          <div className="min-w-0">
            <p className="text-[11px] font-semibold text-sky-800 truncate">
              {deck.unit} • NCTB ২০২৬ চতুর্থ শ্রেণি ল্যাব
            </p>
            <h3 className="text-sm sm:text-base font-bold text-slate-900 truncate">
              {currentSlide.title}
            </h3>
          </div>
        </div>
        <span className="px-2.5 py-1 rounded-full bg-emerald-500/20 border border-emerald-400/30 text-emerald-900 text-xs font-bold shrink-0">
          স্লাইড {toBnDigits(slideId)}/{toBnDigits(deck.totalSlides)}
        </span>
      </div>

      {/* UNIT 1: INTRODUCING ONE ANOTHER */}
      {deckId === "c4-u1-introducing-one-another" && (
        <div className="flex-1 flex flex-col gap-3">
          <StageTabBar
            tabs={[
              { id: "idcards", label: "🪪 পরিচিতি কার্ড (Self vs Peer)" },
              { id: "greetings", label: "🌅 সময়ের শুভেচ্ছা ডায়াল" },
            ]}
            active={activeU1}
            onSelect={(id) => {
              setU1Tab(id);
              playChime("click");
            }}
          />
          {activeU1 === "idcards" ? (
            <div className="flex-1 flex flex-col justify-between gap-3 bg-[#F8FAFC] border border-[var(--vs-border)] rounded-2xl p-3.5">
              <div className="grid grid-cols-3 gap-2">
                {U1_PROFILES.map((p, idx) => (
                  <button
                    key={p.name}
                    type="button"
                    onClick={() => {
                      setU1Idx(idx);
                      playChime("click");
                      handleSpeak(u1PeerMode ? p.peerLine : p.selfLine);
                    }}
                    className={`p-2.5 rounded-xl border text-center transition-all ${
                      u1Idx === idx ? "bg-sky-500/20 border-sky-400 text-slate-900" : "bg-white shadow-2xs border-[var(--vs-border)] text-slate-700"
                    }`}
                  >
                    <div className="text-2xl">{p.emoji}</div>
                    <p className="text-xs font-bold mt-1 truncate">{p.name}</p>
                    <p className="text-[10px] text-slate-600 truncate">{p.role}</p>
                  </button>
                ))}
              </div>
              <div className="p-3 rounded-xl bg-white shadow-2xs border border-[var(--vs-border)] space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex gap-1.5">
                    <button
                      type="button"
                      onClick={() => {
                        setU1PeerMode(false);
                        playChime("click");
                        handleSpeak(U1_PROFILES[u1Idx].selfLine);
                      }}
                      className={`px-2.5 py-1 rounded-lg text-[11px] font-bold ${!u1PeerMode ? "bg-sky-600 text-slate-900" : "bg-white shadow-2xs text-slate-700"}`}
                    >
                      নিজের পরিচয় (I&apos;m...)
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setU1PeerMode(true);
                        playChime("click");
                        handleSpeak(U1_PROFILES[u1Idx].peerLine);
                      }}
                      className={`px-2.5 py-1 rounded-lg text-[11px] font-bold ${u1PeerMode ? "bg-amber-600 text-slate-900" : "bg-white shadow-2xs text-slate-700"}`}
                    >
                      বন্ধুর পরিচয় (He/She is...)
                    </button>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleSpeak(u1PeerMode ? U1_PROFILES[u1Idx].peerLine : U1_PROFILES[u1Idx].selfLine)}
                    className="p-1.5 rounded-lg bg-emerald-600 text-white"
                    title="উচ্চারণ শুনুন"
                  >
                    <Volume2 className="w-3.5 h-3.5" />
                  </button>
                </div>
                <p className="text-sm font-bold text-slate-900">
                  &ldquo;{u1PeerMode ? U1_PROFILES[u1Idx].peerLine : U1_PROFILES[u1Idx].selfLine}&rdquo;
                </p>
                <p className="text-xs text-[#006A4E]">{U1_PROFILES[u1Idx].bn}</p>
              </div>
            </div>
          ) : (
            <div className="flex-1 flex flex-col justify-between gap-3 bg-[#F8FAFC] border border-[var(--vs-border)] rounded-2xl p-3.5">
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {U1_TIME_GREETINGS.map((g, idx) => (
                  <button
                    key={g.slot}
                    type="button"
                    onClick={() => {
                      setU1TimeIdx(idx);
                      playChime("correct");
                      handleSpeak(g.greeting);
                    }}
                    className={`p-2 rounded-xl border text-left transition-all ${
                      u1TimeIdx === idx ? "bg-amber-500/20 border-amber-400 text-slate-900" : "bg-white shadow-2xs border-[var(--vs-border)] text-slate-700"
                    }`}
                  >
                    <div className="text-lg">{g.icon}</div>
                    <p className="text-[11px] font-bold mt-0.5">{g.slot}</p>
                  </button>
                ))}
              </div>
              <div className="p-3 rounded-xl bg-white shadow-2xs border border-[var(--vs-border)] flex items-center justify-between gap-3">
                <div>
                  <p className="text-sm font-extrabold text-amber-800">
                    {U1_TIME_GREETINGS[u1TimeIdx].icon} &ldquo;{U1_TIME_GREETINGS[u1TimeIdx].greeting}&rdquo;
                  </p>
                  <p className="text-xs text-slate-700 mt-0.5">{U1_TIME_GREETINGS[u1TimeIdx].bn}</p>
                </div>
                <button
                  type="button"
                  onClick={() => handleSpeak(U1_TIME_GREETINGS[u1TimeIdx].greeting)}
                  className="p-2 rounded-xl bg-sky-600 text-white shrink-0"
                  title="শুনে নিন"
                >
                  <Volume2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* UNIT 2: HAVE A GREAT DAY */}
      {deckId === "c4-u2-have-a-great-day" && (
        <div className="flex-1 flex flex-col gap-3">
          <StageTabBar
            tabs={[
              { id: "song", label: "🎶 Good Morning Song কারাওকে" },
              { id: "wishes", label: "🌟 ৫টি বিদায় শুভকামনা" },
            ]}
            active={activeU2}
            onSelect={(id) => {
              setU2Tab(id);
              playChime("click");
            }}
          />
          {activeU2 === "song" ? (
            <div className="flex-1 flex flex-col justify-between gap-2.5 bg-[#F8FAFC] border border-[var(--vs-border)] rounded-2xl p-3.5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-amber-800">লাইনে ক্লিক করে সুরে আবৃত্তি করো!</span>
                <button
                  type="button"
                  onClick={() => {
                    playChime("fanfare");
                    handleSpeak(U2_SONG_LINES.map((l) => l.line).join(" "));
                  }}
                  className="px-2.5 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-xs font-bold text-white flex items-center gap-1"
                >
                  <Volume2 className="w-3.5 h-3.5" /> পুরো গান শোনো
                </button>
              </div>
              <div className="space-y-1.5">
                {U2_SONG_LINES.map((l, idx) => (
                  <button
                    key={l.line}
                    type="button"
                    onClick={() => {
                      setU2LineIdx(idx);
                      playChime(idx === 4 ? "fanfare" : "click");
                      handleSpeak(l.line);
                    }}
                    className={`w-full px-3 py-2 rounded-xl border text-left flex items-center justify-between gap-2 transition-all ${
                      u2LineIdx === idx ? "bg-amber-500/20 border-amber-400 text-slate-900" : "bg-white shadow-2xs border-[var(--vs-border)] text-slate-700"
                    }`}
                  >
                    <span className="text-xs sm:text-sm font-bold">{l.line}</span>
                    <span className="text-[11px] text-[#006A4E]">{l.bn}</span>
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div className="flex-1 flex flex-col justify-between gap-2.5 bg-[#F8FAFC] border border-[var(--vs-border)] rounded-2xl p-3.5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {U2_CLOSING_WISHES.map((w, idx) => (
                  <button
                    key={w.wish}
                    type="button"
                    onClick={() => {
                      setU2WishIdx(idx);
                      playChime("correct");
                      handleSpeak(`${w.wish} ${w.reply}`);
                    }}
                    className={`p-2.5 rounded-xl border text-left ${
                      u2WishIdx === idx ? "bg-emerald-500/20 border-emerald-400 text-slate-900" : "bg-white shadow-2xs border-[var(--vs-border)] text-slate-700"
                    }`}
                  >
                    <p className="text-xs font-bold">{w.wish}</p>
                    <p className="text-[11px] text-slate-600 mt-0.5">{w.bn}</p>
                  </button>
                ))}
              </div>
              <div className="p-2.5 rounded-xl bg-white shadow-2xs border border-[var(--vs-border)] text-xs text-sky-800 flex items-center justify-between">
                <span>💬 ভদ্র উত্তর: <strong>&ldquo;{U2_CLOSING_WISHES[u2WishIdx].reply}&rdquo;</strong></span>
                <Volume2 className="w-4 h-4 shrink-0" />
              </div>
            </div>
          )}
        </div>
      )}

      {/* UNIT 3: MY SCHOOL ASSEMBLY */}
      {deckId === "c4-u3-my-school-assembly" && (
        <div className="flex-1 flex flex-col gap-3">
          <StageTabBar
            tabs={[
              { id: "assembly", label: "🇧🇩 সমাবেশের ৪টি ধাপ" },
              { id: "prep", label: "📍 Prepositions (at vs in) টেস্টার" },
            ]}
            active={activeU3}
            onSelect={(id) => {
              setU3Tab(id);
              playChime("click");
            }}
          />
          {activeU3 === "assembly" ? (
            <div className="flex-1 flex flex-col justify-between gap-3 bg-[#F8FAFC] border border-[var(--vs-border)] rounded-2xl p-3.5">
              <div className="grid grid-cols-2 gap-2">
                {U3_ASSEMBLY_STEPS.map((s, idx) => (
                  <button
                    key={s.title}
                    type="button"
                    onClick={() => {
                      setU3StepIdx(idx);
                      playChime("click");
                      handleSpeak(s.line);
                    }}
                    className={`p-2.5 rounded-xl border text-left transition-all ${
                      u3StepIdx === idx ? "bg-emerald-500/20 border-emerald-400 text-slate-900" : "bg-white shadow-2xs border-[var(--vs-border)] text-slate-700"
                    }`}
                  >
                    <div className="text-xl">{s.emoji}</div>
                    <p className="text-xs font-bold mt-1">Step {s.step}: {s.title}</p>
                  </button>
                ))}
              </div>
              <div className="p-3 rounded-xl bg-white shadow-2xs border border-[var(--vs-border)] space-y-1">
                <p className="text-xs sm:text-sm font-bold text-slate-900">&ldquo;{U3_ASSEMBLY_STEPS[u3StepIdx].line}&rdquo;</p>
                <p className="text-xs text-[#006A4E]">{U3_ASSEMBLY_STEPS[u3StepIdx].bn}</p>
              </div>
            </div>
          ) : (
            <div className="flex-1 flex flex-col justify-between gap-3 bg-[#F8FAFC] border border-[var(--vs-border)] rounded-2xl p-3.5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-sky-800">বাক্য {toBnDigits(u3PrepIdx + 1)}/{toBnDigits(U3_PREP_DRILLS.length)}</span>
                <button
                  type="button"
                  onClick={() => {
                    setU3PrepIdx((p) => (p + 1) % U3_PREP_DRILLS.length);
                    setU3PrepGuess(null);
                    playChime("click");
                  }}
                  className="px-2.5 py-1 rounded-lg bg-white shadow-2xs text-xs font-bold text-slate-800"
                >
                  পরের প্রশ্ন →
                </button>
              </div>
              <p className="p-3 rounded-xl bg-white shadow-2xs border border-[var(--vs-border)] text-sm sm:text-base font-bold text-slate-900">
                {U3_PREP_DRILLS[u3PrepIdx].sentence}
              </p>
              <div className="grid grid-cols-2 gap-2">
                {["at", "in"].map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => {
                      setU3PrepGuess(opt);
                      const ok = opt.toLowerCase() === U3_PREP_DRILLS[u3PrepIdx].ans.toLowerCase();
                      playChime(ok ? "correct" : "click");
                      if (ok) handleSpeak(U3_PREP_DRILLS[u3PrepIdx].sentence.replace("___", U3_PREP_DRILLS[u3PrepIdx].ans));
                    }}
                    className={`py-2 rounded-xl border text-xs font-bold ${
                      u3PrepGuess === opt
                        ? opt.toLowerCase() === U3_PREP_DRILLS[u3PrepIdx].ans.toLowerCase()
                          ? "bg-emerald-600 border-emerald-400 text-white"
                          : "bg-rose-600 border-rose-400 text-white"
                        : "bg-white shadow-2xs border-slate-200 text-slate-800"
                    }`}
                  >
                    {U3_PREP_DRILLS[u3PrepIdx].ans === "At" ? opt.toUpperCase()[0] + opt.slice(1) : opt}
                  </button>
                ))}
              </div>
              {u3PrepGuess && (
                <p className="text-xs text-amber-800 bg-white shadow-2xs px-3 py-2 rounded-xl border border-[var(--vs-border)]">
                  💡 {U3_PREP_DRILLS[u3PrepIdx].why}
                </p>
              )}
            </div>
          )}
        </div>
      )}

      {/* UNIT 4: ENJOYING ANNUAL SPORTS */}
      {deckId === "c4-u4-enjoying-annual-sports" && (
        <div className="flex-1 flex flex-col gap-3">
          <StageTabBar
            tabs={[
              { id: "events", label: "🏃 ক্রীড়া ইভেন্ট ও শুভকামনা" },
              { id: "contractions", label: "✂️ Verb Contraction (I'm / What's)" },
            ]}
            active={activeU4}
            onSelect={(id) => {
              setU4Tab(id);
              playChime("click");
            }}
          />
          {activeU4 === "events" ? (
            <div className="flex-1 flex flex-col justify-between gap-3 bg-[#F8FAFC] border border-[var(--vs-border)] rounded-2xl p-3.5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {[
                  { athlete: "Rahat 🏃", events: "100-metre race & Long jump", quote: "I'm going to participate in the 100-metre race and the long jump.", bn: "রাহাত ১০০ মিটার দৌড় ও দীর্ঘ লম্ফে অংশ নেবে।" },
                  { athlete: "Ripa 🪢", events: "Skipping + Warm Wishes", quote: "I'm going to participate in skipping. Good luck, Rahat!", bn: "রিপা দড়ি লাফে অংশ নেবে এবং রাহাতকে Good luck জানাল।" },
                ].map((card) => (
                  <button
                    key={card.athlete}
                    type="button"
                    onClick={() => {
                      playChime("click");
                      handleSpeak(card.quote);
                    }}
                    className="p-3 rounded-xl bg-white shadow-2xs border border-[var(--vs-border)] hover:border-amber-400 text-left space-y-1.5"
                  >
                    <p className="text-sm font-extrabold text-amber-800">{card.athlete}</p>
                    <p className="text-xs font-bold text-slate-900">{card.events}</p>
                    <p className="text-[11px] text-slate-700">{card.bn}</p>
                  </button>
                ))}
              </div>
              <div className="p-2.5 rounded-xl bg-emerald-50 border border-emerald-300 text-xs text-emerald-900 flex items-center justify-between">
                <span>🌟 উৎসাহ বাক্যাংশ: <strong>&ldquo;Good luck!&rdquo;</strong> • <strong>&ldquo;All the best!&rdquo;</strong> • <strong>&ldquo;Have a great day!&rdquo;</strong></span>
                <Volume2 className="w-4 h-4 shrink-0" />
              </div>
            </div>
          ) : (
            <div className="flex-1 flex flex-col justify-between gap-3 bg-[#F8FAFC] border border-[var(--vs-border)] rounded-2xl p-3.5">
              <div className="grid grid-cols-3 gap-2">
                {U4_CONTRACTIONS.map((c, idx) => (
                  <button
                    key={c.short}
                    type="button"
                    onClick={() => {
                      setU4ContIdx(idx);
                      playChime("correct");
                      handleSpeak(`${c.full}. ${c.short}. ${c.example}`);
                    }}
                    className={`p-2 rounded-xl border text-center ${
                      u4ContIdx === idx ? "bg-violet-500/25 border-violet-400 text-slate-900" : "bg-white shadow-2xs border-[var(--vs-border)] text-slate-700"
                    }`}
                  >
                    <p className="text-[11px] text-slate-600">{c.full}</p>
                    <p className="text-sm font-extrabold text-amber-800">{c.short}</p>
                  </button>
                ))}
              </div>
              <div className="p-3 rounded-xl bg-white shadow-2xs border border-[var(--vs-border)] space-y-1">
                <p className="text-xs font-bold text-violet-700">
                  বাদ যাওয়া স্বরবর্ণ: <span className="px-1.5 py-0.5 rounded bg-rose-500/30 text-rose-900">{U4_CONTRACTIONS[u4ContIdx].dropped}</span> → Apostrophe (<span className="text-amber-800">&apos;</span>)
                </p>
                <p className="text-sm font-bold text-slate-900">&ldquo;{U4_CONTRACTIONS[u4ContIdx].example}&rdquo;</p>
              </div>
            </div>
          )}
        </div>
      )}

      {/* UNIT 5: THE LITTLE DOCTOR */}
      {deckId === "c4-u5-the-little-doctor" && (
        <div className="flex-1 flex flex-col gap-3">
          <StageTabBar
            tabs={[
              { id: "saline", label: "💧 খাবার স্যালাইন (Oral Saline) মিক্সার" },
              { id: "articles", label: "🅰️ Articles (a/an/the) টেস্টার" },
            ]}
            active={activeU5}
            onSelect={(id) => {
              setU5Tab(id);
              playChime("click");
            }}
          />
          {activeU5 === "saline" ? (
            <div className="flex-1 flex flex-col justify-between gap-2.5 bg-[#F8FAFC] border border-[var(--vs-border)] rounded-2xl p-3.5">
              <div className="grid grid-cols-2 gap-2">
                {U5_SALINE_STEPS.map((st, idx) => (
                  <button
                    key={st.label}
                    type="button"
                    onClick={() => {
                      setU5SalineStep(idx);
                      playChime(idx === 3 ? "fanfare" : "click");
                      handleSpeak(st.detail);
                    }}
                    className={`p-2 rounded-xl border text-left transition-all ${
                      u5SalineStep === idx ? "bg-sky-500/20 border-sky-400 text-slate-900" : "bg-white shadow-2xs border-[var(--vs-border)] text-slate-700"
                    }`}
                  >
                    <span className="text-lg">{st.emoji}</span>
                    <p className="text-xs font-bold mt-0.5">{st.label}</p>
                  </button>
                ))}
              </div>
              <div className="p-3 rounded-xl bg-white shadow-2xs border border-[var(--vs-border)] space-y-1">
                <p className="text-xs sm:text-sm font-bold text-slate-900">{U5_SALINE_STEPS[u5SalineStep].detail}</p>
                <p className="text-xs text-[#006A4E]">{U5_SALINE_STEPS[u5SalineStep].bn}</p>
              </div>
            </div>
          ) : (
            <div className="flex-1 flex flex-col justify-between gap-3 bg-[#F8FAFC] border border-[var(--vs-border)] rounded-2xl p-3.5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-violet-700">Article {toBnDigits(u5ArtIdx + 1)}/{toBnDigits(U5_ARTICLE_DRILLS.length)}</span>
                <button
                  type="button"
                  onClick={() => {
                    setU5ArtIdx((p) => (p + 1) % U5_ARTICLE_DRILLS.length);
                    setU5ArtGuess(null);
                    playChime("click");
                  }}
                  className="px-2.5 py-1 rounded-lg bg-white shadow-2xs text-xs font-bold text-slate-800"
                >
                  পরেরটি →
                </button>
              </div>
              <p className="p-3 rounded-xl bg-white shadow-2xs border border-[var(--vs-border)] text-base font-bold text-slate-900 text-center">
                {U5_ARTICLE_DRILLS[u5ArtIdx].phrase}
              </p>
              <div className="grid grid-cols-3 gap-2">
                {["a", "an", "the"].map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => {
                      setU5ArtGuess(opt);
                      const ok = opt === U5_ARTICLE_DRILLS[u5ArtIdx].ans;
                      playChime(ok ? "correct" : "click");
                      if (ok) handleSpeak(U5_ARTICLE_DRILLS[u5ArtIdx].phrase.replace("___", opt));
                    }}
                    className={`py-2 rounded-xl border text-xs font-bold ${
                      u5ArtGuess === opt
                        ? opt === U5_ARTICLE_DRILLS[u5ArtIdx].ans
                          ? "bg-emerald-600 border-emerald-400 text-white"
                          : "bg-rose-600 border-rose-400 text-white"
                        : "bg-white shadow-2xs border-slate-200 text-slate-800"
                    }`}
                  >
                    {opt}
                  </button>
                ))}
              </div>
              {u5ArtGuess && <p className="text-xs text-amber-800">💡 {U5_ARTICLE_DRILLS[u5ArtIdx].why}</p>}
            </div>
          )}
        </div>
      )}

      {/* UNIT 6: SOUNDS AND NUMBERS */}
      {deckId === "c4-u6-sounds-and-numbers" && (
        <div className="flex-1 flex flex-col gap-3">
          <StageTabBar
            tabs={[
              { id: "stress", label: "👏 প্রথম সিলেবলে Stress (FA-ther)" },
              { id: "numbers", label: "💯 সংখ্যা (101–1000) ও Ordinals (11th–30th)" },
            ]}
            active={activeU6}
            onSelect={(id) => {
              setU6Tab(id);
              playChime("click");
            }}
          />
          {activeU6 === "stress" ? (
            <div className="flex-1 flex flex-col justify-between gap-3 bg-[#F8FAFC] border border-[var(--vs-border)] rounded-2xl p-3.5">
              <div className="grid grid-cols-3 gap-1.5">
                {U6_STRESS_WORDS.map((w, idx) => (
                  <button
                    key={w.full}
                    type="button"
                    onClick={() => {
                      setU6WordIdx(idx);
                      playChime("correct");
                      handleSpeak(w.parts.join(""));
                    }}
                    className={`p-2 rounded-xl border text-center ${
                      u6WordIdx === idx ? "bg-amber-500/20 border-amber-400 text-slate-900" : "bg-white shadow-2xs border-[var(--vs-border)] text-slate-700"
                    }`}
                  >
                    <p className="text-xs font-bold">
                      <span className="px-1 py-0.5 rounded bg-amber-400 text-slate-950 font-extrabold">{w.parts[0]}</span>
                      -{w.parts[1]}
                    </p>
                    <p className="text-[10px] text-slate-600 mt-0.5">{w.bn}</p>
                  </button>
                ))}
              </div>
              <div className="p-2.5 rounded-xl bg-white shadow-2xs border border-[var(--vs-border)] text-xs text-sky-800 flex items-center justify-between">
                <span>👏 প্রথম অংশে জোর: <strong>{U6_STRESS_WORDS[u6WordIdx].full}</strong> ({U6_STRESS_WORDS[u6WordIdx].bn})</span>
                <Volume2 className="w-4 h-4 shrink-0" />
              </div>
            </div>
          ) : (
            <div className="flex-1 flex flex-col justify-between gap-2.5 bg-[#F8FAFC] border border-[var(--vs-border)] rounded-2xl p-3.5">
              <div className="grid grid-cols-3 gap-1.5">
                {U6_NUMBERS_CARDS.map((n, idx) => (
                  <button
                    key={n.fig}
                    type="button"
                    onClick={() => {
                      setU6NumIdx(idx);
                      playChime("click");
                      handleSpeak(`${n.word}`);
                    }}
                    className={`p-2 rounded-xl border text-center ${
                      u6NumIdx === idx ? "bg-indigo-500/25 border-indigo-400 text-slate-900" : "bg-white shadow-2xs border-[var(--vs-border)] text-slate-700"
                    }`}
                  >
                    <p className="text-xs font-extrabold text-amber-800">{n.fig}</p>
                    <p className="text-[10px] text-slate-600">{n.kind}</p>
                  </button>
                ))}
              </div>
              <div className="p-3 rounded-xl bg-white shadow-2xs border border-[var(--vs-border)] space-y-1">
                <p className="text-sm font-bold text-slate-900">
                  {U6_NUMBERS_CARDS[u6NumIdx].fig} → {U6_NUMBERS_CARDS[u6NumIdx].word}
                </p>
                <p className="text-xs text-[#006A4E]">{U6_NUMBERS_CARDS[u6NumIdx].note}</p>
              </div>
            </div>
          )}
        </div>
      )}

      {/* UNIT 7: TELLING THE TIME */}
      {deckId === "c4-u7-telling-the-time" && (
        <div className="flex-1 flex flex-col gap-3">
          <StageTabBar
            tabs={[
              { id: "clock", label: "🕰️ অ্যানালগ ও ডিজিটাল ঘড়ি" },
              { id: "ampm", label: "☀️ a.m. বনাম p.m. সময়রেখা" },
            ]}
            active={activeU7}
            onSelect={(id) => {
              setU7Tab(id);
              playChime("click");
            }}
          />
          {activeU7 === "clock" ? (
            <div className="flex-1 flex flex-col sm:flex-row items-center gap-4 bg-[#F8FAFC] border border-[var(--vs-border)] rounded-2xl p-3.5">
              {/* Interactive SVG Analog Clock */}
              <div className="shrink-0 flex flex-col items-center gap-1.5">
                <svg viewBox="0 0 120 120" className="w-32 h-32 rounded-full bg-[#FFFDF6] border-2 border-sky-300 shadow-xs">
                  <circle cx="60" cy="60" r="52" fill="none" stroke="#CBD5E1" strokeWidth="2" />
                  {[12, 3, 6, 9].map((num, idx) => {
                    const ang = (idx * 90 - 90) * (Math.PI / 180);
                    return (
                      <text
                        key={num}
                        x={60 + 42 * Math.cos(ang)}
                        y={63 + 42 * Math.sin(ang)}
                        textAnchor="middle"
                        className="fill-slate-700 text-[10px] font-bold"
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
                    stroke="#0284c7"
                    strokeWidth="4"
                    strokeLinecap="round"
                  />
                  <line
                    x1="60"
                    y1="60"
                    x2={60 + 38 * Math.sin((minAngle * Math.PI) / 180)}
                    y2={60 - 38 * Math.cos((minAngle * Math.PI) / 180)}
                    stroke="#d97706"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                  />
                  <circle cx="60" cy="60" r="3.5" fill="#0f172a" />
                </svg>
                <span className="px-2.5 py-0.5 rounded-full bg-cyan-600 text-white text-xs font-bold">
                  {activeClock.label}
                </span>
              </div>
              <div className="flex-1 w-full space-y-2">
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-1.5">
                  {U7_CLOCK_PRESETS.map((c, idx) => (
                    <button
                      key={c.label}
                      type="button"
                      onClick={() => {
                        setU7ClockIdx(idx);
                        playChime("click");
                        handleSpeak(`It is ${c.words}. ${c.event}`);
                      }}
                      className={`p-1.5 rounded-lg border text-xs font-bold ${
                        u7ClockIdx === idx ? "bg-cyan-500/25 border-cyan-400 text-slate-900" : "bg-white shadow-2xs border-[var(--vs-border)] text-slate-700"
                      }`}
                    >
                      {c.label}
                    </button>
                  ))}
                </div>
                <div className="p-2.5 rounded-xl bg-white shadow-2xs border border-[var(--vs-border)] space-y-0.5">
                  <p className="text-sm font-bold text-amber-800">{activeClock.words}</p>
                  <p className="text-xs text-slate-700">{activeClock.event}</p>
                </div>
              </div>
            </div>
          ) : (
            <div className="flex-1 flex flex-col justify-center gap-3 bg-[#F8FAFC] border border-[var(--vs-border)] rounded-2xl p-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="p-3 rounded-xl bg-sky-500/15 border border-sky-400/40">
                  <p className="text-xs font-extrabold text-sky-800">🌅 a.m. (ante meridiem)</p>
                  <p className="text-xs text-slate-900 mt-1">Midnight (12:00) → 11:59 Noon</p>
                  <p className="text-[11px] text-slate-700 mt-1">Bangla at 9.00 a.m. • Art & Craft at 10.00 a.m.</p>
                </div>
                <div className="p-3 rounded-xl bg-amber-500/15 border border-amber-400/40">
                  <p className="text-xs font-extrabold text-amber-800">🌆 p.m. (post meridiem)</p>
                  <p className="text-xs text-slate-900 mt-1">Noon (12:00) → 11:59 Midnight</p>
                  <p className="text-[11px] text-slate-700 mt-1">Campaign ends at 12.30 p.m. • Bedtime 10.00 p.m.</p>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* UNIT 8: MY FAMILY */}
      {deckId === "c4-u8-my-family" && (
        <div className="flex-1 flex flex-col gap-3">
          <StageTabBar
            tabs={[
              { id: "tree", label: "🏡 রাহাতের পরিবার ও ছড়া" },
              { id: "pronouns", label: "🔄 Subject ↔ Object Pronoun" },
            ]}
            active={activeU8}
            onSelect={(id) => {
              setU8Tab(id);
              playChime("click");
            }}
          />
          {activeU8 === "tree" ? (
            <div className="flex-1 flex flex-col justify-between gap-2.5 bg-[#F8FAFC] border border-[var(--vs-border)] rounded-2xl p-3.5">
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-1.5">
                {U8_FAMILY_MEMBERS.map((m, idx) => (
                  <button
                    key={m.name}
                    type="button"
                    onClick={() => {
                      setU8FamIdx(idx);
                      playChime("click");
                      handleSpeak(`${m.name}, ${m.role}. ${m.info}`);
                    }}
                    className={`p-2 rounded-xl border text-left ${
                      u8FamIdx === idx ? "bg-rose-500/20 border-rose-400 text-slate-900" : "bg-white shadow-2xs border-[var(--vs-border)] text-slate-700"
                    }`}
                  >
                    <p className="text-xs font-bold">{m.emoji} {m.name}</p>
                    <p className="text-[10px] text-amber-800">{m.role}</p>
                  </button>
                ))}
              </div>
              <div className="p-2.5 rounded-xl bg-white shadow-2xs border border-[var(--vs-border)] flex items-center justify-between gap-2">
                <p className="text-xs text-slate-800">{U8_FAMILY_MEMBERS[u8FamIdx].info}</p>
                <button
                  type="button"
                  onClick={() => handleSpeak("Mummy and daddy love me. Grandpa and granny love me. Together we make a happy family.")}
                  className="px-2.5 py-1 rounded-lg bg-rose-600 text-[11px] font-bold text-white shrink-0"
                >
                  🎵 ছড়া শোনো
                </button>
              </div>
            </div>
          ) : (
            <div className="flex-1 flex flex-col justify-between gap-2.5 bg-[#F8FAFC] border border-[var(--vs-border)] rounded-2xl p-3.5">
              <div className="flex flex-wrap gap-2">
                {U8_PRONOUN_PAIRS.map((p, idx) => (
                  <button
                    key={p.subj}
                    type="button"
                    onClick={() => {
                      setU8PronIdx(idx);
                      playChime("correct");
                      handleSpeak(p.sentence);
                    }}
                    className={`px-3 py-1.5 rounded-xl border text-xs font-bold ${
                      u8PronIdx === idx ? "bg-indigo-600 border-indigo-400 text-slate-900" : "bg-white shadow-2xs border-[var(--vs-border)] text-slate-700"
                    }`}
                  >
                    {p.subj} ↔ {p.obj}
                  </button>
                ))}
              </div>
              <div className="p-3 rounded-xl bg-white shadow-2xs border border-[var(--vs-border)] space-y-1">
                <p className="text-xs text-violet-700 font-bold">
                  Subject (কর্তা): <span className="text-slate-900">{U8_PRONOUN_PAIRS[u8PronIdx].subj}</span>  •  Object (কর্ম): <span className="text-amber-800">{U8_PRONOUN_PAIRS[u8PronIdx].obj}</span>
                </p>
                <p className="text-sm font-bold text-slate-900">{U8_PRONOUN_PAIRS[u8PronIdx].sentence}</p>
              </div>
            </div>
          )}
        </div>
      )}

      {/* UNIT 9: GARDENING */}
      {deckId === "c4-u9-gardening" && (
        <div className="flex-1 flex flex-col gap-3">
          <StageTabBar
            tabs={[
              { id: "garden", label: "🌱 রিনার বাগান ও উপকরণ" },
              { id: "grammar", label: "🔁 Plural / Opposites / Simple Past" },
            ]}
            active={activeU9}
            onSelect={(id) => {
              setU9Tab(id);
              playChime("click");
            }}
          />
          {activeU9 === "garden" ? (
            <div className="flex-1 grid grid-cols-2 sm:grid-cols-3 gap-2 bg-[#F8FAFC] border border-[var(--vs-border)] rounded-2xl p-3.5">
              {[
                { item: "Spade", emoji: "⛏️", note: "Dug soil in front of house" },
                { item: "Cow Dung", emoji: "🟤", note: "Natural fertilizer for soil" },
                { item: "Nursery Plants", emoji: "🪴", note: "Bought flower plants & tubs" },
                { item: "Watering Pot", emoji: "🚿", note: "Watered early every morning" },
                { item: "Tomatoes/Onions/Beans", emoji: "🍅", note: "Fresh vegetables planted with mother" },
                { item: "Butterflies", emoji: "🦋", note: "Visited the blooming flowers" },
              ].map((g) => (
                <button
                  key={g.item}
                  type="button"
                  onClick={() => {
                    playChime("click");
                    handleSpeak(`${g.item}. ${g.note}`);
                  }}
                  className="p-2.5 rounded-xl bg-white shadow-2xs border border-[var(--vs-border)] hover:border-emerald-400 text-left"
                >
                  <div className="text-xl">{g.emoji}</div>
                  <p className="text-xs font-bold text-slate-900 mt-0.5">{g.item}</p>
                  <p className="text-[10px] text-[#006A4E]">{g.note}</p>
                </button>
              ))}
            </div>
          ) : (
            <div className="flex-1 flex flex-col gap-2.5 bg-[#F8FAFC] border border-[var(--vs-border)] rounded-2xl p-3.5">
              <div className="flex gap-1.5">
                {(["plurals", "opposites", "past"] as const).map((sub) => (
                  <button
                    key={sub}
                    type="button"
                    onClick={() => {
                      setU9GramSub(sub);
                      playChime("click");
                    }}
                    className={`px-2.5 py-1 rounded-lg text-[11px] font-bold ${
                      u9GramSub === sub ? "bg-amber-600 text-slate-900" : "bg-white shadow-2xs text-slate-700"
                    }`}
                  >
                    {sub === "plurals" ? "Countable/Plural" : sub === "opposites" ? "Opposite Pairs" : "Simple Past Verbs"}
                  </button>
                ))}
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                {u9GramSub === "plurals" &&
                  U9_GRAMMAR_PACK.plurals.map((p) => (
                    <div key={p.sg} className="p-2 rounded-xl bg-white shadow-2xs border border-[var(--vs-border)] text-xs">
                      <span className="text-sky-800 font-bold">{p.sg}</span> → <span className="text-slate-900 font-bold">{p.pl}</span>
                      <p className="text-[10px] text-slate-600">{p.note}</p>
                    </div>
                  ))}
                {u9GramSub === "opposites" &&
                  U9_GRAMMAR_PACK.opposites.map((o) => (
                    <div key={o.w} className="p-2 rounded-xl bg-white shadow-2xs border border-[var(--vs-border)] text-xs flex justify-between">
                      <span className="font-bold text-slate-900">{o.w}</span>
                      <span className="text-amber-800 font-bold">↔ {o.opp}</span>
                    </div>
                  ))}
                {u9GramSub === "past" &&
                  U9_GRAMMAR_PACK.pastVerbs.map((v) => (
                    <div key={v.v1} className="p-2 rounded-xl bg-white shadow-2xs border border-[var(--vs-border)] text-xs flex items-center justify-between">
                      <span><strong>{v.v1}</strong> → <strong className="text-[#006A4E]">{v.v2}</strong></span>
                      <span className="text-[10px] text-slate-600">{v.type}</span>
                    </div>
                  ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* UNIT 10: A LETTER TO A FRIEND */}
      {deckId === "c4-u10-letter-to-a-friend" && (
        <div className="flex-1 flex flex-col gap-3">
          <StageTabBar
            tabs={[
              { id: "parts", label: "📐 চিঠির ৮টি অংশ" },
              { id: "envelope", label: "✉️ খাম (From / To / Stamp)" },
            ]}
            active={activeU10}
            onSelect={(id) => {
              setU10Tab(id);
              playChime("click");
            }}
          />
          {activeU10 === "parts" ? (
            <div className="flex-1 flex flex-col justify-between gap-2 bg-[#F8FAFC] border border-[var(--vs-border)] rounded-2xl p-3.5">
              <div className="grid grid-cols-4 gap-1.5">
                {U10_LETTER_PARTS.map((p, idx) => (
                  <button
                    key={p.part}
                    type="button"
                    onClick={() => {
                      setU10PartIdx(idx);
                      playChime("click");
                      handleSpeak(`${p.part}. ${p.text}`);
                    }}
                    className={`p-1.5 rounded-lg border text-[11px] font-bold ${
                      u10PartIdx === idx ? "bg-indigo-600 border-indigo-400 text-slate-900" : "bg-white shadow-2xs border-[var(--vs-border)] text-slate-700"
                    }`}
                  >
                    {idx + 1}. {p.part}
                  </button>
                ))}
              </div>
              <div className="p-3 rounded-xl bg-white shadow-2xs border border-[var(--vs-border)] space-y-1">
                <p className="text-xs font-bold text-amber-800">অংশ {toBnDigits(U10_LETTER_PARTS[u10PartIdx].num)}: {U10_LETTER_PARTS[u10PartIdx].bn}</p>
                <p className="text-sm font-bold text-slate-900">&ldquo;{U10_LETTER_PARTS[u10PartIdx].text}&rdquo;</p>
              </div>
            </div>
          ) : (
            <div className="flex-1 flex flex-col justify-between gap-2.5 bg-[#F8FAFC] border border-[var(--vs-border)] rounded-2xl p-3.5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-[#006A4E]">খামের সঠিক বিন্যাস (Envelope Layout)</span>
                <button
                  type="button"
                  onClick={() => {
                    setU10ReplyMode((r) => !r);
                    playChime("click");
                  }}
                  className="px-2.5 py-1 rounded-lg bg-sky-600 text-[11px] font-bold text-white"
                >
                  {u10ReplyMode ? "হাসিব → মামুন (উত্তর)" : "মামুন → হাসিব"} অদলবদল ⇄
                </button>
              </div>
              <div className="relative p-3.5 rounded-xl bg-amber-50 text-slate-900 border-2 border-amber-300 grid grid-cols-2 gap-3 text-xs">
                <div className="border-r border-dashed border-slate-400 pr-2">
                  <p className="font-extrabold text-slate-600 uppercase text-[10px]">From (বামে প্রেরক)</p>
                  <p className="font-bold mt-1">{u10ReplyMode ? "Hasib Ahmed" : "Mamun"}</p>
                  <p>{u10ReplyMode ? "South Garjantali, Ramgarh, Khagrachari" : "44, Aftabnagar, Badda, Dhaka"}</p>
                </div>
                <div className="relative pt-4">
                  <span className="absolute top-0 right-0 px-1.5 py-0.5 border border-rose-600 text-rose-700 font-extrabold text-[9px] rounded">
                    STAMP
                  </span>
                  <p className="font-extrabold text-slate-600 uppercase text-[10px]">To (ডানে প্রাপক)</p>
                  <p className="font-bold mt-1">{u10ReplyMode ? "Mamun" : "Hasib Ahmed"}</p>
                  <p>{u10ReplyMode ? "44, Aftabnagar, Badda, Dhaka" : "South Garjantali, Ramgarh, Khagrachari"}</p>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* UNIT 11: A HOLIDAY TRIP */}
      {deckId === "c4-u11-a-holiday-trip" && (
        <div className="flex-1 flex flex-col gap-3">
          <StageTabBar
            tabs={[
              { id: "safari", label: "🦁 গাজীপুর সাফারি পার্ক" },
              { id: "organiser", label: "🗺️ ট্রিপ প্ল্যান ও Present Perfect" },
            ]}
            active={activeU11}
            onSelect={(id) => {
              setU11Tab(id);
              playChime("click");
            }}
          />
          {activeU11 === "safari" ? (
            <div className="flex-1 flex flex-col justify-between gap-2.5 bg-[#F8FAFC] border border-[var(--vs-border)] rounded-2xl p-3.5">
              <div className="flex flex-wrap gap-1.5">
                {U11_SAFARI_SPOTS.map((sp, idx) => (
                  <button
                    key={sp.spot}
                    type="button"
                    onClick={() => {
                      setU11SpotIdx(idx);
                      playChime("click");
                      handleSpeak(sp.line);
                    }}
                    className={`px-2.5 py-1.5 rounded-xl border text-xs font-bold ${
                      u11SpotIdx === idx ? "bg-amber-500/20 border-amber-400 text-slate-900" : "bg-white shadow-2xs border-[var(--vs-border)] text-slate-700"
                    }`}
                  >
                    {sp.spot}
                  </button>
                ))}
              </div>
              <div className="p-3 rounded-xl bg-white shadow-2xs border border-[var(--vs-border)] space-y-1">
                <p className="text-xs sm:text-sm font-bold text-slate-900">{U11_SAFARI_SPOTS[u11SpotIdx].line}</p>
                <p className="text-xs text-[#006A4E]">{U11_SAFARI_SPOTS[u11SpotIdx].bn}</p>
              </div>
            </div>
          ) : (
            <div className="flex-1 flex flex-col justify-between gap-2.5 bg-[#F8FAFC] border border-[var(--vs-border)] rounded-2xl p-3.5">
              <div className="grid grid-cols-2 gap-1.5">
                {[
                  { dest: "Shat Gambuj Mosque", perf: "We have chosen Shat Gambuj Mosque and packed our notebook." },
                  { dest: "Cox's Bazar Sea Beach", perf: "They have planned a trip to Cox's Bazar by bus." },
                  { dest: "Sylhet Tea Gardens", perf: "She has invited her cousins to visit Sylhet." },
                  { dest: "Jatiyo Smriti Soudho", perf: "I have written an essay about our holiday visit." },
                ].map((d, idx) => (
                  <button
                    key={d.dest}
                    type="button"
                    onClick={() => {
                      setU11DestIdx(idx);
                      playChime("correct");
                      handleSpeak(d.perf);
                    }}
                    className={`p-2 rounded-xl border text-left text-xs font-bold ${
                      u11DestIdx === idx ? "bg-teal-500/20 border-teal-400 text-slate-900" : "bg-white shadow-2xs border-[var(--vs-border)] text-slate-700"
                    }`}
                  >
                    📍 {d.dest}
                  </button>
                ))}
              </div>
              <div className="p-2.5 rounded-xl bg-white shadow-2xs border border-[var(--vs-border)] text-xs text-amber-800">
                ✅ <strong>have/has + V3:</strong> {[
                  "We have chosen Shat Gambuj Mosque and packed our notebook.",
                  "They have planned a trip to Cox's Bazar by bus.",
                  "She has invited her cousins to visit Sylhet.",
                  "I have written an essay about our holiday visit.",
                ][u11DestIdx]}
              </div>
            </div>
          )}
        </div>
      )}

      {/* UNIT 12: MAKING FRIENDS */}
      {deckId === "c4-u12-making-friends" && (
        <div className="flex-1 flex flex-col gap-3">
          <StageTabBar
            tabs={[
              { id: "playground", label: "⚽ বিপ্লব ও অণিকা-নিপা দৃশ্য" },
              { id: "phrases", label: "💬 ৭ শ্রেণির অভিব্যক্তি (Activity 3.1)" },
            ]}
            active={activeU12}
            onSelect={(id) => {
              setU12Tab(id);
              playChime("click");
            }}
          />
          {activeU12 === "playground" ? (
            <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 gap-3 bg-[#F8FAFC] border border-[var(--vs-border)] rounded-2xl p-3.5">
              <button
                type="button"
                onClick={() => handleSpeak("Don't worry Biplob! I'll show you some tricks. Join our friendly match tomorrow.")}
                className="p-3 rounded-xl bg-white shadow-2xs border border-[var(--vs-border)] hover:border-emerald-400 text-left space-y-1.5"
              >
                <p className="text-xs font-extrabold text-[#006A4E]">⚽ Rubel, Rajib &amp; Biplob</p>
                <p className="text-xs text-slate-900">&ldquo;Don&apos;t worry! I&apos;ll show you some tricks and invite you to a friendly match!&rdquo;</p>
                <p className="text-[11px] text-slate-600">একা বসে থাকা নতুন বন্ধু বিপ্লবকে সাহস দিয়ে দলে নেওয়া।</p>
              </button>
              <button
                type="button"
                onClick={() => handleSpeak("Hi Nipa! We're going to play football, do you want to join?")}
                className="p-3 rounded-xl bg-white shadow-2xs border border-[var(--vs-border)] hover:border-sky-400 text-left space-y-1.5"
              >
                <p className="text-xs font-extrabold text-sky-800">👧 Anika, Parvin &amp; Nipa</p>
                <p className="text-xs text-slate-900">&ldquo;Hi Nipa! We&apos;re going to play football, do you want to join?&rdquo;</p>
                <p className="text-[11px] text-slate-600">ভালো বন্ধু সব সময় kind, helpful ও inclusive হয়।</p>
              </button>
            </div>
          ) : (
            <div className="flex-1 flex flex-col justify-between gap-2 bg-[#F8FAFC] border border-[var(--vs-border)] rounded-2xl p-3.5">
              <div className="flex flex-wrap gap-1.5">
                {U12_EXPRESSION_GROUPS.map((g, idx) => (
                  <button
                    key={g.cat}
                    type="button"
                    onClick={() => {
                      setU12CatIdx(idx);
                      playChime("click");
                      handleSpeak(g.phrases);
                    }}
                    className={`px-2 py-1 rounded-lg border text-[11px] font-bold ${
                      u12CatIdx === idx ? "bg-indigo-600 border-indigo-400 text-slate-900" : "bg-white shadow-2xs border-[var(--vs-border)] text-slate-700"
                    }`}
                  >
                    {g.cat}
                  </button>
                ))}
              </div>
              <div className="p-3 rounded-xl bg-white shadow-2xs border border-[var(--vs-border)] space-y-1">
                <p className="text-xs font-bold text-amber-800">{U12_EXPRESSION_GROUPS[u12CatIdx].bn}</p>
                <p className="text-sm font-bold text-slate-900">{U12_EXPRESSION_GROUPS[u12CatIdx].phrases}</p>
              </div>
            </div>
          )}
        </div>
      )}

      {/* UNIT 13: PLANNING TO VISIT THE BOOK FAIR */}
      {deckId === "c4-u13-planning-book-fair" && (
        <div className="flex-1 flex flex-col gap-3">
          <StageTabBar
            tabs={[
              { id: "sequence", label: "📚 ৫ ধাপের সিকোয়েন্স ফ্লো" },
              { id: "forms", label: "📋 ফরম পূরণ (Library / Olympiad)" },
            ]}
            active={activeU13}
            onSelect={(id) => {
              setU13Tab(id);
              playChime("click");
            }}
          />
          {activeU13 === "sequence" ? (
            <div className="flex-1 flex flex-col justify-between gap-2.5 bg-[#F8FAFC] border border-[var(--vs-border)] rounded-2xl p-3.5">
              <div className="grid grid-cols-2 xs:grid-cols-3 sm:grid-cols-5 gap-1.5">
                {U13_BOOK_FAIR_SEQ.map((s, idx) => (
                  <button
                    key={s.word}
                    type="button"
                    onClick={() => {
                      setU13SeqIdx(idx);
                      playChime("click");
                      handleSpeak(s.text);
                    }}
                    className={`p-2 rounded-xl border text-center ${
                      u13SeqIdx === idx ? "bg-amber-500/25 border-amber-400 text-slate-900" : "bg-white shadow-2xs border-[var(--vs-border)] text-slate-700"
                    }`}
                  >
                    <div className="text-base">{s.emoji}</div>
                    <p className="text-[10px] font-extrabold mt-0.5">{s.word}</p>
                  </button>
                ))}
              </div>
              <div className="p-3 rounded-xl bg-white shadow-2xs border border-[var(--vs-border)] space-y-1">
                <p className="text-sm font-bold text-slate-900">{U13_BOOK_FAIR_SEQ[u13SeqIdx].text}</p>
                <p className="text-xs text-[#006A4E]">{U13_BOOK_FAIR_SEQ[u13SeqIdx].bn}</p>
              </div>
            </div>
          ) : (
            <div className="flex-1 flex flex-col gap-2 bg-[#F8FAFC] border border-[var(--vs-border)] rounded-2xl p-3.5">
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setU13FormKey("biplob");
                    playChime("click");
                  }}
                  className={`px-2.5 py-1 rounded-lg text-xs font-bold ${u13FormKey === "biplob" ? "bg-sky-600 text-slate-900" : "bg-white shadow-2xs text-slate-700"}`}
                >
                  📖 Library Form (Biplob Barua)
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setU13FormKey("kaniz");
                    playChime("click");
                  }}
                  className={`px-2.5 py-1 rounded-lg text-xs font-bold ${u13FormKey === "kaniz" ? "bg-sky-600 text-slate-900" : "bg-white shadow-2xs text-slate-700"}`}
                >
                  🏅 Olympiad Form (Kaniz Fatema)
                </button>
              </div>
              <div className="p-2.5 rounded-xl bg-white text-slate-900 text-xs space-y-1">
                <p className="font-extrabold text-sky-800 border-b pb-1">{U13_FORMS[u13FormKey].title}</p>
                {U13_FORMS[u13FormKey].rows.map((r) => (
                  <div key={r.k} className="flex justify-between gap-2">
                    <span className="font-bold text-slate-600">{r.k}:</span>
                    <span className="font-semibold text-right">{r.v}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* UNIT 14: POEM: TEARS OF THE EARTH */}
      {deckId === "c4-u14-tears-of-the-earth" && (
        <div className="flex-1 flex flex-col gap-3">
          <StageTabBar
            tabs={[
              { id: "poem", label: "📜 ৩ স্তবক ও অন্ত্যমিল (Rhyming)" },
              { id: "earth", label: "🌍 Happy Earth বনাম Sad Earth" },
            ]}
            active={activeU14}
            onSelect={(id) => {
              setU14Tab(id);
              playChime("click");
            }}
          />
          {activeU14 === "poem" ? (
            <div className="flex-1 flex flex-col justify-between gap-2 bg-[#F8FAFC] border border-[var(--vs-border)] rounded-2xl p-3.5">
              <div className="flex flex-wrap gap-1.5">
                {U14_STANZAS.map((st, idx) => (
                  <button
                    key={st.name}
                    type="button"
                    onClick={() => {
                      setU14StanzaIdx(idx);
                      playChime("click");
                      handleSpeak(st.lines.join(" "));
                    }}
                    className={`px-2.5 py-1 rounded-lg border text-[11px] font-bold ${
                      u14StanzaIdx === idx ? "bg-emerald-600 border-emerald-400 text-slate-900" : "bg-white shadow-2xs border-[var(--vs-border)] text-slate-700"
                    }`}
                  >
                    {st.name}
                  </button>
                ))}
              </div>
              <div className="p-3 rounded-xl bg-white shadow-2xs border border-[var(--vs-border)] space-y-1">
                {U14_STANZAS[u14StanzaIdx].lines.map((line) => (
                  <p key={line} className="text-xs sm:text-sm font-bold text-slate-900 leading-snug">{line}</p>
                ))}
                <p className="text-[11px] text-amber-800 pt-1">🎵 Rhyming Pairs: {U14_STANZAS[u14StanzaIdx].rhyme}</p>
                <p className="text-xs text-[#006A4E]">{U14_STANZAS[u14StanzaIdx].bn}</p>
              </div>
            </div>
          ) : (
            <div className="flex-1 flex flex-col justify-between gap-3 bg-[#F8FAFC] border border-[var(--vs-border)] rounded-2xl p-3.5">
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setU14HappyMode(true);
                    playChime("correct");
                  }}
                  className={`flex-1 py-2 rounded-xl text-xs font-bold ${u14HappyMode ? "bg-emerald-600 text-slate-900" : "bg-white shadow-2xs text-slate-700"}`}
                >
                  😊 Happy Earth
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setU14HappyMode(false);
                    playChime("click");
                  }}
                  className={`flex-1 py-2 rounded-xl text-xs font-bold ${!u14HappyMode ? "bg-rose-600 text-slate-900" : "bg-white shadow-2xs text-slate-700"}`}
                >
                  😢 Sad Earth
                </button>
              </div>
              <div className={`p-3 rounded-xl border ${u14HappyMode ? "bg-emerald-50 border-emerald-500/40" : "bg-rose-50 border-rose-500/40"}`}>
                <p className="text-sm font-bold text-slate-900">
                  {u14HappyMode
                    ? "🌱 Planting trees • 🚰 Saving water • 🧺 Using dustbins"
                    : "🗑️ Throwing plastic & garbage • 🪓 Cutting down forests • 💡 Wasting energy"}
                </p>
                <p className="text-xs text-slate-700 mt-1">
                  {u14HappyMode
                    ? "Earth Hero Promise: 'I will plant a tree and never waste water!'"
                    : "মানুষের অযত্ন ও বর্জ্যে নদী-সাগর কাঁদতে শুরু করে!"}
                </p>
              </div>
            </div>
          )}
        </div>
      )}

      {/* UNIT 15: ENVIRONMENT POLLUTION */}
      {deckId === "c4-u15-environment-pollution" && (
        <div className="flex-1 flex flex-col gap-3">
          <StageTabBar
            tabs={[
              { id: "pollutions", label: "🏭 ৪ ধরনের দূষণ পর্যবেক্ষণ" },
              { id: "continuous", label: "🔄 Present Continuous ল্যাব" },
            ]}
            active={activeU15}
            onSelect={(id) => {
              setU15Tab(id);
              playChime("click");
            }}
          />
          {activeU15 === "pollutions" ? (
            <div className="flex-1 flex flex-col justify-between gap-2 bg-[#F8FAFC] border border-[var(--vs-border)] rounded-2xl p-3.5">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
                {U15_POLLUTION_TYPES.map((p, idx) => (
                  <button
                    key={p.type}
                    type="button"
                    onClick={() => {
                      setU15PollIdx(idx);
                      playChime("click");
                      handleSpeak(`${p.type}. ${p.cause}`);
                    }}
                    className={`p-2 rounded-xl border text-center ${
                      u15PollIdx === idx ? "bg-teal-500/20 border-teal-400 text-slate-900" : "bg-white shadow-2xs border-[var(--vs-border)] text-slate-700"
                    }`}
                  >
                    <div className="text-lg">{p.emoji}</div>
                    <p className="text-[11px] font-bold mt-0.5">{p.type}</p>
                  </button>
                ))}
              </div>
              <div className="p-3 rounded-xl bg-white shadow-2xs border border-[var(--vs-border)] space-y-1">
                <p className="text-xs font-bold text-rose-700">কারণ: {U15_POLLUTION_TYPES[u15PollIdx].cause}</p>
                <p className="text-xs text-[#006A4E]">✅ প্রতিকার: {U15_POLLUTION_TYPES[u15PollIdx].fix}</p>
              </div>
            </div>
          ) : (
            <div className="flex-1 flex flex-col justify-between gap-3 bg-[#F8FAFC] border border-[var(--vs-border)] rounded-2xl p-3.5">
              <div className="flex flex-wrap gap-1.5">
                {[
                  { s: "We + are + polluting", full: "We are polluting our environment.", bn: "বহুবচন Subject + are + verb-ing" },
                  { s: "Black smoke + is + rising", full: "Black smoke is rising from busy buses.", bn: "একবচন / Uncountable + is + verb-ing" },
                  { s: "I + am + planting", full: "I am planting green trees near school.", bn: "I + am + verb-ing" },
                ].map((ex, idx) => (
                  <button
                    key={ex.s}
                    type="button"
                    onClick={() => {
                      setU15Subj(idx);
                      playChime("correct");
                      handleSpeak(ex.full);
                    }}
                    className={`px-2.5 py-1.5 rounded-xl border text-xs font-bold ${
                      u15Subj === idx ? "bg-violet-600 border-violet-400 text-slate-900" : "bg-white shadow-2xs border-[var(--vs-border)] text-slate-700"
                    }`}
                  >
                    {ex.s}
                  </button>
                ))}
              </div>
              <div className="p-3 rounded-xl bg-white shadow-2xs border border-[var(--vs-border)]">
                <p className="text-sm font-bold text-slate-900">
                  {[
                    "We are polluting our environment.",
                    "Black smoke is rising from busy buses.",
                    "I am planting green trees near school.",
                  ][u15Subj]}
                </p>
                <p className="text-xs text-sky-800 mt-1">
                  {["বহুবচন Subject + are + verb-ing", "একবচন / Uncountable + is + verb-ing", "I + am + verb-ing"][u15Subj]}
                </p>
              </div>
            </div>
          )}
        </div>
      )}

      {/* UNIT 16: TALKING WITH A NEPALESE BOY */}
      {deckId === "c4-u16-talking-nepalese-boy" && (
        <div className="flex-1 flex flex-col gap-3">
          <StageTabBar
            tabs={[
              { id: "nepal", label: "🇳🇵 জারিন ও বিরাজ: নেপাল তথ্য" },
              { id: "grammar", label: "❓ Adjective ও Yes/No + Wh ল্যাব" },
            ]}
            active={activeU16}
            onSelect={(id) => {
              setU16Tab(id);
              playChime("click");
            }}
          />
          {activeU16 === "nepal" ? (
            <div className="flex-1 flex flex-col justify-between gap-2.5 bg-[#F8FAFC] border border-[var(--vs-border)] rounded-2xl p-3.5">
              <div className="grid grid-cols-2 gap-1.5">
                {U16_NEPAL_FACTS.map((f, idx) => (
                  <button
                    key={f.title}
                    type="button"
                    onClick={() => {
                      setU16FactIdx(idx);
                      playChime("click");
                      handleSpeak(f.en);
                    }}
                    className={`p-2 rounded-xl border text-left ${
                      u16FactIdx === idx ? "bg-sky-500/20 border-sky-400 text-slate-900" : "bg-white shadow-2xs border-[var(--vs-border)] text-slate-700"
                    }`}
                  >
                    <p className="text-xs font-bold">{f.emoji} {f.title}</p>
                  </button>
                ))}
              </div>
              <div className="p-3 rounded-xl bg-white shadow-2xs border border-[var(--vs-border)] space-y-1">
                <p className="text-xs sm:text-sm font-bold text-slate-900">{U16_NEPAL_FACTS[u16FactIdx].en}</p>
                <p className="text-xs text-[#006A4E]">{U16_NEPAL_FACTS[u16FactIdx].bn}</p>
              </div>
            </div>
          ) : (
            <div className="flex-1 flex flex-col justify-between gap-2.5 bg-[#F8FAFC] border border-[var(--vs-border)] rounded-2xl p-3.5">
              <div className="flex flex-wrap gap-1.5">
                {[
                  { kind: "Yes/No Q", q: "Is Nepal a beautiful country?", r: "Yes, Nepal is a beautiful country. ('beautiful' = Adjective)" },
                  { kind: "Wh-Q (Where)", q: "Where did Zarin go with her parents?", r: "Zarin went to visit Nepal with her parents." },
                  { kind: "Wh-Q (How many)", q: "How many mountains are in Nepal?", r: "There are 1,310 mountains in Nepal." },
                ].map((item, idx) => (
                  <button
                    key={item.kind}
                    type="button"
                    onClick={() => {
                      setU16QIdx(idx);
                      playChime("correct");
                      handleSpeak(`${item.q} ${item.r}`);
                    }}
                    className={`px-2.5 py-1 rounded-lg border text-xs font-bold ${
                      u16QIdx === idx ? "bg-violet-600 border-violet-400 text-slate-900" : "bg-white shadow-2xs border-[var(--vs-border)] text-slate-700"
                    }`}
                  >
                    {item.kind}
                  </button>
                ))}
              </div>
              <div className="p-3 rounded-xl bg-white shadow-2xs border border-[var(--vs-border)] space-y-1">
                <p className="text-xs font-bold text-amber-800">
                  Q: {[
                    "Is Nepal a beautiful country?",
                    "Where did Zarin go with her parents?",
                    "How many mountains are in Nepal?",
                  ][u16QIdx]}
                </p>
                <p className="text-xs text-slate-900">
                  A: {[
                    "Yes, Nepal is a beautiful country. ('beautiful' = Adjective)",
                    "Zarin went to visit Nepal with her parents.",
                    "There are 1,310 mountains in Nepal.",
                  ][u16QIdx]}
                </p>
              </div>
            </div>
          )}
        </div>
      )}

      {/* UNIT 17: THE LAND OF MOUNTAINS */}
      {deckId === "c4-u17-land-of-mountains" && (
        <div className="flex-1 flex flex-col gap-3">
          <StageTabBar
            tabs={[
              { id: "atlas", label: "⛰️ নেপাল ও বাংলাদেশের ভ্রমণ অ্যাটলাস" },
              { id: "capitals", label: "🔠 Capitalisation & বিরামচিহ্ন" },
            ]}
            active={activeU17}
            onSelect={(id) => {
              setU17Tab(id);
              playChime("click");
            }}
          />
          {activeU17 === "atlas" ? (
            <div className="flex-1 flex flex-col justify-between gap-2.5 bg-[#F8FAFC] border border-[var(--vs-border)] rounded-2xl p-3.5">
              <div className="grid grid-cols-2 gap-1.5">
                {U17_PLACES.map((pl, idx) => (
                  <button
                    key={pl.name}
                    type="button"
                    onClick={() => {
                      setU17PlaceIdx(idx);
                      playChime("click");
                      handleSpeak(pl.line);
                    }}
                    className={`p-2 rounded-xl border text-left ${
                      u17PlaceIdx === idx ? "bg-cyan-500/20 border-cyan-400 text-slate-900" : "bg-white shadow-2xs border-[var(--vs-border)] text-slate-700"
                    }`}
                  >
                    <p className="text-xs font-bold">{pl.emoji} {pl.name}</p>
                    <p className="text-[10px] text-amber-800">{pl.country}</p>
                  </button>
                ))}
              </div>
              <div className="p-3 rounded-xl bg-white shadow-2xs border border-[var(--vs-border)] space-y-1">
                <p className="text-xs sm:text-sm font-bold text-slate-900">{U17_PLACES[u17PlaceIdx].line}</p>
                <p className="text-xs text-[#006A4E]">{U17_PLACES[u17PlaceIdx].bn}</p>
              </div>
            </div>
          ) : (
            <div className="flex-1 flex flex-col justify-between gap-2.5 bg-[#F8FAFC] border border-[var(--vs-border)] rounded-2xl p-3.5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-amber-800">বাক্য শুদ্ধকারী ({toBnDigits(u17FixIdx + 1)}/{toBnDigits(U17_FIX_SENTENCES.length)})</span>
                <button
                  type="button"
                  onClick={() => {
                    setU17FixIdx((i) => (i + 1) % U17_FIX_SENTENCES.length);
                    setU17FixedShown(false);
                    playChime("click");
                  }}
                  className="px-2.5 py-1 rounded-lg bg-white shadow-2xs text-xs font-bold text-slate-800"
                >
                  পরের বাক্য →
                </button>
              </div>
              <div className="p-3 rounded-xl bg-white shadow-2xs border border-[var(--vs-border)] space-y-1.5">
                <p className="text-xs text-rose-700 font-mono">❌ {U17_FIX_SENTENCES[u17FixIdx].raw}</p>
                {u17FixedShown && (
                  <>
                    <p className="text-sm font-bold text-[#006A4E]">✅ {U17_FIX_SENTENCES[u17FixIdx].fixed}</p>
                    <p className="text-[11px] text-slate-700">{U17_FIX_SENTENCES[u17FixIdx].rule}</p>
                  </>
                )}
              </div>
              <button
                type="button"
                onClick={() => {
                  setU17FixedShown(true);
                  playChime("correct");
                  handleSpeak(U17_FIX_SENTENCES[u17FixIdx].fixed);
                }}
                className="py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-xs font-bold text-white"
              >
                ✨ Capital Letter ও বিরামচিহ্ন ঠিক করো!
              </button>
            </div>
          )}
        </div>
      )}

      {/* UNIT 18: CARING FOR OTHERS */}
      {deckId === "c4-u18-caring-for-others" && (
        <div className="flex-1 flex flex-col gap-3">
          <StageTabBar
            tabs={[
              { id: "jar", label: "💎 Kindness Shines ৪ ধাপ রূপান্তর" },
              { id: "pastcont", label: "⏪ Past Continuous (was/were + ing)" },
            ]}
            active={activeU18}
            onSelect={(id) => {
              setU18Tab(id);
              playChime("click");
            }}
          />
          {activeU18 === "jar" ? (
            <div className="flex-1 flex flex-col justify-between gap-2.5 bg-[#F8FAFC] border border-[var(--vs-border)] rounded-2xl p-3.5">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
                {U18_JAR_STAGES.map((st, idx) => (
                  <button
                    key={st.stage}
                    type="button"
                    onClick={() => {
                      setU18StageIdx(idx);
                      playChime(idx === 3 ? "fanfare" : "correct");
                      handleSpeak(st.line);
                    }}
                    className={`p-2 rounded-xl border text-center ${
                      u18StageIdx === idx ? "bg-amber-500/25 border-amber-400 text-slate-900" : "bg-white shadow-2xs border-[var(--vs-border)] text-slate-700"
                    }`}
                  >
                    <div className="text-xl">{st.emoji}</div>
                    <p className="text-[10px] font-bold mt-0.5">{st.title}</p>
                  </button>
                ))}
              </div>
              <div className="p-3 rounded-xl bg-white shadow-2xs border border-[var(--vs-border)] space-y-1">
                <p className="text-xs sm:text-sm font-bold text-slate-900">{U18_JAR_STAGES[u18StageIdx].line}</p>
                <p className="text-xs text-[#006A4E]">{U18_JAR_STAGES[u18StageIdx].bn}</p>
              </div>
            </div>
          ) : (
            <div className="flex-1 flex flex-col justify-between gap-2.5 bg-[#F8FAFC] border border-[var(--vs-border)] rounded-2xl p-3.5">
              <div className="flex flex-wrap gap-1.5">
                {[
                  { tag: "She + was + walking", line: "She was walking very fast through the woods.", note: "একবচন (I/He/She/It) → was + Verb-ing" },
                  { tag: "The old woman + was + begging", line: "The old woman was begging for cold water.", note: "অতীতের নির্দিষ্ট সময়ে চলমান কাজ!" },
                  { tag: "Abid & Neelima + were + helping", line: "Abid and Neelima were helping poor people.", note: "বহুবচন (You/We/They) → were + Verb-ing" },
                ].map((ex, idx) => (
                  <button
                    key={ex.tag}
                    type="button"
                    onClick={() => {
                      setU18TenseSubj(idx);
                      playChime("correct");
                      handleSpeak(ex.line);
                    }}
                    className={`px-2.5 py-1.5 rounded-xl border text-xs font-bold ${
                      u18TenseSubj === idx ? "bg-indigo-600 border-indigo-400 text-slate-900" : "bg-white shadow-2xs border-[var(--vs-border)] text-slate-700"
                    }`}
                  >
                    {ex.tag}
                  </button>
                ))}
              </div>
              <div className="p-3 rounded-xl bg-white shadow-2xs border border-[var(--vs-border)] space-y-1">
                <p className="text-sm font-bold text-slate-900">
                  {[
                    "She was walking very fast through the woods.",
                    "The old woman was begging for cold water.",
                    "Abid and Neelima were helping poor people.",
                  ][u18TenseSubj]}
                </p>
                <p className="text-xs text-amber-800">
                  {[
                    "একবচন (I/He/She/It) → was + Verb-ing",
                    "অতীতের নির্দিষ্ট সময়ে চলমান কাজ!",
                    "বহুবচন (You/We/They) → were + Verb-ing",
                  ][u18TenseSubj]}
                </p>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
