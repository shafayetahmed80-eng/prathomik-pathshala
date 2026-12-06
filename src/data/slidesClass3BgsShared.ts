import type {
  SlideDeck,
  SlideDebatePrompt,
  SlideItem,
  SyllableWord,
} from "./slidesTypes";

type SlideDialogueList = NonNullable<SlideItem["content"]["dialogue"]>;
type SlideSortingGame = NonNullable<SlideItem["content"]["sortingGame"]>;

export interface Class3BgsDeckInput {
  id: string;
  unit: string;
  lesson: string;
  topic: string;
  thumbnailEmoji: string;
  themeAccent?: string;

  // Slide 1: সামাজিক ও নাগরিক প্রেক্ষাপট
  subtitle1: string;
  introLines: string[];
  introBangla: string;
  introTask: string;
  introNotes: string;
  introSteps: string[];

  // Slide 2: মূল তথ্য ও শব্দভাণ্ডার
  conceptSubtitle: string;
  conceptLines: string[];
  conceptBangla: string;
  vocabulary: SyllableWord[];
  conceptNotes: string;
  conceptSteps: string[];

  // Slide 3: কারণ–ফলাফল ও বাস্তব অনুশীলন
  analysisSubtitle: string;
  analysisLines: string[];
  analysisBangla: string;
  analysisTask: string;
  analysisNotes: string;
  analysisSteps: string[];

  // Slide 4: চরিত্র সংলাপ ও অভিজ্ঞতা বিনিময়
  dialogueSubtitle: string;
  dialogueLines: string[];
  dialogueBangla: string;
  dialogue: SlideDialogueList;
  dialogueNotes: string;

  // Slide 5: শ্রেণিবিন্যাস খেলা
  sortSubtitle: string;
  sortIntroLine: string;
  sortBangla: string;
  sortingGame: SlideSortingGame;
  sortNotes: string;

  // Slide 6: সুনাগরিক সিদ্ধান্ত ও আলোচনা
  debateSubtitle: string;
  debateLines: string[];
  debateBangla: string;
  debatePrompt: SlideDebatePrompt;
  debateNotes: string;

