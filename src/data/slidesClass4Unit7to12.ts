import type { SlideDeck } from "./slidesTypes";

// =========================================================================
// NCTB 2026 CLASS 4 ENGLISH FOR TODAY — UNITS 7 TO 12
// Textbook pp. 22–56 | Teacher's Guide Sessions 30–65
// =========================================================================

// =========================================================================
// UNIT 7: TELLING THE TIME (pp. 22–26 | TG Sessions 30–33)
// =========================================================================
export const C4_U7_TELLING_THE_TIME_DECK: SlideDeck = {
  id: "c4-u7-telling-the-time",
  grade: "Class 4 (৪র্থ শ্রেণি)",
  subject: "English for Today",
  unit: "Unit 7: Telling the Time",
  lesson: "Activities 1.1–4.3: Mitu & Jerin Dialogue, a.m./p.m., Analog & Digital Clocks",
  topic: "Bangla & Art Classes, Friday Cleanliness Campaign, a.m. vs p.m., o'clock & half past (pp. 22–26)",
  category: "english",
  thumbnailEmoji: "🕰️ ⏰ 📅",
  totalSlides: 8,
  slides: [
    {
      id: 1,
      title: "Unit 7: Telling the Time (Activity 1.1)",
      subtitle: "প্রতিদিনের কাজের সঠিক সময় বলা ও দৈনন্দিন রুটিন সাজানো (পৃষ্ঠা ২২)",
      phase: "১. প্রাক-পাঠ ও সময় সচেতনতা (Warm-up • Session 30)",
      duration: "৪ মিনিট",
      themeColor: "from-cyan-600 to-sky-700",
      imageEmoji: "🕰️ 🎒 ☀️",
      sceneType: "campus",
      hasVisualStage: true,
      content: {
        englishText: [
          "Look at page 22: Different daily activities — waking up, going to school, eating lunch, playing, and going to sleep!",
          "Can you tell in English when you come to school, have lunch, or go to bed?",
          "Today we will learn with Mitu and Jerin how to tell the exact time using clocks and 'a.m.' / 'p.m.'!"
        ],
        banglaExplanation:
          "সময় জানার অর্থ শুধু ঘড়ি দেখা নয়, সঠিক সময়ে কাজের অভ্যাস গড়ে তোলা! আজ ইউনিট ৭-এ মিতু ও জেরিনের সাথে বাংলা ক্লাস, আর্ট ক্লাস ও শুক্রবারের পরিচ্ছন্নতা অভিযানের সময় জানব এবং অ্যানালগ ও ডিজিটাল ঘড়ি দেখে `o'clock`, `half past`, `a.m.` ও `p.m.` বলতে শিখব।",
        activityTask:
          "জোড়ায় বলো: তুমি সকাল কয়টায় ঘুম থেকে ওঠো এবং কয়টায় বিদ্যালয়ে আসো?"
      },
      teacherNotes:
        "Session 30 অনুযায়ী হাতঘড়ি বা হাতে বানানো ঘড়ির মডেল দেখিয়ে সকাল থেকে রাত পর্যন্ত কাজের সময় জিজ্ঞাসা করুন।",
      quickTeachingSteps: [
        "ধাপ ১: পৃষ্ঠা ২২-এর ৪টি ছবির কাজের সময় শিক্ষার্থীদের কাছ থেকে ইংরেজিতে শুনুন।",
        "ধাপ ২: 'When do you come to school?' প্রশ্নটি সবাইকে জিজ্ঞাসা করুন।"
      ]
    },
    {
      id: 2,
      title: "1.2 Dialogue: Mitu & Jerin's Timetable and Friday Plan",
      subtitle: "সকালের ক্লাসের রুটিন ও শুক্রবারের পরিচ্ছন্নতা অভিযানের পরিকল্পনা (পৃষ্ঠা ২৩)",
      phase: "২. সংলাপ পঠন ও অভিনয় (Dialogue • Session 30)",
      duration: "৬ মিনিট",
      themeColor: "from-sky-600 to-indigo-700",
      imageEmoji: "🗣️ 🎨 🧹",
      sceneType: "dialogue",
      hasVisualStage: true,
      content: {
        englishText: [
          "Mitu and Jerin study in different schools. Walking home, Jerin shares that she had Bangla class at 9.00 a.m. and Art and Craft class at 10.00 a.m.",
          "Jerin also explains Friday's cleanliness campaign: she joins teachers and students from 9.00 a.m. to 12.30 p.m.!"
        ],
        banglaExplanation:
          "মিতু ও জেরিন আলাদা দুটি স্কুলে পড়ে। স্কুল ছুটির পর বাড়ি ফেরার পথে জেরিন বলে—সকাল `9.00 a.m.`-এ তার বাংলা ক্লাস এবং `10.00 a.m.`-এ আর্ট অ্যান্ড ক্রাফট ক্লাস ছিল। এছাড়া আগামী শুক্রবার সকাল `9.00 a.m.` থেকে দুপুর `12.30 p.m.` পর্যন্ত সে শিক্ষক ও বন্ধুদের সাথে পরিচ্ছন্নতা অভিযানে (`cleanliness campaign`) অংশ নেবে!",
        dialogue: [
          {
            speaker: "Mitu",
            team: "Friend",
            text: "Hello, Jerin! How was your morning at school?",
            avatar: "👧"
          },
          {
            speaker: "Jerin",
            team: "Friend",
            text: "Hi, Mitu! It was good. I had Bangla class at 9.00 a.m. and Art and Craft at 10.00 a.m.",
            avatar: "👩"
          },
          {
            speaker: "Mitu",
            team: "Friend",
            text: "Lovely! I love Art and Craft too. What's your plan for this Friday?",
            avatar: "👧"
          },
          {
            speaker: "Jerin",
            team: "Friend",
            text: "I'm going to attend a cleanliness campaign from 9.00 a.m. to 12.30 p.m. with our teachers and students!",
            avatar: "👩"
          }
        ]
      },
      teacherNotes:
        "TG Session 31-এর 'Spotting Mistakes Game' খেলান: 'Bangla class at 9.00 p.m.' বললে ছাত্ররা হাত তুলে 'No! 9.00 a.m.!' বলবে।",
      quickTeachingSteps: [
        "ধাপ ১: ২ বার সংলাপটি পড়ে শোনান এবং সময়গুলোর নিচে আঙুল রাখতে বলুন।",
        "ধাপ ২: Spotting Mistakes খেলায় a.m./p.m. ভুল পড়ে ছাত্রদের দিয়ে ঠিক করিয়ে নিন।"
      ]
    },
    {
      id: 3,
      title: "Key Vocabulary: Clocks, Noon, Midnight & Campaign",
      subtitle: "সময় ও দৈনন্দিন কার্যক্রম বিষয়ক ৬টি মূল শব্দ (পৃষ্ঠা ২৩–২৫)",
      phase: "৩. শব্দভাণ্ডার গঠন (Vocabulary • Session 31)",
      duration: "৫ মিনিট",
      themeColor: "from-emerald-600 to-teal-700",
      imageEmoji: "🕛 📖 🧹",
      sceneType: "reading",
      hasVisualStage: true,
      content: {
        englishText: [
          "Learn the spelling, syllables, and meanings of these 6 key words from Unit 7."
        ],
        banglaExplanation:
          "দুপুর (`Noon`), মধ্যরাত (`Midnight`), সংক্ষিপ্ত রূপ ও পরিচ্ছন্নতা অভিযানের নতুন শব্দগুলো সিলেবল ভেঙে পড়ে নাও।",
        vocabulary: [
          {
            word: "Midnight",
            syllables: ["mid", "night"],
            phonetic: "/ˈmɪdnaɪt/",
            meaning: "মধ্যরাত (রাত ১২:০০টা)",
            partOfSpeech: "Noun",
            example: "The a.m. period starts right after midnight.",
            icon: "🌌"
          },
          {
            word: "Noon",
            syllables: ["noon"],
            phonetic: "/nuːn/",
            meaning: "দুপুর (দুপুর ১২:০০টা)",
            partOfSpeech: "Noun",
            example: "The p.m. period begins at 12:00 noon.",
            icon: "☀️"
          },
          {
            word: "Cleanliness",
            syllables: ["clean", "li", "ness"],
            phonetic: "/ˈklenlɪnəs/",
            meaning: "পরিষ্কার-পরিচ্ছন্নতা",
            partOfSpeech: "Noun",
            example: "Jerin joins a cleanliness campaign on Friday.",
            icon: "✨"
          },
          {
            word: "Campaign",
            syllables: ["cam", "paign"],
            phonetic: "/kæmˈpeɪn/",
            meaning: "অভিযান / সচেতনতামূলক কর্মসূচি",
            partOfSpeech: "Noun",
            example: "The campaign runs from 9.00 a.m. to 12.30 p.m.",
            icon: "📣"
          },
          {
            word: "Programme",
            syllables: ["pro", "gramme"],
            phonetic: "/ˈprəʊɡræm/",
            meaning: "অনুষ্ঠান বা কর্মসূচি",
            partOfSpeech: "Noun",
            example: "They will finish the programme by 12.30 p.m.",
            icon: "📋"
          },
          {
            word: "Digital",
            syllables: ["dig", "i", "tal"],
            phonetic: "/ˈdɪdʒɪtl/",
            meaning: "ডিজিটাল (সংখ্যায় সময় দেখায় এমন)",
            partOfSpeech: "Adjective",
            example: "Read the time on both analog and digital clocks.",
            icon: "⌚"
          }
        ]
      },
      teacherNotes:
        "cam-paign শব্দে 'g' অনুচ্চারিত থাকে (/kæmˈpeɪn/)—তা শ্রেণিকক্ষে স্পষ্ট করে শোনান।",
      quickTeachingSteps: [
        "ধাপ ১: ৬টি শব্দের সিলেবল ভেঙে উচ্চারণ ও বানান অনুশীলন করান।"
      ]
    },
    {
      id: 4,
      title: "Language Focus 1: Understanding 'a.m.' and 'p.m.'",
      subtitle: "কখন a.m. আর কখন p.m. ব্যবহার করতে হয় তার সুনির্দিষ্ট নিয়ম (পৃষ্ঠা ২৪)",
      phase: "৪. সময় সংক্ষেপ ও নিয়ম (Grammar — a.m. & p.m. • Session 31)",
      duration: "৬ মিনিট",
      themeColor: "from-amber-600 to-orange-700",
      imageEmoji: "🌅 🕛 🌙",
      sceneType: "grammar",
      hasVisualStage: true,
      content: {
        englishText: [
          "• a.m. (ante meridiem — before midday): From 12:00 midnight to 11:59 midday.",
          "  Examples: Waking up at 6:00 a.m., Bangla class at 9:00 a.m., Art class at 10:00 a.m.",
          "• p.m. (post meridiem — after midday): From 12:00 noon to 11:59 midnight.",
          "  Examples: Cleanliness campaign ending at 12:30 p.m., playing at 4:30 p.m., sleeping at 10:00 p.m."
        ],
        banglaExplanation:
          "খুব সহজ হিসাব: **রাত ১২:০০টা (`midnight`) থেকে দুপুর ১১:৫৯ মিনিট পর্যন্ত** সকল সময়ে `a.m.` (`ante meridiem` = দুপুরের আগে) বসে। আর **দুপুর ১২:০০টা (`noon`) থেকে রাত ১১:৫৯ মিনিট পর্যন্ত** `p.m.` (`post meridiem` = দুপুরের পরে) বসে! এজন্যই শুক্রবার জেরিনের কর্মসূচি শুরু হয় `9.00 a.m.`-এ কিন্তু শেষ হয় দুপুর পার হয়ে `12.30 p.m.`-এ!",
        activityTask:
          "ইন্টারেক্টিভ স্টেজের Interactive Clock Lab-এ ঘড়ির সময় বদলে 'o'clock / half past / a.m. / p.m.' যাচাই করো!"
      },
      teacherNotes:
        "জেরিনের শুক্রবারের অভিযান ৯.০০ a.m. থেকে ১২.৩০ p.m.—সকাল থেকে দুপুর ১২টা পেরোলেই কীভাবে a.m. থেকে p.m.-এ বদলে যায় তা বিশেষভাবে বুঝিয়ে দিন।",
      quickTeachingSteps: [
        "ধাপ ১: ২৪ ঘণ্টার সময়রেখা বোর্ডে এঁকে ১২টা-১২টা ভাগ দেখান।",
        "ধাপ ২: '১২:১৫ দুপুর' = a.m. নাকি p.m.? জিজ্ঞাসা করে নিশ্চিত হোন।"
      ]
    },
    {
      id: 5,
      title: "Language Focus 2: Reading Analog & Digital Clocks",
      subtitle: "'o'clock', 'half past', এবং 'quarter past/to' বলার ও লেখার কৌশল (পৃষ্ঠা ২৫–২৬)",
      phase: "৫. ঘড়ি পড়া অনুশীলন (Clock Reading • Session 32–33)",
      duration: "৭ মিনিট",
      themeColor: "from-violet-600 to-indigo-700",
      imageEmoji: "🕒 🕟 ⌚",
      sceneType: "grammar",
      hasVisualStage: true,
      content: {
        englishText: [
          "1. When the minute hand is on 12 (:00) → Say '___ o'clock': e.g., 7:00 = seven o'clock, 10:00 = ten o'clock, 3:00 = three o'clock.",
          "2. When the minute hand is on 6 (:30) → Say 'half past ___': e.g., 10:30 = half past ten, 4:30 = half past four, 6:30 = half past six.",
          "3. Digital & Quarter Times (p. 26): 9:15 = a quarter past nine  |  12:30 = half past twelve (twelve thirty)."
        ],
        banglaExplanation:
          "ঘড়ির লম্বা কাঁটা (`minute hand`) যখন ১২-তে থাকে তখন পুরো ঘণ্টা বা `o'clock` বলি (যেমন ৩:০০ = `three o'clock`)। আর লম্বা কাঁটা ৬-এ (:৩০ মিনিটে) পৌঁছালে `half past` বলি (যেমন ১০:৩০ = `half past ten`, ৪:৩০ = `half past four`)! ১৫ মিনিট হলে `quarter past` বলতে পারি।",
        activityTask:
          "পৃষ্ঠা ২৫-এর ৬টি ঘড়ির (10:30, 10:00, 7:00, 4:30, 3:00, 6:30) ইংরেজি সময় মুখে বলো ও খাতায় লেখো!"
      },
      teacherNotes:
        "TG Session 32 অনুযায়ী ঠিক এই ৬টি সময় (half past ten, ten o'clock, seven o'clock, half past four, three o'clock, half past six) বোর্ডে অনুশীলন করান।",
      quickTeachingSteps: [
        "ধাপ ১: দুটি কাঁটার (ছোট/Hour hand এবং লম্বা/Minute hand) ভূমিকা বুঝিয়ে বলুন।",
        "ধাপ ২: ভিজ্যুয়াল স্টেজের ক্লক ল্যাবে ডিজিটাল ও অ্যানালগ মিলিয়ে দেখান।"
      ]
    },
    {
      id: 6,
      title: "Sorting Game: 'a.m.' vs 'p.m.' Daily Routine",
      subtitle: "দৈনন্দিন কাজের সময়গুলো দেখে a.m. নাকি p.m. তা বাছাই করো",
      phase: "৬. বাছাই খেলা (Sorting Game • Session 33)",
      duration: "৫ মিনিট",
      themeColor: "from-emerald-600 to-teal-700",
      imageEmoji: "⚖️ ☀️ 🌙",
      sceneType: "activity",
      content: {
        englishText: [
          "Sort each daily activity into the correct half of the day: a.m. or p.m.!"
        ],
        banglaExplanation:
          "কোন কাজটি দুপুর ১২টার আগে (`a.m.`) এবং কোনটি দুপুর ১২টার পরে (`p.m.`) হয় তা সাজাও!",
        sortingGame: {
          instruction: "প্রতিটি কাজ সঠিক সময়ের ঘরে রাখো:",
          categories: {
            cat1: { id: "am", label: "Morning / a.m. (রাত ১২টা – দুপুর ১১:৫৯)", icon: "🌅", theme: "blue" },
            cat2: { id: "pm", label: "Afternoon-Night / p.m. (দুপুর ১২টা – রাত ১১:৫৯)", icon: "🌇", theme: "amber" }
          },
          items: [
            { id: "u7-s1", label: "6:30 ___ — Wake up & brush teeth", category: "am", icon: "🪥" },
            { id: "u7-s2", label: "9:00 ___ — Bangla class at school", category: "am", icon: "📘" },
            { id: "u7-s3", label: "12:30 ___ — Cleanliness campaign ends", category: "pm", icon: "🧹" },
            { id: "u7-s4", label: "4:30 ___ — Play football in the field", category: "pm", icon: "⚽" },
            { id: "u7-s5", label: "10:00 ___ — Art and Craft class", category: "am", icon: "🎨" },
            { id: "u7-s6", label: "9:30 ___ — Go to bed at night", category: "pm", icon: "🛏️" }
          ]
        }
      },
      teacherNotes:
        "১২:৩০ (12:30) কেন p.m. হলো (দুপুর ১২টার পরে) তা শিক্ষার্থীদের দিয়ে আরেকবার বলিয়ে নিন।",
      quickTeachingSteps: [
        "ধাপ ১: ৬টি কার্ড সর্ট করিয়ে পূর্ণ বাক্যে বলতে দিন।"
      ]
    },
    {
      id: 7,
      title: "Punctuation Drill: Time Abbreviations (a.m. / p.m.) & Dialogue",
      subtitle: "'a.m.', 'p.m.'-এর ডট (.), কমা ও প্রশ্নবোধক চিহ্নের সঠিক ব্যবহার",
      phase: "৭. বিরামচিহ্ন অনুশীলন (Punctuation • Session 33)",
      duration: "৪ মিনিট",
      themeColor: "from-purple-600 to-indigo-700",
      imageEmoji: "✍️ 🕰️ ❓",
      sceneType: "grammar",
      content: {
        englishText: [
          "Remember full stops in abbreviations (a.m. / p.m.), and apostrophe in contractions like 'o'clock' (of the clock)."
        ],
        banglaExplanation:
          "`o'clock` শব্দে `'o'` এবং `'clock'`-এর মাঝে Apostrophe (`'`) বসে এবং প্রশ্ন করলে শেষে `?` বসে।",
        punctuationDrill: {
          instruction: "শূন্যস্থানে সঠিক বিরামচিহ্নটি বেছে নাও:",
          challenges: [
            {
              id: "u7-p1",
              sentenceBefore: "What's your plan for this Friday",
              missingMark: "?",
              meaning: "পরিকল্পনা সম্পর্কে প্রশ্ন করলে শেষে প্রশ্নবোধক চিহ্ন (?) বসে।",
              options: ["?", "."]
            },
            {
              id: "u7-p2",
              sentenceBefore: "It is ten o",
              missingMark: "'",
              sentenceAfter: "clock in the morning.",
              meaning: "'of the clock'-এর সংক্ষিপ্ত রূপ 'o'clock'-এ Apostrophe (') বসে।",
              options: ["'", "."]
            },
            {
              id: "u7-p3",
              sentenceBefore: "Jerin had Bangla class at 9.00 a.m",
              missingMark: ".",
              meaning: "সংক্ষিপ্ত রূপ শেষে থাকলেও বাক্য সমাপ্তিতে ডট/ফুলস্টপ থাকে।",
              options: [".", "?"]
            }
          ]
        }
      },
      teacherNotes:
        "পাঠ্যবইয়ের Activity 1.2 অনুসারে 9.00 a.m. বা 9:00 a.m. উভয় রীতিই প্রচলিত তা দেখিয়ে দিন।",
      quickTeachingSteps: [
        "ধাপ ১: ৩টি বিরামচিহ্ন চ্যালেঞ্জ সমাধান করান।"
      ]
    },
    {
      id: 8,
      title: "Unit 7 Quiz & Time Management Reflection",
      subtitle: "ইউনিট ৭ মূল্যায়ন ও সময়ের সঠিক মূল্য দেওয়া",
      phase: "৮. মূল্যায়ন ও সমাপনী (Assessment • Session 33)",
      duration: "৪ মিনিট",
      themeColor: "from-slate-700 to-cyan-900",
      imageEmoji: "🏆 ⏰ 📅",
      sceneType: "activity",
      content: {
        englishText: [
          "Great timekeeping! Check your understanding of Mitu & Jerin's day and telling the time."
        ],
        banglaExplanation:
          "প্রতিদিনের পড়ার, খেলার ও বিশ্রামের কাজ সময়মতো করলে জীবন সুন্দর ও শৃঙ্খল হয়। নিচের কুইজটি সমাধান করো।",
        quiz: {
          question: "When will Jerin's Friday cleanliness campaign finish?",
          options: [
            "At 9.00 a.m.",
            "At 10.00 a.m.",
            "At 12.30 p.m.",
            "At 6.30 p.m."
          ],
          answer: "At 12.30 p.m.",
          hint: "সংলাপটি দেখো: 'I'm going to attend a cleanliness campaign from 9.00 a.m. to 12.30 p.m.'"
        },
        debatePrompt: {
          title: "সময়ানুবর্তিতা: সকাল থেকে রাত কীভাবে কাটানো উচিত?",
          question: "দৈনন্দিন সময়সূচি (Daily Routine) বানানোর সবচেয়ে বড় উপকারিতা কী?",
          optionA: {
            label: "পড়াশোনা, খেলা ও ঘুমানো কোনোটিই বাদ পড়ে না",
            statLabel: "ভারসাম্যপূর্ণ জীবন",
            reason: "নির্দিষ্ট সময়ের রুটিন থাকলে সব কাজের জন্যই যথেষ্ট সময় পাওয়া যায়।"
          },
          optionB: {
            label: "সময়ের আগে স্কুলে ও কাজে পৌঁছানো যায়",
            statLabel: "শৃঙ্খলা ও দায়িত্ববোধ",
            reason: "ঘড়ি দেখে চললে কখনো দেরি হয় না এবং অন্যেরাও আমাদের বিশ্বাস করে।"
          },
          teacherTip:
            "Activity 4.1 অনুসারে সবাই খাতায় সকাল ৬টা থেকে রাত ১০টা পর্যন্ত নিজের একটি দৈনন্দিন রুটিন তৈরি করো!"
        }
      },
      teacherNotes:
        "অধ্যায়ভিত্তিক ২০ নম্বরের ওয়ার্কশিটটি অনুশীলন করান।",
      quickTeachingSteps: [
        "ধাপ ১: কুইজ শেষ করে ওয়ার্কশিট ও বাড়ির রুটিন লেখার কাজ দিন।"
      ]
    }
  ],
  worksheetCompanion: {
    schoolHeader: "প্রাথমিক পাঠশালা মডেল সরকারি প্রাথমিক বিদ্যালয়",
    examTitle: "অধ্যায়ভিত্তিক মূল্যায়ন ওয়ার্কশিট — Unit 7: Telling the Time (NCTB 2026)",
    classGrade: "Class 4 (৪র্থ শ্রেণি)",
    subject: "English for Today",
    time: "৩০ মিনিট",
    marks: 20,
    sections: [
      {
        type: "fillBlanks",
        title: "Section A: Fill in the Blanks with 'a.m.', 'p.m.' or Time Words (5 Marks)",
        instruction: "সঠিক সময় বা শব্দ দিয়ে শূন্যস্থান পূরণ করো (12.30 p.m., a.m., half past, midnight, Art):",
        content: [
          "1. Jerin had Bangla class at 9.00 ____________________.",
          "2. At 10.00 a.m., Jerin enjoyed her ____________________ and Craft class.",
          "3. Friday's cleanliness campaign will finish by ____________________.",
          "4. From 12:00 ____________________ to 11:59 midday is called a.m.",
          "5. 4:30 in words is written as ____________________ four."
        ]
      },
      {
        type: "matching",
        title: "Section B: Match Digital Time with Words (5 Marks)",
        instruction: "Column A-এর ঘড়ির সময়ের সাথে Column B-এর কথায় লেখা সময় মিলাও:",
        content: [
          { a: "1. 10:30", b: "a. Three o'clock" },
          { a: "2. 7:00", b: "b. Half past six" },
          { a: "3. 3:00", b: "c. A quarter past nine" },
          { a: "4. 6:30", b: "d. Half past ten" },
          { a: "5. 9:15", b: "e. Seven o'clock" }
        ]
      },
      {
        type: "trueFalse",
        title: "Section C: True or False (5 Marks)",
        instruction: "সঠিক হলে True এবং ভুল হলে False লেখো:",
        content: [
          "1. Mitu and Jerin study in the same school. ( __________ )",
          "2. Jerin loves Art and Craft class at 10.00 a.m. ( __________ )",
          "3. We use p.m. from midnight to midday. ( __________ )",
          "4. On Friday, Jerin will join a cleanliness campaign with teachers and students. ( __________ )",
          "5. Half past four means 4:30 on the clock. ( __________ )"
        ]
      },
      {
        type: "shortQuestions",
        title: "Section D: Short Questions (5 Marks)",
        instruction: "নিচের প্রশ্নগুলোর উত্তর ইংরেজিতে লেখো:",
        content: [
          "1. Which two morning classes did Jerin talk about?\n   Answer: ________________________________________________________________",
          "2. When does Jerin's Friday cleanliness campaign start and end?\n   Answer: ________________________________________________________________",
          "3. Explain when we use 'a.m.' and when we use 'p.m.'.\n   Answer: ________________________________________________________________"
        ]
      }
    ]
  }
};

