import type {
  SlideDeck,
  SlideDebatePrompt,
  SlideItem,
  SyllableWord,
} from "./slidesTypes";

type SlideDialogueList = NonNullable<SlideItem["content"]["dialogue"]>;
type SlideSortingGame = NonNullable<SlideItem["content"]["sortingGame"]>;

export interface Class5ScienceDeckInput {
  id: string;
  unit: string;
  lesson: string;
  topic: string;
  thumbnailEmoji: string;
  themeAccent?: string;

  // Slide 1: কৌতূহল উদ্দীপন ও অধ্যায় পরিচিতি
  subtitle1: string;
  introLines: string[];
  introBangla: string;
  introTask: string;
  introNotes: string;
  introSteps: string[];

  // Slide 2: মূল বৈজ্ঞানিক ধারণা ও শব্দভান্ডার
  conceptSubtitle: string;
  conceptLines: string[];
  conceptBangla: string;
  vocabulary: SyllableWord[];
  conceptNotes: string;
  conceptSteps: string[];

  // Slide 3: পরীক্ষণ, কারণ-ফলাফল ও বাস্তব উদাহরণ
  experimentSubtitle: string;
  experimentLines: string[];
  experimentBangla: string;
  experimentTask: string;
  experimentNotes: string;
  experimentSteps: string[];

  // Slide 4: শ্রেণিকক্ষ অনুসন্ধান ও সংলাপ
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

