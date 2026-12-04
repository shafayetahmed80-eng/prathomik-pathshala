import type {
  SlideDeck,
  SlideDebatePrompt,
  SlideItem,
  SyllableWord,
} from "./slidesTypes";

type SlideDialogueList = NonNullable<SlideItem["content"]["dialogue"]>;
type SlideSortingGame = NonNullable<SlideItem["content"]["sortingGame"]>;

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

export interface Class5BanglaDeckInput {
  id: string;
  unit: string;
  lesson: string;
  topic: string;
  thumbnailEmoji: string;
  genreLabel: string;
  themeAccent?: string;

  // Slide 1: পাঠ পরিচিতি
  subtitle1: string;
  introLines: string[];
  introBangla: string;
  introTask: string;
  introNotes: string;
  introSteps: string[];

  // Slide 2: মূল পাঠ / কবিতা ও শব্দার্থ
  readingSubtitle: string;
  readingLines: string[];
  readingBangla: string;
  vocabulary: SyllableWord[];
  readingNotes: string;
  readingSteps: string[];

  // Slide 3: যুক্তবর্ণ ও বিপরীত শব্দ
  grammarSubtitle: string;
  yuktaborno: BanglaYuktabornoItem[];
  opposites: BanglaOppositeItem[];
  grammarNotes: string;

  // Slide 4: সংলাপ ও ভাব-বিনিময়
  dialogueSubtitle: string;
  dialogueLines: string[];
  dialogueBangla: string;
  dialogue: SlideDialogueList;
  dialogueNotes: string;

  // Slide 5: বাছাই খেলা
  sortSubtitle: string;
  sortIntroLine: string;
  sortBangla: string;
  sortingGame: SlideSortingGame;
  sortNotes: string;

  // Slide 6: পাঠের শিক্ষা ও যুক্তি বিতর্ক
  debateSubtitle: string;
  debateLines: string[];
  debateBangla: string;
  debatePrompt: SlideDebatePrompt;
  debateNotes: string;

  // Slide 7: মূল্যায়ন কুইজ
  quizSubtitle: string;
  quiz: {
    question: string;
    options: string[];
    answer: string;
    hint: string;
  };
  quizNotes: string;

  // ২০ নম্বরের ওয়ার্কশিট
  mcq: { q: string; options: string[]; answer: string }[];
  fillInTheBlanks: string[];
  matching: { a: string; b: string }[];
  shortQuestions: string[];
}

