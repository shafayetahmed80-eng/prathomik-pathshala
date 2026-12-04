import type { SlideDeck } from "./slidesTypes";

// =========================================================================
// 1. PRE-PRIMARY BANGLA: অধ্যায় ১ — স্বরবর্ণের আনন্দ (অ থেকে ঔ)
// =========================================================================
export const PP_BANGLA_SWARABARNA_DECK: SlideDeck = {
  id: "pp-bangla-swarabarna",
  grade: "প্রাক-প্রাথমিক (Pre-Primary)",
  subject: "বাংলা ও বর্ণমালা (আমার বই)",
  unit: "অধ্যায় ১: স্বরবর্ণের আনন্দ (অ থেকে ঔ)",
  lesson: "পাঠ ১: অ থেকে ঔ — ছবি ও ছন্দে স্বরবর্ণ চিনি",
  topic: "এনসিটিবি প্রাক-প্রাথমিক আমার বই (৪+ ও ৫+ স্তর)",
  category: "bangla",
  thumbnailEmoji: "অ",
  totalSlides: 7,
  slides: [
    {
      id: 1,
      title: "এসো স্বরবর্ণের রাজ্যে যাই!",
      subtitle: "ছবি দেখে ও ছড়া শুনে অ থেকে ঔ চিনি",
      phase: "১. শুভেচ্ছা ও কৌতূহল জাগানো (Warm-up)",
      duration: "৫ মিনিট",
      themeColor: "emerald",
      imageEmoji: "🦋",
      hasVisualStage: true,
      content: {
        englishText: [
          "এসো সোনামণিরা, আজ আমরা বাংলা স্বরবর্ণের ১১টি বন্ধু চিনব!",
          "অ আ ই ঈ উ ঊ ঋ এ ঐ ও ঔ — সবাই মিলে আনন্দে পড়ি।"
        ],
        banglaExplanation: "বাংলা বর্ণমালায় মোট ১১টি স্বরবর্ণ আছে। ছবির সাথে ধ্বনি মিলিয়ে পড়লে শিশুরা খুব সহজে প্রতিটি বর্ণ চিনতে পারে।",
        activityTask: "সবাই হাততালি দিয়ে বলো: অ, আ, ই, ঈ!"
      },
      teacherNotes: "শিশুদের অর্ধবৃত্তাকারে বসিয়ে বর্ণের রঙিন কার্ড দেখান এবং সমস্বরে আনন্দের সাথে ধ্বনি উচ্চারণ করান।",
      quickTeachingSteps: [
        "হাসিমুখে কুশল বিনিময় করুন",
        "বড় অ এবং আ কার্ড দেখিয়ে কৌতূহল জাগান",
        "তালে তালে স্বরবর্ণের ছড়া বলান"
      ]
    },
    {
      id: 2,
      title: "অ এবং আ — অজগর ও আম",
      subtitle: "প্রথম দুটি স্বরবর্ণ ও ছবির মিল",
      phase: "২. বর্ণ ও ছবি পরিচিতি (Presentation A)",
      duration: "৬ মিনিট",
      themeColor: "amber",
      imageEmoji: "🥭",
      hasVisualStage: true,
      content: {
        englishText: [
          "অ-তে অজগরটি আসছে তেড়ে।",
          "আ-তে আমটি আমি খাব পেড়ে।"
        ],
        banglaExplanation: "'অ' হলো প্রথম স্বরবর্ণ। 'অ'-এর পাশে আকার (া) যোগ করলেই 'আ' তৈরি হয়, যেমন—আম, আকাশ, আলো।",
        vocabulary: [
          { word: "অজগর", syllables: ["অ", "জ", "গর"], phonetic: "অ-জ-গর", meaning: "বড় আকারের নির্বিষ সাপ", partOfSpeech: "বিশেষ্য", example: "অজগর বনে থাকে।", icon: "🐍" },
          { word: "আম", syllables: ["আম"], phonetic: "আ-ম", meaning: "গ্রীষ্মকালের রসালো মিষ্টি ফল", partOfSpeech: "বিশেষ্য", example: "পাকা আম খেতে খুব মিষ্টি।", icon: "🥭" },
          { word: "আকাশ", syllables: ["আ", "কাশ"], phonetic: "আ-কা-শ", meaning: "মাথার ওপরের নীল গগন", partOfSpeech: "বিশেষ্য", example: "নীল আকাশে পাখি ওড়ে।", icon: "🌤️" }
        ]
      },
      teacherNotes: "আঙুল দিয়ে শূন্যে 'অ' ও 'আ' লেখার ভঙ্গি করান এবং পাকা আমের ছবি দেখিয়ে আ-ধ্বনি চেনান।"
    },
    {
      id: 3,
      title: "ই, ঈ, উ, ঊ ও ঋ — নদী ও প্রকৃতি",
      subtitle: "হ্রস্ব ও দীর্ঘ স্বরধ্বনির মজার ছন্দ",
      phase: "৩. ধ্বনি চর্চা (Phonics & Rhythm)",
      duration: "৭ মিনিট",
      themeColor: "sky",
      imageEmoji: "🐟",
      hasVisualStage: true,
      content: {
        englishText: [
          "ই-তে ইলিশ ভাজা খেতে মজা, ঈ-তে ঈগল পাখির রাজা।",
          "উ-তে উট চলেছে মরুর দেশে, ঊ-তে ঊষা হাসে পূর্ব আকাশে।",
          "ঋ-তে ফুলে ফুলে ছড়ায় রঙিন ঋতু।"
        ],
        banglaExplanation: "হ্রস্ব-ই (ই) দ্রুত উচ্চারিত হয় আর দীর্ঘ-ঈ (ঈ) একটু টেনে উচ্চারণ করতে হয়। ইলিশ আমাদের জাতীয় মাছ।",
        vocabulary: [
          { word: "ইলিশ", syllables: ["ই", "লিশ"], phonetic: "ই-লি-শ", meaning: "বাংলাদেশের জাতীয় মাছ", partOfSpeech: "বিশেষ্য", example: "পদ্মা নদীর ইলিশ খুব সুস্বাদু।", icon: "🐟" },
          { word: "ঈগল", syllables: ["ঈ", "গল"], phonetic: "ঈ-গ-ল", meaning: "তীক্ষ্ণ দৃষ্টিসম্পন্ন বড় শিকারি পাখি", partOfSpeech: "বিশেষ্য", example: "ঈগল অনেক উঁচুতে ওড়ে।", icon: "🦅" },
          { word: "উট", syllables: ["উট"], phonetic: "উ-ট", meaning: "মরুভূমির জাহাজ নামে পরিচিত প্রাণী", partOfSpeech: "বিশেষ্য", example: "উট মরুভূমিতে চলে।", icon: "🐪" },
          { word: "ঋতু", syllables: ["ঋ", "তু"], phonetic: "ঋ-তু", meaning: "বছরের আবহাওয়া ভাগ (বাংলাদেশে ৬টি ঋতু)", partOfSpeech: "বিশেষ্য", example: "বাংলাদেশ ষড়ঋতুর দেশ।", icon: "🌸" }
        ]
      },
      teacherNotes: "শিশুদের ছোট টান (ই, উ) এবং একটু লম্বা টান (ঈ, ঊ)-এর পার্থক্য হাত প্রসারিত করে দেখান।"
    },
    {
      id: 4,
      title: "এ, ঐ, ও এবং ঔ — গানের সুরে শেষ চার বর্ণ",
      subtitle: "একতারা, ঐরাবত, ওল ও ঔষধ",
      phase: "৪. বর্ণ সম্পূর্ণকরণ (Presentation B)",
      duration: "৬ মিনিট",
      themeColor: "purple",
      imageEmoji: "🪕",
      hasVisualStage: true,
      content: {
        englishText: [
          "এ-তে একতারাটি বাজে বেশ, ঐ-তে ঐরাবতের বড় দেশ।",
          "ও-তে ওল খেয়ো না ধরবে গলা, ঔ-তে ঔষধ খেতে মিছে বলা!"
        ],
        banglaExplanation: "এ, ঐ, ও, ঔ শেখার মাধ্যমে ১১টি স্বরবর্ণ পূর্ণ হলো। একতারা বাউল গানের ঐতিহ্যবাহী বাদ্যযন্ত্র।",
        dialogue: [
          { speaker: "শিক্ষক", team: "শিক্ষক দল", text: "সোনামণিরা বলো তো, এ দিয়ে কী হয়?", avatar: "👩‍🏫" },
          { speaker: "মিনা", team: "শিক্ষার্থী দল", text: "এ দিয়ে একতারা বাজে টুংটাং!", avatar: "👧" },
          { speaker: "শিক্ষক", team: "শিক্ষক দল", text: "বাহ! আর অসুখ হলে ঔ দিয়ে কী খাই?", avatar: "👩‍🏫" },
          { speaker: "রাজু", team: "শিক্ষার্থী দল", text: "ঔ দিয়ে ঔষধ খাই, সুস্থ হয়ে যাই!", avatar: "👦" }
        ]
      },
      teacherNotes: "শিক্ষক ও শিক্ষার্থীর সংলাপটি অভিনয় করে দেখান যাতে লাজুক শিশুরাও অংশ নেয়।"
    },
    {
      id: 5,
      title: "ছবি ও প্রথম বর্ণ আলাদা করি",
      subtitle: "কোন শব্দটি অ/আ দিয়ে আর কোনটি ই/উ দিয়ে?",
      phase: "৫. খেলার মাধ্যমে বাছাই (Sorting Activity)",
      duration: "৭ মিনিট",
      themeColor: "emerald",
      imageEmoji: "🧩",
      hasVisualStage: true,
      content: {
        englishText: [
          "শব্দের প্রথম ধ্বনি শুনে সঠিক ঘরে বসাও।"
        ],
        banglaExplanation: "শব্দের শুরুতে কোন স্বরধ্বনি শোনা যাচ্ছে তা চিনতে পারলে বানান শেখা খুব সহজ হয়।",
        sortingGame: {
          instruction: "শব্দের প্রথম বর্ণ অনুযায়ী সঠিক ঝুড়িতে সাজাও:",
          categories: {
            cat1: { id: "a_group", label: "অ / আ ধ্বনির শব্দ", icon: "🥭", theme: "amber" },
            cat2: { id: "i_u_group", label: "ই / উ ধ্বনির শব্দ", icon: "🐟", theme: "sky" }
          },
          items: [
            { id: "pp1", label: "আম (আ)", category: "a_group", icon: "🥭" },
            { id: "pp2", label: "ইলিশ (ই)", category: "i_u_group", icon: "🐟" },
            { id: "pp3", label: "অজগর (অ)", category: "a_group", icon: "🐍" },
            { id: "pp4", label: "উট (উ)", category: "i_u_group", icon: "🐪" },
            { id: "pp5", label: "আনারস (আ)", category: "a_group", icon: "🍍" },
            { id: "pp6", label: "ইঁদুর (ই)", category: "i_u_group", icon: "🐭" }
          ]
        }
      },
      teacherNotes: "শিশুদের একে একে ডেকে শব্দটি জোরে উচ্চারণ করতে বলুন এবং সঠিক ঝুড়ি বেছে নিতে উৎসাহ দিন।"
    },
    {
      id: 6,
      title: "আঙুল ঘুরিয়ে বর্ণ আঁকি",
      subtitle: "মাত্রা ও গোল ঘুরিয়ে অ–ঔ লেখার প্রস্তুতি",
      phase: "৬. প্রাক-লিখন অনুশীলন (Pre-Writing)",
      duration: "৫ মিনিট",
      themeColor: "rose",
      imageEmoji: "✏️",
      hasVisualStage: true,
      content: {
        englishText: [
          "প্রথমে উপরের মাত্রা টানি, তারপর গোল ঘুরিয়ে অ এবং আ লিখি।",
          "এ এবং ঐ বর্ণে উপরে পূর্ণ মাত্রা থাকে না।"
        ],
        banglaExplanation: "স্বরবর্ণ লেখার সময় কোন বর্ণে পূর্ণমাত্রা (অ, আ, ই, ঈ, উ, ঊ), কোনটিতে অর্ধমাত্রা (ঋ) আর কোনটিতে মাত্রা নেই (এ, ঐ, ও, ঔ) তা খেয়াল রাখি।",
        vocabulary: [
          { word: "একতারা", syllables: ["এক", "তা", "রা"], phonetic: "এ-ক-তা-রা", meaning: "একটি তারবিশিষ্ট লোকজ বাদ্যযন্ত্র", partOfSpeech: "বিশেষ্য", example: "বাউল একতারা বাজিয়ে গান গান।", icon: "🪕" },
          { word: "ঔষধ", syllables: ["ঔ", "ষধ"], phonetic: "ঔ-ষ-ধ", meaning: "রোগ সারানোর পথ্য বা ওষুধ", partOfSpeech: "বিশেষ্য", example: "ডাক্তারের পরামর্শে ঔষধ খাই।", icon: "💊" }
        ]
      },
      teacherNotes: "বোর্ডে বড় করে ডট দিয়ে 'অ' এবং 'আ' লিখে শিশুদের চক বা মার্কার দিয়ে ডট মেলাতে দিন।"
    },
    {
      id: 7,
      title: "আনন্দ কুইজ ও পুনরালোচনা",
      subtitle: "দেখি কে কত দ্রুত স্বরবর্ণ চিনতে পারে!",
      phase: "৭. মূল্যায়ন ও সমাপ্তি (Assessment)",
      duration: "৪ মিনিট",
      themeColor: "emerald",
      imageEmoji: "🏆",
      hasVisualStage: true,
      content: {
        englishText: [
          "সবাই মিলে আরেকবার বলি: অ আ ই ঈ উ ঊ ঋ এ ঐ ও ঔ!"
        ],
        banglaExplanation: "আজ আমরা বাংলা বর্ণমালার ১১টি স্বরবর্ণ ছবি ও ছন্দের সাহায্যে চিনলাম।",
        quiz: {
          question: "বাংলা বর্ণমালায় মোট কয়টি স্বরবর্ণ আছে?",
          options: ["৭টি", "৯টি", "১১টি", "১২টি"],
          answer: "১১টি",
          hint: "অ থেকে ঔ পর্যন্ত গুনে দেখো—মোট ১১টি স্বরবর্ণ রয়েছে!"
        }
      },
      teacherNotes: "সঠিক উত্তরদাতাদের তালি দিয়ে উৎসাহিত করুন এবং বাড়িতে বাবা-মাকে ৩টি স্বরবর্ণ দিয়ে শব্দ বলতে বলুন।"
    }
  ],
  worksheetCompanion: {
    schoolHeader: "প্রাথমিক পাঠশালা প্রাক-প্রাথমিক আনন্দ ওয়ার্কশিট ২০২৬",
    examTitle: "প্রাক-প্রাথমিক বাংলা — স্বরবর্ণের আনন্দ (অ থেকে ঔ)",
    classGrade: "প্রাক-প্রাথমিক (৪+ ও ৫+)",
    subject: "বাংলা ও বর্ণমালা",
    time: "২০ মিনিট",
    marks: 15,
    sections: [
      {
        type: "mcq",
        title: "ক বিভাগ: সঠিক উত্তরটিতে টিক (✓) চিহ্ন দাও (৫ নম্বর)",
        instruction: "ছবি ও শব্দের প্রথম বর্ণ মিলিয়ে সঠিক উত্তর বেছে নাও:",
        content: [
          { q: "১. 'আম' শব্দটি কোন স্বরবর্ণ দিয়ে শুরু?", options: ["অ", "আ", "ই", "উ"], answer: "আ" },
          { q: "২. 'ইলিশ' মাছের নামের প্রথম বর্ণ কোনটি?", options: ["ই", "ঈ", "এ", "ও"], answer: "ই" },
          { q: "৩. মরুভূমির প্রাণী 'উট' কোন বর্ণ দিয়ে শুরু?", options: ["অ", "উ", "ঋ", "ঐ"], answer: "উ" },
          { q: "৪. 'একতারা' শব্দটির প্রথম বর্ণ কোনটি?", options: ["এ", "ঐ", "ও", "ঔ"], answer: "এ" },
          { q: "৫. বাংলা বর্ণমালায় স্বরবর্ণ কয়টি?", options: ["৮টি", "১০টি", "১১টি", "১৫টি"], answer: "১১টি" }
        ]
      },
      {
        type: "matching",
        title: "খ বিভাগ: বর্ণের সাথে সঠিক শব্দের মিল করো (৫ নম্বর)",
        instruction: "বাম পাশের বর্ণের সাথে ডান পাশের শব্দের দাগ টেনে মিল করো:",
        content: [
          { a: "অ", b: "আম 🥭" },
          { a: "আ", b: "অজগর 🐍" },
          { a: "ই", b: "উট 🐪" },
          { a: "উ", b: "ঔষধ 💊" },
          { a: "ঔ", b: "ইলিশ 🐟" }
        ]
      },
      {
        type: "fillInTheBlanks",
        title: "গ বিভাগ: খালি ঘরে পরের স্বরবর্ণটি লেখো (৫ নম্বর)",
        instruction: "ক্রম অনুযায়ী ফাঁকা ঘরে সঠিক বর্ণটি বসাও:",
        content: [
          "১. অ, ______, ই, ঈ",
          "২. উ, ______, ঋ",
          "৩. এ, ______, ও, ঔ"
        ]
      }
    ]
  }
};

