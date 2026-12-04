import type { SlideDeck } from "./slidesTypes";

// =========================================================================
// NCTB 2026 CLASS 4 ENGLISH FOR TODAY — UNITS 13 TO 18
// Textbook pp. 57–91 | Teacher's Guide Sessions 66–101
// =========================================================================

// =========================================================================
// UNIT 13: PLANNING TO VISIT THE BOOK FAIR (pp. 57–63 | TG Sessions 66–71)
// =========================================================================
export const C4_U13_PLANNING_BOOK_FAIR_DECK: SlideDeck = {
  id: "c4-u13-planning-book-fair",
  grade: "Class 4 (৪র্থ শ্রেণি)",
  subject: "English for Today",
  unit: "Unit 13: Planning to Visit the Book Fair",
  lesson: "Activities 1.1–5.3: Joseph, Rajib, Taposi & Biplob's Plan, Sequence Words & Forms",
  topic: "Book Fair Plan, Sequence Words (First, Next, Then, After that, Finally) & Club Forms (pp. 57–63)",
  category: "english",
  thumbnailEmoji: "📚 🎪 📋",
  totalSlides: 8,
  slides: [
    {
      id: 1,
      title: "Unit 13: Planning to Visit the Book Fair (Activity 1.1)",
      subtitle: "বইমেলায় যাওয়ার পূর্বপরিকল্পনা ও ধাপ সাজানোর দক্ষতা (পৃষ্ঠা ৫৭)",
      phase: "১. প্রাক-পাঠ ও ছবি পর্যবেক্ষণ (Warm-up • Session 66)",
      duration: "৪ মিনিট",
      themeColor: "from-amber-600 to-orange-700",
      imageEmoji: "📚 🎪 😊",
      sceneType: "campus",
      hasVisualStage: true,
      content: {
        englishText: [
          "Have you ever planned a weekend outing with your friends? Look at page 57: colourful book stalls full of story books, comics, and magazines!",
          "Today we will join Joseph, Rajib, Taposi, and Biplob as they plan to visit the Book Fair on Saturday.",
          "We will master 5 Sequence Words AND learn how to fill in official Application Forms (Library & Junior English Olympiad)!"
        ],
        banglaExplanation:
          "বইমেলায় গেলে রঙিন বইয়ের স্টল (`book stalls`), গল্পের বই, কমিকস (`comics`) আর ম্যাগাজিন দেখার কী যে আনন্দ! আজ ইউনিট ১৩-এ **জোসেফ, রাজিব, তাপসী ও বিপ্লবের** সাথে শনিবার বইমেলা ভ্রমণের পরিকল্পনা সাজাতে `First, Next, Then, After that, Finally` শেখার পাশাপাশি লাইব্রেরি ও অলিম্পিয়াডের **আবেদন ফরম পূরণ** শিখব!",
        activityTask:
          "জোড়ায় বলো: বইমেলায় গেলে তুমি প্রথমে কোন ধরনের বই খুঁজবে (Story books, Comics, Science, নাকি Poems)?"
      },
      teacherNotes:
        "Session 66 অনুযায়ী পৃষ্ঠা ৫৭-এর বইমেলার পোস্টার দেখিয়ে 'Have you ever planned for anything?' প্রশ্ন ৩টি জিজ্ঞাসা করুন।",
      quickTeachingSteps: [
        "ধাপ ১: বইমেলার ছবি দেখিয়ে পরিচিত শব্দ (stalls, comics, magazine) চিহ্নিত করান।",
        "ধাপ ২: ভ্রমণে গেলে আগে পরিকল্পনা করার উপকারিতা বুঝিয়ে বলুন।"
      ]
    },
    {
      id: 2,
      title: "1.2 Dialogue: Joseph, Rajib, Taposi & Biplob Plan the Visit",
      subtitle: "বিপ্লবকে রাজি করানো এবং শনিবারের বইমেলা সফরের ধারাবাহিক পরিকল্পনা (পৃষ্ঠা ৫৭–৫৮)",
      phase: "২. সংলাপ পঠন ও অভিনয় (Dialogue • Session 66)",
      duration: "৬ মিনিট",
      themeColor: "from-indigo-600 to-sky-700",
      imageEmoji: "🗣️ 📖 🤝",
      sceneType: "dialogue",
      hasVisualStage: true,
      content: {
        englishText: [
          "At first, Biplob is unsure ('Maybe next time!'), until Rajib and Joseph convince him by describing colourful book stalls, comics, and magazines.",
          "Rajib then lays out their 5-step Saturday schedule clearly using sequence words!"
        ],
        banglaExplanation:
          "প্রথমে বিপ্লব কিছুটা অনিশ্চিত থাকায় বলে `'Maybe next time!'`, কিন্তু রাজিব ও জোসেফ যখন রঙিন স্টল, গল্প, কমিকস ও ম্যাগাজিনের কথা বলে তখন বিপ্লব রাজি (`convinced`) হয়ে যায়! এরপর রাজিব ৫টি ক্রমবাচক শব্দ দিয়ে শনিবারের পুরো পরিকল্পনা সাজিয়ে শোনায়।",
        dialogue: [
          {
            speaker: "Joseph",
            team: "Friend",
            text: "There's a book fair starting on Saturday! Let's plan to visit together.",
            avatar: "👦"
          },
          {
            speaker: "Biplob",
            team: "Friend",
            text: "Hmm, maybe next time! I'm not sure yet.",
            avatar: "🧑"
          },
          {
            speaker: "Taposi",
            team: "Friend",
            text: "Oh, come on Biplob! There will be colourful stalls displaying story books, comics, and magazines!",
            avatar: "👧"
          },
          {
            speaker: "Biplob",
            team: "Friend",
            text: "Really? That sounds enjoyable! Okay, count me in!",
            avatar: "🧑"
          },
          {
            speaker: "Rajib",
            team: "Planner",
            text: "Great! First, we'll meet at the park on Saturday morning. Next, we'll go straight to the fairground. Then, we'll walk around the stalls and find new books we like. After that, we'll sit together and have some snacks. Finally, in the evening, we'll leave the fairground!",
            avatar: "👦"
          }
        ]
      },
      teacherNotes:
        "৪ জন শিক্ষার্থীকে জোসেফ, বিপ্লব, তাপসী ও রাজিব সাজিয়ে সামনে সংলাপটি অভিনয় করান! রাজিবের বক্তৃতা থেকে ৫টি Sequence Word আন্ডারলাইন করান।",
      quickTeachingSteps: [
        "ধাপ ১: ৪ জনের দলে সংলাপ অভিনয় করান।",
        "ধাপ ২: রাজিবের বর্ণিত ৫টি ধাপ ফ্লো-চার্টে দেখিয়ে দিন।"
      ]
    },
    {
      id: 3,
      title: "Key Vocabulary & The 5 Sequence Words (Activities 2.1–3.1)",
      subtitle: "কাজের ধারাবাহিকতা বোঝাতে ৫টি Sequence Words এবং বইমেলার ৬টি মূল শব্দ (পৃষ্ঠা ৫৮–৫৯)",
      phase: "৩. শব্দভাণ্ডার ও ক্রমবাচক ফ্লো-চার্ট (Sequence Flow • Session 67–68)",
      duration: "৭ মিনিট",
      themeColor: "from-emerald-600 to-teal-700",
      imageEmoji: "🔢 ➡️ 📖",
      sceneType: "grammar",
      hasVisualStage: true,
      content: {
        englishText: [
          "The 5 Textbook Sequence Words (Activity 2.1 & 3.1): 1. First  →  2. Next  →  3. Then  →  4. After that  →  5. Finally.",
          "Notice each Sequence Word usually starts a step followed by a comma (,): 'First, we meet... Finally, we leave.'"
        ],
        banglaExplanation:
          "কোনো কাজ বা পরিকল্পনা কোনটির পর কোনটি ঘটবে তা পরিষ্কারভাবে সাজাতে ইংরেজিতে ৫টি **Sequence Word** ব্যবহার করি: (১) `First,` (প্রথমে), (২) `Next,` (এরপর), (৩) `Then,` (তারপর), (৪) `After that,` (তারপরে), ও (৫) `Finally,` (সবশেষে)!",
        vocabulary: [
          {
            word: "Convince",
            syllables: ["con", "vince"],
            phonetic: "/kənˈvɪns/",
            meaning: "বুঝিয়ে রাজি করানো বা বিশ্বাস জন্মানো",
            partOfSpeech: "Verb",
            example: "Rajib and Joseph convinced Biplob to join.",
            icon: "🤝"
          },
          {
            word: "Display",
            syllables: ["dis", "play"],
            phonetic: "/dɪˈspleɪ/",
            meaning: "প্রদর্শন করা বা সাজিয়ে রাখা",
            partOfSpeech: "Verb / Noun",
            example: "Book stalls display story books and comics.",
            icon: "🖼️"
          },
          {
            word: "Comics",
            syllables: ["com", "ics"],
            phonetic: "/ˈkɒmɪks/",
            meaning: "ছবিযুক্ত মজার গল্পের বই",
            partOfSpeech: "Noun (Plural)",
            example: "Many children love reading colourful comics.",
            icon: "💬"
          },
          {
            word: "Magazine",
            syllables: ["mag", "a", "zine"],
            phonetic: "/ˌmæɡəˈziːn/",
            meaning: "সাময়িকী / পত্রিকা",
            partOfSpeech: "Noun",
            example: "They found science magazines at the fair.",
            icon: "📰"
          },
          {
            word: "Stall",
            syllables: ["stall"],
            phonetic: "/stɔːl/",
            meaning: "মেলা বা বাজারের ছোট দোকান / স্টল",
            partOfSpeech: "Noun",
            example: "The friends walked around many book stalls.",
            icon: "🏪"
          },
          {
            word: "Enjoyable",
            syllables: ["en", "joy", "a", "ble"],
            phonetic: "/ɪnˈdʒɔɪəbl/",
            meaning: "আনন্দদায়ক বা উপভোগ্য",
            partOfSpeech: "Adjective",
            example: "Visiting a book fair is an enjoyable experience.",
            icon: "🎉"
          }
        ]
      },
      teacherNotes:
        "TG Session 67–68 অনুসারে একটি ফ্লো-চার্ট ব্যবহার করে সকালের যাত্রা থেকে সন্ধ্যার ফেরা পর্যন্ত Sequence Word সাজানো অনুশীলন করান।",
      quickTeachingSteps: [
        "ধাপ ১: ভিজ্যুয়াল স্টেজে ৫টি Sequence ধাপে ক্লিক করে বইমেলার সময়সূচি সাজাও।",
        "ধাপ ২: ৬টি শব্দের বানান ও বিপরীত শব্দ (agree↔disagree, join↔leave, buy↔sell) বলান।"
      ]
    },
    {
      id: 4,
      title: "Language Focus: Filling in Application Forms (Activities 5.1–5.3)",
      subtitle: "তথ্য দেখে (With Clues) এবং নিজের তথ্য দিয়ে (Without Clues) ফরম পূরণের নিয়ম (পৃষ্ঠা ৬১–৬৩)",
      phase: "৪. ফরম পূরণ ওয়ার্কশপ (Form Fill-up • Session 70)",
      duration: "৭ মিনিট",
      themeColor: "from-sky-600 to-cyan-700",
      imageEmoji: "📋 🪪 ✍️",
      sceneType: "grammar",
      hasVisualStage: true,
      content: {
        englishText: [
          "Form 1 (Library Membership — Biplob Barua): Father Sajal Barua, Mother Konica Barua, DOB 04 January 2016, Mirpur Govt. Primary School, Class 4 Roll 9, Address: Barua Bari, Ward-32, Mirpur.",
          "Form 2 (Junior English Olympiad — Kaniz Fatema, p. 62): School Rampura Govt. Primary School, Class Four Section A, Roll 12, Father Abdul Karim, Mother Sharmin Akhter, DOB 29 December 2016, Hobby Watching cartoons."
        ],
        banglaExplanation:
          "স্কুলের লাইব্রেরি, বিজ্ঞান ক্লাব কিংবা জুনিয়র ইংলিশ অলিম্পিয়াডের সদস্য হতে গেলে আমাদের নিখুঁতভাবে **আবেদন ফরম (Application Form)** পূরণ করতে হয়! বইয়ের **বিপ্লব বড়ুয়া** ও **কানিজ ফাতেমার** দেওয়া তথ্য মিলিয়ে দেখো: `Name`, `Father's Name`, `Mother's Name`, `Date of Birth`, `School Name`, `Class & Roll` এবং `Hobby` ঠিকভাবে লিখতে হয়!",
        activityTask:
          "ইন্টারেক্টিভ স্টেজের Interactive Form Filler-এ বিপ্লব বড়ুয়া ও কানিজ ফাতেমার ফরমগুলো টগল করে প্রতিটি ঘর পরীক্ষা করো!"
      },
      teacherNotes:
        "TG Session 70 অনুযায়ী Activity 5.2 (কানিজের তথ্য বসিয়ে ফরম পূরণ) এবং Activity 5.3 (নিজের আসল তথ্য দিয়ে ফরম পূরণ) ক্লাসে অনুশীলন করান।",
      quickTeachingSteps: [
        "ধাপ ১: ফরমের প্রতিটি লেবেলের বাংলা অর্থ বুঝিয়ে দিন (যেমন DOB = জন্মতারিখ)।",
        "ধাপ ২: শিক্ষার্থীরা নিজ নিজ খাতায় নিজের তথ্য দিয়ে ফরম আঁকবে।"
      ]
    },
    {
      id: 5,
      title: "Group Project: Planning a School Picnic Using Sequence Words",
      subtitle: "মাইন্ড ম্যাপ (Activity 4.2) ব্যবহার করে বিদ্যালয়ের পিকনিকের পরিকল্পনা তৈরি (পৃষ্ঠা ৬০)",
      phase: "৫. দলগত পরিকল্পনা অনুশীলন (Mind Map • Session 69 & 71)",
      duration: "৫ মিনিট",
      themeColor: "from-teal-600 to-emerald-700",
      imageEmoji: "🚌 🥪 🗺️",
      sceneType: "activity",
      hasVisualStage: true,
      content: {
        englishText: [
          "Apply the 5 Sequence Words to plan 'Arranging a Picnic at School' (TG Session 71):",
          "First, we will form a picnic team with our teacher. Next, we will choose a nice place and date. Then, we will invite friends and list snacks. After that, we will pack pure water and a camera. Finally, we will enjoy games and clean up before returning!"
        ],
        banglaExplanation:
          "পৃষ্ঠা ৬০-এর মাইন্ড ম্যাপ ব্যবহার করে শুধু বইমেলা নয়, পিকনিক বা প্রতিদিনের বাড়ির কাজের ধাপও `First, Next, Then, After that, Finally` দিয়ে সাজানো যায়!",
        activityTask:
          "তোমার সকালবেলা ঘুম থেকে ওঠা থেকে স্কুলে আসা পর্যন্ত ৫টি কাজ ৫টি Sequence Word ব্যবহার করে বলো।"
      },
      teacherNotes:
        "TG Session 69 অনুযায়ী শিক্ষার্থীদের বাড়ির ছোট ছোট কাজ (household chores) ও পিকনিক পরিকল্পনা ইংরেজিতে লিখতে উৎসাহ দিন।",
      quickTeachingSteps: [
        "ধাপ ১: জোড়ায় পিকনিকের ৫টি ধাপ মুখে বলতে দিন।"
      ]
    },
    {
      id: 6,
      title: "Sorting Game: Sequence Order — Early Steps vs Final Steps",
      subtitle: "ভ্রমণের শুরুর কাজগুলো ('First / Next') ও শেষের কাজগুলো ('After that / Finally') সাজাও",
      phase: "৬. বাছাই খেলা (Sorting Game • Session 71)",
      duration: "৫ মিনিট",
      themeColor: "from-violet-600 to-purple-700",
      imageEmoji: "⚖️ 📅 🎪",
      sceneType: "activity",
      content: {
        englishText: [
          "Sort the book fair activities from Activity 1.2 into Beginning Steps (First / Next) or Later Steps (After that / Finally)."
        ],
        banglaExplanation:
          "রাজিবদের বইমেলা ভ্রমণের কাজগুলো দেখে ঠিক করো কোন কাজগুলো দিনের প্রথম অংশে এবং কোনগুলো বিকেল/সন্ধ্যার শেষে ঘটেছিল!",
        sortingGame: {
          instruction: "প্রতিটি কাজ সঠিক সময়ের ঝুড়িতে রাখো:",
          categories: {
            cat1: { id: "start", label: "First / Next (শুরুর ধাপসমূহ)", icon: "🌅", theme: "blue" },
            cat2: { id: "end", label: "After that / Finally (পরবর্তী ও শেষ ধাপ)", icon: "🌇", theme: "amber" }
          },
          items: [
            { id: "u13-s1", label: "First, meet at the park on Saturday morning", category: "start", icon: "🏞️" },
            { id: "u13-s2", label: "Next, go straight to the book fairground", category: "start", icon: "🚶" },
            { id: "u13-s3", label: "After that, sit together and have some snacks", category: "end", icon: "🥪" },
            { id: "u13-s4", label: "Finally, leave the fairground in the evening", category: "end", icon: "🌙" },
            { id: "u13-s5", label: "First, convince Biplob about comics & stalls", category: "start", icon: "📚" },
            { id: "u13-s6", label: "Finally, share the new books at home", category: "end", icon: "🏠" }
          ]
        }
      },
      teacherNotes:
        "সবশেষে 'First → Next → Then → After that → Finally' এই সঠিক ক্রম সমস্বরে পড়ে নিন।",
      quickTeachingSteps: [
        "ধাপ ১: ৬টি কার্ড সর্ট করান।"
      ]
    },
    {
      id: 7,
      title: "Punctuation Drill: Sequence Commas, Lists & Days",
      subtitle: "Sequence Words-এর পর কমা (,), বইয়ের তালিকায় কমা ও তারিখের বিরামচিহ্ন",
      phase: "৭. বিরামচিহ্ন অনুশীলন (Punctuation • Session 71)",
      duration: "৪ মিনিট",
      themeColor: "from-purple-600 to-indigo-700",
      imageEmoji: "✍️ 📚 ✨",
      sceneType: "grammar",
      content: {
        englishText: [
          "Put a comma (,) right after 'First,', 'Next,', 'Then,', 'After that,', and 'Finally,'."
        ],
        banglaExplanation:
          "`First`, `Next`, `After that` বা `Finally` দিয়ে বাক্য শুরু করলে ঠিক তারপরে একটি **কমা (`,`)** বসে!",
        punctuationDrill: {
          instruction: "শূন্যস্থানে সঠিক বিরামচিহ্নটি বেছে নাও:",
          challenges: [
            {
              id: "u13-p1",
              sentenceBefore: "First",
              missingMark: ",",
              sentenceAfter: " we'll meet at the park on Saturday morning.",
              meaning: "Sequence Word 'First'-এর পর কমা (,) বসে।",
              options: [",", "."]
            },
            {
              id: "u13-p2",
              sentenceBefore: "The stalls displayed story books",
              missingMark: ",",
              sentenceAfter: "comics and magazines.",
              meaning: "৩টি বইয়ের ধরনের মধ্যে কমা (,) বসে।",
              options: [",", "?"]
            },
            {
              id: "u13-p3",
              sentenceBefore: "Who was unsure about joining the fair at first",
              missingMark: "?",
              meaning: "প্রশ্ন করলে শেষে Question Mark (?) বসে।",
              options: ["?", "!"]
            }
          ]
        }
      },
      teacherNotes:
        "সপ্তাহের দিনের নাম (Saturday) এবং ব্যক্তির নাম (Joseph, Rajib, Taposi, Biplob, Kaniz Fatema) বড় অক্ষরে লেখার নিয়ম মনে করিয়ে দিন।",
      quickTeachingSteps: [
        "ধাপ ১: ৩টি চ্যালেঞ্জ সমাধান করান।"
      ]
    },
    {
      id: 8,
      title: "Unit 13 Quiz & Book Fair Reflection",
      subtitle: "ইউনিট ১৩ মূল্যায়ন এবং বই পড়া ও পরিকল্পনার অভ্যাস",
      phase: "৮. মূল্যায়ন ও সমাপনী (Assessment • Session 71)",
      duration: "৪ মিনিট",
      themeColor: "from-slate-700 to-amber-900",
      imageEmoji: "🏆 📚 📋",
      sceneType: "activity",
      content: {
        englishText: [
          "Awesome! Check your understanding of sequence words, book fair dialogue, and application form filling."
        ],
        banglaExplanation:
          "পরিকল্পনা করে চললে কোনো কাজ এলোমেলো হয় না, আর ফরম পূরণের দক্ষতা সারাজীবন কাজে লাগে!",
        quiz: {
          question: "According to Biplob Barua's Library Membership Form (Unit 13), what is his Roll number and school?",
          options: [
            "Roll 12 at Rampura Govt. Primary School",
            "Roll 9 at Mirpur Government Primary School",
            "Roll 5 at Azimia Govt. Primary School",
            "Roll 1 at Kazipara Govt. Primary School"
          ],
          answer: "Roll 9 at Mirpur Government Primary School",
          hint: "বইয়ের ফরম ১ (Biplob Barua): Mirpur Government Primary School, Class Four, Roll 9; আর Roll 12 Rampura-য় পড়েন Kaniz Fatema!"
        },
        debatePrompt: {
          title: "বইমেলার প্রিয় বই: রঙিন কমিকস নাকি গল্প-বিজ্ঞানের বই?",
          question: "বইমেলায় গেলে তোমার নিজের জন্য প্রথমে কোনটি কেনা উচিত?",
          optionA: {
            label: "গল্পের বই ও প্রিয় কমিকস (Story Books & Comics)",
            statLabel: "কল্পনাশক্তি ও আনন্দ",
            reason: "ছবি ও গল্প পড়ার আনন্দ বাড়ায় এবং ইংরেজি-বাংলা নতুন শব্দ শেখায়।"
          },
          optionB: {
            label: "বিজ্ঞান ও সাধারণ জ্ঞানের ম্যাগাজিন (Magazines & Facts)",
            statLabel: "জিজ্ঞাসা ও জ্ঞান",
            reason: "মহাকাশ, প্রাণী ও পরিবেশ সম্পর্কে মজার তথ্য জানা যায়।"
          },
          teacherTip:
            "দুটিই উপকারী! তাপসী, রাজিব ও জোসেফের মতো স্টল ঘুরে দেখে উভয় ধরনের বই থেকেই পছন্দমতো বেছে নেওয়া দারুণ।"
        }
      },
      teacherNotes:
        "অধ্যায়ভিত্তিক ২০ নম্বরের ওয়ার্কশিটে Sequence words ও কানিজ ফাতেমার ফরম তথ্য যাচাই করান।",
      quickTeachingSteps: [
        "ধাপ ১: কুইজ শেষ করে ওয়ার্কশিট দিন।"
      ]
    }
  ],
  worksheetCompanion: {
    schoolHeader: "প্রাথমিক পাঠশালা মডেল সরকারি প্রাথমিক বিদ্যালয়",
    examTitle: "অধ্যায়ভিত্তিক মূল্যায়ন ওয়ার্কশিট — Unit 13: Planning to Visit the Book Fair (NCTB 2026)",
    classGrade: "Class 4 (৪র্থ শ্রেণি)",
    subject: "English for Today",
    time: "৩০ মিনিট",
    marks: 20,
    sections: [
      {
        type: "fillBlanks",
        title: "Section A: Complete the Plan Using the 5 Sequence Words (5 Marks)",
        instruction: "সঠিক ক্রম অনুযায়ী ৫টি Sequence Word বসাও (After that, Next, First, Finally, Then):",
        content: [
          "1. ____________________, we'll meet at the park on Saturday morning.",
          "2. ____________________, we'll go straight to the fairground.",
          "3. ____________________, we'll walk around the stalls and pick new books.",
          "4. ____________________, we'll sit together and have some snacks.",
          "5. ____________________, in the evening, we'll leave the fairground."
        ]
      },
      {
        type: "matching",
        title: "Section B: Match Kaniz Fatema's Olympiad Form Fields with Values (5 Marks)",
        instruction: "Column A-এর ফরমের ঘরের সাথে Column B-এর সঠিক তথ্য মিলাও:",
        content: [
          { a: "1. Applicant's Name", b: "a. 29 December 2016" },
          { a: "2. School Name", b: "b. Watching cartoons" },
          { a: "3. Class & Roll", b: "c. Kaniz Fatema" },
          { a: "4. Date of Birth", b: "d. Rampura Government Primary School" },
          { a: "5. Hobby", b: "e. Class Four, Section A, Roll 12" }
        ]
      },
      {
        type: "trueFalse",
        title: "Section C: True or False (5 Marks)",
        instruction: "সঠিক হলে True এবং ভুল হলে False লেখো:",
        content: [
          "1. Biplob was eager to visit the book fair right from the first sentence. ( __________ )",
          "2. Joseph, Rajib, Taposi, and Biplob planned to visit the fair on Saturday. ( __________ )",
          "3. The book stalls displayed story books, comics, and magazines. ( __________ )",
          "4. 'Finally,' comes at the beginning of an event plan. ( __________ )",
          "5. Biplob Barua filled out a Library Membership Form for Mirpur Govt. Primary School. ( __________ )"
        ]
      },
      {
        type: "shortQuestions",
        title: "Section D: Short Questions & Form Practice (5 Marks)",
        instruction: "নিচের প্রশ্নগুলোর উত্তর ইংরেজিতে লেখো:",
        content: [
          "1. Who convinced Biplob to visit the book fair and what items did they mention?\n   Answer: ________________________________________________________________",
          "2. List all five sequence words taught in Unit 13.\n   Answer: ________________________________________________________________",
          "3. Write Biplob Barua's Father's Name, Mother's Name, and Home Address.\n   Answer: ________________________________________________________________"
        ]
      }
    ]
  }
};