export function buildClass5BanglaDeck(input: Class5BanglaDeckInput): SlideDeck {
  const accent = input.themeAccent || "from-emerald-600 to-teal-700";

  return {
    id: input.id,
    grade: "Class 5 (৫ম শ্রেণি)",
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
        title: `${input.lesson} — পাঠ পরিচিতি ও মূলভাব`,
        subtitle: input.subtitle1,
        phase: `১. পাঠের আবহ ও পূর্বজ্ঞান (${input.genreLabel})`,
        duration: "৫ মিনিট",
        themeColor: accent,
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
        title: "মূল পাঠ, শব্দার্থ ও সমৃদ্ধ শব্দভান্ডার",
        subtitle: input.readingSubtitle,
        phase: "২. মূল পাঠ ও শব্দার্থ অনুশীলন",
        duration: "৭ মিনিট",
        themeColor: "from-sky-600 to-indigo-700",
        imageEmoji: "📖 ✍️ ✨",
        sceneType: "reading",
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
        title: "যুক্তবর্ণ বিশ্লেষণ, বিপরীত শব্দ ও বাক্য গঠন",
        subtitle: input.grammarSubtitle,
        phase: "৩. ভাষা, যুক্তবর্ণ ও ব্যাকরণ চর্চা",
        duration: "৬ মিনিট",
        themeColor: "from-amber-600 to-orange-700",
        imageEmoji: "🔤 🧩 ✍️",
        sceneType: "grammar",
        hasVisualStage: true,
        content: {
          englishText: [
            `যুক্তবর্ণ বিশ্লেষণ: ${input.yuktaborno
              .map((y) => `${y.cluster} (${y.breakdown}) → ${y.word}`)
              .join("  •  ")}`,
            `বিপরীত শব্দ: ${input.opposites
              .map((o) => `${o.word} ↔ ${o.opposite}`)
              .join("  •  ")}`,
          ],
          banglaExplanation: `${input.yuktaborno[0]?.sentence || ""} বাংলা যুক্তবর্ণগুলো ভেঙে লিখলে বানান ভুল হয় না।`,
          activityTask:
            "বাম পাশের বাংলা ল্যাবে 'যুক্তবর্ণ ও শব্দভান্ডার' ট্যাবে ক্লিক করে প্রতিটি যুক্তাক্ষর ভেঙে দেখো!",
        },
        teacherNotes: input.grammarNotes,
        quickTeachingSteps: [
          "ধাপ ১: যুক্তবর্ণগুলোর প্রতিটি বর্ণ আলাদা করে বোর্ডে লেখান ও ২টি করে নতুন শব্দ বলতে বলুন।",
          "ধাপ ২: বিপরীত শব্দ ব্যবহার করে মুখে দুটি করে বাক্য তৈরি করান।",
        ],
      },
      {
        id: 4,
        title: "চরিত্র ও বিষয়বস্তু নিয়ে শ্রেণিকক্ষ সংলাপ",
        subtitle: input.dialogueSubtitle,
        phase: "৪. কথোপকথন ও ভাব বিনিময়",
        duration: "৬ মিনিট",
        themeColor: "from-violet-600 to-purple-700",
        imageEmoji: "🗣️ 💬 🎭",
        sceneType: "dialogue",
        hasVisualStage: true,
        content: {
          englishText: input.dialogueLines,
          banglaExplanation: input.dialogueBangla,
          dialogue: input.dialogue,
        },
        teacherNotes: input.dialogueNotes,
        quickTeachingSteps: [
          "ধাপ ১: শিক্ষার্থীদের দুজন-দুজন করে সংলাপটি প্রমিত উচ্চারণে অভিনয় করে পড়তে দিন।",
        ],
      },
      {
        id: 5,
        title: "শ্রেণিকরণ ও বাছাই খেলা",
        subtitle: input.sortSubtitle,
        phase: "৫. আনন্দদায়ক বাছাই খেলা",
        duration: "৫ মিনিট",
        themeColor: "from-teal-600 to-emerald-700",
        imageEmoji: "🗂️ 🎯 🏆",
        sceneType: "activity",
        content: {
          englishText: [input.sortIntroLine],
          banglaExplanation: input.sortBangla,
          sortingGame: input.sortingGame,
        },
        teacherNotes: input.sortNotes,
        quickTeachingSteps: [
          "ধাপ ১: দলগতভাবে প্রতিটি কার্ড সঠিক ঝুড়িতে রেখে কারণ ব্যাখ্যা করান।",
        ],
      },
      {
        id: 6,
        title: "নৈতিক শিক্ষা, জীবনবোধ ও পাঠ বিশ্লেষণ",
        subtitle: input.debateSubtitle,
        phase: "৬. যুক্তি ও নৈতিক শিক্ষা",
        duration: "৪ মিনিট",
        themeColor: "from-rose-600 to-orange-700",
        imageEmoji: "💡 🤝 🌟",
        sceneType: "activity",
        hasVisualStage: true,
        content: {
          englishText: input.debateLines,
          banglaExplanation: input.debateBangla,
          debatePrompt: input.debatePrompt,
        },
        teacherNotes: input.debateNotes,
        quickTeachingSteps: [
          "ধাপ ১: পাঠের মূল শিক্ষা নিজেদের দৈনন্দিন জীবনে কীভাবে কাজে লাগাব তা জিজ্ঞাসা করুন।",
        ],
      },
      {
        id: 7,
        title: `${input.lesson} — মূল্যায়ন কুইজ ও ওয়ার্কশিট`,
        subtitle: input.quizSubtitle,
        phase: "৭. মূল্যায়ন ও অনুশীলনী যাচাই",
        duration: "৪ মিনিট",
        themeColor: "from-slate-700 to-emerald-900",
        imageEmoji: "🏆 📖 ✅",
        sceneType: "activity",
        hasVisualStage: true,
        content: {
          englishText: [
            `দারুণ! ‘${input.lesson}’ পাঠের শব্দার্থ, যুক্তবর্ণ, মূলভাব ও অনুশীলনী সম্পন্ন হয়েছে।`,
          ],
          banglaExplanation:
            "নিচের কুইজটির সঠিক উত্তর দাও এবং প্রিন্টেবল ২০ নম্বরের ওয়ার্কশিটটি সমাধান করো।",
          quiz: input.quiz,
        },
        teacherNotes: input.quizNotes,
        quickTeachingSteps: [
          "ধাপ ১: কুইজ শেষ করে ওয়ার্কশিট প্রদান ও খাতা মূল্যায়ন করুন।",
        ],
      },
    ],
    worksheetCompanion: {
      schoolHeader: "প্রাথমিক পাঠশালা মডেল সরকারি প্রাথমিক বিদ্যালয়",
      examTitle: `পাঠভিত্তিক মূল্যায়ন ওয়ার্কশিট — ${input.lesson} (NCTB ২০২৬)`,
      classGrade: "Class 5 (৫ম শ্রেণি)",
      subject: "আমার বাংলা বই",
      time: "৩০ মিনিট",
      marks: 20,
      sections: [
        {
          type: "mcq",
          title: "ক বিভাগ: বহুনির্বাচনি প্রশ্ন (৫ নম্বর)",
          instruction: "সঠিক উত্তরের পাশে টিক (√) দাও:",
          content: input.mcq,
        },
        {
          type: "fillInTheBlanks",
          title: "খ বিভাগ: উপযুক্ত শব্দ দিয়ে শূন্যস্থান পূরণ করো (৫ নম্বর)",
          instruction: "পাঠের আলোকে সঠিক শব্দ বসাও:",
          content: input.fillInTheBlanks,
        },
        {
          type: "matching",
          title: "গ বিভাগ: বাম পাশের অংশের সাথে ডান পাশের সঠিক মিল করো (৫ নম্বর)",
          instruction: "সঠিক মিল চিহ্নিত করো:",
          content: input.matching,
        },
        {
          type: "shortQuestions",
          title: "ঘ বিভাগ: সংক্ষিপ্ত ও রচনামূলক প্রশ্নোত্তর (৫ নম্বর)",
          instruction: "পাঠ্যবইয়ের আলোকে সুন্দর করে উত্তর লেখো:",
          content: input.shortQuestions,
        },
      ],
    },
  };
}