// =========================================================================
// 2. PRE-PRIMARY MATH: অধ্যায় ২–৩ — আকৃতি ও সংখ্যা গণনা (১ থেকে ১০)
// =========================================================================
export const PP_MATH_NUMBERS_SHAPES_DECK: SlideDeck = {
  id: "pp-math-numbers-shapes",
  grade: "প্রাক-প্রাথমিক (Pre-Primary)",
  subject: "গণিত ও সংখ্যা ধারণা",
  unit: "অধ্যায় ২–৩: জ্যামিতিক আকৃতি ও সংখ্যা গণনা",
  lesson: "পাঠ ২: গোল-তিনকোনা-চারকোনা ও ১ থেকে ১০ গণনা",
  topic: "এনসিটিবি প্রাক-প্রাথমিক গণিত (আকৃতি চেনা ও ছবি গুনে সংখ্যা শেখা)",
  category: "math",
  thumbnailEmoji: "🔢",
  totalSlides: 7,
  slides: [
    {
      id: 1,
      title: "খেলতে খেলতে সংখ্যা ও আকৃতি শিখি!",
      subtitle: "চারপাশের জিনিস দেখে গোল, তিনকোনা, চারকোনা ও সংখ্যা চিনি",
      phase: "১. কৌতূহল জাগানো (Warm-up)",
      duration: "৫ মিনিট",
      themeColor: "amber",
      imageEmoji: "🎈",
      hasVisualStage: true,
      content: {
        englishText: [
          "আমাদের চারপাশে কত রকমের আকৃতি ও সংখ্যা লুকিয়ে আছে!",
          "চলো হাতের আঙুল ও রঙিন ছবি গুনে ১ থেকে ১০ শিখি।"
        ],
        banglaExplanation: "খেলার ছলে বস্তু গণনা ও আকৃতি চিনলে শিশুদের গাণিতিক ভিত্তি আনন্দময় ও মজবুত হয়।"
      },
      teacherNotes: "শ্রেণিকক্ষের ঘড়ি, বই ও বল দেখিয়ে জিজ্ঞেস করুন কোনটি গোল আর কোনটি চারকোনা।"
    },
    {
      id: 2,
      title: "মজার তিনটি আকৃতি: গোল, তিনকোনা ও চারকোনা",
      subtitle: "বৃত্ত (○), ত্রিভুজ (△) এবং চতুর্ভুজ (▢)",
      phase: "২. আকৃতি পরিচিতি (Shapes Exploration)",
      duration: "৬ মিনিট",
      themeColor: "emerald",
      imageEmoji: "🔺",
      hasVisualStage: true,
      content: {
        englishText: [
          "গোল বা বৃত্তের কোনো কোণা নেই — যেমন ফুটবল ও পূর্ণিমার চাঁদ।",
          "তিনকোনা বা ত্রিভুজের ৩টি কোণা — যেমন সিঙাড়া ও পাহাড়ের চূড়া।",
          "চারকোনা বা চতুর্ভুজের ৪টি কোণা — যেমন আমাদের বই ও জানালা।"
        ],
        banglaExplanation: "কোণা গুনে আমরা সহজেই গোল (০ কোণা), তিনকোনা (৩ কোণা) ও চারকোনা (৪ কোণা) আলাদা করতে পারি।",
        vocabulary: [
          { word: "গোল (বৃত্ত)", syllables: ["গোল"], phonetic: "গো-ল", meaning: "যার কোনো কোণা নেই, চারদিক সমান বাঁকানো", partOfSpeech: "বিশেষ্য", example: "ফুটবল ও চাকা দেখতে গোল।", icon: "⚽" },
          { word: "তিনকোনা", syllables: ["তিন", "কো", "না"], phonetic: "তি-ন-কো-না", meaning: "তিনটি বাহু ও তিনটি কোণাবিশিষ্ট আকৃতি", partOfSpeech: "বিশেষ্য", example: "তিনকোনা পতাকা বাতাসে ওড়ে।", icon: "🔺" },
          { word: "চারকোনা", syllables: ["চার", "কো", "না"], phonetic: "চা-র-কো-না", meaning: "চারটি বাহু ও চারটি কোণাবিশিষ্ট আকৃতি", partOfSpeech: "বিশেষ্য", example: "আমাদের পাঠ্যবই চারকোনা।", icon: "🟦" }
        ]
      },
      teacherNotes: "কাগজ কেটে গোল, তিনকোনা ও চারকোনা কার্ড শিশুদের হাতে দিন এবং কোণা ছুঁয়ে গুনতে বলুন।"
    },
    {
      id: 3,
      title: "ছবি গুনে ১ থেকে ৫ চিনি",
      subtitle: "এক হাতে কয়টি আঙুল? এসো গুনি!",
      phase: "৩. সংখ্যা গণনা ক (Counting 1–5)",
      duration: "৭ মিনিট",
      themeColor: "sky",
      imageEmoji: "🍎",
      hasVisualStage: true,
      content: {
        englishText: [
          "১টি লাল আপেল, ২টি দোয়েল পাখি, ৩টি শাপলা ফুল।",
          "৪টি রঙিন গাড়ি আর আমাদের এক হাতে ৫টি আঙুল!"
        ],
        banglaExplanation: "প্রতিটি বস্তুতে আঙুল ছুঁয়ে এক-এক করে গুনলে কখনো ভুল হয় না। ১, ২, ৩, ৪, ৫।",
        vocabulary: [
          { word: "এক (১)", syllables: ["এক"], phonetic: "এ-ক", meaning: "গণনার প্রথম সংখ্যা (১)", partOfSpeech: "সংখ্যা", example: "আকাশে ১টি সূর্য ওঠে।", icon: "1️⃣" },
          { word: "তিন (৩)", syllables: ["তিন"], phonetic: "তি-ন", meaning: "দুইয়ের পরের সংখ্যা (৩)", partOfSpeech: "সংখ্যা", example: "ট্রাফিক বাতির ৩টি রঙ।", icon: "3️⃣" },
          { word: "পাঁচ (৫)", syllables: ["পাঁচ"], phonetic: "পাঁ-চ", meaning: "এক হাতের মোট আঙুলের সংখ্যা (৫)", partOfSpeech: "সংখ্যা", example: "আমার এক হাতে ৫টি আঙুল।", icon: "🖐️" }
        ]
      },
      teacherNotes: "শিক্ষার্থীদের ডান হাত উঁচু করে ১ থেকে ৫ পর্যন্ত আঙুল ভাঁজ করে ও খুলে গুনতে সাহায্য করুন।"
    },
    {
      id: 4,
      title: "৬ থেকে ১০ এবং শূন্যের (০) মজার ধারণা",
      subtitle: "দুই হাত মিলিয়ে ১০টি আঙুল ও খালি ঝুড়িতে ০",
      phase: "৪. সংখ্যা গণনা খ (Counting 6–10 & Zero)",
      duration: "৭ মিনিট",
      themeColor: "purple",
      imageEmoji: "🔟",
      hasVisualStage: true,
      content: {
        englishText: [
          "৫-এর পরে আসে ৬, ৭, ৮, ৯ এবং দুই হাতের মোট ১০টি আঙুল!",
          "ঝুড়িতে ৩টি আম ছিল, সবগুলো খেয়ে ফেললে ঝুড়িতে থাকে ০ (শূন্য)!"
        ],
        banglaExplanation: "কিছুই না থাকলে তাকে গণিতে 'শূন্য (০)' বলে। ১ আর ০ পাশাপাশি বসে ১০ তৈরি করে।",
        dialogue: [
          { speaker: "শিক্ষক", team: "শিক্ষক দল", text: "বলো তো রাজু, ডালে ২টি পাখি ছিল। ২টি পাখিই উড়ে গেলে ডালে কয়টি পাখি রইল?", avatar: "👩‍🏫" },
          { speaker: "রাজু", team: "শিক্ষার্থী দল", text: "একটিও না আপা! মানে শূন্যটি (০) পাখি!", avatar: "👦" },
          { speaker: "মিনা", team: "শিক্ষার্থী দল", text: "আর দুই হাতের ৫টি ও ৫টি আঙুল মিলে মোট ১০টি আঙুল!", avatar: "👧" }
        ]
      },
      teacherNotes: "একটি খালি কলমদানি দেখিয়ে 'শূন্য (০)' ধারণাটি বাস্তব উদাহরণে স্পষ্ট করুন।"
    },
    {
      id: 5,
      title: "আকৃতি বাছাইয়ের খেলা",
      subtitle: "গোল জিনিস ও চারকোনা জিনিস আলাদা করি",
      phase: "৫. শ্রেণিকরণ খেলা (Shape Sorting)",
      duration: "৬ মিনিট",
      themeColor: "emerald",
      imageEmoji: "🎯",
      hasVisualStage: true,
      content: {
        englishText: [
          "জিনিসগুলোর আকৃতি দেখে গোল অথবা চারকোনা ঘরে রাখো।"
        ],
        banglaExplanation: "বাস্তব বস্তুর সাথে জ্যামিতিক আকৃতির মিল খুঁজে বের করি।",
        sortingGame: {
          instruction: "কোনটি গোল আর কোনটি চারকোনা তা বাছাই করো:",
          categories: {
            cat1: { id: "round", label: "গোল আকৃতি (○)", icon: "⚽", theme: "emerald" },
            cat2: { id: "four_corner", label: "চারকোনা আকৃতি (▢)", icon: "📕", theme: "amber" }
          },
          items: [
            { id: "sh1", label: "ফুটবল", category: "round", icon: "⚽" },
            { id: "sh2", label: "পাঠ্যবই", category: "four_corner", icon: "📕" },
            { id: "sh3", label: "দেয়াল ঘড়ি (গোল)", category: "round", icon: "🕒" },
            { id: "sh4", label: "ব্ল্যাকবোর্ড", category: "four_corner", icon: "🖼️" },
            { id: "sh5", label: "কমলালেবু", category: "round", icon: "🍊" },
            { id: "sh6", label: "দরজা", category: "four_corner", icon: "🚪" }
          ]
        }
      },
      teacherNotes: "প্রতিটি কার্ড সঠিক ঘরে বসানোর সময় শিশুদের কেন সেটি গোল বা চারকোনা তা বলতে বলুন।"
    },
    {
      id: 6,
      title: "কম-বেশি ও বড়-ছোট তুলনা",
      subtitle: "কোন দলে বেশি তারা আছে?",
      phase: "৬. তুলনামূলক ধারণা (Comparison)",
      duration: "৫ মিনিট",
      themeColor: "sky",
      imageEmoji: "⭐",
      hasVisualStage: true,
      content: {
        englishText: [
          "বাম পাশে ৭টি তারা আর ডান পাশে ৪টি তারা — ৭ হলো ৪-এর চেয়ে বেশি!",
          "হাতি আকারে বড় আর খরগোশ আকারে ছোট।"
        ],
        banglaExplanation: "সংখ্যা গুনে আমরা সহজেই বুঝতে পারি কোন দলে বস্তু বেশি আর কোন দলে কম।"
      },
      teacherNotes: "দুই হাতে কম ও বেশি পেন্সিল নিয়ে শিশুদের জিজ্ঞেস করুন কোন হাতে বেশি পেন্সিল আছে।"
    },
    {
      id: 7,
      title: "গণিত আনন্দ কুইজ",
      subtitle: "আকৃতি ও সংখ্যার ঝটপট মূল্যায়ন",
      phase: "৭. মূল্যায়ন (Rapid Quiz)",
      duration: "৪ মিনিট",
      themeColor: "amber",
      imageEmoji: "🏅",
      hasVisualStage: true,
      content: {
        englishText: [
          "সাবাশ! আমরা গোল, তিনকোনা, চারকোনা এবং ০ থেকে ১০ গণনা শিখেছি।"
        ],
        banglaExplanation: "প্রতিদিন খেলার ছলে আশেপাশের জিনিস গুনলে গণিত আরও মজার হবে!",
        quiz: {
          question: "তিনকোনা বা ত্রিভুজ (△) আকৃতির মোট কয়টি কোণা থাকে?",
          options: ["কোনো কোণা নেই (০টি)", "২টি কোণা", "৩টি কোণা", "৪টি কোণা"],
          answer: "৩টি কোণা",
          hint: "'তিনকোনা' নামের মধ্যেই উত্তর লুকিয়ে আছে—এর মোট ৩টি কোণা থাকে!"
        }
      },
      teacherNotes: "সব শিশুকে স্টার স্টিকার বা হাততালি দিয়ে পুরস্কৃত করুন।"
    }
  ],
  worksheetCompanion: {
    schoolHeader: "প্রাথমিক পাঠশালা প্রাক-প্রাথমিক গণিত ওয়ার্কশিট ২০২৬",
    examTitle: "আকৃতি চেনা ও সংখ্যা গণনা (০ থেকে ১০)",
    classGrade: "প্রাক-প্রাথমিক",
    subject: "গণিত ও সংখ্যা ধারণা",
    time: "২০ মিনিট",
    marks: 15,
    sections: [
      {
        type: "mcq",
        title: "ক বিভাগ: সঠিক উত্তরে টিক (✓) দাও (৫ নম্বর)",
        instruction: "প্রশ্ন পড়ে সঠিক সংখ্যা বা আকৃতি বেছে নাও:",
        content: [
          { q: "১. ফুটবল দেখতে কেমন আকৃতির?", options: ["গোল", "তিনকোনা", "চারকোনা", "লম্বা"], answer: "গোল" },
          { q: "২. আমাদের দুই হাতে মোট কয়টি আঙুল আছে?", options: ["৫টি", "৮টি", "১০টি", "৬টি"], answer: "১০টি" },
          { q: "৩. প্লেটে কিছু না থাকলে কোন সংখ্যা হয়?", options: ["০ (শূন্য)", "১", "২", "৫"], answer: "০ (শূন্য)" },
          { q: "৪. চারকোনা বইয়ের কয়টি কোণা থাকে?", options: ["২টি", "৩টি", "৪টি", "৫টি"], answer: "৪টি" },
          { q: "৫. ৪-এর ঠিক পরের সংখ্যা কোনটি?", options: ["৩", "৫", "৬", "৭"], answer: "৫" }
        ]
      },
      {
        type: "matching",
        title: "খ বিভাগ: ছবি গুনে সংখ্যার সাথে মিল করো (৫ নম্বর)",
        instruction: "বাম পাশের ছবির সংখ্যার সাথে ডান পাশের অঙ্ক মেলাও:",
        content: [
          { a: "🍎🍎 (আপেল)", b: "৫" },
          { a: "⭐⭐⭐ (তারা)", b: "২" },
          { a: "🐟🐟🐟🐟🐟 (মাছ)", b: "৩" },
          { a: "☀️ (সূর্য)", b: "৪" },
          { a: "🌸🌸🌸🌸 (ফুল)", b: "১" }
        ]
      },
      {
        type: "fillInTheBlanks",
        title: "গ বিভাগ: ফাঁকা ঘরে সঠিক সংখ্যা লেখো (৫ নম্বর)",
        instruction: "ক্রম অনুসারে খালি ঘর পূরণ করো:",
        content: [
          "১. ১, ২, ______, ৪, ৫",
          "২. ৬, ৭, ______, ৯, ১০"
        ]
      }
    ]
  }
};