// =========================================================================
// UNIT 8: MY FAMILY (pp. 27–33 | TG Sessions 34–40)
// =========================================================================
export const C4_U8_MY_FAMILY_DECK: SlideDeck = {
  id: "c4-u8-my-family",
  grade: "Class 4 (৪র্থ শ্রেণি)",
  subject: "English for Today",
  unit: "Unit 8: My Family",
  lesson: "Activities 1.1–5.2: Rahat's Family, Nouns, Personal Pronouns & 'Happy Family' Rhyme",
  topic: "Rangpur Family Details, 5 Noun Groups, Subject/Object Pronouns & Happy Family Rhyme (pp. 27–33)",
  category: "english",
  thumbnailEmoji: "👨‍👩‍👧‍👦 🏡 💛",
  totalSlides: 8,
  slides: [
    {
      id: 1,
      title: "Unit 8: My Family (Activity 1.1–1.2)",
      subtitle: "পরিবার ও পরিবারের প্রিয় সদস্যদের সম্পর্ক পরিচিতি (পৃষ্ঠা ২৭–২৮)",
      phase: "১. প্রাক-পাঠ ও ছবি পর্যবেক্ষণ (Warm-up • Session 34)",
      duration: "৪ মিনিট",
      themeColor: "from-rose-600 to-pink-700",
      imageEmoji: "👨‍👩‍👧‍👦 👴 👵",
      sceneType: "campus",
      hasVisualStage: true,
      content: {
        englishText: [
          "Close your eyes for 30 seconds and think warmly of your own family members!",
          "Today we will meet Rahat's lovely joint family in Rangpur — parents, little sister Rita, and loving grandparents.",
          "We will also master Nouns, Personal Pronouns (subject & object), Mind Maps, and recite the rhyme 'Happy Family'!"
        ],
        banglaExplanation:
          "পরিবার হলো আমাদের ভালোবাসা ও আশ্রয়ের প্রথম স্থান। আজ ইউনিট ৮-এ আমরা রংপুরের ছোট্ট এক গ্রামে থাকা **রাহাতের পরিবারের** কথা পড়ব, `Nouns` ও `Personal Pronouns`-এর ব্যবহার শিখব এবং আনন্দের সাথে আবৃত্তি করব **'Happy Family'** ছড়াটি!",
        activityTask:
          "তোমার পরিবারে কে কে আছেন এবং তারা কী করেন তা ২–৩ বাক্যে বলো!"
      },
      teacherNotes:
        "TG Session 34 অনুসারে শিক্ষার্থীদের ৩০ সেকেন্ড চোখ বন্ধ করে নিজের মা-বাবা, ভাইবোন ও দাদা-দাদির কথা ভাবতে বলুন।",
      quickTeachingSteps: [
        "ধাপ ১: পৃষ্ঠা ২৭-এর পরিবারের ছবিগুলো শনাক্ত করান।",
        "ধাপ ২: পরিবারের প্রতি ভালোবাসা ও দায়িত্বশীলতার কথা বলুন।"
      ]
    },
    {
      id: 2,
      title: "1.3 Reading: Rahat and Rita's Family in Rangpur",
      subtitle: "রাহাত, তার ছোট বোন রিতা, মা-বাবা ও দাদা-দাদির পরিচয় ও পেশা (পৃষ্ঠা ২৯–৩০)",
      phase: "২. পাঠ্যাংশ পঠন (Reading • Session 34–35)",
      duration: "৬ মিনিট",
      themeColor: "from-amber-600 to-orange-700",
      imageEmoji: "🏡 🛒 🏥",
      sceneType: "reading",
      hasVisualStage: true,
      content: {
        englishText: [
          "Rahat and his family live in a small village in Rangpur. Rahat is nine years old and in class four. His younger sister Rita is seven years old and in class two. They both go to Kazipara Government Primary School.",
          "Their father, Mr. Rakib Ahmed (39), runs a grocery shop in the village market. Their mother, Mrs. Nasrin Ahmed (34), works at the Upazila Family Planning Centre.",
          "Rahat's grandfather, Mr. Amir Ahmed (70), and grandmother, Mrs. Razia Ahmed (64), live with them and spend joyful time with their grandchildren, who also love visiting their uncle's house to play with cousins."
        ],
        banglaExplanation:
          "রাহাত (৯ বছর, ৪র্থ শ্রেণি) ও তার ছোট বোন রিতা (৭ বছর, ২য় শ্রেণি) রংপুরের একটি গ্রামে থাকে এবং **কাজিপাড়া সরকারি প্রাথমিক বিদ্যালয়ে** পড়ে। তাদের বাবা **জনাব রাকিব আহমেদ** (৩৯) বাজারে একটি মুদি দোকান চালান এবং মা **নাসরিন আহমেদ** (৩৪) উপজেলা পরিবার পরিকল্পনা কেন্দ্রে চাকরি করেন। দাদা **আমির আহমেদ** (৭০) ও দাদি **রাজিয়া আহমেদ** (৬৪) নাতি-নাতনিদের সাথে আনন্দে সময় কাটান; বাচ্চারা চাচার বাড়িতে চাচাতো ভাইবোনদের (`cousins`) সাথে খেলতে খুব ভালোবাসে।",
        activityTask:
          "ভিজ্যুয়াল স্টেজের Family Tree Explorer-এ রাহাতের ৬ জন সদস্যের বয়স ও পেশা যাচাই করো!"
      },
      teacherNotes:
        "পরিবারের ৬ জন সদস্যের নাম ও বয়স স্পষ্ট করে খাতায় তালিকাভুক্ত করতে বলুন (Rahat 9, Rita 7, Rakib 39, Nasrin 34, Amir 70, Razia 64)।",
      quickTeachingSteps: [
        "ধাপ ১: নরম বল ছুড়ে চেইন ড্রিলের মাধ্যমে পাঠটি পড়ান।",
        "ধাপ ২: প্রতিটি সদস্যের নাম, বয়স ও কর্মস্থল মিলিয়ে নিন।"
      ]
    },
    {
      id: 3,
      title: "Key Vocabulary & Rhyme: 'Happy Family' (Page 33)",
      subtitle: "পরিবার বিষয়ক নতুন শব্দ ও ৯ লাইনের মধুর ছড়া 'Happy Family' আবৃত্তি",
      phase: "৩. শব্দভাণ্ডার ও ছড়া আবৃত্তি (Vocab & Rhyme • Session 35 & 39)",
      duration: "৭ মিনিট",
      themeColor: "from-pink-600 to-rose-700",
      imageEmoji: "🎵 👨‍👩‍👧‍👦 💞",
      sceneType: "reading",
      hasVisualStage: true,
      content: {
        englishText: [
          "Rhyme: 'Happy Family' (Page 33):",
          "Mummy and daddy love me. / Grandpa and granny love me.",
          "I love my brother, he loves me too. / I love my sister, she loves me too.",
          "Mummy and daddy, grandpa and granny, / Brother, sister and me.",
          "Together we make a family, / A happy – happy family. / A happy – happy family."
        ],
        banglaExplanation:
          "'Happy Family' ছড়াটিতে পরিবারের সবার পারস্পরিক ভালোবাসা ফুটে উঠেছে: মা-বাবা, দাদা-দাদি, ভাই-বোন সবাই মিলে গড়ে ওঠে একটি সুখী পরিবার (`A happy – happy family`)!",
        vocabulary: [
          {
            word: "Younger",
            syllables: ["young", "er"],
            phonetic: "/ˈjʌŋɡə/",
            meaning: "বয়সে ছোট / কনিষ্ঠ",
            partOfSpeech: "Adjective",
            example: "Rita is Rahat's younger sister.",
            icon: "👧"
          },
          {
            word: "Grocery",
            syllables: ["gro", "cer", "y"],
            phonetic: "/ˈɡrəʊsəri/",
            meaning: "মুদিপণ্য বা মুদি দোকান",
            partOfSpeech: "Noun",
            example: "Mr. Rakib Ahmed runs a grocery shop.",
            icon: "🛒"
          },
          {
            word: "Parents",
            syllables: ["par", "ents"],
            phonetic: "/ˈpeərənts/",
            meaning: "মা ও বাবা",
            partOfSpeech: "Noun",
            example: "Rahat loves and respects his parents.",
            icon: "👫"
          },
          {
            word: "Grandparents",
            syllables: ["grand", "par", "ents"],
            phonetic: "/ˈɡrænpeərənts/",
            meaning: "দাদা-দাদি বা নানা-নানি",
            partOfSpeech: "Noun",
            example: "Amir Ahmed and Razia Ahmed are Rahat's grandparents.",
            icon: "👴"
          },
          {
            word: "Grandchildren",
            syllables: ["grand", "chil", "dren"],
            phonetic: "/ˈɡræntʃɪldrən/",
            meaning: "নাতি-নাতনি",
            partOfSpeech: "Noun",
            example: "Grandparents spend joyful time with their grandchildren.",
            icon: "👧"
          },
          {
            word: "Cousin",
            syllables: ["cous", "in"],
            phonetic: "/ˈkʌzn/",
            meaning: "চাচাতো / মামাতো / ফুফাতো ভাই বা বোন",
            partOfSpeech: "Noun",
            example: "They love to play with their cousins.",
            icon: "🧒"
          }
        ]
      },
      teacherNotes:
        "Session 39 অনুসারে ছড়াটি দলগত চেইন ড্রিলে (১ম শিক্ষার্থী ১ম লাইন, ২য় শিক্ষার্থী ২য় লাইন) আনন্দের সাথে আবৃত্তি করান।",
      quickTeachingSteps: [
        "ধাপ ১: পুরো ক্লাস ছন্দ মিলিয়ে 'Happy Family' ৯ লাইন আবৃত্তি করবে।",
        "ধাপ ২: ৬টি শব্দের সিলেবল ও অর্থ পড়ান।"
      ]
    },
    {
      id: 4,
      title: "Language Focus 1: Nouns (Naming Words in 5 Groups)",
      subtitle: "ব্যক্তি, প্রাণী, স্থান, বস্তু ও ধারণা বাচক নাম-শব্দ চেনা (পৃষ্ঠা ৩০–৩১)",
      phase: "৪. ব্যাকরণ ১ — Nouns (Grammar • Session 36)",
      duration: "৬ মিনিট",
      themeColor: "from-emerald-600 to-teal-700",
      imageEmoji: "🏷️ 🧑‍🏫 🐅",
      sceneType: "grammar",
      hasVisualStage: true,
      content: {
        englishText: [
          "TG Session 36 Definition: A Noun is a naming word. It is used for naming a person, an animal, a place, a thing, or an idea!",
          "• Person: Rahat, Rita, teacher, grocer  |  • Animal: tiger, bird, cow",
          "• Place: Rangpur, Kazipara School, village, market  |  • Thing: shop, book, kite  |  • Idea/Relationship: family, love, happiness"
        ],
        banglaExplanation:
          "কোনো ব্যক্তি (`Person`), প্রাণী (`Animal`), স্থান (`Place`), বস্তু (`Thing`) বা ভাবনা/সম্পর্ক (`Idea`) এর নাম বোঝাতে যে শব্দ বসে তাকে **Noun (বিশেষ্য)** বলে। যেমন: 'Rahat lives in a village in Rangpur'—এখানে `Rahat`, `village`, এবং `Rangpur` হলো Noun!",
        activityTask:
          "ভিজ্যুয়াল স্টেজে Rahat's story-র বাক্য থেকে ৫ শ্রেণির Noun খুঁজে বের করো!"
      },
      teacherNotes:
        "শ্রেণিকক্ষের ৫টি দলকে Person, Animal, Place, Thing ও Idea ভাগে ভাগ করে প্রতিটি দলে ৫টি করে নতুন Noun লিখতে দিন।",
      quickTeachingSteps: [
        "ধাপ ১: 'Rahat helped his grandfather' বাক্যে Noun দুটি দাগিয়ে দেখান।",
        "ধাপ ২: ৫টি ক্যাটাগরিতে ২টি করে উদাহরণ বোর্ডে লিখুন।"
      ]
    },
    {
      id: 5,
      title: "Language Focus 2: Personal Pronouns (Subject & Object Forms)",
      subtitle: "Noun-এর পরিবর্তে ব্যবহৃত Subject (he/she/they) ও Object Pronoun (him/her/them) (পৃষ্ঠা ৩১–৩২)",
      phase: "৫. ব্যাকরণ ২ — Personal Pronouns (Grammar • Session 37 & 40)",
      duration: "৭ মিনিট",
      themeColor: "from-violet-600 to-indigo-700",
      imageEmoji: "🔄 👦 👧",
      sceneType: "grammar",
      hasVisualStage: true,
      content: {
        englishText: [
          "We use Personal Pronouns to replace nouns (people, animals, or things):",
          "• Subject Pronouns (before verb): I, we, you, he, she, it, they. Example: 'Rahat studies hard. He is in Class 4.'",
          "• Object Pronouns (after verb/preposition): me, us, you, him, her, it, them. Example (TG p. 73): 'Raju gave Mamun 100 taka → Raju gave him 100 taka.'"
        ],
        banglaExplanation:
          "একই Noun বারবার না লিখে তার পরিবর্তে যে শব্দ ব্যবহার করি তাকে **Personal Pronoun** বলে! বাক্যের শুরুতে কর্তা (`Subject`) হিসেবে বসে `I, we, you, he, she, it, they`; আর ক্রিয়ার পরে কর্ম (`Object`) হিসেবে বদলে গিয়ে বসে `me, us, you, him, her, it, them`! যেমন: `Mamun` Subject হলে `he`, কিন্তু 'gave Mamun' হলে `gave him`!",
        activityTask:
          "জোড়ায় রূপান্তর করো: 'Grandpa loves Rita.' → '____ loves ____!' (উত্তর: He loves her!)"
      },
      teacherNotes:
        "TG Session 40-এ বাম ও ডান দলের খেলা: একদল Subject pronoun বলবে, অন্যদল সাথে সাথে তার Object pronoun বলবে (I→me, he→him, she→her, they→them, we→us)।",
      quickTeachingSteps: [
        "ধাপ ১: Subject ও Object Pronoun-এর ২ কলাম বোর্ডে তুলনা করে দেখান।",
        "ধাপ ২: 'I love my sister, she loves me too' (Happy Family ছড়া থেকে) লাইনে she=Subject ও me=Object দেখান!"
      ]
    },
    {
      id: 6,
      title: "Sorting Game: Subject Pronoun vs Object Pronoun",
      subtitle: "কোনগুলো Subject হিসেবে এবং কোনগুলো Object হিসেবে ব্যবহৃত হয় বাছাই করো",
      phase: "৬. বাছাই খেলা (Sorting Game • Session 40)",
      duration: "৫ মিনিট",
      themeColor: "from-teal-600 to-emerald-700",
      imageEmoji: "⚖️ 🔄 🧩",
      sceneType: "activity",
      content: {
        englishText: [
          "Sort each Personal Pronoun into Subject form (doer) or Object form (receiver)."
        ],
        banglaExplanation:
          "প্রতিটি Pronoun পড়ে ঠিক করো এটি ক্রিয়ার আগে কর্তা (`Subject`) নাকি ক্রিয়ার পরে কর্ম (`Object`) হিসেবে বসে!",
        sortingGame: {
          instruction: "প্রতিটি কার্ড সঠিক ঝুড়িতে রাখো:",
          categories: {
            cat1: { id: "subj", label: "Subject Pronoun (I, He, She, They)", icon: "👉", theme: "blue" },
            cat2: { id: "obj", label: "Object Pronoun (Me, Him, Her, Them)", icon: "🎯", theme: "amber" }
          },
          items: [
            { id: "u8-s1", label: "He (replaces boy/man subject)", category: "subj", icon: "👦" },
            { id: "u8-s2", label: "Him (Raju gave ___ 100 taka)", category: "obj", icon: "🎁" },
            { id: "u8-s3", label: "She (replaces girl/woman subject)", category: "subj", icon: "👧" },
            { id: "u8-s4", label: "Them (Grandpa loves ___)", category: "obj", icon: "👨‍👩‍👧‍👦" },
            { id: "u8-s5", label: "They (more than one person subject)", category: "subj", icon: "👥" },
            { id: "u8-s6", label: "Her (Rita's friend helped ___)", category: "obj", icon: "🤝" }
          ]
        }
      },
      teacherNotes:
        "'me' যে কখনো বাক্যের শুরুতে কর্তা হিসেবে বসে না (I love him, Me love him নয়)—তা স্পষ্ট করুন।",
      quickTeachingSteps: [
        "ধাপ ১: ৬টি Pronoun সর্ট করিয়ে উদাহরণ বাক্য বলান।"
      ]
    },
    {
      id: 7,
      title: "Punctuation Drill: Titles (Mr. / Mrs.), Age & Rhyme Lines",
      subtitle: "Mr. / Mrs., বয়স এবং 'Happy Family' ছড়ার সঠিক বিরামচিহ্ন",
      phase: "৭. বিরামচিহ্ন অনুশীলন (Punctuation • Session 40)",
      duration: "৪ মিনিট",
      themeColor: "from-purple-600 to-indigo-700",
      imageEmoji: "✍️ 👨‍👩‍👧‍👦 ✨",
      sceneType: "grammar",
      content: {
        englishText: [
          "Notice periods after titles like Mr. and Mrs., commas inside rhyme lists, and hyphens in 'happy – happy family'."
        ],
        banglaExplanation:
          "সম্মানসূচক পদবি `Mr.` / `Mrs.`-এর পর ডট/ফুলস্টপ (`.`), ছড়ায় একাধিক নামের মাঝে কমা (`,`) এবং 'He loves me too' বাক্যের শেষে সঠিক চিহ্ন দাও।",
        punctuationDrill: {
          instruction: "শূন্যস্থানে সঠিক বিরামচিহ্নটি বেছে নাও:",
          challenges: [
            {
              id: "u8-p1",
              sentenceBefore: "Mr",
              missingMark: ".",
              sentenceAfter: " Rakib Ahmed runs a grocery shop.",
              meaning: "Mr বা Mrs সংক্ষিপ্ত রূপের পর ডট (.) বসে।",
              options: [".", ","]
            },
            {
              id: "u8-p2",
              sentenceBefore: "Brother",
              missingMark: ",",
              sentenceAfter: "sister and me.",
              meaning: "দুটি বিশেষ্য পদের মাঝে তালিকার কমা (,) বসে।",
              options: [",", "?"]
            },
            {
              id: "u8-p3",
              sentenceBefore: "What does Rahat's mother do",
              missingMark: "?",
              meaning: "প্রশ্নবোধক বাক্যের শেষে Question Mark (?) বসে।",
              options: ["?", "."]
            }
          ]
        }
      },
      teacherNotes:
        "Session 38-এর Mind Map কৌশলটি দেখিয়ে শিক্ষার্থীদের নিজের পরিবার নিয়ে ৫ বাক্যের রচনা (Composition) লেখার কাজ দিন।",
      quickTeachingSteps: [
        "ধাপ ১: ৩টি চ্যালেঞ্জ সমাধান করান।"
      ]
    },
    {
      id: 8,
      title: "Unit 8 Quiz & Mind Map Composition Prompt",
      subtitle: "ইউনিট ৮ মূল্যায়ন এবং পারিবারিক মেলবন্ধনের আনন্দ",
      phase: "৮. মূল্যায়ন ও সমাপনী (Assessment • Session 40)",
      duration: "৪ মিনিট",
      themeColor: "from-slate-700 to-rose-900",
      imageEmoji: "🏆 👨‍👩‍👧‍👦 💞",
      sceneType: "activity",
      content: {
        englishText: [
          "Wonderful! Check your knowledge about Rahat's family and pronouns, and prepare a Mind Map for 'My Family' composition."
        ],
        banglaExplanation:
          "মাইন্ড ম্যাপ তৈরি করে রচনা লেখা খুব সহজ: মাঝখানে 'My Family' লিখে চারপাশে সদস্য সংখ্যা, বাসস্থান, মা-বাবার পেশা ও প্রিয় কাজ লিখে ফেলো!",
        quiz: {
          question: "Where does Rahat's mother, Mrs. Nasrin Ahmed, work?",
          options: [
            "At a village grocery shop",
            "At Kazipara Government Primary School",
            "At the Upazila Family Planning Centre",
            "At a jute factory"
          ],
          answer: "At the Upazila Family Planning Centre",
          hint: "পাঠটি দেখো: 'Their mother, Mrs. Nasrin Ahmed (34), works at the Upazila Family Planning Centre.'"
        },
        debatePrompt: {
          title: "সুখী পরিবার: কোন কাজটি পরিবারের সবাইকে সবচেয়ে কাছে আনে?",
          question: "রাহাতদের মতো সুখী পরিবার গড়ে তুলতে কোন অভ্যাসটি সবচেয়ে জরুরি?",
          optionA: {
            label: "দাদা-দাদি ও মা-বাবার সাথে আনন্দময় সময় কাটানো",
            statLabel: "পারিবারিক বন্ধন",
            reason: "গল্প শোনা, একসাথে খাওয়া ও দাদা-দাদির যত্ন নেওয়া পরিবারকে দৃঢ় করে।"
          },
          optionB: {
            label: "বাড়ির ছোট-বড় কাজে একে অপরকে সাহায্য করা",
            statLabel: "দায়িত্বশীলতা",
            reason: "সবার কাজ ভাগ করে নিলে কেউ ক্লান্ত হয় না এবং ঘরে শান্তি থাকে।"
          },
          teacherTip:
            "'Together we make a family, A happy – happy family!'—ভালোবাসা আর পারস্পরিক সাহায্যই সুখী পরিবারের রহস্য!"
        }
      },
      teacherNotes:
        "২০ নম্বরের ওয়ার্কশিটে Mind Map ভিত্তিক ৩টি সংক্ষিপ্ত প্রশ্ন ও ম্যাচিং করান।",
      quickTeachingSteps: [
        "ধাপ ১: কুইজ সমাধান করে ছড়া আরেকবার আবৃত্তি করান।"
      ]
    }
  ],
  worksheetCompanion: {
    schoolHeader: "প্রাথমিক পাঠশালা মডেল সরকারি প্রাথমিক বিদ্যালয়",
    examTitle: "অধ্যায়ভিত্তিক মূল্যায়ন ওয়ার্কশিট — Unit 8: My Family (NCTB 2026)",
    classGrade: "Class 4 (৪র্থ শ্রেণি)",
    subject: "English for Today",
    time: "৩০ মিনিট",
    marks: 20,
    sections: [
      {
        type: "fillBlanks",
        title: "Section A: Fill in the Blanks with Family Info & Pronouns (5 Marks)",
        instruction: "সঠিক শব্দ বসিয়ে শূন্যস্থান পূরণ করো (grocery, him, 64, Rangpur, them):",
        content: [
          "1. Rahat and his family live in a small village in ____________________.",
          "2. Mr. Rakib Ahmed runs a ____________________ shop in the village market.",
          "3. Rahat's grandmother Mrs. Razia Ahmed is ____________________ years old.",
          "4. Raju gave Mamun a book. → Raju gave ____________________ a book.",
          "5. Rahat loves his cousins and plays with ____________________."
        ]
      },
      {
        type: "matching",
        title: "Section B: Match Family Members with Ages / Roles (5 Marks)",
        instruction: "Column A-এর সাথে Column B-এর সঠিক মিল করো:",
        content: [
          { a: "1. Rahat", b: "a. 70 years old grandfather" },
          { a: "2. Rita", b: "b. 39 years old grocer father" },
          { a: "3. Mr. Rakib Ahmed", b: "c. 9 years old student of Class 4" },
          { a: "4. Mrs. Nasrin Ahmed", b: "d. 7 years old sister in Class 2" },
          { a: "5. Mr. Amir Ahmed", b: "e. 34 years old mother" }
        ]
      },
      {
        type: "trueFalse",
        title: "Section C: True or False (5 Marks)",
        instruction: "সঠিক হলে True এবং ভুল হলে False লেখো:",
        content: [
          "1. Rahat and Rita study at Azimia Government Primary School. ( __________ )",
          "2. Mr. Amir Ahmed and Mrs. Razia Ahmed live with their grandchildren. ( __________ )",
          "3. In 'Happy Family', together we make a sad family. ( __________ )",
          "4. A noun is a naming word for a person, animal, place or thing. ( __________ )",
          "5. 'She' is an object pronoun. ( __________ )"
        ]
      },
      {
        type: "shortQuestions",
        title: "Section D: Short Questions & Mind Map Writing (5 Marks)",
        instruction: "নিচের প্রশ্নগুলোর উত্তর ইংরেজিতে লেখো:",
        content: [
          "1. Which school do Rahat and Rita go to, and what classes are they in?\n   Answer: ________________________________________________________________",
          "2. Identify the Nouns and Pronouns in: 'Rahat plays with his sister. He helps her.'\n   Answer: ________________________________________________________________",
          "3. Write the first 4 lines of the rhyme 'Happy Family'.\n   Answer: ________________________________________________________________"
        ]
      }
    ]
  }
};

