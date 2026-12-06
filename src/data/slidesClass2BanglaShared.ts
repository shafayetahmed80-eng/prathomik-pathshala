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
  hint?: string;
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

export interface BanglaLanguageFocusItem {
  cluster: string;
  breakdown: string;
  word: string;
  sentence: string;
}

export interface BanglaOppositeItem {
  word: string;
  opposite: string;
}

export interface Class2BanglaDeckInput {
  id: string;
  unit: string;
  lesson: string;
  topic: string;
  thumbnailEmoji: string;
  genreLabel: string;
  themeAccent?: string;

  // Slide 1: পাঠ পরিচিতি
  subtitle1: string;
  introLines: string[];
  introBangla: string;
  introTask: string;
  introNotes: string;
  introSteps: string[];

  // Slide 2: মূল পাঠ ও শব্দার্থ
  readingSubtitle: string;
  readingLines: string[];
  readingBangla: string;
  vocabulary: CompactSyllableWord[];
  readingNotes: string;
  readingSteps: string[];

  // Slide 3: বর্ণ, কারচিহ্ন, ফলাচিহ্ন, রেফ ও যুক্তবর্ণ চর্চা
  grammarTitle?: string;
  grammarSubtitle: string;
  grammarLabel?: string;
  yuktaborno: BanglaLanguageFocusItem[];
  opposites: BanglaOppositeItem[];
  grammarNotes: string;

  // Slide 4: চরিত্র সংলাপ ও ভাব-বিনিময়
  dialogueSubtitle: string;
  dialogueLines: string[];
  dialogueBangla: string;
  dialogue: CompactDialogueLine[];
  dialogueNotes: string;

  // Slide 5: শ্রেণিবিন্যাস খেলা
  sortSubtitle: string;
  sortIntroLine: string;
  sortBangla: string;
  sortingGame: CompactSortingGame;
  sortNotes: string;

  // Slide 6: পাঠের শিক্ষা ও আলোচনা
  debateSubtitle: string;
  debateLines: string[];
  debateBangla: string;
  debatePrompt: CompactDebatePrompt;
  debateNotes: string;