// =========================================================================
// 3. CLASS 1 BANGLA: পাঠ ৮–৯ — ছড়া: আতা গাছে তোতা পাখি ও বাঘ-রাখালের শিক্ষা
// =========================================================================
export const C1_BANGLA_ATA_GACHE_DECK: SlideDeck = {
  id: "c1-bangla-ata-gache-tota",
  grade: "Class 1 (১ম শ্রেণি)",
  subject: "আমার বাংলা বই",
  unit: "পাঠ ৮–৯: ছড়া ও নীতিকথা",
  lesson: "পাঠ ৮: আতা গাছে তোতা পাখি (ছড়া ও শব্দ শেখা)",
  topic: "এনসিটিবি ১ম শ্রেণি আমার বাংলা বই — ছন্দের আনন্দে ছড়া ও সত্যবাদিতা",
  category: "bangla",
  thumbnailEmoji: "🦜",
  totalSlides: 7,
  slides: [
    {
      id: 1,
      title: "আতা গাছে তোতা পাখি!",
      subtitle: "গ্রামবাংলার চিরচেনা ছড়া ও পাখির গল্প",
      phase: "১. আবেগ সৃষ্টি (Warm-up)",
      duration: "৫ মিনিট",
      themeColor: "emerald",
      imageEmoji: "🦜",
      hasVisualStage: true,
      content: {
        englishText: [
          "তোমরা কি সবুজ রঙের লাল ঠোঁটের টিয়া বা তোতা পাখি দেখেছ?",
          "এসো আজ তালে তালে পড়ি—'আতা গাছে তোতা পাখি'!"
        ],
        banglaExplanation: "ছড়া পাঠের মাধ্যমে শিশুদের উচ্চারণ স্পষ্ট হয় এবং প্রকৃতির গাছপালা ও পাখির প্রতি ভালোবাসা জন্মে।"
      },
      teacherNotes: "তোতা পাখি ও আতা ফলের ছবি দেখিয়ে শিশুদের অভিজ্ঞতা শুনুন।"
    },
    {
      id: 2,
      title: "ছন্দে ছন্দে ছড়া আবৃত্তি",
      subtitle: "সম্পূর্ণ ছড়াটি প্রমিত উচ্চারণে পড়ি",
      phase: "২. আদর্শ পাঠ ও আবৃত্তি (Recitation)",
      duration: "৭ মিনিট",
      themeColor: "amber",
      imageEmoji: "🌳",
      hasVisualStage: true,
      content: {
        englishText: [
          "আতা গাছে তোতা পাখি, ডালিম গাছে মউ।",
          "এত ডাকি তবু কথা, কও না কেন বউ?"
        ],
        banglaExplanation: "'মউ' অর্থ মৌমাছি বা মধু। ছড়ায় আতা গাছের তোতা পাখি ও ডালিম গাছের মৌমাছির সুন্দর ছবি ফুটে উঠেছে।",
        vocabulary: [
          { word: "আতা", syllables: ["আ", "তা"], phonetic: "আ-তা", meaning: "মিষ্টি ও পুষ্টিকর দেশি ফল", partOfSpeech: "বিশেষ্য", example: "পাকা আতা খেতে খুব মিষ্টি।", icon: "🍈" },
          { word: "তোতা", syllables: ["তো", "তা"], phonetic: "তো-তা", meaning: "টিয়া পাখি (মানুষের কথা নকল করতে পারে)", partOfSpeech: "বিশেষ্য", example: "গাছের ডালে সবুজ তোতা পাখি বসে আছে।", icon: "🦜" },
          { word: "ডালিম", syllables: ["ডা", "লিম"], phonetic: "ডা-লি-ম", meaning: "লাল দানাদার পুষ্টিকর ফল (বেদানা)", partOfSpeech: "বিশেষ্য", example: "ডালিম গাছে লাল ফুল ফুটেছে।", icon: "🍎" },
          { word: "মউ", syllables: ["ম", "উ"], phonetic: "ম-উ", meaning: "মধু বা মৌমাছি", partOfSpeech: "বিশেষ্য", example: "মৌমাছি ফুল থেকে মউ সংগ্রহ করে।", icon: "🐝" }
        ]
      },
      teacherNotes: "শিক্ষক প্রথমে তাল মিলিয়ে আবৃত্তি করবেন, এরপর শিক্ষার্থীরা দলগতভাবে আবৃত্তি করবে।"
    },
    {
      id: 3,
      title: "মিলযুক্ত শব্দ ও কার-চিহ্ন চিনি",
      subtitle: "আ-কার (া), ও-কার (ো) এবং ই-কার (ি)",
      phase: "৩. বর্ণ ও কার-চিহ্ন বিশ্লেষণ (Word Study)",
      duration: "৭ মিনিট",
      themeColor: "purple",
      imageEmoji: "🔤",
      hasVisualStage: true,
      content: {
        englishText: [
          "গাছে — কাছে, পাখি — ডাকি, মউ — বউ (ছন্দের মিল!)।",
          "তোতা = ত + ো + ত + া; ডালিম = ড + া + ল + ি + ম।"
        ],
        banglaExplanation: "ছড়ার শেষে সমান ধ্বনির শব্দকে 'অন্ত্যমিল' বলে, যেমন—মউ ও বউ।"
      },
      teacherNotes: "বোর্ডে রঙিন চক দিয়ে 'ো' এবং 'া' চিহ্ন আলাদা করে দেখান।"
    },
    {
      id: 4,
      title: "পাঠ ৯: সত্যবাদিতার গল্প — বাঘ ও রাখাল",
      subtitle: "মিথ্যা বললে বিপদে কেউ বিশ্বাস করে না",
      phase: "৪. নৈতিক গল্প ও সংলাপ (Story & Moral)",
      duration: "৭ মিনিট",
      themeColor: "rose",
      imageEmoji: "🐑",
      hasVisualStage: true,
      content: {
        englishText: [
          "এক রাখাল বালক মজা করার জন্য মিথ্যে করে 'বাঘ! বাঘ!' বলে চিৎকার করত।",
          "গ্রামের মানুষ ছুটে এসে দেখত কোনো বাঘ নেই!",
          "একদিন সত্যিই বাঘ এলো, কিন্তু রাখালের চিৎকারে কেউ আর বিশ্বাস করল না।"
        ],
        banglaExplanation: "এই গল্পের মূল শিক্ষা হলো: কখনো মজা করেও মিথ্যা বলা উচিত নয়; সদা সত্য কথা বলবে।",
        dialogue: [
          { speaker: "রাখাল বালক", team: "রাখাল দল", text: "বাঁচাও! বাঁচাও! বনের ধারে সত্যিই বাঘ এসেছে!", avatar: "👦" },
          { speaker: "গ্রামবাসী", team: "গ্রামবাসী দল", text: "সে নিশ্চয়ই আবার আমাদের সাথে মিথ্যে মজা করছে।", avatar: "👨‍🌾" },
          { speaker: "রাখাল বালক", team: "রাখাল দল", text: "হায়! মিথ্যা বলার কারণে আজ বিপদে কেউ আমাকে বিশ্বাস করল না। আমি আর কখনো মিথ্যা বলব না।", avatar: "😢" }
        ]
      },
      teacherNotes: "গল্প শেষে শিশুদের জিজ্ঞেস করুন কেন গ্রামবাসীরা শেষবার আসেনি।"
    },
    {
      id: 5,
      title: "ফল ও পাখি/পতঙ্গ বাছাই করি",
      subtitle: "ছড়ার শব্দগুলো সঠিক দলে সাজাই",
      phase: "৫. শ্রেণিকরণ অ্যাক্টিভিটি (Sorting Game)",
      duration: "৬ মিনিট",
      themeColor: "emerald",
      imageEmoji: "🧺",
      hasVisualStage: true,
      content: {
        englishText: [
          "কোনটি ফল/গাছ আর কোনটি প্রাণী/পতঙ্গ তা আলাদা করো।"
        ],
        banglaExplanation: "ছড়া ও গল্পে শেখা নামগুলোকে দুই ভাগে ভাগ করি।",
        sortingGame: {
          instruction: "সঠিক ঝুড়িতে শব্দগুলো সাজাও:",
          categories: {
            cat1: { id: "fruits_trees", label: "ফল ও গাছ 🌳", icon: "🍈", theme: "emerald" },
            cat2: { id: "birds_animals", label: "পাখি ও প্রাণী 🦜", icon: "🦜", theme: "amber" }
          },
          items: [
            { id: "c1b1", label: "আতা ফল", category: "fruits_trees", icon: "🍈" },
            { id: "c1b2", label: "তোতা পাখি", category: "birds_animals", icon: "🦜" },
            { id: "c1b3", label: "ডালিম ফল", category: "fruits_trees", icon: "🍎" },
            { id: "c1b4", label: "মৌমাছি (মউ)", category: "birds_animals", icon: "🐝" },
            { id: "c1b5", label: "আম গাছ", category: "fruits_trees", icon: "🥭" },
            { id: "c1b6", label: "ভেড়া", category: "birds_animals", icon: "🐑" }
          ]
        }
      },
      teacherNotes: "শিক্ষার্থীদের পালাক্রমে বোর্ডে বা স্ক্রিনে উত্তর দিতে বলুন।"
    },
    {
      id: 6,
      title: "মোরাল কম্পাস: সততা ও বিশ্বাস",
      subtitle: "বন্ধুদের সাথে মজা করার সময় কী মনে রাখব?",
      phase: "৬. জীবনমুখী শিক্ষা (Values Discussion)",
      duration: "৪ মিনিট",
      themeColor: "sky",
      imageEmoji: "💡",
      hasVisualStage: true,
      content: {
        englishText: [
          "সত্য কথা বললে সবাই আমাদের ভালোবাসে ও বিশ্বাস করে।"
        ],
        banglaExplanation: "সততা মানুষের সবচেয়ে বড় গুণ।",
        debatePrompt: {
          title: "🤔 মোরাল কম্পাস: মজা নাকি সত্যবাদিতা?",
          question: "বন্ধুদের চমকে দেওয়ার জন্য কি কখনো মিথ্যা বিপদের কথা বলা ঠিক?",
          optionA: {
            label: "💚 অপশন ১: না, সবসময় সত্য কথা বলব",
            statLabel: "৯২% শিক্ষার্থী",
            reason: "সত্যবাদী মানুষকে সবাই বিশ্বাস করে এবং বিপদে সাহায্য করে।"
          },
          optionB: {
            label: "🧡 অপশন ২: মিথ্যা বললে বিশ্বাস ভেঙে যায়",
            statLabel: "৮% শিক্ষার্থী",
            reason: "একবার বিশ্বাস ভেঙে গেলে সত্যি বিপদেও কেউ বুঝতে পারে না।"
          },
          teacherTip: "শিশুদের দৈনন্দিন জীবনে ছোট ছোট সত্য বলার সাহস জোগান।"
        }
      },
      teacherNotes: "শিক্ষার্থীদের নিজেদের জীবনের সত্য বলার অভিজ্ঞতা শেয়ার করতে উৎসাহ দিন।"
    },
    {
      id: 7,
      title: "ঝটপট কুইজ ও ছড়া সমাপনী",
      subtitle: "আজকের পাঠ যাচাই করি",
      phase: "৭. মূল্যায়ন (Assessment)",
      duration: "৪ মিনিট",
      themeColor: "emerald",
      imageEmoji: "🌟",
      hasVisualStage: true,
      content: {
        englishText: [
          "আতা গাছে তোতা পাখি, ডালিম গাছে মউ!"
        ],
        banglaExplanation: "আমরা ছড়া আবৃত্তি, মিলযুক্ত শব্দ এবং সত্যবাদিতার শিক্ষা অর্জন করলাম।",
        quiz: {
          question: "'আতা গাছে তোতা পাখি' ছড়ায় ডালিম গাছে কী আছে বলা হয়েছে?",
          options: ["টিয়া পাখি", "মউ", "কাঠবিড়ালি", "আম"],
          answer: "মউ",
          hint: "ছড়ার দ্বিতীয় চরণটি মনে করো: 'ডালিম গাছে মউ'!"
        }
      },
      teacherNotes: "সবাইকে একসাথে ছড়াটি অভিনয়সহ আবৃত্তি করিয়ে ক্লাস শেষ করুন।"
    }
  ],
  worksheetCompanion: {
    schoolHeader: "প্রাথমিক পাঠশালা ১ম শ্রেণি বাংলা ওয়ার্কশিট ২০২৬",
    examTitle: "১ম শ্রেণি বাংলা — আতা গাছে তোতা পাখি ও বাঘ-রাখাল",
    classGrade: "Class 1 (১ম শ্রেণি)",
    subject: "আমার বাংলা বই",
    time: "২০ মিনিট",
    marks: 15,
    sections: [
      {
        type: "mcq",
        title: "ক বিভাগ: সঠিক উত্তরে টিক (✓) দাও (৫ নম্বর)",
        instruction: "সঠিক উত্তরটি বেছে নাও:",
        content: [
          { q: "১. আতা গাছে কোন পাখি বসে আছে?", options: ["কাক", "তোতা পাখি", "দোয়েল", "বক"], answer: "তোতা পাখি" },
          { q: "২. ডালিম গাছে কী আছে?", options: ["মউ", "পাখি", "পাতা", "বাসা"], answer: "মউ" },
          { q: "৩. 'মউ' শব্দের সাথে কোন শব্দটির ছন্দের মিল আছে?", options: ["বউ", "গাছ", "পাখি", "ফল"], answer: "বউ" },
          { q: "৪. রাখাল বালক কী বলে মিথ্যে চিৎকার করত?", options: ["সাপ!", "বাঘ! বাঘ!", "বৃষ্টি!", "আগুন!"], answer: "বাঘ! বাঘ!" },
          { q: "৫. বাঘ ও রাখাল গল্পের শিক্ষা কী?", options: ["সদা সত্য কথা বলা", "জোরে দৌড়ানো", "বনে যাওয়া", "দেরিতে ওঠা"], answer: "সদা সত্য কথা বলা" }
        ]
      },
      {
        type: "fillInTheBlanks",
        title: "খ বিভাগ: ছড়ার খালি জায়গা পূরণ করো (৫ নম্বর)",
        instruction: "সঠিক শব্দ বসিয়ে চরণ দুটি পূর্ণ করো:",
        content: [
          "১. আতা গাছে __________ পাখি,",
          "২. __________ গাছে মউ।",
          "৩. এত ডাকি তবু __________, কও না কেন বউ?"
        ]
      },
      {
        type: "shortQuestions",
        title: "গ বিভাগ: সংক্ষেপে উত্তর লেখো (৫ নম্বর)",
        instruction: "এক বাক্যে উত্তর দাও:",
        content: [
          "১. তোতা পাখি দেখতে কী রঙের হয়?\n   উত্তর: ________________________________________________________",
          "২. কেন আমাদের কখনো মিথ্যা বলা উচিত নয়?\n   উত্তর: ________________________________________________________"
        ]
      }
    ]
  }
};

