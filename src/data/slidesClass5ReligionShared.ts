import type {
  SlideDeck,
  SlideDebatePrompt,
  SlideItem,
  SyllableWord,
} from "./slidesTypes";

type SlideDialogueList = NonNullable<SlideItem["content"]["dialogue"]>;
type SlideSortingGame = NonNullable<SlideItem["content"]["sortingGame"]>;

export type Class5ReligionSubjectName =
  | "ইসলাম ও নৈতিক শিক্ষা"
  | "হিন্দুধর্ম ও নৈতিক শিক্ষা"
  | "বৌদ্ধধর্ম ও নৈতিক শিক্ষা"
  | "খ্রিষ্টধর্ম ও নৈতিক শিক্ষা";

export interface Class5ReligionDeckInput {
  id: string;
  subject: Class5ReligionSubjectName;
  unit: string;
  lesson: string;
  topic: string;
  thumbnailEmoji: string;
  themeAccent?: string;

  // Slide 1: পাঠ পরিচিতি ও মূল শিক্ষা
  subtitle1: string;
  introLines: string[];
  introBangla: string;
  introTask: string;
  introNotes: string;
  introSteps: string[];

  // Slide 2: মূল বিষয়বস্তু ও ধর্মীয়-নৈতিক পরিভাষা
  conceptSubtitle: string;
  conceptLines: string[];
  conceptBangla: string;
  vocabulary: SyllableWord[];
  conceptNotes: string;
  conceptSteps: string[];

  // Slide 3: আদর্শ কাহিনি, প্রামাণ্য শিক্ষা ও গভীর বিশ্লেষণ
  analysisSubtitle: string;
  analysisLines: string[];
  analysisBangla: string;
  analysisTask: string;
  analysisNotes: string;
  analysisSteps: string[];

  // Slide 4: শ্রেণিকক্ষ সংলাপ ও সহানুভূতি চর্চা
  dialogueSubtitle: string;
  dialogueLines: string[];
  dialogueBangla: string;
  dialogue: SlideDialogueList;
  dialogueNotes: string;

  // Slide 5: নৈতিক আচরণ যাচাই ও বাছাই খেলা
  sortSubtitle: string;
  sortIntroLine: string;
  sortBangla: string;
  sortingGame: SlideSortingGame;
  sortNotes: string;

  // Slide 6: নৈতিক মূল্যবোধ ও বাস্তব জীবনে করণীয়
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

  // ২০ নম্বরের ওয়ার্কশিট (MCQ ৫ + শূন্যস্থান ৫ + ডিরেঞ্জড মিলকরণ ৫ + সংক্ষিপ্ত প্রশ্ন ২×২.৫=৫)
  mcq: { q: string; options: string[]; answer: string }[];
  fillInTheBlanks: string[];
  matching: { a: string; b: string }[];
  shortQuestions: string[];
}

export function buildClass5ReligionDeck(
  input: Class5ReligionDeckInput
): SlideDeck {
  const accent = input.themeAccent || "from-emerald-600 to-teal-700";

  return {
    id: input.id,
    grade: "Class 5 (৫ম শ্রেণি)",
    subject: input.subject,
    unit: input.unit,
    lesson: input.lesson,
    topic: input.topic,
    category: "religion",
    thumbnailEmoji: input.thumbnailEmoji,
    totalSlides: 7,
    slides: [
      {
        id: 1,
        title: `${input.lesson} — পাঠ পরিচিতি ও নৈতিক বার্তা`,
        subtitle: input.subtitle1,
        phase: "১. পাঠ পরিচিতি ও মূল উদ্দেশ্য (Orientation)",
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
        title: "মূল শিক্ষা, আদর্শ ও গুরুত্বপূর্ণ পরিভাষা",
        subtitle: input.conceptSubtitle,
        phase: "২. মূল পাঠ ও শব্দভান্ডার (Concepts)",
        duration: "৭ মিনিট",
        themeColor: "from-teal-600 to-cyan-700",
        imageEmoji: "📖 ✨ 💡",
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
        title: "আদর্শ জীবন, ঐতিহ্য ও প্রামাণ্য বিশ্লেষণ",
        subtitle: input.analysisSubtitle,
        phase: "৩. গভীর বিশ্লেষণ ও আদর্শ দৃষ্টান্ত (Explore)",
        duration: "৬ মিনিট",
        themeColor: "from-amber-600 to-orange-700",
        imageEmoji: "📜 🔍 🌟",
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
        title: "সহানুভূতি, সম্প্রীতি ও শ্রেণিকক্ষ সংলাপ",
        subtitle: input.dialogueSubtitle,
        phase: "৪. কথোপকথন ও মানবিক গুণাবলি (Dialogue)",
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
          "ধাপ ১: শিক্ষার্থীদের সংলাপটি অভিনয় করে পড়তে বলুন এবং নৈতিক শিক্ষাটি ব্যাখ্যা করতে দিন।",
        ],
      },
      {
        id: 5,
        title: "সদাচরণ যাচাই ও বাছাই খেলা",
        subtitle: input.sortSubtitle,
        phase: "৫. শ্রেণিবিন্যাস ও বাছাই খেলা (Classify)",
        duration: "৫ মিনিট",
        themeColor: "from-sky-600 to-indigo-700",
        imageEmoji: "🗂️ 🎯 🏆",
        sceneType: "activity",
        content: {
          englishText: [input.sortIntroLine],
          banglaExplanation: input.sortBangla,
          sortingGame: input.sortingGame,
        },
        teacherNotes: input.sortNotes,
        quickTeachingSteps: [
          "ধাপ ১: প্রতিটি উপাদান সঠিক ঝুড়িতে বসানোর নৈতিক যুক্তি ব্যাখ্যা করতে বলুন।",
        ],
      },
      {
        id: 6,
        title: "দৈনন্দিন জীবনে নৈতিক অনুশীলন ও করণীয়",
        subtitle: input.debateSubtitle,
        phase: "৬. মূল্যবোধ ও বাস্তব প্রয়োগ (Action)",
        duration: "৪ মিনিট",
        themeColor: "from-rose-600 to-amber-700",
        imageEmoji: "🕊️ 🤝 🌱",
        sceneType: "activity",
        hasVisualStage: true,
        content: {
          englishText: input.debateLines,
          banglaExplanation: input.debateBangla,
          debatePrompt: input.debatePrompt,
        },
        teacherNotes: input.debateNotes,
        quickTeachingSteps: [
          "ধাপ ১: পরিবার, বিদ্যালয় ও সমাজে আমরা কীভাবে এই শিক্ষা কাজে লাগাব তা জিজ্ঞাসা করুন।",
        ],
      },
      {
        id: 7,
        title: `${input.lesson} — মূল্যায়ন কুইজ ও ওয়ার্কশিট`,
        subtitle: input.quizSubtitle,
        phase: "৭. মূল্যায়ন ও অনুশীলনী যাচাই (Evaluate)",
        duration: "৪ মিনিট",
        themeColor: "from-slate-700 to-emerald-900",
        imageEmoji: "🏆 ✅ 📖",
        sceneType: "activity",
        hasVisualStage: true,
        content: {
          englishText: [
            `অভিনন্দন! ‘${input.lesson}’ অধ্যায়ের মূল পাঠ, আদর্শ আলোচনা ও অনুশীলন সম্পন্ন হয়েছে।`,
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
      subject: input.subject,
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