  // Slide 7: অধ্যায় মূল্যায়ন কুইজ ও ২০ নম্বরের ওয়ার্কশিট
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

export function buildClass3BgsDeck(input: Class3BgsDeckInput): SlideDeck {
  const accent = input.themeAccent || "teal";

  return {
    id: input.id,
    grade: "Class 3 (৩য় শ্রেণি)",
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
        title: input.lesson,
        subtitle: input.subtitle1,
        phase: "১. সামাজিক ও নাগরিক প্রেক্ষাপট",
        duration: "৬ মিনিট",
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
        title: "মূল তথ্য, ঐতিহ্য ও শব্দভাণ্ডার",
        subtitle: input.conceptSubtitle,
        phase: "২. পাঠ বিশ্লেষণ ও শব্দভাণ্ডার",
        duration: "৭ মিনিট",
        themeColor: accent,
        imageEmoji: "📘",
        sceneType: "activity",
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
        title: "কারণ–ফলাফল ও বাস্তব অনুশীলন",
        subtitle: input.analysisSubtitle,
        phase: "৩. গভীর বিশ্লেষণ ও পর্যবেক্ষণ",
        duration: "৮ মিনিট",
        themeColor: accent,
        imageEmoji: "🧭",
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
        title: "সহপাঠীদের সংলাপ ও অভিজ্ঞতা বিনিময়",
        subtitle: input.dialogueSubtitle,
        phase: "৪. পাঠ্যবইয়ের সংলাপ ও মূল্যবোধ",
        duration: "৬ মিনিট",
        themeColor: accent,
        imageEmoji: "💬",
        sceneType: "dialogue",
        hasVisualStage: true,
        content: {
          englishText: input.dialogueLines,
          banglaExplanation: input.dialogueBangla,
          dialogue: input.dialogue,
        },
        teacherNotes: input.dialogueNotes,
        quickTeachingSteps: [
          "দুজন শিক্ষার্থীকে চরিত্র অনুযায়ী সংলাপটি পড়ে মূল বক্তব্য নিজের ভাষায় বলতে দিন।",
        ],
      },
      {
        id: 5,
        title: "তথ্য বাছাই ও শ্রেণিবিন্যাস অনুশীলন",
        subtitle: input.sortSubtitle,
        phase: "৫. যাচাই ও বাছাই খেলা",
        duration: "৬ মিনিট",
        themeColor: accent,
        imageEmoji: "🧩",
        sceneType: "activity",
        hasVisualStage: true,
        content: {
          englishText: [input.sortIntroLine],
          banglaExplanation: input.sortBangla,
          sortingGame: input.sortingGame,
        },
        teacherNotes: input.sortNotes,
        quickTeachingSteps: [
          "প্রতিটি কার্ড বেছে নেওয়ার কারণ শিক্ষার্থীর মুখ থেকে শুনুন।",
        ],
      },
      {
        id: 6,
        title: "সুনাগরিক সিদ্ধান্ত ও দলীয় আলোচনা",
        subtitle: input.debateSubtitle,
        phase: "৬. নৈতিকতা, যুক্তি ও করণীয়",
        duration: "৬ মিনিট",
        themeColor: accent,
        imageEmoji: "🤝",
        sceneType: "dialogue",
        hasVisualStage: true,
        content: {
          englishText: input.debateLines,
          banglaExplanation: input.debateBangla,
          debatePrompt: input.debatePrompt,
        },
        teacherNotes: input.debateNotes,
        quickTeachingSteps: [
          "পরিবার, বিদ্যালয় ও সমাজের উদাহরণ দিয়ে সঠিক আচরণ বেছে নেওয়ার যুক্তি শুনুন।",
        ],
      },
      {
        id: 7,
        title: "অধ্যায় মূল্যায়ন কুইজ ও ওয়ার্কশিট",
        subtitle: input.quizSubtitle,
        phase: "৭. মূল্যায়ন ও ২০ নম্বরের ওয়ার্কশিট",
        duration: "৬ মিনিট",
        themeColor: accent,
        imageEmoji: "📝",
        sceneType: "activity",
        hasVisualStage: true,
        content: {
          englishText: [
            `‘${input.lesson}’ অধ্যায়ের পাঠ, মানচিত্র ও নাগরিক ধারণা অনুশীলন সম্পন্ন হয়েছে।`,
          ],
          banglaExplanation:
            "সঠিক উত্তরটি বেছে নিয়ে ২০ নম্বরের প্রিন্টযোগ্য অনুশীলন ওয়ার্কশিট খাতায় সম্পন্ন করো।",
          quiz: input.quiz,
        },
        teacherNotes: input.quizNotes,
        quickTeachingSteps: [
          "শ্রেণিতে কুইজটি যাচাই করে ওয়ার্কশিটের ক–ঘ বিভাগ খাতায় লেখার নির্দেশনা দিন।",
        ],
      },
    ],
    worksheetCompanion: {
      schoolHeader: "প্রাথমিক বিদ্যালয় — শ্রেণি অনুশীলন ও মূল্যায়ন পত্র",
      examTitle: `মূল্যায়ন ওয়ার্কশিট — ${input.lesson}`,
      classGrade: "Class 3 (৩য় শ্রেণি)",
      subject: "বাংলাদেশ ও বিশ্বপরিচয় (NCTB ২০২৬)",
      time: "৩০ মিনিট",
      marks: 20,
      sections: [
        {
          type: "mcq",
          title: "ক বিভাগ: সঠিক উত্তরটি খাতায় লেখো (৫ × ১ = ৫ নম্বর)",
          instruction: "পাঠ্যবই অনুযায়ী সঠিক উত্তরটি বাছাই করে লেখো",
          content: input.mcq,
        },
        {
          type: "fillInTheBlanks",
          title: "খ বিভাগ: শূন্যস্থান পূরণ করো (৫ × ১ = ৫ নম্বর)",
          instruction: "সঠিক শব্দ বা তথ্য দিয়ে শূন্যস্থান পূরণ করো",
          content: input.fillInTheBlanks,
        },
        {
          type: "matching",
          title: "গ বিভাগ: বাম পাশের সাথে ডান পাশের মিল করো (৫ × ১ = ৫ নম্বর)",
          instruction: "বাম অংশের সাথে ডান অংশের সঠিক তথ্য মিলিয়ে লেখো",
          content: input.matching,
        },
        {
          type: "shortQuestions",
          title: "ঘ বিভাগ: সংক্ষিপ্ত প্রশ্নোত্তর (২ × ২.৫ = ৫ নম্বর)",
          instruction: "পাঠ্যবইয়ের তথ্যের আলোকে সংক্ষেপে উত্তর লেখো",
          content: input.shortQuestions,
        },
      ],
    },
  };
}
