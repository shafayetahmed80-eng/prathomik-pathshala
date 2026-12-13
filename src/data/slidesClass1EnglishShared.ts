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

export interface CompactSyllableWord {
  word: string;
  syllables: string[];
  meaning: string;
  phonetic?: string;
  partOfSpeech?: string;
  example?: string;
  icon?: string;
}

export interface CompactSortingItem {
  id: string;
  label: string;
  category: string;
  icon?: string;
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
  items: CompactSortingItem[];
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

export interface Class1EnglishDeckInput {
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
  vocabulary: CompactSyllableWord[];
  vocabNotes: string;

  // Slide 4: Pattern, Alphabet & Numbers Focus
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
    avatar: line.avatar ?? (i % 2 === 0 ? "👧" : "👦"),
  }));
}

function normalizeVocabulary(items: CompactSyllableWord[]): SyllableWord[] {
  return items.map((w) => ({
    word: w.word,
    syllables: w.syllables,
    phonetic: w.phonetic ?? w.syllables.join(" · "),
    meaning: w.meaning,
    partOfSpeech: w.partOfSpeech ?? "Key Word",
    example: w.example ?? `${w.word} — ${w.meaning}`,
    icon: w.icon ?? "🔤",
  }));
}

function normalizeSorting(
  game: CompactSortingGame,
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
          : "✨"),
  }));
  return {
    instruction: game.instruction || fallbackInstruction,
    categories,
    items,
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

export function buildClass1EnglishDeck(
  input: Class1EnglishDeckInput
): SlideDeck {
  const accent = input.themeAccent || "sky";

  return {
    id: input.id,
    grade: "Class 1 (১ম শ্রেণি)",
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
          ...(input.dialogue
            ? { dialogue: normalizeDialogue(input.dialogue) }
            : {}),
        },
        teacherNotes: input.readNotes,
        quickTeachingSteps: [
          "ধাপ ১: স্পষ্ট ইংরেজি উচ্চারণ ও সঠিক স্বরভঙ্গিতে পড়ে শোনান এবং শিক্ষার্থীদের একসাথে বলান।",
        ],
      },
      {
        id: 3,
        title: "Key Words, Phonics & Meanings",
        subtitle: input.vocabSubtitle,
        phase: "৩. শব্দভান্ডার ও ধ্বনি চর্চা (Vocabulary Lab)",
        duration: "৬ মিনিট",
        themeColor: "emerald",
        imageEmoji: "🔤",
        sceneType: "vocabulary",
        hasVisualStage: true,
        content: {
          englishText: input.vocabLines,
          banglaExplanation: input.vocabBangla,
          vocabulary: normalizeVocabulary(input.vocabulary),
        },
        teacherNotes: input.vocabNotes,
        quickTeachingSteps: [
          "ধাপ ১: প্রতিটি শব্দের উচ্চারণ ও বাংলা অর্থ ছবি ও স্পিকার বাটনে শোনান।",
        ],
      },
      {
        id: 4,
        title: input.patternTitle,
        subtitle: input.patternSubtitle,
        phase: "৪. বর্ণ, সংখ্যা ও বাক্য গঠন (Pattern Focus)",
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
          "ধাপ ১: স্টুডিওর ইন্টারেক্টিভ ল্যাবে ট্যাপ করে নিয়মটি শিক্ষার্থীদের হাতে-কলমে দেখান।",
        ],
      },
      {
        id: 5,
        title: "Interactive Sorting Practice",
        subtitle: input.sortSubtitle,
        phase: "৫. শ্রেণিবিন্যাস খেলা (Sorting & Categorization)",
        duration: "৫ মিনিট",
        themeColor: "violet",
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
          "ধাপ ১: শিক্ষার্থীদের পালাক্রমে কার্ড বাছাই করতে ডাকুন ও কারণ বলান।",
        ],
      },
      {
        id: 6,
        title: "Pairwork & Speaking Practice",
        subtitle: input.speakSubtitle,
        phase: "৬. দলীয় আলোচনা ও কথোপকথন (Speaking Practice)",
        duration: "৫ মিনিট",
        themeColor: "rose",
        imageEmoji: "💬",
        sceneType: "dialogue",
        hasVisualStage: true,
        content: {
          englishText: input.speakLines,
          banglaExplanation: input.speakBangla,
          debatePrompt: normalizeDebate(input.debatePrompt, input.speakSubtitle),
        },
        teacherNotes: input.speakNotes,
        quickTeachingSteps: [
          "ধাপ ১: জোড়ায় জোড়ায় সংলাপ ও ভালো অভ্যাস আলোচনা করান।",
        ],
      },
      {
        id: 7,
        title: "Quick Check & 20-Mark Worksheet",
        subtitle: input.quizSubtitle,
        phase: "৭. মূল্যায়ন কুইজ ও ওয়ার্কশিট (Evaluation)",
        duration: "৫ মিনিট",
        themeColor: accent,
        imageEmoji: "📝",
        sceneType: "activity",
        hasVisualStage: true,
        content: {
          englishText: [
            "Check your understanding with this quick question, then solve the 20-mark printed worksheet.",
          ],
          banglaExplanation:
            "কুইজের সঠিক উত্তর যাচাইয়ের পর ডানপাশের ওয়ার্কশিট বাটনে ২০ নম্বরের অনুশীলন পত্র দেখো।",
          quiz: input.quiz,
        },
        teacherNotes: input.quizNotes,
        quickTeachingSteps: [
          "ধাপ ১: কুইজ শেষ হলে ওয়ার্কশিট খুলে খাতায় লিখতে দিন।",
        ],
      },
    ],
    worksheetCompanion: {
      schoolHeader: "প্রাথমিক বিদ্যালয় — English Evaluation Worksheet",
      examTitle: `Unit Assessment — ${input.lesson}`,
      classGrade: "Class 1 (১ম শ্রেণি)",
      subject: "English for Today (NCTB 2026)",
      time: "৩০ মিনিট",
      marks: 20,
      sections: [
        {
          type: "mcq",
          title: "Section A: Choose the Correct Answer (5 × 1 = 5 Marks)",
          instruction: "Tick or write the correct option from the four choices.",
          content: input.mcq,
        },
        {
          type: "fillInTheBlanks",
          title: "Section B: Fill in the Blanks (5 × 1 = 5 Marks)",
          instruction: "Complete each sentence using the right word from the unit.",
          content: input.fillInTheBlanks,
        },
        {
          type: "matching",
          title: "Section C: Match Column A with Column B (5 × 1 = 5 Marks)",
          instruction: "Match each item on the left with its right partner on the right.",
          content: input.matching,
        },
        {
          type: "shortQuestions",
          title: "Section D: Answer the Short Questions (2 × 2.5 = 5 Marks)",
          instruction: "Write clear short answers in simple English.",
          content: input.shortQuestions,
        },
      ],
    },
  };
}