// =========================================================================
// UNIT 9: GARDENING (pp. 34–40 | TG Sessions 41–48)
// =========================================================================
export const C4_U9_GARDENING_DECK: SlideDeck = {
  id: "c4-u9-gardening",
  grade: "Class 4 (৪র্থ শ্রেণি)",
  subject: "English for Today",
  unit: "Unit 9: Gardening",
  lesson: "Activities 1.1–4.1: Rina's Garden, Countable/Uncountable Nouns, Opposites & Simple Past",
  topic: "Spade, Cow Dung, Nursery, Singular/Plural, Antonyms & Regular/Irregular Past Verbs (pp. 34–40)",
  category: "english",
  thumbnailEmoji: "🌱 🍅 🦋",
  totalSlides: 8,
  slides: [
    {
      id: 1,
      title: "Unit 9: Gardening (Activity 1.1–1.3)",
      subtitle: "বাগান তৈরির উপকরণ চেনা ও পরিবেশ সবুজ রাখার আনন্দ (পৃষ্ঠা ৩৪–৩৫)",
      phase: "১. প্রাক-পাঠ ও উপকরণ পরিচিতি (Warm-up • Session 41)",
      duration: "৪ মিনিট",
      themeColor: "from-emerald-600 to-green-700",
      imageEmoji: "🌱 🪴 🚿",
      sceneType: "campus",
      hasVisualStage: true,
      content: {
        englishText: [
          "Do you like gardening? What tools and materials do we need to make a garden?",
          "Look at page 34–35: Seed, soil/mud, spade, tub, nursery plants, cow dung, and watering pot!",
          "Today we will follow Rina's gardening journey and master THREE essential grammar skills: Countable/Uncountable Nouns, Opposites, and Simple Past Tense!"
        ],
        banglaExplanation:
          "বাগান করা শুধু চমৎকার অবসর বিনোদন নয়, এটি আমাদের তাজা সবজি ও মনোরম ফুল দেয়! আজ আমরা **রিনার বাগানের** গল্প পড়ব এবং ৩টি বড় ব্যাকরণ শিখব: (১) গণনাযোগ্য ও অগণনাযোগ্য বিশেষ্য (`Countable & Uncountable`), (২) বিপরীত শব্দ (`Opposite Words`), ও (৩) অতীত কাল (`Simple Past Tense`)!",
        activityTask:
          "বৃত্তাকারে চিন্তা করো: একটি বীজ ('seed') থেকে গাছ বড় হতে আর কী কী উপকরণ লাগে?"
      },
      teacherNotes:
        "Session 41 অনুসারে ছবি দেখিয়ে spade (কোদাল), cow dung (গোবর সার), nursery (চারা গাছের বাগান) এবং watering pot (ঝারি)-এর ইংরেজি পড়ান।",
      quickTeachingSteps: [
        "ধাপ ১: পৃষ্ঠা ৩৪-এর বাগানের উপকরণের ডায়াগ্রাম মুখে অনুশীলন করান।",
        "ধাপ ২: বাগানের সরঞ্জাম ও ফসলের ছবি শনাক্ত করান।"
      ]
    },
    {
      id: 2,
      title: "1.4 Reading: Rina's Flower and Vegetable Garden",
      subtitle: "রিনার বাড়ির সামনের বাগান, রঙিন ফুল ও টাটকা সবজি চাষ (পৃষ্ঠা ৩৫–৩৬)",
      phase: "২. পাঠ্যাংশ পঠন (Reading • Session 42–43)",
      duration: "৬ মিনিট",
      themeColor: "from-green-600 to-teal-700",
      imageEmoji: "🍅 🧅 🦋",
      sceneType: "reading",
      hasVisualStage: true,
      content: {
        englishText: [
          "Rina wanted to make a garden in front of her house, so she discussed it with her father.",
          "They used a spade to dig the land and prepared the soil with cow dung. From a nearby nursery, they bought colourful flower plants, tubs, and a watering pot.",
          "Rina watered the plants early every morning in her leisure time, and soon butterflies visited the blooming flowers.",
          "Seeing Rina's success, her mother wanted to grow vegetables too — they planted seeds and grew tomatoes, onions, and beans, enjoying fresh vegetables in daily meals. Her friends Taslima and Monir also started gardening."
        ],
        banglaExplanation:
          "রিনা তার বাড়ির সামনে (`in front of her house`) একটি বাগান বানাতে চেয়েছিল, তাই বাবার সাথে পরামর্শ করল। তারা কোদাল (`spade`) দিয়ে মাটি খুঁড়ে গোবর (`cow dung`) দিয়ে মাটি প্রস্তুত করল এবং কাছের একটি নার্সারি থেকে রঙিন ফুলগাছ, টব (`tubs`) ও পানি দেওয়ার ঝারি (`watering pot`) কিনে আনল। অবসর সময়ে (`pastime / leisure`) প্রতিদিন ভোরে রিনা গাছে পানি দিত; অচিরেই প্রজাপতিরা (`butterflies`) ফুটন্ত ফুলে উড়ে এলো! রিনার সাফল্য দেখে তার মা-ও টমেটো, পেঁয়াজ ও শিম চাষ করলেন—এ দেখে বন্ধু **তাসলিমা ও মনিরও** বাগান করা শুরু করল!",
        activityTask:
          "গল্পের Verb-গুলো লক্ষ্য করো: wanted, discussed, used, prepared, bought, watered — সবগুলো Past Tense!"
      },
      teacherNotes:
        "Session 42-এর Spotting Mistakes খেলায় 'Rina wanted to make a toy' বলুন—শিক্ষার্থীরা বলবে 'No, a garden!'",
      quickTeachingSteps: [
        "ধাপ ১: নরম বলে চেইন ড্রিল করান।",
        "ধাপ ২: তাসলিমা, মনির, বাবা ও মা—প্রত্যেকের ভূমিকা জিজ্ঞাসা করুন।"
      ]
    },
    {
      id: 3,
      title: "Key Vocabulary: Gardening Tools & Plants",
      subtitle: "বাগান চাষাবাদ ও সরঞ্জামের ৬টি গুরুত্বপূর্ণ শব্দ (পৃষ্ঠা ৩৫)",
      phase: "৩. শব্দভাণ্ডার গঠন (Vocabulary • Session 41–42)",
      duration: "৫ মিনিট",
      themeColor: "from-lime-700 to-emerald-700",
      imageEmoji: "🪴 📖 🦋",
      sceneType: "reading",
      hasVisualStage: true,
      content: {
        englishText: [
          "Practise spelling and using these 6 gardening words from Rina's story."
        ],
        banglaExplanation:
          "বাগান করতে কাজে লাগে এমন ৬টি শব্দ সিলেবল ভেঙে পড়ে নাও।",
        vocabulary: [
          {
            word: "Spade",
            syllables: ["spade"],
            phonetic: "/speɪd/",
            meaning: "কোদাল বা মাটি খোঁড়ার শাবল",
            partOfSpeech: "Noun",
            example: "They used a spade to dig the land.",
            icon: "⛏️"
          },
          {
            word: "Nursery",
            syllables: ["nurs", "er", "y"],
            phonetic: "/ˈnɜːsəri/",
            meaning: "নার্সারি (যেখানে ফুল-ফলের চারা বিক্রি হয়)",
            partOfSpeech: "Noun",
            example: "They bought flower plants from a nearby nursery.",
            icon: "🌱"
          },
          {
            word: "Watering pot",
            syllables: ["wa", "ter", "ing", "pot"],
            phonetic: "/ˈwɔːtərɪŋ pɒt/",
            meaning: "গাছে পানি দেওয়ার ঝারি / পাত্র",
            partOfSpeech: "Noun",
            example: "Rina watered plants with a watering pot.",
            icon: "🚿"
          },
          {
            word: "Tomatoes",
            syllables: ["to", "ma", "toes"],
            phonetic: "/təˈmɑːtəʊz/",
            meaning: "টমেটোগুলো (Plural of tomato)",
            partOfSpeech: "Noun (Plural)",
            example: "They grew fresh tomatoes, onions, and beans.",
            icon: "🍅"
          },
          {
            word: "Pastime",
            syllables: ["pas", "time"],
            phonetic: "/ˈpɑːstaɪm/",
            meaning: "অবসর বিনোদন বা শখ",
            partOfSpeech: "Noun",
            example: "Gardening is a joyful pastime for students.",
            icon: "⏳"
          },
          {
            word: "Bloom",
            syllables: ["bloom"],
            phonetic: "/bluːm/",
            meaning: "ফুল ফোটা বা প্রস্ফুটিত হওয়া",
            partOfSpeech: "Verb",
            example: "Butterflies visited the blooming flowers.",
            icon: "🌸"
          }
        ]
      },
      teacherNotes:
        "tomato → tomatoes (-o এর পর -es যোগ হয়) এবং butterfly → butterflies (-y বদলে -ies) রূপগুলো দেখান।",
      quickTeachingSteps: [
        "ধাপ ১: ৬টি শব্দের সিলেবল ও বানান অনুশীলন করান।"
      ]
    },
    {
      id: 4,
      title: "Language Focus 1 & 2: Countable/Uncountable Nouns & Opposites",
      subtitle: "একবচন-বহুবচন নিয়ম (Singular → Plural) এবং বিপরীত শব্দজোড়া (পৃষ্ঠা ৩৭–৩৮)",
      phase: "৪. ব্যাকরণ ১ — Nouns & Antonyms (Grammar • Session 44–45)",
      duration: "৭ মিনিট",
      themeColor: "from-sky-600 to-indigo-700",
      imageEmoji: "🔢 ↔️ 🐺",
      sceneType: "grammar",
      hasVisualStage: true,
      content: {
        englishText: [
          "Countable Nouns can be counted (Singular → Plural):",
          "• Add -s: plant→plants, onion→onions  |  • Add -es (s, sh, ch, x): class→classes, bush→bushes, tomato→tomatoes",
          "• Change -f/-fe to -ves: wolf→wolves, life→lives, leaf→leaves!",
          "Uncountable Nouns cannot be counted individually (no -s!): water, rice, air, furniture, information.",
          "Opposites (Activity 3.2): small↔big, in front of↔behind, regularly↔irregularly, fast↔slow, happy↔sad, hot↔cold, strong↔weak, near↔far."
        ],
        banglaExplanation:
          "যে Noun গণনা করা যায় (`Countable`) তার Singular ও Plural রূপ হয়: `class → classes`, `bush → bushes`, এবং শেষে `f/fe` থাকলে তা `ves` হয় (`wolf → wolves`, `life → lives`)! আর যেগুলো গণনা করা যায় না (`Uncountable`: `water, rice, air, furniture, information`) সেগুলোর বহুবচন হয় না। সাথে পৃষ্ঠা ৩৮-এর বিপরীত শব্দজোড়া যেমন `in front ↔ behind`, `regularly ↔ irregularly` চর্চা করো!",
        activityTask:
          "ভিজ্যুয়াল স্টেজে Countable/Uncountable কার্ড এবং Opposite Flip Tiles অনুশীলন করো!"
      },
      teacherNotes:
        "TG Session 44 অনুযায়ী 'furniture' ও 'information' ইংরেজিতে Uncountable Noun—তাই এগুলোর শেষে কখনো 's' বসে না তা বিশেষভাবে বুঝিয়ে বলুন!",
      quickTeachingSteps: [
        "ধাপ ১: Singular-to-Plural তিন নিয়ম (-s, -es, -ves) বোর্ডে অনুশীলন করান।",
        "ধাপ ২: Uncountable ৫টি শব্দ (water, rice, air, furniture, information) মুখস্থ বলান।"
      ]
    },
    {
      id: 5,
      title: "Language Focus 3: Simple Past Tense (Regular & Irregular Verbs)",
      subtitle: "অতীত কাজ বোঝাতে '-ed/-d' যুক্ত Regular ও অনিয়মিত Irregular Verbs (পৃষ্ঠা ৩৯–৪০)",
      phase: "৫. ব্যাকরণ ২ — Simple Past Tense (Grammar • Session 46)",
      duration: "৭ মিনিট",
      themeColor: "from-violet-600 to-purple-700",
      imageEmoji: "⏪ 📝 🌿",
      sceneType: "grammar",
      hasVisualStage: true,
      content: {
        englishText: [
          "Simple Past Structure: Subject + Past form of Verb (V2) + Rest of sentence.",
          "• Regular Verbs (+ -ed or -d): want → wanted  •  discuss → discussed  •  water → watered  •  prepare → prepared.",
          "• Irregular Verbs (no -ed rule!): is → was  •  run → ran  •  say → said  •  do → did  •  eat → ate  •  buy → bought  •  grow → grew."
        ],
        banglaExplanation:
          "আগে ঘটে যাওয়া কাজ (`Past Activities`) বলতে **Simple Past Tense** বসে: `Subject + Verb-এর Past Form (V2)`। বেশিরভাগ ক্রিয়ার শেষে `-ed` বা `-d` যোগ হয় (`want → wanted`, `discuss → discussed`)। কিন্তু কিছু **Irregular Verb** সম্পূর্ণ বদলে যায়—যেমন `is → was`, `run → ran`, `say → said`, `do → did`, `eat → ate`, `buy → bought`, `grow → grew`!",
        activityTask:
          "গত ছুটির দিন ('My Last Weekend') নিয়ে Simple Past Tense ব্যবহার করে ৩টি বাক্য বলো!"
      },
      teacherNotes:
        "রিনার গল্প থেকেই Past tense-এর উদাহরণ (Rina wanted to make a garden. She discussed with her father.) বোর্ডে দেখান।",
      quickTeachingSteps: [
        "ধাপ ১: ৪ জোড়া Regular এবং ৫ জোড়া Irregular Verb জোড়ায় চর্চা করান।",
        "ধাপ ২: 'I ate fresh tomatoes' / 'We went to a nursery' মুখে তৈরি করান।"
      ]
    },
    {
      id: 6,
      title: "Sorting Game: Regular (-ed) vs Irregular Past Verbs",
      subtitle: "কোন ক্রিয়াগুলো -ed/-d নিয়ম মানে আর কোনগুলো অনিয়মিতভাবে (Irregular) বদলায় বাছাই করো",
      phase: "৬. বাছাই খেলা (Sorting Game • Session 48)",
      duration: "৫ মিনিট",
      themeColor: "from-amber-600 to-orange-700",
      imageEmoji: "⚖️ ⏪ 🧩",
      sceneType: "activity",
      content: {
        englishText: [
          "Sort each past-tense verb from Unit 9 into Regular (-ed/-d) or Irregular form."
        ],
        banglaExplanation:
          "ক্রিয়ার অতীত রূপ দেখে ঠিক করো এটি `-ed/-d` নিয়ম মেনেছে নাকি সম্পূর্ণ আলাদা শব্দে (`Irregular`) রূপান্তরিত হয়েছে!",
        sortingGame: {
          instruction: "প্রতিটি Verb সঠিক ঝুড়িতে রাখো:",
          categories: {
            cat1: { id: "reg", label: "Regular Verb (+ d / + ed)", icon: "➕", theme: "emerald" },
            cat2: { id: "irreg", label: "Irregular Verb (নতুন রূপ)", icon: "🔀", theme: "purple" }
          },
          items: [
            { id: "u9-s1", label: "wanted (want + ed)", category: "reg", icon: "💭" },
            { id: "u9-s2", label: "bought (buy → bought)", category: "irreg", icon: "🛍️" },
            { id: "u9-s3", label: "discussed (discuss + ed)", category: "reg", icon: "🗣️" },
            { id: "u9-s4", label: "grew (grow → grew)", category: "irreg", icon: "🌱" },
            { id: "u9-s5", label: "watered (water + ed)", category: "reg", icon: "🚿" },
            { id: "u9-s6", label: "ate (eat → ate) / did (do → did)", category: "irreg", icon: "🥗" }
          ]
        }
      },
      teacherNotes:
        "সব ক্রিয়ার শেষে যে অন্ধভাবে '-ed' বসানো যায় না ('buyed' বা 'eated' ভুল!)—সর্টিং গেমে সেটিই জোর দিন।",
      quickTeachingSteps: [
        "ধাপ ১: ৬টি Verb সর্ট করে তাদের Present ও Past উভয় রূপ বলান।"
      ]
    },
    {
      id: 7,
      title: "Punctuation Drill: Lists, Past Events & Questions",
      subtitle: "বাগানের সবজির তালিকা ও অতীতকালের বাক্যে কমা (,) ও প্রশ্নবোধক চিহ্ন (?)",
      phase: "৭. বিরামচিহ্ন অনুশীলন (Punctuation • Session 48)",
      duration: "৪ মিনিট",
      themeColor: "from-purple-600 to-indigo-700",
      imageEmoji: "✍️ 🍅 ❓",
      sceneType: "grammar",
      content: {
        englishText: [
          "Separate three or more garden vegetables with commas (,), and end past questions with a question mark (?)."
        ],
        banglaExplanation:
          "একাধিক সবজির নামের মাঝে কমা (`,`) এবং 'How did...', 'What did...' প্রশ্নের শেষে প্রশ্নবোধক চিহ্ন (`?`) বসাও।",
        punctuationDrill: {
          instruction: "শূন্যস্থানে সঠিক বিরামচিহ্নটি বেছে নাও:",
          challenges: [
            {
              id: "u9-p1",
              sentenceBefore: "They grew tomatoes",
              missingMark: ",",
              sentenceAfter: "onions and beans.",
              meaning: "৩টি সবজির নামের মধ্যে কমা (,) বসে।",
              options: [",", "."]
            },
            {
              id: "u9-p2",
              sentenceBefore: "What tool did Rina use to dig the land",
              missingMark: "?",
              meaning: "প্রশ্নের শেষে Question Mark (?) বসে।",
              options: ["?", "."]
            },
            {
              id: "u9-p3",
              sentenceBefore: "Rina watered the plants every morning",
              missingMark: ".",
              meaning: "বর্ণনামূলক বাক্যের শেষে ফুলস্টপ (.) বসে।",
              options: [".", "!"]
            }
          ]
        }
      },
      teacherNotes:
        "Session 47 অনুযায়ী 'My Last Weekend' বিষয়ে Mind Map এঁকে অন্তত ৫টি Simple Past বাক্য লিখতে বলুন।",
      quickTeachingSteps: [
        "ধাপ ১: ৩টি চ্যালেঞ্জ সমাধান করান।"
      ]
    },
    {
      id: 8,
      title: "Unit 9 Quiz & Gardening Reflection",
      subtitle: "ইউনিট ৯ মূল্যায়ন ও বাগান চর্চার সুফল",
      phase: "৮. মূল্যায়ন ও সমাপনী (Assessment • Session 48)",
      duration: "৪ মিনিট",
      themeColor: "from-slate-700 to-emerald-900",
      imageEmoji: "🏆 🌱 🦋",
      sceneType: "activity",
      content: {
        englishText: [
          "Well done! Let's review Rina's garden, plural rules, and irregular past tense forms."
        ],
        banglaExplanation:
          "নিজের হাতে গাছ লাগালে পরিবেশ শীতল থাকে ও বিষমুক্ত টাটকা সবজি পাওয়া যায়। নিচের কুইজটি উত্তর দাও!",
        quiz: {
          question: "Which of the following is an UNCOUNTABLE noun taught in Unit 9 (Activity 3.1)?",
          options: [
            "tomatoes",
            "wolves",
            "furniture",
            "classes"
          ],
          answer: "furniture",
          hint: "TG Session 44-এ উল্লিখিত ৫টি Uncountable Noun: water, rice, air, furniture, information!"
        },
        debatePrompt: {
          title: "বাগানের সেরা সুফল: রঙিন ফুল নাকি টাটকা সবজি?",
          question: "রিনার বাগানের কোন অংশটি তোমাকে সবচেয়ে বেশি উৎসাহিত করে?",
          optionA: {
            label: "বাড়ির সামনে সুন্দর ফুলের বাগান ও প্রজাপতি",
            statLabel: "সৌন্দর্য ও প্রকৃতি",
            reason: "ফুটন্ত ফুল ও প্রজাপতি মনকে প্রফুল্ল রাখে এবং প্রকৃতির সৌন্দর্য বাড়ায়।"
          },
          optionB: {
            label: "টমেটো, পেঁয়াজ ও শিমের মতো টাটকা সবজি চাষ",
            statLabel: "পুষ্টি ও স্বনির্ভরতা",
            reason: "নিজের বাগানের তাজা সবজি পরিবারের প্রতিদিনের খাবারে পুষ্টি জোগায়।"
          },
          teacherTip:
            "রিনা ও তার মায়ের মতো একটি ছোট বাগানেই একপাশে ফুল ও অন্যপাশে টাটকা সবজি চাষ করা সবচেয়ে চমৎকার!"
        }
      },
      teacherNotes:
        "২০ নম্বরের ওয়ার্কশিটে Singular/Plural, Opposites ও Past Verb চর্চা করান।",
      quickTeachingSteps: [
        "ধাপ ১: কুইজ সমাধান করান।"
      ]
    }
  ],
  worksheetCompanion: {
    schoolHeader: "প্রাথমিক পাঠশালা মডেল সরকারি প্রাথমিক বিদ্যালয়",
    examTitle: "অধ্যায়ভিত্তিক মূল্যায়ন ওয়ার্কশিট — Unit 9: Gardening (NCTB 2026)",
    classGrade: "Class 4 (৪র্থ শ্রেণি)",
    subject: "English for Today",
    time: "৩০ মিনিট",
    marks: 20,
    sections: [
      {
        type: "fillBlanks",
        title: "Section A: Fill in the Blanks with Past Verbs & Story Words (5 Marks)",
        instruction: "সঠিক শব্দ বসিয়ে শূন্যস্থান পূরণ করো (wolves, bought, spade, lives, cow dung):",
        content: [
          "1. Rina and her father used a ____________________ to dig the land.",
          "2. They mixed ____________________ into the soil to make it fertile.",
          "3. They ____________________ colourful flower plants from a nearby nursery.",
          "4. The plural of 'wolf' is ____________________.",
          "5. The plural of 'life' is ____________________."
        ]
      },
      {
        type: "matching",
        title: "Section B: Match Words with Opposites or Past Forms (5 Marks)",
        instruction: "Column A-এর সাথে Column B-এর সঠিক মিল করো:",
        content: [
          { a: "1. In front (Opposite)", b: "a. Ran" },
          { a: "2. Regularly (Opposite)", b: "b. Watered" },
          { a: "3. Eat (Past Form)", b: "c. Irregularly" },
          { a: "4. Run (Past Form)", b: "d. Behind" },
          { a: "5. Water (Past Form)", b: "e. Ate" }
        ]
      },
      {
        type: "trueFalse",
        title: "Section C: True or False (5 Marks)",
        instruction: "সঠিক হলে True এবং ভুল হলে False লেখো:",
        content: [
          "1. Rina made her garden behind her house. ( __________ )",
          "2. Rina watered her plants early every morning. ( __________ )",
          "3. Rina's mother grew tomatoes, onions, and beans. ( __________ )",
          "4. 'Water' and 'information' are countable nouns. ( __________ )",
          "5. Taslima and Monir were inspired by Rina to start gardening. ( __________ )"
        ]
      },
      {
        type: "shortQuestions",
        title: "Section D: Short Questions (5 Marks)",
        instruction: "নিচের প্রশ্নগুলোর উত্তর ইংরেজিতে লেখো:",
        content: [
          "1. Name four items Rina bought or used to start her garden.\n   Answer: ________________________________________________________________",
          "2. Write the Plural forms of: class, bush, wolf.\n   Answer: ________________________________________________________________",
          "3. Write the Past forms of: is, say, do, discuss.\n   Answer: ________________________________________________________________"
        ]
      }
    ]
  }
};

