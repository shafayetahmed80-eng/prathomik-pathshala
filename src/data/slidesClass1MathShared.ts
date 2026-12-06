import type {
  SlideDeck,
  SlideDebatePrompt,
  SlideItem,
  SortingItem,
  SyllableWord,
} from "./slidesTypes";

type SlideDialogueList = NonNullable<SlideItem["content"]["dialogue"]>;
type SlideSortingGame = NonNullable<SlideItem["content"]["sortingGame"]>;

export interface CompactMathDialogueLine {
  speaker: string;
  text: string;
  team?: string;
  avatar?: string;
}

export interface CompactMathSyllableWord {
  word: string;
  syllables: string[];
  meaning: string;
  phonetic?: string;
  partOfSpeech?: string;
  example?: string;
  icon?: string;
}

export interface CompactMathSortingItem {
  id: string;
  label: string;
  category: string;
  icon?: string;
}

export interface CompactMathSortingCategory {
  id: string;
  label: string;
  icon: string;
  theme?: string;
}

export interface CompactMathSortingGame {
  instruction?: string;
  categories?: {
    cat1: CompactMathSortingCategory;
    cat2: CompactMathSortingCategory;
  };
  cat1?: CompactMathSortingCategory;
  cat2?: CompactMathSortingCategory;
  items: CompactMathSortingItem[];
}

export type CompactMathDebatePrompt =
  | SlideDebatePrompt
  | {
      title?: string;
      question: string;
      sideA: { title: string; points: string[] };
      sideB: { title: string; points: string[] };
      teacherTip?: string;
    };

export interface Class1MathDeckInput {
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

  // Slide 2: মূল নিয়ম ও গাণিতিক শব্দ
  conceptSubtitle: string;
  conceptLines: string[];
  conceptBangla: string;
  vocabulary: CompactMathSyllableWord[];
  conceptNotes: string;
  conceptSteps: string[];

  // Slide 3: রাফি ও তুলির গাণিতিক সংলাপ
  dialogueSubtitle: string;
  dialogueLines: string[];
  dialogueBangla: string;
  dialogue: CompactMathDialogueLine[];
  dialogueNotes: string;

  // Slide 4: ধাপে ধাপে সমস্যা সমাধান
  practiceSubtitle: string;
  practiceLines: string[];
  practiceBangla: string;
  practiceTask: string;
  practiceNotes: string;
  practiceSteps: string[];

  // Slide 5: গাণিতিক শ্রেণিবিন্যাস খেলা
  sortSubtitle: string;
  sortIntroLine: string;
  sortBangla: string;
  sortingGame: CompactMathSortingGame;
  sortNotes: string;

  // Slide 6: যুক্তি ও বাস্তব ব্যবহার
  debateSubtitle: string;
  debateLines: string[];
  debateBangla: string;
  debatePrompt: CompactMathDebatePrompt;
  debateNotes: string;

