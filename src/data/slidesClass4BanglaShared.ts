import type {
  SlideDeck,
  SlideDebatePrompt,
  SortingItem,
  SyllableWord,
} from "./slidesTypes";

export interface BanglaYuktabornoItem {
  cluster: string;
  breakdown: string;
  word: string;
  sentence: string;
}

export interface BanglaOppositeItem {
  word: string;
  opposite: string;
}

export interface Class4BanglaDeckInput {
  id: string;
  unit: string;
  lesson: string;
  topic: string;
  thumbnailEmoji: string;
  genreLabel: string;
  themeAccent: string;
  subtitle1: string;
  introLines: string[];
  introBangla: string;
  introTask: string;
  introNotes: string;
  introSteps: string[];
  readingSubtitle: string;
  readingLines: string[];
  readingBangla: string;
  vocabulary: SyllableWord[];
  readingNotes: string;
  readingSteps: string[];
  grammarSubtitle: string;
  yuktaborno: BanglaYuktabornoItem[];
  opposites: BanglaOppositeItem[];
  grammarNotes: string;
  dialogueSubtitle: string;
  dialogueLines: string[];
  dialogueBangla: string;
  dialogue: {
    speaker: string;
    team: string;
    text: string;
    avatar: string;
  }[];
  dialogueNotes: string;
  sortSubtitle: string;
  sortIntroLine: string;
  sortBangla: string;
  sortingGame: {
    instruction: string;
    categories: {
      cat1: { id: string; label: string; icon: string; theme: string };
      cat2: { id: string; label: string; icon: string; theme: string };
    };
    items: SortingItem[];
  };
  sortNotes: string;
  debateSubtitle: string;
  debateLines: string[];
  debateBangla: string;
  debatePrompt: SlideDebatePrompt;
  debateNotes: string;
  quizSubtitle: string;
  quiz: {
    question: string;
    options: string[];
    answer: string;
    hint: string;
  };
  quizNotes: string;
  mcq: { q: string; options: string[]; answer: string }[];
  fillInTheBlanks: string[];
  matching: { a: string; b: string }[];
  shortQuestions: string[];
}