// =========================================================================
// UNIT 14: POEM: TEARS OF THE EARTH (pp. 64–66 | TG Sessions 72–76)
// =========================================================================
export const C4_U14_TEARS_OF_EARTH_DECK: SlideDeck = {
  id: "c4-u14-tears-of-the-earth",
  grade: "Class 4 (৪র্থ শ্রেণি)",
  subject: "English for Today",
  unit: "Unit 14: Poem: Tears of the Earth",
  lesson: "Activities 1.1–4.3: Verbatim 12-Line Poem by Abdullah Al-Mamun, Rhyming Words & Earth Heroes",
  topic: "Tears of the Earth Poem, Nature & Pollution Imagery, Rhyming Pairs & Happy/Sad Earth Poster (pp. 64–66)",
  category: "english",
  thumbnailEmoji: "🌍 💧 🌱",
  totalSlides: 8,
  slides: [
    {
      id: 1,
      title: "Unit 14: Poem: Tears of the Earth (Activity 1.1–1.2)",
      subtitle: "প্রকৃতি ও পরিবেশ পর্যবেক্ষণ এবং পৃথিবীর কান্নার কারণ অনুসন্ধান (পৃষ্ঠা ৬৪)",
      phase: "১. প্রাক-পাঠ ও প্রকৃতি পর্যবেক্ষণ (Warm-up • Session 72)",
      duration: "৪ মিনিট",
      themeColor: "from-emerald-600 to-teal-700",
      imageEmoji: "🌍 😢 🌿",
      sceneType: "campus",
      hasVisualStage: true,
      content: {
        englishText: [
          "Look at nature around your school campus: rivers, sky, soil, trees, birds, and flowers!",
          "Today we will recite a touching 12-line poem titled 'Tears of the Earth' written by Bangladeshi poet Abdullah Al-Mamun.",
          "Think: When rivers get waste and the air fills with black smoke, how does our Earth feel?"
        ],
        banglaExplanation:
          "পৃথিবী আমাদের মায়ের মতো—পরিষ্কার নদী, উজ্জ্বল আকাশ, হাস্যোজ্জ্বল গাছপালা ও পাখি নিয়ে সে সুন্দর! কিন্তু মানুষ যখন বর্জ্য আর ধোঁয়ায় নদী-আকাশ-সাগর নোংরা করে, তখন পৃথিবী কেঁদে ওঠে! আজ আমরা কবি **আবদুল্লাহ আল-মামুনের** মর্মস্পর্শী কবিতা **'Tears of the Earth'** সম্পূর্ণ ১২ লাইন আবৃত্তি করব এবং শিখব ছন্দমিল (`Rhyming Words`) ও `'Promise to the Earth'`!",
        activityTask:
          "স্কুলের চারপাশে হাঁটলে তুমি প্রকৃতির কোন সুন্দর জিনিসগুলো দেখতে পাও? ২টির নাম বলো।"
      },
      teacherNotes:
        "TG Session 72 অনুযায়ী ক্লাসের শুরুতে বিদ্যালয় প্রাঙ্গণের প্রকৃতি কেমন লাগে আর দূষিত হলে কেমন দেখায় সে অনুভূতি নিয়ে কথা বলুন।",
      quickTeachingSteps: [
        "ধাপ ১: 'Why is the poem called Tears of the Earth?' প্রশ্ন করে শিক্ষার্থীদের অনুমান শুনুন।",
        "ধাপ ২: কবি আবদুল্লাহ আল-মামুনের নাম বোর্ডে স্পষ্ট করে লিখে দিন।"
      ]
    },
    {
      id: 2,
      title: "Poem Stanzas 1 & 2 (Lines 1–6 Verbatim): Nature Hurting",
      subtitle: "নদীর কান্না, ম্লান আকাশ, রুক্ষ মাটি ও ধোঁয়াশায় ম্রিয়মাণ ফুল (পৃষ্ঠা ৬৪)",
      phase: "২. কবিতা পাঠ — ১ম ও ২য় অংশ (Lines 1–6 • Session 72)",
      duration: "৬ মিনিট",
      themeColor: "from-slate-700 to-cyan-800",
      imageEmoji: "🌊 🌫️ 🥀",
      sceneType: "reading",
      hasVisualStage: true,
      content: {
        englishText: [
          "Tears of the Earth — by Abdullah Al-Mamun (Lines 1–6):",
          "Once the river was clear and bright, / Now hides its tears from sunny daylight.",
          "The sky seems dim, the soil has sore, / The trees can't dance just like before.",
          "The birds aren't seen near, the flowers get fade, / In smoky air with heavy dark shade."
        ],
        banglaExplanation:
          "কবিতার প্রথম ৬ লাইন: একসময় নদী ছিল স্বচ্ছ ও উজ্জ্বল (`clear and bright`), এখন রোদেলা দিনের আলো থেকে সে নিজের চোখের জল লুকায়! আকাশ দেখায় ম্লান (`dim`), মাটিতে যেন ক্ষত (`sore`), গাছগুলো আগের মতো আনন্দে নাচতে পারে না! কাছে কোনো পাখি দেখা যায় না, আর ধোঁয়াটে বাতাসের গাঢ় ছায়ায় (`smoky air with heavy dark shade`) ফুলগুলো মলিন (`fade`) হয়ে যায়!",
        activityTask:
          "তাল মিলিয়ে পড়ো: bright ↔ daylight, sore ↔ before, fade ↔ shade!"
      },
      teacherNotes:
        "এক-দুই লাইন করে কোরাস ও আবেগময় স্বরভঙ্গিতে পড়ে শোনান।",
      quickTeachingSteps: [
        "ধাপ ১: Lines 1–6 দুই বার প্রমিত ছন্দে আবৃত্তি করান।",
        "ধাপ ২: 'dim', 'sore', 'fade' শব্দগুলোর অর্থ আঙুল দিয়ে দেখিয়ে দিন।"
      ]
    },
    {
      id: 3,
      title: "Poem Stanzas 3 & Hope (Lines 7–12 Verbatim): Small Effort Saves All",
      subtitle: "সাগরের বেদনা ও মানুষের ক্ষুদ্র চেষ্টায় পৃথিবীকে আবার সুন্দর করার শপথ (পৃষ্ঠা ৬৪)",
      phase: "৩. কবিতা সমাপ্তি ও শব্দভাণ্ডার (Lines 7–12 & Vocab • Session 73)",
      duration: "৭ মিনিট",
      themeColor: "from-emerald-600 to-green-700",
      imageEmoji: "🌊 🌱 ✨",
      sceneType: "reading",
      hasVisualStage: true,
      content: {
        englishText: [
          "Tears of the Earth (Lines 7–12 Verbatim):",
          "The ocean cries loud because of pain, / With a lot of waste instead of rain.",
          "But a small effort can make it right, / That can give us a beautiful sight.",
          "Let's love our earth, both land and sea, / And make it safe for you and me."
        ],
        banglaExplanation:
          "শেষ ৬ লাইনে রয়েছে বেদনা ও আশার আলো: বৃষ্টির বদলে প্রচুর বর্জ্য (`waste instead of rain`) পড়ায় সাগর যন্ত্রণায় চিৎকার করে কাঁদে! কিন্তু আমাদের একটি **ছোট প্রচেষ্টা (`a small effort`)** সব কিছু ঠিক করে দিতে পারে এবং আমাদের এনে দিতে পারে চমৎকার এক দৃশ্য! চলো স্থল আর সমুদ্র—পুরো পৃথিবীকে ভালোবাসি এবং তোমার-আমার সবার জন্য নিরাপদ করে তুলি!",
        vocabulary: [
          {
            word: "Dim",
            syllables: ["dim"],
            phonetic: "/dɪm/",
            meaning: "ম্লান / অস্পষ্ট",
            partOfSpeech: "Adjective",
            example: "The sky seems dim because of smoke.",
            icon: "🌫️"
          },
          {
            word: "Sore",
            syllables: ["sore"],
            phonetic: "/sɔː/",
            meaning: "ব্যথাময় / ক্ষতগ্রস্ত",
            partOfSpeech: "Adjective / Noun",
            example: "The polluted soil has sore.",
            icon: "🩹"
          },
          {
            word: "Fade",
            syllables: ["fade"],
            phonetic: "/feɪd/",
            meaning: "মলিন বা ফিকে হয়ে যাওয়া",
            partOfSpeech: "Verb",
            example: "The flowers get fade in smoky air.",
            icon: "🥀"
          },
          {
            word: "Instead",
            syllables: ["in", "stead"],
            phonetic: "/ɪnˈsted/",
            meaning: "পরিবর্তে",
            partOfSpeech: "Preposition / Adverb",
            example: "The ocean gets a lot of waste instead of rain.",
            icon: "🔄"
          },
          {
            word: "Effort",
            syllables: ["ef", "fort"],
            phonetic: "/ˈefət/",
            meaning: "প্রচেষ্টা বা উদ্যোগ",
            partOfSpeech: "Noun",
            example: "A small effort can make our Earth right.",
            icon: "💪"
          },
          {
            word: "Sight",
            syllables: ["sight"],
            phonetic: "/saɪt/",
            meaning: "দৃশ্য বা দেখার অনুভূতি",
            partOfSpeech: "Noun",
            example: "Clean nature gives us a beautiful sight.",
            icon: "🌅"
          }
        ]
      },
      teacherNotes:
        "সবশেষে পুরো ১২ লাইনের কবিতাটি শুরু থেকে শেষ পর্যন্ত একটানা আবৃত্তি করান!",
      quickTeachingSteps: [
        "ধাপ ১: 'But a small effort can make it right' অংশে উৎসাহপূর্ণ স্বরে আবৃত্তি করান।",
        "ধাপ ২: ৬টি শব্দের বানান ও বিপরীত শব্দ (clear↔dim, bright↔dark, heavy↔light) অনুশীলন করান।"
      ]
    },
    {
      id: 4,
      title: "Language Focus: Rhyming Words in Poetry (Activity 3.1–4.1)",
      subtitle: "কবিতার সবগুলো অন্ত্যমিল (Rhyming Pairs) ও নতুন মিল খুঁজে বের করা (পৃষ্ঠা ৬৬)",
      phase: "৪. কবিতার ছন্দমিল ল্যাব (Rhyming Words • Session 74)",
      duration: "৬ মিনিট",
      themeColor: "from-violet-600 to-purple-700",
      imageEmoji: "🎵 🔗 ✨",
      sceneType: "grammar",
      hasVisualStage: true,
      content: {
        englishText: [
          "Every rhyming couplet from 'Tears of the Earth' (6 exact pairs!):",
          "1. bright — daylight   •   2. sore — before   •   3. fade — shade",
          "4. pain — rain   •   5. right — sight   •   6. sea — me",
          "Bonus Rhyme Challenge (TG Session 74): clear → tear/near  |  sea → me / tree / free!"
        ],
        banglaExplanation:
          "শব্দের শেষের ধ্বনি বা উচ্চারণ মিলে গেলে তাদের **Rhyming Words (অন্ত্যমিল)** বলে! কবি আবদুল্লাহ আল-মামুনের কবিতায় চমৎকার ৬টি ছন্দমিল রয়েছে: `bright–daylight`, `sore–before`, `fade–shade`, `pain–rain`, `right–sight` এবং `sea–me`!",
        activityTask:
          "ইন্টারেক্টিভ স্টেজের Poetry & Rhyme Matcher-এ কবিতার সবকটি ছন্দজোড়া মিলিয়ে শোনো!"
      },
      teacherNotes:
        "TG Session 76 'Rhyming Words Game': বোর্ডে clear, sea, pain, right লিখে নতুন নতুন Rhyming words ('tree', 'rain/train', 'night/light') যোগ করতে বলুন।",
      quickTeachingSteps: [
        "ধাপ ১: ৬ জোড়া ছন্দমিল সমস্বরে উচ্চারণ করান।",
        "ধাপ ২: 'sea' শব্দের সাথে মিল রেখে নতুন ২টি শব্দ (tree, bee) জিজ্ঞাসা করুন।"
      ]
    },
    {
      id: 5,
      title: "Earth Heroes Poster: Happy Earth vs Sad Earth (Activity 4.2–4.3)",
      subtitle: "সুখী পৃথিবী বনাম দুঃখী পৃথিবী এবং সবুজ পৃথিবীর অঙ্গীকার-পত্র (পৃষ্ঠা ৬৬)",
      phase: "৫. আর্থ হিরোজ অ্যাক্টিভিটি (Promise Poster • Session 75–76)",
      duration: "৫ মিনিট",
      themeColor: "from-teal-600 to-emerald-700",
      imageEmoji: "🌳 🌍 💚",
      sceneType: "activity",
      hasVisualStage: true,
      content: {
        englishText: [
          "Happy Earth Actions (TG Session 76): Planting trees • Saving water • Using dustbins.",
          "Sad Earth Actions: Throwing garbage & plastic • Cutting down forests • Wasting electricity.",
          "My Promise to the Earth: 'I will plant a tree every year.' • 'I will not waste water.' • 'I will throw garbage in the bin.'"
        ],
        banglaExplanation:
          "TG Session 75–76 অনুযায়ী আমরা সবাই এক একজন **Earth Hero (পৃথিবীর বন্ধু)**! যে কাজগুলো পৃথিবীকে খুশি করে (`Planting trees, Saving water, Using dustbins`) এবং যে কাজগুলো পৃথিবীকে কাঁদায় (`Throwing plastic, Cutting trees`) সেগুলো আলাদা করে পোস্টার বানাও!",
        activityTask:
          "ইন্টারেক্টিভ স্টেজের Happy vs Sad Earth টগলে নিজের একটি 'Promise to the Earth' বাক্য নির্বাচন করো!"
      },
      teacherNotes:
        "'If your friend picks a flower or drops plastic wrapper on the ground, what will an Earth Hero do?' — শ্রেণিকক্ষে ছোট্ট করে সমাধান বের করান।",
      quickTeachingSteps: [
        "ধাপ ১: ৩টি Promise বাক্য শিক্ষার্থীদের দিয়ে বলিয়ে নিন।"
      ]
    },
    {
      id: 6,
      title: "Sorting Game: Happy Earth Care vs Sad Earth Harm",
      subtitle: "কোন কাজটি পৃথিবীকে হাসায় আর কোনটি পৃথিবীকে কাঁদায় তা বাছাই করো",
      phase: "৬. বাছাই খেলা (Sorting Game • Session 76)",
      duration: "৫ মিনিট",
      themeColor: "from-amber-600 to-green-700",
      imageEmoji: "😊 🌍 😢",
      sceneType: "activity",
      content: {
        englishText: [
          "Sort each human action from Activity 4.2 into 'Happy Earth' or 'Sad Earth'."
        ],
        banglaExplanation:
          "প্রতিটি কাজ পড়ে ঠিক করো এটি পৃথিবীকে সুস্থ ও সুখী রাখে নাকি কষ্ট দেয়!",
        sortingGame: {
          instruction: "প্রতিটি কার্ড সঠিক ঝুড়িতে সাজাও:",
          categories: {
            cat1: { id: "happy", label: "Happy Earth (পৃথিবীকে ভালোবাসি)", icon: "🌍💚", theme: "emerald" },
            cat2: { id: "sad", label: "Sad Earth (পৃথিবীর ক্ষতি হয়)", icon: "🏭😢", theme: "amber" }
          },
          items: [
            { id: "u14-s1", label: "Planting young trees around school", category: "happy", icon: "🌱" },
            { id: "u14-s2", label: "Dumping plastic waste into rivers", category: "sad", icon: "🗑️" },
            { id: "u14-s3", label: "Using dustbins for chocolate wrappers", category: "happy", icon: "🧺" },
            { id: "u14-s4", label: "Cutting down green forests carelessly", category: "sad", icon: "🪓" },
            { id: "u14-s5", label: "Saving water by closing taps tightly", category: "happy", icon: "🚰" },
            { id: "u14-s6", label: "Burning plastic bags in smoky air", category: "sad", icon: "💨" }
          ]
        }
      },
      teacherNotes:
        "সব সর্টিং শেষে সমস্বরে বলুন: 'When we take care of the Earth, it smiles!'",
      quickTeachingSteps: [
        "ধাপ ১: ৬টি কাজ সর্ট করে ২টি পরিবেশ-প্রতিজ্ঞা মুখে বলান।"
      ]
    },
    {
      id: 7,
      title: "Punctuation Drill: Poem Apostrophes (can't, aren't, Let's) & Lines",
      subtitle: "কবিতার পঙ্‌ক্তিতে Apostrophe ('), কমা ও বিস্ময়ের সঠিক বিরামচিহ্ন",
      phase: "৭. বিরামচিহ্ন অনুশীলন (Punctuation • Session 76)",
      duration: "৪ মিনিট",
      themeColor: "from-purple-600 to-indigo-700",
      imageEmoji: "✍️ 🌍 ✨",
      sceneType: "grammar",
      content: {
        englishText: [
          "Notice the poet uses contractions with apostrophes: can't (cannot), aren't (are not), and Let's (Let us)."
        ],
        banglaExplanation:
          "কবিতাটির পঙ্‌ক্তিগুলোতে `can't`, `aren't`, `Let's`-এ Apostrophe (`'`) ও লাইনের শেষে সঠিক কমা বা ফুলস্টপ বসাও!",
        punctuationDrill: {
          instruction: "শূন্যস্থানে সঠিক বিরামচিহ্নটি বেছে নাও:",
          challenges: [
            {
              id: "u14-p1",
              sentenceBefore: "The trees can",
              missingMark: "'",
              sentenceAfter: "t dance just like before.",
              meaning: "'cannot'-এর সংক্ষিপ্ত রূপ 'can't'-এ Apostrophe (') বসে।",
              options: ["'", ","]
            },
            {
              id: "u14-p2",
              sentenceBefore: "Let's love our earth",
              missingMark: ",",
              sentenceAfter: "both land and sea,",
              meaning: "বিরতি ও বাক্যের অংশ আলাদা করতে কমা (,) বসে।",
              options: [",", "?"]
            },
            {
              id: "u14-p3",
              sentenceBefore: "And make it safe for you and me",
              missingMark: ".",
              meaning: "কবিতার শেষ পঙ্‌ক্তি সমাপ্তিতে ফুলস্টপ (.) বসে।",
              options: [".", "?"]
            }
          ]
        }
      },
      teacherNotes:
        "কবিতা মুখস্থ লেখার সময় কবির নাম (Abdullah Al-Mamun) ও প্রতি লাইনের শুরুর Capital Letter এবং ঠিক বিরামচিহ্ন রাখার অভ্যাস করান।",
      quickTeachingSteps: [
        "ধাপ ১: ৩টি বিরামচিহ্ন চ্যালেঞ্জ সমাধান করান।"
      ]
    },
    {
      id: 8,
      title: "Unit 14 Quiz & Earth Care Reflection",
      subtitle: "ইউনিট ১৪ মূল্যায়ন এবং পরিবেশ রক্ষার অঙ্গীকার",
      phase: "৮. মূল্যায়ন ও সমাপনী (Assessment • Session 76)",
      duration: "৪ মিনিট",
      themeColor: "from-slate-700 to-emerald-900",
      imageEmoji: "🏆 🌍 🌱",
      sceneType: "activity",
      content: {
        englishText: [
          "Wonderful recitation! Test your memory of 'Tears of the Earth' and rhyming pairs."
        ],
        banglaExplanation:
          "'Tears of the Earth' আমাদের শেখায়: প্রকৃতি একা নিজেকে বাঁচাতে পারে না—আমাদের ছোট ছোট সচেতন কাজই পৃথিবীর কান্না থামাতে পারে!",
        quiz: {
          question: "According to the poem 'Tears of the Earth', what can give us a 'beautiful sight' again?",
          options: [
            "Throwing waste into the sea",
            "Cutting down all forest trees",
            "A small effort to care for land and sea",
            "Driving more smoky buses"
          ],
          answer: "A small effort to care for land and sea",
          hint: "কবিতার নবম-দশম লাইন: 'But a small effort can make it right, / That can give us a beautiful sight.'"
        },
        debatePrompt: {
          title: "পৃথিবীকে বাঁচানোর ক্ষুদ্র প্রচেষ্টা: কোন কাজটি আজ থেকেই শুরু করা যায়?",
          question: "কবি আবদুল্লাহ আল-মামুনের 'small effort' হিসেবে একজন ৪র্থ শ্রেণির শিক্ষার্থী কী করতে পারে?",
          optionA: {
            label: "বর্জ্য সব সময় নির্দিষ্ট ডাস্টবিনে ফেলা (Using Dustbins)",
            statLabel: "দূষণ রোধ",
            reason: "প্লাস্টিক বা ময়লা নদী-ড্রেনে না ফেলে ডাস্টবিনে দিলে জল ও মাটি পরিষ্কার থাকে।"
          },
          optionB: {
            label: "বাড়ি ও স্কুল প্রাঙ্গণে চারাগাছ লাগানো ও যত্ন নেওয়া",
            statLabel: "সবুজায়ন ও অক্সিজেন",
            reason: "বেশি গাছ থাকলে বাতাস বিশুদ্ধ হয় এবং পাখিরাও ফিরে আসে।"
          },
          teacherTip:
            "ডাস্টবিন ব্যবহার ও গাছ লাগানো—এই দুটি ছোট প্রচেষ্টাই আমাদের পৃথিবীকে 'Happy Earth'-এ পরিণত করে!"
        }
      },
      teacherNotes:
        "২০ নম্বরের ওয়ার্কশিটে কবিতার লাইন পূরণ ও ছন্দমিল চর্চা করান।",
      quickTeachingSteps: [
        "ধাপ ১: কুইজ শেষ করে ওয়ার্কশিট দিন।"
      ]
    }
  ],
  worksheetCompanion: {
    schoolHeader: "প্রাথমিক পাঠশালা মডেল সরকারি প্রাথমিক বিদ্যালয়",
    examTitle: "অধ্যায়ভিত্তিক মূল্যায়ন ওয়ার্কশিট — Unit 14: Tears of the Earth (NCTB 2026)",
    classGrade: "Class 4 (৪র্থ শ্রেণি)",
    subject: "English for Today",
    time: "৩০ মিনিট",
    marks: 20,
    sections: [
      {
        type: "fillBlanks",
        title: "Section A: Complete the Poem Lines (5 Marks)",
        instruction: "সঠিক শব্দ বসিয়ে কবিতার লাইনগুলো পূরণ করো (effort, pain, clear, shade, safe):",
        content: [
          "1. Once the river was ____________________ and bright,",
          "2. In smoky air with heavy dark ____________________.",
          "3. The ocean cries loud because of ____________________,",
          "4. But a small ____________________ can make it right,",
          "5. And make it ____________________ for you and me."
        ]
      },
      {
        type: "matching",
        title: "Section B: Match Rhyming Pairs from the Poem (5 Marks)",
        instruction: "Column A-এর শব্দের সাথে Column B-এর সঠিক Rhyming Word মিলাও:",
        content: [
          { a: "1. Bright", b: "a. Rain" },
          { a: "2. Sore", b: "b. Sight" },
          { a: "3. Fade", b: "c. Daylight" },
          { a: "4. Pain", b: "d. Before" },
          { a: "5. Right", b: "e. Shade" }
        ]
      },
      {
        type: "trueFalse",
        title: "Section C: True or False (5 Marks)",
        instruction: "সঠিক হলে True এবং ভুল হলে False লেখো:",
        content: [
          "1. Abdullah Al-Mamun is the poet of 'Tears of the Earth'. ( __________ )",
          "2. In the poem, flowers shine brightly inside smoky air. ( __________ )",
          "3. The ocean receives waste instead of rain. ( __________ )",
          "4. 'Heavy' and 'Light' are opposite words. ( __________ )",
          "5. A small caring effort can make our Earth safe and beautiful. ( __________ )"
        ]
      },
      {
        type: "shortQuestions",
        title: "Section D: Short Questions & Promise Poster (5 Marks)",
        instruction: "নিচের প্রশ্নগুলোর উত্তর ইংরেজিতে লেখো:",
        content: [
          "1. Why is the ocean crying loud in the poem?\n   Answer: ________________________________________________________________",
          "2. Write two actions for a 'Happy Earth' and two for a 'Sad Earth'.\n   Answer: ________________________________________________________________",
          "3. Write lines 9–12 of the poem 'Tears of the Earth' neatly with poet's name.\n   Answer: ________________________________________________________________"
        ]
      }
    ]
  }
};

