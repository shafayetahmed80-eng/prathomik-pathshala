import type {
  SlideDeck,
  SlideDebatePrompt,
  SlideItem,
  SyllableWord,
} from "./slidesTypes";

type SlideDialogueList = NonNullable<SlideItem["content"]["dialogue"]>;
type SlideSortingGame = NonNullable<SlideItem["content"]["sortingGame"]>;

export interface Class5BgsDeckInput {
  id: string;
  unit: string;
  lesson: string;
  topic: string;
  thumbnailEmoji: string;
  themeAccent?: string;

  // Slide 1: পাঠ পরিচিতি ও পূর্বজ্ঞান
  subtitle1: string;
  introLines: string[];
  introBangla: string;
  introTask: string;
  introNotes: string;
  introSteps: string[];

  // Slide 2: মূল বিষয়বস্তু ও পরিভাষা
  conceptSubtitle: string;
  conceptLines: string[];
  conceptBangla: string;
  vocabulary: SyllableWord[];
  conceptNotes: string;
  conceptSteps: string[];

  // Slide 3: ইতিহাস/মানচিত্র/বাস্তব বিশ্লেষণ
  analysisSubtitle: string;
  analysisLines: string[];
  analysisBangla: string;
  analysisTask: string;
  analysisNotes: string;
  analysisSteps: string[];

  // Slide 4: শ্রেণিকক্ষ সংলাপ ও মূল্যবোধ
  dialogueSubtitle: string;
  dialogueLines: string[];
  dialogueBangla: string;
  dialogue: SlideDialogueList;
  dialogueNotes: string;

  // Slide 5: শ্রেণিবিন্যাস ও বাছাই খেলা
  sortSubtitle: string;
  sortIntroLine: string;
  sortBangla: string;
  sortingGame: SlideSortingGame;
  sortNotes: string;