export function buildClass4BanglaDeck(input: Class4BanglaDeckInput): SlideDeck {
  const yuktabornoLine = `যুক্তবর্ণ বিশ্লেষণ: ${input.yuktaborno
    .map((y) => `${y.cluster} (${y.breakdown}) → ${y.word}`)
    .join(" • ")}`;
  const oppositeLine = `বিপরীত শব্দ: ${input.opposites
    .map((o) => `${o.word} ↔ ${o.opposite}`)
    .join(" • ")}`;
  const yuktabornoHint = input.yuktaborno
    .slice(0, 3)
    .map((y) => `${y.cluster} = ${y.breakdown} (${y.word}) — ${y.sentence}`)
    .join(" | ");

  return {
    id: input.id,
    grade: "Class 4 (৪র্থ শ্রেণি)",
    subject: "আমার বাংলা বই",
    unit: input.unit,
    lesson: input.lesson,
    topic: input.topic,
    category: "bangla",
    thumbnailEmoji: input.thumbnailEmoji,
    totalSlides: 7,
    slides: [
      {
        id: 1,
        title: input.lesson,
        subtitle: input.subtitle1,
        phase: `১. পাঠের আবহ ও পূর্বজ্ঞান (${input.genreLabel})`,
        duration: "৬ মিনিট",
        themeColor: input.themeAccent,
        imageEmoji: input.thumbnailEmoji,
        sceneType: "campus",
        hasVisualStage: true,
        content: {
          englishText: input.introLines,
          banglaExplanation: input.introBangla,
          activityTask: input.introTask,
        },
        teacherNotes: input.introNotes,
        quickTeachingSteps: input.introSteps,
      },
      {
        id: 2,
        title: "মূল পাঠ, সরব পাঠ ও শব্দার্থ",
        subtitle: input.readingSubtitle,
        phase: "২. আদর্শ পাঠ ও শব্দভান্ডার",
        duration: "১০ মিনিট",
        themeColor: input.themeAccent,
        imageEmoji: "📖 ✨",
        sceneType: "activity",
        hasVisualStage: true,
        content: {
          englishText: input.readingLines,
          banglaExplanation: input.readingBangla,
          vocabulary: input.vocabulary,
        },
        teacherNotes: input.readingNotes,
        quickTeachingSteps: input.readingSteps,
      },
      {
        id: 3,
        title: "যুক্তবর্ণ বিশ্লেষণ ও বিপরীত শব্দ",
        subtitle: input.grammarSubtitle,
        phase: "৩. বাংলা বানান ও ব্যাকরণ চর্চা",
        duration: "৮ মিনিট",
        themeColor: input.themeAccent,
        imageEmoji: "🔤 🧩",
        sceneType: "grammar",
        hasVisualStage: true,
        content: {
          englishText: [
            yuktabornoLine,
            oppositeLine,
            `বাক্যে প্রয়োগ: ${yuktabornoHint}`,
          ],
          banglaExplanation:
            "যুক্তবর্ণ সঠিকভাবে ভেঙে নতুন শব্দ ও বাক্য তৈরি করলে বানান ও লেখার দক্ষতা মজবুত হয়।",
        },
        teacherNotes: input.grammarNotes,
        quickTeachingSteps: [
          "বোর্ডে প্রতিটি যুক্তবর্ণ ভেঙে দুটি করে নতুন শব্দ লিখতে দিন।",
          "বিপরীত শব্দগুলো দিয়ে শ্রেণিকক্ষে সংক্ষিপ্ত জোড়া খেলা করান।",
        ],
      },
      {
        id: 4,
        title: "চরিত্র সংলাপ ও পাঠ-বিশ্লেষণ",
        subtitle: input.dialogueSubtitle,
        phase: "৪. কথোপকথন ও ভাব-অন্বেষণ",
        duration: "৭ মিনিট",
        themeColor: input.themeAccent,
        imageEmoji: "💬 🎭",
        sceneType: "dialogue",
        hasVisualStage: true,
        content: {
          englishText: input.dialogueLines,
          banglaExplanation: input.dialogueBangla,
          dialogue: input.dialogue,
        },
        teacherNotes: input.dialogueNotes,
        quickTeachingSteps: [
          "দুই-তিনজন শিক্ষার্থীকে ডেকে ভূমিকাভিনয়ের মাধ্যমে সংলাপ পড়ান।",
          "পাঠের মূল চরিত্র বা কবির মূল বক্তব্য এক বাক্যে বলতে বলুন।",
        ],
      },
      {
        id: 5,
        title: "অনুশীলন ও শ্রেণিবিন্যাস খেলা",
        subtitle: input.sortSubtitle,
        phase: "৫. মজার বাছাই ও অনুশীলন",
        duration: "৬ মিনিট",
        themeColor: input.themeAccent,
        imageEmoji: "🎯 🗂️",
        sceneType: "activity",
        hasVisualStage: true,
        content: {
          englishText: [input.sortIntroLine],
          banglaExplanation: input.sortBangla,
          sortingGame: input.sortingGame,
        },
        teacherNotes: input.sortNotes,
        quickTeachingSteps: [
          "শিক্ষার্থীদের দুই দলে ভাগ করে প্রতিটি কার্ডের শ্রেণি যাচাই করুন।",
        ],
      },
      {
        id: 6,
        title: "দলীয় আলোচনা ও নৈতিক শিক্ষা",
        subtitle: input.debateSubtitle,
        phase: "৬. জীবন-দক্ষতা ও মূল্যবোধ",
        duration: "৫ মিনিট",
        themeColor: input.themeAccent,
        imageEmoji: "💡 🤝",
        sceneType: "dialogue",
        hasVisualStage: true,
        content: {
          englishText: input.debateLines,
          banglaExplanation: input.debateBangla,
          debatePrompt: input.debatePrompt,
        },
        teacherNotes: input.debateNotes,
        quickTeachingSteps: [
          "দলীয় মতামত শুনে শিক্ষার্থী নিজে কী ভালো সিদ্ধান্ত নেবে তা বলতে দিন।",
        ],
      },
      {
        id: 7,
        title: "মূল্যায়ন ও শ্রেণি কুইজ",
        subtitle: input.quizSubtitle,
        phase: "৭. মূল্যায়ন ও বাড়ির কাজ",
        duration: "৫ মিনিট",
        themeColor: input.themeAccent,
        imageEmoji: "🏆 📝",
        sceneType: "activity",
        hasVisualStage: true,
        content: {
          englishText: [
            "আজকের পাঠের মূল শব্দার্থ, যুক্তবর্ণ ও প্রশ্নোত্তর যাচাই করি!",
          ],
          banglaExplanation:
            "সঠিক উত্তর বাছাই করার পর প্রিন্টযোগ্য ২০ নম্বরের ওয়ার্কশিট অনুশীলন করো।",
          quiz: input.quiz,
        },
        teacherNotes: input.quizNotes,
        quickTeachingSteps: [
          "শ্রেণিতে কুইজের উত্তর যাচাই শেষে ২০ নম্বরের ওয়ার্কশিট কাজ দিন।",
        ],
      },
    ],
    worksheetCompanion: {
      schoolHeader: "প্রাথমিক বিদ্যালয় — শ্রেণি অনুশীলন ও মূল্যায়ন পত্র",
      examTitle: `মূল্যায়ন ওয়ার্কশিট — ${input.lesson}`,
      classGrade: "Class 4 (৪র্থ শ্রেণি)",
      subject: "আমার বাংলা বই (NCTB ২০২৬)",
      time: "৩০ মিনিট",
      marks: 20,
      sections: [
        {
          type: "mcq",
          title: "ক বিভাগ: সঠিক উত্তরটি খাতায় লেখো (৫ × ১ = ৫ নম্বর)",
          instruction: "প্রতিটি প্রশ্নের চারটি বিকল্প থেকে সঠিক উত্তর বাছাই করো:",
          content: input.mcq,
        },
        {
          type: "fillInTheBlanks",
          title: "খ বিভাগ: উপযুক্ত শব্দ দিয়ে শূন্যস্থান পূরণ করো (৫ × ১ = ৫ নম্বর)",
          instruction: "পাঠ্যবই অনুযায়ী সঠিক শব্দ বসিয়ে বাক্য সম্পূর্ণ করো:",
          content: input.fillInTheBlanks,
        },
        {
          type: "matching",
          title: "গ বিভাগ: বাম পাশের সাথে ডান পাশের মিল করো (৫ × ১ = ৫ নম্বর)",
          instruction: "বাম পাশের অংশের সাথে ডান পাশের উপযুক্ত অংশ মিলিয়ে লেখো:",
          content: input.matching,
        },
        {
          type: "shortQuestions",
          title: "ঘ বিভাগ: নিচের প্রশ্নগুলোর সংক্ষিপ্ত উত্তর দাও (২ × ২.৫ = ৫ নম্বর)",
          instruction: "পাঠের আলোকে স্পষ্ট ও শুদ্ধ বাংলায় উত্তর লেখো:",
          content: input.shortQuestions,
        },
      ],
    },
  };
}