// =========================================================================
// 4. CLASS 1 ENGLISH: Unit 1–2 — Greetings & Alphabet Fun (A–D)
// =========================================================================
export const C1_ENGLISH_GREETINGS_ALPHABET_DECK: SlideDeck = {
  id: "c1-english-greetings-alphabet",
  grade: "Class 1 (১ম শ্রেণি)",
  subject: "English for Today",
  unit: "Unit 1–2: Greetings & Alphabet Fun",
  lesson: "Lesson 1: Good Morning & Letters Aa–Dd",
  topic: "NCTB Class 1 English for Today (pp. 2–18) — Greetings & Phonics Aa–Dd",
  category: "english",
  thumbnailEmoji: "🔤",
  totalSlides: 7,
  slides: [
    {
      id: 1,
      title: "Good Morning, Little Friends!",
      subtitle: "সকালের শুভেচ্ছা ও ইংরেজি ক্লাসে স্বাগতম",
      phase: "১. শুভেচ্ছা বিনিময় (Warm-up Song)",
      duration: "৫ মিনিট",
      themeColor: "sky",
      imageEmoji: "🌅",
      hasVisualStage: true,
      content: {
        englishText: [
          "Good morning, good morning! How are you today?",
          "I am fine, thank you! Let us learn and play!"
        ],
        banglaExplanation: "সকালে কারও সাথে দেখা হলে আমরা হাসিমুখে 'Good morning' বলি এবং কুশল জানতে 'How are you?' জিজ্ঞেস করি।"
      },
      teacherNotes: "Ask students to wave both hands cheerfully while singing 'Good morning, good morning!'"
    },
    {
      id: 2,
      title: "Greetings & Goodbye Dialogue",
      subtitle: "কুশল বিনিময় ও বিদায় জানানোর কথোপকথন",
      phase: "২. কথোপকথন অনুশীলন (Roleplay)",
      duration: "৬ মিনিট",
      themeColor: "emerald",
      imageEmoji: "👋",
      hasVisualStage: true,
      content: {
        englishText: [
          "Hello! Good morning, teacher.",
          "How are you? — Fine, thank you.",
          "Goodbye, friends! See you tomorrow."
        ],
        banglaExplanation: "'Thank you' অর্থ ধন্যবাদ এবং ক্লাস শেষে বিদায় নেওয়ার সময় 'Goodbye' বলি।",
        dialogue: [
          { speaker: "Teacher", team: "Teacher", text: "Good morning, students! How are you?", avatar: "👩‍🏫" },
          { speaker: "Rafi", team: "Students", text: "Good morning, teacher! Fine, thank you.", avatar: "👦" },
          { speaker: "Mili", team: "Students", text: "Goodbye, Rafi!", avatar: "👧" },
          { speaker: "Rafi", team: "Students", text: "Goodbye, Mili!", avatar: "👦" }
        ]
      },
      teacherNotes: "Pair up students to wave and practise 'Good morning' and 'Fine, thank you'."
    },
    {
      id: 3,
      title: "Letters Aa and Bb — Apple, Ant, Ball, Book",
      subtitle: "বড় হাতের ও ছোট হাতের বর্ণ Aa ও Bb",
      phase: "৩. বর্ণ ও ধ্বনি ক (Alphabet Aa–Bb)",
      duration: "৭ মিনিট",
      themeColor: "rose",
      imageEmoji: "🍎",
      hasVisualStage: true,
      content: {
        englishText: [
          "A a — Apple, Ant. A is for a red apple!",
          "B b — Ball, Book. B is for a big ball!"
        ],
        banglaExplanation: "বড় হাতের বর্ণ (Capital: A, B) এবং ছোট হাতের বর্ণ (Small: a, b) চিনি। A-এর ধ্বনি 'অ্যা' এবং B-এর ধ্বনি 'ব'!",
        vocabulary: [
          { word: "Apple", syllables: ["Ap", "ple"], phonetic: "/ˈæp.əl/", meaning: "আপেল", partOfSpeech: "Noun", example: "A red apple.", icon: "🍎" },
          { word: "Ant", syllables: ["Ant"], phonetic: "/ænt/", meaning: "পিঁপড়া", partOfSpeech: "Noun", example: "A small ant.", icon: "🐜" },
          { word: "Ball", syllables: ["Ball"], phonetic: "/bɔːl/", meaning: "খেলার বল", partOfSpeech: "Noun", example: "Kick the ball.", icon: "⚽" },
          { word: "Book", syllables: ["Book"], phonetic: "/bʊk/", meaning: "বই", partOfSpeech: "Noun", example: "Open your book.", icon: "📘" }
        ]
      },
      teacherNotes: "Trace capital A and small a in the air with big arm movements."
    },
    {
      id: 4,
      title: "Letters Cc and Dd — Cat, Cap, Dog, Doll",
      subtitle: "বর্ণ Cc ও Dd এবং ধ্বনি চর্চা",
      phase: "৪. বর্ণ ও ধ্বনি খ (Alphabet Cc–Dd)",
      duration: "৭ মিনিট",
      themeColor: "amber",
      imageEmoji: "🐱",
      hasVisualStage: true,
      content: {
        englishText: [
          "C c — Cat, Cap. The cat wears a cap!",
          "D d — Dog, Doll. The dog plays near the doll!"
        ],
        banglaExplanation: "C-এর উচ্চারণ এখানে 'ক' (Cat = বিড়াল) এবং D-এর উচ্চারণ 'ড' (Dog = কুকুর, Doll = পুতুল)।",
        vocabulary: [
          { word: "Cat", syllables: ["Cat"], phonetic: "/kæt/", meaning: "বিড়াল", partOfSpeech: "Noun", example: "A cute cat.", icon: "🐱" },
          { word: "Cap", syllables: ["Cap"], phonetic: "/kæp/", meaning: "টুপি", partOfSpeech: "Noun", example: "A blue cap.", icon: "🧢" },
          { word: "Dog", syllables: ["Dog"], phonetic: "/dɒɡ/", meaning: "কুকুর", partOfSpeech: "Noun", example: "A friendly dog.", icon: "🐶" },
          { word: "Doll", syllables: ["Doll"], phonetic: "/dɒl/", meaning: "পুতুল", partOfSpeech: "Noun", example: "A pretty doll.", icon: "🪆" }
        ]
      },
      teacherNotes: "Have fun making cat ('meow') and dog ('woof') sounds as students point to C and D."
    },
    {
      id: 5,
      title: "Rhyme Time: Two Little Blackbirds",
      subtitle: "অঙ্গভঙ্গিসহ ইংরেজি ছড়া",
      phase: "৫. ছড়া ও আনন্দ (Action Rhyme)",
      duration: "৫ মিনিট",
      themeColor: "purple",
      imageEmoji: "🐦",
      hasVisualStage: true,
      content: {
        englishText: [
          "Two little blackbirds sitting on a wall,",
          "One named Peter, one named Paul.",
          "Fly away, Peter! Fly away, Paul!",
          "Goodbye, Peter! Goodbye, Paul!"
        ],
        banglaExplanation: "দুই হাতের দুটি তর্জনী পাখির মতো দেখিয়ে এই মজার ছড়াটি অভিনয় করে গাওয়া হয়।"
      },
      teacherNotes: "Show two index fingers on shoulders and hide them behind the back on 'Fly away!'"
    },
    {
      id: 6,
      title: "Sort Words by Starting Letter (A/B vs C/D)",
      subtitle: "প্রথম বর্ণ দেখে সঠিক ঝুড়িতে শব্দ রাখো",
      phase: "৬. বর্ণ বাছাই খেলা (Letter Sorting)",
      duration: "৬ মিনিট",
      themeColor: "emerald",
      imageEmoji: "🧩",
      hasVisualStage: true,
      content: {
        englishText: [
          "Look at the first letter and put each word into the right basket!"
        ],
        banglaExplanation: "শব্দের প্রথম বর্ণ A/B নাকি C/D তা চিনে বাছাই করি।",
        sortingGame: {
          instruction: "প্রথম বর্ণ অনুযায়ী শব্দগুলো সঠিক দলে সাজাও:",
          categories: {
            cat1: { id: "ab_words", label: "Starts with A or B", icon: "🍎", theme: "rose" },
            cat2: { id: "cd_words", label: "Starts with C or D", icon: "🐱", theme: "amber" }
          },
          items: [
            { id: "c1e1", label: "Apple", category: "ab_words", icon: "🍎" },
            { id: "c1e2", label: "Cat", category: "cd_words", icon: "🐱" },
            { id: "c1e3", label: "Ball", category: "ab_words", icon: "⚽" },
            { id: "c1e4", label: "Dog", category: "cd_words", icon: "🐶" },
            { id: "c1e5", label: "Ant", category: "ab_words", icon: "🐜" },
            { id: "c1e6", label: "Doll", category: "cd_words", icon: "🪆" }
          ]
        }
      },
      teacherNotes: "Say each word aloud and emphasize the initial phoneme (/æ/, /b/, /k/, /d/)."
    },
    {
      id: 7,
      title: "Quick Quiz & Goodbye!",
      subtitle: "১ম শ্রেণি ইংরেজি পাঠ যাচাই",
      phase: "৭. মূল্যায়ন (Rapid Quiz)",
      duration: "৪ মিনিট",
      themeColor: "sky",
      imageEmoji: "🌟",
      hasVisualStage: true,
      content: {
        englishText: [
          "Great job! Now we know Good morning, Goodbye, and letters Aa, Bb, Cc, Dd!"
        ],
        banglaExplanation: "সকালে দেখা হলে Good morning এবং কেউ How are you? বললে Fine, thank you বলি।",
        quiz: {
          question: "When your teacher asks 'How are you?', what should you reply?",
          options: ["Fine, thank you.", "Apple and Ball.", "Open the door.", "Two blackbirds."],
          answer: "Fine, thank you.",
          hint: "কেউ 'How are you?' (কেমন আছো?) জিজ্ঞেস করলে ভদ্রভাবে বলি 'Fine, thank you.' (ভালো আছি, ধন্যবাদ)।"
        }
      },
      teacherNotes: "End the lesson with everyone waving and saying 'Goodbye, teacher!'"
    }
  ],
  worksheetCompanion: {
    schoolHeader: "প্রাথমিক পাঠশালা ১ম শ্রেণি ইংরেজি ওয়ার্কশিট ২০২৬",
    examTitle: "Class 1 English — Greetings & Alphabet (Aa–Dd)",
    classGrade: "Class 1 (১ম শ্রেণি)",
    subject: "English for Today",
    time: "২০ মিনিট",
    marks: 15,
    sections: [
      {
        type: "mcq",
        title: "Section A: Tick (✓) the Correct Answer (5 Marks)",
        instruction: "সঠিক উত্তরের পাশে টিক (✓) দাও:",
        content: [
          { q: "1. What do we say in the morning?", options: ["Good morning", "Good night", "Goodbye", "Sorry"], answer: "Good morning" },
          { q: "2. Which word starts with 'A'?", options: ["Ball", "Apple", "Cat", "Dog"], answer: "Apple" },
          { q: "3. Which small letter matches capital 'B'?", options: ["a", "b", "c", "d"], answer: "b" },
          { q: "4. 'Cat' means —", options: ["কুকুর", "বিড়াল", "পুতুল", "বই"], answer: "বিড়াল" },
          { q: "5. Which word starts with 'D'?", options: ["Ant", "Cap", "Doll", "Book"], answer: "Doll" }
        ]
      },
      {
        type: "matching",
        title: "Section B: Match Capital & Picture Words (5 Marks)",
        instruction: "বাম পাশের বর্ণের সাথে ডান পাশের শব্দের মিল করো:",
        content: [
          { a: "A a", b: "Ball ⚽" },
          { a: "B b", b: "Apple 🍎" },
          { a: "C c", b: "Dog 🐶" },
          { a: "D d", b: "Cat 🐱" }
        ]
      },
      {
        type: "fillInTheBlanks",
        title: "Section C: Fill in the Missing First Letter (5 Marks)",
        instruction: "শূন্যস্থানে সঠিক বর্ণ (A, B, C, D) বসাও:",
        content: [
          "1. ___ pple (আপেল)",
          "2. ___ ook (বই)",
          "3. ___ ap (টুপি)",
          "4. ___ oll (পুতুল)"
        ]
      }
    ]
  }
};

