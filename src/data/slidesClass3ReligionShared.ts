import type {
  SlideDeck,
  SlideDebatePrompt,
  SlideItem,
  SortingItem,
  SyllableWord,
} from "./slidesTypes";

type SlideDialogueList = NonNullable<SlideItem["content"]["dialogue"]>;
type SlideSortingGame = NonNullable<SlideItem["content"]["sortingGame"]>;

export interface CompactDialogueLine {
  speaker: string;
  text: string;
  team?: string;
  avatar?: string;
}

export interface CompactSortingCategory {
  id: string;
  label: string;
  icon: string;
  theme?: string;
}

export interface CompactSortingGame {
  instruction?: string;
  categories?: {
    cat1: CompactSortingCategory;
    cat2: CompactSortingCategory;
  };
  cat1?: CompactSortingCategory;
  cat2?: CompactSortingCategory;
  items: SortingItem[];
}

export type CompactDebatePrompt =
  | SlideDebatePrompt
  | {
      title?: string;
      question: string;
      sideA: { title: string; points: string[] };
      sideB: { title: string; points: string[] };
      teacherTip?: string;
    };

export type Class3ReligionSubjectName =
  | "ইসলাম ও নৈতিক শিক্ষা"
  | "হিন্দুধর্ম ও নৈতিক শিক্ষা"
  | "বৌদ্ধধর্ম ও নৈতিক শিক্ষা"
  | "খ্রিষ্টধর্ম ও নৈতিক শিক্ষা";

export interface Class3ReligionDeckInput {
  id: string;
  subject: Class3ReligionSubjectName;
  unit: string;
  lesson: string;
  topic: string;
  thumbnailEmoji: string;
  themeAccent?: string;

  // Slide 1: পাঠ পরিচিতি ও মূল নৈতিক বার্তা
  subtitle1: string;
  introLines: string[];
  introBangla: string;
  introTask: string;
  introNotes: string;
  introSteps: string[];

  // Slide 2: মূল শিক্ষা, আদর্শ ও শব্দভান্ডার
  conceptSubtitle: string;
  conceptLines: string[];
  conceptBangla: string;
  vocabulary: SyllableWord[];
  conceptNotes: string;
  conceptSteps: string[];

  // Slide 3: আদর্শ জীবন, ঐতিহ্য ও প্রামাণ্য বিশ্লেষণ
  analysisSubtitle: string;
  analysisLines: string[];
  analysisBangla: string;
  analysisTask: string;
  analysisNotes: string;
  analysisSteps: string[];

  // Slide 4: শ্রেণিকক্ষ সংলাপ ও মানবিক মূল্যবোধ
  dialogueSubtitle: string;
  dialogueLines: string[];
  dialogueBangla: string;
  dialogue: CompactDialogueLine[];
  dialogueNotes: string;

  // Slide 5: সদাচরণ বাছাই খেলা
  sortSubtitle: string;
  sortIntroLine: string;
  sortBangla: string;
  sortingGame: CompactSortingGame;
  sortNotes: string;

  // Slide 6: দৈনন্দিন জীবনে নৈতিক অনুশীলন
  debateSubtitle: string;
  debateLines: string[];
  debateBangla: string;
  debatePrompt: CompactDebatePrompt;
  debateNotes: string;

  // Slide 7: মূল্যায়ন কুইজ ও ওয়ার্কশিট
  quizSubtitle: string;
  quiz: {
    question: string;
    options: string[];
    answer: string;
    hint: string;
  };
  quizNotes: string;

  // ২০ নম্বরের ওয়ার্কশিট (g বিভাগে বাম-ডান মিল অবশ্যই প্রাক-বিন্যস্ত)
  mcq: { q: string; options: string[]; answer: string }[];
  fillInTheBlanks: string[];
  matching: { a: string; b: string }[];
  shortQuestions: string[];
}

function normalizeDialogue(lines: CompactDialogueLine[]): SlideDialogueList {
  return lines.map((line, i) => ({
    speaker: line.speaker,
    text: line.text,
    team: line.team ?? (i % 2 === 0 ? "দলীয় ক" : "দলীয় খ"),
    avatar: line.avatar ?? (i % 2 === 0 ? "👦" : "👧"),
  }));
}

function normalizeSorting(
  game: CompactSortingGame,
  fallbackInstruction: string
): SlideSortingGame {
  return {
    instruction: game.instruction || fallbackInstruction,
    categories:
      game.categories ??
      (game.cat1 && game.cat2
        ? { cat1: game.cat1, cat2: game.cat2 }
        : undefined),
    items: game.items,
  };
}

function normalizeDebate(
  prompt: CompactDebatePrompt,
  fallbackTitle: string
): SlideDebatePrompt {
  if ("optionA" in prompt) return prompt;
  return {
    title: prompt.title || fallbackTitle,
    question: prompt.question,
    optionA: {
      label: prompt.sideA.title,
      statLabel: "দিক ক",
      reason: prompt.sideA.points.join(" "),
    },
    optionB: {
      label: prompt.sideB.title,
      statLabel: "দিক খ",
      reason: prompt.sideB.points.join(" "),
    },
    teacherTip: prompt.teacherTip,
  };
}

