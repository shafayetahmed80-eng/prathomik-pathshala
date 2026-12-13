import type {
  SlideDeck,
  SlideDebatePrompt,
  SlideItem,
  SyllableWord,
} from "./slidesTypes";

type SlideDialogueList = NonNullable<SlideItem["content"]["dialogue"]>;
type SlideSortingGame = NonNullable<SlideItem["content"]["sortingGame"]>;

export interface Class3MathDeckInput {
  id: string;
  unit: string;
  lesson: string;
  topic: string;
  thumbnailEmoji: string;
  strandLabel: string;
  themeAccent?: string;

  // Slide 1: ধারণা সূচনা
  subtitle1: string;
  introLines: string[];
  introBangla: string;
  introTask: string;
  introNotes: string;
  introSteps: string[];

  // Slide 2: মূল সূত্র ও শব্দভান্ডার
  conceptSubtitle: string;
  conceptLines: string[];
  conceptBangla: string;
  vocabulary: SyllableWord[];
  conceptNotes: string;
  conceptSteps: string[];

  // Slide 3: হিসাবের কৌশল ও চরিত্র সংলাপ
  dialogueSubtitle: string;
  dialogueLines: string[];
  dialogueBangla: string;
  dialogue: SlideDialogueList;
  dialogueNotes: string;

  // Slide 4: ধাপে ধাপে সমস্যার সমাধান
  practiceSubtitle: string;
  practiceLines: string[];
  practiceBangla: string;
  practiceNotes: string;
  practiceSteps: string[];

  // Slide 5: শ্রেণিবিন্যাস ও মিলকরণ খেলা
  sortSubtitle: string;
  sortIntroLine: string;
  sortBangla: string;
  sortingGame: SlideSortingGame;
  sortNotes: string;

  // Slide 6: যুক্তি ও বাস্তব ব্যবহার
  debateSubtitle: string;
  debateLines: string[];
  debateBangla: string;
  debatePrompt: SlideDebatePrompt;
  debateNotes: string;