// =========================================================================
// UNIT 15: ENVIRONMENT POLLUTION (pp. 67–70 | TG Sessions 77–82)
// =========================================================================
export const C4_U15_ENVIRONMENT_POLLUTION_DECK: SlideDeck = {
  id: "c4-u15-environment-pollution",
  grade: "Class 4 (৪র্থ শ্রেণি)",
  subject: "English for Today",
  unit: "Unit 15: Environment Pollution",
  lesson: "Activities 1.1–4.2: Nusair & Samin Along Buriganga, 4 Pollutions & Present Continuous",
  topic: "Armanitola Govt. Primary School, Water/Air/Sound/Soil Pollution & Present Continuous (pp. 67–70)",
  category: "english",
  thumbnailEmoji: "🏭 🌊 📢",
  totalSlides: 8,
  slides: [
    {
      id: 1,
      title: "Unit 15: Environment Pollution (Activity 1.1)",
      subtitle: "ছবির মাধ্যমে পানি, বায়ু, শব্দ ও মাটি দূষণ চেনা (পৃষ্ঠা ৬৭)",
      phase: "১. প্রাক-পাঠ ও ছবি পর্যবেক্ষণ (Warm-up • Session 77)",
      duration: "৪ মিনিট",
      themeColor: "from-slate-700 to-teal-800",
      imageEmoji: "🏭 🚗 🗑️",
      sceneType: "campus",
      hasVisualStage: true,
      content: {
        englishText: [
          "Look at page 67: Smoke rising from factories and buses, trash in drains and water, and noisy airplanes and horns!",
          "TG Session 77 identifies 4 major types of pollution: 1. Water pollution  2. Air pollution  3. Sound pollution  4. Soil pollution.",
          "Today we walk to school with Nusair and Samin along the river Buriganga in old Dhaka — and learn Present Continuous Tense!"
        ],
        banglaExplanation:
          "পৃষ্ঠা ৬৭-এর ছবিতে দেখা যাচ্ছে কলকারখানার ধোঁয়া, নদীর পানিতে ময়লা এবং যানবাহন ও উড়োজাহাজের তীব্র শব্দ! আজ আমরা পুরান ঢাকার আরমানিটোলা স্কুলের শিক্ষার্থী **নুসায়ের ও সামিনের** সাথে বুড়িগঙ্গা নদীর পাড় দিয়ে স্কুলে হাঁটব এবং দূষণের ৪টি ধরন ও **Present Continuous Tense** শিখব।",
        activityTask:
          "ছবি দেখে বলো: কালো ধোঁয়া কোন ধরনের দূষণ ঘটায় আর উঁচু হর্ন কোন দূষণ ঘটায়?"
      },
      teacherNotes:
        "TG Session 77 অনুযায়ী পানি, বায়ু, শব্দ ও মাটি—এই ৪ প্রকার দূষণের ইংরেজি নাম ও মূল উৎস শিক্ষার্থীদের কাছ থেকে জেনে নিন।",
      quickTeachingSteps: [
        "ধাপ ১: পৃষ্ঠা ৬৭-এর ছবিগুলো দেখে জোড়ায় দূষণের প্রকারগুলো আলোচনা করান।",
        "ধাপ ২: চারপাশে পরিচ্ছন্নতা বজায় রাখার শপথ নিন।"
      ]
    },
    {
      id: 2,
      title: "1.2 Reading: Nusair & Samin Along the Buriganga",
      subtitle: "বুড়িগঙ্গার কালো পানি, বাসের কালো ধোঁয়া ও বিকট হর্নের অভিজ্ঞতা (পৃষ্ঠা ৬৮)",
      phase: "২. পাঠ্যাংশ পঠন (Reading • Session 77–78)",
      duration: "৬ মিনিট",
      themeColor: "from-cyan-700 to-slate-800",
      imageEmoji: "🏫 🌊 🌫️",
      sceneType: "reading",
      hasVisualStage: true,
      content: {
        englishText: [
          "Nusair and Samin are two friends studying at Armanitola Government Primary School in old Dhaka. Every morning, they walk to school along the river Buriganga.",
          "Along the way, they see people throwing trash and waste into the river while dirty water from drains flows into it, turning the river water black and foul-smelling.",
          "Walking past busy roads, they also see black smoke from cars and buses polluting the air (harming breathing) and hear loud vehicle horns hurting their ears.",
          "Realising clean air and water are vital for healthy living, they promise each other to do their best to keep the environment clean and peaceful."
        ],
        banglaExplanation:
          "**নুসায়ের ও সামিন** পুরান ঢাকার **আরমানিটোলা সরকারি প্রাথমিক বিদ্যালয়ে** পড়ে। প্রতিদিন সকালে তারা **বুড়িগঙ্গা নদীর** পাড় ধরে হেঁটে স্কুলে যায়। পথে দেখে মানুষ নদীতে আবর্জনা ফেলছে আর নর্দমার নোংরা পানি নদীতে পড়ায় নদীর পানি কালো ও দুর্গন্ধযুক্ত হয়ে যাচ্ছে (পানি দূষণ)। ব্যস্ত রাস্তায় গাড়ি-বাসের কালো ধোঁয়া বাতাস দূষিত করে শ্বাসকষ্ট ঘটাচ্ছে (বায়ু দূষণ), আর গাড়ির তীব্র হর্ন কানে ব্যথা দিচ্ছে (শব্দ দূষণ)! তাই তারা সুস্থ জীবনের জন্য পরিবেশ পরিষ্কার ও শান্তিপূর্ণ (`clean and peaceful`) রাখার প্রতিজ্ঞা করে।",
        activityTask:
          "গল্প থেকে চিহ্নিত করো: বুড়িগঙ্গার পানি কেন কালো হয়ে গেছে?"
      },
      teacherNotes:
        "শব্দগুলোর অর্থ পড়ান: river, dirty, drains, smells, vehicles, breathing, loud, noise, peaceful, healthy.",
      quickTeachingSteps: [
        "ধাপ ১: নীরব ও সরব পঠনের মাধ্যমে Activity 2.1 ও 2.2-এর প্রশ্নোত্তর যাচাই করান।",
        "ধাপ ২: দূষণ প্রতিরোধে কী কী করা উচিত আলোচনা করান।"
      ]
    },
    {
      id: 3,
      title: "Dialogue & Vocabulary: Discussing Solutions",
      subtitle: "দূষণের কারণ নিয়ে নুসায়ের-সামিনের সংলাপ ও ৬টি মূল শব্দ (পৃষ্ঠা ৬৮–৬৯)",
      phase: "৩. সংলাপ ও শব্দভাণ্ডার (Dialogue & Vocab • Session 78)",
      duration: "৬ মিনিট",
      themeColor: "from-emerald-600 to-teal-700",
      imageEmoji: "🗣️ 🌿 🚱",
      sceneType: "dialogue",
      hasVisualStage: true,
      content: {
        englishText: [
          "Talk about water, air, sound, and soil pollution causes and easy school-level solutions!"
        ],
        banglaExplanation:
          "নুসায়ের ও সামিনের মতো সচেতন শিক্ষার্থীরা কীভাবে পরিবেশ দূষণ কমাতে পারে তা সংলাপে অনুশীলন করো।",
        dialogue: [
          {
            speaker: "Nusair",
            team: "Armanitola Class 4",
            text: "Look at the Buriganga river, Samin! Why does the water look so black and smell bad?",
            avatar: "👦"
          },
          {
            speaker: "Samin",
            team: "Armanitola Class 4",
            text: "People are throwing trash and waste into it, and dirty drain water is flowing right into the river!",
            avatar: "🧑"
          },
          {
            speaker: "Nusair",
            team: "Armanitola Class 4",
            text: "And black smoke from cars and buses is polluting the air, while loud horns are hurting our ears.",
            avatar: "👦"
          },
          {
            speaker: "Samin",
            team: "Armanitola Class 4",
            text: "Let's throw rubbish only in bins, plant trees, and ask drivers not to blow loud horns unnecessarily!",
            avatar: "🧑"
          }
        ],
        vocabulary: [
          {
            word: "Pollution",
            syllables: ["pol", "lu", "tion"],
            phonetic: "/pəˈluːʃn/",
            meaning: "দূষণ (বাতাস, পানি, মাটি বা শব্দ নষ্ট হওয়া)",
            partOfSpeech: "Noun",
            example: "Black smoke causes serious air pollution.",
            icon: "🏭"
          },
          {
            word: "Drains",
            syllables: ["drains"],
            phonetic: "/dreɪnz/",
            meaning: "নর্দমা / পানি নিষ্কাশনের নালা",
            partOfSpeech: "Noun (Plural)",
            example: "Dirty water from drains flows into the river.",
            icon: "🚰"
          },
          {
            word: "Vehicles",
            syllables: ["ve", "hi", "cles"],
            phonetic: "/ˈviːəklz/",
            meaning: "যানবাহন (বাস, কার, ট্রাক)",
            partOfSpeech: "Noun (Plural)",
            example: "Vehicles should not blow loud horns near schools.",
            icon: "🚌"
          },
          {
            word: "Breathing",
            syllables: ["breath", "ing"],
            phonetic: "/ˈbriːðɪŋ/",
            meaning: "শ্বাস-প্রশ্বাস গ্রহণ",
            partOfSpeech: "Noun / Verb",
            example: "Clean air is essential for healthy breathing.",
            icon: "🫁"
          },
          {
            word: "Noise",
            syllables: ["noise"],
            phonetic: "/nɔɪz/",
            meaning: "বিকট কোলাহল বা শব্দ",
            partOfSpeech: "Noun",
            example: "Loud noise from horns causes sound pollution.",
            icon: "📢"
          },
          {
            word: "Peaceful",
            syllables: ["peace", "ful"],
            phonetic: "/ˈpiːsfl/",
            meaning: "শান্তিপূর্ণ ও নীরব",
            partOfSpeech: "Adjective",
            example: "We want a clean and peaceful environment.",
            icon: "🕊️"
          }
        ]
      },
      teacherNotes:
        "vehicles বানানে মাঝের 'h' অনুচ্চারিত (/ˈviːəklz/) তা বলে দিন এবং বিপরীত শব্দ (dirty↔clean, peaceful↔noisy, polluted↔pure) চর্চা করান।",
      quickTeachingSteps: [
        "ধাপ ১: ৬টি শব্দের সিলেবল ভেঙে পড়ান।"
      ]
    },
    {
      id: 4,
      title: "Language Focus: Present Continuous Tense (am/is/are + Verb-ing)",
      subtitle: "এই মুহূর্তে চলছে এমন কাজ বোঝাতে Present Continuous-এর গঠন (পৃষ্ঠা ৬৯–৭০ | TG Session 79)",
      phase: "৪. ব্যাকরণ — Present Continuous Tense (Grammar • Session 79)",
      duration: "৭ মিনিট",
      themeColor: "from-violet-600 to-indigo-700",
      imageEmoji: "🔄 ⏱️ ⚙️",
      sceneType: "grammar",
      hasVisualStage: true,
      content: {
        englishText: [
          "TG Session 79 Rule: Present Continuous Tense describes actions happening RIGHT NOW at this moment!",
          "Formula: Subject + am / is / are + Main Verb + -ing + Object.",
          "• I → am ('I am planting a tree.')  |  • He / She / It / Singular → is ('Black smoke is polluting the air.')",
          "• We / You / They / Plural → are ('We are polluting our environment.' / 'People are throwing trash.')"
        ],
        banglaExplanation:
          "**এই মুহূর্তে যে কাজ ঘটছে** তা বোঝাতে **Present Continuous Tense** বসে! গঠন: `Subject + am / is / are + (Verb + ing) + Object`। `I`-এর সাথে `am`, একজন (`He/She/Smoke`) হলে `is`, এবং একের বেশি (`We/You/They/People`) হলে `are` বসে! যেমন: `People are throwing trash` এবং `Dirty water is flowing into the river`।",
        activityTask:
          "ইন্টারেক্টিভ স্টেজের Pollution Cause & Present Continuous Builder-এ বাক্য তৈরি করো!"
      },
      teacherNotes:
        "TG Session 79 অনুযায়ী ক্লাসরুমের বর্তমান কাজ জিজ্ঞাসা করুন: 'What are you doing right now?' ('We are reading English', 'He is writing').",
      quickTeachingSteps: [
        "ধাপ ১: Subject অনুসারে am/is/are বাছাই ও Verb-এর সাথে '-ing' যোগ করা দেখান।",
        "ধাপ ২: Activity 3.1.1-এর শূন্যস্থানগুলো জোড়ায় পূরণ করান।"
      ]
    },
    {
      id: 5,
      title: "Writing & Poster Workshop (Activities 4.1–4.2)",
      subtitle: "পরিবেশ দূষণ বিষয়ক ৩ ধাপের অনুচ্ছেদ ও 'Keep Our Environment Safe' পোস্টার (পৃষ্ঠা ৭০)",
      phase: "৫. রচনা ও পোস্টার প্রজেক্ট (Writing & Poster • Session 80–81)",
      duration: "৫ মিনিট",
      themeColor: "from-teal-600 to-cyan-700",
      imageEmoji: "🖼️ 📝 🌍",
      sceneType: "activity",
      hasVisualStage: true,
      content: {
        englishText: [
          "Activity 4.1 Composition Outline (TG Session 80) — answer 3 questions sequentially:",
          "1. What is environment pollution?  2. How does water, air, sound, or soil pollution occur?",
          "3. What should we do to keep our rivers clean, air pure, and roads peaceful?",
          "Activity 4.2 Poster Prompts: 'Throw waste in bins' • 'No plastic in rivers' • 'Plant more trees' • 'Don't honk near schools'."
        ],
        banglaExplanation:
          "TG Session 80 অনুসারে `Environment Pollution` নিয়ে ছোট রচনা লিখতে ৩টি প্রশ্নের উত্তর ধারাবাহিকভাবে সাজাও: (১) দূষণ কী, (২) দূষণ কীভাবে ঘটে, এবং (৩) কীভাবে প্রতিরোধ করব! সাথে সচেতনতামূলক পোস্টারে সংক্ষিপ্ত স্লোগান লেখো।",
        activityTask:
          "ইন্টারেক্টিভ স্টেজের 4-Type Pollution Inspector-এ ক্লিক করে প্রতিটি দূষণের কারণ ও প্রতিকার যাচাই করো!"
      },
      teacherNotes:
        "TG Session 81 অনুযায়ী দলগত পোস্টারের জন্য ৪টি সংক্ষিপ্ত ও স্পষ্ট বার্তা বোর্ডে লিখে দিতে পারেন।",
      quickTeachingSteps: [
        "ধাপ ১: রচনার ৩টি প্রশ্নের ১ বাক্য করে উত্তর শিক্ষার্থীদের দিয়ে বলিয়ে নিন।"
      ]
    },
    {
      id: 6,
      title: "Sorting Game: Matching Pollution Types with Their Causes",
      subtitle: "পানি/বায়ু দূষণ বনাম শব্দ/মাটি দূষণের কারণগুলো আলাদা করে সাজাও",
      phase: "৬. বাছাই খেলা (Sorting Game • Session 82)",
      duration: "৫ মিনিট",
      themeColor: "from-amber-600 to-orange-700",
      imageEmoji: "⚖️ 🌊 📢",
      sceneType: "activity",
      content: {
        englishText: [
          "Sort each cause into 'Water & Soil Pollution' or 'Air & Sound Pollution'."
        ],
        banglaExplanation:
          "নুসায়ের ও সামিনের দেখা দূষণের উৎসগুলো পড়ে ঠিক করো কোনটি পানি-মাটি (`Water/Soil`) আর কোনটি বায়ু-শব্দ (`Air/Sound`) দূষণ ঘটায়!",
        sortingGame: {
          instruction: "প্রতিটি কারণ সঠিক ঝুড়িতে সাজাও:",
          categories: {
            cat1: { id: "wat", label: "Water & Soil Pollution (পানি ও মাটি)", icon: "🌊", theme: "blue" },
            cat2: { id: "air", label: "Air & Sound Pollution (বায়ু ও শব্দ)", icon: "💨", theme: "amber" }
          },
          items: [
            { id: "u15-s1", label: "Dirty water from drains flowing into Buriganga", category: "wat", icon: "🚰" },
            { id: "u15-s2", label: "Black smoke rising from cars, buses & factories", category: "air", icon: "🚌" },
            { id: "u15-s3", label: "Throwing trash and plastic bags onto open soil/rivers", category: "wat", icon: "🗑️" },
            { id: "u15-s4", label: "Loud vehicle horns hurting ears on busy roads", category: "air", icon: "📢" },
            { id: "u15-s5", label: "Airplane roar and noisy traffic on highways", category: "air", icon: "✈️" },
            { id: "u15-s6", label: "Industrial waste turning river water black", category: "wat", icon: "🏭" }
          ]
        }
      },
      teacherNotes:
        "প্রতিটি কার্ড সর্ট করে সেই দূষণ থামানোর ১টি উপায় জিজ্ঞাসা করুন।",
      quickTeachingSteps: [
        "ধাপ ১: ৬টি কার্ড সর্ট করিয়ে শিক্ষার্থীদের দিয়ে প্রতিকার বলান।"
      ]
    },
    {
      id: 7,
      title: "Punctuation Drill: Schools, Rivers & Continuous Actions",
      subtitle: "আরমানিটোলা স্কুল, বুড়িগঙ্গা নদী ও Present Continuous বাক্যে বিরামচিহ্ন",
      phase: "৭. বিরামচিহ্ন অনুশীলন (Punctuation • Session 82)",
      duration: "৪ মিনিট",
      themeColor: "from-purple-600 to-indigo-700",
      imageEmoji: "✍️ 🌊 🔤",
      sceneType: "grammar",
      content: {
        englishText: [
          "Capitalise Armanitola Government Primary School and river Buriganga, and punctuate lists cleanly."
        ],
        banglaExplanation:
          "দূষণের তালিকা লেখায় কমা (`,`), কারো সম্বোধন বা প্রশ্নে (`?`) ও সমাপ্তিতে (`.`) সঠিক বিরামচিহ্ন বসাও।",
        punctuationDrill: {
          instruction: "শূন্যস্থানে সঠিক বিরামচিহ্নটি বেছে নাও:",
          challenges: [
            {
              id: "u15-p1",
              sentenceBefore: "Look at the Buriganga river",
              missingMark: ",",
              sentenceAfter: " Samin!",
              meaning: "বাক্যের শেষে বন্ধুর নাম ধরে ডাকলে তার আগে কমা (,) বসে।",
              options: [",", "."]
            },
            {
              id: "u15-p2",
              sentenceBefore: "What is causing air pollution on the busy road",
              missingMark: "?",
              meaning: "তথ্য জানতে প্রশ্ন করলে শেষে Question Mark (?) বসে।",
              options: ["?", "!"]
            },
            {
              id: "u15-p3",
              sentenceBefore: "We are keeping our school environment clean",
              missingMark: ".",
              meaning: "বর্ণনামূলক Present Continuous বাক্যের শেষে ফুলস্টপ (.) বসে।",
              options: [".", ","]
            }
          ]
        }
      },
      teacherNotes:
        "Buriganga এবং Dhaka-র শুরুর অক্ষর যে Capital হয় তা অবশ্যই মনে করিয়ে দিন।",
      quickTeachingSteps: [
        "ধাপ ১: ৩টি চ্যালেঞ্জ সমাধান করান।"
      ]
    },
    {
      id: 8,
      title: "Unit 15 Quiz & Clean Environment Reflection",
      subtitle: "ইউনিট ১৫ মূল্যায়ন ও পরিবেশ সুরক্ষায় শিক্ষার্থীদের ভূমিকা",
      phase: "৮. মূল্যায়ন ও সমাপনী (Assessment • Session 82)",
      duration: "৪ মিনিট",
      themeColor: "from-slate-700 to-teal-900",
      imageEmoji: "🏆 🌊 🌿",
      sceneType: "activity",
      content: {
        englishText: [
          "Great responsibility! Test your understanding of Nusair & Samin's story and Present Continuous Tense."
        ],
        banglaExplanation:
          "আমরা যে স্কুলেই পড়ি না কেন, বুড়িগঙ্গা হোক বা গ্রামের খাল-বিল—সব নদী ও বায়ু পরিষ্কার রাখা আমাদের সবার দায়িত্ব।",
        quiz: {
          question: "Choose the sentence correctly written in Present Continuous Tense from TG Session 79:",
          options: [
            "We pollute our environment yesterday.",
            "We are polluting our environment.",
            "We have polluted our environment tomorrow.",
            "We is polluting our environment."
          ],
          answer: "We are polluting our environment.",
          hint: "Present Continuous সূত্র: Subject ('We') + 'are' + Verb-ing ('polluting') + Object!"
        },
        debatePrompt: {
          title: "ঢাকার মতো শহরের পরিবেশ রক্ষা: কোন পদক্ষেপে সবচেয়ে দ্রুত সুফল পাওয়া যাবে?",
          question: "নুসায়ের ও সামিনের এলাকার দূষণ কমাতে কোন কাজটি সবচেয়ে জরুরি?",
          optionA: {
            label: "নদীতে ও রাস্তায় বর্জ্য ফেলা বন্ধ করে ডাস্টবিন ব্যবহার",
            statLabel: "পানি ও মাটি সুরক্ষা",
            reason: "নর্দমার ও ঘরের ময়লা নদীতে না ফেললে বুড়িগঙ্গার পানি আবার পরিষ্কার ও দুর্গন্ধমুক্ত হবে।"
          },
          optionB: {
            label: "ধোঁয়া নিয়ন্ত্রণ ও অকারণে হর্ন না বাজানো",
            statLabel: "বায়ু ও শব্দ সুরক্ষা",
            reason: "ফিটনেসবিহীন কালো ধোঁয়া-গাড়ি ও বিকট হর্ন কমালে শিশুদের শ্বাসকষ্ট ও কানের ক্ষতি কমবে।"
          },
          teacherTip:
            "পানি, বায়ু, শব্দ ও মাটি—সব ধরনের দূষণই একে অন্যের সাথে জড়িত; তাই আমাদের সবাইকে সচেতন হতে হবে!"
        }
      },
      teacherNotes:
        "অধ্যায়ভিত্তিক ২০ নম্বরের ওয়ার্কশিট দিয়ে Present Continuous Tense দৃঢ় করুন।",
      quickTeachingSteps: [
        "ধাপ ১: কুইজ সমাধান করিয়ে ওয়ার্কশিট প্রদান করুন।"
      ]
    }
  ],
  worksheetCompanion: {
    schoolHeader: "প্রাথমিক পাঠশালা মডেল সরকারি প্রাথমিক বিদ্যালয়",
    examTitle: "অধ্যায়ভিত্তিক মূল্যায়ন ওয়ার্কশিট — Unit 15: Environment Pollution (NCTB 2026)",
    classGrade: "Class 4 (৪র্থ শ্রেণি)",
    subject: "English for Today",
    time: "৩০ মিনিট",
    marks: 20,
    sections: [
      {
        type: "fillBlanks",
        title: "Section A: Fill in the Blanks with Continuous Verbs & Story Facts (5 Marks)",
        instruction: "সঠিক শব্দ বসিয়ে শূন্যস্থান পূরণ করো (throwing, black, is, Buriganga, horns):",
        content: [
          "1. Nusair and Samin walk to school along the river ____________________.",
          "2. Dirty water from drains turns the river water ____________________ and foul-smelling.",
          "3. Black smoke ____________________ polluting the air.",
          "4. People are ____________________ trash and waste into the river.",
          "5. Loud vehicle ____________________ hurt their ears on busy roads."
        ]
      },
      {
        type: "matching",
        title: "Section B: Match Pollution Type with Its Main Cause (5 Marks)",
        instruction: "Column A-এর সাথে Column B-এর সঠিক মিল করো:",
        content: [
          { a: "1. Water Pollution", b: "a. Black smoke from vehicles & factories" },
          { a: "2. Air Pollution", b: "b. Opposite of Clean" },
          { a: "3. Sound Pollution", b: "c. Trash & drain water into rivers" },
          { a: "4. Dirty", b: "d. Opposite of Noisy" },
          { a: "5. Peaceful", b: "e. Loud horns and airplanes" }
        ]
      },
      {
        type: "trueFalse",
        title: "Section C: True or False (5 Marks)",
        instruction: "সঠিক হলে True এবং ভুল হলে False লেখো:",
        content: [
          "1. Nusair and Samin study at Armanitola Government Primary School. ( __________ )",
          "2. Clean air and water are vital for healthy living. ( __________ )",
          "3. Black smoke from buses helps us breathe better. ( __________ )",
          "4. Present Continuous Tense uses 'am/is/are + Verb-ing'. ( __________ )",
          "5. Nusair and Samin promised to keep their environment clean. ( __________ )"
        ]
      },
      {
        type: "shortQuestions",
        title: "Section D: Short Questions & Grammar Practice (5 Marks)",
        instruction: "নিচের প্রশ্নগুলোর উত্তর ইংরেজিতে লেখো:",
        content: [
          "1. Name the 4 types of environment pollution discussed in Unit 15.\n   Answer: ________________________________________________________________",
          "2. Change into Present Continuous: (a) Samin (write) a poster. (b) Cars (make) noise.\n   Answer: ________________________________________________________________",
          "3. Write two ways we can prevent water and air pollution.\n   Answer: ________________________________________________________________"
        ]
      }
    ]
  }
};