  // Slide 7: অধ্যায় মূল্যায়ন ও কুইজ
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

function normalizeDialogue(lines: CompactMathDialogueLine[]): SlideDialogueList {
  return lines.map((line, i) => ({
    speaker: line.speaker,
    text: line.text,
    team: line.team ?? (i % 2 === 0 ? "রাফি দল" : "তুলি দল"),
    avatar: line.avatar ?? (i % 2 === 0 ? "👦" : "👧"),
  }));
}

function normalizeVocabulary(items: CompactMathSyllableWord[]): SyllableWord[] {
  return items.map((w) => ({
    word: w.word,
    syllables: w.syllables,
    phonetic: w.phonetic ?? w.syllables.join(" · "),
    meaning: w.meaning,
    partOfSpeech: w.partOfSpeech ?? "গাণিতিক ধারণা",
    example: w.example ?? `${w.word} — ${w.meaning}`,
    icon: w.icon ?? "🔢",
  }));
}

function normalizeSorting(
  game: CompactMathSortingGame,
  fallbackInstruction: string
): SlideSortingGame {
  const categories =
    game.categories ??
    (game.cat1 && game.cat2
      ? { cat1: game.cat1, cat2: game.cat2 }
      : undefined);
  const items: SortingItem[] = game.items.map((item) => ({
    id: item.id,
    label: item.label,
    category: item.category,
    icon:
      item.icon ??
      (categories?.cat1.id === item.category
        ? categories.cat1.icon
        : categories?.cat2.id === item.category
          ? categories.cat2.icon
          : "📐"),
  }));
  return {
    instruction: game.instruction || fallbackInstruction,
    categories,
    items,
  };
}

function normalizeDebate(
  prompt: CompactMathDebatePrompt,
  fallbackTitle: string
): SlideDebatePrompt {
  if ("optionA" in prompt) return prompt;
  return {
    title: prompt.title || fallbackTitle,
    question: prompt.question,
    optionA: {
      label: prompt.sideA.title,
      statLabel: "পদ্ধতি ক",
      reason: prompt.sideA.points.join(" "),
    },
    optionB: {
      label: prompt.sideB.title,
      statLabel: "পদ্ধতি খ",
      reason: prompt.sideB.points.join(" "),
    },
    teacherTip: prompt.teacherTip,
  };
}

export function buildClass1MathDeck(input: Class1MathDeckInput): SlideDeck {
  const accent = input.themeAccent || "amber";

  return {
    id: input.id,
    grade: "Class 1 (১ম শ্রেণি)",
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
        title: "মূল নিয়ম, ব্লক ও গাণিতিক শব্দ",
        subtitle: input.conceptSubtitle,
        phase: "২. ধারণা ও সূত্র বিশ্লেষণ",
        duration: "৮ মিনিট",
        themeColor: accent,
        imageEmoji: "📘",
        sceneType: "activity",
        hasVisualStage: true,
        content: {
          englishText: input.conceptLines,
          banglaExplanation: input.conceptBangla,
          vocabulary: normalizeVocabulary(input.vocabulary),
        },
        teacherNotes: input.conceptNotes,
        quickTeachingSteps: input.conceptSteps,
      },
      {
        id: 3,
        title: "তুলি ও রাফির গাণিতিক সংলাপ",
        subtitle: input.dialogueSubtitle,
        phase: "৩. পাঠ্যবইয়ের হিসাব ও কৌশল",
        duration: "৭ মিনিট",
        themeColor: accent,
        imageEmoji: "💬",
        sceneType: "dialogue",
        hasVisualStage: true,
        content: {
          englishText: input.dialogueLines,
          banglaExplanation: input.dialogueBangla,
          dialogue: normalizeDialogue(input.dialogue),
        },
        teacherNotes: input.dialogueNotes,
        quickTeachingSteps: [
          "দুজন শিক্ষার্থীকে রাফি ও তুলির ভূমিকায় সংলাপ পড়ে সমাধানের উপায় বলতে বলুন।",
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
          activityTask: input.practiceTask,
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
          sortingGame: normalizeSorting(input.sortingGame, input.sortSubtitle),
        },
        teacherNotes: input.sortNotes,
        quickTeachingSteps: [
          "প্রতিটি কার্ড বেছে নেওয়ার যুক্তি শিক্ষার্থীর মুখ থেকে শুনুন।",
        ],
      },
      {
        id: 6,
        title: "বাস্তব জীবনে গণিত ও আলোচনা",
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
          debatePrompt: normalizeDebate(input.debatePrompt, input.debateSubtitle),
        },
        teacherNotes: input.debateNotes,
        quickTeachingSteps: [
          "খেলনা, ফল, পেন্সিল বা শ্রেণিকক্ষের বাস্তব উদাহরণ নিয়ে শিশুদের বলতে দিন।",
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
            "আজকের অধ্যায়ের মূল ধারণা ও হিসাবগুলো কুইজে যাচাই করি।",
          ],
          banglaExplanation:
            "সঠিক উত্তর বাছাই করার পর ২০ নম্বরের ওয়ার্কশিট খাতায় সম্পন্ন করো।",
          quiz: input.quiz,
        },
        teacherNotes: input.quizNotes,
        quickTeachingSteps: [
          "কুইজ শেষে ওয়ার্কশিট খুলে অনুশীলন করতে দিন।",
        ],
      },
    ],
    worksheetCompanion: {
      schoolHeader: "প্রাথমিক বিদ্যালয় — শ্রেণি অনুশীলন ও মূল্যায়ন পত্র",
      examTitle: `মূল্যায়ন ওয়ার্কশিট — ${input.lesson}`,
      classGrade: "Class 1 (১ম শ্রেণি)",
      subject: "প্রাথমিক গণিত (NCTB ২০২৬)",
      time: "৩০ মিনিট",
      marks: 20,
      sections: [
        {
          type: "mcq",
          title: "ক বিভাগ: সঠিক উত্তরটি খাতায় লেখো (৫ × ১ = ৫ নম্বর)",
          instruction: "প্রতিটি প্রশ্নের চারটি বিকল্প থেকে সঠিক উত্তর বাছাই করো",
          content: input.mcq,
        },
        {
          type: "fillInTheBlanks",
          title: "খ বিভাগ: খালিঘর পূরণ করো (৫ × ১ = ৫ নম্বর)",
          instruction: "পাঠ্যবইয়ের নিয়ম অনুযায়ী উপযুক্ত সংখ্যা বা শব্দ বসাও",
          content: input.fillInTheBlanks,
        },
        {
          type: "matching",
          title: "গ বিভাগ: বাম পাশের সাথে ডান পাশের মিল করো (৫ × ১ = ৫ নম্বর)",
          instruction: "বাম পাশের হিসাব বা ধারণার সাথে ডান পাশের সঠিক উত্তরটি মিলিয়ে লেখো",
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
