import type { SlideDeck } from "./slidesTypes";

// =========================================================================
// NCTB 2026 CLASS 5 ENGLISH FOR TODAY — UNITS 1 TO 10
// Phase 1: Units 1–5 (Textbook pp. 1–29 | Teacher's Guide Sessions 1–28)
// =========================================================================

// =========================================================================
// UNIT 1: AT THE LIBRARY (pp. 1–6 | TG Sessions 1–5)
// =========================================================================
export const C5_U1_AT_THE_LIBRARY_DECK: SlideDeck = {
  id: "c5-u1-at-the-library",
  grade: "Class 5 (৫ম শ্রেণি)",
  subject: "English for Today",
  unit: "Unit 1: At the Library",
  lesson: "Activities 1.1–4.1: Meeting at the Library, Stress & Intonation",
  topic: "Public Library Dialogue (Rina, Omar & Rupa), Stressed Syllables & Voice Intonation (pp. 1–6)",
  category: "english",
  thumbnailEmoji: "📚 🏛️ 🎵",
  totalSlides: 8,
  slides: [
    {
      id: 1,
      title: "Unit 1: At the Library (Activity 1.1)",
      subtitle: "পাবলিক লাইব্রেরিতে বই পড়া ও নতুন বন্ধুর সাথে পরিচয় (পৃষ্ঠা ১)",
      phase: "১. প্রাক-পাঠ ও ছবি পর্যবেক্ষণ (Warm-up • Session 1)",
      duration: "৫ মিনিট",
      themeColor: "from-emerald-600 to-teal-700",
      imageEmoji: "🏛️ 📖 👧👦",
      sceneType: "campus",
      hasVisualStage: true,
      content: {
        englishText: [
          "Welcome to Class Five English for Today (2026 Edition)!",
          "Look at the Public Library gate and reading room on page 1.",
          "a) Have you ever gone to a library?",
          "b) What do you do in the library?",
          "c) What kind of books do you like — storybooks, biographies, or science fiction?"
        ],
        banglaExplanation: "২০২৬ শিক্ষাবর্ষের ৫ম শ্রেণির নতুন ইংরেজি বইয়ের প্রথম ইউনিটে স্বাগতম! পৃষ্ঠা ১-এর ছবিতে আমরা একটি পাবলিক লাইব্রেরি এবং বইয়ের তাক থেকে বই খোঁজার দৃশ্য দেখতে পাচ্ছি। লাইব্রেরিতে আমরা নীরবে বসে গল্পের বই, বিখ্যাত ব্যক্তিদের জীবনী (biographies) কিংবা বৈজ্ঞানিক কল্পকাহিনি (science fiction) পড়ি এবং লাইব্রেরি কার্ড দিয়ে বই ধার নিই।",
        activityTask: "জোড়ায় বসে Activity 1.1-এর তিনটি প্রশ্নের উত্তর ইংরেজিতে বলার চেষ্টা করো: 'Yes, I have gone to our school library. I love reading storybooks!'"
      },
      teacherNotes: "শিক্ষক সহায়িকা (Session 01) অনুযায়ী শিক্ষার্থীদের সাথে কুশল বিনিময়ের পর পৃষ্ঠা ১-এর ছবি দুটি দেখিয়ে পূর্বজ্ঞান যাচাই করুন এবং public, library, neighbourhood, biographies শব্দগুলোর সাথে পরিচয় করান।",
      quickTeachingSteps: [
        "ধাপ ১: শিক্ষার্থীদের কাছে জানতে চান তারা কখনো লাইব্রেরিতে গিয়েছে কি না।",
        "ধাপ ২: কে কোন ধরনের বই পড়তে ভালোবাসে তা ইংরেজিতে বলতে উৎসাহ দিন।",
        "ধাপ ৩: Rina, Omar ও নতুন প্রতিবেশী Rupa-র সংলাপের প্রেক্ষাপট তুলে ধরুন।"
      ]
    },
    {
      id: 2,
      title: "1.2 Read and Act Out: Meeting Rupa (Part 1)",
      subtitle: "লাইব্রেরি থেকে ফেরার পথে রিনা, ওমর ও রুপার পরিচয় (পৃষ্ঠা ১–২)",
      phase: "২. সংলাপ পাঠ ও অভিনয় (Dialogue Reading • Session 1)",
      duration: "৭ মিনিট",
      themeColor: "from-teal-600 to-cyan-700",
      imageEmoji: "🤝 📚 💬",
      sceneType: "dialogue",
      hasVisualStage: true,
      content: {
        englishText: [
          "Rina and Omar are in the public library. They have come to the library to read books.",
          "Today, they have seen a new girl in the library. She is looking for some books on the bookshelves.",
          "On their way back home, they become introduced and have a conversation."
        ],
        banglaExplanation: "রিনা ও ওমর পাবলিক লাইব্রেরিতে বই পড়তে এসেছে। আজ তারা লাইব্রেরিতে একটি নতুন মেয়েকে বইয়ের তাকে বই খুঁজতে দেখেছে। বাড়ি ফেরার পথে তাদের মধ্যে পরিচয় ও কথোপকথন হয়—রুপাদের পরিবার সদ্য এই পাড়ায় (neighbourhood) এসে উঠেছে।",
        dialogue: [
          {
            speaker: "Rina",
            team: "rina",
            text: "Hello! My name is Rina. Are you new here?",
            avatar: "👧"
          },
          {
            speaker: "Rupa",
            team: "rupa",
            text: "Hi! I'm Rupa. My family has just moved to this neighbourhood.",
            avatar: "👩‍🦱"
          },
          {
            speaker: "Omar",
            team: "omar",
            text: "Hi Rupa! I'm Omar. It seems you like reading books.",
            avatar: "👦"
          },
          {
            speaker: "Rupa",
            team: "rupa",
            text: "Yes, I love reading books.",
            avatar: "👩‍🦱"
          },
          {
            speaker: "Rina",
            team: "rina",
            text: "What kind of books do you like to read?",
            avatar: "👧"
          },
          {
            speaker: "Rupa",
            team: "rupa",
            text: "I love to read storybooks. What about you, Omar?",
            avatar: "👩‍🦱"
          },
          {
            speaker: "Omar",
            team: "omar",
            text: "I enjoy reading biographies of famous people.",
            avatar: "👦"
          }
        ]
      },
      teacherNotes: "শিক্ষার্থীদের তিনজনের দলে (Rina, Rupa, Omar) ভাগ করে সংলাপটি প্রমিত উচ্চারণে অভিনয় (Role-play) করান। স্লাইডের রোলপ্লে বাটন দিয়ে চরিত্র পরিবর্তন করে অনুশীলন করান।",
      quickTeachingSteps: [
        "ধাপ ১: শিক্ষক প্রথমে তিন চরিত্রের কণ্ঠে আদর্শ পাঠ করে শোনাবেন।",
        "ধাপ ২: তিনজন করে গ্রুপ বানিয়ে Rina, Rupa ও Omar চরিত্রে সংলাপ বলাবেন।",
        "ধাপ ৩: কে কোন বই পছন্দ করে (storybooks বনাম biographies) তা শনাক্ত করান।"
      ]
    },
    {
      id: 3,
      title: "1.2 & 2.1 Science Fiction & Library Card (Part 2)",
      subtitle: "পছন্দের বই, লাইব্রেরি কার্ড ও আগামীকালের পরিকল্পনা (পৃষ্ঠা ২–৩)",
      phase: "২. সংলাপ সমাপ্তি ও প্রশ্নোত্তর (Comprehension • Session 2)",
      duration: "৬ মিনিট",
      themeColor: "from-cyan-700 to-blue-700",
      imageEmoji: "🚀 🪪 📖",
      sceneType: "dialogue",
      hasVisualStage: true,
      content: {
        englishText: [
          "Rina shares that she finds science fiction very interesting, and Rupa is fond of it too!",
          "Rupa could not borrow any books today because she is waiting for her library card.",
          "They plan to come to the library again tomorrow after school."
        ],
        banglaExplanation: "রিনা জানায় তার কাছে বৈজ্ঞানিক কল্পকাহিনি (science fiction) খুব আকর্ষণীয় লাগে, আর রুপাও তা পড়তে ভালোবাসে। লাইব্রেরি কার্ডের অপেক্ষায় থাকায় রুপা আজ কোনো বই ধার নিতে পারেনি। আগামীকাল স্কুলের পর আবার লাইব্রেরিতে আসার কথা বলে তারা বিদায় নেয়।",
        dialogue: [
          {
            speaker: "Rupa",
            team: "rupa",
            text: "That sounds wonderful! Would you like to share your choice, Rina?",
            avatar: "👩‍🦱"
          },
          {
            speaker: "Rina",
            team: "rina",
            text: "Sure! I find science fiction very interesting.",
            avatar: "👧"
          },
          {
            speaker: "Rupa",
            team: "rupa",
            text: "Yes, I'm also fond of reading science fiction.",
            avatar: "👩‍🦱"
          },
          {
            speaker: "Rina",
            team: "rina",
            text: "Have you borrowed any books today?",
            avatar: "👧"
          },
          {
            speaker: "Rupa",
            team: "rupa",
            text: "No, I couldn't. I am waiting for the library card.",
            avatar: "👩‍🦱"
          },
          {
            speaker: "Rina",
            team: "rina",
            text: "It is nice meeting you, Rupa.",
            avatar: "👧"
          },
          {
            speaker: "Rupa",
            team: "rupa",
            text: "Pleased to meet you, too. Will you come to the library tomorrow?",
            avatar: "👩‍🦱"
          },
          {
            speaker: "Omar",
            team: "omar",
            text: "Yes, hopefully after school we will be here.",
            avatar: "👦"
          },
          {
            speaker: "Rina",
            team: "rina",
            text: "Great! See you tomorrow, Rupa and Omar.",
            avatar: "👧"
          }
        ],
        debatePrompt: {
          title: "পাঠকের পছন্দ (Reader's Choice)",
          question: "লাইব্রেরি থেকে আজ একটি বই ধার নেওয়ার সুযোগ পেলে তুমি কোনটি বেছে নেবে?",
          optionA: {
            label: "বিখ্যাত মানুষের জীবনী (Biographies)",
            statLabel: "বাস্তব অনুপ্রেরণা",
            reason: "মহৎ মানুষের সংগ্রাম ও সাফল্যের সত্য ঘটনা আমাদের বড় স্বপ্ন দেখতে শেখায়।"
          },
          optionB: {
            label: "বৈজ্ঞানিক কল্পকাহিনি (Science Fiction)",
            statLabel: "কল্পনা ও বিজ্ঞান",
            reason: "ভবিষ্যতের প্রযুক্তি, মহাকাশ ও নতুন আবিষ্কারের কল্পনা আমাদের অনুসন্ধিৎসু করে তোলে।"
          },
          teacherTip: "Activity 2.1-এর ৫টি প্রশ্ন (Where are Rina and Omar? Why couldn't Rupa borrow books?) জোড়ায় জিজ্ঞাসা করান।"
        }
      },
      teacherNotes: "'fond of reading' এবং 'waiting for the library card' বাক্যাংশ দুটির অর্থ ও ব্যবহার পরিষ্কার করুন এবং Activity 2.1-এর প্রশ্নোত্তর অনুশীলন করান।",
      quickTeachingSteps: [
        "ধাপ ১: সংলাপের বাকি অংশটুকু জোড়ায় ও দলে অভিনয় করান।",
        "ধাপ ২: পৃষ্ঠা ৩-এর Activity 2.1-এর (a) থেকে (e) প্রশ্নগুলোর উত্তর মুখে বলাতে সহায়তা করুন।",
        "ধাপ ৩: লাইব্রেরির নিয়ম ও কার্ড ব্যবহারের গুরুত্ব আলোচনা করুন।"
      ]
    },
    {
      id: 4,
      title: "Vocabulary Workshop: Library & Reading",
      subtitle: "শব্দভাণ্ডার ও সিলেবল উচ্চারণ অনুশীলন (পৃষ্ঠা ১–৩)",
      phase: "৩. শব্দার্থ ও বানান (Vocabulary • Session 2)",
      duration: "৬ মিনিট",
      themeColor: "from-amber-600 to-teal-700",
      imageEmoji: "🔤 💡 📘",
      sceneType: "vocabulary",
      hasVisualStage: true,
      content: {
        englishText: [
          "Click each vocabulary card to hear the pronunciation, syllables, and Bangla meaning:"
        ],
        banglaExplanation: "ইউনিট ১-এর গুরুত্বপূর্ণ ইংরেজি শব্দগুলোর সিলেবল বিভাজন, প্রমিত উচ্চারণ ও বাংলা অর্থ শিখে নিই:",
        vocabulary: [
          {
            word: "Neighbourhood",
            syllables: ["NEIGH", "bour", "hood"],
            phonetic: "/ˈneɪ.bə.hʊd/",
            meaning: "পাড়া / আশেপাশের এলাকা",
            partOfSpeech: "Noun",
            example: "My family has just moved to this neighbourhood.",
            icon: "🏘️"
          },
          {
            word: "Biographies",
            syllables: ["bi", "o", "GRAPH", "ies"],
            phonetic: "/baɪˈɒɡ.rə.fiz/",
            meaning: "জীবনীগ্রন্থসমূহ",
            partOfSpeech: "Noun",
            example: "Omar enjoys reading biographies of famous people.",
            icon: "📜"
          },
          {
            word: "Science Fiction",
            syllables: ["SCI", "ence", "FIC", "tion"],
            phonetic: "/ˈsaɪ.əns ˈfɪk.ʃən/",
            meaning: "বৈজ্ঞানিক কল্পকাহিনি",
            partOfSpeech: "Noun",
            example: "Rina finds science fiction very interesting.",
            icon: "🚀"
          },
          {
            word: "Borrowed",
            syllables: ["BOR", "rowed"],
            phonetic: "/ˈbɒr.əʊd/",
            meaning: "ধার নিয়েছে",
            partOfSpeech: "Verb",
            example: "Have you borrowed any books today?",
            icon: "🪪"
          },
          {
            word: "Wonderful",
            syllables: ["WON", "der", "ful"],
            phonetic: "/ˈwʌn.də.fəl/",
            meaning: "চমৎকার / অপূর্ব",
            partOfSpeech: "Adjective",
            example: "That sounds wonderful!",
            icon: "🌟"
          },
          {
            word: "Hopefully",
            syllables: ["HOPE", "ful", "ly"],
            phonetic: "/ˈhəʊp.fəl.i/",
            meaning: "আশা করি / আশাপূর্ণভাবে",
            partOfSpeech: "Adverb",
            example: "Hopefully after school we will be here.",
            icon: "✨"
          }
        ]
      },
      teacherNotes: "শিক্ষক সহায়িকার নির্দেশনা অনুযায়ী প্রতিটি শব্দ প্রথমে উচ্চারণ করুন, বানান করান, অর্থ বলুন এবং বাক্যে প্রয়োগ দেখান।",
      quickTeachingSteps: [
        "ধাপ ১: ফ্ল্যাশকার্ডে ক্লিক করে প্রতিটি শব্দের সিলেবল ও উচ্চারণ শোনান।",
        "ধাপ ২: বড় হাতের অক্ষরে লেখা জোরালো সিলেবলগুলো (NEIGH, GRAPH, FIC, WON) লক্ষ্য করান।",
        "ধাপ ৩: শিক্ষার্থীদের প্রতিটি শব্দ দিয়ে একটি মৌখিক বাক্য বলতে বলুন।"
      ]
    },
    {
      id: 5,
      title: "3.1 Language Focus: Stressed Syllables & Clap Game",
      subtitle: "শব্দের জোরালো অংশ (Stressed Syllable) ও তালি দিয়ে উচ্চারণ (পৃষ্ঠা ৩)",
      phase: "৪. উচ্চারণ ও ধ্বনিবিজ্ঞান (Pronunciation • Session 2)",
      duration: "৬ মিনিট",
      themeColor: "from-indigo-600 to-violet-700",
      imageEmoji: "👏 🎙️ 🔊",
      sceneType: "grammar",
      hasVisualStage: true,
      content: {
        englishText: [
          "Some syllables are stressed when we say words. Stressed syllables are marked in CAPITAL letters:",
          "• Dialogue words: en-JOY, FIC-tion, FA-mous, WON-der-ful, HOPE-ful-ly, to-MORR-ow, bi-o-GRAPH-ies, NEIGH-bour-hood.",
          "• 3.1.1 Clap your hands on stressed syllables: APP-le, TEA-cher, BIRTH-day, PIC-nic.",
          "• More practice: po-TA-to, ba-NA-na, re-MEM-ber, com-PU-ter, to-DAY, thir-TEEN, THIR-ty, de-CIDE."
        ],
        banglaExplanation: "ইংরেজি শব্দ উচ্চারণের সময় কোনো একটি সিলেবলে একটু বেশি জোর বা শ্বাসাঘাত (Stress) পড়ে। পাঠ্যবইয়ের পৃষ্ঠা ৩-এ বড় হাতের অক্ষর (CAPITAL letters) দিয়ে সেই জোরালো অংশটি দেখানো হয়েছে। যেমন: thir-TEEN (১৩)-এ জোর পড়ে শেষে, কিন্তু THIR-ty (৩০)-এ জোর পড়ে শুরুতে! জোরালো সিলেবল বলার সময় হাততালি (Clap) দিলে উচ্চারণ খুব সহজেই মনে থাকে।",
        activityTask: "বাম পাশের ইন্টারেক্টিভ 'সিলেবল ক্ল্যাপ ল্যাব'-এ শব্দগুলোতে ক্লিক করো এবং বড় হাতের সিলেবলে হাততালি দিয়ে জোরে উচ্চারণ করো!"
      },
      teacherNotes: "thir-TEEN বনাম THIR-ty এর পার্থক্যটি ক্লাসে তালি বাজিয়ে (Clap your hands game) অনুশীলন করালে শিক্ষার্থীরা দারুণ আনন্দ পাবে।",
      quickTeachingSteps: [
        "ধাপ ১: বোর্ডে বা ভিজ্যুয়াল স্টেজে বড় হাতের সিলেবলগুলো দেখান।",
        "ধাপ ২: APP-le, po-TA-to, com-PU-ter বলার সময় শুধু জোরালো অংশে হাততালি দিন।",
        "ধাপ ৩: এলোমেলোভাবে কয়েকজন শিক্ষার্থীকে ডেকে তালি-গেম খেলান।"
      ]
    },
    {
      id: 6,
      title: "3.2 Language Focus: Stressed Words in Sentences",
      subtitle: "বাক্যের বিশেষ শব্দে জোর দিয়ে অর্থের গুরুত্ব প্রকাশ (পৃষ্ঠা ৪)",
      phase: "৫. বাক্যে শ্বাসাঘাত (Sentence Stress • Session 3)",
      duration: "৫ মিনিট",
      themeColor: "from-blue-600 to-indigo-700",
      imageEmoji: "🗣️ 💡 🎯",
      sceneType: "grammar",
      hasVisualStage: true,
      content: {
        englishText: [
          "When we speak, we say important words a little louder — these are stressed words:",
          "1. My family has JUST moved to this neighbourhood. → tells time of something happened.",
          "2. I love to read STORYBOOKS. → tells what kind of books.",
          "3. What KIND of books do you like? → asks about your choice.",
          "4. I find SCIENCE FICTIONS very interesting. → tells favourite kind of book.",
          "5. Will you come to the library TOMORROW? → asks about when.",
          "Practice (3.2.1): a) Do you like ICE-CREAM? b) We play FOOTBALL every day. c) She has a RED bicycle. d) Are you READY for the test? e) I study in class FIVE."
        ],
        banglaExplanation: "আমরা যখন কথা বলি, বাক্যের মূল তথ্যবাহী শব্দটি একটু উঁচু স্বরে বা জোর দিয়ে বলি—এগুলোকে Stressed Words বলে। যেমন: 'just' শব্দে জোর দিলে বোঝায় 'এইমাত্র' এসেছে; আবার 'tomorrow'-তে জোর দিলে বোঝায় 'কখন' আসবে। পৃষ্ঠা ৪-এর Activity 3.2.1-এর ৫টি বাক্যে মোটা হরফের শব্দগুলোতে জোর দিয়ে পড়ো।"
      },
      teacherNotes: "শিক্ষক সহায়িকা (Session 03) অনুসারে একই বাক্যে ভিন্ন শব্দে জোর দিলে কীভাবে গুরুত্ব বদলে যায় ('MY family' বনাম 'MOVED' বনাম 'NEIGHBOURHOOD') তা উদাহরণ দিয়ে দেখান।",
      quickTeachingSteps: [
        "ধাপ ১: Activity 3.2-এর ছকটি পড়ে শোনান এবং বোল্ড শব্দের ভূমিকা ব্যাখ্যা করুন।",
        "ধাপ ২: জোড়ায় বসে Activity 3.2.1-এর (a)–(e) বাক্যগুলো জোর দিয়ে পড়তে বলুন।",
        "ধাপ ৩: স্লাইডের মাইক বাটন চেপে শিক্ষার্থীদের উচ্চারণ অনুশীলন করতে উৎসাহ দিন।"
      ]
    },
    {
      id: 7,
      title: "3.2.2 & 3.3.1 Intonation: Voice Going Up (↗) & Down (↘)",
      subtitle: "কথা বলার সময় কণ্ঠস্বর ওপরে ওঠা ও নিচে নামার নিয়ম ও ড্রিল (পৃষ্ঠা ৫–৬)",
      phase: "৬. স্বরভঙ্গি ও অনুশীলন (Intonation Lab • Session 4)",
      duration: "৭ মিনিট",
      themeColor: "from-violet-600 to-purple-700",
      imageEmoji: "📈 📉 🎶",
      sceneType: "activity",
      hasVisualStage: true,
      content: {
        englishText: [
          "Our voices go UP (↗) or DOWN (↘) at the end of sentences:",
          "• Voice goes UP (↗) for Greetings ('Hello!') and Yes/No Questions ('Are you new here?', 'Have you borrowed any book?', 'Can you speak English?', 'Do you like fruits?').",
          "• Voice goes DOWN (↘) for Statements ('My name is Rina.', 'I enjoy painting colourful pictures.') and Wh-Questions ('What kind of books do you like to read?', 'How are you?', 'Why are you late today?')."
        ],
        banglaExplanation: "কথা বলার সময় বাক্যের শেষে আমাদের কণ্ঠস্বর কখনো ওপরে ওঠে (↗), আবার কখনো নিচে নামে (↘)। সাধারণ সম্ভাষণ (Hello!) এবং যেসব প্রশ্নের উত্তর Yes/No দিয়ে দেওয়া যায় (যেমন: Are you new here?), সেগুলোর শেষে স্বর ওপরে ওঠে (↗)। আর সাধারণ বিবৃতি (Statements) ও Who, What, When, Where, Why, How দিয়ে শুরু হওয়া প্রশ্নের শেষে স্বর নিচে নামে (↘)!",
        sortingGame: {
          instruction: "Activity 3.3.1 (পৃষ্ঠা ৬) অনুযায়ী বাক্যগুলো কণ্ঠস্বর ওঠা (Voice Up ↗) ও নামা (Voice Down ↘) অনুযায়ী সঠিক ঘরে সাজাও:",
          categories: {
            cat1: { id: "up", label: "Voice Goes UP (↗)", icon: "↗️", theme: "emerald" },
            cat2: { id: "down", label: "Voice Goes DOWN (↘)", icon: "↘️", theme: "indigo" }
          },
          items: [
            { id: "u1-s1", label: "Are you new here?", category: "up", icon: "❓" },
            { id: "u1-s2", label: "My name is Rina.", category: "down", icon: "💬" },
            { id: "u1-s3", label: "Can you speak English?", category: "up", icon: "🗣️" },
            { id: "u1-s4", label: "What about your hobby?", category: "down", icon: "🎨" },
            { id: "u1-s5", label: "Do you like fruits?", category: "up", icon: "🍎" },
            { id: "u1-s6", label: "Why are you late today?", category: "down", icon: "⏰" }
          ]
        },
        punctuationDrill: {
          instruction: "সঠিক বিরামচিহ্ন (?, !, .) বসিয়ে লাইব্রেরির সংলাপগুলো সম্পূর্ণ করো:",
          challenges: [
            {
              id: "u1-p1",
              sentenceBefore: "What kind of books do you like to read",
              missingMark: "?",
              meaning: "তুমি কোন ধরনের বই পড়তে পছন্দ করো?",
              options: ["?", ".", "!"]
            },
            {
              id: "u1-p2",
              sentenceBefore: "That sounds wonderful",
              missingMark: "!",
              meaning: "শুনে তো দারুণ লাগছে!",
              options: ["!", "?", ","]
            },
            {
              id: "u1-p3",
              sentenceBefore: "I enjoy reading biographies of famous people",
              missingMark: ".",
              meaning: "আমি বিখ্যাত ব্যক্তিদের জীবনী পড়তে পছন্দ করি।",
              options: [".", "?", "!"]
            }
          ]
        }
      },
      teacherNotes: "হাতের ইশারায় ওপরে (↗) ও নিচে (↘) দেখিয়ে Activity 3.3.1-এর ৯টি বাক্য ক্লাসে অনুশীলন করান।",
      quickTeachingSteps: [
        "ধাপ ১: Yes/No প্রশ্ন বনাম Wh-প্রশ্নে কণ্ঠস্বরের পার্থক্য করে শোনান।",
        "ধাপ ২: সর্টিং গেমে শিক্ষার্থীদের দিয়ে ৬টি বাক্য সঠিক কলামে সাজান।",
        "ধাপ ৩: বিরামচিহ্ন ড্রিলটি সমাধান করান।"
      ]
    },
    {
      id: 8,
      title: "4.1 Review Session, Quiz & 20-Mark Worksheet",
      subtitle: "ইউনিট ১ পুনরালোচনা, দ্রুত কুইজ ও প্রিন্টেবল মূল্যায়নপত্র (পৃষ্ঠা ৬)",
      phase: "৭. মূল্যায়ন ও সমাপ্তি (Review & Assessment • Session 5)",
      duration: "৫ মিনিট",
      themeColor: "from-slate-800 to-emerald-900",
      imageEmoji: "🏆 📝 🌟",
      sceneType: "summary",
      hasVisualStage: true,
      content: {
        englishText: [
          "Unit 1 Summary (pp. 1–6):",
          "• Rina likes science fiction, Omar enjoys biographies, and Rupa loves storybooks & science fiction.",
          "• Stressed syllables are spoken with extra force (en-JOY, WON-der-ful, com-PU-ter).",
          "• Voice goes UP (↗) in greetings and Yes/No questions, and DOWN (↘) in statements and Wh-questions."
        ],
        banglaExplanation: "অভিনন্দন! তোমরা ৫ম শ্রেণির নতুন ইংরেজি বইয়ের Unit 1: At the Library সম্পূর্ণ করেছ। নিচের কুইজটির উত্তর দাও এবং প্রিন্টেবল ২০ নম্বরের ওয়ার্কশিটটি অনুশীলন করো।",
        quiz: {
          question: "Why couldn't Rupa borrow any books from the library today?",
          options: [
            "The library was closed",
            "She was waiting for her library card",
            "There were no storybooks on the shelf",
            "She forgot her school bag"
          ],
          answer: "She was waiting for her library card",
          hint: "রুপা রিনাকে বলেছিল: 'No, I couldn't. I am waiting for the library card.'"
        }
      },
      teacherNotes: "শিক্ষক সহায়িকার Session 05 (Review Session) অনুসারে পিছিয়ে পড়া শিক্ষার্থীদের দিয়ে সংলাপ ও সিলেবল ক্ল্যাপ গেমটি আরেকবার পুনরালোচনা করান।",
      quickTeachingSteps: [
        "ধাপ ১: কুইজটির মাধ্যমে মূল পাঠের বোধগম্যতা যাচাই করুন।",
        "ধাপ ২: Activity 4.1 অনুযায়ী সঠিক stress ও intonation-সহ সংলাপটি অভিনয় করান।",
        "ধাপ ৩: ওয়ার্কশিট বাটনে ক্লিক করে ২০ নম্বরের মূল্যায়নপত্র প্রিন্ট বা সমাধান করতে দিন।"
      ]
    }
  ],
  worksheetCompanion: {
    schoolHeader: "প্রাথমিক পাঠশালা ডিজিটাল মূল্যায়ন পরীক্ষা ২০২৬",
    examTitle: "Class 5 English Evaluation — Unit 1: At the Library (pp. 1–6)",
    classGrade: "Class 5 (৫ম শ্রেণি)",
    subject: "English for Today (2026 Syllabus)",
    time: "২৫ মিনিট",
    marks: 20,
    sections: [
      {
        type: "matching",
        title: "Section A: Column Matching (5 Marks)",
        instruction: "Column A-এর সাথে Column B-এর সঠিক তথ্যের মিল করো:",
        content: [
          { a: "1. Rupa's family has just moved", b: "a. biographies of famous people." },
          { a: "2. Omar enjoys reading", b: "b. to this neighbourhood." },
          { a: "3. Rina finds science fiction", b: "c. goes up (↗) at the end." },
          { a: "4. Rupa is waiting for", b: "d. very interesting." },
          { a: "5. In Yes/No questions, our voice", b: "e. the library card." }
        ]
      },
      {
        type: "fillBlanks",
        title: "Section B: Fill in the Blanks (5 Marks)",
        instruction: "ব্র্যাকেটের উপযুক্ত শব্দ বসিয়ে শূন্যস্থান পূরণ করো: [ storybooks, bookshelf, down, tomorrow, public ]",
        content: [
          "1. Rina and Omar have come to the ____________ library.",
          "2. Rupa was looking for some books on the ____________.",
          "3. Rupa loves to read ____________ and science fiction.",
          "4. They will come to the library again ____________ after school.",
          "5. In statements and Wh-questions, our voice usually goes ____________ (↘)."
        ]
      },
      {
        type: "trueFalse",
        title: "Section C: True or False (5 Marks)",
        instruction: "বাক্যটি সঠিক হলে True এবং ভুল হলে False লেখো:",
        content: [
          "1. Rina and Omar met Rupa at the railway station. ( __________ )",
          "2. Omar likes reading biographies of famous people. ( __________ )",
          "3. Rupa borrowed two storybooks today. ( __________ )",
          "4. In the word 'WON-der-ful', the first syllable is stressed. ( __________ )",
          "5. In the question 'Are you new here?', our voice goes up. ( __________ )"
        ]
      },
      {
        type: "shortQuestions",
        title: "Section D: Short Answer Questions (5 Marks)",
        instruction: "পৃষ্ঠা ৩-এর Activity 2.1 অনুযায়ী সংক্ষিপ্ত উত্তর লেখো:",
        content: [
          "1. Where are Rina and Omar, and why do they go there?\n   Answer: ________________________________________________________________",
          "2. What kinds of books do Rina, Omar, and Rupa like to read?\n   Answer: ________________________________________________________________",
          "3. Mark the stressed syllables in capital letters: (a) computer  (b) tomorrow\n   Answer: ________________________________________________________________"
        ]
      }
    ]
  }
};