// =========================================================================
// UNIT 10: A LETTER TO A FRIEND (pp. 41–45 | TG Sessions 49–53)
// =========================================================================
export const C4_U10_LETTER_TO_FRIEND_DECK: SlideDeck = {
  id: "c4-u10-letter-to-a-friend",
  grade: "Class 4 (৪র্থ শ্রেণি)",
  subject: "English for Today",
  unit: "Unit 10: A Letter to a Friend",
  lesson: "Activities 1.1–4.2: Mamun's Letter to Hasib, 8 Parts of an Informal Letter & Envelope",
  topic: "44 Aftabnagar Dhaka to Ramgarh Khagrachari, 8 Letter Parts, Reply Writing & Stamp/Envelope (pp. 41–45)",
  category: "english",
  thumbnailEmoji: "✉️ 📮 🥒",
  totalSlides: 8,
  slides: [
    {
      id: 1,
      title: "Unit 10: A Letter to a Friend (Activity 1.1)",
      subtitle: "চিঠি যোগাযোগের মাধ্যম ও ব্যক্তিগত পত্র লেখার আনন্দ (পৃষ্ঠা ৪১)",
      phase: "১. প্রাক-পাঠ ও যোগাযোগ মাধ্যম (Warm-up • Session 49)",
      duration: "৪ মিনিট",
      themeColor: "from-sky-600 to-blue-700",
      imageEmoji: "✉️ 🕊️ 📮",
      sceneType: "campus",
      hasVisualStage: true,
      content: {
        englishText: [
          "Look at page 41: Before mobile phones and WhatsApp, how did people communicate over long distances? Messenger pigeons, handwritten letters, and post offices!",
          "Even today, personal letters remain warm, thoughtful treasures you can hold and keep!",
          "Today we will read Mamun's letter to his friend Hasib Ahmed and learn the 8 parts of an informal letter plus envelope addressing!"
        ],
        banglaExplanation:
          "আজকাল আমরা ফোনে দ্রুত কথা বলি বটে, কিন্তু হাতে লেখা একটি **ব্যক্তিগত চিঠি (Informal Letter)** এখনো অনেক আনন্দের ও যত্নের স্মৃতি হয়ে থাকে! আজ ইউনিট ১০-এ ঢাকা থেকে খাগড়াছড়ির হাসিবকে লেখা **মামুনের চিঠি**, চিঠির **৮টি অংশ** এবং খামের ওপর সঠিক নিয়মে **ডাকটিকিট (Stamp) ও ঠিকানা লেখা** শিখব!",
        activityTask:
          "জোড়ায় আলোচনা করো: তুমি কি কখনো দূরবর্তী বন্ধু বা আত্মীয়কে হাতে লেখা চিঠি পাঠিয়েছ?"
      },
      teacherNotes:
        "Session 49 অনুযায়ী পৃষ্ঠা ৪১-এর যোগাযোগের ছবিগুলো (পায়রা, ডাকবাক্স, চিঠি) দেখিয়ে পাঠের সূচনা করুন।",
      quickTeachingSteps: [
        "ধাপ ১: আধুনিক ও পুরোনো যোগাযোগ মাধ্যমের তুলনা করুন।",
        "ধাপ ২: আজও জন্মদিনে বা প্রিয় বন্ধুকে চিঠি পাঠানো যে সুন্দর অভ্যাস তা বলুন।"
      ]
    },
    {
      id: 2,
      title: "1.2 Reading: Mamun's Letter to Hasib Ahmed (Full Structure)",
      subtitle: "ঢাকার আফতাবনগর থেকে খাগড়াছড়ির রামগড়ে সবজি বাগান নিয়ে মামুনের চিঠি (পৃষ্ঠা ৪২)",
      phase: "২. চিঠি পঠন ও গঠন (Letter Reading • Session 49–50)",
      duration: "৬ মিনিট",
      themeColor: "from-emerald-600 to-teal-700",
      imageEmoji: "🏡 🍅 🥒",
      sceneType: "reading",
      hasVisualStage: true,
      content: {
        englishText: [
          "44, Aftabnagar, Badda, Dhaka  |  01 April, 2026",
          "Dear Hasib,",
          "I was very glad to hear from you in your last letter. Thank you for sharing your news!",
          "Today I want to tell you how I spend my free time in my vegetable garden. I started planting small seeds and now tomatoes, beans, and cucumbers are growing well. Tasting fresh ripe vegetables makes my whole family happy!",
          "Please visit my home in Dhaka sometime and taste our fresh garden vegetables! Write back soon!",
          "Your friend,  |  Mamun"
        ],
        banglaExplanation:
          "`০১ এপ্রিল, ২০২৬` তারিখে **মামুন** ঢাকার `৪৪, আফতাবনগর, বাড্ডা` থেকে তার বন্ধু **হাসিব আহমেদকে** (দক্ষিণ গর্জনতলী, রামগড়, খাগড়াছড়ি) এই সুন্দর চিঠিটি লিখেছে। মামুন তার অবসর সময়ে করা **সবজি বাগানের** কথা জানিয়েছে—যেখানে টমেটো, শিম ও শসা (`tomatoes, beans, and cucumbers`) ফলেছে! শেষে সে হাসিবকে ঢাকায় বেড়াতে আসার আমন্ত্রণ জানিয়েছে।",
        activityTask:
          "চিঠির প্রেরক কে (Mamun) ও প্রাপক কে (Hasib Ahmed) — দুজনের ঠিকানা ভালোভাবে দেখে নাও!"
      },
      teacherNotes:
        "চিঠিতে ১ম অনুচ্ছেদে কুশল/ধন্যবাদ, মূল অংশে বাগানের বর্ণনা এবং শেষ অনুচ্ছেদে আমন্ত্রণ ও বিদায়—এই ৩ অনুচ্ছেদ কাঠামো দেখান।",
      quickTeachingSteps: [
        "ধাপ ১: চিঠির প্রতিটি অংশ আঙুল রেখে পড়ে শোনান।",
        "ধাপ ২: True/False প্রশ্নগুলো (Activity 2.1) মুখে যাচাই করান।"
      ]
    },
    {
      id: 3,
      title: "1.4 Letter Anatomy: The 8 Essential Parts of a Personal Letter",
      subtitle: "ব্যক্তিগত চিঠির ৮টি আবশ্যক অংশ ও অবস্থান (পৃষ্ঠা ৪৩)",
      phase: "৩. চিঠির ৮টি অংশ (Letter Parts Lab • Session 51)",
      duration: "৭ মিনিট",
      themeColor: "from-indigo-600 to-violet-700",
      imageEmoji: "📐 📋 ✍️",
      sceneType: "grammar",
      hasVisualStage: true,
      content: {
        englishText: [
          "TG Session 49 Lists ALL 8 Parts of a Personal Letter in order:",
          "1. Sender's Address ('44, Aftabnagar, Badda, Dhaka')  •  2. Date ('01 April, 2026')  •  3. Salutation ('Dear Hasib,')",
          "4. First Paragraph (Opening greeting/glad to hear)  •  5. Body (Main topic: Vegetable garden)",
          "6. Last Paragraph (Invitation / 'Write back soon!')  •  7. Closing ('Your friend,')  •  8. Signature ('Mamun')"
        ],
        banglaExplanation:
          "শিক্ষক সহায়িকা (Session 49) অনুযায়ী একটি আদর্শ ব্যক্তিগত চিঠিতে মোট **৮টি অংশ** থাকে: (১) প্রেরকের ঠিকানা (`Address`), (২) তারিখ (`Date`), (৩) সম্ভাষণ (`Salutation` — `Dear Hasib,`), (৪) প্রথম অনুচ্ছেদ (`First Paragraph`), (৫) মূল বক্তব্য (`Body`), (৬) শেষ অনুচ্ছেদ (`Last Paragraph`), (৭) বিদায় সূচক সমাপ্তি (`Closing` — `Your friend,`), এবং (৮) স্বাক্ষর (`Signature` — `Mamun`)!",
        activityTask:
          "ইন্টারেক্টিভ স্টেজের Interactive Letter & Envelope Builder-এ ৮টি অংশে ক্লিক করে প্রতিটি স্থান যাচাই করো!"
      },
      teacherNotes:
        "কমা কখন বসে তা দেখিয়ে দিন: 'Dear Hasib,' এবং 'Your friend,'—এই দুটির শেষে অবশ্যই কমা (,) থাকে।",
      quickTeachingSteps: [
        "ধাপ ১: ভিজ্যুয়াল স্টেজের চিঠির লেআউট থেকে ১ থেকে ৮ পর্যন্ত প্রতিটি অংশ ক্লিক করে দেখান।"
      ]
    },
    {
      id: 4,
      title: "Dialogue & Vocabulary: Formatting Letter & Envelope",
      subtitle: "খামের নিয়ম নিয়ে হাসিব-শিক্ষকের সংলাপ এবং ৬টি পত্র বিষয়ক শব্দ (পৃষ্ঠা ৪৪–৪৫)",
      phase: "৪. সংলাপ ও শব্দভাণ্ডার (Dialogue & Vocab • Session 52)",
      duration: "৬ মিনিট",
      themeColor: "from-amber-600 to-orange-700",
      imageEmoji: "📮 📖 🥒",
      sceneType: "dialogue",
      hasVisualStage: true,
      content: {
        englishText: [
          "Learn how to write sender and receiver addresses clearly on an envelope with a stamp!"
        ],
        banglaExplanation:
          "চিঠির ভেতর ঠিকভাবে লেখার পর খামের (`Envelope`) ওপরে বামে **প্রেরক (From)** এবং ডানে **প্রাপক (To)**-এর ঠিকানা ও ডান কোণায় **ডাকটিকিট (Stamp)** লাগাতে হয়।",
        dialogue: [
          {
            speaker: "Hasib",
            team: "Student",
            text: "Where should I write my address and date on a personal letter?",
            avatar: "👦"
          },
          {
            speaker: "Teacher",
            team: "Guide",
            text: "Write your address and the date at the top, followed by the salutation 'Dear ...,' on the left.",
            avatar: "👩‍🏫"
          },
          {
            speaker: "Hasib",
            team: "Student",
            text: "And how should I address the envelope when I reply to Mamun?",
            avatar: "👦"
          },
          {
            speaker: "Teacher",
            team: "Guide",
            text: "Write Sender (From) on the left, Receiver (To) on the right, and glue the stamp at the top right corner!",
            avatar: "👩‍🏫"
          }
        ],
        vocabulary: [
          {
            word: "Salutation",
            syllables: ["sal", "u", "ta", "tion"],
            phonetic: "/ˌsæljuˈteɪʃn/",
            meaning: "সম্ভাষণ (যেমন: Dear Hasib,)",
            partOfSpeech: "Noun",
            example: "Begin your letter with a warm salutation.",
            icon: "👋"
          },
          {
            word: "Body",
            syllables: ["bod", "y"],
            phonetic: "/ˈbɒdi/",
            meaning: "চিঠির মূল বক্তব্যের অংশ",
            partOfSpeech: "Noun",
            example: "Describe your garden in the body paragraph.",
            icon: "📄"
          },
          {
            word: "Signature",
            syllables: ["sig", "na", "ture"],
            phonetic: "/ˈsɪɡnətʃə/",
            meaning: "স্বাক্ষর (প্রেরকের নাম)",
            partOfSpeech: "Noun",
            example: "Put your signature at the bottom after closing.",
            icon: "✍️"
          },
          {
            word: "Envelope",
            syllables: ["en", "ve", "lope"],
            phonetic: "/ˈenvələʊp/",
            meaning: "চিঠির খাম",
            partOfSpeech: "Noun",
            example: "Write the sender and receiver addresses on the envelope.",
            icon: "✉️"
          },
          {
            word: "Stamp",
            syllables: ["stamp"],
            phonetic: "/stæmp/",
            meaning: "ডাকটিকিট",
            partOfSpeech: "Noun",
            example: "Glue the stamp on the top right corner of the envelope.",
            icon: "📮"
          },
          {
            word: "Cucumbers",
            syllables: ["cu", "cum", "bers"],
            phonetic: "/ˈkjuːkʌmbəz/",
            meaning: "শসা (একাধিক)",
            partOfSpeech: "Noun (Plural)",
            example: "Mamun grows tomatoes, beans, and cucumbers.",
            icon: "🥒"
          }
        ]
      },
      teacherNotes:
        "Session 52 নির্দেশনা: খামের বামে প্রেরক (From: Hasib Ahmed...) ও ডানে প্রাপক (To: Mamun...) এবং একদম ওপরে ডান কোণায় Stamp বক্স আঁকিয়ে দেখান।",
      quickTeachingSteps: [
        "ধাপ ১: ৬টি শব্দের সিলেবল ভেঙে পড়ান।",
        "ধাপ ২: খাতায় একটি খামের বক্স এঁকে Stamp, From ও To চিহ্নিত করান।"
      ]
    },
    {
      id: 5,
      title: "Writing Workshop: Hasib's Reply & Envelope Rule (Activity 4.1–4.2)",
      subtitle: "খাগড়াছড়ির হাসিব হয়ে ঢাকায় মামুনের কাছে উত্তর-চিঠি লেখা (পৃষ্ঠা ৪৫)",
      phase: "৫. পত্র লিখন ও খাম অঙ্কন (Writing Workshop • Session 52–53)",
      duration: "৬ মিনিট",
      themeColor: "from-teal-600 to-cyan-700",
      imageEmoji: "📮 🏔️ 🏡",
      sceneType: "grammar",
      hasVisualStage: true,
      content: {
        englishText: [
          "Now imagine you are Hasib Ahmed (South Garjantali, Ramgarh, Khagrachari). Write a reply letter to Mamun using these clues:",
          "• Heading: South Garjantali, Ramgarh, Khagrachari | Date  • Salutation: Dear Mamun,",
          "• Body: Thank Mamun for inviting you; share one favourite hobby or place in Ramgarh; invite Mamun to Khagrachari!",
          "• Envelope: Left = From Hasib Ahmed (Ramgarh, Khagrachari) | Right = To Mamun (44, Aftabnagar, Badda, Dhaka) | Top Right = STAMP."
        ],
        banglaExplanation:
          "মামুনের চিঠির জবাব যখন হাসিব লিখবে, তখন চিঠির ওপরের ঠিকানা হবে **হাসিবের নিজের ঠিকানা** (`South Garjantali, Ramgarh, Khagrachari`) এবং খামের **To** ঘরে বসবে **মামুনের ঠিকানা** (`44, Aftabnagar, Badda, Dhaka`)! একইভাবে ডাকটিকিট (`Stamp`) থাকবে খামের ওপরে ডান কোণায়।",
        activityTask:
          "ভিজ্যুয়াল স্টেজে 'Mamun → Hasib' ও 'Hasib → Mamun (Reply)' ট্যাবে ক্লিক করে প্রেরক-প্রাপকের বদল দেখো!"
      },
      teacherNotes:
        "প্রেরকের ঠিকানা চিঠির ভেতরে থাকে, আর প্রাপকের ঠিকানা খামের ডানদিকে ('To') থাকে—এই দুইয়ের জায়গা যেন পাল্টাপাল্টি না হয় তা যাচাই করুন।",
      quickTeachingSteps: [
        "ধাপ ১: বোর্ডে প্রেরক-প্রাপকের ঠিকানা বদলের নিয়ম দেখান।",
        "ধাপ ২: শিক্ষার্থীদের নিজ নামে একটি খাম সাজাতে দিন।"
      ]
    },
    {
      id: 6,
      title: "Sorting Game: Inside the Letter vs On the Envelope",
      subtitle: "কোন অংশটি চিঠির কাগজের ভেতরে এবং কোনটি খামের ওপরে থাকে তা বাছাই করো",
      phase: "৬. বাছাই খেলা (Sorting Game • Session 53)",
      duration: "৫ মিনিট",
      themeColor: "from-emerald-600 to-green-700",
      imageEmoji: "🗂️ ✉️ 📮",
      sceneType: "activity",
      content: {
        englishText: [
          "Sort each letter element into 'Inside the Letter Sheet' or 'On the Envelope'."
        ],
        banglaExplanation:
          "চিঠি লেখার কোন কোন অংশ কাগজের ভেতরে আর কোন অংশ খামের ওপরে লেখা হয় তা বাছাই করো!",
        sortingGame: {
          instruction: "প্রতিটি কার্ড সঠিক স্থানে রাখো:",
          categories: {
            cat1: { id: "inside", label: "Inside Letter Paper (চিঠির কাগজে)", icon: "📄", theme: "blue" },
            cat2: { id: "env", label: "On the Envelope (খামের ওপরে)", icon: "✉️", theme: "amber" }
          },
          items: [
            { id: "u10-s1", label: "Salutation ('Dear Hasib,')", category: "inside", icon: "👋" },
            { id: "u10-s2", label: "Postage Stamp (top right corner)", category: "env", icon: "📮" },
            { id: "u10-s3", label: "Body paragraphs about garden", category: "inside", icon: "🌱" },
            { id: "u10-s4", label: "Receiver address ('To: ...') on right", category: "env", icon: "📍" },
            { id: "u10-s5", label: "Closing & Signature ('Your friend, Mamun')", category: "inside", icon: "✍️" },
            { id: "u10-s6", label: "Sender address ('From: ...') on left", category: "env", icon: "🏠" }
          ]
        }
      },
      teacherNotes:
        "সব শিক্ষার্থীর কাছ থেকে 'Top right corner'-এ কী থাকে উত্তর নিয়ে নিশ্চিত হোন (Stamp)।",
      quickTeachingSteps: [
        "ধাপ ১: ৬টি অংশ সর্ট করে চিঠি ও খামের পার্থক্য দৃঢ় করুন।"
      ]
    },
    {
      id: 7,
      title: "Punctuation Drill: Address Commas, Salutation & Closing",
      subtitle: "ঠিকানা, তারিখ, সম্ভাষণ ('Dear Hasib,') ও সমাপ্তিতে ('Your friend,') কমার ব্যবহার",
      phase: "৭. বিরামচিহ্ন অনুশীলন (Punctuation • Session 53)",
      duration: "৪ মিনিট",
      themeColor: "from-purple-600 to-indigo-700",
      imageEmoji: "✍️ ✉️ 🔤",
      sceneType: "grammar",
      content: {
        englishText: [
          "Commas (,) are essential inside addresses ('44, Aftabnagar, Badda, Dhaka'), dates ('01 April, 2026'), salutations ('Dear Hasib,'), and closings ('Your friend,')."
        ],
        banglaExplanation:
          "চিঠিতে `Dear Hasib,` এবং `Your friend,`-এর পর অবশ্যই কমা (`,`) দিতে হয়!",
        punctuationDrill: {
          instruction: "শূন্যস্থানে সঠিক বিরামচিহ্নটি বেছে নাও:",
          challenges: [
            {
              id: "u10-p1",
              sentenceBefore: "Dear Hasib",
              missingMark: ",",
              meaning: "সম্ভাষণ (Salutation)-এর শেষে সব সময় কমা (,) বসে।",
              options: [",", "."]
            },
            {
              id: "u10-p2",
              sentenceBefore: "Your friend",
              missingMark: ",",
              sentenceAfter: " Mamun",
              meaning: "বিদায় সূচক Closing Phrase-এর পর কমা (,) বসে।",
              options: [",", "?"]
            },
            {
              id: "u10-p3",
              sentenceBefore: "Write back soon",
              missingMark: "!",
              meaning: "আন্তরিক অনুরোধ বা বিদায়-শুভেচ্ছায় বিস্ময়চিহ্ন (!) বা ফুলস্টপ বসে।",
              options: ["!", ","]
            }
          ]
        }
      },
      teacherNotes:
        "ঠিকানায় বাড়ি নম্বর, রোড/এলাকা, থানা, জেলা আলাদা করতে কমা ব্যবহারের নিয়ম বোর্ডে দেখিয়ে দিন।",
      quickTeachingSteps: [
        "ধাপ ১: ৩টি চ্যালেঞ্জ সমাধান করান।"
      ]
    },
    {
      id: 8,
      title: "Unit 10 Quiz & Envelope Reflection",
      subtitle: "ইউনিট ১০ মূল্যায়ন ও চিঠি লেখার মূল্যবোধ",
      phase: "৮. মূল্যায়ন ও সমাপনী (Assessment • Session 53)",
      duration: "৪ মিনিট",
      themeColor: "from-slate-700 to-indigo-900",
      imageEmoji: "🏆 ✉️ 📮",
      sceneType: "activity",
      content: {
        englishText: [
          "Excellent work! Verify every part of an informal letter and envelope layout."
        ],
        banglaExplanation:
          "চিঠি লেখার ৮টি ধাপ আয়ত্ত করে ফেললে এবার তুমি নিজেই দূর-দূরান্তের বন্ধুকে ইংরেজিতে সুন্দর চিঠি লিখতে পারবে!",
        quiz: {
          question: "According to Unit 10 (Session 52), where do we glue the postage stamp on an envelope?",
          options: [
            "On the bottom left corner",
            "In the middle of the letter",
            "On the top right corner of the envelope",
            "On the back flap only"
          ],
          answer: "On the top right corner of the envelope",
          hint: "TG Session 52-এর লাইন মনে করো: 'We write sender's address to the left, receiver address to the right, and glue stamp on the top right corner of the envelope.'"
        },
        debatePrompt: {
          title: "বন্ধুকে সংবাদ দেওয়া: হাতে লেখা চিঠি নাকি ফোনে মেসেজ?",
          question: "বন্ধুর সাথে মনের অনুভূতি ভাগাভাগি করতে কোনটি বেশি বিশেষ মনে হয়?",
          optionA: {
            label: "নিজের হাতে লেখা একটি যত্নের চিঠি",
            statLabel: "স্থায়ী স্মৃতি ও আন্তরিকতা",
            reason: "নিজের হাতের লেখায় ছবি বা সবজি বাগানের গল্প সাজিয়ে পাঠালে বন্ধু সেটি বছরের পর বছর যত্ন করে রাখতে পারে।"
          },
          optionB: {
            label: "দ্রুত ফোনে বা মেসেজে কথা বলা",
            statLabel: "তাৎক্ষণিক যোগাযোগ",
            reason: "জরুরি খবর সঙ্গে সঙ্গে জানানোর জন্য ফোন বা মেসেজ দ্রুততম উপায়।"
          },
          teacherTip:
            "দুটিরই আলাদা মূল্য আছে—জরুরি খবরের জন্য ফোন আর ভালোবাসা ও গভীর বন্ধুত্ব প্রকাশে চিঠির তুলনা নেই!"
        }
      },
      teacherNotes:
        "অধ্যায়ভিত্তিক ২০ নম্বরের ওয়ার্কশিটে বাড়ির কাজ হিসেবে বন্ধুকে চিঠি লিখতে দিন।",
      quickTeachingSteps: [
        "ধাপ ১: কুইজ সমাধান করিয়ে ওয়ার্কশিট প্রদান করুন।"
      ]
    }
  ],
  worksheetCompanion: {
    schoolHeader: "প্রাথমিক পাঠশালা মডেল সরকারি প্রাথমিক বিদ্যালয়",
    examTitle: "অধ্যায়ভিত্তিক মূল্যায়ন ওয়ার্কশিট — Unit 10: A Letter to a Friend (NCTB 2026)",
    classGrade: "Class 4 (৪র্থ শ্রেণি)",
    subject: "English for Today",
    time: "৩০ মিনিট",
    marks: 20,
    sections: [
      {
        type: "fillBlanks",
        title: "Section A: Fill in the Blanks with Letter Info (5 Marks)",
        instruction: "সঠিক শব্দ বসিয়ে শূন্যস্থান পূরণ করো (cucumbers, Khagrachari, Dhaka, right, eight):",
        content: [
          "1. Mamun lives at 44, Aftabnagar, Badda, ____________________.",
          "2. Hasib Ahmed lives in South Garjantali, Ramgarh, ____________________.",
          "3. Tomatoes, beans, and ____________________ are growing in Mamun's garden.",
          "4. There are ____________________ essential parts in an informal letter.",
          "5. On an envelope, we glue the stamp on the top ____________________ corner."
        ]
      },
      {
        type: "matching",
        title: "Section B: Match Letter Parts with Examples (5 Marks)",
        instruction: "Column A-এর অংশের নামের সাথে Column B-এর উদাহরণ মিলাও:",
        content: [
          { a: "1. Sender's Address", b: "a. Your friend," },
          { a: "2. Date", b: "b. Mamun" },
          { a: "3. Salutation", b: "c. 44, Aftabnagar, Badda, Dhaka" },
          { a: "4. Closing", b: "d. Dear Hasib," },
          { a: "5. Signature", b: "e. 01 April, 2026" }
        ]
      },
      {
        type: "trueFalse",
        title: "Section C: True or False (5 Marks)",
        instruction: "সঠিক হলে True এবং ভুল হলে False লেখো:",
        content: [
          "1. Hasib wrote the letter in Activity 1.2 to Mamun. ( __________ )",
          "2. Mamun wrote the letter on 01 April, 2026. ( __________ )",
          "3. Mamun invited Hasib to visit Dhaka and taste fresh vegetables. ( __________ )",
          "4. On an envelope, the sender's address is written on the right side. ( __________ )",
          "5. 'Glad' and 'Sad' are opposite words. ( __________ )"
        ]
      },
      {
        type: "shortQuestions",
        title: "Section D: Short Questions & Envelope Check (5 Marks)",
        instruction: "নিচের প্রশ্নগুলোর উত্তর ইংরেজিতে লেখো:",
        content: [
          "1. List the 8 parts of a personal letter in order.\n   Answer: ________________________________________________________________",
          "2. Which three vegetables are growing in Mamun's garden?\n   Answer: ________________________________________________________________",
          "3. Draw a small envelope box below showing where 'From', 'To', and 'Stamp' go.\n   Answer: ________________________________________________________________"
        ]
      }
    ]
  }
};