// =========================================================================
// 5. CLASS 2 BANGLA: পাঠ ১–২ — আমার পরিচয় ও স্কুলে কেমন লাগছে
// =========================================================================
export const C2_BANGLA_AMAR_PORICHOY_DECK: SlideDeck = {
  id: "c2-bangla-amar-porichoy-school",
  grade: "Class 2 (২য় শ্রেণি)",
  subject: "আমার বাংলা বই",
  unit: "পাঠ ১–২: আমার পরিচয় ও বিদ্যালয়",
  lesson: "পাঠ ১–২: আমার পরিচয় ও স্কুলে কেমন লাগছে",
  topic: "এনসিটিবি ২য় শ্রেণি আমার বাংলা বই (পৃষ্ঠা ১–৪) — নিজের ও বিদ্যালয়ের পরিচয়",
  category: "bangla",
  thumbnailEmoji: "🏫",
  totalSlides: 7,
  slides: [
    {
      id: 1,
      title: "নতুন শ্রেণিতে স্বাগতম! আমার পরিচয়",
      subtitle: "২য় শ্রেণির প্রথম দিনে নিজের ও বন্ধুদের পরিচয় জেনে নিই",
      phase: "১. শুভেচ্ছা ও পরিচয় পর্ব (Warm-up)",
      duration: "৫ মিনিট",
      themeColor: "emerald",
      imageEmoji: "🎒",
      hasVisualStage: true,
      content: {
        englishText: [
          "নতুন বছর, নতুন বই আর নতুন শ্রেণিকক্ষ — আজ আমরা ২য় শ্রেণিতে!",
          "এসো সুন্দর বাংলায় নিজের নাম, পরিবার ও বিদ্যালয়ের পরিচয় দিতে শিখি।"
        ],
        banglaExplanation: "স্পষ্ট ও বিনয়ীভাবে নিজের পরিচয় দেওয়া একটি গুরুত্বপূর্ণ সামাজিক দক্ষতা।"
      },
      teacherNotes: "নতুন বছরের বই হাতে পাওয়ার অনুভূতি নিয়ে শিক্ষার্থীদের ২-১টি বাক্য বলতে দিন।"
    },
    {
      id: 2,
      title: "পাঠ ১: নিজের ও পরিবারের পরিচয়",
      subtitle: "নাম, শ্রেণি, মাতা-পিতা ও গ্রামের/শহরের নাম",
      phase: "২. পাঠ উপস্থাপন ক (Self Introduction)",
      duration: "৭ মিনিট",
      themeColor: "sky",
      imageEmoji: "🪪",
      hasVisualStage: true,
      content: {
        englishText: [
          "আমার নাম রাফি। আমি দ্বিতীয় শ্রেণিতে পড়ি।",
          "আমার মায়ের নাম সালমা বেগম এবং বাবার নাম করিম উদ্দিন।",
          "আমার বিদ্যালয়ের নাম সবুজপুর সরকারি প্রাথমিক বিদ্যালয়।"
        ],
        banglaExplanation: "পরিচয়পত্রে নিজের নাম, শ্রেণি, রোল নম্বর, মা-বাবার নাম, ঠিকানা ও জরুরি ফোন নম্বর লেখা থাকে।",
        vocabulary: [
          { word: "পরিচয়", syllables: ["প", "রি", "চয়"], phonetic: "প-রি-চ-য়", meaning: "নিজের সম্পর্কে প্রয়োজনীয় তথ্য জানানো", partOfSpeech: "বিশেষ্য", example: "নতুন বন্ধুকে নিজের পরিচয় দিই।", icon: "🪪" },
          { word: "বিদ্যালয়", syllables: ["বি", "দ্যা", "লয়"], phonetic: "বি-দ্যা-ল-য়", meaning: "যেখানে আমরা লেখাপড়া শিখি (স্কুল)", partOfSpeech: "বিশেষ্য", example: "আমাদের বিদ্যালয়ে সুন্দর খেলার মাঠ আছে।", icon: "🏫" },
          { word: "শ্রেণি", syllables: ["শ্রে", "ণি"], phonetic: "শ্রে-ণি", meaning: "ক্লাস বা পাঠের স্তর", partOfSpeech: "বিশেষ্য", example: "আমি দ্বিতীয় শ্রেণিতে পড়ি।", icon: "📚" }
        ]
      },
      teacherNotes: "প্রতিটি শিক্ষার্থীকে দাঁড়িয়ে ৩টি বাক্যে নিজের নাম, শ্রেণি ও বিদ্যালয়ের নাম বলতে সহায়তা করুন।"
    },
    {
      id: 3,
      title: "পাঠ ২: স্কুলে কেমন লাগছে",
      subtitle: "সহপাঠী, খেলার মাঠ, বাগান ও আনন্দময় শ্রেণিকক্ষ",
      phase: "৩. পাঠ উপস্থাপন খ (School Experience)",
      duration: "৭ মিনিট",
      themeColor: "amber",
      imageEmoji: "🌻",
      hasVisualStage: true,
      content: {
        englishText: [
          "স্কুলে আসতে আমাদের খুব ভালো লাগে! স্কুলের সামনে গাঁদা ও গোলাপ ফুলের বাগান।",
          "ক্লাসে আমরা একসাথে পড়ি, ছবি আঁকি এবং টিফিনে মাঠে খেলা করি।",
          "আমরা শ্রেণিকক্ষ ও বিদ্যালয়ের আঙিনা সবসময় পরিষ্কার রাখি।"
        ],
        banglaExplanation: "বিদ্যালয় আমাদের দ্বিতীয় বাড়ির মতো। সহপাঠীদের সাথে মিলেমিশে থাকা ও পরিবেশ পরিষ্কার রাখা আমাদের দায়িত্ব।",
        dialogue: [
          { speaker: "তুলি", team: "তুলি", text: "শুভ সকাল রাফি! নতুন ক্লাসে তোমার কেমন লাগছে?", avatar: "👧" },
          { speaker: "রাফি", team: "রাফি", text: "খুব ভালো লাগছে তুলি! আমাদের ক্লাসরুমটা অনেক আলো-বাতাসে ভরা।", avatar: "👦" },
          { speaker: "তুলি", team: "তুলি", text: "হ্যাঁ! চলো ফুলের বাগানে পানি দিই, তারপর একসাথে গল্পের বই পড়ি।", avatar: "👧" }
        ]
      },
      teacherNotes: "স্কুলের কোন বিষয়টি শিক্ষার্থীদের সবচেয়ে প্রিয় (বাগান, মাঠ, লাইব্রেরি, বন্ধু) তা জানতে চান।"
    },
    {
      id: 4,
      title: "যুক্তবর্ণ ও শুদ্ধ বানান চর্চা",
      subtitle: "স্কুল (স্ক), শ্রেণি (শ্র) এবং বন্ধু (ন্ধ)",
      phase: "৪. ভাষা অনুশীলন (Juktaborno)",
      duration: "৬ মিনিট",
      themeColor: "purple",
      imageEmoji: "✍️",
      hasVisualStage: true,
      content: {
        englishText: [
          "স্কুল: স্ক = স + ক (যেমন: স্কুল, স্কেল)।",
          "বন্ধু: ন্ধ = ন + ধ (যেমন: বন্ধু, গন্ধ, অন্ধ)।"
        ],
        banglaExplanation: "দুটি ব্যঞ্জনবর্ণ একসাথে যুক্ত হয়ে যুক্তবর্ণ তৈরি করে। ভেঙে পড়লে বানান সহজে মনে থাকে।",
        vocabulary: [
          { word: "সহপাঠী", syllables: ["স", "হ", "পা", "ঠী"], phonetic: "স-হ-পা-ঠী", meaning: "একই শ্রেণিতে যারা একসাথে পড়ে", partOfSpeech: "বিশেষ্য", example: "সকল সহপাঠী আমাদের বন্ধু।", icon: "👫" },
          { word: "পরিষ্কার", syllables: ["প", "রি", "ষ্কার"], phonetic: "প-রি-ষ্কা-র", meaning: "ময়লাহীন ও ঝকঝকে", partOfSpeech: "বিশেষণ", example: "আমরা শ্রেণিকক্ষ পরিষ্কার রাখি।", icon: "✨" }
        ]
      },
      teacherNotes: "বোর্ডে 'স্ক' এবং 'ন্ধ' ভেঙে দেখিয়ে শিক্ষার্থীদের খাতায় লিখতে বলুন।"
    },
    {
      id: 5,
      title: "বিদ্যালয়ের ভালো অভ্যাস বাছাই করি",
      subtitle: "কোন কাজটি করব আর কোনটি করব না?",
      phase: "৫. শ্রেণিকরণ খেলা (Good School Habits)",
      duration: "৬ মিনিট",
      themeColor: "emerald",
      imageEmoji: "✅",
      hasVisualStage: true,
      content: {
        englishText: [
          "বিদ্যালয়ে আমাদের করণীয় ও বর্জনীয় কাজগুলো আলাদা করি।"
        ],
        banglaExplanation: "সুশৃঙ্খল ও পরিচ্ছন্ন বিদ্যালয় গড়তে ভালো অভ্যাস চর্চা করি।",
        sortingGame: {
          instruction: "কোনটি ভালো অভ্যাস আর কোনটি বর্জনীয় কাজ তা বাছাই করো:",
          categories: {
            cat1: { id: "good_school", label: "ভালো অভ্যাস 🌟", icon: "✅", theme: "emerald" },
            cat2: { id: "bad_school", label: "করব না 🚫", icon: "❌", theme: "rose" }
          },
          items: [
            { id: "c2b1", label: "ময়লার ঝুড়িতে কাগজ ফেলা", category: "good_school", icon: "🗑️" },
            { id: "c2b2", label: "বাগানের ফুল ছেঁড়া", category: "bad_school", icon: "🥀" },
            { id: "c2b3", label: "সহপাঠীকে বই দিয়ে সাহায্য করা", category: "good_school", icon: "🤝" },
            { id: "c2b4", label: "দেয়ালে বা বেঞ্চে দাগ কাটা", category: "bad_school", icon: "🖍️" },
            { id: "c2b5", label: "সময়মতো স্কুলে আসা", category: "good_school", icon: "⏰" }
          ]
        }
      },
      teacherNotes: "শ্রেণিকক্ষের ডাস্টবিন ব্যবহারের নিয়ম হাতে-কলমে দেখান।"
    },
    {
      id: 6,
      title: "সঠিক বিরামচিহ্ন বসাই (। এবং ?)",
      subtitle: "বাক্য শেষে দাঁড়ি (।) নাকি প্রশ্নবোধক চিহ্ন (?)",
      phase: "৬. ব্যাকরণ ও যতিচিহ্ন (Punctuation)",
      duration: "৫ মিনিট",
      themeColor: "sky",
      imageEmoji: "🔍",
      hasVisualStage: true,
      content: {
        englishText: [
          "সাধারণ কথা শেষ হলে দাঁড়ি (।) বসে, আর কিছু জিজ্ঞেস করলে প্রশ্নচিহ্ন (?) বসে।"
        ],
        banglaExplanation: "বাংলা বাক্যে সঠিক বিরামচিহ্ন বসালে অর্থ পরিষ্কারভাবে বোঝা যায়।",
        punctuationDrill: {
          instruction: "বাক্যের শেষে সঠিক বিরামচিহ্ন (। অথবা ?) বেছে নাও:",
          challenges: [
            { id: "c2p1", sentenceBefore: "তোমার নাম কী", missingMark: "?", meaning: "নাম জানতে প্রশ্ন করা হচ্ছে", options: ["।", "?", "!"] },
            { id: "c2p2", sentenceBefore: "আমি দ্বিতীয় শ্রেণিতে পড়ি", missingMark: "।", meaning: "সাধারণ বিবৃতিমূলক বাক্য", options: ["।", "?", ","] },
            { id: "c2p3", sentenceBefore: "স্কুলে তোমার কেমন লাগছে", missingMark: "?", meaning: "অনুভূতি জানতে প্রশ্ন করা হচ্ছে", options: ["।", "?", "!"] }
          ]
        }
      },
      teacherNotes: "কণ্ঠস্বরের ওঠানামা দিয়ে প্রশ্ন ও সাধারণ বাক্যের পার্থক্য বুঝিয়ে দিন।"
    },
    {
      id: 7,
      title: "মূল্যায়ন কুইজ ও সারসংক্ষেপ",
      subtitle: "আমার পরিচয় ও বিদ্যালয় পাঠ যাচাই",
      phase: "৭. মূল্যায়ন (Rapid Quiz)",
      duration: "৪ মিনিট",
      themeColor: "emerald",
      imageEmoji: "🏆",
      hasVisualStage: true,
      content: {
        englishText: [
          "আমরা নিজের পরিচয় দিতে ও বিদ্যালয় সুন্দর রাখতে শিখেছি!"
        ],
        banglaExplanation: "বাড়িতে গিয়ে পরিবারের সবার নাম ও বিদ্যালয়ের নাম সুন্দর হাতের লেখায় লিখব।",
        quiz: {
          question: "'বন্ধু' শব্দটির যুক্তবর্ণ 'ন্ধ' ভাঙলে কোন দুটি বর্ণ পাওয়া যায়?",
          options: ["ন + দ", "ন + ধ", "ব + ধ", "ম + ধ"],
          answer: "ন + ধ",
          hint: "'ন্ধ' যুক্তবর্ণটি গঠিত হয়েছে দন্ত্য-'ন' এবং 'ধ' মিলিয়ে (ন + ধ)।"
        }
      },
      teacherNotes: "শিক্ষার্থীদের আগামী ক্লাসে নিজেদের আঁকা স্কুলের ছবি নিয়ে আসতে উৎসাহ দিন।"
    }
  ],
  worksheetCompanion: {
    schoolHeader: "প্রাথমিক পাঠশালা ২য় শ্রেণি বাংলা ওয়ার্কশিট ২০২৬",
    examTitle: "২য় শ্রেণি বাংলা — আমার পরিচয় ও স্কুলে কেমন লাগছে",
    classGrade: "Class 2 (২য় শ্রেণি)",
    subject: "আমার বাংলা বই",
    time: "২৫ মিনিট",
    marks: 20,
    sections: [
      {
        type: "mcq",
        title: "ক বিভাগ: সঠিক উত্তরে টিক (✓) দাও (৫ নম্বর)",
        instruction: "সঠিক উত্তরটি নির্বাচন করো:",
        content: [
          { q: "১. একই শ্রেণিতে যারা একসাথে পড়ে তাদের কী বলে?", options: ["প্রতিবেশী", "সহপাঠী", "অতিথি", "দোকানি"], answer: "সহপাঠী" },
          { q: "২. 'স্কুল' শব্দের 'স্ক' যুক্তবর্ণে কোন দুটি বর্ণ আছে?", options: ["স + ক", "শ + ক", "ষ + ক", "স + খ"], answer: "স + ক" },
          { q: "৩. 'তোমার বিদ্যালয়ের নাম কী' — বাক্যটির শেষে কোন চিহ্ন বসবে?", options: ["।", "?", ",", "!"], answer: "?" },
          { q: "৪. শ্রেণিকক্ষের ছেঁড়া কাগজ কোথায় ফেলা উচিত?", options: ["মেঝেতে", "বেঞ্চের নিচে", "ময়লার ঝুড়িতে", "মাঠে"], answer: "ময়লার ঝুড়িতে" },
          { q: "৫. পরিচয়পত্রে নিচের কোন তথ্যটি থাকে?", options: ["শিক্ষার্থীর নাম ও শ্রেণি", "গল্পের নাম", "খেলার নিয়ম", "কবিতা"], answer: "শিক্ষার্থীর নাম ও শ্রেণি" }
        ]
      },
      {
        type: "fillInTheBlanks",
        title: "খ বিভাগ: নিজের তথ্য দিয়ে শূন্যস্থান পূরণ করো (৫ নম্বর)",
        instruction: "নিজের পরিচয় লিখে বাক্যগুলো সম্পূর্ণ করো:",
        content: [
          "১. আমার নাম ________________________________।",
          "২. আমি ______________ শ্রেণিতে পড়ি।",
          "৩. আমার বিদ্যালয়ের নাম ________________________________________।"
        ]
      },
      {
        type: "shortQuestions",
        title: "গ বিভাগ: সংক্ষিপ্ত প্রশ্ন (১০ নম্বর)",
        instruction: "পূর্ণ বাক্যে উত্তর লেখো:",
        content: [
          "১. তোমার বিদ্যালয়ে কী কী আছে? দুটি বাক্যে লেখো।\n   উত্তর: ________________________________________________________",
          "২. শ্রেণিকক্ষ পরিষ্কার রাখতে আমরা কী কী করব?\n   উত্তর: ________________________________________________________"
        ]
      }
    ]
  }
};