  // Slide 6: যুক্তি, বিজ্ঞান-সমাজ ও বাস্তব প্রয়োগ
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

export function buildClass5ScienceDeck(input: Class5ScienceDeckInput): SlideDeck {
  const accent = input.themeAccent || "from-sky-600 to-teal-700";

  return {
    id: input.id,
    grade: "Class 5 (৫ম শ্রেণি)",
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
        title: `${input.lesson} — পাঠ পরিচিতি ও কৌতূহল`,
        subtitle: input.subtitle1,
        phase: "১. কৌতূহল উদ্দীপন ও পূর্বজ্ঞান (Engage)",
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
        title: "বৈজ্ঞানিক ধারণা, ব্যাখ্যা ও মূল পরিভাষা",
        subtitle: input.conceptSubtitle,
        phase: "২. অনুসন্ধান ও মূল ধারণা (Explore & Explain)",
        duration: "৭ মিনিট",
        themeColor: "from-emerald-600 to-teal-700",
        imageEmoji: "🔬 📖 💡",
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
        title: "পরীক্ষণ, তুলনা ও কার্যকারণ বিশ্লেষণ",
        subtitle: input.experimentSubtitle,
        phase: "৩. পরীক্ষণ ও যুক্তিনির্ভর বিশ্লেষণ (Experiment)",
        duration: "৬ মিনিট",
        themeColor: "from-amber-600 to-orange-700",
        imageEmoji: "🧪 🔍 📊",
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
        title: "কৌতূহলী প্রশ্নোত্তর ও শ্রেণিকক্ষ সংলাপ",
        subtitle: input.dialogueSubtitle,
        phase: "৪. বৈজ্ঞানিক আলোচনা ও সংলাপ (Dialogue)",
        duration: "৫ মিনিট",
        themeColor: "from-violet-600 to-indigo-700",
        imageEmoji: "👩‍🔬 💬 👧",
        sceneType: "dialogue",
        hasVisualStage: true,
        content: {
          englishText: input.dialogueLines,
          banglaExplanation: input.dialogueBangla,
          dialogue: input.dialogue,
        },
        teacherNotes: input.dialogueNotes,
        quickTeachingSteps: [
          "ধাপ ১: শিক্ষার্থীদের জুটিতে সংলাপটি পড়ে মূল বৈজ্ঞানিক কারণটি নিজের ভাষায় বলতে দিন।",
        ],
      },
      {
        id: 5,
        title: "বৈজ্ঞানিক শ্রেণিবিন্যাস ও বাছাই খেলা",
        subtitle: input.sortSubtitle,
        phase: "৫. হাতে-কলমে বাছাই খেলা (Classify)",
        duration: "৫ মিনিট",
        themeColor: "from-teal-600 to-cyan-700",
        imageEmoji: "🗂️ 🧩 🏆",
        sceneType: "activity",
        content: {
          englishText: [input.sortIntroLine],
          banglaExplanation: input.sortBangla,
          sortingGame: input.sortingGame,
        },
        teacherNotes: input.sortNotes,
        quickTeachingSteps: [
          "ধাপ ১: প্রতিটি বৈজ্ঞানিক উদাহরণ সঠিক দলে বসানোর পেছনের যুক্তিটি জিজ্ঞাসা করুন।",
        ],
      },
      {
        id: 6,
        title: "দৈনন্দিন জীবনে বিজ্ঞান ও আমাদের করণীয়",
        subtitle: input.debateSubtitle,
        phase: "৬. বাস্তব প্রয়োগ ও সিদ্ধান্ত গ্রহণ (Apply)",
        duration: "৪ মিনিট",
        themeColor: "from-rose-600 to-amber-700",
        imageEmoji: "🌍 🤝 💡",
        sceneType: "activity",
        hasVisualStage: true,
        content: {
          englishText: input.debateLines,
          banglaExplanation: input.debateBangla,
          debatePrompt: input.debatePrompt,
        },
        teacherNotes: input.debateNotes,
        quickTeachingSteps: [
          "ধাপ ১: অর্জিত বৈজ্ঞানিক জ্ঞান আমাদের পরিবার ও বিদ্যালয়ে কীভাবে কাজে লাগবে তা আলোচনা করুন।",
        ],
      },
      {
        id: 7,
        title: `${input.lesson} — মূল্যায়ন কুইজ ও ওয়ার্কশিট`,
        subtitle: input.quizSubtitle,
        phase: "৭. মূল্যায়ন ও অনুশীলনী যাচাই (Evaluate)",
        duration: "৪ মিনিট",
        themeColor: "from-slate-700 to-sky-900",
        imageEmoji: "🏆 🧪 ✅",
        sceneType: "activity",
        hasVisualStage: true,
        content: {
          englishText: [
            `চমৎকার! ‘${input.lesson}’ অধ্যায়ের মূল ধারণা, পরীক্ষণ ও অনুশীলনী সম্পন্ন হয়েছে।`,
          ],
          banglaExplanation:
            "কুইজটির সঠিক উত্তর বাছাই করো এবং ২০ নম্বরের প্রিন্টেবল ওয়ার্কশিটটি সমাধান করো।",
          quiz: input.quiz,
        },
        teacherNotes: input.quizNotes,
        quickTeachingSteps: [
          "ধাপ ১: কুইজ যাচাইয়ের পর প্রিন্টেবল ওয়ার্কশিটটি শিক্ষার্থীদের সমাধান করতে দিন।",
        ],
      },
    ],
    worksheetCompanion: {
      schoolHeader: "প্রাথমিক পাঠশালা মডেল সরকারি প্রাথমিক বিদ্যালয়",
      examTitle: `অধ্যায়ভিত্তিক বিজ্ঞান ওয়ার্কশিট — ${input.lesson} (NCTB ২০২৬)`,
      classGrade: "Class 5 (৫ম শ্রেণি)",
      subject: "প্রাথমিক বিজ্ঞান",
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
          instruction: "বৈজ্ঞানিক তথ্যের আলোকে শূন্যস্থান পূরণ করো:",
          content: input.fillInTheBlanks,
        },
        {
          type: "matching",
          title: "গ বিভাগ: বাম পাশের সাথে ডান পাশের সঠিক মিল করো (৫ নম্বর)",
          instruction: "সঠিক বৈজ্ঞানিক জোড়া মেলাও:",
          content: input.matching,
        },
        {
          type: "shortQuestions",
          title: "ঘ বিভাগ: সংক্ষিপ্ত ও কাঠামোবদ্ধ প্রশ্নোত্তর (৫ নম্বর)",
          instruction: "সঠিক ও স্পষ্ট ভাষায় উত্তর লেখো:",
          content: input.shortQuestions,
        },
      ],
    },
  };
}
