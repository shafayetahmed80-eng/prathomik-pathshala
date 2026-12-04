import type { SlideDeck, SlideDeckManifestItem } from "./slidesTypes";
import { JERIN_INTRODUCING_DECK } from "./slidesDefaultDeck";

export const DEFAULT_SLIDE_DECK_ID = "introducing-jerin";
export const DEFAULT_SLIDE_DECK: SlideDeck = JERIN_INTRODUCING_DECK;

export const SLIDE_DECK_MANIFEST: SlideDeckManifestItem[] = [
  {
    "id": "pp-bangla-swarabarna",
    "grade": "প্রাক-প্রাথমিক (Pre-Primary)",
    "subject": "বাংলা ও বর্ণমালা (আমার বই)",
    "unit": "অধ্যায় ১: স্বরবর্ণের আনন্দ (অ থেকে ঔ)",
    "lesson": "পাঠ ১: অ থেকে ঔ — ছবি ও ছন্দে স্বরবর্ণ চিনি",
    "topic": "এনসিটিবি প্রাক-প্রাথমিক আমার বই (৪+ ও ৫+ স্তর)",
    "category": "bangla",
    "thumbnailEmoji": "অ",
    "totalSlides": 7,
    "firstSlideSubtitle": "ছবি দেখে ও ছড়া শুনে অ থেকে ঔ চিনি"
  },
  {
    "id": "pp-math-numbers-shapes",
    "grade": "প্রাক-প্রাথমিক (Pre-Primary)",
    "subject": "গণিত ও সংখ্যা ধারণা",
    "unit": "অধ্যায় ২–৩: জ্যামিতিক আকৃতি ও সংখ্যা গণনা",
    "lesson": "পাঠ ২: গোল-তিনকোনা-চারকোনা ও ১ থেকে ১০ গণনা",
    "topic": "এনসিটিবি প্রাক-প্রাথমিক গণিত (আকৃতি চেনা ও ছবি গুনে সংখ্যা শেখা)",
    "category": "math",
    "thumbnailEmoji": "🔢",
    "totalSlides": 7,
    "firstSlideSubtitle": "চারপাশের জিনিস দেখে গোল, তিনকোনা, চারকোনা ও সংখ্যা চিনি"
  },
  {
    "id": "c1-bangla-ata-gache-tota",
    "grade": "Class 1 (১ম শ্রেণি)",
    "subject": "আমার বাংলা বই",
    "unit": "পাঠ ৮–৯: ছড়া ও নীতিকথা",
    "lesson": "পাঠ ৮: আতা গাছে তোতা পাখি (ছড়া ও শব্দ শেখা)",
    "topic": "এনসিটিবি ১ম শ্রেণি আমার বাংলা বই — ছন্দের আনন্দে ছড়া ও সত্যবাদিতা",
    "category": "bangla",
    "thumbnailEmoji": "🦜",
    "totalSlides": 7,
    "firstSlideSubtitle": "গ্রামবাংলার চিরচেনা ছড়া ও পাখির গল্প"
  },
  {
    "id": "c1-english-greetings-alphabet",
    "grade": "Class 1 (১ম শ্রেণি)",
    "subject": "English for Today",
    "unit": "Unit 1–2: Greetings & Alphabet Fun",
    "lesson": "Lesson 1: Good Morning & Letters Aa–Dd",
    "topic": "NCTB Class 1 English for Today (pp. 2–18) — Greetings & Phonics Aa–Dd",
    "category": "english",
    "thumbnailEmoji": "🔤",
    "totalSlides": 7,
    "firstSlideSubtitle": "সকালের শুভেচ্ছা ও ইংরেজি ক্লাসে স্বাগতম"
  },
  {
    "id": "c2-bangla-amar-porichoy-school",
    "grade": "Class 2 (২য় শ্রেণি)",
    "subject": "আমার বাংলা বই",
    "unit": "পাঠ ১–২: আমার পরিচয় ও বিদ্যালয়",
    "lesson": "পাঠ ১–২: আমার পরিচয় ও স্কুলে কেমন লাগছে",
    "topic": "এনসিটিবি ২য় শ্রেণি আমার বাংলা বই (পৃষ্ঠা ১–৪) — নিজের ও বিদ্যালয়ের পরিচয়",
    "category": "bangla",
    "thumbnailEmoji": "🏫",
    "totalSlides": 7,
    "firstSlideSubtitle": "২য় শ্রেণির প্রথম দিনে নিজের ও বন্ধুদের পরিচয় জেনে নিই"
  },
  {
    "id": "c2-math-place-value-addition",
    "grade": "Class 2 (২য় শ্রেণি)",
    "subject": "প্রাথমিক গণিত",
    "unit": "অধ্যায় ১–২: সংখ্যা, স্থানীয় মান ও যোগ-বিয়োগ",
    "lesson": "পাঠ ১: দশক-একক স্থানীয় মান ও দুই অঙ্কের যোগ-বিয়োগ",
    "topic": "এনসিটিবি ২য় শ্রেণি প্রাথমিক গণিত (পৃষ্ঠা ১–৫৫) — দশের বান্ডিল, জোড়-বিজোড় ও যোগ",
    "category": "math",
    "thumbnailEmoji": "🧮",
    "totalSlides": 7,
    "firstSlideSubtitle": "অনেকগুলো কাঠি বা ব্লক দ্রুত গোনার সহজ কৌশল"
  },
  {
    "id": "c3-math-numbers-addition",
    "grade": "Class 3 (৩য় শ্রেণি)",
    "subject": "প্রাথমিক গণিত",
    "unit": "অধ্যায় ১–২: সংখ্যা ও যোগ (পৃষ্ঠা ১–৩০)",
    "lesson": "পাঠ ১: শতক-দশক-একক স্থানীয় মান ও তিন অঙ্কের যোগ",
    "topic": "এনসিটিবি ৩য় শ্রেণি প্রাথমিক গণিত — ১০,০০০ পর্যন্ত সংখ্যা ও হাতে রেখে যোগ",
    "category": "math",
    "thumbnailEmoji": "📐",
    "totalSlides": 7,
    "firstSlideSubtitle": "১০টি দশকের বান্ডিল মিলে তৈরি হয় ১টি শতক (১০০)"
  },
  {
    "id": "c3-science-plants-and-parts",
    "grade": "Class 3 (৩য় শ্রেণি)",
    "subject": "প্রাথমিক বিজ্ঞান",
    "unit": "অধ্যায় ১: উদ্ভিদ পরিচিতি (পৃষ্ঠা ১–১০)",
    "lesson": "পাঠ ১–২: উদ্ভিদের বিভিন্ন অংশ এবং শ্রেণিবিভাগ",
    "topic": "এনসিটিবি ৩য় শ্রেণি প্রাথমিক বিজ্ঞান — মূল, কাণ্ড, পাতা, সপুষ্পক-অপুষ্পক ও বিরুৎ-গুল্ম-বৃক্ষ",
    "category": "science",
    "thumbnailEmoji": "🌿",
    "totalSlides": 7,
    "firstSlideSubtitle": "আম, জবা, ধান ও মরিচ গাছ পর্যবেক্ষণ করি"
  },
  {
    "id": "c4-bangla-rupmoy-bangladesh",
    "grade": "Class 4 (৪র্থ শ্রেণি)",
    "subject": "আমার বাংলা বই",
    "unit": "পাঠ ১: প্রকৃতি ও দেশপ্রেম (পৃষ্ঠা ১–৬)",
    "lesson": "পাঠ ১: রূপময় বাংলাদেশ (ষড়ঋতু ও প্রাকৃতিক সৌন্দর্য)",
    "topic": "এনসিটিবি ৪র্থ শ্রেণি আমার বাংলা বই — ষড়ঋতুর বাংলাদেশের অপরূপ রূপবৈচিত্র্য",
    "category": "bangla",
    "thumbnailEmoji": "🌾",
    "totalSlides": 8,
    "firstSlideSubtitle": "নদী, মাঠ, পাহাড় ও ছয় ঋতুর অপরূপ লীলাভূমি"
  },
  {
    "id": "c4-math-ch1-numbers-place-value",
    "grade": "Class 4 (৪র্থ শ্রেণি)",
    "subject": "প্রাথমিক গণিত",
    "unit": "অধ্যায় ১: সংখ্যা ও স্থানীয় মান (পৃষ্ঠা ১–২২)",
    "lesson": "অধ্যায় ১: সংখ্যা ও স্থানীয় মান — লক্ষ-নিযুত-কোটি ও প্যাটার্ন",
    "topic": "বড় সংখ্যার স্থানীয় মান, কমা বসানো, মিলিয়ন রীতি, < > = এবং সংখ্যার প্যাটার্ন (পৃষ্ঠা ১–২২)",
    "category": "math",
    "thumbnailEmoji": "🔢 🏛️ ✨",
    "totalSlides": 7,
    "firstSlideSubtitle": "১০ হাজারের পর কীভাবে অযুত, লক্ষ, নিযুত ও কোটি গঠিত হয় (পৃষ্ঠা ১–১০)"
  },
  {
    "id": "c4-math-ch2-addition-subtraction",
    "grade": "Class 4 (৪র্থ শ্রেণি)",
    "subject": "প্রাথমিক গণিত",
    "unit": "অধ্যায় ২: যোগ ও বিয়োগ (পৃষ্ঠা ২৩–৪০)",
    "lesson": "অধ্যায় ২: যোগ ও বিয়োগ — পাঁচ-ছয় অঙ্ক ও ডাকের অঙ্ক",
    "topic": "উপর-নিচে ও পাশাপাশি যোগ-বিয়োগ, খালি ঘর, বয়সের অঙ্ক, লাভ-ক্ষতি ও প্যাটার্ন (পৃষ্ঠা ২৩–৪০)",
    "category": "math",
    "thumbnailEmoji": "➕ ➖ 💰",
    "totalSlides": 7,
    "firstSlideSubtitle": "৫, ৬ ও ৭ অঙ্কের একাধিক সংখ্যা সঠিকভাবে কলাম সাজিয়ে হিসাব করা (পৃষ্ঠা ২৩–৩৮)"
  },
  {
    "id": "c4-math-ch3-multiplication",
    "grade": "Class 4 (৪র্থ শ্রেণি)",
    "subject": "প্রাথমিক গণিত",
    "unit": "অধ্যায় ৩: গুণ (পৃষ্ঠা ৪১–৪৮)",
    "lesson": "অধ্যায় ৩: গুণ — তিন-চার অঙ্ক ও সহজ পদ্ধতি",
    "topic": "৯৯৯ ও ১০০ দিয়ে সহজ পদ্ধতিতে গুণ, খালি ঘর পূরণ, ১ রিম = ৫০০ তা ও গল্প তৈরি (পৃষ্ঠা ৪১–৪৮)",
    "category": "math",
    "thumbnailEmoji": "✖️ ⚡ 📄",
    "totalSlides": 7,
    "firstSlideSubtitle": "স্থান পরিবর্তন করলেও গুণফল একই থাকে ও শূন্যের দ্রুত গুণ (পৃষ্ঠা ৪১–৪৭)"
  },
  {
    "id": "c4-math-ch4-division",
    "grade": "Class 4 (৪র্থ শ্রেণি)",
    "subject": "প্রাথমিক গণিত",
    "unit": "অধ্যায় ৪: ভাগ (পৃষ্ঠা ৪৯–৬৬)",
    "lesson": "অধ্যায় ৪: ভাগ — ভাজ্য-ভাজক ও বিভাজ্যতা যাচাই",
    "topic": "ভাজ্য = ভাজক × ভাগফল + ভাগশেষ, সঠিক কি না যাচাই, একক নিয়ম ও ভাগের গল্প (পৃষ্ঠা ৪৯–৬৬)",
    "category": "math",
    "thumbnailEmoji": "➗ 📏 ✅",
    "totalSlides": 7,
    "firstSlideSubtitle": "`৮৪৯ ÷ ৬` করলে কেন ভাগশেষ থাকে এবং কীভাবে তা বুঝব (পৃষ্ঠা ৪৯–৬৪)"
  },
  {
    "id": "c4-math-ch5-mathematical-sentences",
    "grade": "Class 4 (৪র্থ শ্রেণি)",
    "subject": "প্রাথমিক গণিত",
    "unit": "অধ্যায় ৫: গাণিতিক বাক্য (পৃষ্ঠা ৬৭–৮০)",
    "lesson": "অধ্যায় ৫: গাণিতিক বাক্য — হিসাবের ক্রম ও খোলা বাক্য",
    "topic": "BODMAS ক্রম, বন্ধনীর ব্যবহার, খোলা বাক্যে অজানা সংখ্যা এবং মিশ্র সমস্যার গাণিতিক বাক্য (পৃ. ৬৭–৮০)",
    "category": "math",
    "thumbnailEmoji": "🧮 🔗 ⚖️",
    "totalSlides": 7,
    "firstSlideSubtitle": "যোগ-বিয়োগের আগে গুণ-ভাগ ও সবার আগে বন্ধনী `()` `{}`-এর কাজ (পৃষ্ঠা ৬৭–৭৯)"
  },
  {
    "id": "c4-math-ch6-multiples-factors",
    "grade": "Class 4 (৪র্থ শ্রেণি)",
    "subject": "প্রাথমিক গণিত",
    "unit": "অধ্যায় ৬: গুণিতক ও গুণনীয়ক (পৃষ্ঠা ৮১–৯৬)",
    "lesson": "অধ্যায় ৬: গুণিতক ও গুণনীয়ক — মৌলিক, গ.সা.গু. ও ল.সা.গু.",
    "topic": "গুণিতক vs গুণনীয়ক, মৌলিক গুণনীয়কে বিশ্লেষণ, ২-৫-১০ বিভাজ্যতা ও চকোলেট বণ্টন (পৃ. ৮১–৯৬)",
    "category": "math",
    "thumbnailEmoji": "🌿 💎 🍫",
    "totalSlides": 7,
    "firstSlideSubtitle": "নামতার ঘরের অসীম গুণিতক বনাম নিঃশেষে বিভাজক সীমিত গুণনীয়ক (পৃষ্ঠা ৮১–৯৬)"
  },
  {
    "id": "c4-math-ch7-common-fractions",
    "grade": "Class 4 (৪র্থ শ্রেণি)",
    "subject": "প্রাথমিক গণিত",
    "unit": "অধ্যায় ৭: সাধারণ ভগ্নাংশ (পৃষ্ঠা ৯৭–১১০)",
    "lesson": "অধ্যায় ৭: সাধারণ ভগ্নাংশ — প্রকৃত-অপ্রকৃত ও যোগ-বিয়োগ",
    "topic": "ভগ্নাংশের প্রকারভেদ, সমতুল ভগ্নাংশ, তুলনা ও সমহর ভগ্নাংশের যোগ-বিয়োগ (পৃষ্ঠা ৯৭–১১০)",
    "category": "math",
    "thumbnailEmoji": "🍰 ➗ 🧮",
    "totalSlides": 7,
    "firstSlideSubtitle": "লব ও হরের সম্পর্কের মাধ্যমে ভগ্নাংশের শ্রেণিবিভাগ (পৃষ্ঠা ৯৭–১০২)"
  },
  {
    "id": "c4-math-ch8-decimal-fractions",
    "grade": "Class 4 (৪র্থ শ্রেণি)",
    "subject": "প্রাথমিক গণিত",
    "unit": "অধ্যায় ৮: দশমিক ভগ্নাংশ (পৃষ্ঠা ১১১–১২০)",
    "lesson": "অধ্যায় ৮: দশমিক ভগ্নাংশ — দশমাংশ (০.১) ও যোগ-বিয়োগ",
    "topic": "০.১ এককের ধারণা, ভগ্নাংশ-দশমিক সম্পর্ক, ছোট-বড় তুলনা ও যোগ-বিয়োগ (পৃষ্ঠা ১১১–১২০)",
    "category": "math",
    "thumbnailEmoji": "🔘 🔟 📊",
    "totalSlides": 7,
    "firstSlideSubtitle": "১/১০ অংশ কীভাবে দশমিক বিন্দুর সাহায্যে ০.১ লেখা হয় (পৃষ্ঠা ১১১–১১৪)"
  },
  {
    "id": "c4-math-ch9-measurement",
    "grade": "Class 4 (৪র্থ শ্রেণি)",
    "subject": "প্রাথমিক গণিত",
    "unit": "অধ্যায় ৯: পরিমাপ (পৃষ্ঠা ১২১–১৪২)",
    "lesson": "অধ্যায় ৯: পরিমাপ — একক রূপান্তর, সময় ও পরিসীমা-ক্ষেত্রফল",
    "topic": "কিমি-মি-সেমি-মিমি, কেজি-গ্রাম, লিটার-মিলি, বছর-মাস, সময় ও আয়ত-বর্গের ক্ষেত্রফল (পৃষ্ঠা ১২১–১৪২)",
    "category": "math",
    "thumbnailEmoji": "📏 ⚖️ ⏱️",
    "totalSlides": 7,
    "firstSlideSubtitle": "মেট্রিক একক ও সময়ের রূপান্তর সূত্র (পৃষ্ঠা ১২১–১৩০)"
  },
  {
    "id": "c4-math-ch10-geometry",
    "grade": "Class 4 (৪র্থ শ্রেণি)",
    "subject": "প্রাথমিক গণিত",
    "unit": "অধ্যায় ১০: জ্যামিতি (পৃষ্ঠা ১৪৩–১৬৮)",
    "lesson": "অধ্যায় ১০: জ্যামিতি — লম্ব, সমান্তরাল, কোণ, ত্রিভুজ ও চতুর্ভুজ",
    "topic": "চাঁদা ও ত্রিকোণী সেটের ব্যবহার, সূক্ষ্ম-সম-স্থূল-সরল কোণ, বাহু ও কোণভেদে ত্রিভুজ এবং বর্গ-আয়ত (পৃষ্ঠা ১৪৩–১৬৮)",
    "category": "math",
    "thumbnailEmoji": "📐 🔺 🟦",
    "totalSlides": 7,
    "firstSlideSubtitle": "জ্যামিতিক মৌলিক চিত্র ও ত্রিকোণী সেটের ব্যবহার (পৃষ্ঠা ১৪৩–১৫০)"
  },
  {
    "id": "c4-math-ch11-data-collection",
    "grade": "Class 4 (৪র্থ শ্রেণি)",
    "subject": "প্রাথমিক গণিত",
    "unit": "অধ্যায় ১১: উপাত্ত সংগ্রহ ও বিন্যস্তকরণ (পৃষ্ঠা ১৬৯–১৭৬)",
    "lesson": "অধ্যায় ১১: উপাত্ত সংগ্রহ ও বিন্যস্তকরণ — ট্যালি ও স্তম্ভলেখ",
    "topic": "উপাত্ত বিন্যস্তকরণ, ৫-এর ট্যালি গুচ্ছ, বইয়ের পছন্দ সারণি ও ক্রিকেট ওভারের স্তম্ভলেখ (পৃষ্ঠা ১৬৯–১৭৬)",
    "category": "math",
    "thumbnailEmoji": "📊 📈 🎯",
    "totalSlides": 7,
    "firstSlideSubtitle": "এলোমেলো তথ্যকে ট্যালি চিহ্ন ও সারণিতে সাজানো (পৃষ্ঠা ১৬৯–১৭২)"
  },
  {
    "id": "c4-science-states-of-matter",
    "grade": "Class 4 (৪র্থ শ্রেণি)",
    "subject": "প্রাথমিক বিজ্ঞান",
    "unit": "অধ্যায় ৪: পদার্থ (পৃষ্ঠা ৩৭–৫২)",
    "lesson": "পাঠ ১–২: পদার্থের বৈশিষ্ট্য ও তিন অবস্থা (কঠিন, তরল ও বায়বীয়)",
    "topic": "এনসিটিবি ৪র্থ শ্রেণি প্রাথমিক বিজ্ঞান — ওজন, আয়তন, বায়ু যে পদার্থ এবং অবস্থার রূপান্তর",
    "category": "science",
    "thumbnailEmoji": "🧊",
    "totalSlides": 7,
    "firstSlideSubtitle": "বই, চেয়ার, পানি ও বাতাস — সবই পদার্থ দিয়ে তৈরি"
  },
  {
    "id": "c5-math-ch1-multiplication-division",
    "grade": "Class 5 (৫ম শ্রেণি)",
    "subject": "প্রাথমিক গণিত",
    "unit": "অধ্যায় ১: গুণ ও ভাগ (পৃষ্ঠা ১–১৬)",
    "lesson": "অধ্যায় ১: গুণ ও ভাগ — সহজ পদ্ধতি ও চার প্রক্রিয়া",
    "topic": "তিন-চার অঙ্কের গুণ-ভাগ, সহজ পদ্ধতি (৯৯৯, ১০০১, ১০০) ও চার প্রক্রিয়ার ডাকের অঙ্ক (পৃষ্ঠা ১–১৬)",
    "category": "math",
    "thumbnailEmoji": "✖️ ➗ 💰",
    "totalSlides": 7,
    "firstSlideSubtitle": "বড় গুণ দ্রুত ও নির্ভুলভাবে করার বণ্টন কৌশল (পৃষ্ঠা ১–৬)"
  },
  {
    "id": "c5-math-ch2-mathematical-sentences",
    "grade": "Class 5 (৫ম শ্রেণি)",
    "subject": "প্রাথমিক গণিত",
    "unit": "অধ্যায় ২: গাণিতিক বাক্য (পৃষ্ঠা ১৭–৩০)",
    "lesson": "অধ্যায় ২: গাণিতিক বাক্য — বন্ধনী, খোলা বাক্য ও ঐকিক নিয়ম",
    "topic": "প্রথম-দ্বিতীয়-তৃতীয় বন্ধনী () {} [], অক্ষর প্রতীক (ক, খ) এবং ঐকিক নিয়মের সমস্যা (পৃষ্ঠা ১৭–৩০)",
    "category": "math",
    "thumbnailEmoji": "🧮 🔤 ⚖️",
    "totalSlides": 7,
    "firstSlideSubtitle": "ক, খ ইত্যাদি অক্ষর প্রতীক ব্যবহার করে অজানা সংখ্যা নির্ণয় (পৃষ্ঠা ১৭–২১)"
  },
  {
    "id": "c5-math-ch3-multiples-factors",
    "grade": "Class 5 (৫ম শ্রেণি)",
    "subject": "প্রাথমিক গণিত",
    "unit": "অধ্যায় ৩: গুণিতক ও গুণনীয়ক (পৃষ্ঠা ৩১–৪৮)",
    "lesson": "অধ্যায় ৩: গুণিতক ও গুণনীয়ক — মৌলিক উৎপাদক, ল.সা.গু. ও গ.সা.গু.",
    "topic": "সহমৌলিক সংখ্যা, ৩ ও ৪ দ্বারা বিভাজ্যতা, ইউক্লিডীয়/মৌলিক উৎপাদক ল.সা.গু.–গ.সা.গু. ও প্রয়োগ (পৃষ্ঠা ৩১–৪৮)",
    "category": "math",
    "thumbnailEmoji": "🌿 🔗 🏆",
    "totalSlides": 7,
    "firstSlideSubtitle": "গুণিতক-গুণনীয়ক সম্পর্ক ও দ্রুত বিভাজ্যতা পরীক্ষা (পৃষ্ঠা ৩১–৩৭)"
  },
  {
    "id": "c5-math-ch4-common-fractions",
    "grade": "Class 5 (৫ম শ্রেণি)",
    "subject": "প্রাথমিক গণিত",
    "unit": "অধ্যায় ৪: সাধারণ ভগ্নাংশ (পৃষ্ঠা ৪৯–৬২)",
    "lesson": "অধ্যায় ৪: সাধারণ ভগ্নাংশ — যোগ-বিয়োগ, গুণ-ভাগ ও বিপরীত ভগ্নাংশ",
    "topic": "মিশ্র-অপ্রকৃত রূপান্তর, সমহর যোগ-বিয়োগ, বিপরীত ভগ্নাংশ, ভগ্নাংশের গুণ-ভাগ এবং হাবিব-সবুজের সমস্যা (পৃষ্ঠা ৪৯–৬২)",
    "category": "math",
    "thumbnailEmoji": "🍰 ✖️ ➗",
    "totalSlides": 7,
    "firstSlideSubtitle": "প্রকৃত, অপ্রকৃত, মিশ্র ও ১-এর সমান ভগ্নাংশ (পৃষ্ঠা ৪৯–৫৩)"
  },
  {
    "id": "c5-math-ch5-decimal-fractions",
    "grade": "Class 5 (৫ম শ্রেণি)",
    "subject": "প্রাথমিক গণিত",
    "unit": "অধ্যায় ৫: দশমিক ভগ্নাংশ (পৃষ্ঠা ৬৩–৯০)",
    "lesson": "অধ্যায় ৫: দশমিক ভগ্নাংশ — দশমিকের গুণ-ভাগ, ১০/১০০ ও ক্ষেত্রফল",
    "topic": "দশমাংশ-শতাংশ-সহস্রাংশ, ১০/০.১ দ্বারা গুণ-ভাগ, দশমিক রূপান্তর এবং আয়ত-গতি সমস্যার সমাধান (পৃষ্ঠা ৬৩–৯০)",
    "category": "math",
    "thumbnailEmoji": "🔘 🚗 ⚡",
    "totalSlides": 7,
    "firstSlideSubtitle": "কতটি ০.১, ০.০১ ও ০.০০১ দিয়ে দশমিক সংখ্যা গঠিত হয় (পৃষ্ঠা ৬৩–৭০)"
  },
  {
    "id": "c5-math-ch6-percentage",
    "grade": "Class 5 (৫ম শ্রেণি)",
    "subject": "প্রাথমিক গণিত",
    "unit": "অধ্যায় ৬: শতকরা (পৃষ্ঠা ৯১–১০৪)",
    "lesson": "অধ্যায় ৬: শতকরা — লাভ-ক্ষতি, ছাড় ও সরল মুনাফা হিসাব",
    "topic": "শতকরা ও ভগ্নাংশ-দশমিক সম্পর্ক, তুলনা, শতকরা লাভ-ক্ষতি-ছাড় এবং ব্যাংক সরল মুনাফা (পৃষ্ঠা ৯১–১০৪)",
    "category": "math",
    "thumbnailEmoji": "💯 💰 📈",
    "totalSlides": 7,
    "firstSlideSubtitle": "প্রতি ১০০ ভাগের অংশ এবং ভগ্নাংশ-দশমিক-শতকরার সেতু (পৃষ্ঠা ৯১–৯৫)"
  },
  {
    "id": "c5-math-ch7-average",
    "grade": "Class 5 (৫ম শ্রেণি)",
    "subject": "প্রাথমিক গণিত",
    "unit": "অধ্যায় ৭: গড় (পৃষ্ঠা ১০৫–১১৪)",
    "lesson": "অধ্যায় ৭: গড় — রাশির সমষ্টি, ইনিংস, বয়স ও তুলনা",
    "topic": "গড় ও সমষ্টির সূত্র, বাদ দেওয়া ও নতুন যোগ করা সংখ্যা, ক্রিকেট ইনিংস এবং বয়স-উচ্চতা সমস্যা (পৃষ্ঠা ১০৫–১১৪)",
    "category": "math",
    "thumbnailEmoji": "⚖️ 📊 🏏",
    "totalSlides": 7,
    "firstSlideSubtitle": "উঁচু-নিচু সংখ্যাগুলোকে সমান ভাগে বণ্টন করে মধ্যমান পাওয়া (পৃষ্ঠা ১০৫–১০৮)"
  },
  {
    "id": "c5-math-ch8-measurement",
    "grade": "Class 5 (৫ম শ্রেণি)",
    "subject": "প্রাথমিক গণিত",
    "unit": "অধ্যায় ৮: পরিমাপ (পৃষ্ঠা ১১৫–১৪৮)",
    "lesson": "অধ্যায় ৮: পরিমাপ — ক্ষেত্রফল (ত্রিভুজ-সামান্তরিক), এয়র-হেক্টর ও সময়",
    "topic": "ডেকা-হেক্টো-কিলো একক, এয়র-হেক্টর-ঘনমিটার, ত্রিভুজ ও সামান্তরিকের ক্ষেত্রফল, ২৪-ঘণ্টা সময় ও অধিবর্ষ (পৃষ্ঠা ১১৫–১৪৮)",
    "category": "math",
    "thumbnailEmoji": "📐 ⏳ 📅",
    "totalSlides": 7,
    "firstSlideSubtitle": "ডেকামিটার-ডেকাগ্রাম-মেট্রিক টন ও ১ ঘনমিটার = ১০০০ লিটার (পৃষ্ঠা ১১৫–১২৫)"
  },
  {
    "id": "c5-math-ch9-geometry",
    "grade": "Class 5 (৫ম শ্রেণি)",
    "subject": "প্রাথমিক গণিত",
    "unit": "অধ্যায় ৯: জ্যামিতি (পৃষ্ঠা ১৪৯–১৭০)",
    "lesson": "অধ্যায় ৯: জ্যামিতি — সামান্তরিক, রম্বস, ট্রাপিজিয়াম ও বৃত্ত",
    "topic": "চতুর্ভুজের শ্রেণিবিভাগ, কর্ণের ধর্ম, বৃত্তের ব্যাস-ব্যাসার্ধ-বৃহত্তম জ্যা এবং ঘনবস্তুর ৩D-দৃশ্য (পৃষ্ঠা ১৪৯–১৭০)",
    "category": "math",
    "thumbnailEmoji": "💠 ⭕ 🧊",
    "totalSlides": 7,
    "firstSlideSubtitle": "বাহু ও কোণের বৈশিষ্ট্য অনুযায়ী চতুর্ভুজের শ্রেণিবিভাগ (পৃষ্ঠা ১৪৯–১৫৮)"
  },
  {
    "id": "c5-math-ch10-data-arrangement",
    "grade": "Class 5 (৫ম শ্রেণি)",
    "subject": "প্রাথমিক গণিত",
    "unit": "অধ্যায় ১০: উপাত্ত বিন্যস্তকরণ (পৃষ্ঠা ১৭১–১৮০)",
    "lesson": "অধ্যায় ১০: উপাত্ত বিন্যস্তকরণ — শ্রেণিব্যবধান, আয়তলেখ ও পাই চার্ট",
    "topic": "অবিন্যস্ত-বিন্যস্ত উপাত্ত, শ্রেণি ব্যবধান সারণি, আয়তলেখ, রেখাচিত্র ও শতকরা পাই চার্ট (পৃষ্ঠা ১৭১–১৮০)",
    "category": "math",
    "thumbnailEmoji": "📊 🥧 📈",
    "totalSlides": 7,
    "firstSlideSubtitle": "১০ শ্রেণি ব্যবধানে (১০–১৯, ২০–২৯...) ট্যালি ও গণসংখ্যা বিন্যাস (পৃষ্ঠা ১৭১–১৭৪)"
  },
  {
    "id": "c5-science-environment-water-cycle",
    "grade": "Class 5 (৫ম শ্রেণি)",
    "subject": "প্রাথমিক বিজ্ঞান",
    "unit": "অধ্যায় ২: জীব ও পরিবেশের পারস্পরিক নির্ভরশীলতা (পৃষ্ঠা ১১–২১)",
    "lesson": "পাঠ ১–২: খাদ্যশৃঙ্খল, খাদ্যজাল ও উদ্ভিদ-প্রাণীর নির্ভরশীলতা",
    "topic": "এনসিটিবি ৫ম শ্রেণি প্রাথমিক বিজ্ঞান — সূর্য, উৎপাদক, খাদক, খাদ্যশৃঙ্খল ও অক্সিজেন-কার্বন ডাইঅক্সাইড চক্র",
    "category": "science",
    "thumbnailEmoji": "🌍",
    "totalSlides": 8,
    "firstSlideSubtitle": "পরিবেশে উদ্ভিদ ও প্রাণী কীভাবে একে অপরের ওপর নির্ভরশীল?"
  },
  {
    "id": "hello-greetings",
    "grade": "Class 3 (৩য় শ্রেণি)",
    "subject": "English for Today",
    "unit": "Unit 1: Greetings, Farewells, Introductions and Numbers",
    "lesson": "Lesson 1: Hello (Activity A, B, C & Let's practise)",
    "topic": "Greetings and Exchanging Names (pp. 1–2)",
    "category": "english",
    "thumbnailEmoji": "👋 🌅 👧",
    "totalSlides": 8,
    "firstSlideSubtitle": "পাঠ্যবই পৃষ্ঠা ১: সকালের শুভেচ্ছা ও কুশল বিনিময় (Orientation)"
  },
  {
    "id": "talking-about-myself",
    "grade": "Class 3 (৩য় শ্রেণি)",
    "subject": "English for Today",
    "unit": "Unit 1: Greetings, Farewells, Introductions and Numbers",
    "lesson": "Lesson 2: Talking about myself (Activity A, B, C & Let's practise)",
    "topic": "Expressing Personal Preferences: Game, Subject & Colour (pp. 3–5)",
    "category": "english",
    "thumbnailEmoji": "⚽ 🏏 🎨",
    "totalSlides": 8,
    "firstSlideSubtitle": "পাঠ্যবই পৃষ্ঠা ৩: নিজের পছন্দ, প্রিয় খেলা ও বিষয় প্রকাশ (Orientation)"
  },
  {
    "id": "classroom-greetings",
    "grade": "Class 3 (৩য় শ্রেণি)",
    "subject": "English for Today",
    "unit": "Unit 1: Greetings, Farewells, Introductions and Numbers",
    "lesson": "Lesson 3: Greetings (Activity A, B, C)",
    "topic": "Daily Greetings: Good Morning, Afternoon, Evening & Introducing Cousin (pp. 6–7)",
    "category": "english",
    "thumbnailEmoji": "☀️ 🏫 🌆",
    "totalSlides": 8,
    "firstSlideSubtitle": "পাঠ্যবই পৃষ্ঠা ৬–৭: বিভিন্ন সময়ের সম্ভাষণ ও কাজিনের পরিচয় (Orientation)"
  },
  {
    "id": "goodbye-part1",
    "grade": "Class 3 (৩য় শ্রেণি)",
    "subject": "English for Today",
    "unit": "Unit 1: Greetings, Farewells, Introductions and Numbers",
    "lesson": "Lesson 4: Goodbye 1 (Activity A, B, C, D)",
    "topic": "Saying Goodbye & Asking Where Someone is Going (pp. 8–9)",
    "category": "english",
    "thumbnailEmoji": "👋 🎒 🏥",
    "totalSlides": 8,
    "firstSlideSubtitle": "পাঠ্যবই পৃষ্ঠা ৮–৯: বিদায় সম্ভাষণ ও গন্তব্য জিজ্ঞাসা (Orientation)"
  },
  {
    "id": "goodbye-song",
    "grade": "Class 3 (৩য় শ্রেণি)",
    "subject": "English for Today",
    "unit": "Unit 1: Greetings, Farewells, Introductions and Numbers",
    "lesson": "Lesson 5: Goodbye 2 (Activity A, B, C & Let's practise)",
    "topic": "Night Greetings & The Goodbye Song (pp. 10–11)",
    "category": "english",
    "thumbnailEmoji": "🌙 🎵 🏠",
    "totalSlides": 8,
    "firstSlideSubtitle": "পাঠ্যবই পৃষ্ঠা ১০–১১: রাতের বিদায় সম্ভাষণ ও বিদায় গান (Orientation)"
  },
  {
    "id": "numbers-1-30-calendar",
    "grade": "Class 3 (৩য় শ্রেণি)",
    "subject": "English for Today",
    "unit": "Unit 1: Greetings, Farewells, Introductions and Numbers",
    "lesson": "Lesson 6: Numbers 1-30 (Activity A, B, C & Let's practise)",
    "topic": "Reading the Calendar & Numbers in Words 1-30 (pp. 12–14)",
    "category": "english",
    "thumbnailEmoji": "📅 🔢 🗓️",
    "totalSlides": 8,
    "firstSlideSubtitle": "পাঠ্যবই পৃষ্ঠা ১২–১৪: ক্যালেন্ডারের তারিখ ও ১ থেকে ৩০ সংখ্যা পাঠ (Orientation)"
  },
  {
    "id": "introducing-jerin",
    "grade": "Class 3 (৩য় শ্রেণি)",
    "subject": "English for Today",
    "unit": "Unit 1: Greetings, Farewells, Introductions and Numbers",
    "lesson": "Lesson 7: Introducing myself (Activity A, B, C & Let's practise)",
    "topic": "Self-Introduction: Name, Age, Class & School (pp. 15–16)",
    "category": "english",
    "thumbnailEmoji": "👧 🎒 🏫",
    "totalSlides": 8,
    "firstSlideSubtitle": "পাঠ্যবই পৃষ্ঠা ১৫–১৬: নিজের নাম, বয়স, শ্রেণি ও বিদ্যালয়ের পরিচয় (Orientation)"
  },
  {
    "id": "introducing-someone",
    "grade": "Class 3 (৩য় শ্রেণি)",
    "subject": "English for Today",
    "unit": "Unit 1: Greetings, Farewells, Introductions and Numbers",
    "lesson": "Lesson 8: Introducing someone (Activity A, B & Let's practise)",
    "topic": "Introducing a Friend: Meet My Friend (pp. 17–18)",
    "category": "english",
    "thumbnailEmoji": "🤝 👦 👧",
    "totalSlides": 8,
    "firstSlideSubtitle": "পাঠ্যবই পৃষ্ঠা ১৭–১৮: বন্ধুকে অন্য কারো সাথে পরিচয় করিয়ে দেওয়া (Orientation)"
  },
  {
    "id": "numbers-11-20-words",
    "grade": "Class 3 (৩য় শ্রেণি)",
    "subject": "English for Today",
    "unit": "Unit 1: Greetings, Farewells, Introductions and Numbers",
    "lesson": "Lesson 9: Numbers 11-20 in words (Activity A, B, C & Let's practise)",
    "topic": "Spelling and Matching Numbers 11 to 20 (pp. 19–20)",
    "category": "english",
    "thumbnailEmoji": "🔢 🔤 🎯",
    "totalSlides": 8,
    "firstSlideSubtitle": "পাঠ্যবই পৃষ্ঠা ১৯–২০: ১১ থেকে ২০ পর্যন্ত সংখ্যা বানান করে পড়া ও লেখা (Orientation)"
  },
  {
    "id": "uses-of-water",
    "grade": "Class 3 (৩য় শ্রেণি)",
    "subject": "English for Today",
    "unit": "Unit 7: Save Our Water",
    "lesson": "Lesson 2: Uses of water (Activity A, B, C, D, E & Let's practise)",
    "topic": "Uses of water, Sources, and Preventing Pollution (pp. 101–103)",
    "category": "english",
    "thumbnailEmoji": "💧 🌾 🌿",
    "totalSlides": 8,
    "firstSlideSubtitle": "পাঠ্যবই পৃষ্ঠা ১০১: পানিকে কেন জীবন বলা হয় এবং পানির উৎস (Orientation)"
  },
  {
    "id": "c5-u1-at-the-library",
    "grade": "Class 5 (৫ম শ্রেণি)",
    "subject": "English for Today",
    "unit": "Unit 1: At the Library",
    "lesson": "Activities 1.1–4.1: Meeting at the Library, Stress & Intonation",
    "topic": "Public Library Dialogue (Rina, Omar & Rupa), Stressed Syllables & Voice Intonation (pp. 1–6)",
    "category": "english",
    "thumbnailEmoji": "📚 🏛️ 🎵",
    "totalSlides": 8,
    "firstSlideSubtitle": "পাবলিক লাইব্রেরিতে বই পড়া ও নতুন বন্ধুর সাথে পরিচয় (পৃষ্ঠা ১)"
  },
  {
    "id": "c5-u2-our-school-garden",
    "grade": "Class 5 (৫ম শ্রেণি)",
    "subject": "English for Today",
    "unit": "Unit 2: Our School Garden",
    "lesson": "Activities 1.1–4.4: School Garden, Common & Collective Nouns",
    "topic": "Taking Care of Our School Garden, Word Categories, Common & Collective Nouns (pp. 7–11)",
    "category": "english",
    "thumbnailEmoji": "🌻 🦋 🧑‍🌾",
    "totalSlides": 8,
    "firstSlideSubtitle": "খেলার মাঠের সামনে আমাদের সুন্দর স্কুল বাগান (পৃষ্ঠা ৭)"
  },
  {
    "id": "c5-u3-be-quiet-please",
    "grade": "Class 5 (৫ম শ্রেণি)",
    "subject": "English for Today",
    "unit": "Unit 3: Be Quiet, Please",
    "lesson": "Activities 1.1–4.1: Playing Quietly, Antonyms & Imperative Sentences",
    "topic": "Erhan & Rayan Dialogue, Opposite Words (Antonyms) & Imperative Sentences (pp. 12–15)",
    "category": "english",
    "thumbnailEmoji": "🤫 🎯 💬",
    "totalSlides": 8,
    "firstSlideSubtitle": "ছোট বোন ঘুমানোর সময় নিচু স্বরে কথা বলা ও শিষ্টাচার (পৃষ্ঠা ১২)"
  },
  {
    "id": "c5-u4-my-home-district",
    "grade": "Class 5 (৫ম শ্রেণি)",
    "subject": "English for Today",
    "unit": "Unit 4: My Home District",
    "lesson": "Activities 1.1–4.1: Fatiha's Kishoreganj, Capital Letters & Articles",
    "topic": "Fatiha & Grandfather on Kishoreganj, Landmarks, Writers, Capitalization & Articles a/an/the (pp. 16–23)",
    "category": "english",
    "thumbnailEmoji": "🗺️ 🕌 🪶",
    "totalSlides": 9,
    "firstSlideSubtitle": "বাংলাদেশের মানচিত্রে নিজ জেলা ও পার্শ্ববর্তী জেলা চেনা (পৃষ্ঠা ১৬)"
  },
  {
    "id": "c5-u5-student-council",
    "grade": "Class 5 (৫ম শ্রেণি)",
    "subject": "English for Today",
    "unit": "Unit 5: Student Council",
    "lesson": "Activities 1.1–5.3: Election Dialogue, Simple Future Tense & Formal Applications",
    "topic": "Student Council Election (Upala & Sadia), Simple Future Tense ('will') & Headteacher Applications (pp. 24–29)",
    "category": "english",
    "thumbnailEmoji": "🗳️ 🎤 ✉️",
    "totalSlides": 9,
    "firstSlideSubtitle": "বিদ্যালয়ে স্টুডেন্ট কাউন্সিল নির্বাচন ও নেতৃত্বের অনুশীলন (পৃষ্ঠা ২৪)"
  },
  {
    "id": "c5-u6-email-from-indonesia",
    "grade": "Class 5 (৫ম শ্রেণি)",
    "subject": "English for Today",
    "unit": "Unit 6: An Email from Indonesia",
    "lesson": "Activities 1.1–4.1: Intan's Email & 9 Parts of Email Writing",
    "topic": "Indonesia's 17,000+ Islands, Bali, Jakarta, Nasi Goreng & Writing an Email (pp. 30–34)",
    "category": "english",
    "thumbnailEmoji": "📧 🏝️ 🍛",
    "totalSlides": 8,
    "firstSlideSubtitle": "ডাক হরকরা ও চিঠি থেকে আধুনিক ল্যাপটপ ও স্মার্টফোন ইমেইল (পৃষ্ঠা ৩০)"
  },
  {
    "id": "c5-u7-the-sundarbans",
    "grade": "Class 5 (৫ম শ্রেণি)",
    "subject": "English for Today",
    "unit": "Unit 7: The Sundarbans",
    "lesson": "Activities 1.1–4.2: Mangrove Forest, Royal Bengal Tiger & Cyclone 'Remal'",
    "topic": "Largest Mangrove Forest, Wildlife, Coastal Storm Shield & Cyclone 'Remal' Sequence (pp. 35–38)",
    "category": "english",
    "thumbnailEmoji": "🐅 🌿 🌊",
    "totalSlides": 8,
    "firstSlideSubtitle": "বিশ্বের বৃহত্তম ম্যানগ্রোভ বন সুন্দরবন ও রয়েল বেঙ্গল টাইগার (পৃষ্ঠা ৩৫)"
  },
  {
    "id": "c5-u8-field-trip-to-remember",
    "grade": "Class 5 (৫ম শ্রেণি)",
    "subject": "English for Today",
    "unit": "Unit 8: A Field Trip to Remember",
    "lesson": "Activities 1.1–5.2: Liberation War Museum, Telling Time (a.m./p.m.) & Forms",
    "topic": "Museum Trip, Quarter Past/To & Half Past, Registration Form & Departure Card (pp. 39–46)",
    "category": "english",
    "thumbnailEmoji": "🏛️ 🕙 ✈️",
    "totalSlides": 9,
    "firstSlideSubtitle": "মুক্তিযুদ্ধ জাদুঘর, কক্সবাজার ও সুন্দরবনে শিক্ষাসফরের প্রস্তুতি (পৃষ্ঠা ৩৯)"
  },
  {
    "id": "c5-u9-get-ready-to-listen",
    "grade": "Class 5 (৫ম শ্রেণি)",
    "subject": "English for Today",
    "unit": "Unit 9: Get Ready to Listen",
    "lesson": "Activities 1.1–4.1: Public Announcements & School Notice Writing",
    "topic": "Sports Day Flags, Rangpur Express, Dhaka Metro Rail & Wall Magazine Notice (pp. 47–51)",
    "category": "english",
    "thumbnailEmoji": "📢 🚆 🚇",
    "totalSlides": 8,
    "firstSlideSubtitle": "রেলস্টেশন ও বিমানবন্দরে মাইকের ঘোষণা শোনার অভ্যাস (পৃষ্ঠা ৪৭)"
  },
  {
    "id": "c5-u10-poem-the-swing",
    "grade": "Class 5 (৫ম শ্রেণি)",
    "subject": "English for Today",
    "unit": "Unit 10: Poem: The Swing",
    "lesson": "Activities 1.1–4.1: Recitation, Rhyming Words & Drawing Experience",
    "topic": "Robert Louis Stevenson's 'The Swing', Rhyming Pairs & Creative Expression (pp. 52–53)",
    "category": "english",
    "thumbnailEmoji": "🌳 👧 🌤️",
    "totalSlides": 8,
    "firstSlideSubtitle": "রবার্ট লুই স্টিভেনসনের বিখ্যাত কিশোর কবিতা 'The Swing' (পৃষ্ঠা ৫২)"
  },
  {
    "id": "c5-u11-making-requests",
    "grade": "Class 5 (৫ম শ্রেণি)",
    "subject": "English for Today",
    "unit": "Unit 11: Making Requests",
    "lesson": "Activities 1.1–4.3: Polite Requests, Giving Directions & Prepositions",
    "topic": "Salma & Mamun Dialogue, Can/Could/May I, Prepositions of Place & Jenny's Map (pp. 54–60)",
    "category": "english",
    "thumbnailEmoji": "🙏 🗺️ 🏛️",
    "totalSlides": 9,
    "firstSlideSubtitle": "শ্রেণিকক্ষে ভদ্রভাবে কোনো কিছু চাওয়া ও সাহায্য করার শিষ্টাচার (পৃষ্ঠা ৫৪)"
  },
  {
    "id": "c5-u12-eating-healthy",
    "grade": "Class 5 (৫ম শ্রেণি)",
    "subject": "English for Today",
    "unit": "Unit 12: Eating Healthy",
    "lesson": "Activities 1.1–4.1: Tiffin Choices, Adjectives, Adverbs & Modal Verbs",
    "topic": "Shihab, Sarah & Mong's Tiffin, Taste Words, Adjectives, Adverbs, Should/Must & Letter (pp. 61–68)",
    "category": "english",
    "thumbnailEmoji": "🍌 🥗 💪",
    "totalSlides": 9,
    "firstSlideSubtitle": "মুদি দোকানের খাদ্যদ্রব্য চেনা ও স্বাস্থ্যকর টিফিনের গুরুত্ব (পৃষ্ঠা ৬১)"
  },
  {
    "id": "c5-u13-quality-time-together",
    "grade": "Class 5 (৫ম শ্রেণি)",
    "subject": "English for Today",
    "unit": "Unit 13: Quality Time Together",
    "lesson": "Activities 1.1–4.1: Naima & Masuk's Story, Screen Balance & Prefixes/Suffixes",
    "topic": "Twins Naima & Masuk, Tablet Addiction, Family Time & Word Building with Prefixes/Suffixes (pp. 69–73)",
    "category": "english",
    "thumbnailEmoji": "👨‍👩‍👧‍👦 🏸 🔤",
    "totalSlides": 8,
    "firstSlideSubtitle": "যমজ ভাই-বোন নাইমা ও মাসুকের আনন্দময় পরিবার ও ইতালি থেকে আসা উপহার (পৃষ্ঠা ৬৯)"
  },
  {
    "id": "c5-u14-the-champion-girl",
    "grade": "Class 5 (৫ম শ্রেণি)",
    "subject": "English for Today",
    "unit": "Unit 14: The Champion Girl",
    "lesson": "Activities 1.2–4.2: Lipi's Chess Victory, Inclusivity & 'want to be...'",
    "topic": "Assistive Devices, Lipi & Ms. Anita, School Chess Champion & Future Professions (pp. 74–78)",
    "category": "english",
    "thumbnailEmoji": "♟️ 🏅 👩‍🏫",
    "totalSlides": 8,
    "firstSlideSubtitle": "ব্রেইল বই, আতশ কাচ, হুইলচেয়ার ও হিয়ারিং এইড পরিচিতি (পৃষ্ঠা ৭৪)"
  },
  {
    "id": "c5-u15-poem-the-secret-song",
    "grade": "Class 5 (৫ম শ্রেণি)",
    "subject": "English for Today",
    "unit": "Unit 15: Poem: The Secret Song",
    "lesson": "Activities 1.1–4.2: Margaret Wise Brown's Poem, Rhymes & Nature Poster",
    "topic": "Five Silent Witnesses of Nature, Rhyming Pairs, Sensory Table & School Nature Poster (pp. 79–81)",
    "category": "english",
    "thumbnailEmoji": "🌹 🦉 🦊",
    "totalSlides": 8,
    "firstSlideSubtitle": "মার্গারেট ওয়াইজ ব্রাউনের প্রকৃতিবিষয়ক রহস্যময় কবিতা 'The Secret Song' (পৃষ্ঠা ৭৯)"
  },
  {
    "id": "c5-u16-the-giving-tree",
    "grade": "Class 5 (৫ম শ্রেণি)",
    "subject": "English for Today",
    "unit": "Unit 16: The Giving Tree",
    "lesson": "Activities 1.1–4.1: Shel Silverstein's Story & Making Wh-questions",
    "topic": "The Boy & the Selfless Tree (Leaves, Apples, Branches, Trunk, Stump) & 9 Wh-words (pp. 82–90)",
    "category": "english",
    "thumbnailEmoji": "🌳 🍎 🛶",
    "totalSlides": 9,
    "firstSlideSubtitle": "প্রিয় বৃক্ষ ও গাছ কীভাবে আমাদের নিঃস্বার্থভাবে সাহায্য করে (পৃষ্ঠা ৮২)"
  },
  {
    "id": "c5-u17-the-air-we-share",
    "grade": "Class 5 (৫ম শ্রেণি)",
    "subject": "English for Today",
    "unit": "Unit 17: The Air We Share",
    "lesson": "Activities 1.1–4.1: Newspaper Article on Air Pollution, Paragraph & Tree Diary",
    "topic": "Fossil Fuels, Asthma, Global Warming, Ozone Layer, Paragraph Steps & City Tree Diary (pp. 91–96)",
    "category": "english",
    "thumbnailEmoji": "🌍 🌳 🚲",
    "totalSlides": 8,
    "firstSlideSubtitle": "বিধানের পড়া সংবাদপত্রের নিবন্ধ — বায়ুদূষণ ও জীবাশ্ম জ্বালানি (পৃষ্ঠা ৯১)"
  },
  {
    "id": "c5-u18-nakshi-kantha",
    "grade": "Class 5 (৫ম শ্রেণি)",
    "subject": "English for Today",
    "unit": "Unit 18: Nakshi Kantha",
    "lesson": "Activities 1.1–4.1: Adiba's Birthday Nakshi Kantha & Simple Past Tense",
    "topic": "Dictionary Words, Grandmother's Handmade Quilt for Adiba in New York & Regular/Irregular Past Verbs (pp. 97–99)",
    "category": "english",
    "thumbnailEmoji": "🧵 🌸 👵",
    "totalSlides": 8,
    "firstSlideSubtitle": "অভিধান দেখে নকশিকাঁথার ৫টি মূল শব্দের অর্থ মিলকরণ (পৃষ্ঠা ৯৭)"
  },
  {
    "id": "c5-u19-the-wind-and-the-sun",
    "grade": "Class 5 (৫ম শ্রেণি)",
    "subject": "English for Today",
    "unit": "Unit 19: The Wind and the Sun",
    "lesson": "Activities 1.1–4.1: Aesop's Fable & Comparison of Adjectives",
    "topic": "Contest of Wind & Sun, Gentle Warmth vs Force & Positive/Comparative/Superlative Adjectives (pp. 100–105)",
    "category": "english",
    "thumbnailEmoji": "💨 ☀️ 🧥",
    "totalSlides": 8,
    "firstSlideSubtitle": "বাতাস ও সূর্যের তর্ক এবং শীতের জ্যাকেট খোলার প্রতিযোগিতা (পৃষ্ঠা ১০০)"
  },
  {
    "id": "c5-u20-writing-a-story",
    "grade": "Class 5 (৫ম শ্রেণি)",
    "subject": "English for Today",
    "unit": "Unit 20: Writing a Story",
    "lesson": "Activities 1.1–4.2: 'The Crow and the Jar', Story Elements & Rescued Deer Story",
    "topic": "Picture Sequencing, 6 Elements of a Story, Title-Beginning-Middle-End & Kind Boy Saving a Fawn (pp. 106–112)",
    "category": "english",
    "thumbnailEmoji": "🐦‍⬛ 🏺 🦌",
    "totalSlides": 8,
    "firstSlideSubtitle": "৬টি ধারাবাহিক ছবি দেখে তৃষ্ণার্ত কাক ও কলসির গল্প তৈরি (পৃষ্ঠা ১০৬–১০৭)"
  },
  {
    "id": "c4-u1-introducing-one-another",
    "grade": "Class 4 (৪র্থ শ্রেণি)",
    "subject": "English for Today",
    "unit": "Unit 1: Introducing One Another",
    "lesson": "Activities 1.1–3.1: Self & Peer Introduction, Time-of-Day Greetings",
    "topic": "Nasima Begum, Shuvo & Fariha, Greetings by Time of Day (pp. 1–3)",
    "category": "english",
    "thumbnailEmoji": "👋 🪁 🏫",
    "totalSlides": 8,
    "firstSlideSubtitle": "চতুর্থ শ্রেণির প্রথম দিনে শিক্ষক ও সহপাঠীদের সাথে শুভেচ্ছা বিনিময় ও পরিচিতি (পৃষ্ঠা ১)"
  },
  {
    "id": "c4-u2-have-a-great-day",
    "grade": "Class 4 (৪র্থ শ্রেণি)",
    "subject": "English for Today",
    "unit": "Unit 2: Have a Great Day",
    "lesson": "Activities 1.1–3.1: Good Morning Song & Polite Closing Wishes",
    "topic": "Good Morning Song, Warm Replies & Closing Expressions (pp. 4–5)",
    "category": "english",
    "thumbnailEmoji": "☀️ 🎶 🌟",
    "totalSlides": 7,
    "firstSlideSubtitle": "আনন্দময় গানের মাধ্যমে সকালের শুভেচ্ছা ও বিদায়ের শুভকামনা (পৃষ্ঠা ৪)"
  },
  {
    "id": "c4-u3-my-school-assembly",
    "grade": "Class 4 (৪র্থ শ্রেণি)",
    "subject": "English for Today",
    "unit": "Unit 3: My School Assembly",
    "lesson": "Activities 1.1–3.1: Razib's Daily Assembly & Prepositions (at, in)",
    "topic": "Azimia Govt. Primary School, 4 Assembly Activities, Prepositions 'at' & 'in' (pp. 6–8)",
    "category": "english",
    "thumbnailEmoji": "🇧🇩 🏫 🫡",
    "totalSlides": 8,
    "firstSlideSubtitle": "প্রতিদিনের প্রাত্যহিক সমাবেশ (Assembly)-এর গুরুত্ব ও শৃঙ্খলাবোধ (পৃষ্ঠা ৬)"
  },
  {
    "id": "c4-u4-enjoying-annual-sports",
    "grade": "Class 4 (৪র্থ শ্রেণি)",
    "subject": "English for Today",
    "unit": "Unit 4: Enjoying Annual Sports",
    "lesson": "Activities 1.1–3.1: Rahat & Ripa Dialogue, Short Forms of Verbs",
    "topic": "Annual Sports Events, Contractions (I'm, What's, How're, How's) & Wishes (pp. 9–11)",
    "category": "english",
    "thumbnailEmoji": "🏃‍♂️ 🏅 🪢",
    "totalSlides": 8,
    "firstSlideSubtitle": "বার্ষিক ক্রীড়া প্রতিযোগিতার আনন্দ ও খেলার ইভেন্টসমূহ (পৃষ্ঠা ৯)"
  },
  {
    "id": "c4-u5-the-little-doctor",
    "grade": "Class 4 (৪র্থ শ্রেণি)",
    "subject": "English for Today",
    "unit": "Unit 5: The Little Doctor",
    "lesson": "Activities 1.1–3.2: Aliya's Duties, Oral Saline Recipe, Articles & Can/Could",
    "topic": "Aliya the Little Doctor, Making Oral Saline, Articles (a/an/the) & Polite Requests (pp. 12–17)",
    "category": "english",
    "thumbnailEmoji": "🩺 💧 🧂",
    "totalSlides": 8,
    "firstSlideSubtitle": "বিদ্যালয়ের খুদে ডাক্তার দলের দায়িত্ব ও প্রাথমিক স্বাস্থ্যসেবা (পৃষ্ঠা ১২)"
  },
  {
    "id": "c4-u6-sounds-and-numbers",
    "grade": "Class 4 (৪র্থ শ্রেণি)",
    "subject": "English for Today",
    "unit": "Unit 6: Sounds and Numbers",
    "lesson": "Activities 1.1–5.9: Two-Syllable Stress, Riad's Story & Numbers 101–1000 / Ordinals",
    "topic": "First-Syllable Stress, Riad the Jute Factory Worker, Cardinals 101–1000 & Ordinals 11th–30th (pp. 18–21)",
    "category": "english",
    "thumbnailEmoji": "🔊 💯 🏆",
    "totalSlides": 8,
    "firstSlideSubtitle": "দুই সিলেবলের শব্দে ঝোঁক (Stress) এবং বড় ও ক্রমবাচক সংখ্যা (পৃষ্ঠা ১৮)"
  },
  {
    "id": "c4-u7-telling-the-time",
    "grade": "Class 4 (৪র্থ শ্রেণি)",
    "subject": "English for Today",
    "unit": "Unit 7: Telling the Time",
    "lesson": "Activities 1.1–4.3: Mitu & Jerin Dialogue, a.m./p.m., Analog & Digital Clocks",
    "topic": "Bangla & Art Classes, Friday Cleanliness Campaign, a.m. vs p.m., o'clock & half past (pp. 22–26)",
    "category": "english",
    "thumbnailEmoji": "🕰️ ⏰ 📅",
    "totalSlides": 8,
    "firstSlideSubtitle": "প্রতিদিনের কাজের সঠিক সময় বলা ও দৈনন্দিন রুটিন সাজানো (পৃষ্ঠা ২২)"
  },
  {
    "id": "c4-u8-my-family",
    "grade": "Class 4 (৪র্থ শ্রেণি)",
    "subject": "English for Today",
    "unit": "Unit 8: My Family",
    "lesson": "Activities 1.1–5.2: Rahat's Family, Nouns, Personal Pronouns & 'Happy Family' Rhyme",
    "topic": "Rangpur Family Details, 5 Noun Groups, Subject/Object Pronouns & Happy Family Rhyme (pp. 27–33)",
    "category": "english",
    "thumbnailEmoji": "👨‍👩‍👧‍👦 🏡 💛",
    "totalSlides": 8,
    "firstSlideSubtitle": "পরিবার ও পরিবারের প্রিয় সদস্যদের সম্পর্ক পরিচিতি (পৃষ্ঠা ২৭–২৮)"
  },
  {
    "id": "c4-u9-gardening",
    "grade": "Class 4 (৪র্থ শ্রেণি)",
    "subject": "English for Today",
    "unit": "Unit 9: Gardening",
    "lesson": "Activities 1.1–4.1: Rina's Garden, Countable/Uncountable Nouns, Opposites & Simple Past",
    "topic": "Spade, Cow Dung, Nursery, Singular/Plural, Antonyms & Regular/Irregular Past Verbs (pp. 34–40)",
    "category": "english",
    "thumbnailEmoji": "🌱 🍅 🦋",
    "totalSlides": 8,
    "firstSlideSubtitle": "বাগান তৈরির উপকরণ চেনা ও পরিবেশ সবুজ রাখার আনন্দ (পৃষ্ঠা ৩৪–৩৫)"
  },
  {
    "id": "c4-u10-letter-to-a-friend",
    "grade": "Class 4 (৪র্থ শ্রেণি)",
    "subject": "English for Today",
    "unit": "Unit 10: A Letter to a Friend",
    "lesson": "Activities 1.1–4.2: Mamun's Letter to Hasib, 8 Parts of an Informal Letter & Envelope",
    "topic": "44 Aftabnagar Dhaka to Ramgarh Khagrachari, 8 Letter Parts, Reply Writing & Stamp/Envelope (pp. 41–45)",
    "category": "english",
    "thumbnailEmoji": "✉️ 📮 🥒",
    "totalSlides": 8,
    "firstSlideSubtitle": "চিঠি যোগাযোগের মাধ্যম ও ব্যক্তিগত পত্র লেখার আনন্দ (পৃষ্ঠা ৪১)"
  },
  {
    "id": "c4-u11-a-holiday-trip",
    "grade": "Class 4 (৪র্থ শ্রেণি)",
    "subject": "English for Today",
    "unit": "Unit 11: A Holiday Trip",
    "lesson": "Activities 1.1–4.2: Tarek's Gazipur Safari Park Letter, Present Perfect & Trip Plan Organiser",
    "topic": "Bangladeshi Tourist Spots, Safari Park Visit, Present Perfect (have/has + V3) & Visit Plan (pp. 46–50)",
    "category": "english",
    "thumbnailEmoji": "🦁 🐘 🚐",
    "totalSlides": 8,
    "firstSlideSubtitle": "বাংলাদেশের ঐতিহাসিক ও দর্শনীয় স্থানসমূহ ভ্রমণের আনন্দ (পৃষ্ঠা ৪৬)"
  },
  {
    "id": "c4-u12-making-friends",
    "grade": "Class 4 (৪র্থ শ্রেণি)",
    "subject": "English for Today",
    "unit": "Unit 12: Making Friends",
    "lesson": "Activities 1.1–4.1: Welcoming Biplob, Anika & Nipa Dialogue, 7 Expression Categories",
    "topic": "Playground Friendship (Rubel, Rajib & Biplob), Football Invite (Anika & Nipa) & Useful Phrases (pp. 51–56)",
    "category": "english",
    "thumbnailEmoji": "🤝 ⚽ 😊",
    "totalSlides": 8,
    "firstSlideSubtitle": "নতুন বন্ধুকে আপন করে নেওয়া এবং একজন ভালো বন্ধুর গুণাবলি (পৃষ্ঠা ৫১)"
  },
  {
    "id": "c4-u13-planning-book-fair",
    "grade": "Class 4 (৪র্থ শ্রেণি)",
    "subject": "English for Today",
    "unit": "Unit 13: Planning to Visit the Book Fair",
    "lesson": "Activities 1.1–5.3: Joseph, Rajib, Taposi & Biplob's Plan, Sequence Words & Forms",
    "topic": "Book Fair Plan, Sequence Words (First, Next, Then, After that, Finally) & Club Forms (pp. 57–63)",
    "category": "english",
    "thumbnailEmoji": "📚 🎪 📋",
    "totalSlides": 8,
    "firstSlideSubtitle": "বইমেলায় যাওয়ার পূর্বপরিকল্পনা ও ধাপ সাজানোর দক্ষতা (পৃষ্ঠা ৫৭)"
  },
  {
    "id": "c4-u14-tears-of-the-earth",
    "grade": "Class 4 (৪র্থ শ্রেণি)",
    "subject": "English for Today",
    "unit": "Unit 14: Poem: Tears of the Earth",
    "lesson": "Activities 1.1–4.3: Verbatim 12-Line Poem by Abdullah Al-Mamun, Rhyming Words & Earth Heroes",
    "topic": "Tears of the Earth Poem, Nature & Pollution Imagery, Rhyming Pairs & Happy/Sad Earth Poster (pp. 64–66)",
    "category": "english",
    "thumbnailEmoji": "🌍 💧 🌱",
    "totalSlides": 8,
    "firstSlideSubtitle": "প্রকৃতি ও পরিবেশ পর্যবেক্ষণ এবং পৃথিবীর কান্নার কারণ অনুসন্ধান (পৃষ্ঠা ৬৪)"
  },
  {
    "id": "c4-u15-environment-pollution",
    "grade": "Class 4 (৪র্থ শ্রেণি)",
    "subject": "English for Today",
    "unit": "Unit 15: Environment Pollution",
    "lesson": "Activities 1.1–4.2: Nusair & Samin Along Buriganga, 4 Pollutions & Present Continuous",
    "topic": "Armanitola Govt. Primary School, Water/Air/Sound/Soil Pollution & Present Continuous (pp. 67–70)",
    "category": "english",
    "thumbnailEmoji": "🏭 🌊 📢",
    "totalSlides": 8,
    "firstSlideSubtitle": "ছবির মাধ্যমে পানি, বায়ু, শব্দ ও মাটি দূষণ চেনা (পৃষ্ঠা ৬৭)"
  },
  {
    "id": "c4-u16-talking-nepalese-boy",
    "grade": "Class 4 (৪র্থ শ্রেণি)",
    "subject": "English for Today",
    "unit": "Unit 16: Talking with a Nepalese Boy",
    "lesson": "Activities 1.1–4.2: Zarin & Biraj Thapa Dialogue, Adjectives & Yes/No + Wh-Questions",
    "topic": "Nepal (1,310 Mountains, Mt. Everest, Kathmandu, Dashain Festival), Adjectives & Question Formation (pp. 71–76)",
    "category": "english",
    "thumbnailEmoji": "🇳🇵 🏔️ 🗣️",
    "totalSlides": 8,
    "firstSlideSubtitle": "প্রতিবেশী দেশ নেপাল ভ্রমণ ও হিমালয়ের মানুষের সাথে পরিচয় (পৃষ্ঠা ৭১)"
  },
  {
    "id": "c4-u17-land-of-mountains",
    "grade": "Class 4 (৪র্থ শ্রেণি)",
    "subject": "English for Today",
    "unit": "Unit 17: The Land of Mountains",
    "lesson": "Activities 1.1–4.2: Nepal Wonders, Hillary & Tenzing (1953), Capitalisation & Bangladesh Spots",
    "topic": "Everest/Annapurna/Manaslu/Daulagiri, Phewa Lake Pokhara, Chitwan, Capitalisation & Ahsan Manzil/Cox's Bazar (pp. 77–81)",
    "category": "english",
    "thumbnailEmoji": "⛰️ 🚤 🐅",
    "totalSlides": 8,
    "firstSlideSubtitle": "পর্বতের দেশ নেপালের প্রাকৃতিক বৈচিত্র্য — পর্বত, হ্রদ ও অভয়ারণ্য (পৃষ্ঠা ৭৭)"
  },
  {
    "id": "c4-u18-caring-for-others",
    "grade": "Class 4 (৪র্থ শ্রেণি)",
    "subject": "English for Today",
    "unit": "Unit 18: Caring for Others",
    "lesson": "Activities 1.1–4.1: Abid & Neelima, Story 'Kindness Shines' & Past Continuous Tense",
    "topic": "Helping Needy People, Silver/Gold/Diamond Jar Story & Past Continuous (was/were + Verb-ing) (pp. 82–91)",
    "category": "english",
    "thumbnailEmoji": "💎 🏺 ❤️",
    "totalSlides": 8,
    "firstSlideSubtitle": "মানবতার দেয়াল ও অভাবী মানুষের পাশে দাঁড়ানোর সহানুভূতি (পৃষ্ঠা ৮২–৮৪)"
  },
  {
    "id": "sabiha-family",
    "grade": "Class 3 (৩য় শ্রেণি)",
    "subject": "English for Today",
    "unit": "Unit 2: My Friends, Family and Numbers",
    "lesson": "Lesson 3: My Family — Sabiha's Family",
    "topic": "এনসিটিবি পাঠ্যবই পৃষ্ঠা ২৫-২৭ (Sabiha's Family)",
    "category": "english",
    "thumbnailEmoji": "👨‍👩‍👧‍👦 🏡",
    "totalSlides": 8,
    "firstSlideSubtitle": "Unit 2: My Friends & Family | Lesson 3 (Page 25 Activity A - Family Members)"
  },
  {
    "id": "sunil-rahat-friends",
    "grade": "Class 3 (৩য় শ্রেণি)",
    "subject": "English for Today",
    "unit": "Unit 2: My Friends, Family and Numbers",
    "lesson": "Lesson 5: My friend - Sunil & Rahat",
    "topic": "সুনীল ও রাহাতের গভীর বন্ধুত্ব (pp. 31–34)",
    "category": "english",
    "thumbnailEmoji": "🤝 🌳 ⚽",
    "totalSlides": 8,
    "firstSlideSubtitle": "সহপাঠী, বন্ধুতা ও সহমর্মিতার সুন্দর গল্প (Warm-up & Orientation)"
  },
  {
    "id": "school-library-card",
    "grade": "Class 3 (৩য় শ্রেণি)",
    "subject": "English for Today",
    "unit": "Unit 3: School and Family",
    "lesson": "Lesson 4: Our School Library Rules & Card",
    "topic": "Our School Library Rules, Membership Card & Reading Habits (pp. 48–52)",
    "category": "english",
    "thumbnailEmoji": "📚 🏫 🔖",
    "totalSlides": 8,
    "firstSlideSubtitle": "জ্ঞানের শান্ত নীড়: আমাদের স্কুল লাইব্রেরি ও পাঠকেন্দ্র (Orientation)"
  },
  {
    "id": "breakfast-routine",
    "grade": "Class 3 (৩য় শ্রেণি)",
    "subject": "English for Today",
    "unit": "Unit 4: Let's Play with Sounds and Numbers",
    "lesson": "Lesson 2: Breakfast with Fazle and Anita",
    "topic": "ফজলে ও অনীতার সকালের পুষ্টিকর নাশতা (pp. 54–57)",
    "category": "english",
    "thumbnailEmoji": "🍳 🥛 🍌",
    "totalSlides": 8,
    "firstSlideSubtitle": "সকাল সাতটার ডাইনিং টেবিল ও সুষম খাদ্যের পুষ্টিগুণ (Warm-up & Orientation)"
  },
  {
    "id": "calendar-months",
    "grade": "Class 3 (৩য় শ্রেণি)",
    "subject": "English for Today",
    "unit": "Unit 4: Days, Calendar and Numbers",
    "lesson": "Lesson 6: The Calendar & 12 Months",
    "topic": "The Calendar, 12 Months of the Year & Ordinal Numbers (pp. 60–64)",
    "category": "english",
    "thumbnailEmoji": "📅",
    "totalSlides": 8,
    "firstSlideSubtitle": "ক্যালেন্ডার, ইংরেজি ১২ মাস এবং ৩৬৫ দিনের সময়যাত্রা (Orientation)"
  },
  {
    "id": "porshi-school",
    "grade": "Class 3 (৩য় শ্রেণি)",
    "subject": "English for Today",
    "unit": "Unit 5: Their Days",
    "lesson": "Lesson 1: Joyful school time 1 - Porshi in Kushtia",
    "topic": "পড়শীর আনন্দময় বিদ্যালয় ও কুষ্টিয়া (pp. 65–67)",
    "category": "english",
    "thumbnailEmoji": "🏫 🇧🇩 🌸",
    "totalSlides": 8,
    "firstSlideSubtitle": "কুষ্টিয়ার জয়পুর সরকারি প্রাথমিক বিদ্যালয় ও প্রাত্যহিক সমাবেশের গল্প (Warm-up & Orientation)"
  },
  {
    "id": "osman-village",
    "grade": "Class 3 (৩য় শ্রেণি)",
    "subject": "English for Today",
    "unit": "Unit 5: Their Days",
    "lesson": "Lesson 3: Osman's village life",
    "topic": "ওসমানের শান্তিময় গ্রামীণ জীবন (pp. 71–75)",
    "category": "english",
    "thumbnailEmoji": "🌾 🏡 🐄",
    "totalSlides": 8,
    "firstSlideSubtitle": "শান্ত ছায়াঘেরা গ্রাম, মেঠোপথ ও নির্মল প্রকৃতির গল্প (Warm-up & Orientation)"
  },
  {
    "id": "oyshi-city-life",
    "grade": "Class 3 (৩য় শ্রেণি)",
    "subject": "English for Today",
    "unit": "Unit 5: Their Days",
    "lesson": "Lesson 4: Oyshi's city life - Rooftop garden & Mobile library",
    "topic": "ঐশীর শহরের জীবন, ছাদবাগান ও ভ্রাম্যমাণ লাইব্রেরি (pp. 76–80)",
    "category": "english",
    "thumbnailEmoji": "🪴 🏢 🚌",
    "totalSlides": 8,
    "firstSlideSubtitle": "ঢাকা শহরের ষষ্ঠ তলার ফ্ল্যাট, ছাদবাগান ও ভ্রাম্যমাণ লাইব্রেরির গল্প (Warm-up & Orientation)"
  },
  {
    "id": "nusair-habits",
    "grade": "Class 3 (৩য় শ্রেণি)",
    "subject": "English for Today",
    "unit": "Unit 6: Cleanliness",
    "lesson": "Lesson 1: Good habits - Nusair's cleanliness routine",
    "topic": "নুসাইরের পরিষ্কার-পরিচ্ছন্নতার সুঅভ্যাস (pp. 83–86)",
    "category": "english",
    "thumbnailEmoji": "🧼 🪥 👔",
    "totalSlides": 8,
    "firstSlideSubtitle": "সুস্বাস্থ্য ও ব্যক্তিগত পরিচ্ছন্নতার স্বাস্থ্যবিধি (Warm-up & Orientation)"
  },
  {
    "id": "water-pollution",
    "grade": "Class 3 (৩য় শ্রেণি)",
    "subject": "English for Today",
    "unit": "Unit 7: Save Our Water",
    "lesson": "Lesson 1: Water pollution - Shihab & Kaniz at the village pond",
    "topic": "পুকুরের পানি দূষণ ও শিক্ষার্থীদের সচেতনতা র‍্যালি (pp. 97–100)",
    "category": "english",
    "thumbnailEmoji": "🌊 🚫 📢",
    "totalSlides": 8,
    "firstSlideSubtitle": "গ্রামের পুকুরের করুণ দশা ও পানি দূষণের বিরুদ্ধে রুখে দাঁড়ানো (Warm-up & Orientation)"
  },
  {
    "id": "handwashing-steps",
    "grade": "Class 3 (৩য় শ্রেণি)",
    "subject": "English for Today",
    "unit": "Unit 6: Cleanliness & Healthy Living",
    "lesson": "Lesson 2: Six Steps of Washing Hands",
    "topic": "এনসিটিবি পাঠ্যবই পৃষ্ঠা ৮৭-৯১ (Steps of Handwashing & Hygiene)",
    "category": "english",
    "thumbnailEmoji": "🧼 🖐️",
    "totalSlides": 8,
    "firstSlideSubtitle": "Unit 6: Cleanliness | Lesson 2 (Page 87 Activity A - Spotting Germs)"
  },
  {
    "id": "inclusive-rani",
    "grade": "Class 3 (৩য় শ্রেণি)",
    "subject": "English for Today",
    "unit": "Unit 5: Friends & School Life",
    "lesson": "Lesson 2: Inclusive Education — Rani in a Wheelchair",
    "topic": "এনসিটিবি পাঠ্যবই পৃষ্ঠা ৬৮-৭১ (Rani and Her Caring Friends)",
    "category": "english",
    "thumbnailEmoji": "👩‍🦽 🏫",
    "totalSlides": 8,
    "firstSlideSubtitle": "Unit 5: Friends & School Life | Lesson 2 (Page 68 Activity A - Welcoming Friends)"
  },
  {
    "id": "save-water",
    "grade": "Class 3 (৩য় শ্রেণি)",
    "subject": "English for Today",
    "unit": "Unit 7: Save Our Water",
    "lesson": "Lesson 3: Saving Water — Preventing Wastage",
    "topic": "এনসিটিবি পাঠ্যবই পৃষ্ঠা ১০২-১০৭ (Why Water is Life and How to Save It)",
    "category": "english",
    "thumbnailEmoji": "💧 🚰",
    "totalSlides": 8,
    "firstSlideSubtitle": "Unit 7: Save Our Water | Lesson 3 (Page 102 Activity A - Uses in Nature)"
  },
  {
    "id": "hill-festival",
    "grade": "Class 3 (৩য় শ্রেণি)",
    "subject": "English for Today",
    "unit": "Unit 8: Facts, Fables & Festivals",
    "lesson": "Lesson 2: Story: Enjoying a Hill Festival — Biju in Bandarban",
    "topic": "এনসিটিবি পাঠ্যবই পৃষ্ঠা ১২০-১২৯ (Biju Festival in Bandarban)",
    "category": "english",
    "thumbnailEmoji": "🏔️ 🌸",
    "totalSlides": 8,
    "firstSlideSubtitle": "Unit 8: Facts & Festivals | Lesson 2 (Page 120 Activity A - Hill Nature & Culture)"
  },
  {
    "id": "making-a-paper-kite",
    "grade": "Class 3 (৩য় শ্রেণি)",
    "subject": "English for Today",
    "unit": "Unit 3: Commands & Instructions",
    "lesson": "Lesson 2: Following Instructions — Making a Paper Kite",
    "topic": "এনসিটিবি পাঠ্যবই পৃষ্ঠা ৩৫-৪০ (Crafting & Sequential Instructions)",
    "category": "english",
    "thumbnailEmoji": "🪁 🎋",
    "totalSlides": 8,
    "firstSlideSubtitle": "Unit 3: Commands & Instructions | Lesson 2 (Page 35 Activity A)"
  },
  {
    "id": "ant-and-grasshopper",
    "grade": "Class 3 (৩য় শ্রেণি)",
    "subject": "English for Today",
    "unit": "Unit 8: Facts and Fables",
    "lesson": "Lesson 1: The Ant and the Grasshopper",
    "topic": "এনসিটিবি পাঠ্যবই পৃষ্ঠা ১০৯-১১৩ (100% Authentic Text)",
    "category": "english",
    "thumbnailEmoji": "🐜 🦗",
    "totalSlides": 8,
    "firstSlideSubtitle": "Unit 8: Facts and Fables | Lesson 1 (Page 109 Activity A)"
  }
];

