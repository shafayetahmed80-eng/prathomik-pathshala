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

export interface Class3EnglishGapDeckInput {
  id: string;
  unit: string;
  lesson: string;
  topic: string;
  thumbnailEmoji: string;
  themeAccent?: string;

  // Slide 1: Warm-up & Context
  subtitle1: string;
  introLines: string[];
  introBangla: string;
  introTask: string;
  introNotes: string;
  introSteps: string[];

  // Slide 2: Core Text / Rhyme / Dialogue
  readTitle: string;
  readSubtitle: string;
  readLines: string[];
  readBangla: string;
  dialogue?: CompactDialogueLine[];
  readNotes: string;

  // Slide 3: Key Vocabulary & Phonics
  vocabSubtitle: string;
  vocabLines: string[];
  vocabBangla: string;
  vocabulary: SyllableWord[];
  vocabNotes: string;

  // Slide 4: Grammar / Sounds / Number Pattern Focus
  patternTitle: string;
  patternSubtitle: string;
  patternLines: string[];
  patternBangla: string;
  patternTask: string;
  patternNotes: string;

  // Slide 5: Interactive Sorting Practice
  sortSubtitle: string;
  sortIntroLine: string;
  sortBangla: string;
  sortingGame: CompactSortingGame;
  sortNotes: string;

  // Slide 6: Pairwork & Speaking Practice
  speakSubtitle: string;
  speakLines: string[];
  speakBangla: string;
  debatePrompt: CompactDebatePrompt;
  speakNotes: string;