// =========================================================================
// UNIT 16: TALKING WITH A NEPALESE BOY (pp. 71–76 | TG Sessions 83–88)
// =========================================================================
export const C4_U16_TALKING_NEPALESE_BOY_DECK: SlideDeck = {
  id: "c4-u16-talking-nepalese-boy",
  grade: "Class 4 (৪র্থ শ্রেণি)",
  subject: "English for Today",
  unit: "Unit 16: Talking with a Nepalese Boy",
  lesson: "Activities 1.1–4.2: Zarin & Biraj Thapa Dialogue, Adjectives & Yes/No + Wh-Questions",
  topic: "Nepal (1,310 Mountains, Mt. Everest, Kathmandu, Dashain Festival), Adjectives & Question Formation (pp. 71–76)",
  category: "english",
  thumbnailEmoji: "🇳🇵 🏔️ 🗣️",
  totalSlides: 8,
  slides: [
    {
      id: 1,
      title: "Unit 16: Talking with a Nepalese Boy (Activity 1.1)",
      subtitle: "প্রতিবেশী দেশ নেপাল ভ্রমণ ও হিমালয়ের মানুষের সাথে পরিচয় (পৃষ্ঠা ৭১)",
      phase: "১. প্রাক-পাঠ ও ছবি পর্যবেক্ষণ (Warm-up • Session 83)",
      duration: "৪ মিনিট",
      themeColor: "from-sky-600 to-indigo-700",
      imageEmoji: "🇳🇵 🏔️ ✈️",
      sceneType: "campus",
      hasVisualStage: true,
      content: {
        englishText: [
          "Look at page 71: Towering snow-capped mountains, colourful temples, and a friendly conversation at an airport!",
          "Bangladesh's sister nation Nepal is known worldwide for the mighty Himalayas and warm hospitality.",
          "Today we will read Zarin's conversation with a Nepalese boy named Biraj Thapa — and learn Adjectives plus Yes/No & Wh-Questions!"
        ],
        banglaExplanation:
          "দক্ষিণ এশিয়ায় আমাদের সুন্দর প্রতিবেশী দেশ হলো **নেপাল**! আজ ইউনিট ১৬-এ বাংলাদেশি মেয়ে **জারিন** তার বাবা-মায়ের সাথে নেপালে ঘুরতে গিয়ে বিমানবন্দরে **বিরাজ থাপা (Biraj Thapa)** নামের একজন বন্ধুত্বপূর্ণ নেপালি ছেলের সাথে কথা বলে। আজ আমরা নেপালের ১,৩১০টি পর্বত, মাউন্ট এভারেস্ট, কাঠমান্ডু শহর ও দশাইন উৎসব সম্পর্কে জানব এবং শিখব **Adjectives** ও প্রশ্ন করার দুটি ধরন!",
        activityTask:
          "অন্য কোনো দেশে ভ্রমণ করে নতুন বন্ধু পেলে তুমি তার দেশ সম্পর্কে প্রথমে কী জানতে চাইবে?"
      },
      teacherNotes:
        "TG Session 83 অনুসারে নেপালের ছবি দেখিয়ে mountain, highest, Kathmandu, temple, festival, Dashain শব্দগুলো পরিচয় করান।",
      quickTeachingSteps: [
        "ধাপ ১: ছবিতে বরফে ঢাকা পর্বত ও মন্দির দেখিয়ে শিক্ষার্থীদের আগ্রহ জাগান।",
        "ধাপ ২: ভিনদেশী মানুষের সাথে কথা বলার বিনয়ী ভঙ্গি আলোচনা করুন।"
      ]
    },
    {
      id: 2,
      title: "1.1 Dialogue: Zarin Meets Biraj Thapa at the Airport",
      subtitle: "এভারেস্ট, কাঠমান্ডুর পুরোনো মন্দির ও ১৫ দিনের 'দশাইন' উৎসব নিয়ে সংলাপ (পৃষ্ঠা ৭১–৭২)",
      phase: "২. সংলাপ পঠন ও অভিনয় (Dialogue • Session 83–84)",
      duration: "৬ মিনিট",
      themeColor: "from-emerald-600 to-teal-700",
      imageEmoji: "✈️ 🏔️ 🪁",
      sceneType: "dialogue",
      hasVisualStage: true,
      content: {
        englishText: [
          "Zarin shares what her English teacher told her: Nepal is a beautiful country with 1,310 mountains!",
          "Biraj highlights Mount Everest (world's highest mountain), Kathmandu (capital with old and large temples), and Dashain (15-day vibrant festival of singing, dancing, feasting, flying kites, wearing tika on foreheads, and visiting family!)."
        ],
        banglaExplanation:
          "গত বছর জারিন বাবা-মায়ের সাথে নেপালে গিয়ে বিমানবন্দরে **বিরাজ থাপার** সাথে পরিচিত হয়। জারিন বলে, তার ইংরেজি শিক্ষক বলেছেন নেপালে **১,৩১০টি পর্বত** রয়েছে! বিরাজ আনন্দের সাথে জানায়—পৃথিবীর সর্বোচ্চ শৃঙ্গ **মাউন্ট এভারেস্ট** নেপালেই অবস্থিত; রাজধানী **কাঠমান্ডুতে** আছে বহু প্রাচীন ও বিশাল মন্দির; আর তার প্রিয় ১৫ দিনের উৎসব **দশাইন (Dashain)**-এ সবাই গান গায়, নাচে, ঘুড়ি ওড়ায়, কপালে টিকা (`tika`) পরে এবং আত্মীয়-বন্ধুদের বাসায় বেড়াতে যায়!",
        dialogue: [
          {
            speaker: "Biraj Thapa",
            team: "Nepalese Boy",
            text: "Hello! Welcome to Nepal! Are you visiting Nepal with your family?",
            avatar: "🧒"
          },
          {
            speaker: "Zarin",
            team: "Bangladeshi Girl",
            text: "Hi! Yes, I'm Zarin from Bangladesh. Where are you from?",
            avatar: "👧"
          },
          {
            speaker: "Biraj Thapa",
            team: "Nepalese Boy",
            text: "I'm Biraj Thapa from Kathmandu, our capital city known for many old and large temples!",
            avatar: "🧒"
          },
          {
            speaker: "Zarin",
            team: "Bangladeshi Girl",
            text: "My English teacher told us Nepal is a beautiful country with 1,310 mountains and Mount Everest!",
            avatar: "👧"
          },
          {
            speaker: "Biraj Thapa",
            team: "Nepalese Boy",
            text: "That's true! Foreign tourists climb Everest every year. And my favourite festival is Dashain — 15 days of singing, dancing, feasting, flying kites, and wearing tika!",
            avatar: "🧒"
          }
        ]
      },
      teacherNotes:
        "দুইজন শিক্ষার্থীকে সামনে ডেকে জারিন ও বিরাজ থাপার চরিত্রে সংলাপটি অভিনয় করান এবং Activity 2.2-এর 'Where did Zarin go?' প্রশ্নের উত্তর লিখতে দিন।",
      quickTeachingSteps: [
        "ধাপ ১: '1,310 mountains', 'Mount Everest', 'Kathmandu' এবং '15-day Dashain' সংখ্যা ও তথ্যগুলো দাগিয়ে নিন।",
        "ধাপ ২: জোড়ায় রোল-প্লে করান।"
      ]
    },
    {
      id: 3,
      title: "Key Vocabulary: Mountains, Temples & Dashain Culture",
      subtitle: "নেপাল ও ভ্রমণ বিষয়ক ৬টি মূল শব্দ ও সিলেবল (পৃষ্ঠা ৭২–৭৩)",
      phase: "৩. শব্দভাণ্ডার গঠন (Vocabulary • Session 84)",
      duration: "৫ মিনিট",
      themeColor: "from-amber-600 to-orange-700",
      imageEmoji: "🏔️ 🛕 🎉",
      sceneType: "reading",
      hasVisualStage: true,
      content: {
        englishText: [
          "Master the pronunciation, meaning, and examples of these 6 key words from Zarin & Biraj's dialogue."
        ],
        banglaExplanation:
          "নেপাল সংক্রান্ত গুরুত্বপূর্ণ ৬টি শব্দের সিলেবল ভেঙে পড়ে নাও।",
        vocabulary: [
          {
            word: "Mountain",
            syllables: ["moun", "tain"],
            phonetic: "/ˈmaʊntən/",
            meaning: "পর্বত / সুউচ্চ পাহাড়",
            partOfSpeech: "Noun",
            example: "Nepal has 1,310 mountains including Mount Everest.",
            icon: "🏔️"
          },
          {
            word: "Highest",
            syllables: ["high", "est"],
            phonetic: "/ˈhaɪɪst/",
            meaning: "সর্বোচ্চ / সবচেয়ে উঁচু",
            partOfSpeech: "Adjective (Superlative)",
            example: "Mount Everest is the highest mountain in the world.",
            icon: "🗻"
          },
          {
            word: "Foreign",
            syllables: ["for", "eign"],
            phonetic: "/ˈfɒrən/",
            meaning: "বিদেশি / ভিনদেশী",
            partOfSpeech: "Adjective",
            example: "Many foreign tourists visit Nepal every year.",
            icon: "🌍"
          },
          {
            word: "Temple",
            syllables: ["tem", "ple"],
            phonetic: "/ˈtempl/",
            meaning: "মন্দির (উপাসনালয়)",
            partOfSpeech: "Noun",
            example: "Kathmandu has many old and large temples.",
            icon: "🛕"
          },
          {
            word: "Festival",
            syllables: ["fes", "ti", "val"],
            phonetic: "/ˈfestɪvl/",
            meaning: "উৎসব / পার্বণ",
            partOfSpeech: "Noun",
            example: "Dashain is a vibrant 15-day festival in Nepal.",
            icon: "🎊"
          },
          {
            word: "Vibrant",
            syllables: ["vi", "brant"],
            phonetic: "/ˈvaɪbrənt/",
            meaning: "প্রাণবন্ত ও রঙিন",
            partOfSpeech: "Adjective",
            example: "People celebrate the vibrant festival with music and kites.",
            icon: "🪁"
          }
        ]
      },
      teacherNotes:
        "foreign (/ˈfɒrən/)-এ 'g' অনুচ্চারিত থাকে এবং বিপরীত শব্দ (beautiful↔ugly, highest↔lowest, foreign↔native/local) চর্চা করান।",
      quickTeachingSteps: [
        "ধাপ ১: ৬টি শব্দের সিলেবল ও বানান অনুশীলন করান।"
      ]
    },
    {
      id: 4,
      title: "Language Focus 1: Adjectives (Describing Words — Activity 3.1)",
      subtitle: "Noun বা Pronoun-এর দোষ, গুণ, অবস্থা বা সংখ্যা প্রকাশক শব্দ (পৃষ্ঠা ৭৪ | TG Session 85)",
      phase: "৪. ব্যাকরণ ১ — Adjectives (Grammar • Session 85)",
      duration: "৬ মিনিট",
      themeColor: "from-violet-600 to-purple-700",
      imageEmoji: "🎨 🏷️ 🏔️",
      sceneType: "grammar",
      hasVisualStage: true,
      content: {
        englishText: [
          "TG Session 85 Definition: An Adjective is a describing word! It usually describes a noun or pronoun (how something looks, feels, or how many).",
          "Textbook Examples: • 'Nepal is a BEAUTIFUL country.'  • 'HIGHEST mountain'  • 'OLD and LARGE temples'",
          "• 'FOREIGN tourists'  • 'FRIENDLY Nepalese boy'  • '1,310 mountains' / '15-day festival' (quantity/number adjectives!)"
        ],
        banglaExplanation:
          "যে শব্দ কোনো `Noun` বা `Pronoun`-এর গুণ, ধরন, আকার, রং বা সংখ্যা বর্ণনা করে তাকে **Adjective (বিশেষণ)** বলে! যেমন TG পৃষ্ঠা ১৬৩-এর উদাহরণ: `'Nepal is a beautiful country'`—এখানে `beautiful` শব্দটি `country`-কে বর্ণনা করছে, তাই `beautiful` হলো Adjective! তেমনি `old`, `large`, `highest`, `friendly`, `vibrant` ও `foreign` সবগুলো Adjective!",
        activityTask:
          "ভিজ্যুয়াল স্টেজের Adjective Highlighter-এ ক্লিক করে বাক্য থেকে Adjective + Noun জুটি চিহ্নিত করো!"
      },
      teacherNotes:
        "Activity 3.1.1-এর ওয়েব ডায়াগ্রামে মাঝখানে 'Adjective' লিখে চারপাশের খালি বৃত্তে সংলাপ থেকে বের করা Adjective-গুলো (beautiful, friendly, highest, old, large, vibrant, foreign) লিখতে দিন।",
      quickTeachingSteps: [
        "ধাপ ১: বোর্ডে 'beautiful temple', 'high mountain', '15 days' লিখে Noun ও Adjective আলাদা করে দেখান।"
      ]
    },
    {
      id: 5,
      title: "Language Focus 2: Yes/No Questions & Wh-Questions (Activity 4.1–4.2)",
      subtitle: "হ্যাঁ/না প্রশ্ন ('Is Nepal...?') বনাম সুনির্দিষ্ট তথ্য জানার Wh-প্রশ্ন (পৃষ্ঠা ৭৫–৭৬)",
      phase: "৫. ব্যাকরণ ২ — Question Formation (Session 86–87)",
      duration: "৭ মিনিট",
      themeColor: "from-blue-600 to-cyan-700",
      imageEmoji: "❓ ✅ 🔄",
      sceneType: "grammar",
      hasVisualStage: true,
      content: {
        englishText: [
          "1. Close-ended (Yes/No Questions): Start with Auxiliary Verb (Am/Is/Are/Do/Does/Did/Can).",
          "   TG p. 166 Model: Q: 'Is Nepal a beautiful country?' → R: 'Yes, Nepal is a beautiful country.' / 'Are you visiting Nepal?'",
          "2. Open-ended (Wh-Questions): Structure = Wh-word + Auxiliary Verb + Subject + Main Verb...?",
          "   TG p. 165 Structure: 'Where are you from?' • 'Where did Zarin go?' • 'What is the capital of Nepal?' • 'How many mountains are in Nepal?'"
        ],
        banglaExplanation:
          "ইংরেজিতে প্রশ্ন দুই প্রকার: (১) **Close-ended (Yes/No Question)** যা `Is, Are, Do, Did, Can` দিয়ে শুরু হয় এবং উত্তর হ্যাঁ/না দিয়ে শুরু হয় (যেমন TG মডেল: `'Is Nepal a beautiful country?' → 'Yes, Nepal is a beautiful country.'`); (২) **Open-ended (Wh-Question)** যা `What, Where, Who, When, How, How many` দিয়ে শুরু হয় এবং কাঠামো হলো: `Wh-word + Auxiliary Verb + Subject + Main Verb`!",
        activityTask:
          "ভিজ্যুয়াল স্টেজের Question Lab-এ উত্তর পড়ে সঠিক Yes/No বা Wh-প্রশ্ন তৈরি করো!"
      },
      teacherNotes:
        "TG Session 87 নির্দেশনা: শুধু 'Yes' বা 'No' বলে থামবে না—পূর্ণ বাক্যে উত্তর যোগ করবে ('Yes, Nepal is a beautiful country.')।",
      quickTeachingSteps: [
        "ধাপ ১: Wh-প্রশ্নের সূত্র: [Wh-word + Auxiliary + Subject + Main Verb] বোর্ডে ৩ উদাহরণে দেখান।",
        "ধাপ ২: Activity 4.2-এর উত্তরগুলোর বিপরীতে প্রশ্ন তৈরি অনুশীলন করান।"
      ]
    },
    {
      id: 6,
      title: "Sorting Game: Adjectives (Describing) vs Nouns (Naming)",
      subtitle: "সংলাপের Describing Words (Adjectives) এবং Naming Words (Nouns) আলাদা করো",
      phase: "৬. বাছাই খেলা (Sorting Game • Session 88)",
      duration: "৫ মিনিট",
      themeColor: "from-emerald-600 to-teal-700",
      imageEmoji: "⚖️ 🎨 🏷️",
      sceneType: "activity",
      content: {
        englishText: [
          "Sort each textbook word into Adjective (describes a noun) or Noun (names a person/place/thing)."
        ],
        banglaExplanation:
          "জারিন ও বিরাজের সংলাপ থেকে নেওয়া শব্দগুলো পড়ে ঠিক করো কোনটি গুণবাচক `Adjective` আর কোনটি নামবাচক `Noun`!",
        sortingGame: {
          instruction: "প্রতিটি শব্দ সঠিক ঝুড়িতে রাখো:",
          categories: {
            cat1: { id: "adj", label: "Adjective (বর্ণনামূলক শব্দ)", icon: "🎨", theme: "purple" },
            cat2: { id: "noun", label: "Noun (নামবাচক শব্দ)", icon: "🏷️", theme: "blue" }
          },
          items: [
            { id: "u16-s1", label: "beautiful (a beautiful country)", category: "adj", icon: "✨" },
            { id: "u16-s2", label: "Kathmandu (capital city of Nepal)", category: "noun", icon: "🏙️" },
            { id: "u16-s3", label: "highest (highest mountain)", category: "adj", icon: "🏔️" },
            { id: "u16-s4", label: "Dashain (15-day Nepalese festival)", category: "noun", icon: "🎊" },
            { id: "u16-s5", label: "old & large (old and large temples)", category: "adj", icon: "🛕" },
            { id: "u16-s6", label: "tourists (people who visit places)", category: "noun", icon: "🧳" }
          ]
        }
      },
      teacherNotes:
        "সবশেষে Adjectives এবং Nouns জুটি বানিয়ে (যেমন 'highest mountain', 'old temples') জোরে পড়ান।",
      quickTeachingSteps: [
        "ধাপ ১: ৬টি শব্দ সর্ট করিয়ে শিক্ষার্থীদের দিয়ে নতুন ২টি Adjective বলিয়ে নিন।"
      ]
    },
    {
      id: 7,
      title: "Punctuation Drill: Proper Nouns, Numbers & Questions",
      subtitle: "নেপাল, এভারেস্ট, দশাইন, ১,৩১০ সংখ্যা কমা ও প্রশ্নবোধক চিহ্ন চর্চা",
      phase: "৭. বিরামচিহ্ন অনুশীলন (Punctuation • Session 88)",
      duration: "৪ মিনিট",
      themeColor: "from-purple-600 to-indigo-700",
      imageEmoji: "✍️ 🇳🇵 ❓",
      sceneType: "grammar",
      content: {
        englishText: [
          "Capitalise Nepal, Mount Everest, Kathmandu, Biraj Thapa, Zarin, and Dashain; end Yes/No & Wh-questions with (?)."
        ],
        banglaExplanation:
          "উৎসব ও কাজের তালিকায় কমা (`,`), Yes/No বা Wh-প্রশ্নের শেষে `?` এবং বিবৃতিতে `.` বসাও।",
        punctuationDrill: {
          instruction: "শূন্যস্থানে সঠিক বিরামচিহ্নটি বেছে নাও:",
          challenges: [
            {
              id: "u16-p1",
              sentenceBefore: "Is Nepal a beautiful country",
              missingMark: "?",
              meaning: "হ্যাঁ/না প্রশ্ন 'Is Nepal...' এর শেষে Question Mark (?) বসে।",
              options: ["?", "."]
            },
            {
              id: "u16-p2",
              sentenceBefore: "Dashain has singing",
              missingMark: ",",
              sentenceAfter: "dancing, feasting and flying kites.",
              meaning: "উৎসবের একাধিক কাজ আলাদা করতে কমা (,) বসে।",
              options: [",", "?"]
            },
            {
              id: "u16-p3",
              sentenceBefore: "Yes",
              missingMark: ",",
              sentenceAfter: "Nepal is famous for high mountains.",
              meaning: "উত্তরের শুরুতে 'Yes' বা 'No'-এর ঠিক পর কমা (,) বসে।",
              options: [",", "!"]
            }
          ]
        }
      },
      teacherNotes:
        "'Yes,' বা 'No,'-এর পর যে সব সময় কমা বসে তা লাল কালি দিয়ে বোর্ডে দেখিয়ে দিন।",
      quickTeachingSteps: [
        "ধাপ ১: ৩টি চ্যালেঞ্জ সমাধান করান।"
      ]
    },
    {
      id: 8,
      title: "Unit 16 Quiz & Cultural Curiosity Reflection",
      subtitle: "ইউনিট ১৬ মূল্যায়ন ও ভিনদেশের সংস্কৃতি জানার আনন্দ",
      phase: "৮. মূল্যায়ন ও সমাপনী (Assessment • Session 88)",
      duration: "৪ মিনিট",
      themeColor: "from-slate-700 to-sky-900",
      imageEmoji: "🏆 🇳🇵 🪁",
      sceneType: "activity",
      content: {
        englishText: [
          "Excellent! Verify Zarin & Biraj Thapa's facts and test your skill with Adjectives and Questions."
        ],
        banglaExplanation:
          "প্রতিবেশী দেশের উৎসব, খাবার ও প্রকৃতি জানলে বিশ্ব সম্পর্কে আমাদের দৃষ্টি প্রসারিত হয় এবং আন্তঃসাংস্কৃতিক বন্ধুত্ব বাড়ে!",
        quiz: {
          question: "According to Biraj Thapa in Unit 16, how long does the vibrant Dashain festival last in Nepal?",
          options: [
            "3 days",
            "7 days",
            "15 days",
            "30 days"
          ],
          answer: "15 days",
          hint: "পৃষ্ঠা ৭১-৭২-এর সংলাপ মনে করো: 'Dashain is a vibrant 15-day festival of singing, dancing, feasting, flying kites, and wearing tika!'"
        },
        debatePrompt: {
          title: "সাংস্কৃতিক বিনিময়: নতুন দেশের কোন বিষয়টি জানতে সবচেয়ে ভালো লাগে?",
          question: "বিরাজ থাপার মতো বিদেশি বন্ধুর কাছ থেকে কোন বিষয়টি শুনে তুমি সবচেয়ে আনন্দ পেলে?",
          optionA: {
            label: "সে দেশের উৎসব ও আনন্দ-আয়োজন (যেমন: Dashain-এ ঘুড়ি ওড়ানো)",
            statLabel: "মানুষ ও সংস্কৃতি",
            reason: "আমরা বাংলাদেশেও সাকরাইন বা বর্ষবরণে ঘুড়ি ওড়াই—তাই উৎসবের মিল খুঁজে পেতে খুব ভালো লাগে!"
          },
          optionB: {
            label: "সে দেশের প্রাকৃতিক বিস্ময় ও শহর (যেমন: এভারেস্ট ও কাঠমান্ডু)",
            statLabel: "ভৌগোলিক বিস্ময়",
            reason: "১,৩১০টি পর্বত ও পৃথিবীর সর্বোচ্চ শৃঙ্গ এভারেস্ট সম্পর্কে জানা দারুণ রোমাঞ্চকর।"
          },
          teacherTip:
            "দুটিই একটি দেশকে চেনার সেরা চাবিকাঠি—প্রকৃতি আর মানুষের উৎসব একসাথে মিলেই একটি জাতির পরিচয় গড়ে!"
        }
      },
      teacherNotes:
        "অধ্যায়ভিত্তিক ২০ নম্বরের ওয়ার্কশিটে Adjective বাছাই ও Yes/No + Wh-প্রশ্ন চর্চা করান।",
      quickTeachingSteps: [
        "ধাপ ১: কুইজ শেষ করে ওয়ার্কশিট দিন।"
      ]
    }
  ],
  worksheetCompanion: {
    schoolHeader: "প্রাথমিক পাঠশালা মডেল সরকারি প্রাথমিক বিদ্যালয়",
    examTitle: "অধ্যায়ভিত্তিক মূল্যায়ন ওয়ার্কশিট — Unit 16: Talking with a Nepalese Boy (NCTB 2026)",
    classGrade: "Class 4 (৪র্থ শ্রেণি)",
    subject: "English for Today",
    time: "৩০ মিনিট",
    marks: 20,
    sections: [
      {
        type: "fillBlanks",
        title: "Section A: Fill in the Blanks with Nepal Facts & Adjectives (5 Marks)",
        instruction: "সঠিক শব্দ বসিয়ে শূন্যস্থান পূরণ করো (1,310, Dashain, beautiful, Kathmandu, highest):",
        content: [
          "1. Biraj Thapa told Zarin that ____________________ is the capital city of Nepal.",
          "2. Nepal has ____________________ mountains according to Zarin's English teacher.",
          "3. Mount Everest is the ____________________ mountain in the world.",
          "4. Nepal is a ____________________ country. (Adjective)",
          "5. ____________________ is a vibrant 15-day festival celebrated in Nepal."
        ]
      },
      {
        type: "matching",
        title: "Section B: Match Answers with Proper Question Types (5 Marks)",
        instruction: "Column A-এর শব্দের সাথে Column B-এর সঠিক মিল করো:",
        content: [
          { a: "1. Where did Zarin meet Biraj?", b: "a. Yes, Nepal is a beautiful country." },
          { a: "2. Is Nepal a beautiful country?", b: "b. 15 days of flying kites, singing & tika" },
          { a: "3. Kathmandu", b: "c. At the airport in Nepal" },
          { a: "4. Opposite of 'Highest'", b: "d. Famous for old and large temples" },
          { a: "5. Dashain festival", b: "e. Lowest" }
        ]
      },
      {
        type: "trueFalse",
        title: "Section C: True or False (5 Marks)",
        instruction: "সঠিক হলে True এবং ভুল হলে False লেখো:",
        content: [
          "1. Zarin met Biraj Thapa inside a train in Dhaka. ( __________ )",
          "2. During Dashain, people fly kites and wear tika on their foreheads. ( __________ )",
          "3. An adjective is a describing word that usually describes a noun or pronoun. ( __________ )",
          "4. 'Old' and 'large' in 'old and large temples' are verbs. ( __________ )",
          "5. Wh-questions follow the order: Wh-word + auxiliary verb + subject + main verb. ( __________ )"
        ]
      },
      {
        type: "shortQuestions",
        title: "Section D: Short Questions & Making Questions (5 Marks)",
        instruction: "নিচের প্রশ্নগুলোর উত্তর ইংরেজিতে লেখো:",
        content: [
          "1. Name three activities people enjoy during the Dashain festival.\n   Answer: ________________________________________________________________",
          "2. Underline the Adjectives: 'Nepal is a beautiful country with old temples and friendly people.'\n   Answer: ________________________________________________________________",
          "3. Change into one Yes/No question and one Wh-question: 'Biraj lives in Kathmandu.'\n   Answer: ________________________________________________________________"
        ]
      }
    ]
  }
};