// =========================================================================
// UNIT 11: A HOLIDAY TRIP (pp. 46–50 | TG Sessions 54–59)
// =========================================================================
export const C4_U11_A_HOLIDAY_TRIP_DECK: SlideDeck = {
  id: "c4-u11-a-holiday-trip",
  grade: "Class 4 (৪র্থ শ্রেণি)",
  subject: "English for Today",
  unit: "Unit 11: A Holiday Trip",
  lesson: "Activities 1.1–4.2: Tarek's Gazipur Safari Park Letter, Present Perfect & Trip Plan Organiser",
  topic: "Bangladeshi Tourist Spots, Safari Park Visit, Present Perfect (have/has + V3) & Visit Plan (pp. 46–50)",
  category: "english",
  thumbnailEmoji: "🦁 🐘 🚐",
  totalSlides: 8,
  slides: [
    {
      id: 1,
      title: "Unit 11: A Holiday Trip (Activity 1.1–1.2)",
      subtitle: "বাংলাদেশের ঐতিহাসিক ও দর্শনীয় স্থানসমূহ ভ্রমণের আনন্দ (পৃষ্ঠা ৪৬)",
      phase: "১. প্রাক-পাঠ ও ভ্রমণ অভিজ্ঞতা (Warm-up • Session 54)",
      duration: "৪ মিনিট",
      themeColor: "from-emerald-600 to-teal-700",
      imageEmoji: "🏖️ 🕌 🐘",
      sceneType: "campus",
      hasVisualStage: true,
      content: {
        englishText: [
          "Look at the pictures on page 46: National Memorial (Jatiyo Smriti Soudho), Shat Gambuj Mosque, Sylhet Tea Gardens, and Cox's Bazar!",
          "Have you ever visited a famous place or park on holiday? Who went with you?",
          "Today we will join Tarek on his exciting Safari Park holiday trip in Gazipur and learn the Present Perfect Tense!"
        ],
        banglaExplanation:
          "ছুটির দিনে নতুন জায়গায় ভ্রমণ আমাদের মন প্রফুল্ল করে ও জ্ঞান বাড়ায়! আজ আমরা গাজীপুর **সাফারি পার্কে (Gazipur Safari Park)** তারেকের রোমাঞ্চকর ভ্রমণের চিঠি পড়ব, সাম্প্রতিক ঘটে যাওয়া কাজ বোঝাতে **Present Perfect Tense (`have/has + V3`)** শিখব এবং একটি দলগত ভ্রমণ পরিকল্পনা (`Visit Plan Organiser`) সাজাব!",
        activityTask:
          "জোড়ায় প্রশ্নোত্তর করো: তুমি ভ্রমণ করেছ এমন একটি প্রিয় জায়গার নাম বলো এবং কেন ভালো লেগেছে জানাও!"
      },
      teacherNotes:
        "Session 54 অনুযায়ী পৃষ্ঠা ৪৬-এর ৪টি ছবি দেখিয়ে শিক্ষার্থীদের পূর্বের ভ্রমণ অভিজ্ঞতা ইংরেজিতে ও বাংলায় শেয়ার করতে দিন।",
      quickTeachingSteps: [
        "ধাপ ১: পৃষ্ঠা ৪৬-এর ৪টি স্থানের নাম পড়ান।",
        "ধাপ ২: 'Have you ever visited...?' প্রশ্নটি বোর্ডে লিখে উত্তর অনুশীলন করান।"
      ]
    },
    {
      id: 2,
      title: "1.3 Reading: Tarek's Holiday Trip to Gazipur Safari Park",
      subtitle: "তারেকের বাবা-মায়ের সাথে সাফারি পার্ক ভ্রমণ ও সালমাকে লেখা চিঠি (পৃষ্ঠা ৪৭)",
      phase: "২. পাঠ্যাংশ পঠন (Reading Letter • Session 55)",
      duration: "৬ মিনিট",
      themeColor: "from-amber-600 to-orange-700",
      imageEmoji: "🚐 🦁 🐘",
      sceneType: "reading",
      hasVisualStage: true,
      content: {
        englishText: [
          "Recently, Tarek visited the Safari Park in Gazipur with his parents and wrote a letter dated 18 May, 2026 from Lalbagh, Gazipur to his friend Salma.",
          "Starting early in the morning, they collected tickets at the entry gate. The park authority arranged a minibus with a fence to drive around safely.",
          "From the bus, Tarek spotted lions relaxing on the grass, elephants spraying water with their trunks, and many colourful birds.",
          "Back home, Tarek has written a short article on his visit, drawn pictures, and made a photo album with photographs printed by his father."
        ],
        banglaExplanation:
          "সম্প্রতি **তারেক** (১৮ মে, ২০২৬ তারিখে লালবাগ, গাজীপুর থেকে বন্ধু **সালমাকে** লেখা চিঠিতে) তার গাজীপুর সাফারি পার্ক ভ্রমণের অভিজ্ঞতা জানায়। সকালবেলা প্রবেশদ্বারে টিকিট কেটে তারা পার্ক কর্তৃপক্ষের দেওয়া **তারের বেড়াযুক্ত মিনিবাসে (`minibus with a fence`)** চড়ে ঘোরে! বাসের ভেতর থেকে তারেক ঘাসের ওপর বিশ্রাম নেওয়া সিংহ (`lions`), শুঁড় দিয়ে পানি ছিটানো হাতি (`elephants spraying water with their trunks`) এবং অনেক রঙিন পাখি দেখে! বাড়ি ফিরে সে একটি **নিবন্ধ (`article`) লিখেছে**, ছবি এঁকেছে এবং ছবির **অ্যালবাম (`photo album`)** বানিয়েছে!",
        activityTask:
          "চিঠির শেষ লাইনে দেখো: 'has written', 'has drawn', 'has made' — এগুলোই Present Perfect Tense!"
      },
      teacherNotes:
        "এক-দুজন শিক্ষার্থীকে সামনে ডেকে চিঠিটি উচ্চারণ সহ পড়তে দিন এবং সালমার প্রশ্নের উত্তর (Activity 2.1) জোড়ায় আলোচনা করান।",
      quickTeachingSteps: [
        "ধাপ ১: সাফারি পার্ক ও সাধারণ চিড়িয়াখানার পার্থক্য বুঝিয়ে দিন (সাফারি পার্কে প্রাণীরা খোলামেলা থাকে আর দর্শনার্থীরা সুরক্ষিত গাড়িতে ঘুরে দেখে)।",
        "ধাপ ২: তারেকের বাড়ি ফিরে করা ৩টি কাজ (written an article, drawn pictures, made an album) চিহ্নিত করান।"
      ]
    },
    {
      id: 3,
      title: "Key Vocabulary: Safari Park & Sightseeing Words",
      subtitle: "সাফারি পার্ক ও ভ্রমণ বিষয়ক ৬টি মূল শব্দ (পৃষ্ঠা ৪৭ | TG Session 59)",
      phase: "৩. শব্দভাণ্ডার গঠন (Vocabulary • Session 59)",
      duration: "৫ মিনিট",
      themeColor: "from-lime-700 to-emerald-700",
      imageEmoji: "🐘 📖 🎟️",
      sceneType: "reading",
      hasVisualStage: true,
      content: {
        englishText: [
          "TG Session 59 Highlighted Words: journey, early, entry, authority, fence, spot, spray, trunk."
        ],
        banglaExplanation:
          "শিক্ষক সহায়িকা (Session 59)-এ নির্বাচিত ভ্রমণের ৬টি প্রধান শব্দ সিলেবল ভেঙে পড়ে নাও।",
        vocabulary: [
          {
            word: "Authority",
            syllables: ["au", "thor", "i", "ty"],
            phonetic: "/ɔːˈθɒrəti/",
            meaning: "কর্তৃপক্ষ / ব্যবস্থাপনা দায়িত্বশীল",
            partOfSpeech: "Noun",
            example: "The park authority arranged a minibus with a fence.",
            icon: "🏛️"
          },
          {
            word: "Fence",
            syllables: ["fence"],
            phonetic: "/fens/",
            meaning: "বেড়া বা সুরক্ষা জাল",
            partOfSpeech: "Noun",
            example: "The minibus had a protective wire fence.",
            icon: "🚧"
          },
          {
            word: "Spot",
            syllables: ["spot"],
            phonetic: "/spɒt/",
            meaning: "দেখতে পাওয়া / শনাক্ত করা",
            partOfSpeech: "Verb",
            example: "Tarek spotted lions relaxing on the grass.",
            icon: "👀"
          },
          {
            word: "Spray",
            syllables: ["spray"],
            phonetic: "/spreɪ/",
            meaning: "পানি ছিটানো বা ফোয়ারা ছড়ানো",
            partOfSpeech: "Verb",
            example: "Elephants were spraying water happily.",
            icon: "💦"
          },
          {
            word: "Trunk",
            syllables: ["trunk"],
            phonetic: "/trʌŋk/",
            meaning: "হাতির শুঁড়",
            partOfSpeech: "Noun",
            example: "The elephant lifted water with its long trunk.",
            icon: "🐘"
          },
          {
            word: "Album",
            syllables: ["al", "bum"],
            phonetic: "/ˈælbəm/",
            meaning: "ছবির অ্যালবাম",
            partOfSpeech: "Noun",
            example: "Tarek made a photo album of his trip.",
            icon: "📸"
          }
        ]
      },
      teacherNotes:
        "শব্দের বিপরীতগুলোও বলিয়ে নিন: early ↔ late, recently ↔ long ago, entry ↔ exit.",
      quickTeachingSteps: [
        "ধাপ ১: ৬টি শব্দের উচ্চারণ, বানান ও বাক্যে ব্যবহার পড়ান।"
      ]
    },
    {
      id: 4,
      title: "Language Focus: Present Perfect Tense ('have / has + V3')",
      subtitle: "এইমাত্র বা সম্প্রতি শেষ হয়েছে এমন কাজ বোঝাতে Present Perfect-এর নিয়ম (পৃষ্ঠা ৪৮–৪৯)",
      phase: "৪. ব্যাকরণ — Present Perfect Tense (Session 56)",
      duration: "৭ মিনিট",
      themeColor: "from-violet-600 to-indigo-700",
      imageEmoji: "⏱️ ✅ 🔄",
      sceneType: "grammar",
      hasVisualStage: true,
      content: {
        englishText: [
          "Rule: Subject + have / has + Past Participle (V3 form of verb) + Rest of sentence.",
          "• Use HAVE with: I, We, You, They, and plural nouns (e.g., 'We have visited Gazipur.').",
          "• Use HAS with: He, She, It, and singular nouns (e.g., 'Tarek has written an article.').",
          "Important V1 → V2 → V3 Verbs: write → wrote → written  |  draw → drew → drawn  |  make → made → made  |  visit → visited → visited  |  see → saw → seen."
        ],
        banglaExplanation:
          "কোনো কাজ **এইমাত্র বা সম্প্রতি শেষ হয়েছে** এবং তার ফলাফল এখনো আছে—তা বোঝাতে **Present Perfect Tense** ব্যবহৃত হয়! গঠন: `Subject + have / has + Verb-এর ৩য় রূপ (Past Participle / V3)`। `I, We, You, They` হলে `have` এবং `He, She, It, Tarek` হলে `has` বসে। যেমন: `'Tarek has written an article, drawn pictures, and made a photo album.'`",
        activityTask:
          "ইন্টারেক্টিভ স্টেজের Present Perfect Conjugator-এ Subject ও Verb মিলিয়ে বাক্য তৈরি করো!"
      },
      teacherNotes:
        "Unit 9-এর Simple Past (V2) এবং Unit 11-এর Present Perfect (have/has + V3)-এর পার্থক্য ৩টি উদাহরণ দিয়ে বোর্ডে বুঝিয়ে দিন।",
      quickTeachingSteps: [
        "ধাপ ১: 'write–wrote–written' এবং 'draw–drew–drawn' ৩ রূপ বোর্ডে তুলুন।",
        "ধাপ ২: Activity 3.1.1-এর শূন্যস্থানে সঠিক have/has + V3 বসিয়ে অনুশীলন করান।"
      ]
    },
    {
      id: 5,
      title: "Group Task: A Visit Plan Organiser (Activity 4.1–4.2)",
      subtitle: "ভ্রমণের পূর্বে দর্শনীয় স্থান, সময়, যাতায়াত ও করণীয় তালিকা তৈরি (পৃষ্ঠা ৪৯–৫০)",
      phase: "৫. ভ্রমণ পরিকল্পনা ল্যাব (Plan Organiser • Session 57–58)",
      duration: "৬ মিনিট",
      themeColor: "from-teal-600 to-cyan-700",
      imageEmoji: "🗺️ 📝 🎒",
      sceneType: "activity",
      hasVisualStage: true,
      content: {
        englishText: [
          "Plan a trip in groups using these 5 Organiser Cues (p. 50) & Present Perfect:",
          "1. Which place have you chosen to visit? ('We have chosen Shat Gambuj Mosque.')",
          "2. Who have you invited to go with you?  3. How have you planned to travel?",
          "4. What preparations have you taken?  5. What have you learned or seen there?"
        ],
        banglaExplanation:
          "পৃষ্ঠা ৪৯–৫০ অনুযায়ী কোনো ঐতিহাসিক বা দর্শনীয় স্থানে ভ্রমণে যাওয়ার আগে দলগতভাবে একটি `Visit Plan Organiser` তৈরি করলে ভ্রমণ নিরাপদ ও আনন্দদায়ক হয়! প্রতিজন শিক্ষার্থী Present Perfect Tense ব্যবহার করে নিজের পছন্দের জায়গার পরিকল্পনা লিখবে (যেমন: `'We have packed pure water and our camera.'`)।",
        activityTask:
          "ভিজ্যুয়াল স্টেজের Trip Plan Organiser-এ নিজের দলগত ভ্রমণ পরিকল্পনা পূরণ করে পড়ে শোনাও!"
      },
      teacherNotes:
        "TG Session 57 অনুযায়ী স্কুলের কাছের কোনো পরিচিত দর্শনীয় বা ঐতিহাসিক স্থানে ভ্রমণের কল্পিত পরিকল্পনা লিখতে দিন।",
      quickTeachingSteps: [
        "ধাপ ১: ৫টি প্রশ্নের উত্তর দলগতভাবে খাতায় সাজিয়ে নিতে বলুন।",
        "ধাপ ২: ২টি দল সামনে এসে Present Perfect বাক্যে পরিকল্পনা উপস্থাপন করবে।"
      ]
    },
    {
      id: 6,
      title: "Sorting Game: Simple Past (V2) vs Present Perfect (have/has + V3)",
      subtitle: "সাধারণ অতীত (V2) নাকি সাম্প্রতিক অতীত (have/has + V3) বাক্য আলাদা করো",
      phase: "৬. বাছাই খেলা (Sorting Game • Session 59)",
      duration: "৫ মিনিট",
      themeColor: "from-amber-600 to-orange-700",
      imageEmoji: "⚖️ ⏪ ✅",
      sceneType: "activity",
      content: {
        englishText: [
          "Identify which sentences are Simple Past (V2) and which are Present Perfect (have/has + V3)."
        ],
        banglaExplanation:
          "তারেকের ভ্রমণ চিঠির বাক্যগুলো দেখে ঠিক করো কোনটি `Simple Past (V2)` আর কোনটি `Present Perfect (have/has + V3)`!",
        sortingGame: {
          instruction: "প্রতিটি বাক্য সঠিক ঝুড়িতে রাখো:",
          categories: {
            cat1: { id: "past", label: "Simple Past (Subject + V2)", icon: "⏪", theme: "blue" },
            cat2: { id: "perf", label: "Present Perfect (have/has + V3)", icon: "✅", theme: "emerald" }
          },
          items: [
            { id: "u11-s1", label: "Tarek visited the Safari Park yesterday.", category: "past", icon: "🚐" },
            { id: "u11-s2", label: "Tarek has written a short article on his visit.", category: "perf", icon: "✍️" },
            { id: "u11-s3", label: "His father printed the photographs.", category: "past", icon: "📸" },
            { id: "u11-s4", label: "He has made a colourful photo album.", category: "perf", icon: "📘" },
            { id: "u11-s5", label: "We have chosen Gazipur for our class trip.", category: "perf", icon: "🗺️" },
            { id: "u11-s6", label: "They spotted lions on the green grass.", category: "past", icon: "🦁" }
          ]
        }
      },
      teacherNotes:
        "'have/has'-এর সাথে কখনো V2 ('has wrote' ভুল!) বসে না বরং সবসময় V3 ('has written') বসে তা জোর দিয়ে দেখান।",
      quickTeachingSteps: [
        "ধাপ ১: ৬টি বাক্য সর্ট করে Tense-এর গঠন ব্যাখ্যা করান।"
      ]
    },
    {
      id: 7,
      title: "Punctuation Drill: Dates, Lists & Travel Questions",
      subtitle: "ভ্রমণের তারিখ ('18 May, 2026'), দেখা প্রাণীদের তালিকা ও প্রশ্নবোধক চিহ্ন",
      phase: "৭. বিরামচিহ্ন অনুশীলন (Punctuation • Session 59)",
      duration: "৪ মিনিট",
      themeColor: "from-purple-600 to-indigo-700",
      imageEmoji: "✍️ 🦁 🐘",
      sceneType: "grammar",
      content: {
        englishText: [
          "Separate dates with comma before year ('18 May, 2026'), list animals with commas (,), and end questions with (?)."
        ],
        banglaExplanation:
          "চিঠির তারিখে ও একাধিক দেখা প্রাণীর নামের মাঝে কমা (`,`) এবং প্রশ্ন করলে শেষে `?` বসাও।",
        punctuationDrill: {
          instruction: "শূন্যস্থানে সঠিক বিরামচিহ্নটি বেছে নাও:",
          challenges: [
            {
              id: "u11-p1",
              sentenceBefore: "18 May",
              missingMark: ",",
              sentenceAfter: " 2026",
              meaning: "দিন-মাসের পর সাল লেখার আগে কমা (,) বসে।",
              options: [",", "."]
            },
            {
              id: "u11-p2",
              sentenceBefore: "Tarek saw lions",
              missingMark: ",",
              sentenceAfter: "elephants and colourful birds.",
              meaning: "৩টি প্রাণীর তালিকায় প্রথম দুটির মাঝে কমা (,) বসে।",
              options: [",", "?"]
            },
            {
              id: "u11-p3",
              sentenceBefore: "Have you ever visited the Safari Park",
              missingMark: "?",
              meaning: "'Have you...' দিয়ে প্রশ্ন শুরু হওয়ায় শেষে Question Mark (?) বসে।",
              options: ["?", "."]
            }
          ]
        }
      },
      teacherNotes:
        "Gazipur, Lalbagh, Salma, Tarek — স্থানের ও ব্যক্তির নাম বড় হাতের অক্ষর দিয়ে শুরু করতে ভুলবে না।",
      quickTeachingSteps: [
        "ধাপ ১: ৩টি চ্যালেঞ্জ সমাধান করান।"
      ]
    },
    {
      id: 8,
      title: "Unit 11 Quiz & Travel Etiquette Reflection",
      subtitle: "ইউনিট ১১ মূল্যায়ন এবং নিরাপদ ও দায়িত্বশীল ভ্রমণ",
      phase: "৮. মূল্যায়ন ও সমাপনী (Assessment • Session 59)",
      duration: "৪ মিনিট",
      themeColor: "from-slate-700 to-amber-900",
      imageEmoji: "🏆 🐘 🚐",
      sceneType: "activity",
      content: {
        englishText: [
          "Awesome! Review Tarek's Gazipur Safari Park adventure and Present Perfect Tense."
        ],
        banglaExplanation:
          "দর্শনীয় স্থান ভ্রমণের সময় পরিবেশ পরিষ্কার রাখা ও বন্যপ্রাণীকে বিরক্ত না করা আমাদের দায়িত্ব!",
        quiz: {
          question: "How did Tarek and his parents safely observe lions and elephants inside Gazipur Safari Park?",
          options: [
            "They walked slowly along a footpath",
            "They rode inside a minibus with a fence",
            "They sailed across a river in a boat",
            "They climbed a tall tree"
          ],
          answer: "They rode inside a minibus with a fence",
          hint: "পাঠটি দেখো: 'The park authority arranged a minibus with a fence to drive around the park.'"
        },
        debatePrompt: {
          title: "ভ্রমণের পর সুন্দর স্মৃতি সংরক্ষণ: লেখা নাকি ছবির অ্যালবাম?",
          question: "তারেকের মতো ভ্রমণের পর স্মৃতি ধরে রাখতে কোন কাজটি বেশি চমৎকার?",
          optionA: {
            label: "ভ্রমণের অভিজ্ঞতা নিয়ে ছোট প্রবন্ধ (Article) ও চিঠি লেখা",
            statLabel: "সৃজনশীল প্রকাশ",
            reason: "নিজের ভাষায় লিখে রাখলে তারিখ, ঘটনা ও অনুভূতি নিখুঁতভাবে মনে থাকে এবং বন্ধুরাও পড়তে পারে।"
          },
          optionB: {
            label: "ছবি আঁকা ও ছবির অ্যালবাম (Photo Album) বানানো",
            statLabel: "দৃশ্যমান স্মৃতি",
            reason: "ছবি দেখলে সেই সুন্দর দৃশ্য ও প্রাণীদের কথা চোখের সামনে আবার ভেসে ওঠে।"
          },
          teacherTip:
            "তারেক কিন্তু দুটিই করেছে—সে প্রবন্ধও লিখেছে, ছবিও এঁকেছে এবং ছবির অ্যালবামও তৈরি করেছে!"
        }
      },
      teacherNotes:
        "২০ নম্বরের ওয়ার্কশিটে Present Perfect-এর বাক্যগুলো সমাধান করান।",
      quickTeachingSteps: [
        "ধাপ ১: কুইজ শেষ করে ওয়ার্কশিট দিন।"
      ]
    }
  ],
  worksheetCompanion: {
    schoolHeader: "প্রাথমিক পাঠশালা মডেল সরকারি প্রাথমিক বিদ্যালয়",
    examTitle: "অধ্যায়ভিত্তিক মূল্যায়ন ওয়ার্কশিট — Unit 11: A Holiday Trip (NCTB 2026)",
    classGrade: "Class 4 (৪র্থ শ্রেণি)",
    subject: "English for Today",
    time: "৩০ মিনিট",
    marks: 20,
    sections: [
      {
        type: "fillBlanks",
        title: "Section A: Fill in the Blanks with Present Perfect & Trip Info (5 Marks)",
        instruction: "সঠিক শব্দ দিয়ে শূন্যস্থান পূরণ করো (drawn, Salma, fence, have, trunks):",
        content: [
          "1. Tarek wrote a holiday letter to his friend ____________________.",
          "2. They toured the Safari Park in a minibus with a ____________________.",
          "3. Tarek saw elephants spraying water with their ____________________.",
          "4. Tarek has ____________________ beautiful pictures of his trip.",
          "5. We ____________________ planned a visit to Shat Gambuj Mosque."
        ]
      },
      {
        type: "matching",
        title: "Section B: Match Tourist Spots / Verbs with Correct Items (5 Marks)",
        instruction: "Column A-এর সাথে Column B-এর সঠিক মিল করো:",
        content: [
          { a: "1. Write (Present Perfect)", b: "a. Tea Gardens" },
          { a: "2. Make (Present Perfect)", b: "b. Opposite of Early" },
          { a: "3. Sylhet", b: "c. Have/Has written" },
          { a: "4. Gazipur", b: "d. Safari Park" },
          { a: "5. Late", b: "e. Have/Has made" }
        ]
      },
      {
        type: "trueFalse",
        title: "Section C: True or False (5 Marks)",
        instruction: "সঠিক হলে True এবং ভুল হলে False লেখো:",
        content: [
          "1. Tarek started his journey to Gazipur late in the evening. ( __________ )",
          "2. Tarek collected tickets at the entry gate with his parents. ( __________ )",
          "3. Tarek saw lions relaxing on the grass. ( __________ )",
          "4. Present Perfect Tense uses 'have / has + V3 (past participle)'. ( __________ )",
          "5. After returning home, Tarek did nothing about his trip. ( __________ )"
        ]
      },
      {
        type: "shortQuestions",
        title: "Section D: Short Questions (5 Marks)",
        instruction: "নিচের প্রশ্নগুলোর উত্তর ইংরেজিতে লেখো:",
        content: [
          "1. What animals and birds did Tarek spot inside Gazipur Safari Park?\n   Answer: ________________________________________________________________",
          "2. What three things has Tarek done back home after the trip?\n   Answer: ________________________________________________________________",
          "3. Rewrite using Present Perfect Tense: (a) I (write) a letter. (b) She (draw) a map.\n   Answer: ________________________________________________________________"
        ]
      }
    ]
  }
};