// =========================================================================
// UNIT 2: OUR SCHOOL GARDEN (pp. 7–11 | TG Sessions 6–10)
// =========================================================================
export const C5_U2_OUR_SCHOOL_GARDEN_DECK: SlideDeck = {
  id: "c5-u2-our-school-garden",
  grade: "Class 5 (৫ম শ্রেণি)",
  subject: "English for Today",
  unit: "Unit 2: Our School Garden",
  lesson: "Activities 1.1–4.4: School Garden, Common & Collective Nouns",
  topic: "Taking Care of Our School Garden, Word Categories, Common & Collective Nouns (pp. 7–11)",
  category: "english",
  thumbnailEmoji: "🌻 🦋 🧑‍🌾",
  totalSlides: 8,
  slides: [
    {
      id: 1,
      title: "Unit 2: Our School Garden (Warm-up)",
      subtitle: "খেলার মাঠের সামনে আমাদের সুন্দর স্কুল বাগান (পৃষ্ঠা ৭)",
      phase: "১. প্রাক-পাঠ ও ছবি আলোচনা (Warm-up • Session 6)",
      duration: "৪ মিনিট",
      themeColor: "from-emerald-600 to-green-700",
      imageEmoji: "🏫 🌻 🦋",
      sceneType: "summer",
      hasVisualStage: true,
      content: {
        englishText: [
          "Have you ever made or worked in a garden at school or home?",
          "Look at the colourful school garden on page 7 of your textbook!",
          "Students work together to water plants, remove weeds, and keep the garden blooming.",
          "Today we will read 'Our School Garden' and learn Common & Collective Nouns!"
        ],
        banglaExplanation: "তোমাদের বিদ্যালয়ে বা বাড়িতে কি সুন্দর ফুলের বাগান আছে? পাঠ্যবইয়ের পৃষ্ঠা ৭-এর ছবিতে দেখা যাচ্ছে বিদ্যালয়ের বড় খেলার মাঠের সামনে বেড়া ঘেরা একটি চমৎকার বাগান—যেখানে গোলাপ, সূর্যমুখী, বেলি ও গাঁদা ফুল ফুটে আছে এবং প্রজাপতির দল উড়ে বেড়াচ্ছে।",
        activityTask: "তোমার চেনা ৪টি ফুল ও ২টি বাগানের যন্ত্রের ইংরেজি নাম বন্ধুকে বলো।"
      },
      teacherNotes: "শিক্ষক সহায়িকা (Session 06) অনুসারে 'Have you ever made a garden?' প্রশ্ন করে পাঠের সূচনা করুন এবং swarm, flock, spades, rakes শব্দগুলো প্রি-টিচ করুন।",
      quickTeachingSteps: [
        "ধাপ ১: পৃষ্ঠা ৭-এর ছবিটি দেখিয়ে ফুল, বেড়া ও প্রজাপতি শনাক্ত করান।",
        "ধাপ ২: বাগান পরিচর্যায় শিক্ষার্থীরা কী কী কাজ করে তা জিজ্ঞেস করুন।",
        "ধাপ ৩: মূল অনুচ্ছেদ পাঠের জন্য প্রস্তুত করুন।"
      ]
    },
    {
      id: 2,
      title: "1.1 Reading Part 1: Flowers, Butterflies & Birds",
      subtitle: "বাগানের ফুল, প্রজাপতির ঝাঁক, ব্যাঙ ও পাখির কলকাকলি (পৃষ্ঠা ৭)",
      phase: "২. সরব পাঠ ও অর্থবোধ (Reading Part 1 • Session 6)",
      duration: "৬ মিনিট",
      themeColor: "from-green-600 to-teal-700",
      imageEmoji: "🌹 🦋 🐦",
      sceneType: "reading",
      hasVisualStage: true,
      content: {
        englishText: [
          "Our school has a lovely garden in front of the big playground. A fence encloses the garden.",
          "In the garden, there are many beautiful flowers like roses, sunflowers, jasmines and marigolds.",
          "A swarm of butterflies dances on the flowers. It makes the garden look very beautiful.",
          "There is a ditch near the corner of the garden. A group of frogs live there.",
          "Sometimes, we see a flock of birds sitting on the nearby trees, singing sweet songs."
        ],
        banglaExplanation: "আমাদের বিদ্যালয়ের বড় খেলার মাঠের সামনে একটি চমৎকার বাগান আছে। একটি বেড়া (fence) বাগানটিকে ঘিরে রেখেছে। বাগানে গোলাপ, সূর্যমুখী, জুঁই/বেলি ও গাঁদার মতো অনেক সুন্দর ফুল রয়েছে। ফুলের ওপর একঝাঁক প্রজাপতি (a swarm of butterflies) নেচে বেড়ায়। বাগানের এক কোণের কাছে একটি নালা বা ডোবা (ditch) আছে, যেখানে একদল ব্যাঙ (a group of frogs) বাস করে। কখনো কখনো পাশের গাছে একঝাঁক পাখিকে (a flock of birds) মিষ্টি গান গাইতে দেখা যায়।"
      },
      teacherNotes: "পাঠের সময় মোটা হরফের সমষ্টিবাচক শব্দগুলো—swarm, group, flock—শিক্ষার্থীদের আঙুল দিয়ে চিহ্নিত করতে বলুন।",
      quickTeachingSteps: [
        "ধাপ ১: সঠিক উচ্চারণ ও বিরামচিহ্ন মেনে অনুচ্ছেদটি ২ বার পড়ে শোনান।",
        "ধাপ ২: চারটি ফুলের নাম (roses, sunflowers, jasmines, marigolds) উচ্চারণ করান।",
        "ধাপ ৩: কোথায় ব্যাঙ থাকে এবং কারা ফুলের ওপর নাচে তা প্রশ্ন করে যাচাই করুন।"
      ]
    },
    {
      id: 3,
      title: "1.1 Reading Part 2: Tools, Compost & Joy",
      subtitle: "বাগানের যন্ত্রপাতি, জৈব সার ও দলগত পরিচর্যা (পৃষ্ঠা ৭)",
      phase: "২. সরব পাঠ ও নৈতিক শিক্ষা (Reading Part 2 • Session 6)",
      duration: "৬ মিনিট",
      themeColor: "from-teal-600 to-emerald-800",
      imageEmoji: "🧑‍🌾 🪴 💚",
      sceneType: "reading",
      hasVisualStage: true,
      content: {
        englishText: [
          "We take care of the garden regularly. On a selected day, students from each class work together to clean the garden.",
          "We use a set of gardening tools like spades, rakes, and sickles.",
          "We water the plants and remove the weeds regularly. We also add compost to the soil for making it fertile.",
          "The garden is full of plants and flowers. They give us joy and happiness. We love working in our school garden."
        ],
        banglaExplanation: "আমরা নিয়মিত বাগানের যত্ন নিই। নির্ধারিত দিনে প্রতিটি শ্রেণির শিক্ষার্থীরা মিলেমিশে বাগান পরিষ্কার করে। আমরা কোদাল (spades), আঁচড়া (rakes) এবং কাস্তের (sickles) মতো এক সেট বাগানের যন্ত্রপাতি (a set of gardening tools) ব্যবহার করি। আমরা নিয়মিত গাছে পানি দিই ও আগাছা (weeds) পরিষ্কার করি। মাটিকে উর্বর (fertile) করার জন্য আমরা জৈব সার (compost) মেশাই। বাগানটি আমাদের আনন্দ ও সুখ দেয়!",
        debatePrompt: {
          title: "পরিবেশবান্ধব বাগান (Eco-Friendly Gardening)",
          question: "স্কুলের বাগানের মাটি উর্বর করতে কোনটি ব্যবহার করা সবচেয়ে উত্তম?",
          optionA: {
            label: "প্রাকৃতিক জৈব সার (Compost)",
            statLabel: "মাটি ও প্রজাপতি বান্ধব",
            reason: "পাতা ও সবজির খোসা পচানো জৈব সার মাটিকে প্রাকৃতিকভাবে উর্বর রাখে এবং প্রজাপতি ও পাখির কোনো ক্ষতি করে না।"
          },
          optionB: {
            label: "শুধু নিয়মিত পানি ও আগাছা পরিষ্কার",
            statLabel: "পরিচ্ছন্ন পরিচর্যা",
            reason: "নিয়মিত আগাছা তুলে পানি দিলেও গাছ সতেজ থাকে, তবে পুষ্টির জন্য জৈব সার যোগ করলে ফুল আরও ভালো ফোটে।"
          },
          teacherTip: "বাগানের কাজে ছেলে-মেয়ে নির্বিশেষে সব শিক্ষার্থীর দলগত অংশগ্রহণকে উৎসাহিত করুন।"
        }
      },
      teacherNotes: "spades (কোদাল), rakes (আঁচড়া), sickles (কাস্তে), weeds (আগাছা) ও compost (জৈব সার)—শব্দগুলোর বাস্তব ধারণা দিন।",
      quickTeachingSteps: [
        "ধাপ ১: দ্বিতীয় অংশটি শিক্ষার্থীদের জোড়ায় সরব পাঠ করতে দিন।",
        "ধাপ ২: মাটি উর্বর করতে কী মেশানো হয় ('compost') তা জিজ্ঞেস করুন।",
        "ধাপ ৩: দলগতভাবে বিদ্যালয় প্রাঙ্গণ সবুজ রাখার গুরুত্ব আলোচনা করুন।"
      ]
    },
    {
      id: 4,
      title: "2.1 & 2.2 Vocabulary, Categories & Matching",
      subtitle: "শব্দভাণ্ডার, শব্দের শ্রেণিবিভাগ ও সমষ্টিবাচক ফ্রেজ মিলকরণ (পৃষ্ঠা ৮)",
      phase: "৩. শব্দার্থ ও শ্রেণিকরণ (Vocabulary & Matching • Sessions 6–7)",
      duration: "৬ মিনিট",
      themeColor: "from-amber-600 to-emerald-700",
      imageEmoji: "🗂️ 🔤 🌿",
      sceneType: "vocabulary",
      hasVisualStage: true,
      content: {
        englishText: [
          "Activity 2.1 Categories: a) rose, sunflower, jasmine, marigold → flower | b) spade, rake, sickle → gardening tools | c) Rayan, Jeba, Goutam, Mong → student/person | d) cow, goat, sheep, buffalo → animal | e) magpie, pigeon, crow, parrot → bird | f) mango, jackfruit, litchi, banana → fruit.",
          "Activity 2.2 Phrase Matching: a) A swarm of butterflies/bees • b) A group of frogs • c) A set of gardening tools • d) A flock of birds • e) A bunch of flowers."
        ],
        banglaExplanation: "পৃষ্ঠা ৮-এর Activity 2.1-এ বিভিন্ন নামের সাধারণ শ্রেণি (Category) এবং Activity 2.2-এ কোন সমষ্টিবাচক শব্দগুচ্ছ কার সাথে বসে তা দেওয়া হয়েছে। নিচের শব্দকার্ডগুলোতে ক্লিক করে উচ্চারণ ও অর্থ শুনে নাও:",
        vocabulary: [
          {
            word: "Encloses",
            syllables: ["en", "CLO", "ses"],
            phonetic: "/ɪnˈkləʊ.zɪz/",
            meaning: "ঘিরে রাখে / বেষ্টন করে",
            partOfSpeech: "Verb",
            example: "A fence encloses the lovely school garden.",
            icon: "🚧"
          },
          {
            word: "Swarm",
            syllables: ["swarm"],
            phonetic: "/swɔːm/",
            meaning: "পতঙ্গ বা মৌমাছির ঝাঁক",
            partOfSpeech: "Collective Noun",
            example: "A swarm of butterflies dances on the flowers.",
            icon: "🦋"
          },
          {
            word: "Ditch",
            syllables: ["ditch"],
            phonetic: "/dɪtʃ/",
            meaning: "নালা / ছোট ডোবা",
            partOfSpeech: "Noun",
            example: "There is a ditch near the corner of the garden.",
            icon: "🐸"
          },
          {
            word: "Spade",
            syllables: ["spade"],
            phonetic: "/speɪd/",
            meaning: "কোদাল (মাটি খোঁড়ার যন্ত্র)",
            partOfSpeech: "Noun",
            example: "We use spades, rakes, and sickles in the garden.",
            icon: "⛏️"
          },
          {
            word: "Compost",
            syllables: ["COM", "post"],
            phonetic: "/ˈkɒm.pɒst/",
            meaning: "জৈব সার",
            partOfSpeech: "Noun",
            example: "We add compost to the soil to make it fertile.",
            icon: "🌱"
          },
          {
            word: "Fertile",
            syllables: ["FER", "tile"],
            phonetic: "/ˈfɜː.taɪl/",
            meaning: "উর্বর (যে মাটিতে ভালো ফসল ফলে)",
            partOfSpeech: "Adjective",
            example: "Compost makes the garden soil fertile.",
            icon: "🌾"
          }
        ]
      },
      teacherNotes: "শিক্ষক সহায়িকার Session 06 অনুসারে দুই দলের মধ্যে Activity 2.1-এর শব্দ বলে দ্রুত Category বলার কুইজ গেম খেলান।",
      quickTeachingSteps: [
        "ধাপ ১: ফ্ল্যাশকার্ডগুলোর উচ্চারণ ও অর্থ অনুশীলন করান।",
        "ধাপ ২: Activity 2.1-এর ৬টি সারির Category মুখে বলাতে সহায়তা করুন।",
        "ধাপ ৩: Activity 2.2-এর ৫টি ফ্রেজ (A swarm of, A bunch of...) মিল করান।"
      ]
    },
    {
      id: 5,
      title: "3.1 Language Focus: Common Noun & Collective Noun",
      subtitle: "সাধারণ বিশেষ্য ও সমষ্টিবাচক বিশেষ্য চেনার নিয়ম ও উদাহরণ (পৃষ্ঠা ৯)",
      phase: "৪. ব্যাকরণ পাঠ (Language Focus • Session 7)",
      duration: "৭ মিনিট",
      themeColor: "from-indigo-600 to-blue-700",
      imageEmoji: "📚 👥 🐑",
      sceneType: "grammar",
      hasVisualStage: true,
      content: {
        englishText: [
          "• Common Noun: A general name of an object, place, group, or item — e.g., pen, school, students, fuel, garden, flower, plant.",
          "• Collective Noun: The name of a specific group of people, animals, or things:",
          "  1. Group of people: a band of musicians • a board of directors • a team of actors • class.",
          "  2. Group of animals: a flock of sheep/birds • a herd of deer/cows • a pack of wild dogs • a swarm of butterflies/bees.",
          "  3. Group of things: a pair of shoes • a fleet of ships • a bunch of flowers • a set of tools."
        ],
        banglaExplanation: "যে বিশেষ্য পদ দ্বারা কোনো বস্তু, স্থান বা প্রাণীর সাধারণ নাম বোঝায় তাকে Common Noun বলে (যেমন: pen, school, flower, cow)। আর যে বিশেষ্য পদ দ্বারা মানুষ, প্রাণী বা বস্তুর একটি নির্দিষ্ট দল বা সমষ্টিকে বোঝায় তাকে Collective Noun বলে (যেমন: band, team, flock, herd, pack, swarm, pair, fleet, bunch, set)।",
        activityTask: "বাম পাশের 'Collective Noun ল্যাব'-এ ক্লিক করে মানুষ, প্রাণী ও বস্তুর সমষ্টিবাচক শব্দগুলো পরীক্ষা করো!"
      },
      teacherNotes: "শিক্ষক সহায়িকার 'Beep and Snap' গেমটি খেলান: Common Noun শুনলে শিক্ষার্থীরা 'Beep' বলবে আর Collective Noun শুনলে 'Snap' বলবে!",
      quickTeachingSteps: [
        "ধাপ ১: Common ও Collective Noun-এর সংজ্ঞা ও পার্থক্য বোর্ডে দেখান।",
        "ধাপ ২: পৃষ্ঠা ৯-এর ৩ কলামের ছকটি (people, animals, things) সরব পাঠ করান।",
        "ধাপ ৩: 'Beep' ও 'Snap' গেম খেলিয়ে তাৎক্ষণিক ধারণা যাচাই করুন।"
      ]
    },
    {
      id: 6,
      title: "4.1 & 4.2 Collective Noun Practice & Sorting Game",
      subtitle: "বাক্য থেকে Common ও Collective Noun খুঁজে আলাদা করার খেলা (পৃষ্ঠা ১০)",
      phase: "৫. ব্যাকরণ অনুশীলন (Grammar Practice • Session 8)",
      duration: "৬ মিনিট",
      themeColor: "from-emerald-600 to-cyan-700",
      imageEmoji: "🎯 🧩 🏆",
      sceneType: "activity",
      hasVisualStage: true,
      content: {
        englishText: [
          "Activity 4.1 Answers: a) A group of people is working in the field. b) We saw a swarm of butterflies flying over the flowers. c) There is a flock of birds on the trees. d) We used a set of gardening tools to clean the garden. e) She bought a pair of shoes.",
          "Activity 4.2 Noun Finder: a) Common: museum, students | Collective: group • b) Common: dog, hens, yard | Collective: flock • c) Common: teacher, pencils | Collective: box, class • d) Common: musicians, songs | Collective: band • e) Common: bees, tree | Collective: swarm."
        ],
        banglaExplanation: "পৃষ্ঠা ১০-এর Activity 4.1-এ শূন্যস্থানে সঠিক Collective Noun বসানো এবং Activity 4.2-এ বাক্য থেকে Common Noun ও Collective Noun আলাদা করে ছকে লেখার অনুশীলন দেওয়া হয়েছে। নিচের সর্টিং গেমে শব্দগুলো সঠিক ঘরে সাজাও!",
        sortingGame: {
          instruction: "Activity 4.2 (পৃষ্ঠা ১০) অনুযায়ী নিচের শব্দগুলো Common Noun ও Collective Noun ঘরে ভাগ করো:",
          categories: {
            cat1: { id: "common", label: "Common Noun (সাধারণ বিশেষ্য)", icon: "🏫", theme: "sky" },
            cat2: { id: "collective", label: "Collective Noun (সমষ্টিবাচক)", icon: "🦋", theme: "emerald" }
          },
          items: [
            { id: "u2-n1", label: "museum / students", category: "common", icon: "🏛️" },
            { id: "u2-n2", label: "swarm (of bees)", category: "collective", icon: "🐝" },
            { id: "u2-n3", label: "gardener / flowers", category: "common", icon: "🌻" },
            { id: "u2-n4", label: "flock (of hens/birds)", category: "collective", icon: "🐦" },
            { id: "u2-n5", label: "musicians / pencils", category: "common", icon: "✏️" },
            { id: "u2-n6", label: "band / herd / fleet", category: "collective", icon: "🚢" }
          ]
        }
      },
      teacherNotes: "দলে ভাগ করে Activity 4.2-এর দুই কলামের ছকটি খাতায় তৈরি করান এবং এক দলকে অন্য দলের খাতা মিলিয়ে দেখতে বলুন।",
      quickTeachingSteps: [
        "ধাপ ১: প্রথমে Activity 4.1-এর ৫টি শূন্যস্থান মুখে সমাধান করান।",
        "ধাপ ২: সর্টিং গেমের মাধ্যমে Common বনাম Collective Noun যাচাই করান।",
        "ধাপ ৩: শিক্ষার্থীদের নতুন একটি Collective Noun বাক্য তৈরি করতে বলুন।"
      ]
    },
    {
      id: 7,
      title: "4.3 & 4.4 Rearranging Jumbled Sentences & Zoo Writing",
      subtitle: "এলোমেলো শব্দ সাজিয়ে অর্থপূর্ণ বাক্য গঠন ও চিড়িয়াখানা ভ্রমণ লিখন (পৃষ্ঠা ১১)",
      phase: "৬. বাক্য গঠন ও লিখন (Guided Writing • Session 9)",
      duration: "৬ মিনিট",
      themeColor: "from-violet-600 to-indigo-700",
      imageEmoji: "✍️ 🦌 🌳",
      sceneType: "activity",
      hasVisualStage: true,
      content: {
        englishText: [
          "Activity 4.3 Solved Sentences (Click 🧩 next to any sentence to play the Sentence Builder Puzzle!):",
          "a) It is raining outside.",
          "b) The sun sets behind the mountains.",
          "c) The stars twinkle brightly in the night.",
          "d) Beautiful flowers bloom in the garden.",
          "e) She is eating banana for breakfast.",
          "f) Setu and Fatima were late for the class.",
          "g) The little girl was very excited to visit the zoo.",
          "Activity 4.4 Model (Farm/Zoo): A herd of cows is grazing in the green field. We saw a flock of colourful birds on a tall tree."
        ],
        banglaExplanation: "পৃষ্ঠা ১১-এর Activity 4.3-এ এলোমেলো শব্দগুলো সাজিয়ে অর্থপূর্ণ বাক্য তৈরি করা হয়েছে। যেকোনো বাক্যের পাশে থাকা পাজল (🧩) আইকনে ক্লিক করে তুমি নিজেই শব্দ সাজানোর খেলাটি খেলতে পারো! এছাড়া Activity 4.4 অনুযায়ী খামার বা চিড়িয়াখানা ভ্রমণের ৪টি বাক্যে Common Noun-এর নিচে দাগ ও Collective Noun-এ গোল চিহ্ন দিতে হবে।",
        punctuationDrill: {
          instruction: "সঠিক বিরামচিহ্ন বসিয়ে বাগান ও প্রকৃতির বাক্যগুলো সম্পূর্ণ করো:",
          challenges: [
            {
              id: "u2-p1",
              sentenceBefore: "In the garden, there are roses, sunflowers, jasmines and marigolds",
              missingMark: ".",
              meaning: "বাগানে গোলাপ, সূর্যমুখী, জুঁই ও গাঁদা ফুল আছে।",
              options: [".", "?", "!"]
            },
            {
              id: "u2-p2",
              sentenceBefore: "Have you ever visited a farm or a zoo",
              missingMark: "?",
              meaning: "তুমি কি কখনো খামার বা চিড়িয়াখানায় গিয়েছ?",
              options: ["?", ".", "!"]
            },
            {
              id: "u2-p3",
              sentenceBefore: "What a lovely school garden it is",
              missingMark: "!",
              meaning: "কী চমৎকার একটি স্কুল বাগান এটি!",
              options: ["!", "?", "."]
            }
          ]
        }
      },
      teacherNotes: "শিক্ষার্থীদের বাক্যের পাশে থাকা 🧩 (Sentence Builder Puzzle) বাটন ব্যবহার করে Activity 4.3-এর বাক্যগুলো সাজাতে দিন।",
      quickTeachingSteps: [
        "ধাপ ১: এলোমেলো শব্দ সাজানোর সময় Subject + Verb + Object ক্রম মনে করিয়ে দিন।",
        "ধাপ ২: পাজল বাটনে ক্লিক করে ২–৩টি বাক্য ক্লাসে সাজিয়ে দেখান।",
        "ধাপ ৩: Activity 4.4 অনুযায়ী খামার/চিড়িয়াখানার ওপর ৪টি বাক্য লেখার নির্দেশনা দিন।"
      ]
    },
    {
      id: 8,
      title: "Review Session, Quiz & 20-Mark Worksheet",
      subtitle: "ইউনিট ২ পুনরালোচনা, কুইজ ও পূর্ণাঙ্গ মূল্যায়নপত্র (পৃষ্ঠা ৭–১১)",
      phase: "৭. মূল্যায়ন ও সমাপ্তি (Review • Session 10)",
      duration: "৪ মিনিট",
      themeColor: "from-slate-800 to-green-900",
      imageEmoji: "🏆 🌻 📝",
      sceneType: "summary",
      hasVisualStage: true,
      content: {
        englishText: [
          "Unit 2 Key Takeaways (pp. 7–11):",
          "• Students clean the garden using a set of tools (spades, rakes, sickles) and add compost for fertile soil.",
          "• Common nouns name general items (school, garden, flower, cow).",
          "• Collective nouns name groups (swarm, flock, herd, band, fleet, bunch, pair, set)."
        ],
        banglaExplanation: "দারুণ! তোমরা Unit 2: Our School Garden সফলভাবে সম্পন্ন করেছ। এখন নিচের কুইজটির উত্তর দাও এবং প্রিন্টেবল ২০ নম্বরের ওয়ার্কশিটটি সমাধান করো।",
        quiz: {
          question: "Which collective noun correctly completes: 'A ________ of butterflies dances on the flowers'?",
          options: ["fleet", "swarm", "herd", "band"],
          answer: "swarm",
          hint: "প্রজাপতি বা মৌমাছির ঝাঁক বোঝাতে 'a swarm of butterflies/bees' ব্যবহৃত হয়।"
        }
      },
      teacherNotes: "শিক্ষক সহায়িকার Session 10 অনুযায়ী পুরো ইউনিটের শব্দার্থ ও Collective Noun-এর তালিকা দ্রুত রিভিশন করান।",
      quickTeachingSteps: [
        "ধাপ ১: কুইজটির উত্তর যাচাই করুন।",
        "ধাপ ২: ৫টি প্রধান Collective Noun সমস্বরে বলান।",
        "ধাপ ৩: ২০ নম্বরের ওয়ার্কশিটটি ক্লাসে বা বাড়ির কাজে প্রদান করুন।"
      ]
    }
  ],
  worksheetCompanion: {
    schoolHeader: "প্রাথমিক পাঠশালা ডিজিটাল মূল্যায়ন পরীক্ষা ২০২৬",
    examTitle: "Class 5 English Evaluation — Unit 2: Our School Garden (pp. 7–11)",
    classGrade: "Class 5 (৫ম শ্রেণি)",
    subject: "English for Today (2026 Syllabus)",
    time: "২৫ মিনিট",
    marks: 20,
    sections: [
      {
        type: "matching",
        title: "Section A: Match Collective Phrases (Activity 2.2 — 5 Marks)",
        instruction: "Column A-এর সমষ্টিবাচক শব্দগুচ্ছের সাথে Column B-এর সঠিক শব্দের মিল করো:",
        content: [
          { a: "1. A swarm of", b: "a. gardening tools" },
          { a: "2. A group of", b: "b. butterflies / bees" },
          { a: "3. A set of", b: "c. flowers" },
          { a: "4. A flock of", b: "d. frogs" },
          { a: "5. A bunch of", b: "e. birds / sheep" }
        ]
      },
      {
        type: "fillBlanks",
        title: "Section B: Fill in the Blanks with Collective Nouns (Activity 4.1 — 5 Marks)",
        instruction: "বক্স থেকে সঠিক Collective Noun বসিয়ে শূন্যস্থান পূরণ করো: [ swarm, flock, group, pair, set ]",
        content: [
          "1. A ____________ of people is working in the field.",
          "2. We saw a ____________ of butterflies flying over the flowers.",
          "3. There is a ____________ of birds on the trees.",
          "4. We used a ____________ of gardening tools to clean the garden.",
          "5. She bought a ____________ of shoes."
        ]
      },
      {
        type: "trueFalse",
        title: "Section C: True or False (5 Marks)",
        instruction: "পাঠ্যবইয়ের অনুচ্ছেদ অনুযায়ী সত্য হলে True এবং মিথ্যা হলে False লেখো:",
        content: [
          "1. The school garden is behind the school building. ( __________ )",
          "2. A group of frogs live in a ditch near the corner of the garden. ( __________ )",
          "3. Students add compost to the soil to make it fertile. ( __________ )",
          "4. In 'A herd of deer', the word 'herd' is a common noun. ( __________ )",
          "5. Spades, rakes, and sickles are gardening tools. ( __________ )"
        ]
      },
      {
        type: "shortQuestions",
        title: "Section D: Rearrange & Short Writing (5 Marks)",
        instruction: "নিচের এলোমেলো শব্দগুলো সাজিয়ে বাক্য লেখো এবং প্রশ্নের উত্তর দাও:",
        content: [
          "1. Rearrange: the / sets / sun / behind / the mountains\n   Answer: ________________________________________________________________",
          "2. Rearrange: in the garden / beautiful / flowers / bloom\n   Answer: ________________________________________________________________",
          "3. How do students take care of their school garden regularly?\n   Answer: ________________________________________________________________"
        ]
      }
    ]
  }
};