export const SLIDE_DECK_MANIFEST_BY_ID: Record<string, SlideDeckManifestItem> = Object.fromEntries(
  SLIDE_DECK_MANIFEST.map((item) => [item.id, item])
);

export const LEGACY_SLIDE_DECK_REDIRECTS: Record<string, string> = {
  "sima-jessica": "c5-u1-at-the-library",
  "saikats-family": "c5-u13-quality-time-together",
  "food-pyramid": "c5-u12-eating-healthy",
  "doctors-advice": "c5-u12-eating-healthy",
  "raju-occupations-c5": "c4-u5-the-little-doctor",
  "kishoreganj-district": "c5-u4-my-home-district",
  "saint-martins-island": "c5-u7-the-sundarbans",
  "hare-and-tortoise": "c5-u19-the-wind-and-the-sun",
  "liberation-war-museum": "c5-u8-field-trip-to-remember",
  "maria-life-is-beautiful": "c5-u14-the-champion-girl",
  "mitas-day": "c4-u7-telling-the-time",
  "sagar-family": "c4-u8-my-family",
  "sagar-week": "c4-u7-telling-the-time",
  "stationery-shop": "c4-u13-planning-book-fair",
  "traffic-safety": "c4-u15-environment-pollution",
  "raju-firefighter-c4": "c4-u5-the-little-doctor",
  "sreemangal-tea": "c4-u11-a-holiday-trip",
  "reshma-worker": "c4-u6-sounds-and-numbers",
  "lion-and-mouse": "c4-u18-caring-for-others",
  "clever-crow": "c4-u18-caring-for-others",
  "c5-math-common-fractions": "c5-math-ch4-common-fractions",
};