  // Slide 6: নাগরিক দায়িত্ব ও যুক্তি আলোচনা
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

export function buildClass5BgsDeck(input: Class5BgsDeckInput): SlideDeck {
  const accent = input.themeAccent || "from-teal-600 to-emerald-700";

  return {
    id: input.id,
    grade: "Class 5 (৫ম শ্রেণি)",
    subject: "বাংলাদেশ ও বিশ্বপরিচয়",
    unit: input.unit,
    lesson: input.lesson,
    topic: input.topic,
    category: "bgs",
    thumbnailEmoji: input.thumbnailEmoji,
    totalSlides: 7,
    slides: [
      {
        id: 1,
        title: `${input.lesson} — পাঠ পরিচিতি ও মূল বিষয়`,
        subtitle: input.subtitle1,
        phase: "১. পাঠ পরিচিতি ও প্রেক্ষাপট (Orientation)",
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
        title: "মূল বিষয়বস্তু, তথ্য ও গুরুত্বপূর্ণ পরিভাষা",
        subtitle: input.conceptSubtitle,
        phase: "২. মূল পাঠ ও শব্দভান্ডার (Concepts)",
        duration: "৭ মিনিট",
        themeColor: "from-emerald-600 to-teal-700",
        imageEmoji: "📖 🌏 💡",
        sceneType: "reading",
        hasVisualStage: true,
        content: {
          englishText: input.conceptLines,
          banglaExplanation: input.conceptBangla,
          vocabulary: input.vocabulary,
        },
        teacherNotes: input.conceptNotes,
        quickTeachingSteps: input.conceptSteps,
      },
      {
        id: 3,
        title: "ঐতিহাসিক ও সামাজিক প্রেক্ষাপট বিশ্লেষণ",
        subtitle: input.analysisSubtitle,
        phase: "৩. গভীর বিশ্লেষণ ও মানচিত্র-কালরেখা (Explore)",
        duration: "৬ মিনিট",
        themeColor: "from-amber-600 to-orange-700",
        imageEmoji: "🗺️ 📜 🔍",
        sceneType: "grammar",
        hasVisualStage: true,
        content: {
          englishText: input.analysisLines,
          banglaExplanation: input.analysisBangla,
          activityTask: input.analysisTask,
        },
        teacherNotes: input.analysisNotes,
        quickTeachingSteps: input.analysisSteps,
      },
      {
        id: 4,
        title: "সহানুভূতি, নাগরিকতা ও শ্রেণিকক্ষ সংলাপ",
        subtitle: input.dialogueSubtitle,
        phase: "৪. কথোপকথন ও জীবনদক্ষতা (Dialogue)",
        duration: "৫ মিনিট",
        themeColor: "from-violet-600 to-purple-700",
        imageEmoji: "🗣️ 🤝 💬",
        sceneType: "dialogue",
        hasVisualStage: true,
        content: {
          englishText: input.dialogueLines,
          banglaExplanation: input.dialogueBangla,
          dialogue: input.dialogue,
        },
        teacherNotes: input.dialogueNotes,
        quickTeachingSteps: [
          "ধাপ ১: শিক্ষার্থীদের সংলাপটি অভিনয় করে পড়ে অধ্যায়ের মূল নৈতিকতা বলতে বলুন।",
        ],
      },
      {
        id: 5,
        title: "তথ্য যাচাই ও বাছাই খেলা",
        subtitle: input.sortSubtitle,
        phase: "৫. শ্রেণিবিন্যাস ও বাছাই খেলা (Classify)",
        duration: "৫ মিনিট",
        themeColor: "from-teal-600 to-cyan-700",
        imageEmoji: "🗂️ 🎯 🏆",
        sceneType: "activity",
        content: {
          englishText: [input.sortIntroLine],
          banglaExplanation: input.sortBangla,
          sortingGame: input.sortingGame,
        },
        teacherNotes: input.sortNotes,
        quickTeachingSteps: [
          "ধাপ ১: প্রতিটি উপাদান সঠিক ঝুড়িতে বসানোর কারণ ব্যাখ্যা করতে দিন।",
        ],
      },
      {
        id: 6,
        title: "সুনাগরিক হিসেবে আমাদের দায়িত্ব ও করণীয়",
        subtitle: input.debateSubtitle,
        phase: "৬. সামাজিক মূল্যবোধ ও করণীয় (Action)",
        duration: "৪ মিনিট",
        themeColor: "from-rose-600 to-amber-700",
        imageEmoji: "🇧🇩 🤝 🌟",
        sceneType: "activity",
        hasVisualStage: true,
        content: {
          englishText: input.debateLines,
          banglaExplanation: input.debateBangla,
          debatePrompt: input.debatePrompt,
        },
        teacherNotes: input.debateNotes,
        quickTeachingSteps: [
          "ধাপ ১: নিজেদের বিদ্যালয় ও সমাজে এই অধ্যায়ের শিক্ষা কীভাবে কাজে লাগাব জিজ্ঞাসা করুন।",
        ],
      },
      {
        id: 7,
        title: `${input.lesson} — মূল্যায়ন কুইজ ও ওয়ার্কশিট`,
        subtitle: input.quizSubtitle,
        phase: "৭. মূল্যায়ন ও অনুশীলনী যাচাই (Evaluate)",
        duration: "৪ মিনিট",
        themeColor: "from-slate-700 to-teal-900",
        imageEmoji: "🏆 🌏 ✅",
        sceneType: "activity",
        hasVisualStage: true,
        content: {
          englishText: [
            `অভিনন্দন! ‘${input.lesson}’ অধ্যায়ের পাঠ আলোচনা, বিশ্লেষণ ও অনুশীলন সম্পন্ন হয়েছে।`,
          ],
          banglaExplanation:
            "কুইজের সঠিক উত্তর বাছাই করো এবং ২০ নম্বরের প্রিন্টেবল ওয়ার্কশিটটি সমাধান করো।",
          quiz: input.quiz,
        },
        teacherNotes: input.quizNotes,
        quickTeachingSteps: [
          "ধাপ ১: কুইজ শেষ করে ২০ নম্বরের ওয়ার্কশিট প্রদান ও মূল্যায়ন করুন।",
        ],
      },
    ],
    worksheetCompanion: {
      schoolHeader: "প্রাথমিক পাঠশালা মডেল সরকারি প্রাথমিক বিদ্যালয়",
      examTitle: `অধ্যায়ভিত্তিক ওয়ার্কশিট — ${input.lesson} (NCTB ২০২৬)`,
      classGrade: "Class 5 (৫ম শ্রেণি)",
      subject: "বাংলাদেশ ও বিশ্বপরিচয়",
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
          instruction: "পাঠ্যবইয়ের তথ্যের আলোকে শূন্যস্থান পূরণ করো:",
          content: input.fillInTheBlanks,
        },
        {
          type: "matching",
          title: "গ বিভাগ: বাম পাশের সাথে ডান পাশের সঠিক মিল করো (৫ নম্বর)",
          instruction: "সঠিক জোড়াটি মেলাও:",
          content: input.matching,
        },
        {
          type: "shortQuestions",
          title: "ঘ বিভাগ: সংক্ষিপ্ত ও কাঠামোবদ্ধ প্রশ্নোত্তর (৫ নম্বর)",
          instruction: "পাঠ্যবইয়ের আলোকে স্পষ্ট ভাষায় উত্তর লেখো:",
          content: input.shortQuestions,
        },
      ],
    },
  };
}