export function buildClass3ReligionDeck(input: Class3ReligionDeckInput): SlideDeck {
  const accent = input.themeAccent || "emerald";

  return {
    id: input.id,
    grade: "Class 3 (৩য় শ্রেণি)",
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
        phase: "১. পাঠ পরিচিতি ও মূল উদ্দেশ্য",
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
        phase: "২. মূল পাঠ ও শব্দভান্ডার",
        duration: "৭ মিনিট",
        themeColor: "teal",
        imageEmoji: "📖",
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
        phase: "৩. গভীর বিশ্লেষণ ও আদর্শ দৃষ্টান্ত",
        duration: "৬ মিনিট",
        themeColor: "amber",
        imageEmoji: "📜",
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
        phase: "৪. কথোপকথন ও মানবিক গুণাবলি",
        duration: "৫ মিনিট",
        themeColor: "indigo",
        imageEmoji: "🤝",
        sceneType: "dialogue",
        hasVisualStage: true,
        content: {
          englishText: input.dialogueLines,
          banglaExplanation: input.dialogueBangla,
          dialogue: normalizeDialogue(input.dialogue),
        },
        teacherNotes: input.dialogueNotes,
        quickTeachingSteps: [
          "ধাপ ১: শিক্ষার্থীদের সংলাপটি অভিনয় করে পড়তে বলুন এবং মূল নৈতিক শিক্ষা আলোচনা করুন।",
        ],
      },
      {
        id: 5,
        title: "সদাচরণ যাচাই ও বাছাই খেলা",
        subtitle: input.sortSubtitle,
        phase: "৫. শ্রেণিবিন্যাস ও বাছাই খেলা",
        duration: "৫ মিনিট",
        themeColor: "sky",
        imageEmoji: "🗂️",
        sceneType: "activity",
        content: {
          englishText: [input.sortIntroLine],
          banglaExplanation: input.sortBangla,
          sortingGame: normalizeSorting(input.sortingGame, input.sortIntroLine),
        },
        teacherNotes: input.sortNotes,
        quickTeachingSteps: [
          "ধাপ ১: প্রতিটি কাজ সঠিক দলে বসানোর নৈতিক কারণ শিক্ষার্থীদের কাছ থেকে শুনুন।",
        ],
      },
      {
        id: 6,
        title: "দৈনন্দিন জীবনে নৈতিক অনুশীলন ও করণীয়",
        subtitle: input.debateSubtitle,
        phase: "৬. মূল্যবোধ ও বাস্তব প্রয়োগ",
        duration: "৪ মিনিট",
        themeColor: "rose",
        imageEmoji: "🕊️",
        sceneType: "activity",
        hasVisualStage: true,
        content: {
          englishText: input.debateLines,
          banglaExplanation: input.debateBangla,
          debatePrompt: normalizeDebate(input.debatePrompt, input.lesson),
        },
        teacherNotes: input.debateNotes,
        quickTeachingSteps: [
          "ধাপ ১: পরিবার, বিদ্যালয় ও পরিবেশে কীভাবে এই শিক্ষা প্রয়োগ করা যায় তা বলান।",
        ],
      },
      {
        id: 7,
        title: `${input.lesson} — মূল্যায়ন কুইজ ও ওয়ার্কশিট`,
        subtitle: input.quizSubtitle,
        phase: "৭. মূল্যায়ন ও ২০ নম্বরের ওয়ার্কশিট",
        duration: "৫ মিনিট",
        themeColor: accent,
        imageEmoji: "📝",
        sceneType: "activity",
        hasVisualStage: true,
        content: {
          englishText: [
            `‘${input.lesson}’ অধ্যায়ের পাঠ, দৃষ্টান্ত ও নৈতিক অনুশীলন সম্পন্ন হয়েছে।`,
          ],
          banglaExplanation:
            "পাঠ্যবইয়ের আলোকে সঠিক উত্তর নির্বাচন করো এবং ২০ নম্বরের প্রিন্টযোগ্য ওয়ার্কশিটটি সমাধান করো।",
          quiz: input.quiz,
        },
        teacherNotes: input.quizNotes,
        quickTeachingSteps: [
          "ধাপ ১: কুইজ যাচাইয়ের পর ক–ঘ বিভাগের ২০ নম্বরের ওয়ার্কশিট খাতায় সম্পন্ন করতে দিন।",
        ],
      },
    ],
    worksheetCompanion: {
      schoolHeader: "প্রাথমিক বিদ্যালয় — শ্রেণি অনুশীলন ও মূল্যায়ন পত্র",
      examTitle: `অধ্যায়ভিত্তিক ওয়ার্কশিট — ${input.lesson} (NCTB ২০২৬)`,
      classGrade: "Class 3 (৩য় শ্রেণি)",
      subject: input.subject,
      time: "৩০ মিনিট",
      marks: 20,
      sections: [
        {
          type: "mcq",
          title: "ক বিভাগ: বহুনির্বাচনি প্রশ্ন (৫ × ১ = ৫ নম্বর)",
          instruction: "সঠিক উত্তরের পাশে টিক (√) দাও:",
          content: input.mcq,
        },
        {
          type: "fillInTheBlanks",
          title: "খ বিভাগ: উপযুক্ত শব্দ দিয়ে শূন্যস্থান পূরণ করো (৫ × ১ = ৫ নম্বর)",
          instruction: "পাঠ্যবইয়ের তথ্যের আলোকে শূন্যস্থান পূরণ করো:",
          content: input.fillInTheBlanks,
        },
        {
          type: "matching",
          title: "গ বিভাগ: বাম অংশের সাথে ডান অংশের মিল করো (৫ × ১ = ৫ নম্বর)",
          instruction: "বাম অংশের প্রতিটি বাক্যাংশের সাথে ডান অংশের সঠিক জোড়া মেলাও:",
          content: input.matching,
        },
        {
          type: "shortQuestions",
          title: "ঘ বিভাগ: সংক্ষিপ্ত ও কাঠামোবদ্ধ প্রশ্নোত্তর (২ × ২.৫ = ৫ নম্বর)",
          instruction: "পাঠ্যবইয়ের আলোকে স্পষ্ট ভাষায় উত্তর লেখো:",
          content: input.shortQuestions,
        },
      ],
    },
  };
}