type DeckChunkGroup = "early" | "bm35" | "sci35" | "c3u1" | "c3u7" | "c3a" | "c3b" | "c4m1_6" | "c4m7_11" | "c5m1_5" | "c5m6_10" | "c4u1_6" | "c4u7_12" | "c4u13_18" | "c5u1_10" | "c5u6_10" | "c5u11_15" | "c5u16_20";

const DECK_TO_CHUNK: Record<string, DeckChunkGroup> = {
  "pp-bangla-swarabarna": "early",
  "pp-math-numbers-shapes": "early",
  "c1-bangla-ata-gache-tota": "early",
  "c1-english-greetings-alphabet": "early",
  "c2-bangla-amar-porichoy-school": "early",
  "c2-math-place-value-addition": "early",
  "c3-math-numbers-addition": "bm35",
  "c3-science-plants-and-parts": "sci35",
  "c4-bangla-rupmoy-bangladesh": "bm35",
  "c4-math-ch1-numbers-place-value": "c4m1_6",
  "c4-math-ch2-addition-subtraction": "c4m1_6",
  "c4-math-ch3-multiplication": "c4m1_6",
  "c4-math-ch4-division": "c4m1_6",
  "c4-math-ch5-mathematical-sentences": "c4m1_6",
  "c4-math-ch6-multiples-factors": "c4m1_6",
  "c4-math-ch7-common-fractions": "c4m7_11",
  "c4-math-ch8-decimal-fractions": "c4m7_11",
  "c4-math-ch9-measurement": "c4m7_11",
  "c4-math-ch10-geometry": "c4m7_11",
  "c4-math-ch11-data-collection": "c4m7_11",
  "c4-science-states-of-matter": "sci35",
  "c5-math-ch1-multiplication-division": "c5m1_5",
  "c5-math-ch2-mathematical-sentences": "c5m1_5",
  "c5-math-ch3-multiples-factors": "c5m1_5",
  "c5-math-ch4-common-fractions": "c5m1_5",
  "c5-math-ch5-decimal-fractions": "c5m1_5",
  "c5-math-ch6-percentage": "c5m6_10",
  "c5-math-ch7-average": "c5m6_10",
  "c5-math-ch8-measurement": "c5m6_10",
  "c5-math-ch9-geometry": "c5m6_10",
  "c5-math-ch10-data-arrangement": "c5m6_10",
  "c5-science-environment-water-cycle": "sci35",
  "hello-greetings": "c3u1",
  "talking-about-myself": "c3u1",
  "classroom-greetings": "c3u1",
  "goodbye-part1": "c3u1",
  "goodbye-song": "c3u1",
  "numbers-1-30-calendar": "c3u1",
  "introducing-jerin": "c3u1",
  "introducing-someone": "c3u1",
  "numbers-11-20-words": "c3u1",
  "uses-of-water": "c3u7",
  "c5-u1-at-the-library": "c5u1_10",
  "c5-u2-our-school-garden": "c5u1_10",
  "c5-u3-be-quiet-please": "c5u1_10",
  "c5-u4-my-home-district": "c5u1_10",
  "c5-u5-student-council": "c5u1_10",
  "c5-u6-email-from-indonesia": "c5u6_10",
  "c5-u7-the-sundarbans": "c5u6_10",
  "c5-u8-field-trip-to-remember": "c5u6_10",
  "c5-u9-get-ready-to-listen": "c5u6_10",
  "c5-u10-poem-the-swing": "c5u6_10",
  "c5-u11-making-requests": "c5u11_15",
  "c5-u12-eating-healthy": "c5u11_15",
  "c5-u13-quality-time-together": "c5u11_15",
  "c5-u14-the-champion-girl": "c5u11_15",
  "c5-u15-poem-the-secret-song": "c5u11_15",
  "c5-u16-the-giving-tree": "c5u16_20",
  "c5-u17-the-air-we-share": "c5u16_20",
  "c5-u18-nakshi-kantha": "c5u16_20",
  "c5-u19-the-wind-and-the-sun": "c5u16_20",
  "c5-u20-writing-a-story": "c5u16_20",
  "c4-u1-introducing-one-another": "c4u1_6",
  "c4-u2-have-a-great-day": "c4u1_6",
  "c4-u3-my-school-assembly": "c4u1_6",
  "c4-u4-enjoying-annual-sports": "c4u1_6",
  "c4-u5-the-little-doctor": "c4u1_6",
  "c4-u6-sounds-and-numbers": "c4u1_6",
  "c4-u7-telling-the-time": "c4u7_12",
  "c4-u8-my-family": "c4u7_12",
  "c4-u9-gardening": "c4u7_12",
  "c4-u10-letter-to-a-friend": "c4u7_12",
  "c4-u11-a-holiday-trip": "c4u7_12",
  "c4-u12-making-friends": "c4u7_12",
  "c4-u13-planning-book-fair": "c4u13_18",
  "c4-u14-tears-of-the-earth": "c4u13_18",
  "c4-u15-environment-pollution": "c4u13_18",
  "c4-u16-talking-nepalese-boy": "c4u13_18",
  "c4-u17-land-of-mountains": "c4u13_18",
  "c4-u18-caring-for-others": "c4u13_18",
  "sabiha-family": "c3a",
  "sunil-rahat-friends": "c3b",
  "school-library-card": "c3b",
  "breakfast-routine": "c3b",
  "calendar-months": "c3b",
  "porshi-school": "c3a",
  "osman-village": "c3b",
  "oyshi-city-life": "c3a",
  "nusair-habits": "c3b",
  "water-pollution": "c3b",
  "handwashing-steps": "c3a",
  "inclusive-rani": "c3a",
  "save-water": "c3a",
  "hill-festival": "c3a",
  "making-a-paper-kite": "c3a",
  "ant-and-grasshopper": "c3a"
};

