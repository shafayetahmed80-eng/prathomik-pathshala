export interface SyllableWord {
  word: string;
  syllables: string[];
  phonetic: string;
  meaning: string;
  partOfSpeech: string;
  example: string;
  icon: string;
}

export interface SortingItem {
  id: string;
  label: string;
  category: string;
  icon: string;
}

export interface PunctuationChallenge {
  id: string;
  sentenceBefore: string;
  missingMark: string;
  sentenceAfter?: string;
  meaning: string;
  options: string[];
}

export interface SlideDebatePrompt {
  title?: string;
  question: string;
  optionA: {
    label: string;
    statLabel: string;
    reason: string;
  };
  optionB: {
    label: string;
    statLabel: string;
    reason: string;
  };
  teacherTip?: string;
}

export interface SlideItem {
  id: number;
  title: string;
  subtitle: string;
  phase: string;
  duration: string;
  themeColor: string;
  imageEmoji: string;
  sceneType?: "summer" | "winter" | "dialogue" | "activity" | "grammar" | "kite_sky" | "crafting" | "crafting_step" | "kite_builder" | "campus" | "id_card" | string;
  hasVisualStage?: boolean;
  content: {
    englishText: string[];
    banglaExplanation?: string;
    enableColoringStudio?: boolean;
    vocabulary?: SyllableWord[];
    dialogue?: { 
      speaker: string; 
      team: string;
      text: string; 
      avatar: string;
    }[];
    sortingGame?: {
      instruction: string;
      categories?: {
        cat1: { id: string; label: string; icon: string; theme?: string };
        cat2: { id: string; label: string; icon: string; theme?: string };
      };
      items: SortingItem[];
    };
    punctuationDrill?: {
      instruction: string;
      challenges: PunctuationChallenge[];
    };
    quiz?: { 
      question: string; 
      options: string[]; 
      answer: string;
      hint: string;
    };
    debatePrompt?: SlideDebatePrompt;
    activityTask?: string;
  };
  teacherNotes: string;
  quickTeachingSteps?: string[];
}

export type SlideSubjectCategory = "english" | "bangla" | "math" | "science" | "bgs" | "religion";

export interface SlideDeck {
  id: string;
  grade: string;
  subject: string;
  unit: string;
  lesson: string;
  topic: string;
  category: SlideSubjectCategory;
  thumbnailEmoji: string;
  totalSlides: number;
  slides: SlideItem[];
  worksheetCompanion: {
    schoolHeader: string;
    examTitle: string;
    classGrade: string;
    subject: string;
    time: string;
    marks: number;
    sections: {
      type: string;
      title: string;
      instruction: string;
      content: unknown;
    }[];
  };
}

export interface SlideDeckManifestItem {
  id: string;
  grade: string;
  subject: string;
  unit: string;
  lesson: string;
  topic: string;
  category: SlideSubjectCategory;
  thumbnailEmoji: string;
  totalSlides: number;
  firstSlideSubtitle: string;
}