// =========================================================================
// UNIT 12: MAKING FRIENDS (pp. 51–56 | TG Sessions 60–65)
// =========================================================================
export const C4_U12_MAKING_FRIENDS_DECK: SlideDeck = {
  id: "c4-u12-making-friends",
  grade: "Class 4 (৪র্থ শ্রেণি)",
  subject: "English for Today",
  unit: "Unit 12: Making Friends",
  lesson: "Activities 1.1–4.1: Welcoming Biplob, Anika & Nipa Dialogue, 7 Expression Categories",
  topic: "Playground Friendship (Rubel, Rajib & Biplob), Football Invite (Anika & Nipa) & Useful Phrases (pp. 51–56)",
  category: "english",
  thumbnailEmoji: "🤝 ⚽ 😊",
  totalSlides: 8,
  slides: [
    {
      id: 1,
      title: "Unit 12: Making Friends (Activity 1.1–1.2)",
      subtitle: "নতুন বন্ধুকে আপন করে নেওয়া এবং একজন ভালো বন্ধুর গুণাবলি (পৃষ্ঠা ৫১)",
      phase: "১. প্রাক-পাঠ ও বন্ধুত্বের গুণ (Warm-up • Session 60)",
      duration: "৪ মিনিট",
      themeColor: "from-sky-600 to-indigo-700",
      imageEmoji: "🤝 ⚽ 💛",
      sceneType: "campus",
      hasVisualStage: true,
      content: {
        englishText: [
          "What qualities make a good friend? Helpful, honest, kind, polite, smart, and caring!",
          "How do you greet a friend, agree kindly, or end a conversation? Look at TG Session 60 expressions: 'Sure / It's OK / That's fine' & 'See you later / Take care / Bye!'",
          "Today we will meet Rubel and Rajib welcoming a new student named Biplob on the playground!"
        ],
        banglaExplanation:
          "নতুন স্কুলে বা নতুন এলাকায় এলে প্রথমে কেউ একা বসে থাকতে পারে—তখন এগিয়ে গিয়ে তাকে দলে নেওয়া আর হাসিমুখে কথা বলাই প্রকৃত বন্ধুত্বের পরিচয়! আজ ইউনিট ১২-এ আমরা **রুবেল, রাজিব ও নতুন ছেলে বিপ্লবের** গল্প এবং কথোপকথনের **৭ ধরনের ভাষা-অভিব্যক্তি (Language Expressions)** শিখব!",
        activityTask:
          "জোড়ায় লেখো (Activity 1.2): একজন ভালো বন্ধুর ৪টি গুণ (যেমন: kind, helpful, honest, polite) বলো!"
      },
      teacherNotes:
        "TG Session 60 অনুসারে নতুন শিক্ষার্থী এলে তাকে কীভাবে ক্লাসে স্বাগত জানাতে হয় সে বিষয়ে সহানুভূতি জাগ্রত করুন।",
      quickTeachingSteps: [
        "ধাপ ১: পৃষ্ঠা ৫১-এর ছবি দেখিয়ে 'How do you greet?', 'How do you agree?' ও 'How do you end?' প্রশ্ন ৩টি আলোচনা করুন।",
        "ধাপ ২: বন্ধুর ভালো গুণাবলির ৪টি শব্দ বোর্ডে লিখে পড়ান।"
      ]
    },
    {
      id: 2,
      title: "1.3 Dialogue Part 1: Rubel, Rajib & Biplob on the Playground",
      subtitle: "খেলার মাঠের কোণে একা বসে থাকা বিপ্লবকে ফুটবল খেলায় আমন্ত্রণ (পৃষ্ঠা ৫২)",
      phase: "২. সংলাপ পঠন ও অভিনয় (Dialogue • Session 60)",
      duration: "৬ মিনিট",
      themeColor: "from-emerald-600 to-teal-700",
      imageEmoji: "⚽ 👦 🤝",
      sceneType: "dialogue",
      hasVisualStage: true,
      content: {
        englishText: [
          "Rubel and Rajib notice Biplob sitting alone in a corner of the playground because he recently moved to the area.",
          "Although Biplob hesitates ('I'm not very good at football'), Rajib warmly promises to teach him tricks and invites him to a friendly match tomorrow!"
        ],
        banglaExplanation:
          "রুবেল ও রাজিব খেলার মাঠের এক কোণে নতুন ছেলে **বিপ্লবকে** একা বসে থাকতে দেখে এগিয়ে যায়। বিপ্লব নতুন এলাকায় এসেছে শুনে রুবেল তাকে ফুটবল খেলতে ডাকে। বিপ্লব ফুটবলে ততটা দক্ষ না হওয়ায় একটু ইতস্তত করলে রাজিব আন্তরিকভাবে উৎসাহ দিয়ে বলে—চিন্তা কোরো না (`Don't worry`), আমি তোমাকে কিছু কৌশল (`tricks`) শিখিয়ে দেব এবং কাল একটি প্রীতি ম্যাচে (`friendly match`) তোমাকে চাই!",
        dialogue: [
          {
            speaker: "Rubel",
            team: "Classmate",
            text: "Hi there! Why are you sitting alone in the corner? Come and introduce yourself!",
            avatar: "👦"
          },
          {
            speaker: "Biplob",
            team: "New Student",
            text: "Hello! I'm Biplob. I've recently moved to this area.",
            avatar: "🧑"
          },
          {
            speaker: "Rubel",
            team: "Classmate",
            text: "Nice to meet you, Biplob! Let's go and play football with us.",
            avatar: "👦"
          },
          {
            speaker: "Biplob",
            team: "New Student",
            text: "Thanks, but I'm not very good at football.",
            avatar: "🧑"
          },
          {
            speaker: "Rajib",
            team: "Classmate",
            text: "Don't worry! I'll show you some tricks. Will you join our friendly match tomorrow?",
            avatar: "🧒"
          },
          {
            speaker: "Biplob",
            team: "New Student",
            text: "Sure! That's really kind of you. Thank you for becoming my friends!",
            avatar: "🧑"
          }
        ]
      },
      teacherNotes:
        "৩ জনের দল বানিয়ে রুবেল, রাজিব ও বিপ্লবের ভূমিকায় অভিনয় করান! 'Let's go and talk to him.' ও 'Don't worry!'-এ বিশেষ জোর দিন।",
      quickTeachingSteps: [
        "ধাপ ১: ৩ জনের গ্রুপে সংলাপটি অভিনয় করান।",
        "ধাপ ২: Activity 2.1 থেকে 'Let's go and talk to him' জাতীয় বাক্যাংশগুলো দাগিয়ে নিন।"
      ]
    },
    {
      id: 3,
      title: "3.1.1 Practice Dialogue & Vocab: Anika, Parvin & Nipa",
      subtitle: "অণিকা ও নিপার ফুটবল খেলার কথোপকথন পূরণ এবং ৬টি মূল শব্দ (পৃষ্ঠা ৫৪–৫৬)",
      phase: "৩. সংলাপ পূরণ ও শব্দভাণ্ডার (Dialogue Fill & Vocab • Session 63)",
      duration: "৭ মিনিট",
      themeColor: "from-amber-600 to-orange-700",
      imageEmoji: "🥅 👧 📖",
      sceneType: "dialogue",
      hasVisualStage: true,
      content: {
        englishText: [
          "Activity 3.1.1 Dialogue Opening (TG Session 63): Anika: 'Hi Nipa! We're going to play football, do you want to join?'",
          "Practise completing dialogues naturally using greetings, invitations, positive agreement, and warm farewells!"
        ],
        banglaExplanation:
          "অণিকা ও পারভীন নিপাকে সাথে নিয়ে ফুটবল খেলতে আমন্ত্রণ জানায়—এভাবে প্রতিদিন খেলার মাঠে বা ক্লাসে নতুন বন্ধু গড়ে ওঠে। বন্ধুত্ব বিষয়ক ৬টি মূল শব্দ পড়ে নাও।",
        dialogue: [
          {
            speaker: "Anika",
            team: "Classmate",
            text: "Hi, Nipa! We're going to play football, do you want to join?",
            avatar: "👧"
          },
          {
            speaker: "Nipa",
            team: "Friend",
            text: "Sure, I'd love to! Where are you playing?",
            avatar: "👩"
          },
          {
            speaker: "Anika",
            team: "Classmate",
            text: "At the school playground with Parvin and others. Let's have fun together!",
            avatar: "👧"
          }
        ],
        vocabulary: [
          {
            word: "Playground",
            syllables: ["play", "ground"],
            phonetic: "/ˈpleɪɡraʊnd/",
            meaning: "খেলার মাঠ",
            partOfSpeech: "Noun",
            example: "Biplob was sitting at a corner of the playground.",
            icon: "🏟️"
          },
          {
            word: "Worry",
            syllables: ["wor", "ry"],
            phonetic: "/ˈwʌri/",
            meaning: "দুশ্চিন্তা বা ভয় করা",
            partOfSpeech: "Verb",
            example: "Don't worry! We will help you learn football.",
            icon: "😌"
          },
          {
            word: "Trick",
            syllables: ["trick"],
            phonetic: "/trɪk/",
            meaning: "খেলার কৌশল / চতুর কায়দা",
            partOfSpeech: "Noun",
            example: "Rajib promised to show Biplob some football tricks.",
            icon: "⚡"
          },
          {
            word: "Inclusive",
            syllables: ["in", "clu", "sive"],
            phonetic: "/ɪnˈkluːsɪv/",
            meaning: "সবাইকে অন্তর্ভুক্ত করে নেয় এমন (উদার)",
            partOfSpeech: "Adjective",
            example: "Good friends are inclusive toward newcomers.",
            icon: "🤗"
          },
          {
            word: "Agree",
            syllables: ["a", "gree"],
            phonetic: "/əˈɡriː/",
            meaning: "একমত বা রাজি হওয়া",
            partOfSpeech: "Verb",
            example: "Use 'Sure' or 'That's fine' when you agree.",
            icon: "👍"
          },
          {
            word: "Hesitate",
            syllables: ["hes", "i", "tate"],
            phonetic: "/ˈhezɪteɪt/",
            meaning: "দ্বিধা বা ইতস্তত করা",
            partOfSpeech: "Verb",
            example: "Biplob hesitated at first because he was shy.",
            icon: "🤔"
          }
        ]
      },
      teacherNotes:
        "TG Session 63 অনুসারে Activity 3.1.1-এর শূন্যস্থানে 'Hi', 'join / play' ইত্যাদি উপযুক্ত ভাষা অভিব্যক্তি বসাতে সাহায্য করুন।",
      quickTeachingSteps: [
        "ধাপ ১: 'Hi Nipa! We're going to play football, do you want to join?' জোড়ায় পড়ান।",
        "ধাপ ২: ৬টি শব্দের সিলেবল ও বিপরীত শব্দ (alone↔together, agree↔disagree, polite↔rude) বলান।"
      ]
    },
    {
      id: 4,
      title: "Language Focus 1: The 7 Communication Expression Categories",
      subtitle: "বন্ধুত্ব ও আলাপচারিতার ৭ শ্রেণির ইংরেজি অভিব্যক্তি (পৃষ্ঠা ৫৩–৫৪ | TG Session 62)",
      phase: "৪. ভাষা অভিব্যক্তি ল্যাব (7 Categories • Session 61–62)",
      duration: "৭ মিনিট",
      themeColor: "from-violet-600 to-indigo-700",
      imageEmoji: "💬 🗂️ ✨",
      sceneType: "grammar",
      hasVisualStage: true,
      content: {
        englishText: [
          "TG Session 62 Lists 7 Helpful Expression Categories for Making Friends:",
          "1. Greetings: 'Hi! / Hello! / Good morning!'  •  2. Introducing: 'I'm Biplob. / Meet my friend Rubel.'",
          "3. Getting to know each other: 'Where do you live? / What do you like?'  •  4. Making plans: 'Let's play! / Do you want to join?'",
          "5. Disagreeing politely: 'Sorry, I'm not very good at it.'  •  6. Showing positivity: 'Sure! / It's OK! / That's fine! / Don't worry!'",
          "7. Ending conversations: 'See you tomorrow! / Take care! / Bye!'"
        ],
        banglaExplanation:
          "শিক্ষক সহায়িকা (Session 62) অনুযায়ী বন্ধু বানানোর প্রতিটি ধাপে কথাবার্তার জন্য ৭টি আলাদা শ্রেণির বাক্যাংশ রয়েছে: (১) সম্ভাষণ (`Greetings`), (২) পরিচিতি (`Introducing`), (৩) একে অপরকে জানা (`Getting to know each other`), (৪) পরিকল্পনা করা (`Making plans`), (৫) ভদ্রভাবে দ্বিমত জানানো (`Disagreeing politely`), (৬) ইতিবাচক মনোভাব (`Showing positivity`), ও (৭) কথা শেষ করা (`Ending conversations`)!",
        activityTask:
          "ভিজ্যুয়াল স্টেজের Friendship Phrase Explorer-এ ৭টি শ্রেণির কার্ড ক্লিক করে উদাহরণ শোনো!"
      },
      teacherNotes:
        "বোর্ডে ৭টি শিরোনাম লিখে প্রতিটি শ্রেণি থেকে কমপক্ষে ২টি করে বাক্য শিক্ষার্থীদের দিয়ে বলিয়ে নিন।",
      quickTeachingSteps: [
        "ধাপ ১: 'Showing Positivity' ('Sure / That's great') ও 'Disagreeing politely' ('I'm sorry, I can't...')-এর উদাহরণ অনুশীলন করান।"
      ]
    },
    {
      id: 5,
      title: "Language Focus 2: Welcoming a New Classmate (Role-Play Guide)",
      subtitle: "নতুন কোনো সহপাঠী ক্লাসে এলে কীভাবে নিজে এগিয়ে গিয়ে বন্ধু বানাবে (পৃষ্ঠা ৫৬)",
      phase: "৫. বাস্তব পরিস্থিতি অভিনয় (Role-Play Lab • Session 64–65)",
      duration: "৫ মিনিট",
      themeColor: "from-cyan-600 to-blue-700",
      imageEmoji: "🎒 🤗 💬",
      sceneType: "activity",
      hasVisualStage: true,
      content: {
        englishText: [
          "Suppose a new student has just joined your Class 4 today! Follow these 4 steps from Activity 4.1:",
          "Step 1 (Greet & Introduce): 'Hello! I'm [Name]. Welcome to our class!'",
          "Step 2 (Get to know): 'Where did you move from? What games do you enjoy?'",
          "Step 3 (Make plans & Invite): 'Let's sit together / play at tiffin time!'  •  Step 4 (End warmly): 'See you tomorrow! Take care!'"
        ],
        banglaExplanation:
          "Activity 4.1 অনুসারে শ্রেণিকক্ষে কোনো নতুন শিক্ষার্থী এলে তাকে যেন কখনো একা বা অসহায় না লাগে—তাই ১. হাসিমুখে পরিচিত হয়ে, ২. তার পছন্দ জেনে, ৩. টিফিন বা খেলায় ডেকে, ৪. বিদায়ের সময় 'See you tomorrow!' বললে সে মুহূর্তেই তোমার ভালো বন্ধু হয়ে যাবে!",
        activityTask:
          "পাশের বন্ধুর সাথে একজন 'New Student' ও অন্যজন 'Friendly Classmate' সেজে ৪ ধাপের সংলাপ বলো।"
      },
      teacherNotes:
        "TG Session 64 অনুযায়ী প্রতিটি জোড়াকে খাতায় ৪ লাইনের ছোট সংলাপ লিখে সামনে অভিনয় করার সুযোগ দিন।",
      quickTeachingSteps: [
        "ধাপ ১: ২টি জোড়াকে সামনে এনে নতুন বন্ধুকে স্বাগত জানানোর অভিনয় করান।"
      ]
    },
    {
      id: 6,
      title: "Sorting Game: Showing Positivity vs Ending Conversation",
      subtitle: "ইতিবাচক সাড়া ('Sure! That's fine!') ও বিদায়-বাক্য ('Take care!') আলাদা করো",
      phase: "৬. বাছাই খেলা (Sorting Game • Session 65)",
      duration: "৫ মিনিট",
      themeColor: "from-teal-600 to-emerald-700",
      imageEmoji: "👍 ⚖️ 👋",
      sceneType: "activity",
      content: {
        englishText: [
          "Sort each friendship expression into 'Showing Positivity / Agreeing' or 'Ending a Conversation'."
        ],
        banglaExplanation:
          "নিচের কথাগুলো পড়ে ঠিক করো কোনটি রাজি হওয়া/ইতিবাচক সাড়া (`Showing Positivity`) আর কোনটি কথা শেষ করার অভিব্যক্তি (`Ending Conversation`)!",
        sortingGame: {
          instruction: "প্রতিটি কার্ড সঠিক ঝুড়িতে রাখো:",
          categories: {
            cat1: { id: "pos", label: "Showing Positivity (একমত / উৎসাহ)", icon: "👍", theme: "emerald" },
            cat2: { id: "end", label: "Ending Conversation (কথার শেষে)", icon: "👋", theme: "blue" }
          },
          items: [
            { id: "u12-s1", label: "Sure! That's totally fine.", category: "pos", icon: "✅" },
            { id: "u12-s2", label: "See you later! Take care.", category: "end", icon: "👋" },
            { id: "u12-s3", label: "Don't worry, I'll show you some tricks!", category: "pos", icon: "⚡" },
            { id: "u12-s4", label: "Goodbye! Have a nice afternoon.", category: "end", icon: "🌅" },
            { id: "u12-s5", label: "Sounds great! I'd love to join.", category: "pos", icon: "⚽" },
            { id: "u12-s6", label: "Bye for now! Meet you tomorrow.", category: "end", icon: "🗓️" }
          ]
        }
      },
      teacherNotes:
        "সবকটি বাক্য পজিটিভ টোন বজায় রেখে পড়তে শেখান।",
      quickTeachingSteps: [
        "ধাপ ১: ৬টি কার্ড সর্ট করিয়ে শিক্ষার্থীদের দিয়ে উচ্চারণ করান।"
      ]
    },
    {
      id: 7,
      title: "Punctuation Drill: Contractions, Exclamations (!) & Invitations (?)",
      subtitle: "বন্ধুত্বের সংলাপে সংক্ষিপ্ত রূপ (We're, Don't, I'll), বিস্ময় (!) ও প্রশ্ন (?)",
      phase: "৭. বিরামচিহ্ন অনুশীলন (Punctuation • Session 65)",
      duration: "৪ মিনিট",
      themeColor: "from-purple-600 to-indigo-700",
      imageEmoji: "✍️ ⚽ ❗",
      sceneType: "grammar",
      content: {
        englishText: [
          "Notice contractions like Don't (= Do not), We're (= We are), and I'll (= I will) inside friendly dialogues."
        ],
        banglaExplanation:
          "বন্ধুত্বের সংলাপে ব্যবহৃত সংক্ষিপ্ত রূপ (`We're`, `Don't`), আমন্ত্রণের প্রশ্ন (`?`) এবং আন্তরিক উৎসাহের বিস্ময়চিহ্ন (`!`) সঠিকভাবে বসাও!",
        punctuationDrill: {
          instruction: "শূন্যস্থানে সঠিক বিরামচিহ্নটি বেছে নাও:",
          challenges: [
            {
              id: "u12-p1",
              sentenceBefore: "We're going to play football, do you want to join",
              missingMark: "?",
              meaning: "বন্ধুকে আমন্ত্রণ জানিয়ে প্রশ্ন করায় শেষে Question Mark (?) বসে।",
              options: ["?", "."]
            },
            {
              id: "u12-p2",
              sentenceBefore: "Don",
              missingMark: "'",
              sentenceAfter: "t worry! I'll teach you.",
              meaning: "Do not সংক্ষেপে লিখতে n ও t-এর মাঝে Apostrophe (') বসে।",
              options: ["'", ","]
            },
            {
              id: "u12-p3",
              sentenceBefore: "Let's go and talk to him",
              missingMark: ".",
              meaning: "প্রস্তাব বা বর্ণনামূলক বাক্যের শেষে ফুলস্টপ (.) বসে।",
              options: [".", "?"]
            }
          ]
        }
      },
      teacherNotes:
        "Don't = Do not এবং I'll = I will — আগের Unit 4-এর জ্ঞান ঝালিয়ে নিন।",
      quickTeachingSteps: [
        "ধাপ ১: ৩টি চ্যালেঞ্জ সমাধান করান।"
      ]
    },
    {
      id: 8,
      title: "Unit 12 Quiz & Friendship Reflection",
      subtitle: "ইউনিট ১২ মূল্যায়ন এবং অন্তর্ভুক্তিমূলক বন্ধুত্ব",
      phase: "৮. মূল্যায়ন ও সমাপনী (Assessment • Session 65)",
      duration: "৪ মিনিট",
      themeColor: "from-slate-700 to-blue-900",
      imageEmoji: "🏆 🤝 ⚽",
      sceneType: "activity",
      content: {
        englishText: [
          "Bravo! You now know how to include newcomers kindly and communicate in 7 friendly categories."
        ],
        banglaExplanation:
          "ভালো বন্ধু হলো যে কাউকে একা থাকতে দেয় না, সাহস জোগায় এবং সবার সাথে মিলেমিশে খেলা ও পড়াশোনা করে।",
        quiz: {
          question: "How did Rajib encourage Biplob when Biplob said he wasn't very good at football?",
          options: [
            "He asked Biplob to leave the playground",
            "He laughed at Biplob with other boys",
            "He promised to show Biplob some tricks and invited him to a friendly match tomorrow",
            "He stopped playing football forever"
          ],
          answer: "He promised to show Biplob some tricks and invited him to a friendly match tomorrow",
          hint: "পৃষ্ঠা ৫২-এর গল্প দেখো: রাজিব তাকে সাহস দিয়ে খেলার কৌশল শেখানোর ও পরদিন প্রীতি ম্যাচে নেওয়ার প্রতিশ্রুতি দেয়!"
        },
        debatePrompt: {
          title: "নতুন বন্ধুত্ব: একা থাকা সহপাঠীকে দলে নেওয়ার সেরা উপায় কোনটি?",
          question: "খেলার মাঠে বা ক্লাসে নতুন কাউকে একা বসে থাকতে দেখলে প্রথমে কী করা সবচেয়ে ভালো?",
          optionA: {
            label: "নিজে এগিয়ে গিয়ে পরিচিত হওয়া ও খেলায় ডাকা",
            statLabel: "উষ্ণ স্বাগত",
            reason: "রুবেলের মতো নিজে এগিয়ে গেলে নতুন শিক্ষার্থীর সংকোচ এক মুহূর্তেই দূর হয়ে যায়।"
          },
          optionB: {
            label: "তাকে খেলার সহজ নিয়ম বা কৌশল শিখিয়ে আত্মবিশ্বাস বাড়ানো",
            statLabel: "সহায়ক বন্ধুত্ব",
            reason: "রাজিবের মতো সাহস দিলে নতুন বন্ধু যেকোনো কাজে আগ্রহ পায়।"
          },
          teacherTip:
            "নিজে এগিয়ে কথা বলা এবং প্রয়োজনে বন্ধুটির ভয় দূর করতে সাহায্য করা—এই দুই মিলেই তৈরি হয় আজীবনের বন্ধুত্ব!"
        }
      },
      teacherNotes:
        "অধ্যায়ভিত্তিক ২০ নম্বরের ওয়ার্কশিটটি শিক্ষার্থীদের দিন।",
      quickTeachingSteps: [
        "ধাপ ১: কুইজ সমাধান করিয়ে ওয়ার্কশিট দিন।"
      ]
    }
  ],
  worksheetCompanion: {
    schoolHeader: "প্রাথমিক পাঠশালা মডেল সরকারি প্রাথমিক বিদ্যালয়",
    examTitle: "অধ্যায়ভিত্তিক মূল্যায়ন ওয়ার্কশিট — Unit 12: Making Friends (NCTB 2026)",
    classGrade: "Class 4 (৪র্থ শ্রেণি)",
    subject: "English for Today",
    time: "৩০ মিনিট",
    marks: 20,
    sections: [
      {
        type: "fillBlanks",
        title: "Section A: Fill in the Blanks with Friendship & Dialogue Clues (5 Marks)",
        instruction: "সঠিক শব্দ বসিয়ে শূন্যস্থান পূরণ করো (tricks, corner, moved, join, polite):",
        content: [
          "1. Biplob was sitting alone at a ____________________ of the playground.",
          "2. Biplob was new because he recently ____________________ to the area.",
          "3. Rajib promised to show Biplob some football ____________________.",
          "4. Anika asked Nipa: 'We're going to play football, do you want to ____________________?'",
          "5. Good friends are always kind, helpful, and ____________________."
        ]
      },
      {
        type: "matching",
        title: "Section B: Match Expression Categories with Phrases (5 Marks)",
        instruction: "Column A-এর ক্যাটাগরির সাথে Column B-এর উদাহরণ বাক্যাংশ মিলাও:",
        content: [
          { a: "1. Greeting a friend", b: "a. Sure! That's fine." },
          { a: "2. Showing Positivity", b: "b. See you tomorrow! Take care." },
          { a: "3. Making Plans", b: "c. Good morning! Hi there!" },
          { a: "4. Ending Conversation", b: "d. Sorry, I'm not very good at it." },
          { a: "5. Disagreeing Politely", b: "e. Let's play football together!" }
        ]
      },
      {
        type: "trueFalse",
        title: "Section C: True or False (5 Marks)",
        instruction: "সঠিক হলে True এবং ভুল হলে False লেখো:",
        content: [
          "1. Rubel and Rajib ignored Biplob when they saw him sitting alone. ( __________ )",
          "2. Biplob hesitated at first because he was not very good at football. ( __________ )",
          "3. Rajib invited Biplob to a friendly match tomorrow. ( __________ )",
          "4. 'Alone' and 'Together' are opposite words. ( __________ )",
          "5. We say 'Goodbye! Take care.' when we start a new conversation. ( __________ )"
        ]
      },
      {
        type: "shortQuestions",
        title: "Section D: Short Questions (5 Marks)",
        instruction: "নিচের প্রশ্নগুলোর উত্তর ইংরেজিতে লেখো:",
        content: [
          "1. Why was Biplob sitting alone in a corner of the playground?\n   Answer: ________________________________________________________________",
          "2. Write three good qualities of a friend.\n   Answer: ________________________________________________________________",
          "3. Write two expressions for Showing Positivity and two for Ending a Conversation.\n   Answer: ________________________________________________________________"
        ]
      }
    ]
  }
};

export const CLASS4_UNIT7_TO_12_DECKS: Record<string, SlideDeck> = {
  [C4_U7_TELLING_THE_TIME_DECK.id]: C4_U7_TELLING_THE_TIME_DECK,
  [C4_U8_MY_FAMILY_DECK.id]: C4_U8_MY_FAMILY_DECK,
  [C4_U9_GARDENING_DECK.id]: C4_U9_GARDENING_DECK,
  [C4_U10_LETTER_TO_FRIEND_DECK.id]: C4_U10_LETTER_TO_FRIEND_DECK,
  [C4_U11_A_HOLIDAY_TRIP_DECK.id]: C4_U11_A_HOLIDAY_TRIP_DECK,
  [C4_U12_MAKING_FRIENDS_DECK.id]: C4_U12_MAKING_FRIENDS_DECK
};