const deckCache = new Map<string, SlideDeck>([
  [DEFAULT_SLIDE_DECK_ID, DEFAULT_SLIDE_DECK],
]);

const pendingChunkPromises = new Map<DeckChunkGroup, Promise<Record<string, SlideDeck>>>();

function fetchChunkGroup(group: DeckChunkGroup): Promise<Record<string, SlideDeck>> {
  const existing = pendingChunkPromises.get(group);
  if (existing) return existing;

  let loaderPromise: Promise<Record<string, SlideDeck>>;
  switch (group) {
    case "early":
      loaderPromise = import("./slidesEarlyGrades").then((m) => m.EARLY_GRADES_DECKS);
      break;
    case "bm35":
      loaderPromise = import("./slidesBanglaMath3to5").then((m) => m.BANGLA_MATH_3TO5_DECKS);
      break;
    case "sci35":
      loaderPromise = import("./slidesScience3to5").then((m) => m.SCIENCE_3TO5_DECKS);
      break;
    case "c3u1":
      loaderPromise = import("./slidesUnit1").then((m) => m.CLASS3_UNIT1_DECKS);
      break;
    case "c3u7":
      loaderPromise = import("./slidesUnit7").then((m) => m.CLASS3_UNIT7_DECKS);
      break;
    case "c3a":
      loaderPromise = import("./slidesClass3PartA").then((m) => m.CLASS3_PART_A_DECKS);
      break;
    case "c3b":
      loaderPromise = import("./slidesClass3PartB").then((m) => m.CLASS3_PART_B_DECKS);
      break;
    case "c4m1_6":
      loaderPromise = import("./slidesClass4MathCh1to6").then((m) => m.CLASS4_MATH_CH1_TO_6_DECKS);
      break;
    case "c4m7_11":
      loaderPromise = import("./slidesClass4MathCh7to11").then((m) => m.CLASS4_MATH_CH7_TO_11_DECKS);
      break;
    case "c5m1_5":
      loaderPromise = import("./slidesClass5MathCh1to5").then((m) => m.CLASS5_MATH_CH1_TO_5_DECKS);
      break;
    case "c5m6_10":
      loaderPromise = import("./slidesClass5MathCh6to10").then((m) => m.CLASS5_MATH_CH6_TO_10_DECKS);
      break;
    case "c4u1_6":
      loaderPromise = import("./slidesClass4Unit1to6").then((m) => m.CLASS4_UNIT1_TO_6_DECKS);
      break;
    case "c4u7_12":
      loaderPromise = import("./slidesClass4Unit7to12").then((m) => m.CLASS4_UNIT7_TO_12_DECKS);
      break;
    case "c4u13_18":
      loaderPromise = import("./slidesClass4Unit13to18").then((m) => m.CLASS4_UNIT13_TO_18_DECKS);
      break;
    case "c5u1_10":
      loaderPromise = import("./slidesClass5Unit1to10").then((m) => m.CLASS5_UNIT1_TO_10_DECKS);
      break;
    case "c5u6_10":
      loaderPromise = import("./slidesClass5Unit6to10").then((m) => m.CLASS5_UNIT6_TO_10_DECKS);
      break;
    case "c5u11_15":
      loaderPromise = import("./slidesClass5Unit11to15").then((m) => m.CLASS5_UNIT11_TO_15_DECKS);
      break;
    case "c5u16_20":
      loaderPromise = import("./slidesClass5Unit16to20").then((m) => m.CLASS5_UNIT16_TO_20_DECKS);
      break;
  }

  const wrapped = loaderPromise.then((decks) => {
    for (const [id, deck] of Object.entries(decks)) {
      deckCache.set(id, deck);
    }
    return decks;
  });

  pendingChunkPromises.set(group, wrapped);
  return wrapped;
}