// =========================================================================
// UNIT 3: BE QUIET, PLEASE (pp. 12–15 | TG Sessions 11–14)
// =========================================================================
export const C5_U3_BE_QUIET_PLEASE_DECK: SlideDeck = {
  id: "c5-u3-be-quiet-please",
  grade: "Class 5 (৫ম শ্রেণি)",
  subject: "English for Today",
  unit: "Unit 3: Be Quiet, Please",
  lesson: "Activities 1.1–4.1: Playing Quietly, Antonyms & Imperative Sentences",
  topic: "Erhan & Rayan Dialogue, Opposite Words (Antonyms) & Imperative Sentences (pp. 12–15)",
  category: "english",
  thumbnailEmoji: "🤫 🎯 💬",
  totalSlides: 8,
  slides: [
    {
      id: 1,
      title: "Unit 3: Be Quiet, Please (Orientation)",
      subtitle: "ছোট বোন ঘুমানোর সময় নিচু স্বরে কথা বলা ও শিষ্টাচার (পৃষ্ঠা ১২)",
      phase: "১. প্রাক-পাঠ ও পরিস্থিতি অনুধাবন (Warm-up • Session 11)",
      duration: "৪ মিনিট",
      themeColor: "from-sky-600 to-indigo-700",
      imageEmoji: "🚪 🤫 👶",
      sceneType: "dialogue",
      hasVisualStage: true,
      content: {
        englishText: [
          "Have you ever gone to your friend's house to play indoor games like carrom or chess?",
          "Look at page 12: Erhan has come to play at Rayan's home.",
          "Rayan's little sister is sleeping in the next room, so Rayan politely asks Erhan to be quiet.",
          "Let's learn polite commands, opposite words (antonyms), and Imperative Sentences!"
        ],
        banglaExplanation: "বন্ধুর বাসায় খেলতে গিয়ে পাশের ঘরে ছোট শিশু বা অসুস্থ কেউ ঘুমিয়ে থাকলে আমাদের কীভাবে কথা বলা উচিত? পৃষ্ঠা ১২-তে এরহান তার বন্ধু রায়ানের বাসায় ক্যারম খেলতে এসেছে। রায়ানের ছোট বোন পাশের ঘরে ঘুমাচ্ছে, তাই রায়ান ভদ্রভাবে এরহানকে নিচু স্বরে কথা বলতে অনুরোধ করে।",
        activityTask: "কাউকে ভদ্রভাবে চুপ থাকতে বা আস্তে কথা বলতে ইংরেজিতে কী বলবে? ('Be quiet, please!' / 'Speak in a low voice.')"
      },
      teacherNotes: "শিক্ষক সহায়িকা (Session 11) অনুসারে পৃষ্ঠা ১২-এর ছবিতে রায়ানের ঠোঁটে আঙুল দিয়ে চুপ থাকার ইশারাটি শিক্ষার্থীদের দেখান এবং quiet, loud, low voice, noisy শব্দগুলো প্রি-টিচ করুন।",
      quickTeachingSteps: [
        "ধাপ ১: ছবিতে রায়ান কেন ঠোঁটে আঙুল দিয়ে রেখেছে তা জিজ্ঞেস করুন।",
        "ধাপ ২: বাসায় বা শ্রেণিকক্ষে ভদ্রভাবে অনুরোধ করার গুরুত্ব বলুন।",
        "ধাপ ৩: Erhan ও Rayan-এর সংলাপ পাঠের প্রস্তুতি নিন।"
      ]
    },
    {
      id: 2,
      title: "1.1 Read and Act Out: Speak in a Low Voice (Part 1)",
      subtitle: "এরহান ও রায়ানের কথোপকথন — প্রথম অংশ (পৃষ্ঠা ১২)",
      phase: "২. সংলাপ পাঠ ও অভিনয় (Dialogue Part 1 • Session 11)",
      duration: "৬ মিনিট",
      themeColor: "from-indigo-600 to-blue-700",
      imageEmoji: "🗣️ 🥛 🤫",
      sceneType: "dialogue",
      hasVisualStage: true,
      content: {
        englishText: [
          "[Erhan has come to play at Rayan's home. Rayan's little sister is sleeping in the next room.]",
          "Erhan speaks loudly at the door, and Rayan gently reminds him not to be noisy.",
          "Erhan feels thirsty and politely asks for a glass of water."
        ],
        banglaExplanation: "এরহান দরজায় এসে উঁচু স্বরে রায়ানকে ডাকে। রায়ান জানায় তার ছোট বোন ঘুমাচ্ছে, তাই যেন নিচু স্বরে কথা বলে। এরহান দুঃখ প্রকাশ করে ক্যারম খেলার প্রস্তাব দেয় এবং পিপাসা লাগায় ভদ্রভাবে এক গ্লাস পানি চায়।",
        dialogue: [
          {
            speaker: "Erhan",
            team: "erhan",
            text: "[Loudly] Hello, Rayan, are you there?",
            avatar: "👦"
          },
          {
            speaker: "Rayan",
            team: "rayan",
            text: "Erhan, be quiet, please! My little sister is sleeping.",
            avatar: "🧑"
          },
          {
            speaker: "Erhan",
            team: "erhan",
            text: "Oh, sorry. I didn't mean to be loud. Let's play carrom.",
            avatar: "👦"
          },
          {
            speaker: "Rayan",
            team: "rayan",
            text: "Okay, but speak in a low voice. Don't be noisy.",
            avatar: "🧑"
          },
          {
            speaker: "Erhan",
            team: "erhan",
            text: "Got it. Give me a glass of water, please. I'm thirsty.",
            avatar: "👦"
          },
          {
            speaker: "Rayan",
            team: "rayan",
            text: "Sure. Here you go. Drink slowly.",
            avatar: "🧑"
          }
        ]
      },
      teacherNotes: "দুজন করে জুটি বাঁধিয়ে Erhan (প্রথম বাক্যে একটু জোরে, পরের বাক্যগুলোতে নিচু স্বরে) এবং Rayan চরিত্রে অভিনয় করান।",
      quickTeachingSteps: [
        "ধাপ ১: স্বরের ওঠানামা ও নিচু স্বরের অভিব্যক্তি বজায় রেখে সংলাপটি পড়ে শোনান।",
        "ধাপ ২: 'Oh, sorry. I didn't mean to be loud.' বাক্যে ভদ্রতা লক্ষ্য করান।",
        "ধাপ ৩: জোড়ায় চরিত্র অদলবদল করে রোলপ্লে করান।"
      ]
    },
    {
      id: 3,
      title: "1.1 Read and Act Out: Getting the Carrom Board (Part 2)",
      subtitle: "ক্যারম বোর্ড খুঁজে বের করা ও পরিষ্কার করে খেলা শুরু (পৃষ্ঠা ১২–১৩)",
      phase: "২. সংলাপ সমাপ্তি (Dialogue Part 2 • Session 11)",
      duration: "৬ মিনিট",
      themeColor: "from-blue-700 to-teal-700",
      imageEmoji: "💡 🧹 🎯",
      sceneType: "dialogue",
      hasVisualStage: true,
      content: {
        englishText: [
          "Erhan prefers warm water instead of cold water.",
          "The carrom board is near the bookshelf in a dark corner, so Rayan turns the light on.",
          "They clean the dirty board together and start playing quietly!"
        ],
        banglaExplanation: "ঠান্ডা পানির বদলে এরহান হালকা গরম (warm) পানি পছন্দ করে। বুকশেলফের কাছে অন্ধকার থাকায় এরহান ক্যারম বোর্ডটি দেখতে পায় না, তখন রায়ান বাতি জ্বালিয়ে দেয়। বোর্ডটি ময়লা থাকায় তারা দুজনে পরিষ্কার করে নীরবে খেলা শুরু করে।",
        dialogue: [
          {
            speaker: "Erhan",
            team: "erhan",
            text: "Thanks. The water is a bit cold. I prefer warm water.",
            avatar: "👦"
          },
          {
            speaker: "Rayan",
            team: "rayan",
            text: "Me too. Now, get the carrom board. It's near the bookshelf, not that far.",
            avatar: "🧑"
          },
          {
            speaker: "Erhan",
            team: "erhan",
            text: "I can't see it. It's dark here.",
            avatar: "👦"
          },
          {
            speaker: "Rayan",
            team: "rayan",
            text: "Oh, I see. Let me turn the light on.",
            avatar: "🧑"
          },
          {
            speaker: "Erhan",
            team: "erhan",
            text: "Found it. Oh no, the board looks dirty.",
            avatar: "👦"
          },
          {
            speaker: "Rayan",
            team: "rayan",
            text: "Let's clean it.",
            avatar: "🧑"
          },
          {
            speaker: "Erhan",
            team: "erhan",
            text: "Done. Let's play. You go first.",
            avatar: "👦"
          },
          {
            speaker: "Rayan",
            team: "rayan",
            text: "Thanks. But remember, don't talk loudly.",
            avatar: "🧑"
          },
          {
            speaker: "Erhan",
            team: "erhan",
            text: "Okay, I'll be quiet.",
            avatar: "👦"
          }
        ],
        debatePrompt: {
          title: "সহমর্মিতা ও দায়িত্ববোধ (Caring at Home)",
          question: "বাসায় কেউ ঘুমালে বা পড়াশোনা করলে খেলাধুলার সময় আমাদের কোন আচরণটি করা উচিত?",
          optionA: {
            label: "নিচু স্বরে ইনডোর গেম খেলা",
            statLabel: "সহমর্মী আচরণ",
            reason: "নিচু স্বরে ক্যারম বা দাবা খেললে আনন্দও হয় আবার অন্যের ঘুম বা পড়াশোনার কোনো ব্যাঘাত ঘটে না।"
          },
          optionB: {
            label: "বাইরে খোলা মাঠে খেলতে যাওয়া",
            statLabel: "শব্দমুক্ত বাসা",
            reason: "দৌড়ঝাঁপ বা শব্দের খেলা হলে ঘরের বদলে খেলার মাঠে গিয়ে খেলাই সবচেয়ে ভালো।"
          },
          teacherTip: "সংলাপের ভেতরে লুকিয়ে থাকা বিপরীত শব্দজোড়াগুলো (cold/warm, near/far, dark/light, dirty/clean, loud/quiet) শিক্ষার্থীদের খুঁজে বের করতে বলুন।"
        }
      },
      teacherNotes: "সংলাপটির শেষ অংশে কীভাবে সমস্যার সমাধান (অন্ধকারে আলো জ্বালানো, ময়লা বোর্ড পরিষ্কার করা) করা হয়েছে তা দেখান।",
      quickTeachingSteps: [
        "ধাপ ১: সংলাপের দ্বিতীয় অংশটি জোড়ায় অভিনয় করান।",
        "ধাপ ২: বাম পাশের ভিজ্যুয়াল স্টেজে আলো, পানি ও শব্দের মিটার টগল করে দেখান।",
        "ধাপ ৩: সংলাপে ব্যবহৃত বিপরীত শব্দগুলো চিহ্নিত করান।"
      ]
    },
    {
      id: 4,
      title: "2.1 & 2.2 Vocabulary & Antonyms (Opposite Words)",
      subtitle: "শব্দভাণ্ডার এবং বিপরীত শব্দ দিয়ে নতুন বাক্য গঠন (পৃষ্ঠা ১৩)",
      phase: "৩. বিপরীত শব্দ অনুশীলন (Antonyms • Session 12)",
      duration: "৬ মিনিট",
      themeColor: "from-amber-600 to-indigo-700",
      imageEmoji: "🔄 🔤 💡",
      sceneType: "vocabulary",
      hasVisualStage: true,
      content: {
        englishText: [
          "Activity 2.1 Opposite Pairs (p. 13): strong ↔ weak • dark ↔ light • near ↔ far • clean ↔ dirty • quiet ↔ loud • cold ↔ warm.",
          "Activity 2.2 Antonym Sentences: a) This water is cold. → This water is warm. • b) The boy is healthy. → The boy is sick/unhealthy. • c) Stop writing, please. → Start writing, please. • d) Rayan is happy today. → Rayan is sad/unhappy today. • e) He writes quickly. → He writes slowly."
        ],
        banglaExplanation: "পৃষ্ঠা ১৩-এর Activity 2.1 ও 2.2-তে বিপরীত শব্দ (Antonyms) এবং রেখাঙ্কিত শব্দের বিপরীত শব্দ বসিয়ে বাক্য তৈরির নিয়ম দেওয়া হয়েছে। নিচের ফ্ল্যাশকার্ডগুলোতে ক্লিক করে উচ্চারণ ও অর্থ শোনো:",
        vocabulary: [
          {
            word: "Quiet",
            syllables: ["QUI", "et"],
            phonetic: "/ˈkwaɪ.ət/",
            meaning: "শান্ত / নীরব (বিপরীত: Loud/Noisy)",
            partOfSpeech: "Adjective",
            example: "Erhan, be quiet, please!",
            icon: "🤫"
          },
          {
            word: "Noisy",
            syllables: ["NOI", "sy"],
            phonetic: "/ˈnɔɪ.zi/",
            meaning: "কোলাহলপূর্ণ / হইচইপূর্ণ",
            partOfSpeech: "Adjective",
            example: "Speak in a low voice. Don't be noisy.",
            icon: "📢"
          },
          {
            word: "Thirsty",
            syllables: ["THIRS", "ty"],
            phonetic: "/ˈθɜː.sti/",
            meaning: "তৃষ্ণার্ত / পিপাসার্ত",
            partOfSpeech: "Adjective",
            example: "Give me a glass of water, please. I'm thirsty.",
            icon: "🥤"
          },
          {
            word: "Prefer",
            syllables: ["pre", "FER"],
            phonetic: "/prɪˈfɜː/",
            meaning: "অধিকতর পছন্দ করা",
            partOfSpeech: "Verb",
            example: "The water is a bit cold. I prefer warm water.",
            icon: "☕"
          },
          {
            word: "Dirty",
            syllables: ["DIR", "ty"],
            phonetic: "/ˈdɜː.ti/",
            meaning: "ময়লা / অপরিষ্কার (বিপরীত: Clean)",
            partOfSpeech: "Adjective",
            example: "Oh no, the carrom board looks dirty.",
            icon: "🧹"
          },
          {
            word: "Slowly",
            syllables: ["SLOW", "ly"],
            phonetic: "/ˈsləʊ.li/",
            meaning: "ধীরে ধীরে (বিপরীত: Quickly)",
            partOfSpeech: "Adverb",
            example: "Here you go. Drink slowly.",
            icon: "🐢"
          }
        ]
      },
      teacherNotes: "শিক্ষক সহায়িকার Session 12 অনুযায়ী একজন শিক্ষার্থী একটি শব্দ বলবে (যেমন 'dark') এবং তার সহপাঠী সাথে সাথে বিপরীত শব্দটি ('light') বলবে।",
      quickTeachingSteps: [
        "ধাপ ১: Activity 2.1-এর ৬ জোড়া বিপরীত শব্দ সমস্বরে পড়ান।",
        "ধাপ ২: জোড়ায় দ্রুত বিপরীত শব্দ বলার কুইজ খেলান।",
        "ধাপ ৩: Activity 2.2-এর ৫টি বাক্য বিপরীত শব্দ দিয়ে রূপান্তর করান।"
      ]
    },
    {
      id: 5,
      title: "3.1 Language Focus: Imperative Sentences",
      subtitle: "আদেশ, নির্দেশ, অনুরোধ ও প্রস্তাবমূলক বাক্যের গঠন (পৃষ্ঠা ১৪)",
      phase: "৪. ব্যাকরণ পাঠ (Language Focus • Session 13)",
      duration: "৬ মিনিট",
      themeColor: "from-teal-600 to-emerald-700",
      imageEmoji: "📣 ✋ 🤝",
      sceneType: "grammar",
      hasVisualStage: true,
      content: {
        englishText: [
          "An imperative sentence gives a command, instruction, or expresses a request. It usually starts with a verb!",
          "1. Commands, Instructions & Polite Requests: Be kind. • Listen carefully. • Open your book. • Wash your hands. • Please, keep silent. • Give me a glass of water, please.",
          "2. Negative Imperatives (Don't + verb): Don't touch that! • Don't make a noise. • Don't be noisy.",
          "3. Proposals / Permissions with 'Let': Let me recite the poem. • Let her explain the topic. • Let us (Let's) play together."
        ],
        banglaExplanation: "যে বাক্য দ্বারা কাউকে কোনো কাজ করার আদেশ (command), নির্দেশ (instruction), অনুরোধ (request), নিষেধ বা প্রস্তাব বোঝানো হয়, তাকে Imperative Sentence (অনুজ্ঞাসূচক বাক্য) বলে। এ ধরনের বাক্য সাধারণত মূল ক্রিয়া (Verb) দিয়ে শুরু হয়। নিষেধ বোঝাতে শুরুতে 'Don't', ভদ্র অনুরোধে 'Please', এবং প্রস্তাব বোঝাতে 'Let's / Let me' বসে।",
        activityTask: "ভিজ্যুয়াল স্টেজের 'Imperative সুইচার'-এ ক্লিক করে তিন ধরনের অনুজ্ঞাসূচক বাক্য পরীক্ষা করো!"
      },
      teacherNotes: "সাধারণ বিবৃতিমূলক বাক্যে Subject শুরুতে থাকে, কিন্তু Imperative বাক্যে 'You' উহ্য থেকে সরাসরি Verb দিয়ে শুরু হয়—এটি বোর্ডে উদাহরণসহ স্পষ্ট করুন।",
      quickTeachingSteps: [
        "ধাপ ১: পৃষ্ঠা ১৪-এর হলুদ বক্সের উদাহরণগুলো তিন ভাগে বুঝিয়ে দিন।",
        "ধাপ ২: 'Open your book', 'Stand up', 'Please sit down'—অভিনয়সহ নির্দেশ অনুশীলন করান।",
        "ধাপ ৩: 'Don't' এবং 'Let's' যুক্ত বাক্যের পার্থক্য যাচাই করুন।"
      ]
    },
    {
      id: 6,
      title: "4.1 Writing Imperative Sentences from Situations",
      subtitle: "বাস্তব পরিস্থিতি থেকে Imperative বাক্য তৈরি ও সর্টিং গেম (পৃষ্ঠা ১৫)",
      phase: "৫. ব্যবহারিক অনুশীলন (Guided Practice • Session 13)",
      duration: "৬ মিনিট",
      themeColor: "from-violet-600 to-indigo-700",
      imageEmoji: "✍️ 🏏 🌧️",
      sceneType: "activity",
      hasVisualStage: true,
      content: {
        englishText: [
          "Activity 4.1 Situations & Model Imperative Sentences (p. 15):",
          "a) Your friend is making a noise while you are doing homework. → Be quiet, please.",
          "b) You are asking your classmate to help carry your bag. → Please help me carry my bag.",
          "c) You want someone to clean the board. → Clean the board, please.",
          "d) You want to play cricket with your friend. → Let's play cricket.",
          "e) You want your brother not to go out in the rain. → Don't go out in the rain."
        ],
        banglaExplanation: "পৃষ্ঠা ১৫-এর Activity 4.1-এ ৫টি দৈনন্দিন পরিস্থিতি দেওয়া আছে এবং সেগুলোকে Imperative Sentence-এ রূপান্তর করতে বলা হয়েছে। নিচের সর্টিং গেমে বাক্যগুলোকে তাদের ধরন অনুযায়ী সাজাও!",
        sortingGame: {
          instruction: "Imperative বাক্যগুলোকে 'ভদ্র অনুরোধ ও প্রস্তাব' এবং 'নিষেধবাচক নির্দেশ'—এই দুই ভাগে সাজাও:",
          categories: {
            cat1: { id: "polite_let", label: "Request & Let's (অনুরোধ/প্রস্তাব)", icon: "🤝", theme: "emerald" },
            cat2: { id: "negative", label: "Negative Command (নিষেধ — Don't)", icon: "🚫", theme: "rose" }
          },
          items: [
            { id: "u3-i1", label: "Be quiet, please.", category: "polite_let", icon: "🤫" },
            { id: "u3-i2", label: "Don't go out in the rain.", category: "negative", icon: "🌧️" },
            { id: "u3-i3", label: "Please help me carry my bag.", category: "polite_let", icon: "🎒" },
            { id: "u3-i4", label: "Don't make a noise.", category: "negative", icon: "🔇" },
            { id: "u3-i5", label: "Let's play cricket.", category: "polite_let", icon: "🏏" },
            { id: "u3-i6", label: "Don't touch that!", category: "negative", icon: "⚠️" }
          ]
        }
      },
      teacherNotes: "শিক্ষার্থীদের জোড়ায় বসে Activity 4.1-এর (b) থেকে (e) বাক্যগুলো খাতায় লিখতে দিন এবং সহপাঠীর খাতার সাথে মিলিয়ে নিতে বলুন।",
      quickTeachingSteps: [
        "ধাপ ১: প্রতিটি পরিস্থিতি বাংলায় বুঝিয়ে কোন শব্দ দিয়ে বাক্য শুরু হবে (Please / Clean / Let's / Don't) তা ধরতে সাহায্য করুন।",
        "ধাপ ২: সর্টিং গেমটি সমাধান করান।",
        "ধাপ ৩: ২–৩ জন শিক্ষার্থীকে সামনে এনে নিজেদের লেখা বাক্য পড়ে শোনাতে বলুন।"
      ]
    },
    {
      id: 7,
      title: "Punctuation & Dialogue Detective",
      subtitle: "অনুজ্ঞাসূচক বাক্য ও সংলাপে বিরামচিহ্ন অনুশীলন (পৃষ্ঠা ১২–১৫)",
      phase: "৬. যতিচিহ্ন অনুশীলন (Punctuation Drill • Session 14)",
      duration: "৪ মিনিট",
      themeColor: "from-cyan-700 to-blue-800",
      imageEmoji: "🔍 ❗ ❓",
      sceneType: "activity",
      hasVisualStage: true,
      content: {
        englishText: [
          "Notice how punctuation marks work in Unit 3:",
          "• Use an exclamation mark (!) for urgent warnings or commands: 'Erhan, be quiet, please!' / 'Don't touch that!'",
          "• Use a full stop (.) for calm instructions and requests: 'Open your book.' / 'Drink slowly.'",
          "• Use a comma (,) before or after 'please' and names: 'Please, keep silent.'"
        ],
        banglaExplanation: "জরুরি নিষেধ বা জোরালো অনুরোধের শেষে আশ্চর্যবোধক চিহ্ন (!), শান্ত নির্দেশের শেষে ফুলস্টপ (.), এবং কাউকে নাম ধরে ডাকার পর বা please-এর আগে কমা (,) বসে।",
        punctuationDrill: {
          instruction: "সঠিক বিরামচিহ্ন বসিয়ে Unit 3-এর বাক্যগুলো সম্পূর্ণ করো:",
          challenges: [
            {
              id: "u3-p1",
              sentenceBefore: "Don't touch that",
              missingMark: "!",
              meaning: "ওটা স্পর্শ করো না!",
              options: ["!", "?", ","]
            },
            {
              id: "u3-p2",
              sentenceBefore: "Hello, Rayan, are you there",
              missingMark: "?",
              meaning: "হ্যালো রায়ান, তুমি কি ওখানে আছ?",
              options: ["?", ".", "!"]
            },
            {
              id: "u3-p3",
              sentenceBefore: "Speak in a low voice",
              missingMark: ".",
              meaning: "নিচু স্বরে কথা বলো।",
              options: [".", "?", "!"]
            }
          ]
        }
      },
      teacherNotes: "বিরামচিহ্ন ভেদে বাক্যের কণ্ঠস্বর কীভাবে বদলে যায় তা শিক্ষার্থীদের অভিনয় করে দেখান।",
      quickTeachingSteps: [
        "ধাপ ১: তিনটি বাক্যে যতিচিহ্ন বসিয়ে অর্থ ও স্বরভঙ্গি যাচাই করুন।",
        "ধাপ ২: 'Please, keep silent.' ও 'Clean the board, please.'-এ কমার ব্যবহার দেখান।"
      ]
    },
    {
      id: 8,
      title: "Review Session, Quiz & 20-Mark Worksheet",
      subtitle: "ইউনিট ৩ সারসংক্ষেপ, কুইজ ও প্রিন্টেবল মূল্যায়নপত্র (পৃষ্ঠা ১২–১৫)",
      phase: "৭. মূল্যায়ন ও সমাপ্তি (Review • Session 14)",
      duration: "৪ মিনিট",
      themeColor: "from-slate-800 to-indigo-950",
      imageEmoji: "🏆 📝 🌟",
      sceneType: "summary",
      hasVisualStage: true,
      content: {
        englishText: [
          "Unit 3 Summary (pp. 12–15):",
          "• Speak in a low voice when someone is sleeping or studying nearby.",
          "• Key antonyms: strong/weak, dark/light, near/far, clean/dirty, quiet/loud, cold/warm.",
          "• Imperative sentences start with a verb, 'Please', 'Don't', or 'Let's'."
        ],
        banglaExplanation: "অভিনন্দন! তোমরা Unit 3: Be Quiet, Please সম্পন্ন করেছ। এখন কুইজটির উত্তর দাও এবং ২০ নম্বরের মূল্যায়ন ওয়ার্কশিটটি অনুশীলন করো!",
        quiz: {
          question: "Which imperative sentence should you say if you want your brother NOT to go out in the rain?",
          options: [
            "Let's go out in the rain.",
            "Don't go out in the rain.",
            "Go out in the rain, please.",
            "My brother goes out in the rain."
          ],
          answer: "Don't go out in the rain.",
          hint: "কাউকে কোনো কাজ করতে নিষেধ করার সময় Negative Imperative গঠন 'Don't + verb' ব্যবহৃত হয়।"
        }
      },
      teacherNotes: "শিক্ষক সহায়িকার Session 14 অনুযায়ী বিপরীত শব্দ ও Imperative বাক্য রূপান্তর আরেকবার ঝালিয়ে নিন।",
      quickTeachingSteps: [
        "ধাপ ১: কুইজটির মাধ্যমে নিষেধবাচক অনুজ্ঞা বাক্য যাচাই করুন।",
        "ধাপ ২: ৬ জোড়া বিপরীত শব্দ দ্রুত পুনরাবৃত্তি করান।",
        "ধাপ ৩: প্রিন্টেবল ২০ নম্বরের ওয়ার্কশিটটি সমাধান করতে দিন।"
      ]
    }
  ],
  worksheetCompanion: {
    schoolHeader: "প্রাথমিক পাঠশালা ডিজিটাল মূল্যায়ন পরীক্ষা ২০২৬",
    examTitle: "Class 5 English Evaluation — Unit 3: Be Quiet, Please (pp. 12–15)",
    classGrade: "Class 5 (৫ম শ্রেণি)",
    subject: "English for Today (2026 Syllabus)",
    time: "২৫ মিনিট",
    marks: 20,
    sections: [
      {
        type: "matching",
        title: "Section A: Match Words with Antonyms (Activity 2.1 — 5 Marks)",
        instruction: "Column A-এর শব্দের সাথে Column B-এর সঠিক বিপরীত শব্দের (Opposite word) মিল করো:",
        content: [
          { a: "1. strong", b: "a. clean" },
          { a: "2. dark", b: "b. weak" },
          { a: "3. dirty", b: "c. warm" },
          { a: "4. quiet", b: "d. light" },
          { a: "5. cold", b: "e. loud" }
        ]
      },
      {
        type: "fillBlanks",
        title: "Section B: Fill in the Blanks (5 Marks)",
        instruction: "সংলাপ ও ব্যাকরণ অনুযায়ী উপযুক্ত শব্দ বসিয়ে শূন্যস্থান পূরণ করো: [ sleeping, carrom, Don't, verb, bookshelf ]",
        content: [
          "1. Rayan's little sister is ____________ in the next room.",
          "2. Erhan and Rayan decided to play ____________ quietly.",
          "3. The carrom board was near the ____________.",
          "4. An imperative sentence usually starts with a ____________.",
          "5. ____________ make a noise in the classroom."
        ]
      },
      {
        type: "trueFalse",
        title: "Section C: True or False (5 Marks)",
        instruction: "সঠিক হলে True এবং ভুল হলে False লেখো:",
        content: [
          "1. Erhan prefers cold water instead of warm water. ( __________ )",
          "2. Rayan turned the light on because it was dark near the bookshelf. ( __________ )",
          "3. The opposite word of 'quickly' is 'slowly'. ( __________ )",
          "4. 'Let's play together.' is an imperative sentence. ( __________ )",
          "5. Erhan refused to clean the dirty carrom board. ( __________ )"
        ]
      },
      {
        type: "shortQuestions",
        title: "Section D: Write Imperative Sentences (Activity 4.1 — 5 Marks)",
        instruction: "নিচের পরিস্থিতিগুলোর জন্য উপযুক্ত Imperative Sentence লেখো:",
        content: [
          "1. You are asking your classmate to help carry your bag.\n   Imperative sentence: ____________________________________________________",
          "2. You want someone to clean the board.\n   Imperative sentence: ____________________________________________________",
          "3. You want to play cricket with your friend.\n   Imperative sentence: ____________________________________________________"
        ]
      }
    ]
  }
};