// =========================================================================
// UNIT 17: THE LAND OF MOUNTAINS (pp. 77–81 | TG Sessions 89–93)
// =========================================================================
export const C4_U17_LAND_OF_MOUNTAINS_DECK: SlideDeck = {
  id: "c4-u17-land-of-mountains",
  grade: "Class 4 (৪র্থ শ্রেণি)",
  subject: "English for Today",
  unit: "Unit 17: The Land of Mountains",
  lesson: "Activities 1.1–4.2: Nepal Wonders, Hillary & Tenzing (1953), Capitalisation & Bangladesh Spots",
  topic: "Everest/Annapurna/Manaslu/Daulagiri, Phewa Lake Pokhara, Chitwan, Capitalisation & Ahsan Manzil/Cox's Bazar (pp. 77–81)",
  category: "english",
  thumbnailEmoji: "⛰️ 🚤 🐅",
  totalSlides: 8,
  slides: [
    {
      id: 1,
      title: "Unit 17: The Land of Mountains (Activity 1.1)",
      subtitle: "পর্বতের দেশ নেপালের প্রাকৃতিক বৈচিত্র্য — পর্বত, হ্রদ ও অভয়ারণ্য (পৃষ্ঠা ৭৭)",
      phase: "১. প্রাক-পাঠ ও ছবি পর্যবেক্ষণ (Warm-up • Session 89)",
      duration: "৪ মিনিট",
      themeColor: "from-sky-700 to-cyan-800",
      imageEmoji: "⛰️ 🏞️ 🌲",
      sceneType: "campus",
      hasVisualStage: true,
      content: {
        englishText: [
          "Why is Nepal called 'The Land of Mountains'? Look at page 77: Snowy peaks, green hills, mirror-clear lakes, dense forests, and ancient temples!",
          "Today we will explore Nepal's famous peaks (Everest, Annapurna, Manaslu, Daulagiri), Phewa Lake in Pokhara, and Chitwan National Park!",
          "We will also master Capitalisation & Punctuation rules and write about Bangladesh's finest tourist spots!"
        ],
        banglaExplanation:
          "ইউনিট ১৭ হলো নেপাল ভ্রমণের দ্বিতীয় ও বিস্তারিত পর্ব! বহু সুউচ্চ পর্বতমালা থাকায় নেপালকে বলা হয় **'The Land of Mountains'**। আজ আমরা জানব ১৯৫৩ সালে প্রথম এভারেস্ট জয়ী দুই বীরের নাম, পোখারার সুন্দর **ফেওয়া হ্রদ (Phewa Lake)** ও **চিতওয়ান ন্যাশনাল পার্কের** প্রাণীদের কথা; আর শিখব বড় হাতের অক্ষর (`Capitalisation`) ও বিরামচিহ্নের সঠিক ব্যবহার সহ বাংলাদেশের ৫টি দর্শনীয় স্থানের বিবরণ!",
        activityTask:
          "বলো দেখি: পৃথিবীর সর্বোচ্চ পর্বতশৃঙ্গের নাম কী এবং কে কে প্রথম এর চূড়ায় উঠেছিলেন?"
      },
      teacherNotes:
        "TG Session 89 অনুযায়ী mountains, hills, lakes ও forests শব্দগুলোর দৃশ্যমান উদাহরণ দেখিয়ে পাঠ শুরু করুন।",
      quickTeachingSteps: [
        "ধাপ ১: পৃষ্ঠা ৭৭-এর ছবি দেখিয়ে প্রশ্ন করুন কেন নেপালকে 'পর্বতের দেশ' বলা হয়।",
        "ধাপ ২: বাংলাদেশের উঁচু পাহাড় বা দর্শনীয় স্থানের কথাও মনে করিয়ে দিন।"
      ]
    },
    {
      id: 2,
      title: "1.2 Reading: Everest (1953), Phewa Lake & Chitwan Park",
      subtitle: "এভারেস্ট, অন্নপূর্ণা, মানাসলু, ধৌলাগিরি, পোখারার হ্রদ এবং চিতওয়ানের বন্যপ্রাণী (পৃষ্ঠা ৭৭–৭৮)",
      phase: "২. পাঠ্যাংশ পঠন (Reading • Session 89)",
      duration: "৭ মিনিট",
      themeColor: "from-emerald-700 to-teal-800",
      imageEmoji: "🏔️ 🚤 🦏",
      sceneType: "reading",
      hasVisualStage: true,
      content: {
        englishText: [
          "Nepal is a land of beauty filled with mountains, hills, lakes, forests, and colourful temples. It is famous for high mountains such as Mount Everest, Mount Annapurna, Mount Manaslu, and Mount Daulagiri.",
          "Sir Edmund Hillary and Tenzing Norgay were the first climbers to reach the summit of Mount Everest in 1953.",
          "Beyond its peaks, Pokhara offers Phewa Lake, where tourists enjoy boat rides and see the reflection of mountains in clear water.",
          "In Chitwan National Park, visitors spot elephants, rhinos, tigers, and colourful birds. In Kathmandu, people admire old buildings, palaces, music, dances, and joyful festival foods."
        ],
        banglaExplanation:
          "নেপালে রয়েছে মাউন্ট এভারেস্ট, অন্নপূর্ণা, মানাসলু ও ধৌলাগিরির (`Daulagiri`) মতো সুউচ্চ পর্বতমালা! **১৯৫৩ সালে Sir Edmund Hillary এবং Tenzing Norgay** প্রথম এভারেস্টের চূড়ায় (`summit`) ওঠেন। পর্বতের পাশাপাশি **পোখারার ফেওয়া হ্রদে (`Phewa Lake`)** পর্যটকেরা নৌকায় চড়ে স্বচ্ছ জলে পাহাড়ের প্রতিফলন (`reflection`) দেখেন; **চিতওয়ান ন্যাশনাল পার্কে** দেখা যায় হাতি, গন্ডার (`rhinos`), বাঘ ও রঙিন পাখি! আর কাঠমান্ডুতে প্রাচীন প্রাসাদ, গান, নাচ ও উৎসবের খাবার মন জয় করে।",
        activityTask:
          "ভিজ্যুয়াল স্টেজের Nepal Expedition Atlas-এ প্রতিটি স্থান (Everest, Pokhara, Chitwan, Kathmandu) ক্লিক করে দেখো!"
      },
      teacherNotes:
        "১৯৫৩ সাল এবং Sir Edmund Hillary ও Tenzing Norgay — এই ঐতিহাসিক তথ্যগুলো ও ৪টি পর্বতের নাম স্পষ্ট করে পড়িয়ে নিন।",
      quickTeachingSteps: [
        "ধাপ ১: ২ বার পাঠ্যাংশ পড়িয়ে Activity 2.1 ও 2.2-এর প্রশ্নোত্তর যাচাই করান।",
        "ধাপ ২: 'reflection' (প্রতিফলন) শব্দটির অর্থ জানাতে পানিতে আয়না/পাহাড়ের ছবির উদাহরণ দিন।"
      ]
    },
    {
      id: 3,
      title: "Key Vocabulary: Climbers, Summit, Reflection & Parks",
      subtitle: "পর্বতারোহণ ও ভ্রমণ বিষয়ক ৬টি গুরুত্বপূর্ণ শব্দ (পৃষ্ঠা ৭৭–৭৮)",
      phase: "৩. শব্দভাণ্ডার গঠন (Vocabulary • Session 89 & 93)",
      duration: "৫ মিনিট",
      themeColor: "from-amber-600 to-orange-700",
      imageEmoji: "🧗 📖 🦏",
      sceneType: "reading",
      hasVisualStage: true,
      content: {
        englishText: [
          "Learn pronunciation, syllables, and sentence usage of these 6 key words from Unit 17."
        ],
        banglaExplanation:
          "পর্বত, হ্রদ ও প্রাসাদ বর্ণনার ৬টি মূল শব্দ সিলেবল ভেঙে জেনে নাও।",
        vocabulary: [
          {
            word: "Climbers",
            syllables: ["climb", "ers"],
            phonetic: "/ˈklaɪməz/",
            meaning: "পর্বতারোহী (যারা পাহাড়ে ওঠেন)",
            partOfSpeech: "Noun (Plural)",
            example: "Hillary and Tenzing were the first climbers on Everest.",
            icon: "🧗"
          },
          {
            word: "Summit",
            syllables: ["sum", "mit"],
            phonetic: "/ˈsʌmɪt/",
            meaning: "পর্বতের সর্বোচ্চ চূড়া / শিখর",
            partOfSpeech: "Noun",
            example: "They reached the summit of Mount Everest in 1953.",
            icon: "🏔️"
          },
          {
            word: "Reflection",
            syllables: ["re", "flec", "tion"],
            phonetic: "/rɪˈflekʃn/",
            meaning: "প্রতিবিম্ব / প্রতিফলন",
            partOfSpeech: "Noun",
            example: "Tourists see the reflection of mountains in Phewa Lake.",
            icon: "🪞"
          },
          {
            word: "Rhinos",
            syllables: ["rhi", "nos"],
            phonetic: "/ˈraɪnəʊz/",
            meaning: "গন্ডার (Rhinoceros-এর সংক্ষিপ্ত বহুবচন)",
            partOfSpeech: "Noun (Plural)",
            example: "Chitwan National Park has elephants, rhinos, and tigers.",
            icon: "🦏"
          },
          {
            word: "Palaces",
            syllables: ["pal", "ac", "es"],
            phonetic: "/ˈpælɪsɪz/",
            meaning: "রাজপ্রাসাদ বা বিশাল ঐতিহাসিক ভবন",
            partOfSpeech: "Noun (Plural)",
            example: "Kathmandu is full of old buildings and palaces.",
            icon: "🏰"
          },
          {
            word: "Famous",
            syllables: ["fa", "mous"],
            phonetic: "/ˈfeɪməs/",
            meaning: "বিখ্যাত / সুপরিচিত",
            partOfSpeech: "Adjective",
            example: "Cox's Bazar is a famous tourist spot in Bangladesh.",
            icon: "⭐"
          }
        ]
      },
      teacherNotes:
        "climbers-এ শেষের 'b' অনুচ্চারিত থাকে (/ˈklaɪməz/) — তা উচ্চারণে ঠিক করে দিন।",
      quickTeachingSteps: [
        "ধাপ ১: ৬টি শব্দের সিলেবল ভেঙে পড়ান।"
      ]
    },
    {
      id: 4,
      title: "Language Focus: Capitalisation & Punctuation Rules (Activity 3.1)",
      subtitle: "বড় অক্ষরের নিয়ম এবং ফুলস্টপ (.), কমা (,) ও প্রশ্নচিহ্ন (?) ব্যবহার (পৃষ্ঠা ৭৯)",
      phase: "৪. ব্যাকরণ — Capital Letters & Punctuation (Session 90)",
      duration: "৬ মিনিট",
      themeColor: "from-violet-600 to-indigo-700",
      imageEmoji: "🔠 ✍️ ❓",
      sceneType: "grammar",
      hasVisualStage: true,
      content: {
        englishText: [
          "TG Session 90 Capitalisation Rules:",
          "1. First word of every sentence ('Nepal is the land of mountains.')  •  2. Pronoun 'I' alone.",
          "3. Proper Nouns: Names of people (Edmund Hillary, Udoy), countries/cities (Nepal, Bangladesh, Dhaka, Pokhara), mountains/lakes (Mount Everest, Phewa Lake), months & days!",
          "Punctuation Marks: Full stop (.) ends a statement • Comma (,) separates items in a list • Question mark (?) ends a question."
        ],
        banglaExplanation:
          "শিক্ষক সহায়িকা (Session 90) অনুযায়ী কখন **Capital Letter** বসে: (১) প্রতিটি নতুন বাক্যের প্রথম অক্ষরে, (২) একা বসলে `'I'`, (৩) মানুষ, দেশ, শহর, পাহাড়, নদী, হ্রদ, মাস ও বারের নামের প্রথম অক্ষরে (`Nepal, Dhaka, Mount Everest, Phewa Lake, Monday, May`)! আর বাক্যের সমাপ্তিতে (`.`), তালিকার মাঝে (`,`) এবং প্রশ্ন করলে (`?`) বসে।",
        activityTask:
          "ভিজ্যুয়াল স্টেজের Capitalisation & Punctuation Fixer-এ ভুল ছোট হাতের বাক্যগুলো ঠিক করো!"
      },
      teacherNotes:
        "Activity 3.1.1-এর ছোট হাতের বাক্যগুলো বোর্ডে লিখে শিক্ষার্থীদের দিয়ে সঠিক Capital Letters ও বিরামচিহ্ন বসাতে বলুন।",
      quickTeachingSteps: [
        "ধাপ ১: 'Nepal is the land of mountains.' বাক্যে Capital 'N' ও শেষে '.' দেখিয়ে দিন।"
      ]
    },
    {
      id: 5,
      title: "Guided Writing: Famous Tourist Spots of Bangladesh (Activity 4.1–4.2)",
      subtitle: "বাংলাদেশের ৫টি বিখ্যাত ভ্রমণস্থান নিয়ে সঠিক নিয়মে অনুচ্ছেদ রচনা (পৃষ্ঠা ৮০–৮১)",
      phase: "৫. বাংলাদেশ পর্যটন গ্যালারি (Writing Workshop • Session 91–92)",
      duration: "৬ মিনিট",
      themeColor: "from-teal-600 to-emerald-700",
      imageEmoji: "🇧🇩 🏰 🏖️",
      sceneType: "activity",
      hasVisualStage: true,
      content: {
        englishText: [
          "Activity 4.1 & TG Session 91–92 Model Places in Bangladesh (Write 2 sentences each using Capital Letters & Punctuation):",
          "1. Ahsan Manzil (Dhaka): Old pink palace beside river Buriganga; rich in history.",
          "2. Cox's Bazar: World's longest unbroken sandy sea beach!  •  3. The Sundarbans: World's largest mangrove forest, home of Royal Bengal Tiger.",
          "4. Bandarban: Lush green hills, waterfalls, and Nilgiri/Keokradong.  •  5. Shat Gambuj Mosque (Bagerhat): Historic 60-dome (actually 77-dome) mosque built by Khan Jahan Ali."
        ],
        banglaExplanation:
          "নেপালের দর্শনীয় স্থানের পাশাপাশি আমাদের প্রিয় বাংলাদেশেও রয়েছে অসাধারণ সব পর্যটন কেন্দ্র! পৃষ্ঠা ৮০–৮১ অনুযায়ী **আহসান মঞ্জিল, কক্সবাজার, সুন্দরবন, বান্দরবান এবং ষাটগম্বুজ মসজিদ** সম্পর্কে `Capital Letter` ও বিরামচিহ্ন ঠিক রেখে দুটি করে সুন্দর ইংরেজি বাক্য এবং একটি মাইন্ড ম্যাপ রচনা লেখো!",
        activityTask:
          "ইন্টারেক্টিভ স্টেজে বাংলাদেশের ৫টি স্থানের কার্ড ক্লিক করে ২টি করে আদর্শ ইংরেজি বাক্য পড়ো!"
      },
      teacherNotes:
        "TG Session 91: Cox's Bazar (Apostrophe দেখান!), the Sundarbans এবং Ahsan Manzil প্রতিটি স্থানের নামের Capital অক্ষর যাচাই করুন।",
      quickTeachingSteps: [
        "ধাপ ১: ৪টি দলে ৪টি স্থানের (Cox's Bazar, the Sundarbans, Bandarban, Shat Gambuj Mosque) ২ বাক্য করে লিখিয়ে নিন।"
      ]
    },
    {
      id: 6,
      title: "Sorting Game: Mountain Wonders of Nepal vs Tourist Spots of Bangladesh",
      subtitle: "নেপালের দর্শনীয় স্থান বনাম বাংলাদেশের ঐতিহাসিক ও প্রাকৃতিক দর্শনীয় স্থান বাছাই করো",
      phase: "৬. বাছাই খেলা (Sorting Game • Session 93)",
      duration: "৫ মিনিট",
      themeColor: "from-sky-600 to-indigo-700",
      imageEmoji: "🇳🇵 ⚖️ 🇧🇩",
      sceneType: "activity",
      content: {
        englishText: [
          "Classify each famous landmark into Nepal (Unit 17 Reading) or Bangladesh (Activity 4.1 Writing)."
        ],
        banglaExplanation:
          "প্রতিটি বিখ্যাত পর্যটন কেন্দ্র পড়ে ঠিক করো এটি কোন দেশে (`Nepal` নাকি `Bangladesh`) অবস্থিত!",
        sortingGame: {
          instruction: "প্রতিটি স্থান সঠিক দেশের ঝুড়িতে রাখো:",
          categories: {
            cat1: { id: "nepal", label: "Nepal (পর্বতের দেশ নেপাল)", icon: "🇳🇵", theme: "purple" },
            cat2: { id: "bd", label: "Bangladesh (সবুজ বাংলাদেশ)", icon: "🇧🇩", theme: "emerald" }
          },
          items: [
            { id: "u17-s1", label: "Phewa Lake in Pokhara", category: "nepal", icon: "🚤" },
            { id: "u17-s2", label: "Ahsan Manzil & Shat Gambuj Mosque", category: "bd", icon: "🕌" },
            { id: "u17-s3", label: "Mount Everest, Annapurna & Daulagiri", category: "nepal", icon: "🏔️" },
            { id: "u17-s4", label: "Cox's Bazar & The Sundarbans", category: "bd", icon: "🐅" },
            { id: "u17-s5", label: "Chitwan National Park (Rhinos & Elephants)", category: "nepal", icon: "🦏" },
            { id: "u17-s6", label: "Green hills of Bandarban", category: "bd", icon: "⛰️" }
          ]
        }
      },
      teacherNotes:
        "সব সর্ট শেষে প্রতিটি স্থানের নামের প্রথম অক্ষর যে বড় হাতে লিখতে হয় তা নিশ্চিত করুন।",
      quickTeachingSteps: [
        "ধাপ ১: ৬টি স্থান সর্ট করান।"
      ]
    },
    {
      id: 7,
      title: "Punctuation Drill: Lists of Mountains, Animals & Cox's Bazar",
      subtitle: "পর্বতের নাম, চিতওয়ানের প্রাণী ও কক্সবাজার বানানে সঠিক বিরামচিহ্ন",
      phase: "৭. বিরামচিহ্ন অনুশীলন (Punctuation • Session 93)",
      duration: "৪ মিনিট",
      themeColor: "from-purple-600 to-indigo-700",
      imageEmoji: "✍️ ⛰️ ✨",
      sceneType: "grammar",
      content: {
        englishText: [
          "Remember apostrophe in Cox's Bazar, commas inside lists of mountains/animals, and question/full stop endings."
        ],
        banglaExplanation:
          "একটানা একাধিক পর্বত বা প্রাণীর নামের মাঝে কমা (`,`) এবং `Cox's Bazar` লিখতে `x` ও `s`-এর মাঝে Apostrophe (`'`) বসাও!",
        punctuationDrill: {
          instruction: "শূন্যস্থানে সঠিক বিরামচিহ্নটি বেছে নাও:",
          challenges: [
            {
              id: "u17-p1",
              sentenceBefore: "Chitwan National Park has elephants",
              missingMark: ",",
              sentenceAfter: "rhinos, tigers and birds.",
              meaning: "একাধিক প্রাণীর তালিকা আলাদা করতে কমা (,) বসে।",
              options: [",", "."]
            },
            {
              id: "u17-p2",
              sentenceBefore: "Cox",
              missingMark: "'",
              sentenceAfter: "s Bazar is my favourite tourist spot in Bangladesh.",
              meaning: "'Cox's Bazar' নামটিতে x ও s-এর মাঝে Apostrophe (') বসে।",
              options: ["'", ","]
            },
            {
              id: "u17-p3",
              sentenceBefore: "Who first reached the summit of Mount Everest in 1953",
              missingMark: "?",
              meaning: "সত্য ও ঐতিহাসিক প্রশ্ন জিজ্ঞাসায় শেষে Question Mark (?) বসে।",
              options: ["?", "."]
            }
          ]
        }
      },
      teacherNotes:
        "Sir Edmund Hillary এবং Tenzing Norgay নাম দুটির সঠিক বানান ও প্রথম অক্ষরের Capitalisation যাচাই করুন।",
      quickTeachingSteps: [
        "ধাপ ১: ৩টি চ্যালেঞ্জ সমাধান করান।"
      ]
    },
    {
      id: 8,
      title: "Unit 17 Quiz & Heritage Pride Reflection",
      subtitle: "ইউনিট ১৭ মূল্যায়ন এবং দেশি-বিদেশি ঐতিহ্যের প্রতি সম্মান",
      phase: "৮. মূল্যায়ন ও সমাপনী (Assessment • Session 93)",
      duration: "৪ মিনিট",
      themeColor: "from-slate-700 to-cyan-900",
      imageEmoji: "🏆 ⛰️ 🇧🇩",
      sceneType: "activity",
      content: {
        englishText: [
          "Superb work! Check your facts about Nepal, Everest 1953, and Bangladeshi landmarks."
        ],
        banglaExplanation:
          "নেপাল এবং বাংলাদেশ উভয় দেশই অপূর্ব প্রাকৃতিক ও ঐতিহাসিক সৌন্দর্যে সমৃদ্ধ। নিচের কুইজটি উত্তর দাও!",
        quiz: {
          question: "In which year did Sir Edmund Hillary and Tenzing Norgay first reach the summit of Mount Everest?",
          options: [
            "1947",
            "1953",
            "1971",
            "1998"
          ],
          answer: "1953",
          hint: "পাঠ্যাংশের ২য় বাক্যটি মনে করো: 'Sir Edmund Hillary and Tenzing Norgay were the first climbers to reach the summit of Mount Everest in 1953.'"
        },
        debatePrompt: {
          title: "আমাদের বাংলাদেশের সেরা প্রিয় ভ্রমণস্থান: পাহাড়-সাগর নাকি ঐতিহাসিক স্থান?",
          question: "Activity 4.2 রচনায় তুমি প্রথম ছুটি পেলে কোন জায়গাটি দেখতে বেশি ভালোবাসবে?",
          optionA: {
            label: "প্রাকৃতিক বিস্ময় — কক্সবাজার, সুন্দরবন বা বান্দরবান",
            statLabel: "প্রকৃতি ও অ্যাডভেঞ্চার",
            reason: "বিস্তীর্ণ সমুদ্রসৈকত, ম্যানগ্রোভ বন বা সবুজ পাহাড় আমাদের প্রকৃতির বিশালতা অনুভব করায়।"
          },
          optionB: {
            label: "ঐতিহাসিক নিদর্শন — আহসান মঞ্জিল বা ষাটগম্বুজ মসজিদ",
            statLabel: "ইতিহাস ও স্থাপত্য",
            reason: "প্রাচীন প্রাসাদ ও ঐতিহাসিক স্থাপনা দেখলে আমাদের দেশের গৌরবময় ইতিহাস জীবন্ত হয়ে ওঠে।"
          },
          teacherTip:
            "Activity 4.2 অনুযায়ী নিজের প্রিয় ভ্রমণস্থানের ওপর ৬–৮ লাইনের একটি সুন্দর Mind Map Composition খাতায় লিখতে ভুলবে না!"
        }
      },
      teacherNotes:
        "অধ্যায়ভিত্তিক ২০ নম্বরের ওয়ার্কশিটে বাংলাদেশের পর্যটন স্থানের ২টি করে বাক্য লেখার অংশটি পরীক্ষা করুন।",
      quickTeachingSteps: [
        "ধাপ ১: কুইজ সমাধান করে ওয়ার্কশিট দিন।"
      ]
    }
  ],
  worksheetCompanion: {
    schoolHeader: "প্রাথমিক পাঠশালা মডেল সরকারি প্রাথমিক বিদ্যালয়",
    examTitle: "অধ্যায়ভিত্তিক মূল্যায়ন ওয়ার্কশিট — Unit 17: The Land of Mountains (NCTB 2026)",
    classGrade: "Class 4 (৪র্থ শ্রেণি)",
    subject: "English for Today",
    time: "৩০ মিনিট",
    marks: 20,
    sections: [
      {
        type: "fillBlanks",
        title: "Section A: Fill in the Blanks with Nepal Facts (5 Marks)",
        instruction: "সঠিক শব্দ বসিয়ে শূন্যস্থান পূরণ করো (Chitwan, 1953, Phewa, Tenzing, Daulagiri):",
        content: [
          "1. Mount Everest, Annapurna, Manaslu, and ____________________ are famous mountains in Nepal.",
          "2. Sir Edmund Hillary and ____________________ Norgay reached Everest's summit first.",
          "3. They climbed Mount Everest in the year ____________________.",
          "4. In Pokhara, tourists enjoy boat rides on ____________________ Lake.",
          "5. Visitors see elephants, rhinos, and tigers in ____________________ National Park."
        ]
      },
      {
        type: "matching",
        title: "Section B: Match Tourist Spots with Cities / Highlights (5 Marks)",
        instruction: "Column A-এর সাথে Column B-এর সঠিক মিল করো:",
        content: [
          { a: "1. Pokhara", b: "a. Longest sea beach in Bangladesh" },
          { a: "2. Chitwan National Park", b: "b. 60-dome historic mosque in Bagerhat" },
          { a: "3. Cox's Bazar", b: "c. Boat rides & mountain reflection on Phewa Lake" },
          { a: "4. The Sundarbans", b: "d. Elephants, rhinos, tigers & birds in Nepal" },
          { a: "5. Shat Gambuj Mosque", b: "e. Largest mangrove forest in Bangladesh" }
        ]
      },
      {
        type: "trueFalse",
        title: "Section C: True or False (5 Marks)",
        instruction: "সঠিক হলে True এবং ভুল হলে False লেখো:",
        content: [
          "1. Nepal is called 'The Land of Deserts'. ( __________ )",
          "2. Tourists can see the reflection of mountains in clear water of Phewa Lake. ( __________ )",
          "3. Sentences and names of countries always begin with a capital letter. ( __________ )",
          "4. 'Famous' and 'Unknown' are opposite words. ( __________ )",
          "5. Ahsan Manzil is a famous tourist spot in Pokhara. ( __________ )"
        ]
      },
      {
        type: "shortQuestions",
        title: "Section D: Short Questions & Punctuation Fix (5 Marks)",
        instruction: "নিচের প্রশ্নগুলোর উত্তর ও বিরামচিহ্ন শুদ্ধ করে ইংরেজিতে লেখো:",
        content: [
          "1. Name four high mountains of Nepal mentioned in Unit 17.\n   Answer: ________________________________________________________________",
          "2. Rewrite with correct capital letters and punctuation: 'sir edmund hillary climbed mount everest in 1953'\n   Answer: ________________________________________________________________",
          "3. Write two sentences about any favourite tourist spot of Bangladesh (e.g., Cox's Bazar or Ahsan Manzil).\n   Answer: ________________________________________________________________"
        ]
      }
    ]
  }
};