  // Slide 7: শ্রেণি কুইজ ও ওয়ার্কশিট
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

export function buildClass3MathDeck(input: Class3MathDeckInput): SlideDeck {
  const accent = input.themeAccent || "amber";

  return {
    id: input.id,
    grade: "Class 3 (৩য় শ্রেণি)",
    subject: "প্রাথমিক গণিত",
    unit: input.unit,
    lesson: input.lesson,
    topic: input.topic,
    category: "math",
    thumbnailEmoji: input.thumbnailEmoji,
    totalSlides: 7,
    slides: [
      {
        id: 1,
        title: input.lesson,
        subtitle: input.subtitle1,
        phase: `১. ধারণা সূচনা (${input.strandLabel})`,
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
        title: "মূল নিয়ম, সূত্র ও গাণিতিক শব্দ",
        subtitle: input.conceptSubtitle,
        phase: "২. সূত্র ও ধারণা বিশ্লেষণ",
        duration: "৮ মিনিট",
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
        title: "রাফি, তুলি ও টিয়ার গাণিতিক যুক্তি",
        subtitle: input.dialogueSubtitle,
        phase: "৩. পাঠ্যবইয়ের কৌশল ও সংলাপ",
        duration: "৭ মিনিট",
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
          "দুজন শিক্ষার্থীকে রাফি ও তুলির ভূমিকায় সংলাপ পড়ে সমাধানের পথ বলতে দিন।",
        ],
      },
      {
        id: 4,
        title: "ধাপে ধাপে সমস্যা সমাধান (নিজে করি)",
        subtitle: input.practiceSubtitle,
        phase: "৪. অনুশীলন ও সমস্যার সমাধান",
        duration: "৯ মিনিট",
        themeColor: accent,
        imageEmoji: "✏️",
        sceneType: "grammar",
        hasVisualStage: true,
        content: {
          englishText: input.practiceLines,
          banglaExplanation: input.practiceBangla,
        },
        teacherNotes: input.practiceNotes,
        quickTeachingSteps: input.practiceSteps,
      },
      {
        id: 5,
        title: "গাণিতিক শ্রেণিবিন্যাস খেলা",
        subtitle: input.sortSubtitle,
        phase: "৫. যাচাই ও বাছাই অনুশীলন",
        duration: "৬ মিনিট",
        themeColor: accent,
        imageEmoji: "🗂️",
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
        title: "বাস্তব জীবনে গণিত ও দলীয় আলোচনা",
        subtitle: input.debateSubtitle,
        phase: "৬. যুক্তি ও প্রয়োগ দক্ষতা",
        duration: "৫ মিনিট",
        themeColor: accent,
        imageEmoji: "🧠",
        sceneType: "dialogue",
        hasVisualStage: true,
        content: {
          englishText: input.debateLines,
          banglaExplanation: input.debateBangla,
          debatePrompt: input.debatePrompt,
        },
        teacherNotes: input.debateNotes,
        quickTeachingSteps: [
          "বাজার, সময় বা বিদ্যালয়ের বাস্তব উদাহরণ নিয়ে শিক্ষার্থীদের বলতে দিন।",
        ],
      },
      {
        id: 7,
        title: "অধ্যায় মূল্যায়ন ও মানসাঙ্ক কুইজ",
        subtitle: input.quizSubtitle,
        phase: "৭. মূল্যায়ন ও ২০ নম্বরের ওয়ার্কশিট",
        duration: "৬ মিনিট",
        themeColor: accent,
        imageEmoji: "📝",
        sceneType: "activity",
        hasVisualStage: true,
        content: {
          englishText: [
            "আজকের অধ্যায়ের মূল সূত্র ও হিসাবগুলো কুইজে যাচাই করি।",
          ],
          banglaExplanation:
            "সঠিক উত্তর বাছাই করার পর ২০ নম্বরের প্রিন্টযোগ্য ওয়ার্কশিট খাতায় সম্পন্ন করো।",
          quiz: input.quiz,
        },
        teacherNotes: input.quizNotes,
        quickTeachingSteps: [
          "কুইজ শেষে ওয়ার্কশিট প্রিন্ট বা বোর্ডে দেখিয়ে অনুশীলন করান।",
        ],
      },
    ],
    worksheetCompanion: {
      schoolHeader: "প্রাথমিক বিদ্যালয় — শ্রেণি অনুশীলন ও মূল্যায়ন পত্র",
      examTitle: `মূল্যায়ন ওয়ার্কশিট — ${input.lesson}`,
      classGrade: "Class 3 (৩য় শ্রেণি)",
      subject: "প্রাথমিক গণিত (NCTB ২০২৬)",
      time: "৩০ মিনিট",
      marks: 20,
      sections: [
        {
          type: "mcq",
          title: "ক বিভাগ: সঠিক উত্তরটি খাতায় লেখো (৫ × ১ = ৫ নম্বর)",
          instruction: "সঠিক উত্তরের পাশে টিক দাও বা খাতায় লেখো",
          content: input.mcq,
        },
        {
          type: "fillInTheBlanks",
          title: "খ বিভাগ: খালিঘর পূরণ করো (৫ × ১ = ৫ নম্বর)",
          instruction: "পাঠ্যবইয়ের হিসাব অনুযায়ী উপযুক্ত সংখ্যা বা শব্দ বসাও",
          content: input.fillInTheBlanks,
        },
        {
          type: "matching",
          title: "গ বিভাগ: বাম পাশের সাথে ডান পাশের মিল করো (৫ × ১ = ৫ নম্বর)",
          instruction: "হিসাব বা ধারণার সাথে সঠিক উত্তরটি মিলিয়ে লেখো",
          content: input.matching,
        },
        {
          type: "shortQuestions",
          title: "ঘ বিভাগ: সমাধান ও সংক্ষিপ্ত প্রশ্নোত্তর (২ × ২.৫ = ৫ নম্বর)",
          instruction: "ধাপ অনুসরণ করে পরিষ্কারভাবে সমাধান লেখো",
          content: input.shortQuestions,
        },
      ],
    },
  };
}