// =========================================================================
// UNIT 4: MY HOME DISTRICT (pp. 16–23 | TG Sessions 15–21)
// =========================================================================
export const C5_U4_MY_HOME_DISTRICT_DECK: SlideDeck = {
  id: "c5-u4-my-home-district",
  grade: "Class 5 (৫ম শ্রেণি)",
  subject: "English for Today",
  unit: "Unit 4: My Home District",
  lesson: "Activities 1.1–4.1: Fatiha's Kishoreganj, Capital Letters & Articles",
  topic: "Fatiha & Grandfather on Kishoreganj, Landmarks, Writers, Capitalization & Articles a/an/the (pp. 16–23)",
  category: "english",
  thumbnailEmoji: "🗺️ 🕌 🪶",
  totalSlides: 9,
  slides: [
    {
      id: 1,
      title: "Unit 4: My Home District (Activities 1.1 & 1.2)",
      subtitle: "বাংলাদেশের মানচিত্রে নিজ জেলা ও পার্শ্ববর্তী জেলা চেনা (পৃষ্ঠা ১৬)",
      phase: "১. মানচিত্র পর্যবেক্ষণ ও প্রাক-পাঠ (Map Warm-up • Session 15)",
      duration: "৪ মিনিট",
      themeColor: "from-emerald-600 to-teal-700",
      imageEmoji: "🗺️ 🇧🇩 📍",
      sceneType: "campus",
      hasVisualStage: true,
      content: {
        englishText: [
          "Look at the map of Bangladesh on page 16 and find your home district!",
          "a) What is the name of your home district?",
          "b) What are some of your neighbouring districts?",
          "c) What do you like about your district?",
          "Today we will meet Fatiha and her grandfather to explore Kishoreganj!"
        ],
        banglaExplanation: "পৃষ্ঠা ১৬-তে বাংলাদেশের মানচিত্রে বিভিন্ন জেলার অবস্থান দেওয়া আছে। তোমার নিজ জেলার নাম কী এবং তার আশেপাশের জেলাগুলো কী কী? আজ আমরা কিশোরগঞ্জের তমালতলা সরকারি প্রাথমিক বিদ্যালয়ের ৫ম শ্রেণির ছাত্রী ফাতিহা ও তার দাদুর কাছ থেকে কিশোরগঞ্জ জেলার নামকরণ, ঐতিহ্য এবং Capital Letters ও Articles (a, an, the) সম্পর্কে শিখব।",
        activityTask: "জোড়ায় বসে Activity 1.2-এর ৩টি প্রশ্নের উত্তর বলো: 'The name of my home district is ____. I love its rivers and people.'"
      },
      teacherNotes: "শিক্ষক সহায়িকা (Session 15) অনুসারে মানচিত্রে নিজ জেলা ও কিশোরগঞ্জ জেলা (উত্তর-পূর্বাঞ্চলে) খুঁজে বের করতে শিক্ষার্থীদের সহায়তা করুন।",
      quickTeachingSteps: [
        "ধাপ ১: পৃষ্ঠা ১৬-এর মানচিত্র দেখিয়ে নিজ জেলা ও পাশের জেলাগুলোর নাম বলান।",
        "ধাপ ২: কিশোরগঞ্জ জেলার অবস্থান মানচিত্রে চিহ্নিত করান।",
        "ধাপ ৩: century, landlord, ganj শব্দগুলো প্রি-টিচ করুন।"
      ]
    },
    {
      id: 2,
      title: "1.3 & 1.4 Read and Act Out: Naming of Kishoreganj",
      subtitle: "ফাতিহা ও তার দাদুর সংলাপ — কীভাবে ‘কিশোরগঞ্জ’ নামটি এলো? (পৃষ্ঠা ১৭–১৮)",
      phase: "২. সংলাপ পাঠ ও নামকরণের ইতিহাস (Dialogue • Sessions 15–16)",
      duration: "৬ মিনিট",
      themeColor: "from-teal-600 to-cyan-700",
      imageEmoji: "👴 👧 📜",
      sceneType: "dialogue",
      hasVisualStage: true,
      content: {
        englishText: [
          "Fatiha is a student of class five at Tomaltola Government Primary School in Kishoreganj.",
          "One day she asked her grandfather about the naming of her home district.",
          "Note: The word 'ganj' means a 'business centre' (ব্যবসাকেন্দ্র / হাট-বাজার)!"
        ],
        banglaExplanation: "ফাতিহা কিশোরগঞ্জের তমালতলা সরকারি প্রাথমিক বিদ্যালয়ের ৫ম শ্রেণির ছাত্রী। একদিন সে তার দাদুর কাছে জেলার নামকরণের ইতিহাস জানতে চায়। দাদু জানান, ষষ্ঠ শতাব্দীতে ব্রজকিশোর প্রামাণিক বা নন্দকিশোর প্রামাণিক নামে একজন জমিদার ব্রহ্মপুত্র নদের তীরে একটি 'গঞ্জ' (ব্যবসাকেন্দ্র) প্রতিষ্ঠা করেছিলেন। 'কিশোর' ও 'গঞ্জ' শব্দ দুটি মিলেই 'কিশোরগঞ্জ' নামটি এসেছে!",
        dialogue: [
          {
            speaker: "Fatiha",
            team: "fatiha",
            text: "Hello, grandpa. Are you free to talk now?",
            avatar: "👧"
          },
          {
            speaker: "Grandfather",
            team: "grandpa",
            text: "Yes, you can talk to me now.",
            avatar: "👴"
          },
          {
            speaker: "Fatiha",
            team: "fatiha",
            text: "Could you tell me how our district was named Kishoreganj?",
            avatar: "👧"
          },
          {
            speaker: "Grandfather",
            team: "grandpa",
            text: "Well, that's an interesting story.",
            avatar: "👴"
          },
          {
            speaker: "Fatiha",
            team: "fatiha",
            text: "Please tell me, grandpa. I want to know.",
            avatar: "👧"
          },
          {
            speaker: "Grandfather",
            team: "grandpa",
            text: "In the 6th century, there was a landlord known as Brojakishore Pramanik or Nandakishore Pramanik. He established a 'ganj' (business centre) on the bank of the Brahmaputra river. Most people believe that the name 'Kishoreganj' came from the two words 'Kishore' and 'ganj'.",
            avatar: "👴"
          },
          {
            speaker: "Fatiha",
            team: "fatiha",
            text: "That's really interesting! Thanks for sharing the story.",
            avatar: "👧"
          },
          {
            speaker: "Grandfather",
            team: "grandpa",
            text: "You are welcome. There are some books about Kishoreganj. These will help you know more about your home district.",
            avatar: "👴"
          },
          {
            speaker: "Fatiha",
            team: "fatiha",
            text: "Oh, sure. I'll certainly read them and try to know more.",
            avatar: "👧"
          }
        ]
      },
      teacherNotes: "Activity 1.4-এর প্রশ্ন ৩টি আলোচনা করান: 'ganj' অর্থ কী এবং মানচিত্রে আর কোন কোন স্থানের শেষে 'ganj' আছে (যেমন: Narayanganj, Habiganj, Sunamganj, Sirajganj, Manikganj, Gopalgonj)।",
      quickTeachingSteps: [
        "ধাপ ১: ফাতিহা ও দাদুর সংলাপটি জোড়ায় অভিনয় করান।",
        "ধাপ ২: 'ganj' শব্দের অর্থ (business centre) জিজ্ঞেস করুন।",
        "ধাপ ৩: বাংলাদেশের আরও ৪–৫টি '-ganj' যুক্ত জেলার নাম খুঁজে বের করান।"
      ]
    },
    {
      id: 3,
      title: "2.1 Fatiha's Article (Part 1): Geography & Five Rivers",
      subtitle: "কিশোরগঞ্জ জেলার আয়তন, পৌরসভা, উপজেলা ও পাঁচটি নদী (পৃষ্ঠা ১৮)",
      phase: "৩. প্রবন্ধ পাঠ — ভৌগোলিক তথ্য (Article Part 1 • Session 17)",
      duration: "৬ মিনিট",
      themeColor: "from-cyan-700 to-blue-700",
      imageEmoji: "🌊 🏛️ 📐",
      sceneType: "reading",
      hasVisualStage: true,
      content: {
        englishText: [
          "I am from Kishoreganj. This is one of the largest districts in Bangladesh.",
          "It is situated in the northeastern part of Bangladesh. It has 8 municipalities and 13 upazilas.",
          "The total area of Kishoreganj district is 2,688 square kilometres.",
          "Some rivers run through this district. They are the Old Brahmaputra, the Meghna, the Kaalni, the Suti and the Narasunda.",
          "The area of Kishoreganj municipality is about 10 square kilometres. The river Narasunda flows through the town."
        ],
        banglaExplanation: "দাদুর সহায়তায় তথ্য সংগ্রহ করে ফাতিহা তার নিজ জেলা নিয়ে একটি প্রবন্ধ লিখেছে: কিশোরগঞ্জ বাংলাদেশের উত্তর-পূর্বাঞ্চলে (northeastern part) অবস্থিত অন্যতম বড় জেলা। এতে ৮টি পৌরসভা (municipalities) ও ১৩টি উপজেলা রয়েছে এবং মোট আয়তন ২,৬৮৮ বর্গকিলোমিটার। এ জেলার মধ্য দিয়ে পুরাতন ব্রহ্মপুত্র, মেঘনা, কালনী, সুতি ও নরসুন্দা নদী বয়ে গেছে। কিশোরগঞ্জ পৌরসভার আয়তন প্রায় ১০ বর্গকিলোমিটার এবং নরসুন্দা নদী শহরের বুক চিরে প্রবাহিত হয়েছে।"
      },
      teacherNotes: "পৃষ্ঠা ১৮-এর কিশোরগঞ্জ উপজেলা মানচিত্রটি (Itna, Mithamoin, Austagram, Tarail, Karimganj, Nikli, Bajitpur, Bhairab...) দেখিয়ে হাওর ও নদীর বৈচিত্র্য তুলে ধরুন।",
      quickTeachingSteps: [
        "ধাপ ১: সংখ্যাভিত্তিক তথ্যগুলো (8 municipalities, 13 upazilas, 2,688 sq km, 10 sq km) বোর্ডে লেখান।",
        "ধাপ ২: ৫টি নদীর নাম সমস্বরে উচ্চারণ করান।",
        "ধাপ ৩: শহরের মধ্য দিয়ে কোন নদী বয়ে গেছে ('the Narasunda') তা যাচাই করুন।"
      ]
    },
    {
      id: 4,
      title: "2.1 Fatiha's Article (Part 2): Literature, Personalities & Landmarks",
      subtitle: "মৈমনসিংহ গীতিকা, গুণীজন ও ঐতিহাসিক দর্শনীয় স্থানসমূহ (পৃষ্ঠা ১৯–২০)",
      phase: "৩. প্রবন্ধ পাঠ — সাহিত্য ও ঐতিহ্য (Article Part 2 • Session 17)",
      duration: "৬ মিনিট",
      themeColor: "from-blue-700 to-indigo-800",
      imageEmoji: "🎨 🕌 🏰",
      sceneType: "reading",
      hasVisualStage: true,
      content: {
        englishText: [
          "This district has enriched the tradition of Bangla folk literature. Most of the lyrics of Maimansingha Gitika were composed in this land.",
          "Kishoreganj is the home to the first female poet of Bangla literature Chandrabati.",
          "Upendrakishore Roy and Sukumar Roy are popular for children's literature. Famous painter Zainul Abedin comes from Kishoreganj, too.",
          "Solakia, the largest Eidgah of the country, is located in Kishoreganj Sadar.",
          "The historical Shahidi Mosque, the Pagla Mosque and the Shiva Temple of Chandrabati are also located here. The fort of Isha Khan in Jangalbari and the Shah Mahmud Mosque in Egarosindur are also some historical places of my home district. I feel proud that I was born in Kishoreganj."
        ],
        banglaExplanation: "কিশোরগঞ্জ বাংলা লোকসাহিত্যকে সমৃদ্ধ করেছে—‘মৈমনসিংহ গীতিকা’র অধিকাংশ পালা এই অঞ্চলেই রচিত। বাংলা সাহিত্যের প্রথম মহিলা কবি চন্দ্রাবতী, শিশুসাহিত্যিক উপেন্দ্রকিশোর রায়চৌধুরী ও সুকুমার রায় এবং শিল্পাচার্য জয়নুল আবেদিনের জন্মভূমি এই কিশোরগঞ্জ। দেশের বৃহত্তম ঈদগাহ ‘শোলাকিয়া’, শহীদী মসজিদ, পাগলা মসজিদ, চন্দ্রাবতীর শিবমন্দির, জঙ্গলবাড়িতে ঈশা খাঁর দুর্গ এবং এগারসিন্দুরের শাহ মাহমুদ মসজিদ এখানকার ঐতিহাসিক স্থান।"
      },
      teacherNotes: "Activity 2.2-এর True/False কার্ড গেমটি ক্লাসে খেলান (যেমন: 'Solakia is the only tourist attraction of Kishoreganj' → False!)।",
      quickTeachingSteps: [
        "ধাপ ১: চারজন বরেণ্য ব্যক্তিত্বের অবদান আলাদা করে আলোচনা করুন।",
        "ধাপ ২: ৬টি ঐতিহাসিক দর্শনীয় স্থানের নাম ভিজ্যুয়াল স্টেজে দেখিয়ে পড়ান।",
        "ধাপ ৩: Activity 2.2 (True/False) ও 2.3 (প্রশ্নোত্তর) মুখে অনুশীলন করান।"
      ]
    },
    {
      id: 5,
      title: "Vocabulary Workshop: History, Geography & Heritage",
      subtitle: "ইউনিট ৪-এর গুরুত্বপূর্ণ শব্দভাণ্ডার ও উচ্চারণ (পৃষ্ঠা ১৭–২০)",
      phase: "৪. শব্দভাণ্ডার চর্চা (Vocabulary • Session 17)",
      duration: "৫ মিনিট",
      themeColor: "from-amber-600 to-teal-700",
      imageEmoji: "🔤 🏛️ 📖",
      sceneType: "vocabulary",
      hasVisualStage: true,
      content: {
        englishText: [
          "Explore the key vocabulary words from Fatiha's conversation and article:"
        ],
        banglaExplanation: "কিশোরগঞ্জ অধ্যায়ের গুরুত্বপূর্ণ শব্দগুলোর সিলেবল, উচ্চারণ ও বাংলা অর্থ জেনে নিই:",
        vocabulary: [
          {
            word: "Landlord",
            syllables: ["LAND", "lord"],
            phonetic: "/ˈlænd.lɔːd/",
            meaning: "জমিদার / ভূমির মালিক",
            partOfSpeech: "Noun",
            example: "There was a landlord known as Brojakishore Pramanik.",
            icon: "🏛️"
          },
          {
            word: "Municipality",
            syllables: ["mu", "ni", "ci", "PAL", "i", "ty"],
            phonetic: "/mjuːˌnɪs.ɪˈpæl.ə.ti/",
            meaning: "পৌরসভা",
            partOfSpeech: "Noun",
            example: "Kishoreganj has 8 municipalities and 13 upazilas.",
            icon: "🏢"
          },
          {
            word: "Northeastern",
            syllables: ["north", "EAS", "tern"],
            phonetic: "/ˌnɔːθˈiː.stən/",
            meaning: "উত্তর-পূর্বাঞ্চলীয়",
            partOfSpeech: "Adjective",
            example: "It is situated in the northeastern part of Bangladesh.",
            icon: "🧭"
          },
          {
            word: "Literature",
            syllables: ["LIT", "er", "a", "ture"],
            phonetic: "/ˈlɪt.rə.tʃər/",
            meaning: "সাহিত্য",
            partOfSpeech: "Noun",
            example: "Chandrabati is the first female poet of Bangla literature.",
            icon: "🪶"
          },
          {
            word: "Attraction",
            syllables: ["at", "TRAC", "tion"],
            phonetic: "/əˈtræk.ʃən/",
            meaning: "আকর্ষণ / দর্শনীয় স্থান",
            partOfSpeech: "Noun",
            example: "There are many tourist attractions in Kishoreganj.",
            icon: "🕌"
          },
          {
            word: "Historical",
            syllables: ["his", "TOR", "i", "cal"],
            phonetic: "/hɪˈstɒr.ɪ.kəl/",
            meaning: "ঐতিহাসিক",
            partOfSpeech: "Adjective",
            example: "The fort of Isha Khan is a historical place.",
            icon: "🏰"
          }
        ]
      },
      teacherNotes: "Municipality এবং Literature শব্দ দুটির সিলেবল ভাগ করে উচ্চারণ বিশেষভাবে অনুশীলন করান।",
      quickTeachingSteps: [
        "ধাপ ১: প্রতিটি শব্দকার্ডে ক্লিক করে উচ্চারণ শোনান।",
        "ধাপ ২: শব্দগুলোর অর্থ ও বানান যাচাই করুন।"
      ]
    },
    {
      id: 6,
      title: "3.1 Language Focus: Use of Capital Letters",
      subtitle: "বড় হাতের অক্ষর (Capitalization) ব্যবহারের ৫টি নিয়ম ও অনুশীলন (পৃষ্ঠা ২১–২২)",
      phase: "৫. ব্যাকরণ পাঠ ১ — Capital Letters (Session 18)",
      duration: "৬ মিনিট",
      themeColor: "from-indigo-600 to-violet-700",
      imageEmoji: "🔠 ✍️ ✅",
      sceneType: "grammar",
      hasVisualStage: true,
      content: {
        englishText: [
          "Five Rules for Using Capital Letters (p. 21):",
          "1. At the beginning of a sentence: Rice is our staple food.",
          "2. Names of people and titles: Kazi Nazrul Islam is called the 'Rebel Poet'.",
          "3. Names of places and countries: I'm from Kushtia, Bangladesh.",
          "4. Names of holidays, days, and months: I was born on Saturday, 12 July 2014.",
          "5. For the pronoun 'I': Last night, I had my dinner at 9 o'clock.",
          "Activity 3.1.1 Solved (p. 22): a) Bangladesh is my motherland. • b) Have you ever been to Rangamati? • c) Our class starts on Sunday. • d) Zainul Abedin was a great artist. • e) We enjoy our winter in December and January."
        ],
        banglaExplanation: "পৃষ্ঠা ২১-এ ইংরেজি বাক্যে বড় হাতের অক্ষর (Capital Letters) বসানোর ৫টি স্বর্ণসূত্র দেওয়া হয়েছে: ১) বাক্যের শুরুতে, ২) মানুষের নাম ও উপাধিতে, ৩) স্থান ও দেশের নামে, ৪) ছুটির দিন, বার ও মাসের নামে, এবং ৫) সর্বনাম 'I' লিখতে সবসময় বড় হাতের অক্ষর হয়।",
        punctuationDrill: {
          instruction: "Capital Letter ও সঠিক বিরামচিহ্ন যাচাই করো (Activity 3.1.1):",
          challenges: [
            {
              id: "u4-p1",
              sentenceBefore: "Have you ever been to Rangamati",
              missingMark: "?",
              meaning: "তুমি কি কখনো রাঙামাটি গিয়েছ?",
              options: ["?", ".", "!"]
            },
            {
              id: "u4-p2",
              sentenceBefore: "Zainul Abedin was a great artist",
              missingMark: ".",
              meaning: "জয়নুল আবেদিন একজন মহান শিল্পী ছিলেন।",
              options: [".", "?", "!"]
            },
            {
              id: "u4-p3",
              sentenceBefore: "What an exciting story it was",
              missingMark: "!",
              meaning: "কী দারুণ রোমাঞ্চকর গল্পই না ছিল সেটি!",
              options: ["!", "?", "."]
            }
          ]
        }
      },
      teacherNotes: "বোর্ডে ছোট হাতের অক্ষরে Activity 3.1.1-এর বাক্যগুলো লিখে শিক্ষার্থীদের চক/মার্কার দিয়ে কোথায় বড় হাতের অক্ষর হবে তা ঠিক করতে বলুন।",
      quickTeachingSteps: [
        "ধাপ ১: ৫টি নিয়ম উদাহরণসহ ব্যাখ্যা করুন।",
        "ধাপ ২: Activity 3.1.1-এর (a)–(e) বাক্যগুলো সংশোধন করান।",
        "ধাপ ৩: বিরামচিহ্ন ড্রিলটি সম্পন্ন করান।"
      ]
    },
    {
      id: 7,
      title: "3.2 Language Focus: Articles (a, an, the)",
      subtitle: "Consonant ধ্বনিতে a, Vowel ধ্বনিতে an এবং নির্দিষ্ট বস্তুতে the (পৃষ্ঠা ২২–২৩)",
      phase: "৬. ব্যাকরণ পাঠ ২ — Articles (Session 19)",
      duration: "৭ মিনিট",
      themeColor: "from-violet-600 to-purple-700",
      imageEmoji: "🅰️ 🍎 ☀️",
      sceneType: "grammar",
      hasVisualStage: true,
      content: {
        englishText: [
          "• Use 'a' before singular words beginning with consonant sounds: a house, a family, a book, a pet cat.",
          "• Use 'an' before singular words beginning with vowel sounds (a, e, i, o, u): an animal, an egg, an orange.",
          "• Use 'the' for a special, unique, or known thing (including rivers & regions): the sun, the school, the sky, the Meghna.",
          "3.2.1 Corrected Sentences (p. 23): a) He lives in a small village. • b) We read a story about kindness. • c) The Meghna is a big river. • d) He is a teacher. • e) I saw a lion and an elephant in the zoo.",
          "3.2.2 Gap-fill Passage: I have an uncle who is a firefighter... at the northern part of Bangladesh... saved the life of a child... trapped in an old building... What an exciting story it was!"
        ],
        banglaExplanation: "একটি অনির্দিষ্ট ব্যক্তি বা বস্তুর নামের শুরুতে ব্যঞ্জনধ্বনি (consonant sound) থাকলে 'a' বসে (যেমন: a book, a lion), আর স্বরধ্বনি (vowel sound) থাকলে 'an' বসে (যেমন: an egg, an uncle, an old building)। অন্যদিকে পৃথিবীতে অদ্বিতীয় বস্তু, নদীর নাম বা নির্দিষ্ট কিছুর আগে 'the' বসে (যেমন: the sun, the Meghna)!",
        sortingGame: {
          instruction: "পৃষ্ঠা ২২–২৩ অনুযায়ী শব্দগুচ্ছগুলো সঠিক Article ('a' বনাম 'an / the') ঘরে সাজাও:",
          categories: {
            cat1: { id: "art_a", label: "Uses 'a' (Consonant Sound)", icon: "📘", theme: "sky" },
            cat2: { id: "art_an_the", label: "Uses 'an' or 'the' (Vowel / Specific)", icon: "🍊", theme: "emerald" }
          },
          items: [
            { id: "u4-a1", label: "___ small village / ___ firefighter", category: "art_a", icon: "🏡" },
            { id: "u4-a2", label: "___ uncle / ___ old building", category: "art_an_the", icon: "👨‍🚒" },
            { id: "u4-a3", label: "___ story / ___ teacher", category: "art_a", icon: "📖" },
            { id: "u4-a4", label: "___ Meghna / ___ sun", category: "art_an_the", icon: "🌊" },
            { id: "u4-a5", label: "___ lion / ___ pet cat", category: "art_a", icon: "🦁" },
            { id: "u4-a6", label: "___ elephant / ___ exciting story", category: "art_an_the", icon: "🐘" }
          ]
        }
      },
      teacherNotes: "Activity 3.2.1-এর ভুল বাক্যগুলো ('an small village', 'A Meghna', 'an lion') কেন ভুল তা ধ্বনির নিয়ম দিয়ে ব্যাখ্যা করুন।",
      quickTeachingSteps: [
        "ধাপ ১: বাম পাশের ইন্টারেক্টিভ Article Tester-এ ক্লিক করে a, an, the অনুশীলন করান।",
        "ধাপ ২: Activity 3.2.1-এর ৫টি ভুল বাক্য সংশোধন করান।",
        "ধাপ ৩: Activity 3.2.2-এর ফায়ারফাইটার আঙ্কেলের অনুচ্ছেদটি পূরণ করান।"
      ]
    },
    {
      id: 8,
      title: "4.1 Guided Writing: Composition About Your District",
      subtitle: "৫টি সংকেত অনুসরণ করে নিজ জেলা সম্পর্কে সংক্ষিপ্ত রচনা লিখন (পৃষ্ঠা ২৩)",
      phase: "৭. সৃজনশীল লিখন (Composition • Session 20)",
      duration: "৫ মিনিট",
      themeColor: "from-teal-700 to-emerald-800",
      imageEmoji: "📝 🏞️ 🏛️",
      sceneType: "activity",
      hasVisualStage: true,
      content: {
        englishText: [
          "Write a short composition about your home district using the 5 cues on page 23:",
          "1. Name of your home district (e.g., 'The name of my home district is...').",
          "2. Story behind the naming of your district (if any).",
          "3. Natural beauty and resources found in your district (rivers, haors, hills, crops).",
          "4. Some famous people from your district (writers, artists, freedom fighters).",
          "5. Some tourist attractions of your district — and why you feel proud of it!"
        ],
        banglaExplanation: "শিক্ষক সহায়িকার Session 20 অনুযায়ী বোর্ডে মাইন্ড-ম্যাপ এঁকে এই ৫টি পয়েন্টের প্রতিটির জন্য ১–২টি করে বাক্য লিখলেই তোমার নিজ জেলার ওপর একটি চমৎকার ইংরেজি অনুচ্ছেদ তৈরি হয়ে যাবে! লেখার সময় Capital Letters এবং a, an, the-এর সঠিক ব্যবহার খেয়াল রাখবে।",
        debatePrompt: {
          title: "ঐতিহ্য সংরক্ষণ (Preserving Local Heritage)",
          question: "নিজ জেলার পরিচিতি তুলে ধরতে কোন বিষয়টি সংরক্ষণ করা সবচেয়ে জরুরি?",
          optionA: {
            label: "নদী, হাওর ও প্রাকৃতিক পরিবেশ রক্ষা",
            statLabel: "সবুজ প্রকৃতি",
            reason: "নরসুন্দা বা ব্রহ্মপুত্রের মতো নদীগুলো পরিষ্কার ও সচল থাকলেই জেলার প্রাণ ও জীববৈচিত্র্য টিকে থাকবে।"
          },
          optionB: {
            label: "প্রাচীন স্থাপত্য ও লোকসাহিত্য সংরক্ষণ",
            statLabel: "ইতিহাস ও সংস্কৃতি",
            reason: "ঈশা খাঁর দুর্গ, মসজিদ-মন্দির ও লোকগীতিকা আমাদের হাজার বছরের শিকড় ও গৌরবের পরিচয় বহন করে।"
          },
          teacherTip: "শিক্ষার্থীদের খাতায় মাইন্ড-ম্যাপ এঁকে কমপক্ষে ৫–৬ বাক্যের একটি অনুচ্ছেদ লিখতে উৎসাহ দিন।"
        }
      },
      teacherNotes: "শিক্ষার্থীরা যে জেলার বাসিন্দা সেই জেলার প্রকৃত নদী, গুণীজন ও দর্শনীয় স্থানের ইংরেজি বানান বোর্ডে লিখে সহায়তা করুন।",
      quickTeachingSteps: [
        "ধাপ ১: বোর্ডে বৃত্ত এঁকে মাইন্ড-ম্যাপ কৌশল দেখান।",
        "ধাপ ২: ৫টি সংকেতের প্রতিটির ওপর ১–২টি বাক্য লিখতে বলুন।",
        "ধাপ ৩: লেখার পর বড় হাতের অক্ষর ও আর্টিকেল সহপাঠীদের দিয়ে ক্রস-চেক করান।"
      ]
    },
    {
      id: 9,
      title: "Review Session, Quiz & 20-Mark Worksheet",
      subtitle: "ইউনিট ৪ সারসংক্ষেপ, দ্রুত কুইজ ও পূর্ণাঙ্গ মূল্যায়নপত্র (পৃষ্ঠা ১৬–২৩)",
      phase: "৮. মূল্যায়ন ও সমাপ্তি (Review • Session 21)",
      duration: "৪ মিনিট",
      themeColor: "from-slate-800 to-teal-950",
      imageEmoji: "🏆 🕌 📝",
      sceneType: "summary",
      hasVisualStage: true,
      content: {
        englishText: [
          "Unit 4 Summary (pp. 16–23):",
          "• 'Kishoreganj' came from Brojakishore / Nandakishore Pramanik and 'ganj' (business centre).",
          "• Area: 2,688 sq km (8 municipalities, 13 upazilas); Rivers: Old Brahmaputra, Meghna, Kaalni, Suti, Narasunda.",
          "• Home of Chandrabati, Upendrakishore Roy, Sukumar Roy & Zainul Abedin; Solakia Eidgah & Isha Khan's Fort.",
          "• Grammar mastered: 5 rules of Capitalization & Articles (a, an, the)."
        ],
        banglaExplanation: "অভিনন্দন! তোমরা Unit 4: My Home District সম্পন্ন করেছ। নিচের কুইজটির উত্তর দাও এবং প্রিন্টেবল ২০ নম্বরের ওয়ার্কশিটটি সমাধান করো।",
        quiz: {
          question: "Who is the first female poet of Bangla literature mentioned in Fatiha's article?",
          options: [
            "Begum Rokeya",
            "Chandrabati",
            "Sufia Kamal",
            "Kamini Roy"
          ],
          answer: "Chandrabati",
          hint: "পৃষ্ঠা ১৯: 'Kishoreganj is the home to the first female poet of Bangla literature Chandrabati.'"
        }
      },
      teacherNotes: "শিক্ষক সহায়িকার Session 21 অনুযায়ী Capitalization ও Articles-এর নিয়মগুলো সংক্ষেপে পুনরালোচনা করান।",
      quickTeachingSteps: [
        "ধাপ ১: কুইজটির মাধ্যমে মূল তথ্য যাচাই করুন।",
        "ধাপ ২: a, an, the-এর ব্যবহার আরেকবার জিজ্ঞাসা করুন।",
        "ধাপ ৩: ২০ নম্বরের ওয়ার্কশিটটি প্রিন্ট বা সমাধান করতে দিন।"
      ]
    }
  ],
  worksheetCompanion: {
    schoolHeader: "প্রাথমিক পাঠশালা ডিজিটাল মূল্যায়ন পরীক্ষা ২০২৬",
    examTitle: "Class 5 English Evaluation — Unit 4: My Home District (pp. 16–23)",
    classGrade: "Class 5 (৫ম শ্রেণি)",
    subject: "English for Today (2026 Syllabus)",
    time: "৩০ মিনিট",
    marks: 20,
    sections: [
      {
        type: "trueFalse",
        title: "Section A: True or False (Activity 2.2 — 5 Marks)",
        instruction: "ফাতিহার প্রবন্ধ অনুযায়ী বাক্যটি সত্য হলে True এবং মিথ্যা হলে False লেখো:",
        content: [
          "1. Kishoreganj is in the northeastern part of Bangladesh. ( __________ )",
          "2. Narasunda river flows through the district town. ( __________ )",
          "3. Maimansingha Gitika is not a part of Bangla literature. ( __________ )",
          "4. Sukumar Roy is a popular children's book writer. ( __________ )",
          "5. Solakia is the only tourist attraction of Kishoreganj. ( __________ )"
        ]
      },
      {
        type: "fillBlanks",
        title: "Section B: Fill in the Gaps with a, an, or the (Activity 3.2.2 — 5 Marks)",
        instruction: "শূন্যস্থানে সঠিক Article (a, an অথবা the) বসাও:",
        content: [
          "1. I have ______ uncle who is ______ firefighter.",
          "2. Rangpur is located at ______ northern part of Bangladesh.",
          "3. Few days ago, he saved ______ life of ______ child from fire.",
          "4. The child was trapped in ______ old building.",
          "5. What ______ exciting story it was!"
        ]
      },
      {
        type: "matching",
        title: "Section C: Match Personalities & Landmarks (5 Marks)",
        instruction: "Column A-এর সাথে Column B-এর সঠিক তথ্যের মিল করো:",
        content: [
          { a: "1. 'Ganj' means", b: "a. famous painter from Kishoreganj" },
          { a: "2. Chandrabati", b: "b. largest Eidgah of the country" },
          { a: "3. Zainul Abedin", b: "c. located in Jangalbari" },
          { a: "4. Solakia", b: "d. a business centre" },
          { a: "5. Fort of Isha Khan", b: "e. first female poet of Bangla literature" }
        ]
      },
      {
        type: "shortQuestions",
        title: "Section D: Short Questions & Capitalization (Activities 2.3 & 3.1.1 — 5 Marks)",
        instruction: "প্রশ্নগুলোর উত্তর দাও এবং ৩ নং বাক্যটি সঠিক Capital Letter ব্যবহার করে লেখো:",
        content: [
          "1. How did Kishoreganj get its name?\n   Answer: ________________________________________________________________",
          "2. Mention two rivers and two historical places of Kishoreganj.\n   Answer: ________________________________________________________________",
          "3. Use capital letters: we enjoy our winter in december and january.\n   Answer: ________________________________________________________________"
        ]
      }
    ]
  }
};

