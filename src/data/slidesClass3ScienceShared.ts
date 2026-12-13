import type {
  SlideDeck,
  SlideDebatePrompt,
  SlideItem,
  SyllableWord,
} from "./slidesTypes";

type SlideDialogueList = NonNullable<SlideItem["content"]["dialogue"]>;
type SlideSortingGame = NonNullable<SlideItem["content"]["sortingGame"]>;

export interface Class3ScienceDeckInput {
  id: string;
  unit: string;
  lesson: string;
  topic: string;
  thumbnailEmoji: string;
  themeAccent?: string;

  // Slide 1: বিজ্ঞান জগতে প্রবেশ ও মূল প্রশ্ন
  subtitle1: string;
  introLines: string[];
  introBangla: string;
  introTask: string;
  introNotes: string;
  introSteps: string[];

  // Slide 2: মূল ধারণা ও বৈজ্ঞানিক শব্দকোষ
  conceptSubtitle: string;
  conceptLines: string[];
  conceptBangla: string;
  vocabulary: SyllableWord[];
  conceptNotes: string;
  conceptSteps: string[];

  // Slide 3: হাতে-কলমে পর্যবেক্ষণ ও পরীক্ষা
  experimentSubtitle: string;
  experimentLines: string[];
  experimentBangla: string;
  experimentTask: string;
  experimentNotes: string;
  experimentSteps: string[];

  // Slide 4: চরিত্র সংলাপ ও যুক্তি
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

  // Slide 6: দৈনন্দিন জীবনে বিজ্ঞান ও সচেতনতা
  debateSubtitle: string;
  debateLines: string[];
  debateBangla: string;
  debatePrompt: SlideDebatePrompt;
  debateNotes: string;

  // Slide 7: শ্রেণি কুইজ ও ২০ নম্বরের ওয়ার্কশিট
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

export function buildClass3ScienceDeck(
  input: Class3ScienceDeckInput
): SlideDeck {
  const accent = input.themeAccent || "cyan";

  return {
    id: input.id,
    grade: "Class 3 (৩য় শ্রেণি)",
    subject: "প্রাথমিক বিজ্ঞান",
    unit: input.unit,
    lesson: input.lesson,
    topic: input.topic,
    category: "science",
    thumbnailEmoji: input.thumbnailEmoji,
    totalSlides: 7,
    slides: [
      {
        id: 1,
        title: input.lesson,
        subtitle: input.subtitle1,
        phase: "১. বিজ্ঞান জগতে প্রবেশ ও মূল প্রশ্ন",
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
        title: "মূল ধারণা ও বৈজ্ঞানিক শব্দকোষ",
        subtitle: input.conceptSubtitle,
        phase: "২. পাঠ আলোচনা ও শব্দকোষ",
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
        title: "হাতে-কলমে পর্যবেক্ষণ ও পরীক্ষা",
        subtitle: input.experimentSubtitle,
        phase: "৩. বৈজ্ঞানিক অনুসন্ধান ও কাজ",
        duration: "৮ মিনিট",
        themeColor: accent,
        imageEmoji: "🔬",
        sceneType: "grammar",
        hasVisualStage: true,
        content: {
          englishText: input.experimentLines,
          banglaExplanation: input.experimentBangla,
          activityTask: input.experimentTask,
        },
        teacherNotes: input.experimentNotes,
        quickTeachingSteps: input.experimentSteps,
      },
      {
        id: 4,
        title: "রেজা ও হিয়ার বিজ্ঞান আলোচনা",
        subtitle: input.dialogueSubtitle,
        phase: "৪. পাঠ্যবইয়ের সংলাপ ও ভাব-বিনিময়",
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
          "দুজন শিক্ষার্থীকে রেজা ও হিয়ার ভূমিকায় সংলাপটি পড়ে কারণ ও ফলাফল বলতে দিন।",
        ],
      },
      {
        id: 5,
        title: "তথ্য বাছাই ও শ্রেণিবিন্যাস খেলা",
        subtitle: input.sortSubtitle,
        phase: "৫. যাচাই ও বাছাই অনুশীলন",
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
          "প্রতিটি কার্ড নির্দিষ্ট দলে রাখার কারণ শিক্ষার্থীর মুখ থেকে শুনুন।",
        ],
      },
      {
        id: 6,
        title: "দৈনন্দিন জীবনে বিজ্ঞান ও যুক্তি",
        subtitle: input.debateSubtitle,
        phase: "৬. যুক্তি, সচেতনতা ও প্রয়োগ",
        duration: "৬ মিনিট",
        themeColor: accent,
        imageEmoji: "💡",
        sceneType: "dialogue",
        hasVisualStage: true,
        content: {
          englishText: input.debateLines,
          banglaExplanation: input.debateBangla,
          debatePrompt: input.debatePrompt,
        },
        teacherNotes: input.debateNotes,
        quickTeachingSteps: [
          "বাস্তব পরিবেশ ও বাড়ির কাজের উদাহরণ দিয়ে শিক্ষার্থীদের মতামত যাচাই করুন।",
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
            `‘${input.lesson}’ অধ্যায়ের পাঠ, পরীক্ষা ও অনুশীলন সম্পন্ন হয়েছে।`,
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
      subject: "প্রাথমিক বিজ্ঞান (NCTB ২০২৬)",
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
          instruction: "সঠিক শব্দ দিয়ে শূন্যস্থান পূরণ করো",
          content: input.fillInTheBlanks,
        },
        {
          type: "matching",
          title: "গ বিভাগ: বাম পাশের সাথে ডান পাশের মিল করো (৫ × ১ = ৫ নম্বর)",
          instruction: "বাম অংশের বক্তব্যের সাথে ডান অংশের সঠিক তথ্য মিলিয়ে লেখো",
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