  // Slide 7: শ্রেণি মূল্যায়ন ও কুইজ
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

function normalizeDialogue(lines: CompactDialogueLine[]): SlideDialogueList {
  return lines.map((line, i) => ({
    speaker: line.speaker,
    text: line.text,
    team: line.team ?? (i % 2 === 0 ? "দল ক" : "দল খ"),
    avatar: line.avatar ?? (i % 2 === 0 ? "👧" : "👦"),
  }));
}

function normalizeVocabulary(items: CompactSyllableWord[]): SyllableWord[] {
  return items.map((w) => ({
    word: w.word,
    syllables: w.syllables,
    phonetic: w.phonetic ?? w.syllables.join(" · "),
    meaning: w.meaning,
    partOfSpeech: w.partOfSpeech ?? "মূল শব্দ",
    example: w.example ?? `${w.word} — ${w.meaning}`,
    icon: w.icon ?? "📖",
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
  return {
    instruction: game.instruction || fallbackInstruction,
    categories,
    items: game.items.map((item) => ({
      id: item.id,
      label: item.label,
      category: item.category,
      icon:
        item.icon ??
        (categories?.cat1.id === item.category
          ? categories.cat1.icon
          : categories?.cat2.icon ?? "✨"),
    })),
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
      statLabel: "মত ১",
      reason: prompt.sideA.points.join(" "),
    },
    optionB: {
      label: prompt.sideB.title,
      statLabel: "মত ২",
      reason: prompt.sideB.points.join(" "),
    },
    teacherTip: prompt.teacherTip,
  };
}

export function buildClass2BanglaDeck(input: Class2BanglaDeckInput): SlideDeck {
  const accent = input.themeAccent || "emerald";
  const grammarLabel = input.grammarLabel || "ভাষা ও বানান গঠন";
  const yuktabornoLine = `${grammarLabel}: ${input.yuktaborno
    .map((y) => `${y.cluster} (${y.breakdown}) → ${y.word}`)
    .join(" • ")}`;
  const oppositeLine = `বিপরীত ও সম্পর্কিত শব্দ: ${input.opposites
    .map((o) => `${o.word} ↔ ${o.opposite}`)
    .join(" • ")}`;
  const yuktabornoHint = input.yuktaborno
    .slice(0, 3)
    .map((y) => `${y.cluster} = ${y.breakdown} (${y.word}) — ${y.sentence}`)
    .join(" | ");

  return {
    id: input.id,
    grade: "Class 2 (২য় শ্রেণি)",
    subject: "আমার বাংলা বই",
    unit: input.unit,
    lesson: input.lesson,
    topic: input.topic,
    category: "bangla",
    thumbnailEmoji: input.thumbnailEmoji,
    totalSlides: 7,
    slides: [
      {
        id: 1,
        title: input.lesson,
        subtitle: input.subtitle1,
        phase: `১. পাঠ পরিচিতি (${input.genreLabel})`,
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
        title: "মূল পাঠ ও শব্দার্থ",
        subtitle: input.readingSubtitle,
        phase: "২. আদর্শ পাঠ ও শব্দ শিখি",
        duration: "১০ মিনিট",
        themeColor: accent,
        imageEmoji: "📖",
        sceneType: "activity",
        hasVisualStage: true,
        content: {
          englishText: input.readingLines,
          banglaExplanation: input.readingBangla,
          vocabulary: normalizeVocabulary(input.vocabulary),
        },
        teacherNotes: input.readingNotes,
        quickTeachingSteps: input.readingSteps,
      },
      {
        id: 3,
        title: input.grammarTitle || "ভাষা, বানান ও শব্দ গঠন",
        subtitle: input.grammarSubtitle,
        phase: "৩. বর্ণ, কারচিহ্ন, যুক্তবর্ণ ও বিপরীত শব্দ",
        duration: "৭ মিনিট",
        themeColor: accent,
        imageEmoji: "অ",
        sceneType: "grammar",
        hasVisualStage: true,
        content: {
          englishText: [
            yuktabornoLine,
            oppositeLine,
            `বাক্যে প্রয়োগ: ${yuktabornoHint}`,
          ],
          banglaExplanation:
            "ছবি ও পরিচিত শব্দের সাহায্যে বর্ণ, কারচিহ্ন, ফলাচিহ্ন, রেফ ও যুক্তবর্ণ অনুশীলন করলে শুদ্ধ পড়া ও লেখা সহজ হয়।",
        },
        teacherNotes: input.grammarNotes,
        quickTeachingSteps: [
          "বোর্ডে প্রতিটি চিহ্ন বা যুক্তবর্ণ ভেঙে নতুন দুটি করে শব্দ বলতে ও লিখতে দিন।",
          "বিপরীত বা সম্পর্কিত শব্দগুলো দিয়ে জোড়ায় বাক্য বলার অনুশীলন করান।",
        ],
      },
      {
        id: 4,
        title: "চরিত্র সংলাপ ও পাঠ-বিশ্লেষণ",
        subtitle: input.dialogueSubtitle,
        phase: "৪. কথোপকথন ও আনন্দপাঠ",
        duration: "৭ মিনিট",
        themeColor: accent,
        imageEmoji: "🎭",
        sceneType: "dialogue",
        hasVisualStage: true,
        content: {
          englishText: input.dialogueLines,
          banglaExplanation: input.dialogueBangla,
          dialogue: normalizeDialogue(input.dialogue),
        },
        teacherNotes: input.dialogueNotes,
        quickTeachingSteps: [
          "দুই-তিনজন শিক্ষার্থীকে ডেকে চরিত্র অনুযায়ী সংলাপ অভিনয় করে পড়তে দিন।",
          "পাঠের ভালো গুণ বা মজার ঘটনাটি নিজের ভাষায় বলতে উৎসাহিত করুন।",
        ],
      },
      {
        id: 5,
        title: "শ্রেণিবিন্যাস অনুশীলন",
        subtitle: input.sortSubtitle,
        phase: "৫. পাঠভিত্তিক বাছাই ও যাচাই",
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
          "শিক্ষার্থীদের জোড়ায় ভাগ করে প্রতিটি কার্ড সঠিক দলে বসানোর কারণ জিজ্ঞাসা করুন।",
        ],
      },
      {
        id: 6,
        title: "দলীয় আলোচনা ও নৈতিক শিক্ষা",
        subtitle: input.debateSubtitle,
        phase: "৬. জীবন-দক্ষতা ও ভালো অভ্যাস",
        duration: "৫ মিনিট",
        themeColor: accent,
        imageEmoji: "🤝",
        sceneType: "dialogue",
        hasVisualStage: true,
        content: {
          englishText: input.debateLines,
          banglaExplanation: input.debateBangla,
          debatePrompt: normalizeDebate(input.debatePrompt, input.debateSubtitle),
        },
        teacherNotes: input.debateNotes,
        quickTeachingSteps: [
          "শিশুদের নিজেদের বাড়ি ও বিদ্যালয়ের অভিজ্ঞতা শুনে আলোচনার সারকথা বলুন।",
        ],
      },
      {
        id: 7,
        title: "মূল্যায়ন ও শ্রেণি কুইজ",
        subtitle: input.quizSubtitle,
        phase: "৭. মূল্যায়ন ও বাড়ির কাজ",
        duration: "৫ মিনিট",
        themeColor: accent,
        imageEmoji: "📝",
        sceneType: "activity",
        hasVisualStage: true,
        content: {
          englishText: [
            "আজকের পাঠের মূল কথা, শব্দার্থ ও প্রশ্নোত্তর কুইজে যাচাই করি।",
          ],
          banglaExplanation:
            "সঠিক উত্তর বেছে নেওয়ার পর ২০ নম্বরের ওয়ার্কশিট খাতায় সম্পন্ন করো।",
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
      classGrade: "Class 2 (২য় শ্রেণি)",
      subject: "আমার বাংলা বই (NCTB ২০২৬)",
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
          title: "খ বিভাগ: উপযুক্ত শব্দ দিয়ে শূন্যস্থান পূরণ করো (৫ × ১ = ৫ নম্বর)",
          instruction: "পাঠ্যবই অনুযায়ী সঠিক শব্দ বসিয়ে বাক্য সম্পূর্ণ করো",
          content: input.fillInTheBlanks,
        },
        {
          type: "matching",
          title: "গ বিভাগ: বাম পাশের সাথে ডান পাশের মিল করো (৫ × ১ = ৫ নম্বর)",
          instruction: "বাম পাশের অংশের সাথে ডান পাশের উপযুক্ত অংশ মিলিয়ে লেখো",
          content: input.matching,
        },
        {
          type: "shortQuestions",
          title: "ঘ বিভাগ: নিচের প্রশ্নগুলোর সংক্ষিপ্ত উত্তর দাও (২ × ২.৫ = ৫ নম্বর)",
          instruction: "পাঠের আলোকে সহজ ও স্পষ্ট বাংলায় উত্তর লেখো",
          content: input.shortQuestions,
        },
      ],
    },
  };
}