// =========================================================================
// UNIT 18: CARING FOR OTHERS (pp. 82–91 | TG Sessions 94–101)
// =========================================================================
export const C4_U18_CARING_FOR_OTHERS_DECK: SlideDeck = {
  id: "c4-u18-caring-for-others",
  grade: "Class 4 (৪র্থ শ্রেণি)",
  subject: "English for Today",
  unit: "Unit 18: Caring for Others",
  lesson: "Activities 1.1–4.1: Abid & Neelima, Story 'Kindness Shines' & Past Continuous Tense",
  topic: "Helping Needy People, Silver/Gold/Diamond Jar Story & Past Continuous (was/were + Verb-ing) (pp. 82–91)",
  category: "english",
  thumbnailEmoji: "💎 🏺 ❤️",
  totalSlides: 8,
  slides: [
    {
      id: 1,
      title: "Unit 18: Caring for Others (Activity 1.1–1.2)",
      subtitle: "মানবতার দেয়াল ও অভাবী মানুষের পাশে দাঁড়ানোর সহানুভূতি (পৃষ্ঠা ৮২–৮৪)",
      phase: "১. প্রাক-পাঠ ও সংলাপ (Warm-up Dialogue • Session 94–95)",
      duration: "৫ মিনিট",
      themeColor: "from-rose-600 to-amber-600",
      imageEmoji: "❤️ 🤝 🧣",
      sceneType: "dialogue",
      hasVisualStage: true,
      content: {
        englishText: [
          "Look at page 82: Students sharing winter clothes on a 'Wall of Humanity' and delivering relief to flood-affected families!",
          "Abid feels sad when he sees people in need without food or warm clothes, and Neelima joins him to collect food and clothes together!"
        ],
        banglaExplanation:
          "বন্যার্ত বা অসহায় মানুষের কষ্ট দেখে চুপ করে বসে না থেকে সাধ্যমতো সাহায্য করাই মানবতা! আজ **আবিদ ও নীলিমার** সংলাপ, সুন্দর রূপকথা **'Kindness Shines'** (যার প্রতিটি দয়ার কাজে জলের কলস বদলে রুপা, সোনা ও হীরার হয়ে যায়!), এবং **Past Continuous Tense** শিখে আমরা ৪র্থ শ্রেণির ইংরেজি বই সম্পূর্ণ করব!",
        dialogue: [
          {
            speaker: "Neelima",
            team: "Classmate",
            text: "Hey, Abid! You look quiet today. Why are you feeling sad?",
            avatar: "👧"
          },
          {
            speaker: "Abid",
            team: "Classmate",
            text: "I'm feeling sad because I saw poor people outside without enough food or warm clothes.",
            avatar: "👦"
          },
          {
            speaker: "Neelima",
            team: "Classmate",
            text: "Let's care for them together! We can collect clean clothes and food for poor people and use our school's Wall of Humanity!",
            avatar: "👧"
          }
        ]
      },
      teacherNotes:
        "TG Session 94–95 অনুযায়ী 'Wall of Humanity' বা বন্যার্তদের সাহায্যের ছবি দেখিয়ে আবিদ ও নীলিমার সংলাপ অভিনয় করান এবং Activity 1.2-এর জটলা পাকানো বাক্য ('I'm feeling sad', 'We can collect clothes for poor people') সাজাতে দিন।",
      quickTeachingSteps: [
        "ধাপ ১: 'How can we help needy people?' প্রশ্ন করে অন্তত ৩টি উপায় শুনুন।",
        "ধাপ ২: আবিদ ও নীলিমার সংলাপ জোড়ায় পাঠ করান।"
      ]
    },
    {
      id: 2,
      title: "2.1 Story Part 1: The Girl, Sick Mother & Thirsty Dog (Kindness Shines)",
      subtitle: "গহীন বনের কুটির, অসুস্থ মায়ের তৃষ্ণা এবং পিপাসার্ত কুকুরকে পানি খাইয়ে রৌপ্য-কলস লাভ (পৃষ্ঠা ৮৫–৮৬)",
      phase: "২. গল্প পঠন — ১ম অংশ (Story Part 1 • Session 96)",
      duration: "৬ মিনিট",
      themeColor: "from-sky-700 to-indigo-800",
      imageEmoji: "🌲 💧 🐕",
      sceneType: "reading",
      hasVisualStage: true,
      content: {
        englishText: [
          "Once, a little girl lived with her mother in a small house in the deep woods. When her mother grew very ill and thirsty one dark night, the brave girl ran through the woods to a cool spring with a glass and a jar.",
          "Walking back very carefully with water, she heard a poor thirsty dog panting by the path! She poured precious water into her glass for the dog.",
          "Suddenly, a wonderful miracle happened — her ordinary jar turned into a shining SILVER JAR filled with even more water!"
        ],
        banglaExplanation:
          "একসময় ছোট্ট একটি মেয়ে তার মায়ের সাথে বনের ভেতর (`in the woods`) থাকত। এক অন্ধকার রাতে তার মা ভীষণ অসুস্থ ও তৃষ্ণার্ত হয়ে পড়েন। মেয়েটি সাহস করে গ্লাস ও কলস (`jar`) নিয়ে গভীর বনের ঝরনা (`spring`) থেকে শীতল পানি আনতে ছুটে যায়! ফেরার পথে সে দেখে এক **পিপাসার্ত কুকুর**। নিজের অসুস্থ মায়ের কথা ভেবেও মেয়েটি দয়াপরবশ হয়ে কুকুরটিকে গ্লাসে পানি খাইয়ে দেয়! আর ঠিক তখনই জাদুর মতো তার সাধারণ কলসটি **আরও বেশি পানিসহ ঝকঝকে রুপার কলসে (`Silver Jar`)** পরিণত হয়!",
        activityTask:
          "প্রাণী বা মানুষ — পিপাসার্ত যেকোনো জীবকে সাহায্য করা যে মহৎ গুণ, গল্পের প্রথম ধাপে তা দেখো!"
      },
      teacherNotes:
        "TG Session 96 অনুসারে ছবিগুলো দেখিয়ে পরের অংশ কী ঘটতে পারে তা অনুমান ('What will happen next?') করতে বলুন।",
      quickTeachingSteps: [
        "ধাপ ১: 'woods', 'spring' ও 'thirsty dog' অংশটুকু আবেগ নিয়ে পড়ান।"
      ]
    },
    {
      id: 3,
      title: "2.1 Story Part 2: The Old Woman, Mother & Diamond Jar of Gems",
      subtitle: "তৃষ্ণার্ত বৃদ্ধাকে পানি দিয়ে সোনার কলস এবং মাকে পানি খাইয়ে হীরা-জহরতপূর্ণ কলস প্রাপ্তি (পৃষ্ঠা ৮৭–৮৮)",
      phase: "৩. গল্প পঠন — ২য় অংশ (Story Part 2 • Session 97)",
      duration: "৬ মিনিট",
      themeColor: "from-amber-600 to-yellow-600",
      imageEmoji: "👵 ✨ 💎",
      sceneType: "reading",
      hasVisualStage: true,
      content: {
        englishText: [
          "Further along the dark path, an old woman was begging for cold water. Kind-hearted, the girl immediately gave the old woman cool water from her glass!",
          "At once, the silver jar changed into a gleaming GOLD JAR filled with sparkling clear water!",
          "She hurried home and quenched her sick mother's thirst first (without even drinking a drop herself!). At that moment, the gold jar transformed into a radiant DIAMOND JAR full of shining gems — and her mother recovered with joy! Kindness always shines."
        ],
        banglaExplanation:
          "আরও কিছুটা পথ যেতেই মেয়েটি দেখে একজন দুর্বল **বৃদ্ধা ঠান্ডা পানি ভিক্ষা চাইছেন (`The old woman was begging for cold water`)**! সে দয়া করে বৃদ্ধাকেও পানি খাওয়ায়—সাথে সাথে তার রুপার কলস বদলে **ঝলমলে পানিভর্তি সোনার কলস (`Gold Jar`)** হয়ে যায়! অবশেষে বাড়ি পৌঁছে নিজে এক ফোঁটাও পান না করে সে মায়ের পিপাসা মেটায় (`quenched her mother's thirst`)! মুহূর্তেই সোনার কলস পরিণত হয় **হীরা-মাণিক্যপূর্ণ ঝকঝকে হীরার কলসে (`Diamond Jar full of gems`)** এবং তাদের অভাব দূর হয়! সত্যিই, **দয়া সবসময় আলো ছড়ায় (`Kindness Shines`)!**",
        activityTask:
          "ভিজ্যুয়াল স্টেজের Kindness Jar Transformer-এ ক্লিক করে কলসের ৪টি রূপান্তর (Ordinary → Silver → Gold → Diamond Gems) দেখো!"
      },
      teacherNotes:
        "'What is the moral of Kindness Shines?' — প্রশ্নটি করে সবার কাছ থেকে উত্তর নিন: নিঃস্বার্থ দয়া ও সাহায্য সবসময় কল্যাণ ও আনন্দ বয়ে আনে।",
      quickTeachingSteps: [
        "ধাপ ১: চেইন ড্রিলে গল্পের শেষ অংশ পড়ান এবং নৈতিক শিক্ষা ('Moral: Kindness always brings joy and reward') বলিয়ে নিন।"
      ]
    },
    {
      id: 4,
      title: "Key Vocabulary: Nature, Generosity & Kindness Shines (TG Session 98)",
      subtitle: "গল্প ও সাহায্যমূলক কাজের ৬টি মূল শব্দ ও সিলেবল (পৃষ্ঠা ৮৮–৮৯)",
      phase: "৪. শব্দভাণ্ডার গঠন (Vocabulary • Session 98)",
      duration: "৫ মিনিট",
      themeColor: "from-emerald-600 to-teal-700",
      imageEmoji: "💎 📖 🌲",
      sceneType: "reading",
      hasVisualStage: true,
      content: {
        englishText: [
          "TG Session 98 Highlighted Vocabulary Cards: woods, spring, sparkling, gem, kindness, quench."
        ],
        banglaExplanation:
          "শিক্ষক সহায়িকা (Session 98)-এ দেওয়া ৬টি বিশেষ শব্দ সিলেবল ভেঙে অর্থ ও বাক্য সহ শিখে নাও।",
        vocabulary: [
          {
            word: "Woods",
            syllables: ["woods"],
            phonetic: "/wʊdz/",
            meaning: "বন / অরণ্য (গাছপালায় ঘেরা ছোট জঙ্গল)",
            partOfSpeech: "Noun (Plural)",
            example: "The little girl and her mother lived in the woods.",
            icon: "🌲"
          },
          {
            word: "Spring",
            syllables: ["spring"],
            phonetic: "/sprɪŋ/",
            meaning: "প্রাকৃতিক জলের ঝরনা / প্রস্রবণ",
            partOfSpeech: "Noun",
            example: "She ran to a cool spring to fetch pure water.",
            icon: "💧"
          },
          {
            word: "Sparkling",
            syllables: ["spark", "ling"],
            phonetic: "/ˈspɑːklɪŋ/",
            meaning: "ঝিকিমিকি / ঝলমলে উজ্জ্বল",
            partOfSpeech: "Adjective",
            example: "The gold jar held sparkling cool water.",
            icon: "✨"
          },
          {
            word: "Gem",
            syllables: ["gem"],
            phonetic: "/dʒem/",
            meaning: "মূল্যবান রত্ন বা মণি-মাণিক্য",
            partOfSpeech: "Noun",
            example: "The diamond jar became full of bright gems.",
            icon: "💎"
          },
          {
            word: "Kindness",
            syllables: ["kind", "ness"],
            phonetic: "/ˈkaɪndnəs/",
            meaning: "দয়া / মায়া / পরোপকার",
            partOfSpeech: "Noun",
            example: "Kindness shines brightly like a diamond.",
            icon: "❤️"
          },
          {
            word: "Quench",
            syllables: ["quench"],
            phonetic: "/kwentʃ/",
            meaning: "তৃষ্ণা মেটানো / নিবারণ করা",
            partOfSpeech: "Verb",
            example: "She hurried home to quench her mother's thirst.",
            icon: "🥤"
          }
        ]
      },
      teacherNotes:
        "শব্দগুলোর বিপরীতগুলো বলিয়ে নিন: poor↔rich, generous↔selfish, dark↔bright, weak↔strong, helpless↔helpful.",
      quickTeachingSteps: [
        "ধাপ ১: ৬টি শব্দ Activity 2.2 ম্যাচিংয়ের মতো করে ইংরেজি অর্থের সাথে মিলাতে দিন।"
      ]
    },
    {
      id: 5,
      title: "Language Focus: Past Continuous Tense (was/were + Verb-ing)",
      subtitle: "অতীতে কোনো কাজ চলছিল বোঝাতে Past Continuous-এর নিয়ম (পৃষ্ঠা ৯০–৯১ | TG Session 99)",
      phase: "৫. ব্যাকরণ — Past Continuous Tense (Session 99 & 101)",
      duration: "৭ মিনিট",
      themeColor: "from-violet-600 to-indigo-700",
      imageEmoji: "⏪ ⚙️ 📝",
      sceneType: "grammar",
      hasVisualStage: true,
      content: {
        englishText: [
          "TG Session 99 Rule: We use Past Continuous Tense to talk about actions that were happening at a specific time in the past!",
          "Structure: Subject + was / were + Verb-ing + Rest of the sentence.",
          "• Use WAS with: I, He, She, It, Singular nouns ('She was walking very fast.' / 'The old woman was begging for cold water.')",
          "• Use WERE with: You, We, They, Plural nouns ('Abid and Neelima were helping needy people.')"
        ],
        banglaExplanation:
          "ইউনিট ১৫-এর Present Continuous-এর সাথে মিল রেখে দেখো: অতীতে কোনো নির্দিষ্ট সময়ে একটি কাজ **চলছিল** বোঝাতে **Past Continuous Tense** হয়! গঠন: `Subject + was / were + (Verb + ing)`। `I, He, She, It` বা একজন হলে `was` বসে (যেমন বইয়ের বাক্য: `'She was walking very fast.'` ও `'The old woman was begging for cold water.'`), আর `You, We, They` বা একাধিক জন হলে `were` বসে (`'They were collecting clothes.'`)!",
        activityTask:
          "ইন্টারেক্টিভ স্টেজের Tense Comparator-এ Present (is/are + ing) এবং Past (was/were + ing) পাশাপাশি তুলনা করো!"
      },
      teacherNotes:
        "TG Session 101: বোর্ডে ১০টি ভিন্ন Tense-এর বাক্য লিখে তার মধ্য থেকে Past Continuous-এর ৫টি বাক্য ('was/were + ing') শিক্ষার্থীদের শনাক্ত করতে বলুন।",
      quickTeachingSteps: [
        "ধাপ ১: Present Continuous (`is/are + ing`) → Past Continuous (`was/were + ing`) রূপান্তর ৩টি উদাহরণে দেখান।",
        "ধাপ ২: Activity 3.1.1-এর শূন্যস্থানে was/were + Verb-ing বসিয়ে সমাধান করান।"
      ]
    },
    {
      id: 6,
      title: "Sorting Game: Present Continuous (am/is/are) vs Past Continuous (was/were)",
      subtitle: "বর্তমান চলমান (Unit 15) বনাম অতীত চলমান (Unit 18) ক্রিয়ার রূপ বাছাই করো",
      phase: "৬. বাছাই খেলা (Sorting Game • Session 101)",
      duration: "৫ মিনিট",
      themeColor: "from-teal-600 to-emerald-700",
      imageEmoji: "⚖️ ⏱️ ⏪",
      sceneType: "activity",
      content: {
        englishText: [
          "Sort each continuous sentence into Present Continuous (happening now) or Past Continuous (was happening then)."
        ],
        banglaExplanation:
          "`am/is/are + ing` (এখন চলছে) নাকি `was/were + ing` (অতীতে চলছিল) দেখে বাক্যগুলো সঠিক ঝুড়িতে রাখো!",
        sortingGame: {
          instruction: "প্রতিটি বাক্য সঠিক Tense ঝুড়িতে সাজাও:",
          categories: {
            cat1: { id: "pres", label: "Present Continuous (am/is/are + ing)", icon: "⏱️", theme: "blue" },
            cat2: { id: "pastc", label: "Past Continuous (was/were + ing)", icon: "⏪", theme: "purple" }
          },
          items: [
            { id: "u18-s1", label: "She was walking very fast through the woods.", category: "pastc", icon: "🌲" },
            { id: "u18-s2", label: "Abid and Neelima are collecting clothes now.", category: "pres", icon: "👕" },
            { id: "u18-s3", label: "The old woman was begging for cold water.", category: "pastc", icon: "👵" },
            { id: "u18-s4", label: "We are planting green trees around our school.", category: "pres", icon: "🌱" },
            { id: "u18-s5", label: "They were helping the flood-affected people.", category: "pastc", icon: "🤝" },
            { id: "u18-s6", label: "A little doctor is measuring temperature.", category: "pres", icon: "🩺" }
          ]
        }
      },
      teacherNotes:
        "সবশেষে Past Continuous বাক্যগুলোর 'was/were'-এর নিচে দাগ টেনে subject অনুযায়ী মিলিয়ে দিন।",
      quickTeachingSteps: [
        "ধাপ ১: ৬টি বাক্য সর্ট করিয়ে কারণ জিজ্ঞাসা করুন।"
      ]
    },
    {
      id: 7,
      title: "Punctuation Drill: Dialogue, Story & Helping Others",
      subtitle: "আবিদের সংলাপ এবং 'Kindness Shines' গল্পের বাক্যে সঠিক বিরামচিহ্ন",
      phase: "৭. বিরামচিহ্ন অনুশীলন (Punctuation • Session 101)",
      duration: "৪ মিনিট",
      themeColor: "from-purple-600 to-indigo-700",
      imageEmoji: "✍️ 💎 ❤️",
      sceneType: "grammar",
      content: {
        englishText: [
          "Notice possessive apostrophe ('mother's thirst'), contractions ('I'm feeling sad'), and question/exclamation endings."
        ],
        banglaExplanation:
          "মালিকানা বোঝাতে (`mother's`), সংক্ষেপে (`I'm`) এবং প্রশ্ন/বিস্ময়ে সঠিক বিরামচিহ্ন বসাও!",
        punctuationDrill: {
          instruction: "শূন্যস্থানে সঠিক বিরামচিহ্নটি বেছে নাও:",
          challenges: [
            {
              id: "u18-p1",
              sentenceBefore: "She hurried home to quench her mother",
              missingMark: "'",
              sentenceAfter: "s thirst.",
              meaning: "'মায়ের তৃষ্ণা' (possessive) বোঝাতে mother ও s-এর মাঝে Apostrophe (') বসে।",
              options: ["'", ","]
            },
            {
              id: "u18-p2",
              sentenceBefore: "Why are you feeling sad",
              missingMark: "?",
              meaning: "কারণ জানতে প্রশ্ন করায় শেষে Question Mark (?) বসে।",
              options: ["?", "."]
            },
            {
              id: "u18-p3",
              sentenceBefore: "Kindness always shines like a bright diamond",
              missingMark: ".",
              meaning: "গল্পের নৈতিক শিক্ষা বিবৃতির শেষে ফুলস্টপ (.) বসে।",
              options: [".", "?"]
            }
          ]
        }
      },
      teacherNotes:
        "Activity 4.1 প্রোজেক্ট: রঙিন কাগজে 'How We Can Help Others' পোস্টার বানানোর ৪–৫টি সহজ আইডিয়া (Share books, Donate old clothes, Help elderly cross safely, Plant trees) লিখে নিতে বলুন।",
      quickTeachingSteps: [
        "ধাপ ১: ৩টি বিরামচিহ্ন চ্যালেঞ্জ সমাধান করান।"
      ]
    },
    {
      id: 8,
      title: "Unit 18 Quiz & Class 4 Grand Celebration",
      subtitle: "ইউনিট ১৮ মূল্যায়ন এবং পুরো চতুর্থ শ্রেণির মানবিক বার্তা",
      phase: "৮. মূল্যায়ন ও কোর্স সমাপনী (Grand Assessment • Session 101)",
      duration: "৪ মিনিট",
      themeColor: "from-slate-700 to-rose-900",
      imageEmoji: "🏆 💎 ❤️",
      sceneType: "activity",
      content: {
        englishText: [
          "Congratulations on completing ALL 18 Units of NCTB 2026 Class 4 English for Today! You have grown from Unit 1 introductions to Unit 18 kindness and grammar mastery!"
        ],
        banglaExplanation:
          "অভিনন্দন! চতুর্থ শ্রেণির ২০২৬ সালের নতুন ইংরেজি বইয়ের ইউনিট ১ থেকে ইউনিট ১৮ পর্যন্ত প্রতিটি পাঠ, গল্প, কবিতা ও ব্যাকরণ তুমি সফলভাবে শেষ করেছ। মানবতা ও দয়ার আলোয় তোমার জীবনও হীরার মতো উজ্জ্বল হোক!",
        quiz: {
          question: "In the story 'Kindness Shines', what did the girl's jar turn into RIGHT AFTER she gave water to the old woman?",
          options: [
            "A wooden bowl",
            "A silver jar",
            "A gold jar with sparkling water",
            "A diamond jar full of gems"
          ],
          answer: "A gold jar with sparkling water",
          hint: "রূপান্তরের সঠিক ক্রম মনে করো: কুকুরকে দিয়ে → Silver Jar; বৃদ্ধাকে দিয়ে → Gold Jar; মায়ের পিপাসা মিটিয়ে → Diamond Jar full of gems!"
        },
        debatePrompt: {
          title: "মানবতার দেয়াল প্রজেক্ট (Activity 4.1): আমাদের ক্লাস কোন কাজটি প্রথমে করবে?",
          question: "আবিদ ও নীলিমার মতো অন্যের মুখে হাসি ফোটাতে তোমাদের ক্লাস কোন উদ্যোগটি নিতে পারে?",
          optionA: {
            label: "বিদ্যালয়ে 'মানবতার দেয়াল' ও কাপড়-বই সংগ্রহ ক্যাম্পেইন",
            statLabel: "দরিদ্র ও বন্যার্ত সহায়তা",
            reason: "ভালো অতিরিক্ত জামাকাপড় ও গল্পের বই দিলে অসহায় শিশুরা শীতে উষ্ণতা ও পড়ার আনন্দ পায়।"
          },
          optionB: {
            label: "পাঠাগার, প্রতিবেশী ও অসুস্থ সহপাঠীদের নিয়মিত দেখাশোনা",
            statLabel: "দৈনন্দিন দয়া ও সেবা",
            reason: "খুদে ডাক্তারের মতো প্রতিদিনের ছোট ছোট সাহায্য সবার মনে ভালোবাসা ছড়িয়ে দেয়।"
          },
          teacherTip:
            "ছোট বড় সব ধরনের দয়াই হীরার চেয়ে দামি! আজই বাড়িতে গিয়ে মা-বাবা, দাদা-দাদি বা কোনো অসহায় মানুষকে একটি সুন্দর সাহায্য করো!"
        }
      },
      teacherNotes:
        "শেষ অধ্যায়ের ২০ নম্বরের ওয়ার্কশিট এবং পোস্টার প্রজেক্টের মাধ্যমে শিক্ষার্থীদের সারা বছরের অর্জনকে অভিনন্দন জানান!",
      quickTeachingSteps: [
        "ধাপ ১: কুইজ ও ওয়ার্কশিট সম্পন্ন করে সবাইকে 'Kindness Star' বলে অভিনন্দন জানান!"
      ]
    }
  ],
  worksheetCompanion: {
    schoolHeader: "প্রাথমিক পাঠশালা মডেল সরকারি প্রাথমিক বিদ্যালয়",
    examTitle: "অধ্যায়ভিত্তিক মূল্যায়ন ওয়ার্কশিট — Unit 18: Caring for Others (NCTB 2026)",
    classGrade: "Class 4 (৪র্থ শ্রেণি)",
    subject: "English for Today",
    time: "৩০ মিনিট",
    marks: 20,
    sections: [
      {
        type: "fillBlanks",
        title: "Section A: Fill in the Blanks with Story Clues & Past Continuous (5 Marks)",
        instruction: "সঠিক শব্দ বসিয়ে শূন্যস্থান পূরণ করো (diamond, begging, gold, spring, was):",
        content: [
          "1. The little girl ran through the woods to a cool ____________________ for water.",
          "2. The girl ____________________ walking very fast with her jar.",
          "3. After giving water to the old woman, her silver jar turned into a ____________________ jar.",
          "4. The old woman was ____________________ for cold water on the dark path.",
          "5. After she quenched her mother's thirst, the jar became a shining ____________________ jar full of gems."
        ]
      },
      {
        type: "matching",
        title: "Section B: Match Kindness Events with Rewards / Meanings (5 Marks)",
        instruction: "Column A-এর সাথে Column B-এর সঠিক মিল করো:",
        content: [
          { a: "1. Shared water with thirsty dog", b: "a. Diamond jar full of gems" },
          { a: "2. Shared water with old woman", b: "b. To satisfy thirst by drinking" },
          { a: "3. Quenched sick mother's thirst", b: "c. Opposite of Selfish" },
          { a: "4. Quench", b: "d. Silver jar with more water" },
          { a: "5. Generous", b: "e. Gold jar with sparkling water" }
        ]
      },
      {
        type: "trueFalse",
        title: "Section C: True or False (5 Marks)",
        instruction: "সঠিক হলে True এবং ভুল হলে False লেখো:",
        content: [
          "1. Abid and Neelima collect food and clothes to help people in need. ( __________ )",
          "2. The little girl gave water to the old woman BEFORE meeting the thirsty dog. ( __________ )",
          "3. At the end, the gold jar turned into a diamond jar full of gems. ( __________ )",
          "4. Past Continuous Tense uses 'was / were + Verb-ing'. ( __________ )",
          "5. 'They was helping the poor' is grammatically correct. ( __________ )"
        ]
      },
      {
        type: "shortQuestions",
        title: "Section D: Short Questions & Grammar Practice (5 Marks)",
        instruction: "নিচের প্রশ্নগুলোর উত্তর ইংরেজিতে লেখো:",
        content: [
          "1. Why did the little girl go into the dark woods with a jar and glass?\n   Answer: ________________________________________________________________",
          "2. Complete using Past Continuous Tense: (a) She (walk) fast. (b) Abid and Neelima (collect) warm clothes.\n   Answer: ________________________________________________________________",
          "3. What is the message (moral) of the story 'Kindness Shines'?\n   Answer: ________________________________________________________________"
        ]
      }
    ]
  }
};

export const CLASS4_UNIT13_TO_18_DECKS: Record<string, SlideDeck> = {
  [C4_U13_PLANNING_BOOK_FAIR_DECK.id]: C4_U13_PLANNING_BOOK_FAIR_DECK,
  [C4_U14_TEARS_OF_EARTH_DECK.id]: C4_U14_TEARS_OF_EARTH_DECK,
  [C4_U15_ENVIRONMENT_POLLUTION_DECK.id]: C4_U15_ENVIRONMENT_POLLUTION_DECK,
  [C4_U16_TALKING_NEPALESE_BOY_DECK.id]: C4_U16_TALKING_NEPALESE_BOY_DECK,
  [C4_U17_LAND_OF_MOUNTAINS_DECK.id]: C4_U17_LAND_OF_MOUNTAINS_DECK,
  [C4_U18_CARING_FOR_OTHERS_DECK.id]: C4_U18_CARING_FOR_OTHERS_DECK
};