// =========================================================================
// UNIT 5: STUDENT COUNCIL (pp. 24–29 | TG Sessions 22–28)
// =========================================================================
export const C5_U5_STUDENT_COUNCIL_DECK: SlideDeck = {
  id: "c5-u5-student-council",
  grade: "Class 5 (৫ম শ্রেণি)",
  subject: "English for Today",
  unit: "Unit 5: Student Council",
  lesson: "Activities 1.1–5.3: Election Dialogue, Simple Future Tense & Formal Applications",
  topic: "Student Council Election (Upala & Sadia), Simple Future Tense ('will') & Headteacher Applications (pp. 24–29)",
  category: "english",
  thumbnailEmoji: "🗳️ 🎤 ✉️",
  totalSlides: 9,
  slides: [
    {
      id: 1,
      title: "Unit 5: Student Council (Orientation)",
      subtitle: "বিদ্যালয়ে স্টুডেন্ট কাউন্সিল নির্বাচন ও নেতৃত্বের অনুশীলন (পৃষ্ঠা ২৪)",
      phase: "১. প্রাক-পাঠ ও ধারণা (Warm-up • Session 22)",
      duration: "৪ মিনিট",
      themeColor: "from-indigo-600 to-blue-700",
      imageEmoji: "🏫 🗳️ 🌟",
      sceneType: "campus",
      hasVisualStage: true,
      content: {
        englishText: [
          "Did you hear about the Student Council in primary schools?",
          "In a Student Council election, students from Class 3 to Class 5 vote to choose their student leaders!",
          "Today a television reporter visits a school to interview Upala and candidate Sadia.",
          "In this unit, we will also learn Simple Future Tense ('will') and how to write Formal Applications!"
        ],
        banglaExplanation: "তোমাদের বিদ্যালয়ে কি ‘স্টুডেন্ট কাউন্সিল’ (ক্ষুদে ছাত্র সংসদ) নির্বাচন হয়? সেখানে ৩য় থেকে ৫ম শ্রেণির শিক্ষার্থীরা ভোট দিয়ে নিজেদের প্রতিনিধি নির্বাচন করে, যারা শিক্ষকদের কাজে সাহায্য করে এবং বিদ্যালয় পরিষ্কার ও সুন্দর রাখে। আজ আমরা নির্বাচন নিয়ে একটি টিভি সাক্ষাৎকার, Simple Future Tense ('will') এবং প্রধান শিক্ষকের কাছে আবেদনপত্র (Application) লেখা শিখব!",
        activityTask: "তুমি যদি স্টুডেন্ট কাউন্সিলে নির্বাচিত হও, তবে স্কুলের জন্য কোন ভালো কাজটি করবে? ১ বাক্যে বলো।"
      },
      teacherNotes: "শিক্ষক সহায়িকা (Session 22) অনুসারে বিদ্যালয়ের স্টুডেন্ট কাউন্সিল কীভাবে গঠিত হয় তা আলোচনা করুন এবং TV reporter, candidate, compete, assist শব্দগুলো প্রি-টিচ করুন।",
      quickTeachingSteps: [
        "ধাপ ১: স্টুডেন্ট কাউন্সিলের ৭টি পদের কাজ সম্পর্কে সংক্ষেপে ধারণা দিন।",
        "ধাপ ২: পৃষ্ঠা ২৪-এর ছবিতে মাইক্রোফোন হাতে টিভি রিপোর্টার ও শিক্ষার্থীর দৃশ্য দেখান।",
        "ধাপ ৩: সংলাপ পাঠের জন্য শিক্ষার্থীদের প্রস্তুত করুন।"
      ]
    },
    {
      id: 2,
      title: "1.1 Read and Act Out: Election Day Interview",
      subtitle: "টিভি রিপোর্টার, উপলা ও প্রার্থী সাদিয়ার সাক্ষাৎকার সংলাপ (পৃষ্ঠা ২৪)",
      phase: "২. সংলাপ পাঠ ও অভিনয় (Dialogue • Session 22)",
      duration: "৭ মিনিট",
      themeColor: "from-blue-600 to-cyan-700",
      imageEmoji: "🎤 👧 🗳️",
      sceneType: "dialogue",
      hasVisualStage: true,
      content: {
        englishText: [
          "17 candidates from Class 3 to Class 5 are competing for 7 positions in the Student Council election!",
          "Candidate Sadia promises to assist teachers, keep the school clean, and help students with their needs."
        ],
        banglaExplanation: "আজ বিদ্যালয়ে স্টুডেন্ট কাউন্সিল নির্বাচন। ৩য় থেকে ৫ম শ্রেণির মোট ১৭ জন প্রার্থী ৭টি পদের জন্য প্রতিদ্বন্দ্বিতা করছে। প্রার্থী সাদিয়া জানায়, সে জয়ী হলে শিক্ষকদের সহায়তা করবে, বিদ্যালয় পরিষ্কার রাখবে এবং সহপাঠীদের প্রয়োজনে পাশে দাঁড়াবে।",
        dialogue: [
          {
            speaker: "Reporter",
            team: "reporter",
            text: "Hello, I'm a television reporter. May I ask you some questions?",
            avatar: "🎤"
          },
          {
            speaker: "Upala",
            team: "upala",
            text: "Yes, of course.",
            avatar: "👧"
          },
          {
            speaker: "Reporter",
            team: "reporter",
            text: "What's happening at your school today?",
            avatar: "🎤"
          },
          {
            speaker: "Upala",
            team: "upala",
            text: "Today is the student council election.",
            avatar: "👧"
          },
          {
            speaker: "Reporter",
            team: "reporter",
            text: "Who are the candidates?",
            avatar: "🎤"
          },
          {
            speaker: "Upala",
            team: "upala",
            text: "Any student from class three to class five can be a candidate. Seventeen candidates are competing for seven positions.",
            avatar: "👧"
          },
          {
            speaker: "Reporter",
            team: "reporter",
            text: "How do you feel about the election?",
            avatar: "🎤"
          },
          {
            speaker: "Upala",
            team: "upala",
            text: "We feel very excited today.",
            avatar: "👧"
          },
          {
            speaker: "Reporter",
            team: "reporter",
            text: "May I talk to a candidate?",
            avatar: "🎤"
          },
          {
            speaker: "Upala",
            team: "upala",
            text: "Sure. One of our candidates, Sadia, is coming this way.",
            avatar: "👧"
          },
          {
            speaker: "Reporter",
            team: "reporter",
            text: "Hello, Sadia. You are competing in the election. What'll you do if you win?",
            avatar: "🎤"
          },
          {
            speaker: "Sadia",
            team: "sadia",
            text: "I'll assist the teachers to make our school a better place. I'll also try to keep the school clean and help the students with their needs.",
            avatar: "👩‍🎓"
          },
          {
            speaker: "Reporter",
            team: "reporter",
            text: "That sounds great! Good luck.",
            avatar: "🎤"
          },
          {
            speaker: "Sadia",
            team: "sadia",
            text: "Thank you.",
            avatar: "👩‍🎓"
          }
        ]
      },
      teacherNotes: "শিক্ষক সহায়িকার Session 22 অনুসারে তিনজনের দলে (Reporter, Upala, Sadia) রোলপ্লে করান এবং সফটবল চেইন-ড্রিল গেমের মাধ্যমে সংলাপ অনুশীলন করান।",
      quickTeachingSteps: [
        "ধাপ ১: প্রমিত উচ্চারণ ও সাক্ষাৎকারের ভঙ্গিতে সংলাপটি পড়ে শোনান।",
        "ধাপ ২: তিনজন শিক্ষার্থীকে সামনে ডেকে রোলপ্লে করান।",
        "ধাপ ৩: ১৭ জন প্রার্থী ও ৭টি পদের তথ্যটি বিশেষভাবে মনে রাখান।"
      ]
    },
    {
      id: 3,
      title: "2.1 & 2.2 Picture Description & Comprehension",
      subtitle: "ভোটের লাইন, ব্যালট বক্স ও পরিচ্ছন্নতা অভিযানের ছবি বর্ণনা (পৃষ্ঠা ২৫–২৬)",
      phase: "৩. ছবি বর্ণনা ও প্রশ্নোত্তর (Comprehension • Session 23)",
      duration: "৫ মিনিট",
      themeColor: "from-cyan-700 to-teal-700",
      imageEmoji: "🗳️ 🧹 🤝",
      sceneType: "reading",
      hasVisualStage: true,
      content: {
        englishText: [
          "Activity 2.1 Picture Descriptions (p. 25):",
          "• Picture 1: Some students are standing in a line. They are ready to vote in the student council election.",
          "• Picture 2: A boy is putting his ballot paper into the ballot box. Other students are waiting happily for their turn.",
          "• Picture 3: Students are sweeping the school yard with brooms. A teacher is guiding them to keep the school clean."
        ],
        banglaExplanation: "পৃষ্ঠা ২৫-এর তিনটি ছবিতে নির্বাচনের ধারাবাহিক চিত্র ফুটে উঠেছে: প্রথম ছবিতে শিক্ষার্থীরা সুশৃঙ্খল লাইনে দাঁড়িয়ে ভোট দেওয়ার প্রস্তুতি নিচ্ছে; দ্বিতীয় ছবিতে একজন শিক্ষার্থী গোলাপি ব্যালট বক্সে ভোট দিচ্ছে; আর তৃতীয় ছবিতে নির্বাচিত প্রতিনিধিরা সবাই মিলে ঝাড়ু হাতে বিদ্যালয় প্রাঙ্গণ পরিষ্কার করছে।",
        debatePrompt: {
          title: "স্টুডেন্ট কাউন্সিলের প্রথম কাজ (Leader's Priority)",
          question: "স্টুডেন্ট কাউন্সিলে নির্বাচিত হলে তুমি কোন কাজটিকে সবার আগে গুরুত্ব দেবে?",
          optionA: {
            label: "পরিচ্ছন্নতা ও সবুজ ক্যাম্পাস গড়া",
            statLabel: "সুস্থ পরিবেশ",
            reason: "পরিষ্কার শ্রেণিকক্ষ, বিশুদ্ধ পানি ও সবুজ বাগান থাকলে সবার মন প্রফুল্ল থাকে এবং রোগবালাই দূরে থাকে।"
          },
          optionB: {
            label: "পিছিয়ে পড়া সহপাঠীদের পড়াশোনা ও বই ধার সহায়তা",
            statLabel: "সহযোগিতামূলক শিখন",
            reason: "বুক কর্নার ও সহপাঠী সহায়তার মাধ্যমে ক্লাসের সবাই একসাথে এগিয়ে যেতে পারে।"
          },
          teacherTip: "Activity 2.2-এর (a) থেকে (e) প্রশ্নগুলো জোড়ায় অনুশীলন করান।"
        }
      },
      teacherNotes: "দ্বিতীয় ও তৃতীয় ছবির জন্য শিক্ষার্থীদের নিজেদের ভাষায় ২টি করে ইংরেজি বাক্য খাতায় লিখতে বলুন।",
      quickTeachingSteps: [
        "ধাপ ১: তিনটি ছবির ঘটনা পর্যায়ক্রমে আলোচনা করুন।",
        "ধাপ ২: Activity 2.2-এর ৫টি প্রশ্নের উত্তর সংলাপ থেকে খুঁজে বের করান।"
      ]
    },
    {
      id: 4,
      title: "Vocabulary Workshop: Election & Formal Letters",
      subtitle: "নির্বাচন ও আবেদনপত্র বিষয়ক মূল শব্দভাণ্ডার (পৃষ্ঠা ২৪–২৯)",
      phase: "৪. শব্দভাণ্ডার অনুশীলন (Vocabulary • Sessions 22 & 26)",
      duration: "৫ মিনিট",
      themeColor: "from-amber-600 to-indigo-700",
      imageEmoji: "🔤 🗳️ ✉️",
      sceneType: "vocabulary",
      hasVisualStage: true,
      content: {
        englishText: [
          "Click any word card to inspect syllables, phonetics, and Bangla meaning:"
        ],
        banglaExplanation: "স্টুডেন্ট কাউন্সিল ও আনুষ্ঠানিক আবেদনপত্র লেখার গুরুত্বপূর্ণ শব্দগুলোর অর্থ ও উচ্চারণ শিখে নিই:",
        vocabulary: [
          {
            word: "Candidate",
            syllables: ["CAN", "di", "date"],
            phonetic: "/ˈkæn.dɪ.dət/",
            meaning: "প্রার্থী / প্রতিদ্বন্দ্বী",
            partOfSpeech: "Noun",
            example: "Seventeen candidates are competing for seven positions.",
            icon: "🙋‍♀️"
          },
          {
            word: "Election",
            syllables: ["e", "LEC", "tion"],
            phonetic: "/ɪˈlek.ʃən/",
            meaning: "নির্বাচন / ভোট গ্রহণ",
            partOfSpeech: "Noun",
            example: "Today is the student council election.",
            icon: "🗳️"
          },
          {
            word: "Compete",
            syllables: ["com", "PETE"],
            phonetic: "/kəmˈpiːt/",
            meaning: "প্রতিদ্বন্দ্বিতা করা",
            partOfSpeech: "Verb",
            example: "Students from class 3 to 5 compete in the election.",
            icon: "🏅"
          },
          {
            word: "Assist",
            syllables: ["as", "SIST"],
            phonetic: "/əˈsɪst/",
            meaning: "সহায়তা করা / সাহায্য করা",
            partOfSpeech: "Verb",
            example: "I'll assist the teachers to make our school a better place.",
            icon: "🤝"
          },
          {
            word: "Application",
            syllables: ["ap", "pli", "CA", "tion"],
            phonetic: "/ˌæp.lɪˈkeɪ.ʃən/",
            meaning: "আবেদনপত্র / দরখাস্ত",
            partOfSpeech: "Noun",
            example: "Rashed wrote an application for leave in advance.",
            icon: "📄"
          },
          {
            word: "Obediently",
            syllables: ["o", "BE", "di", "ent", "ly"],
            phonetic: "/əˈbiː.di.ənt.li/",
            meaning: "বাধ্যগতভাবে (আবেদনপত্রের সমাপ্তিতে)",
            partOfSpeech: "Adverb",
            example: "Yours obediently, Rashed Alam.",
            icon: "✒️"
          }
        ]
      },
      teacherNotes: "Application ও Obediently শব্দ দুটির বানান বোর্ডে ভেঙে দেখান যাতে পরীক্ষায় আবেদনপত্র লেখার সময় ভুল না হয়।",
      quickTeachingSteps: [
        "ধাপ ১: ফ্ল্যাশকার্ডগুলোর উচ্চারণ ও সিলেবল শোনান।",
        "ধাপ ২: প্রতিটি শব্দ দিয়ে মৌখিক বাক্য তৈরি করান।"
      ]
    },
    {
      id: 5,
      title: "3.1 & 4.1 Language Focus: Simple Future Tense ('will')",
      subtitle: "ভবিষ্যতের কাজ ও পরিকল্পনা প্রকাশে Subject + will + Verb এর ব্যবহার (পৃষ্ঠা ২৬–২৭)",
      phase: "৫. ব্যাকরণ পাঠ — Simple Future Tense (Sessions 24–25)",
      duration: "৭ মিনিট",
      themeColor: "from-violet-600 to-indigo-700",
      imageEmoji: "🚀 ⏳ 💡",
      sceneType: "grammar",
      hasVisualStage: true,
      content: {
        englishText: [
          "We use the Simple Future Tense to say what will happen later: Subject + will + Main Verb (base form).",
          "• Short forms: I'll = I will • We'll = We will • What'll = What will • won't = will not.",
          "• Activity 3.1.1 Future Verbs (p. 27): a) will swim • b) will...live • c) will be • d) won't go • e) Will...help • f) We'll sing.",
          "• Activity 3.1.2 Election Passage Answers: The student council election at our school will happen tomorrow. Seventeen students are competing for seven positions. We will choose (or will vote) our leaders. The elected students will help our teachers make the school a better place. Also, they will keep our school clean."
        ],
        banglaExplanation: "ভবিষ্যতে কোনো কাজ ঘটবে বা কেউ কিছু করবে বোঝাতে Simple Future Tense ব্যবহৃত হয়। এর গঠন খুবই সহজ: Subject + will + মূল Verb-এর base form (যেমন: I will assist, He will finish, They will distribute)। না-বোধক হলে 'will not (won't)' বসে।",
        activityTask: "Activity 4.1 (পৃষ্ঠা ২৭): তুমি স্টুডেন্ট কাউন্সিলের সদস্য নির্বাচিত হলে স্কুলের জন্য কী কী করবে—'I will...' ব্যবহার করে ৫টি বাক্য বলো!"
      },
      teacherNotes: "'will'-এর পরে কখনোই verb-এর সাথে s/es, ing বা past form বসে না (সবসময় base verb বসে)—এই নিয়মটি স্পষ্ট করে বুঝিয়ে দিন।",
      quickTeachingSteps: [
        "ধাপ ১: পৃষ্ঠা ২৬-এর ছক (Subject + Auxiliary verb 'will' + Main verb) বুঝিয়ে দিন।",
        "ধাপ ২: Activity 3.1.1 ও 3.1.2-এর শূন্যস্থানগুলো বোর্ডে বা ভিজ্যুয়াল স্টেজে সমাধান করান।",
        "ধাপ ৩: Activity 4.1 অনুযায়ী প্রত্যেককে 'I will...' দিয়ে ৫টি ভবিষ্যৎ পরিকল্পনা লিখতে বলুন।"
      ]
    },
    {
      id: 6,
      title: "5.1 Formal Letter: 7 Parts of an Application",
      subtitle: "প্রধান শিক্ষকের নিকট অগ্রিম ছুটির আবেদনপত্রের ৭টি অংশ (পৃষ্ঠা ২৮)",
      phase: "৬. আবেদনপত্রের কাঠামো (Application Anatomy • Session 26)",
      duration: "৬ মিনিট",
      themeColor: "from-emerald-600 to-teal-700",
      imageEmoji: "✉️ 📋 🏫",
      sceneType: "grammar",
      hasVisualStage: true,
      content: {
        englishText: [
          "Model Application by Rashed Alam (Class 5, Roll-04, Raipur Govt. Primary School, Lakshmipur):",
          "1. Date: 21 April 2026",
          "2. Recipient's address: The Headteacher, Raipur Government Primary School, Raipur, Lakshmipur",
          "3. Subject: Application for leave in advance.",
          "4. Salutation: Dear Sir, / Dear Madam,",
          "5. Body: With due respect, I would like to state that... My mother is very sick... Therefore, I kindly request you to grant me the leave in advance from 22 April 2026 to 23 April 2026 and oblige thereby.",
          "6. Closing: Yours obediently, / Yours sincerely,",
          "7. Applicant's name & address: Name, Roll, Section, Class-Five, School Name."
        ],
        banglaExplanation: "পৃষ্ঠা ২৮-এ রাশেদ আলমের লেখা অগ্রিম ছুটির আবেদনপত্রের মাধ্যমে একটি আনুষ্ঠানিক দরখাস্তের (Formal Application) ৭টি অপরিহার্য অংশ দেখানো হয়েছে: ১) তারিখ, ২) প্রাপকের পদবি ও ঠিকানা, ৩) বিষয় (Subject), ৪) সম্ভাষণ (Dear Sir/Madam,), ৫) মূল বক্তব্য (Body), ৬) সমাপ্তি (Yours obediently,), এবং ৭) আবেদনকারীর নাম, রোল, শাখা ও বিদ্যালয়ের নাম।",
        activityTask: "বাম পাশের 'আবেদনপত্র বিল্ডার (7 Parts)'-এ প্রতিটি অংশে ক্লিক করে এর অবস্থান ও নিয়ম দেখে নাও!"
      },
      teacherNotes: "বাম মার্জিন বরাবর সোজা লাইনে (Block style) তারিখ থেকে শুরু করে নিচের নাম পর্যন্ত লেখার আধুনিক নিয়মটি পৃষ্ঠা ২৮ দেখিয়ে বুঝিয়ে দিন।",
      quickTeachingSteps: [
        "ধাপ ১: আবেদনপত্রের ৭টি অংশ ক্রমানুসারে বোর্ডে চিহ্নিত করে দেখান।",
        "ধাপ ২: 'With due respect' ও 'Therefore, I kindly request you...' বাক্য দুটি মুখস্থ নয়, অর্থ বুঝে অনুশীলন করান।",
        "ধাপ ৩: জোড়ায় বসে ৭টি অংশের নাম ক্রমানুসারে বলতে বলুন।"
      ]
    },
    {
      id: 7,
      title: "5.2 & 5.3 Library Card & Math Olympiad Applications",
      subtitle: "লাইব্রেরি কার্ড ও জুনিয়র ম্যাথ অলিম্পিয়াডে অংশগ্রহণের আবেদনপত্র অনুশীলন (পৃষ্ঠা ২৯)",
      phase: "৭. প্রায়োগিক লিখন ও ড্রিল (Application Practice • Sessions 26–27)",
      duration: "৬ মিনিট",
      themeColor: "from-blue-600 to-indigo-800",
      imageEmoji: "🪪 🧮 ✒️",
      sceneType: "activity",
      hasVisualStage: true,
      content: {
        englishText: [
          "Activity 5.2 Solved Gaps (Library Membership Card, p. 29):",
          "• '...borrow books from our school library. To do this, I need a library membership card. So, I kindly request you to issue me a library membership card and oblige thereby.'",
          "Activity 5.3 Prompt (Junior Math Olympiad):",
          "• Subject: Application for permission to attend the Junior Math Olympiad competition.",
          "• Key Body Line: 'I would like to participate in the Junior Math Olympiad competition to be held on [Date]. Therefore, I kindly request you to grant me permission to attend the competition and oblige thereby.'"
        ],
        banglaExplanation: "পৃষ্ঠা ২৯-এর Activity 5.2-এ লাইব্রেরি মেম্বারশিপ কার্ড পাওয়ার আবেদনপত্রের শূন্যস্থান পূরণ এবং Activity 5.3-এ জুনিয়র ম্যাথ অলিম্পিয়াড প্রতিযোগিতায় অংশগ্রহণের অনুমতির জন্য প্রধান শিক্ষকের নিকট আবেদনপত্র লেখার অনুশীলন দেওয়া হয়েছে।",
        sortingGame: {
          instruction: "নিচের বাক্য ও অংশগুলো কোন কালের বা আবেদনপত্রের কোন অংশের—সঠিক ঘরে সাজাও:",
          categories: {
            cat1: { id: "top_parts", label: "আবেদনপত্রের শুরুর অংশ (Top Parts)", icon: "📌", theme: "sky" },
            cat2: { id: "bottom_parts", label: "মূল বক্তব্য ও শেষ অংশ (Body & Closing)", icon: "✒️", theme: "emerald" }
          },
          items: [
            { id: "u5-a1", label: "21 April 2026 (Date)", category: "top_parts", icon: "📅" },
            { id: "u5-a2", label: "The Headteacher, Raipur GPS", category: "top_parts", icon: "🏫" },
            { id: "u5-a3", label: "Subject: Request for a library card.", category: "top_parts", icon: "📋" },
            { id: "u5-a4", label: "With due respect, I would like to state...", category: "bottom_parts", icon: "📝" },
            { id: "u5-a5", label: "Yours obediently, / Yours sincerely,", category: "bottom_parts", icon: "🤝" },
            { id: "u5-a6", label: "Rashed Alam, Roll-04, Class-Five", category: "bottom_parts", icon: "🎓" }
          ]
        },
        punctuationDrill: {
          instruction: "আবেদনপত্র ও সংলাপের সঠিক যতিচিহ্ন বসাও:",
          challenges: [
            {
              id: "u5-p1",
              sentenceBefore: "Dear Madam",
              missingMark: ",",
              meaning: "প্রিয় ম্যাডাম, (সম্ভাষণের পর কমা বসে)",
              options: [",", "?", "!"]
            },
            {
              id: "u5-p2",
              sentenceBefore: "What'll you do if you win",
              missingMark: "?",
              meaning: "তুমি জয়ী হলে কী করবে?",
              options: ["?", ".", "!"]
            },
            {
              id: "u5-p3",
              sentenceBefore: "Yours obediently",
              missingMark: ",",
              meaning: "আপনার একান্ত অনুগত, (Closing-এর পর কমা বসে)",
              options: [",", "?", "!"]
            }
          ]
        }
      },
      teacherNotes: "শিক্ষার্থীদের নিজ নিজ নাম, রোল ও বিদ্যালয়ের নাম বসিয়ে Activity 5.2 ও 5.3 খাতায় অনুশীলন করান।",
      quickTeachingSteps: [
        "ধাপ ১: Activity 5.2-এর শূন্যস্থানগুলো মুখে ও বোর্ডে পূরণ করান।",
        "ধাপ ২: সর্টিং গেমে আবেদনপত্রের ক্রম যাচাই করুন।",
        "ধাপ ৩: Dear Sir, ও Yours obediently,-এর পর কমার ব্যবহার নিশ্চিত করুন।"
      ]
    },
    {
      id: 8,
      title: "Interactive Chain-Drill: My Manifesto & Future Pledges",
      subtitle: "ক্ষুদে নেতার নির্বাচনী ইশতেহার ও মৌখিক উপস্থাপনা (পৃষ্ঠা ২৪–২৭)",
      phase: "৮. মৌখিক উপস্থাপনা (Speaking Practice • Session 28)",
      duration: "৪ মিনিট",
      themeColor: "from-teal-600 to-cyan-800",
      imageEmoji: "🎙️ 🌟 🏫",
      sceneType: "activity",
      hasVisualStage: true,
      content: {
        englishText: [
          "Sample 5-Sentence Student Council Speech (Activity 4.1 Model):",
          "1. Hello friends! If I am elected to the Student Council, I will work hard for everyone.",
          "2. First, I will assist our respected teachers in organizing classroom activities.",
          "3. Second, I will lead a weekly team to keep our classrooms and playground clean.",
          "4. Third, I will plant flower trees in our school garden and water them regularly.",
          "5. Finally, I will always help younger students and make our school a joyful place!"
        ],
        banglaExplanation: "স্টুডেন্ট কাউন্সিলের একজন প্রার্থী হিসেবে ৫ বাক্যের একটি আদর্শ ইংরেজি বক্তৃতা উপরে দেওয়া হলো। প্রতিটি বাক্যে লক্ষ করো কীভাবে 'I will + verb' ব্যবহার করা হয়েছে। মাইক বাটন চেপে বক্তৃতাটি নিজের কণ্ঠে অনুশীলন করো!"
      },
      teacherNotes: "২–৩ জন শিক্ষার্থীকে ক্লাসের সামনে এসে ক্ষুদে প্রার্থী হিসেবে এই ৫টি বাক্য বা নিজেদের লেখা ৫টি বাক্য পাঠ করে শোনাতে উৎসাহিত করুন।",
      quickTeachingSteps: [
        "ধাপ ১: আদর্শ ৫টি বাক্য স্পষ্ট স্বরে পড়ে শোনান।",
        "ধাপ ২: প্রতিটি বাক্যে 'will + verb' চিহ্নিত করান।",
        "ধাপ ৩: শিক্ষার্থীদের আত্মবিশ্বাসের সাথে সামনে এসে উপস্থাপন করতে বলুন।"
      ]
    },
    {
      id: 9,
      title: "Review Session, Quiz & 20-Mark Worksheet",
      subtitle: "ইউনিট ৫ পুনরালোচনা, কুইজ ও প্রিন্টেবল মূল্যায়নপত্র (পৃষ্ঠা ২৪–২৯)",
      phase: "৯. মূল্যায়ন ও সমাপ্তি (Review • Session 28)",
      duration: "৪ মিনিট",
      themeColor: "from-slate-800 to-indigo-950",
      imageEmoji: "🏆 📝 🎖️",
      sceneType: "summary",
      hasVisualStage: true,
      content: {
        englishText: [
          "Unit 5 Key Takeaways (pp. 24–29):",
          "• Students from Classes 3–5 compete in the Student Council election (17 candidates for 7 positions).",
          "• Simple Future Tense: Subject + will + base verb (e.g., 'I will assist', 'We will vote').",
          "• Formal Application has 7 parts: Date, Recipient, Subject, Salutation, Body, Closing, Applicant's details."
        ],
        banglaExplanation: "চমৎকার! তোমরা Phase 1-এর পঞ্চম ইউনিট (Unit 5: Student Council) সফলভাবে সম্পন্ন করেছ। কুইজটির উত্তর দাও এবং ২০ নম্বরের ওয়ার্কশিটটি অনুশীলন করো!",
        quiz: {
          question: "How many candidates are competing for how many positions in Upala's school Student Council election?",
          options: [
            "10 candidates for 5 positions",
            "17 candidates for 7 positions",
            "15 candidates for 6 positions",
            "20 candidates for 10 positions"
          ],
          answer: "17 candidates for 7 positions",
          hint: "উপলা টিভি রিপোর্টারকে বলেছিল: 'Seventeen candidates are competing for seven positions.'"
        }
      },
      teacherNotes: "শিক্ষক সহায়িকার Session 28 অনুযায়ী Future Simple গঠন ও Formal Letter-এর ৭টি অংশ সংক্ষেপে পুনরালোচনা করান।",
      quickTeachingSteps: [
        "ধাপ ১: কুইজটির উত্তর যাচাই করুন।",
        "ধাপ ২: আবেদনপত্রের ৭টি অংশের নাম ক্রমানুসারে জিজ্ঞেস করুন।",
        "ধাপ ৩: ২০ নম্বরের ওয়ার্কশিটটি অনুশীলনের জন্য প্রদান করুন।"
      ]
    }
  ],
  worksheetCompanion: {
    schoolHeader: "প্রাথমিক পাঠশালা ডিজিটাল মূল্যায়ন পরীক্ষা ২০২৬",
    examTitle: "Class 5 English Evaluation — Unit 5: Student Council (pp. 24–29)",
    classGrade: "Class 5 (৫ম শ্রেণি)",
    subject: "English for Today (2026 Syllabus)",
    time: "৩০ মিনিট",
    marks: 20,
    sections: [
      {
        type: "fillBlanks",
        title: "Section A: Simple Future Tense Gap-Fill (Activity 3.1.2 — 5 Marks)",
        instruction: "বক্সের ক্রিয়াপদগুলোর সঠিক Future form ('will + verb') বসিয়ে শূন্যস্থান পূরণ করো: [ keep, choose, help, happen, compete ]",
        content: [
          "1. The student council election at our school ________________ tomorrow.",
          "2. Students from class three to five ________________ in the election.",
          "3. We ________________ our student leaders by voting.",
          "4. The elected students ________________ our teachers make the school a better place.",
          "5. Also, they ________________ our school clean."
        ]
      },
      {
        type: "matching",
        title: "Section B: Match Parts of a Formal Application (Activity 5.1 — 5 Marks)",
        instruction: "আবেদনপত্রের অংশের নামের (Column A) সাথে সঠিক উদাহরণের (Column B) মিল করো:",
        content: [
          { a: "1. Date", b: "a. Dear Sir, / Dear Madam," },
          { a: "2. Recipient's address", b: "b. Yours obediently," },
          { a: "3. Subject", b: "c. 21 April 2026" },
          { a: "4. Salutation", b: "d. The Headteacher, Raipur GPS" },
          { a: "5. Closing", b: "e. Application for leave in advance." }
        ]
      },
      {
        type: "trueFalse",
        title: "Section C: True or False (5 Marks)",
        instruction: "সঠিক হলে True এবং ভুল হলে False লেখো:",
        content: [
          "1. Only students of Class Five can be candidates in the Student Council election. ( __________ )",
          "2. Seventeen candidates are competing for seven positions. ( __________ )",
          "3. Sadia plans to assist teachers and keep the school clean if she wins. ( __________ )",
          "4. 'I'll' is the short form of 'I will'. ( __________ )",
          "5. Rashed Alam wrote an application because his father was going abroad. ( __________ )"
        ]
      },
      {
        type: "shortQuestions",
        title: "Section D: Questions & Application Writing (5 Marks)",
        instruction: "নিচের প্রশ্ন দুটির উত্তর দাও এবং ৩ নং আবেদনপত্রের মূল অংশ পূরণ করো:",
        content: [
          "1. Who can be candidates in the Student Council election?\n   Answer: ________________________________________________________________",
          "2. Write two sentences using 'I will...' about your future plans for your school.\n   Answer: ________________________________________________________________",
          "3. Write the Subject line of an application asking permission to attend the Junior Math Olympiad.\n   Subject: _______________________________________________________________"
        ]
      }
    ]
  }
};

export const CLASS5_UNIT1_TO_10_DECKS: Record<string, SlideDeck> = {
  "c5-u1-at-the-library": C5_U1_AT_THE_LIBRARY_DECK,
  "c5-u2-our-school-garden": C5_U2_OUR_SCHOOL_GARDEN_DECK,
  "c5-u3-be-quiet-please": C5_U3_BE_QUIET_PLEASE_DECK,
  "c5-u4-my-home-district": C5_U4_MY_HOME_DISTRICT_DECK,
  "c5-u5-student-council": C5_U5_STUDENT_COUNCIL_DECK,
};