  // Slide 7: Assessment Quiz & 20-mark Worksheet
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

function normalizeDialogue(lines: CompactDialogueLine[]): SlideDialogueList {
  return lines.map((line, i) => ({
    speaker: line.speaker,
    text: line.text,
    team: line.team ?? (i % 2 === 0 ? "Team A" : "Team B"),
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
      statLabel: "View A",
      reason: prompt.sideA.points.join(" "),
    },
    optionB: {
      label: prompt.sideB.title,
      statLabel: "View B",
      reason: prompt.sideB.points.join(" "),
    },
    teacherTip: prompt.teacherTip,
  };
}

export function buildClass3EnglishGapDeck(
  input: Class3EnglishGapDeckInput
): SlideDeck {
  const accent = input.themeAccent || "sky";

  return {
    id: input.id,
    grade: "Class 3 (৩য় শ্রেণি)",
    subject: "English for Today",
    unit: input.unit,
    lesson: input.lesson,
    topic: input.topic,
    category: "english",
    thumbnailEmoji: input.thumbnailEmoji,
    totalSlides: 7,
    slides: [
      {
        id: 1,
        title: `${input.lesson} — Warm-up & Focus`,
        subtitle: input.subtitle1,
        phase: "১. প্রাক-পাঠ ও পরিচিতি (Warm-up)",
        duration: "৪ মিনিট",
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
        title: input.readTitle,
        subtitle: input.readSubtitle,
        phase: "২. মূল পাঠ, ছড়া ও সংলাপ (Listen, Say & Read)",
        duration: "৭ মিনিট",
        themeColor: "indigo",
        imageEmoji: "📖",
        sceneType: input.dialogue ? "dialogue" : "reading",
        hasVisualStage: true,
        content: {
          englishText: input.readLines,
          banglaExplanation: input.readBangla,
          ...(input.dialogue ? { dialogue: normalizeDialogue(input.dialogue) } : {}),
        },
        teacherNotes: input.readNotes,
        quickTeachingSteps: [
          "ধাপ ১: স্পষ্ট উচ্চারণ ও সঠিক স্বরভঙ্গিতে (Intonation) পড়ে শোনান এবং শিক্ষার্থীদের সমস্বরে আবৃত্তি করান।",
        ],
      },
      {
        id: 3,
        title: "Key Words, Spelling & Sounds",
        subtitle: input.vocabSubtitle,
        phase: "৩. শব্দভাণ্ডার ও ধ্বনি অনুশীলন (Vocabulary Lab)",
        duration: "৬ মিনিট",
        themeColor: "emerald",
        imageEmoji: "🔤",
        sceneType: "vocabulary",
        hasVisualStage: true,
        content: {
          englishText: input.vocabLines,
          banglaExplanation: input.vocabBangla,
          vocabulary: input.vocabulary,
        },
        teacherNotes: input.vocabNotes,
        quickTeachingSteps: [
          "ধাপ ১: প্রতিটি শব্দের বানান, ধ্বনি ও অর্থ অডিও স্পিকার বাটন চাপিয়ে শোনান।",
        ],
      },
      {
        id: 4,
        title: input.patternTitle,
        subtitle: input.patternSubtitle,
        phase: "৪. ব্যাকরণ, ধ্বনি ও সংখ্যা কাঠামো (Pattern Focus)",
        duration: "৬ মিনিট",
        themeColor: "amber",
        imageEmoji: "🧩",
        sceneType: "grammar",
        hasVisualStage: true,
        content: {
          englishText: input.patternLines,
          banglaExplanation: input.patternBangla,
          activityTask: input.patternTask,
        },
        teacherNotes: input.patternNotes,
        quickTeachingSteps: [
          "ধাপ ১: পাঠ্যবইয়ের Grammar focus বক্স ও উদাহরণগুলো বোর্ডে অনুশীলন করান।",
        ],
      },
      {
        id: 5,
        title: "Interactive Sorting Activity",
        subtitle: input.sortSubtitle,
        phase: "৫. যাচাই ও বাছাই খেলা (Let's Practise)",
        duration: "৫ মিনিট",
        themeColor: "teal",
        imageEmoji: "🗂️",
        sceneType: "activity",
        content: {
          englishText: [input.sortIntroLine],
          banglaExplanation: input.sortBangla,
          sortingGame: normalizeSorting(input.sortingGame, input.sortIntroLine),
        },
        teacherNotes: input.sortNotes,
        quickTeachingSteps: [
          "ধাপ ১: প্রতিটি কার্ড সঠিক দলে বসিয়ে কেন সেটি সঠিক হলো ইংরেজিতে বলান।",
        ],
      },
      {
        id: 6,
        title: "Pairwork & Classroom Practice",
        subtitle: input.speakSubtitle,
        phase: "৬. জোড়ায় কথা বলা ও বাস্তব প্রয়োগ (Pairwork)",
        duration: "৪ মিনিট",
        themeColor: "rose",
        imageEmoji: "🗣️",
        sceneType: "dialogue",
        hasVisualStage: true,
        content: {
          englishText: input.speakLines,
          banglaExplanation: input.speakBangla,
          debatePrompt: normalizeDebate(input.debatePrompt, input.lesson),
        },
        teacherNotes: input.speakNotes,
        quickTeachingSteps: [
          "ধাপ ১: দুজন শিক্ষার্থীকে সামনে এনে Pairwork সংলাপ বা কাজটি প্রদর্শন করান।",
        ],
      },
      {
        id: 7,
        title: `${input.lesson} — Quick Check & Worksheet`,
        subtitle: input.quizSubtitle,
        phase: "৭. মূল্যায়ন ও ২০ নম্বরের ওয়ার্কশিট",
        duration: "৫ মিনিট",
        themeColor: accent,
        imageEmoji: "📝",
        sceneType: "activity",
        hasVisualStage: true,
        content: {
          englishText: [
            `Great progress on '${input.lesson}'. Answer the check question and practise the 20-mark worksheet.`,
          ],
          banglaExplanation:
            "পাঠ্যবইয়ের তথ্যের আলোকে কুইজের উত্তর নির্বাচন করো এবং ২০ নম্বরের ওয়ার্কশিট অনুশীলন করো।",
          quiz: input.quiz,
        },
        teacherNotes: input.quizNotes,
        quickTeachingSteps: [
          "ধাপ ১: কুইজের সঠিক উত্তর যাচাই করে ক–ঘ বিভাগের ওয়ার্কশিট খাতায় সম্পন্ন করতে দিন।",
        ],
      },
    ],
    worksheetCompanion: {
      schoolHeader: "Primary Model Government Primary School — Practice Sheet",
      examTitle: `Lesson Worksheet — ${input.lesson} (NCTB 2026)`,
      classGrade: "Class 3 (৩য় শ্রেণি)",
      subject: "English for Today",
      time: "30 Minutes",
      marks: 20,
      sections: [
        {
          type: "mcq",
          title: "Section A: Tick (√) the correct answer (5 × 1 = 5 Marks)",
          instruction: "Choose the best answer based on the NCTB 2026 textbook:",
          content: input.mcq,
        },
        {
          type: "fillInTheBlanks",
          title: "Section B: Fill in the blanks (5 × 1 = 5 Marks)",
          instruction: "Write the missing word in each sentence:",
          content: input.fillInTheBlanks,
        },
        {
          type: "matching",
          title: "Section C: Match Column A with Column B (5 × 1 = 5 Marks)",
          instruction: "Match each phrase or number in Column A with Column B:",
          content: input.matching,
        },
        {
          type: "shortQuestions",
          title: "Section D: Short Questions & Tasks (2 × 2.5 = 5 Marks)",
          instruction: "Write clear answers in complete sentences:",
          content: input.shortQuestions,
        },
      ],
    },
  };
}