export function resolveSlideDeckId(deckId: string | null | undefined): string | null {
  if (!deckId) return null;
  if (SLIDE_DECK_MANIFEST_BY_ID[deckId]) return deckId;
  const redirected = LEGACY_SLIDE_DECK_REDIRECTS[deckId];
  return redirected && SLIDE_DECK_MANIFEST_BY_ID[redirected] ? redirected : null;
}

export function isValidSlideDeckId(deckId: string | null | undefined): deckId is string {
  return Boolean(resolveSlideDeckId(deckId));
}

export function getCachedSlideDeck(deckId: string): SlideDeck | undefined {
  const resolved = resolveSlideDeckId(deckId) ?? deckId;
  return deckCache.get(resolved);
}

export async function loadSlideDeck(deckId: string): Promise<SlideDeck> {
  const resolved = resolveSlideDeckId(deckId) ?? deckId;
  const cached = deckCache.get(resolved);
  if (cached) return cached;

  const group = DECK_TO_CHUNK[resolved];
  if (!group) return DEFAULT_SLIDE_DECK;

  const decks = await fetchChunkGroup(group);
  return decks[resolved] || DEFAULT_SLIDE_DECK;
}

export function preloadSlideDeck(deckId: string): void {
  const resolved = resolveSlideDeckId(deckId) ?? deckId;
  if (deckCache.has(resolved)) return;
  const group = DECK_TO_CHUNK[resolved];
  if (group) {
    void fetchChunkGroup(group);
  }
}