// =========================================================================
// 6. CLASS 2 MATH: অধ্যায় ১–২ — স্থানীয় মান (দশক-একক) ও যোগ-বিয়োগ
// =========================================================================
export const C2_MATH_PLACE_VALUE_DECK: SlideDeck = {
  id: "c2-math-place-value-addition",
  grade: "Class 2 (২য় শ্রেণি)",
  subject: "প্রাথমিক গণিত",
  unit: "অধ্যায় ১–২: সংখ্যা, স্থানীয় মান ও যোগ-বিয়োগ",
  lesson: "পাঠ ১: দশক-একক স্থানীয় মান ও দুই অঙ্কের যোগ-বিয়োগ",
  topic: "এনসিটিবি ২য় শ্রেণি প্রাথমিক গণিত (পৃষ্ঠা ১–৫৫) — দশের বান্ডিল, জোড়-বিজোড় ও যোগ",
  category: "math",
  thumbnailEmoji: "🧮",
  totalSlides: 7,
  slides: [
    {
      id: 1,
      title: "দশের বান্ডিল ও স্থানীয় মানের জাদু!",
      subtitle: "অনেকগুলো কাঠি বা ব্লক দ্রুত গোনার সহজ কৌশল",
      phase: "১. গাণিতিক কৌতূহল (Warm-up)",
      duration: "৫ মিনিট",
      themeColor: "amber",
      imageEmoji: "🧮",
      hasVisualStage: true,
      content: {
        englishText: [
          "টেবিলে ২৪টি কাঠি ছড়িয়ে থাকলে কীভাবে দ্রুত গুনব?",
          "১০টি করে কাঠি বেঁধে বান্ডিল করলেই পাওয়া যায় 'দশক' আর খোলা কাঠি হলো 'একক'!"
        ],
        banglaExplanation: "১০টি একক মিলে ১টি দশক তৈরি হয়। ২৪ মানে ২টি দশের বান্ডিল (২০) এবং ৪টি খোলা একক (৪)।"
      },
      teacherNotes: "বাস্তব কাঠি বা কলম ১০টি করে রাবার ব্যান্ড দিয়ে বেঁধে দশকের বান্ডিল দেখান।"
    },
    {
      id: 2,
      title: "একক ও দশকের স্থানীয় মান চিনি",
      subtitle: "ডান পাশের ঘর একক, বাম পাশের ঘর দশক",
      phase: "২. স্থানীয় মান উপস্থাপন (Place Value)",
      duration: "৭ মিনিট",
      themeColor: "emerald",
      imageEmoji: "🧱",
      hasVisualStage: true,
      content: {
        englishText: [
          "৩৭ সংখ্যাটিতে: ৭ আছে এককের ঘরে (মান ৭) এবং ৩ আছে দশকের ঘরে (মান ৩০)।",
          "অতএব, ৩০ + ৭ = ৩৭ (সাঁইত্রিশ)!"
        ],
        banglaExplanation: "কোনো অঙ্ক সংখ্যার কোন স্থানে বসেছে তার ওপর ভিত্তি করে তার মানকে 'স্থানীয় মান' বলে।",
        vocabulary: [
          { word: "একক", syllables: ["এ", "কক"], phonetic: "এ-ক-ক", meaning: "সংখ্যার একদম ডান দিকের প্রথম স্থান (১ করে বাড়ে)", partOfSpeech: "গাণিতিক পদ", example: "৪৫ সংখ্যায় ৫ হলো একক।", icon: "1️⃣" },
          { word: "দশক", syllables: ["দ", "শক"], phonetic: "দ-শ-ক", meaning: "এককের বাম পাশের স্থান (১০ করে বাড়ে)", partOfSpeech: "গাণিতিক পদ", example: "৪৫ সংখ্যায় ৪ দশক মানে ৪০।", icon: "🔟" },
          { word: "স্থানীয় মান", syllables: ["স্থা", "নীয়", "মান"], phonetic: "স্থা-নী-য় মা-ন", meaning: "সংখ্যায় অঙ্কের অবস্থান অনুযায়ী নিজস্ব মান", partOfSpeech: "গাণিতিক পদ", example: "৫২ সংখ্যায় ৫-এর স্থানীয় মান ৫০।", icon: "📊" }
        ]
      },
      teacherNotes: "বাম পাশের ইন্টারেক্টিভ অ্যাবাকাসে দশক ও একক বাড়িয়ে-কমিয়ে শিক্ষার্থীদের সংখ্যা পড়তে দিন।"
    },
    {
      id: 3,
      title: "জোড় ও বিজোড় সংখ্যা চেনার উপায়",
      subtitle: "২টি করে জোড়া মিলে গেলে জোড়, ১টি বাকি থাকলে বিজোড়!",
      phase: "৩. সংখ্যার বৈশিষ্ট্য (Even & Odd)",
      duration: "৬ মিনিট",
      themeColor: "purple",
      imageEmoji: "👟",
      hasVisualStage: true,
      content: {
        englishText: [
          "এককের ঘরে ০, ২, ৪, ৬, ৮ থাকলে সংখ্যাটি জোড় সংখ্যা (যেমন: ১২, ২৪, ৩০)।",
          "এককের ঘরে ১, ৩, ৫, ৭, ৯ থাকলে সংখ্যাটি বিজোড় সংখ্যা (যেমন: ১৫, ২৭, ৩৯)।"
        ],
        banglaExplanation: "যেমন এক জোড়া জুতায় ২টি জুতা থাকে—তেমনি ২টি করে ভাগ করলে কিছু অবশিষ্ট না থাকলে সেটি জোড় সংখ্যা!"
      },
      teacherNotes: "৬ জন ও ৭ জন শিক্ষার্থীকে ২ জন করে হাত ধরতে বলে জোড় ও বিজোড় হাতে-কলমে দেখান।"
    },
    {
      id: 4,
      title: "দুই অঙ্কের যোগ (হাতে না রেখে ও হাতে রেখে)",
      subtitle: "প্রথমে এককের ঘর যোগ করি, তারপর দশকের ঘর!",
      phase: "৪. যোগের কৌশল (Two-Digit Addition)",
      duration: "৭ মিনিট",
      themeColor: "sky",
      imageEmoji: "➕",
      hasVisualStage: true,
      content: {
        englishText: [
          "মিনার কাছে ২৫টি মার্বেল ও রাজুর কাছে ১৭টি মার্বেল আছে। একত্রে কয়টি?",
          "একক ঘরে: ৫ + ৭ = ১২ (২ বসবে এককে, হাতে থাকবে ১ দশক)।",
          "দশক ঘরে: ২ + ১ + (হাতের ১) = ৪ দশক। মোট উত্তর = ৪২টি!"
        ],
        banglaExplanation: "এককের ঘরের যোগফল ১০ বা তার বেশি হলে ১০টি একক মিলে ১ দশক হয়ে দশকের ঘরে যোগ হয়।",
        dialogue: [
          { speaker: "শিক্ষক", team: "শিক্ষক", text: "বলো তো, ২৫ + ১৭ যোগ করার সময় কোন ঘর আগে যোগ করব?", avatar: "👩‍🏫" },
          { speaker: "মিনা", team: "শিক্ষার্থী", text: "আগে ডান পাশের এককের ঘর: ৫ আর ৭ যোগ করলে ১২ হয়!", avatar: "👧" },
          { speaker: "রাজু", team: "শিক্ষার্থী", text: "১২-এর ২ এককের ঘরে বসবে আর ১ দশক পাশের ঘরে গিয়ে ২ + ১ + ১ = ৪ হবে। উত্তর ৪২!", avatar: "👦" }
        ]
      },
      teacherNotes: "কথার অঙ্কে 'একত্রে', 'মোট', 'সমষ্টি' থাকলে যোগ করতে হয় তা মনে করিয়ে দিন।"
    },
    {
      id: 5,
      title: "জোড় ও বিজোড় সংখ্যা বাছাই করি",
      subtitle: "এককের অঙ্ক দেখে সঠিক ঘরে বসাও",
      phase: "৫. গাণিতিক খেলা (Even/Odd Sorting)",
      duration: "৬ মিনিট",
      themeColor: "emerald",
      imageEmoji: "🎲",
      hasVisualStage: true,
      content: {
        englishText: [
          "সংখ্যাটির এককের অঙ্ক লক্ষ্য করে জোড় অথবা বিজোড় ঝুড়িতে রাখো।"
        ],
        banglaExplanation: "এককের ঘরে ০, ২, ৪, ৬, ৮ হলে জোড়; ১, ৩, ৫, ৭, ৯ হলে বিজোড়।",
        sortingGame: {
          instruction: "জোড় ও বিজোড় সংখ্যা আলাদা করো:",
          categories: {
            cat1: { id: "even_num", label: "জোড় সংখ্যা (০, ২, ৪, ৬, ৮)", icon: "⚖️", theme: "emerald" },
            cat2: { id: "odd_num", label: "বিজোড় সংখ্যা (১, ৩, ৫, ৭, ৯)", icon: "🌟", theme: "amber" }
          },
          items: [
            { id: "c2m1", label: "২৪", category: "even_num", icon: "🔢" },
            { id: "c2m2", label: "৩৭", category: "odd_num", icon: "🔢" },
            { id: "c2m3", label: "৫০", category: "even_num", icon: "🔢" },
            { id: "c2m4", label: "১৯", category: "odd_num", icon: "🔢" },
            { id: "c2m5", label: "৪৮", category: "even_num", icon: "🔢" },
            { id: "c2m6", label: "৬৫", category: "odd_num", icon: "🔢" }
          ]
        }
      },
      teacherNotes: "শিক্ষার্থীদের জিজ্ঞেস করুন কেন ৫০ জোড় সংখ্যা (কারণ এককের ঘরে ০ আছে)।"
    },
    {
      id: 6,
      title: "বিয়োগের ধারণা: কতগুলো বাকি রইল?",
      subtitle: "৩৮টি আম থেকে ১৫টি বিক্রি হলে কয়টি থাকে?",
      phase: "৬. বিয়োগ ও কথার অঙ্ক (Subtraction)",
      duration: "৫ মিনিট",
      themeColor: "rose",
      imageEmoji: "➖",
      hasVisualStage: true,
      content: {
        englishText: [
          "গাছে ৩৮টি পাকা আম ছিল। ১৫টি আম পেড়ে আনা হলো।",
          "একক ঘর: ৮ − ৫ = ৩; দশক ঘর: ৩ − ১ = ২। বাকি রইল ২৩টি আম!"
        ],
        banglaExplanation: "'চলে গেল', 'খরচ হলো', 'বাকি রইল' বা 'কত বেশি/কম' বোঝাতে বিয়োগ (➖) করতে হয়।"
      },
      teacherNotes: "যোগ ও বিয়োগের বিপরীত সম্পর্ক (২৩ + ১৫ = ৩৮) যাচাই করে দেখান।"
    },
    {
      id: 7,
      title: "গণিত কুইজ চ্যালেঞ্জ!",
      subtitle: "স্থানীয় মান ও যোগ যাচাই",
      phase: "৭. মূল্যায়ন (Rapid Quiz)",
      duration: "৪ মিনিট",
      themeColor: "amber",
      imageEmoji: "🏆",
      hasVisualStage: true,
      content: {
        englishText: [
          "চমৎকার! আমরা দশক-একক স্থানীয় মান, জোড়-বিজোড় ও দুই অঙ্কের যোগ-বিয়োগ শিখেছি।"
        ],
        banglaExplanation: "নিয়মিত চর্চা করলে মুখে মুখেই দ্রুত যোগ-বিয়োগ করা যায়!",
        quiz: {
          question: "৬৪ (চৌষট্টি) সংখ্যাটিতে '৬' অঙ্কটির স্থানীয় মান কত?",
          options: ["৬", "৪০", "৬০", "৬৪"],
          answer: "৬০",
          hint: "৬৪ সংখ্যাটিতে ৬ আছে দশকের ঘরে—তাই ৬ দশক মানে ৬০!"
        }
      },
      teacherNotes: "কুইজ শেষে ২টি বাড়ির কাজের অঙ্ক বোর্ডে লিখে দিন।"
    }
  ],
  worksheetCompanion: {
    schoolHeader: "প্রাথমিক পাঠশালা ২য় শ্রেণি গণিত ওয়ার্কশিট ২০২৬",
    examTitle: "২য় শ্রেণি প্রাথমিক গণিত — স্থানীয় মান ও যোগ-বিয়োগ",
    classGrade: "Class 2 (২য় শ্রেণি)",
    subject: "প্রাথমিক গণিত",
    time: "২৫ মিনিট",
    marks: 20,
    sections: [
      {
        type: "mcq",
        title: "ক বিভাগ: সঠিক উত্তরে টিক (✓) দাও (৫ নম্বর)",
        instruction: "হিসাব করে সঠিক উত্তর বেছে নাও:",
        content: [
          { q: "১. ৪ দশক ও ৭ একক মিলে কোন সংখ্যাটি হয়?", options: ["৭৪", "৪৭", "১১", "৪০৭"], answer: "৪৭" },
          { q: "২. ৫৮ সংখ্যাটিতে ৫-এর স্থানীয় মান কত?", options: ["৫", "৮", "৫০", "৮০"], answer: "৫০" },
          { q: "৩. নিচের কোনটি জোড় সংখ্যা?", options: ["২৩", "৩৬", "৪৯", "৭১"], answer: "৩৬" },
          { q: "৪. ২৪ + ১৮ = কত?", options: ["৩২", "৪২", "৪৪", "৩৮"], answer: "৪২" },
          { q: "৫. ৪৯ − ১৭ = কত?", options: ["২২", "৩২", "৩৬", "৬৬"], answer: "৩২" }
        ]
      },
      {
        type: "fillInTheBlanks",
        title: "খ বিভাগ: শূন্যস্থান পূরণ করো (৫ নম্বর)",
        instruction: "সঠিক সংখ্যা বসাও:",
        content: [
          "১. ১০টি একক মিলে ______ টি দশক হয়।",
          "২. ৭৩ সংখ্যাটিতে দশক ______ টি এবং একক ______ টি।",
          "৩. ৩৫ একটি ____________ (জোড় / বিজোড়) সংখ্যা।"
        ]
      },
      {
        type: "shortQuestions",
        title: "গ বিভাগ: কথার অঙ্ক সমাধান করো (১০ নম্বর)",
        instruction: "ধাপ দেখিয়ে সমাধান করো:",
        content: [
          "১. একটি ঝুড়িতে ২৮টি আম ও অন্য ঝুড়িতে ২৫টি আম আছে। দুই ঝুড়িতে একত্রে কয়টি আম আছে?\n   সমাধান: ______________________________________________________",
          "২. একটি বাগানে ৪৬টি গোলাপ ফুল ফুটেছিল। ১৬টি ফুল তোলা হলে গাছে আর কয়টি ফুল রইল?\n   সমাধান: ______________________________________________________"
        ]
      }
    ]
  }
};

export const EARLY_GRADES_DECKS: Record<string, SlideDeck> = {
  "pp-bangla-swarabarna": PP_BANGLA_SWARABARNA_DECK,
  "pp-math-numbers-shapes": PP_MATH_NUMBERS_SHAPES_DECK,
  "c1-bangla-ata-gache-tota": C1_BANGLA_ATA_GACHE_DECK,
  "c1-english-greetings-alphabet": C1_ENGLISH_GREETINGS_ALPHABET_DECK,
  "c2-bangla-amar-porichoy-school": C2_BANGLA_AMAR_PORICHOY_DECK,
  "c2-math-place-value-addition": C2_MATH_PLACE_VALUE_DECK,
};
