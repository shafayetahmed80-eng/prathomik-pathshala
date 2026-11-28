export interface QuestionBase {
  id?: string;
  marks: number;
  chapterId?: string;
  lessonId?: string;
}

export interface McqQuestion extends QuestionBase {
  question: string;
  options: string[];
  answer: string;
}

export interface FillBlankQuestion extends QuestionBase {
  sentence: string;
  answer: string;
}

export interface MatchingQuestion extends QuestionBase {
  left: string[];
  right: string[];
  answers?: string[];
}

export interface ShortQuestion extends QuestionBase {
  question: string;
  answer: string;
}

export interface BroadQuestion extends QuestionBase {
  question: string;
  answer: string;
}

export interface YuktabornoQuestion extends QuestionBase {
  cluster: string;
  breakdown: string;
  word: string;
  sentence: string;
}

export interface WordMeaningQuestion extends QuestionBase {
  word: string;
  meaning: string;
}

export interface TrueFalseQuestion extends QuestionBase {
  statement: string;
  isTrue: boolean;
  answer: string;
}

export interface RearrangeQuestion extends QuestionBase {
  jumbled: string;
  correct: string;
}

export interface OppositeWordQuestion extends QuestionBase {
  word: string;
  opposite: string;
}

export interface PoemCompletionQuestion extends QuestionBase {
  poet?: string;
  title: string;
  prompt: string;
  lines: string[];
}

export interface ComprehensionQuestion extends QuestionBase {
  passage: string;
  questions: { question: string; answer: string; marks: number }[];
}

export interface OneWordQuestion extends QuestionBase {
  phrase: string;
  answer: string;
}

export interface SynonymQuestion extends QuestionBase {
  word: string;
  synonyms: string[];
  answer: string;
}

export interface PunctuationQuestion extends QuestionBase {
  unpunctuated: string;
  punctuated: string;
}

export interface WhQuestion extends QuestionBase {
  statement: string;
  underlined: string;
  expectedQuestion: string;
}

export interface TranslationQuestion extends QuestionBase {
  source: string;
  target: string;
  direction: "bn_to_en" | "en_to_bn";
}

export interface SpellingQuestion extends QuestionBase {
  incorrect: string;
  correct: string;
  options?: string[];
}

export interface DialogueQuestion extends QuestionBase {
  context: string;
  conversation: { speaker: string; text: string; isBlank?: boolean }[];
}

export interface FormFillupQuestion extends QuestionBase {
  formTitle: string;
  fields: { label: string; placeholder?: string; value?: string }[];
}

export interface MentalMathQuestion extends QuestionBase {
  problem: string;
  answer: string;
}

export interface RelationSymbolQuestion extends QuestionBase {
  left: string;
  right: string;
  correctSymbol: "<" | ">" | "=";
}

export interface PlaceValueQuestion extends QuestionBase {
  number: string;
  digit: string;
  placeValue: string;
}

export interface InWordsQuestion extends QuestionBase {
  figure: string;
  inWords: string;
}

export interface GeometryQuestion extends QuestionBase {
  term: string;
  definition: string;
  drawInstruction: string;
}

export interface TimeMeasurementQuestion extends QuestionBase {
  problem: string;
  answer: string;
}

export interface ClassificationQuestion extends QuestionBase {
  title: string;
  items: string[];
  columns: { name: string; items: string[] }[];
}

export interface DifferencesQuestion extends QuestionBase {
  itemA: string;
  itemB: string;
  points: { aspect: string; valA: string; valB: string }[];
}

export interface CauseEffectQuestion extends QuestionBase {
  topic: string;
  causes: string[];
  effects: string[];
}

export interface SeenPassageItem {
  id: string;
  classId: string;
  subjectKey: string;
  unitNumber: number;
  unitTitle: string;
  lessonId?: string;
  lessonTitle?: string;
  title: string;
  sourceText: string;
  clues: string[];
  mcq: McqQuestion[];
  fillInTheBlanks: FillBlankQuestion[];
  trueFalse: TrueFalseQuestion[];
  shortQuestions: ShortQuestion[];
}

export interface SeenSubQuestionConfig {
  mcqCount: number;
  mcqMarks: number;
  fillCount: number;
  fillMarks: number;
  trueFalseCount: number;
  trueFalseMarks: number;
  shortCount: number;
  shortMarks: number;
}

export interface SeenBlueprintConfig {
  enabled: boolean;
  passageId: string; // "auto" or specific passage ID
  subQuestions: SeenSubQuestionConfig;
}

export interface CategoryBlueprintConfig {
  key: string;
  label: string;
  enabled: boolean;
  count: number;
  marksPerQuestion: number;
  defaultMarks: number;
  description?: string;
  group?: "core" | "language" | "math" | "science";
}

export type ExamBlueprintConfig = Record<string, CategoryBlueprintConfig>;

export interface ExamQuestionItem {
  id: string;
  classId: string;
  subject: string;
  seenPassage?: SeenPassageItem;
  mcq: McqQuestion[];
  fillInTheBlanks: FillBlankQuestion[];
  matching: MatchingQuestion;
  shortQuestions: ShortQuestion[];
  broadQuestions: BroadQuestion[];
  yuktaborno?: YuktabornoQuestion[];
  wordMeaning?: WordMeaningQuestion[];
  trueFalse?: TrueFalseQuestion[];
  rearrange?: RearrangeQuestion[];
  oppositeWords?: OppositeWordQuestion[];
  poemCompletion?: PoemCompletionQuestion[];
  comprehension?: ComprehensionQuestion[];
  oneWord?: OneWordQuestion[];
  synonyms?: SynonymQuestion[];
  punctuation?: PunctuationQuestion[];
  whQuestions?: WhQuestion[];
  translation?: TranslationQuestion[];
  spelling?: SpellingQuestion[];
  dialogue?: DialogueQuestion[];
  formFillup?: FormFillupQuestion[];
  mentalMath?: MentalMathQuestion[];
  relationSymbols?: RelationSymbolQuestion[];
  placeValue?: PlaceValueQuestion[];
  inWords?: InWordsQuestion[];
  geometry?: GeometryQuestion[];
  timeMeasurement?: TimeMeasurementQuestion[];
  classification?: ClassificationQuestion[];
  differences?: DifferencesQuestion[];
  causeEffect?: CauseEffectQuestion[];
}

export interface SubjectOption {
  key: string;
  name: string;
  icon?: string;
}

export const CLASS_SUBJECTS_MAP: Record<string, SubjectOption[]> = {
  "pre-primary": [
    {
      "key": "english",
      "name": "English (৪+ ও ৫+ সমন্বিত)"
    },
    {
      "key": "combined",
      "name": "আমার বই - সমন্বিত (৪+ ও ৫+)"
    },
    {
      "key": "bangla",
      "name": "বাংলা ও বর্ণমালা (৪+ ও ৫+)"
    },
    {
      "key": "math",
      "name": "গণিত ও প্রাক-সংখ্যা ধারণা (৪+ ও ৫+)"
    }
  ],
  "class-1": [
    {
      "key": "bangla",
      "name": "বাংলা"
    },
    {
      "key": "english",
      "name": "English"
    },
    {
      "key": "math",
      "name": "গণিত"
    }
  ],
  "class-2": [
    {
      "key": "bangla",
      "name": "বাংলা"
    },
    {
      "key": "english",
      "name": "English"
    },
    {
      "key": "math",
      "name": "গণিত"
    }
  ],
  "class-3": [
    {
      "key": "bangla",
      "name": "বাংলা"
    },
    {
      "key": "english",
      "name": "English"
    },
    {
      "key": "math",
      "name": "গণিত"
    },
    {
      "key": "science",
      "name": "প্রাথমিক বিজ্ঞান"
    },
    {
      "key": "bgs",
      "name": "বাংলাদেশ ও বিশ্বপরিচয়"
    },
    {
      "key": "islamic",
      "name": "ইসলাম ও নৈতিক শিক্ষা"
    },
    {
      "key": "hindu",
      "name": "হিন্দুধর্ম ও নৈতিক শিক্ষা"
    },
    {
      "key": "buddhist",
      "name": "বৌদ্ধধর্ম ও নৈতিক শিক্ষা"
    },
    {
      "key": "christian",
      "name": "খ্রিষ্টধর্ম ও নৈতিক শিক্ষা"
    }
  ],
  "class-4": [
    {
      "key": "bangla",
      "name": "বাংলা"
    },
    {
      "key": "english",
      "name": "English"
    },
    {
      "key": "math",
      "name": "প্রাথমিক গণিত"
    },
    {
      "key": "science",
      "name": "প্রাথমিক বিজ্ঞান"
    },
    {
      "key": "bgs",
      "name": "বাংলাদেশ ও বিশ্বপরিচয়"
    },
    {
      "key": "islamic",
      "name": "ইসলাম ও নৈতিক শিক্ষা"
    },
    {
      "key": "hindu",
      "name": "হিন্দুধর্ম ও নৈতিক শিক্ষা"
    },
    {
      "key": "buddhist",
      "name": "বৌদ্ধধর্ম ও নৈতিক শিক্ষা"
    },
    {
      "key": "christian",
      "name": "খ্রিষ্টধর্ম ও নৈতিক শিক্ষা"
    }
  ],
  "class-5": [
    {
      "key": "bangla",
      "name": "বাংলা"
    },
    {
      "key": "english",
      "name": "English"
    },
    {
      "key": "math",
      "name": "গণিত"
    },
    {
      "key": "science",
      "name": "প্রাথমিক বিজ্ঞান"
    },
    {
      "key": "bgs",
      "name": "বাংলাদেশ ও বিশ্বপরিচয়"
    },
    {
      "key": "islamic",
      "name": "ইসলাম ও নৈতিক শিক্ষা"
    },
    {
      "key": "hindu",
      "name": "হিন্দুধর্ম ও নৈতিক শিক্ষা"
    },
    {
      "key": "buddhist",
      "name": "বৌদ্ধধর্ম ও নৈতিক শিক্ষা"
    },
    {
      "key": "christian",
      "name": "খ্রিষ্টধর্ম ও নৈতিক শিক্ষা"
    }
  ]
};

export const EXAM_DATABASE: Record<string, ExamQuestionItem> = {
  "pre-primary-bangla": {
    "id": "pp-b",
    "classId": "pre-primary",
    "subject": "বাংলা",
    "mcq": [
      {
        "id": "ppb-st-m1",
        "chapterId": "pp-b-u1",
        "question": "‘আমার বই’-এ ‘আ’ বর্ণ দিয়ে কোন দুটি ছবি পড়তে দেওয়া হয়েছে?",
        "options": [
          "আম ও আনারস",
          "আপেল ও আঙুর",
          "আতা ও আলু",
          "আকাশ ও আলো"
        ],
        "answer": "আম ও আনারস",
        "marks": 1
      },
      {
        "id": "ppb-st-m2",
        "chapterId": "pp-b-u1",
        "question": "‘উ’ বর্ণের ঠিক পরের স্বরবর্ণ কোনটি?",
        "options": [
          "ঊ",
          "ঋ",
          "ই",
          "এ"
        ],
        "answer": "ঊ",
        "marks": 1
      },
      {
        "id": "ppb-st-m3",
        "chapterId": "pp-b-u2",
        "question": "‘দোয়েল’ পাখির নামের প্রথম ব্যঞ্জনবর্ণ কোনটি?",
        "options": [
          "দ",
          "ধ",
          "ত",
          "ন"
        ],
        "answer": "দ",
        "marks": 1
      },
      {
        "id": "ppb-st-m4",
        "chapterId": "pp-b-u4",
        "question": "‘সংখ্যার ছড়া’ অনুযায়ী তিনের পরে কোন সংখ্যা আসে?",
        "options": [
          "চার",
          "পাঁচ",
          "ছয়",
          "সাত"
        ],
        "answer": "চার",
        "marks": 1
      },
      {
        "id": "ppb-st-m5",
        "chapterId": "pp-b-u5",
        "question": "‘বাকবাকুম পায়রা’ ছড়ায় পায়রা কী দিয়ে বউ সাজবে বলেছে?",
        "options": [
          "মাথায় টায়রা দিয়ে",
          "হাতে বালা দিয়ে",
          "পায়ে নূপুর দিয়ে",
          "গলায় মালা দিয়ে"
        ],
        "answer": "মাথায় টায়রা দিয়ে",
        "marks": 1
      }
    ],
    "fillInTheBlanks": [
      {
        "id": "ppb-st-f1",
        "chapterId": "pp-b-u1",
        "sentence": "অ, আ, ____, ঈ, উ (খালি ঘরে সঠিক স্বরবর্ণ বসাও)।",
        "answer": "ই",
        "marks": 2
      },
      {
        "id": "ppb-st-f2",
        "chapterId": "pp-b-u2",
        "sentence": "ক, খ, গ, ____, ঙ (খালি ঘরে সঠিক বর্ণ বসাও)।",
        "answer": "ঘ",
        "marks": 2
      },
      {
        "id": "ppb-st-f3",
        "chapterId": "pp-b-u3",
        "sentence": "‘এসো লিখতে শিখি’ বইয়ে বিন্দু বা ____ মিলিয়ে বর্ণ লেখা শেখানো হয়।",
        "answer": "ডট",
        "marks": 2
      },
      {
        "id": "ppb-st-f4",
        "chapterId": "pp-b-u4",
        "sentence": "এক এর পরে দুই, আর দুই এর পরে ____।",
        "answer": "তিন",
        "marks": 2
      },
      {
        "id": "ppb-st-f5",
        "chapterId": "pp-b-u5",
        "sentence": "চাঁদ উঠেছে, ফুল ফুটেছে, ____ তলায় কে?",
        "answer": "কদম",
        "marks": 2
      }
    ],
    "matching": {
      "id": "ppb-st-mat1",
      "chapterId": "pp-b-u1",
      "lessonId": "pp-b-l1",
      "left": [
        "(ক) অ",
        "(খ) ই",
        "(গ) কলম",
        "(ঘ) শাপলা",
        "(ঙ) দোয়েল"
      ],
      "right": [
        "(i) প্রথম বর্ণ ক",
        "(ii) আমাদের জাতীয় পাখি",
        "(iii) অপরাজিতা",
        "(iv) ইলিশ",
        "(v) আমাদের জাতীয় ফুল"
      ],
      "marks": 10,
      "answers": [
        "(ক) অ — (iii) অপরাজিতা",
        "(খ) ই — (iv) ইলিশ",
        "(গ) কলম — (i) প্রথম বর্ণ ক",
        "(ঘ) শাপলা — (v) আমাদের জাতীয় ফুল",
        "(ঙ) দোয়েল — (ii) আমাদের জাতীয় পাখি"
      ]
    },
    "wordMeaning": [
      {
        "id": "ppb-st-wm1",
        "chapterId": "pp-b-u1",
        "word": "ঊর্মি",
        "meaning": "সাগরের ঢেউ",
        "marks": 1
      },
      {
        "id": "ppb-st-wm2",
        "chapterId": "pp-b-u1",
        "word": "ঋতু",
        "meaning": "বছরের বিভিন্ন কাল (গ্রীষ্ম, বর্ষা ইত্যাদি)",
        "marks": 1
      },
      {
        "id": "ppb-st-wm3",
        "chapterId": "pp-b-u2",
        "word": "পতাকা",
        "meaning": "দেশের প্রতীক ঝান্ডা",
        "marks": 1
      },
      {
        "id": "ppb-st-wm4",
        "chapterId": "pp-b-u5",
        "word": "পালকি",
        "meaning": "মানুষের কাঁধে বহন করার প্রাচীন বাহন",
        "marks": 1
      },
      {
        "id": "ppb-st-wm5",
        "chapterId": "pp-b-u5",
        "word": "পরিপার্টি",
        "meaning": "সুন্দর ও পরিচ্ছন্ন",
        "marks": 1
      }
    ],
    "shortQuestions": [
      {
        "id": "ppb-st-s1",
        "chapterId": "pp-b-u1",
        "question": "বাংলা স্বরবর্ণগুলো ধারাবাহিকভাবে প্রথম ৬টি লেখো।",
        "answer": "অ, আ, ই, ঈ, উ, ঊ।",
        "marks": 2
      },
      {
        "id": "ppb-st-s2",
        "chapterId": "pp-b-u2",
        "question": "চ, ছ, জ, ঝ, ঞ দিয়ে বইয়ে থাকা একটি করে শব্দ লেখো।",
        "answer": "চ-চশমা, ছ-ছাতা, জ-জগ, ঝ-ঝুড়ি, ঞ-মিঞা।",
        "marks": 2
      },
      {
        "id": "ppb-st-s3",
        "chapterId": "pp-b-u3",
        "question": "‘এসো লিখতে শিখি’ বইয়ে বর্ণ লেখার আগে কোন ধরনের দাগ টানা অভ্যাস করা হয়?",
        "answer": "খাড়া দাগ, বাঁকা দাগ, গোল দাগ ও অর্ধবৃত্ত দাগ টানা অভ্যাস করা হয়।",
        "marks": 2
      },
      {
        "id": "ppb-st-s4",
        "chapterId": "pp-b-u4",
        "question": "‘হাঁস ও মুরগি’ ছবিতে গল্পে হাঁস তার ছানাদের নিয়ে কোথায় সাঁতার কাটে?",
        "answer": "হাঁস তার ছানাদের নিয়ে পুকুরের পানিতে সাঁতার কাটে আর মুরগি ও তার ছানারা পাড়ে বসে দেখে।",
        "marks": 2
      },
      {
        "id": "ppb-st-s5",
        "chapterId": "pp-b-u5",
        "question": "‘খোকন খোকন ডাক পাড়ি’ ছড়াটির প্রথম ২ লাইন লেখো।",
        "answer": "খোকন খোকন ডাক পাড়ি / খোকন মোদের কার বাড়ি?",
        "marks": 2
      }
    ],
    "broadQuestions": [
      {
        "id": "ppb-st-b1",
        "chapterId": "pp-b-u1",
        "question": "অ থেকে ঔ পর্যন্ত ১১টি স্বরবর্ণ লেখো এবং এর মধ্য থেকে যেকোনো ৫টি বর্ণ দিয়ে একটি করে শব্দ লেখো।",
        "answer": "১১টি স্বরবর্ণ: অ, আ, ই, ঈ, উ, ঊ, ঋ, এ, ঐ, ও, ঔ। শব্দ: অ-অজগর, আ-আম, ই-ইলিশ, উ-উট, এ-একতারা।",
        "marks": 5
      }
    ],
    "poemCompletion": [
      {
        "id": "ppb-st-pc1",
        "chapterId": "pp-b-u5",
        "title": "চাঁদ উঠেছে ফুল ফুটেছে",
        "poet": "প্রচলিত শিশুতোষ ছড়া (প্রাক-প্রাথমিক সহায়িকা)",
        "prompt": "‘চাঁদ উঠেছে ফুল ফুটেছে’ ছড়াটির সম্পূর্ণ ৪ লাইন লেখো:",
        "lines": [
          "চাঁদ উঠেছে, ফুল ফুটেছে",
          "কদম তলায় কে?",
          "হাতি নাচছে ঘোড়া নাচছে",
          "সোনামণির বে।"
        ],
        "marks": 5
      }
    ]
  },
  "pre-primary-math": {
    "id": "pp-m",
    "classId": "pre-primary",
    "subject": "গণিত",
    "mcq": [
      {
        "id": "ppm-st-m1",
        "chapterId": "pp-m-u1",
        "question": "বিড়াল ও বাঘের মধ্যে কোনটি আকারে বড়?",
        "options": [
          "বাঘ",
          "বিড়াল",
          "দুটোই সমান",
          "কোনোটিই নয়"
        ],
        "answer": "বাঘ",
        "marks": 2
      },
      {
        "id": "ppm-st-m2",
        "chapterId": "pp-m-u2",
        "question": "ফুটবল বা মার্বেলের আকৃতি কেমন?",
        "options": [
          "গোল (বৃত্ত)",
          "তিনকোনা",
          "চারকোনা",
          "তীর"
        ],
        "answer": "গোল (বৃত্ত)",
        "marks": 2
      },
      {
        "id": "ppm-st-m3",
        "chapterId": "pp-m-u3",
        "question": "‘সংখ্যার ছড়া’ অনুসারে তিনের পরে কোন সংখ্যা?",
        "options": [
          "৪",
          "৫",
          "২",
          "৬"
        ],
        "answer": "৪",
        "marks": 2
      },
      {
        "id": "ppm-st-m4",
        "chapterId": "pp-m-u4",
        "question": "গাছের ডালে কোনো পাখি না থাকলে সেখানে কয়টি পাখি আছে?",
        "options": [
          "০",
          "১",
          "২",
          "৩"
        ],
        "answer": "০",
        "marks": 2
      },
      {
        "id": "ppm-st-m5",
        "chapterId": "pp-m-u5",
        "question": "দাগ টেনে যোগ করো: ৩ + ১ = কত?",
        "options": [
          "৪",
          "২",
          "৫",
          "৩"
        ],
        "answer": "৪",
        "marks": 2
      }
    ],
    "fillInTheBlanks": [
      {
        "id": "ppm-st-f1",
        "chapterId": "pp-m-u3",
        "sentence": "১, ____, ৩, ৪, ৫ (খালি ঘরে সংখ্যা বসাও)।",
        "answer": "২",
        "marks": 2
      },
      {
        "id": "ppm-st-f2",
        "chapterId": "pp-m-u4",
        "sentence": "৬, ৭, ____, ৯, ১০ (খালি ঘরে সংখ্যা বসাও)।",
        "answer": "৮",
        "marks": 2
      },
      {
        "id": "ppm-st-f3",
        "chapterId": "pp-m-u2",
        "sentence": "তিনকোনা আকৃতি দেখতে অনেকটা ____ এর মতো।",
        "answer": "সিঙ্গাড়ার",
        "marks": 2
      },
      {
        "id": "ppm-st-f4",
        "chapterId": "pp-m-u4",
        "sentence": "আমাদের দুই হাতে মোট ____ টি আঙুল আছে।",
        "answer": "১০",
        "marks": 2
      },
      {
        "id": "ppm-st-f5",
        "chapterId": "pp-m-u5",
        "sentence": "তিন এর পরে চার, আর চার এর পরে ____।",
        "answer": "পাঁচ",
        "marks": 2
      }
    ],
    "matching": {
      "id": "ppm-st-mat1",
      "chapterId": "pp-m-u3",
      "lessonId": "pp-m-l8",
      "left": [
        "(ক) ১টি কলস",
        "(খ) ২টি হাঁস",
        "(গ) ৩টি পাখি",
        "(ঘ) ৪টি আপেল",
        "(ঙ) ৫টি ফুল"
      ],
      "right": [
        "(i) ৩",
        "(ii) ৫",
        "(iii) ১",
        "(iv) ২",
        "(v) ৪"
      ],
      "marks": 5,
      "answers": [
        "(ক) ১টি কলস — (iii) ১",
        "(খ) ২টি হাঁস — (iv) ২",
        "(গ) ৩টি পাখি — (i) ৩",
        "(ঘ) ৪টি আপেল — (v) ৪",
        "(ঙ) ৫টি ফুল — (ii) ৫"
      ]
    },
    "shortQuestions": [
      {
        "id": "ppm-st-s1",
        "chapterId": "pp-m-u1",
        "question": "তালগাছ ও ঘাসের মধ্যে কোনটি লম্বা ও কোনটি খাটো?",
        "answer": "তালগাছ লম্বা এবং ঘাস খাটো।",
        "marks": 2
      },
      {
        "id": "ppm-st-s2",
        "chapterId": "pp-m-u2",
        "question": "প্যাটার্নটি পূরণ করো: জগ, গ্লাস, জগ, গ্লাস, ____?",
        "answer": "জগ।",
        "marks": 2
      },
      {
        "id": "ppm-st-s3",
        "chapterId": "pp-m-u3",
        "question": "১ থেকে ৫ পর্যন্ত সংখ্যাগুলো লেখো।",
        "answer": "১, ২, ৩, ৪, ৫।",
        "marks": 2
      },
      {
        "id": "ppm-st-s4",
        "chapterId": "pp-m-u4",
        "question": "১১ থেকে ১৫ পর্যন্ত সংখ্যাগুলো অঙ্কে লেখো।",
        "answer": "১১, ১২, ১৩, ১৪, ১৫।",
        "marks": 2
      },
      {
        "id": "ppm-st-s5",
        "chapterId": "pp-m-u5",
        "question": "দাগ টেনে বিয়োগ করো: ৪ − ৩ = কত?",
        "answer": "১।",
        "marks": 2
      }
    ],
    "broadQuestions": [
      {
        "id": "ppm-st-b1",
        "chapterId": "pp-m-u2",
        "question": "একটি গোল (○), একটি তিনকোনা (△) ও একটি চারকোনা (▢) আকৃতি সুন্দর করে আঁকো এবং রঙ করো।",
        "answer": "গোল (হলুদ/লাল), তিনকোনা (নীল) ও চারকোনা (সবুজ) আকৃতি অঙ্কন ও রঙ সম্পন্ন।",
        "marks": 5
      },
      {
        "id": "ppm-st-b2",
        "chapterId": "pp-m-u4",
        "question": "১১ থেকে ২০ পর্যন্ত সংখ্যাগুলো ধারাবাহিকভাবে লেখো এবং কোনো কিছু না থাকা বোঝাতে কোন সংখ্যা বসে তা লেখো।",
        "answer": "১১, ১২, ১৩, ১৪, ১৫, ১৬, ১৭, ১৮, ১৯, ২০। কোনো কিছু না থাকা বোঝাতে ০ (শূন্য) বসে।",
        "marks": 5
      },
      {
        "id": "ppm-st-b3",
        "chapterId": "pp-m-u5",
        "question": "দাগ টেনে যোগ ও বিয়োগ করো: (ক) ২ + ৪ = ?  (খ) ৪ + ৩ = ?  (গ) ৭ − ৪ = ?  (ঘ) ৮ − ৫ = ?",
        "answer": "(ক) ২ + ৪ = ৬  (খ) ৪ + ৩ = ৭  (গ) ৭ − ৪ = ৩  (ঘ) ৮ − ৫ = ৩।",
        "marks": 5
      }
    ]
  },
  "pre-primary-english": {
    "id": "pp-eng",
    "classId": "pre-primary",
    "subject": "English",
    "mcq": [
      {
        "id": "ppe-st-m1",
        "chapterId": "pp-eng-u2",
        "question": "What is the first letter of 'Apple'?",
        "options": [
          "A",
          "B",
          "C",
          "D"
        ],
        "answer": "A",
        "marks": 1
      },
      {
        "id": "ppe-st-m2",
        "chapterId": "pp-eng-u3",
        "question": "Which word starts with the letter 'K'?",
        "options": [
          "Kite",
          "Jug",
          "Hut",
          "Net"
        ],
        "answer": "Kite",
        "marks": 1
      },
      {
        "id": "ppe-st-m3",
        "chapterId": "pp-eng-u6",
        "question": "Which number comes just after 4?",
        "options": [
          "5",
          "3",
          "6",
          "2"
        ],
        "answer": "5",
        "marks": 1
      },
      {
        "id": "ppe-st-m4",
        "chapterId": "pp-eng-u7",
        "question": "What is the shape of a round ball?",
        "options": [
          "Circle",
          "Square",
          "Triangle",
          "Line"
        ],
        "answer": "Circle",
        "marks": 1
      },
      {
        "id": "ppe-st-m5",
        "chapterId": "pp-eng-u9",
        "question": "In 'Jump Jump', what do we do with our arms?",
        "options": [
          "Wave our arms",
          "Close our books",
          "Drink water",
          "Go to sleep"
        ],
        "answer": "Wave our arms",
        "marks": 1
      }
    ],
    "fillInTheBlanks": [
      {
        "id": "ppe-st-f1",
        "chapterId": "pp-eng-u2",
        "sentence": "A, ____, C, D, E (Write the missing letter).",
        "answer": "B",
        "marks": 2
      },
      {
        "id": "ppe-st-f2",
        "chapterId": "pp-eng-u3",
        "sentence": "F, ____, H, I, J (Write the missing letter).",
        "answer": "G",
        "marks": 2
      },
      {
        "id": "ppe-st-f3",
        "chapterId": "pp-eng-u6",
        "sentence": "1, 2, 3, 4, ____ (Write the next number).",
        "answer": "5",
        "marks": 2
      },
      {
        "id": "ppe-st-f4",
        "chapterId": "pp-eng-u8",
        "sentence": "A ____ says 'Meow'.",
        "answer": "Cat",
        "marks": 2
      },
      {
        "id": "ppe-st-f5",
        "chapterId": "pp-eng-u9",
        "sentence": "Twinkle, twinkle, little ____!",
        "answer": "star",
        "marks": 2
      }
    ],
    "matching": {
      "id": "ppe-st-mat1",
      "chapterId": "pp-eng-u2",
      "lessonId": "pp-eng-l6",
      "left": [
        "(a) A",
        "(b) D",
        "(c) K",
        "(d) S",
        "(e) One"
      ],
      "right": [
        "(i) Kite",
        "(ii) 1",
        "(iii) Apple",
        "(iv) Dog",
        "(v) Sun"
      ],
      "marks": 10,
      "answers": [
        "(a) A — (iii) Apple",
        "(b) D — (iv) Dog",
        "(c) K — (i) Kite",
        "(d) S — (v) Sun",
        "(e) One — (ii) 1"
      ]
    },
    "wordMeaning": [
      {
        "id": "ppe-st-wm1",
        "chapterId": "pp-eng-u2",
        "word": "Apple",
        "meaning": "আপেল",
        "marks": 1
      },
      {
        "id": "ppe-st-wm2",
        "chapterId": "pp-eng-u4",
        "word": "Sun",
        "meaning": "সূর্য",
        "marks": 1
      },
      {
        "id": "ppe-st-wm3",
        "chapterId": "pp-eng-u7",
        "word": "Green",
        "meaning": "সবুজ",
        "marks": 1
      },
      {
        "id": "ppe-st-wm4",
        "chapterId": "pp-eng-u8",
        "word": "Bird",
        "meaning": "পাখি",
        "marks": 1
      },
      {
        "id": "ppe-st-wm5",
        "chapterId": "pp-eng-u9",
        "word": "Star",
        "meaning": "তারা",
        "marks": 1
      }
    ],
    "shortQuestions": [
      {
        "id": "ppe-st-s1",
        "chapterId": "pp-eng-u2",
        "question": "Write the small letters for: A, B, C, D, E.",
        "answer": "a, b, c, d, e.",
        "marks": 2
      },
      {
        "id": "ppe-st-s2",
        "chapterId": "pp-eng-u5",
        "question": "Write the last 3 letters of the English alphabet.",
        "answer": "X, Y, Z.",
        "marks": 2
      },
      {
        "id": "ppe-st-s3",
        "chapterId": "pp-eng-u6",
        "question": "Write the numbers from 1 to 5 in figures.",
        "answer": "1, 2, 3, 4, 5.",
        "marks": 2
      },
      {
        "id": "ppe-st-s4",
        "chapterId": "pp-eng-u7",
        "question": "Name two primary colors in English.",
        "answer": "Red and Blue (or Green, Yellow).",
        "marks": 2
      },
      {
        "id": "ppe-st-s5",
        "chapterId": "pp-eng-u9",
        "question": "What should we say to greet our teacher in the morning?",
        "answer": "Good morning, Teacher.",
        "marks": 2
      }
    ],
    "broadQuestions": [
      {
        "id": "ppe-st-b1",
        "chapterId": "pp-eng-u2",
        "question": "Write the first 5 capital letters (A to E) and one word starting with each letter.",
        "answer": "A - Apple, B - Ball, C - Cat, D - Dog, E - Egg.",
        "marks": 5
      }
    ],
    "poemCompletion": [
      {
        "id": "ppe-st-pc1",
        "chapterId": "pp-eng-u9",
        "title": "Jump Jump",
        "poet": "NCTB Pre-Primary Rhyme (পৃ. ১০৪)",
        "prompt": "Write the 4 lines of the rhyme 'Jump Jump':",
        "lines": [
          "Jump here, Jump there",
          "Jump up, Jump down",
          "Wave your arms, Kick your legs",
          "And turn around."
        ],
        "marks": 5
      }
    ]
  },
  "class-1-bangla": {
    "id": "c1-b",
    "classId": "class-1",
    "subject": "বাংলা",
    "mcq": [
      {
        "id": "c1b-st-m1",
        "chapterId": "c1-b-u2",
        "question": "‘আতা গাছে তোতা পাখি’ ছড়ায় ডালিম গাছে কী আছে?",
        "options": [
          "মউ",
          "মৌমাছি",
          "ফুল",
          "কাঁঠাল"
        ],
        "answer": "মউ",
        "marks": 1
      },
      {
        "id": "c1b-st-m2",
        "chapterId": "c1-b-u3",
        "question": "বাংলা বর্ণমালায় মোট স্বরবর্ণ কয়টি?",
        "options": [
          "৯টি",
          "১০টি",
          "১১টি",
          "১২টি"
        ],
        "answer": "১১টি",
        "marks": 1
      },
      {
        "id": "c1b-st-m3",
        "chapterId": "c1-b-u6",
        "question": "বাংলা বর্ণমালায় মোট ব্যঞ্জনবর্ণ কয়টি?",
        "options": [
          "৩৫টি",
          "৩৭টি",
          "৩৯টি",
          "৪০টি"
        ],
        "answer": "৩৯টি",
        "marks": 1
      },
      {
        "id": "c1b-st-m4",
        "chapterId": "c1-b-u9",
        "question": "কয় মাসে এক বছর হয়?",
        "options": [
          "১০ মাসে",
          "১১ মাসে",
          "১২ মাসে",
          "১৪ মাসে"
        ],
        "answer": "১২ মাসে",
        "marks": 1
      },
      {
        "id": "c1b-st-m5",
        "chapterId": "c1-b-u10",
        "question": "আমাদের মহান বিজয় দিবস কবে?",
        "options": [
          "২১শে ফেব্রুয়ারি",
          "২৫শে মার্চ",
          "২৬শে মার্চ",
          "১৬ই ডিসেম্বর"
        ],
        "answer": "১৬ই ডিসেম্বর",
        "marks": 1
      }
    ],
    "fillInTheBlanks": [
      {
        "id": "c1b-st-f1",
        "chapterId": "c1-b-u4",
        "sentence": "গাছের তলায় ব্যাঙের ____।",
        "answer": "ছাতা",
        "marks": 1
      },
      {
        "id": "c1b-st-f2",
        "chapterId": "c1-b-u7",
        "sentence": "ভোর হলো দোর খোলো, ____ ওঠ রে!",
        "answer": "খুকুমণি",
        "marks": 1
      },
      {
        "id": "c1b-st-f3",
        "chapterId": "c1-b-u8",
        "sentence": "মেঘের কোলে ____ হেসেছে, বাদল গেছে টুটি।",
        "answer": "রোদ",
        "marks": 1
      },
      {
        "id": "c1b-st-f4",
        "chapterId": "c1-b-u9",
        "sentence": "আমাদের দেশের নাম ____।",
        "answer": "বাংলাদেশ",
        "marks": 1
      },
      {
        "id": "c1b-st-f5",
        "chapterId": "c1-b-u10",
        "sentence": "মুক্তিযোদ্ধারা দেশের জন্য ____ মাস ধরে যুদ্ধ করেছেন।",
        "answer": "৯",
        "marks": 1
      }
    ],
    "trueFalse": [
      {
        "id": "c1b-st-tf1",
        "chapterId": "c1-b-u2",
        "lessonId": "c1-b-u2-l2",
        "statement": "মিথ্যা কথা বলায় সত্যিই বাঘ এলে গ্রামবাসীরা রাখালকে বাঁচাতে আসেনি।",
        "isTrue": true,
        "answer": "শুদ্ধ",
        "marks": 1
      },
      {
        "id": "c1b-st-tf2",
        "chapterId": "c1-b-u4",
        "lessonId": "c1-b-u4-l1",
        "statement": "বাংলা বর্ণমালায় মোট ৯টি কারচিহ্ন রয়েছে।",
        "isTrue": false,
        "answer": "অশুদ্ধ (সঠিক: আ-কার থেকে ঔ-কার পর্যন্ত মোট ১০টি কারচিহ্ন রয়েছে।)",
        "marks": 1
      },
      {
        "id": "c1b-st-tf3",
        "chapterId": "c1-b-u8",
        "lessonId": "c1-b-u8-l1",
        "statement": "পিঁপড়া লোকটির হাতে কামড় দিয়ে পায়রাকে বাঁচিয়েছিল।",
        "isTrue": false,
        "answer": "অশুদ্ধ (সঠিক: পিঁপড়া লোকটির পায়ে জোরে কামড় দিয়ে পায়রাকে বাঁচিয়েছিল।)",
        "marks": 1
      },
      {
        "id": "c1b-st-tf4",
        "chapterId": "c1-b-u9",
        "lessonId": "c1-b-u9-l1",
        "statement": "ইলিশ মাছ ডিম দেওয়ার সময় সাগর থেকে নদীতে আসে।",
        "isTrue": true,
        "answer": "শুদ্ধ",
        "marks": 1
      },
      {
        "id": "c1b-st-tf5",
        "chapterId": "c1-b-u10",
        "lessonId": "c1-b-u10-l1",
        "statement": "১৯৭১ সালের ১৬ই ডিসেম্বর বাংলাদেশের বিজয় দিবস।",
        "isTrue": true,
        "answer": "শুদ্ধ",
        "marks": 1
      }
    ],
    "wordMeaning": [
      {
        "id": "c1b-st-w1",
        "chapterId": "c1-b-u3",
        "word": "ঊর্মি",
        "meaning": "ঢেউ",
        "marks": 1
      },
      {
        "id": "c1b-st-w2",
        "chapterId": "c1-b-u3",
        "word": "ঐরাবত",
        "meaning": "হাতি",
        "marks": 1
      },
      {
        "id": "c1b-st-w3",
        "chapterId": "c1-b-u5",
        "word": "রবি",
        "meaning": "সূর্য",
        "marks": 1
      },
      {
        "id": "c1b-st-w4",
        "chapterId": "c1-b-u5",
        "word": "সড়ক",
        "meaning": "রাস্তা",
        "marks": 1
      },
      {
        "id": "c1b-st-w5",
        "chapterId": "c1-b-u10",
        "word": "যুদ্ধ",
        "meaning": "লড়াই",
        "marks": 1
      }
    ],
    "matching": {
      "id": "c1b-st-mat",
      "chapterId": "c1-b-u8",
      "lessonId": "c1-b-u8-l2",
      "left": [
        "(ক) নদী",
        "(খ) পাখি",
        "(গ) সবুজ",
        "(ঘ) ঝড়",
        "(ঙ) ঘুম"
      ],
      "right": [
        "(i) পাতা",
        "(ii) বিছানা",
        "(iii) নৌকা",
        "(iv) গান",
        "(v) বাতাস"
      ],
      "marks": 5,
      "answers": [
        "(ক) নদী — (iii) নৌকা",
        "(খ) পাখি — (iv) গান",
        "(গ) সবুজ — (i) পাতা",
        "(ঘ) ঝড় — (v) বাতাস",
        "(ঙ) ঘুম — (ii) বিছানা"
      ]
    },
    "shortQuestions": [
      {
        "id": "c1b-st-s1",
        "chapterId": "c1-b-u1",
        "question": "সকালে ঘুম থেকে উঠে আমরা কী কী করি?",
        "answer": "সকালে উঠে দাঁত মাজি, হাত-মুখ ধুই, গোসল করি, চুল আঁচড়াই, খাবার খাই ও বই গোছাই।",
        "marks": 2
      },
      {
        "id": "c1b-st-s2",
        "chapterId": "c1-b-u7",
        "question": "ঝড়ের দিনে মামার দেশে কী কুড়াতে সুখ?",
        "answer": "ঝড়ের দিনে মামার দেশে আম কুড়াতে সুখ।",
        "marks": 2
      },
      {
        "id": "c1b-st-s3",
        "chapterId": "c1-b-u8",
        "question": "পায়রা কেমন করে পিঁপড়াকে বাঁচাতে পারল?",
        "answer": "পায়রা গাছ থেকে একটি পাতা পানিতে ফেলে দিয়েছিল এবং পিঁপড়া সেই পাতার ওপর উঠে ভেসে প্রাণে বাঁচল।",
        "marks": 2
      },
      {
        "id": "c1b-st-s4",
        "chapterId": "c1-b-u9",
        "question": "আমাদের জাতীয় পাখি ও জাতীয় মাছের নাম কী?",
        "answer": "আমাদের জাতীয় পাখি দোয়েল এবং জাতীয় মাছ ইলিশ।",
        "marks": 2
      },
      {
        "id": "c1b-st-s5",
        "chapterId": "c1-b-u10",
        "question": "আমাদের স্বাধীনতা দিবস কবে এবং মুক্তিযোদ্ধা কাদের বলে?",
        "answer": "২৬শে মার্চ আমাদের স্বাধীনতা দিবস। যাঁরা দেশকে মুক্ত করতে যুদ্ধ করেন তাঁদের মুক্তিযোদ্ধা বলে।",
        "marks": 2
      }
    ],
    "broadQuestions": [
      {
        "id": "c1b-st-b1",
        "chapterId": "c1-b-u9",
        "question": "আমাদের দেশ সম্পর্কে ৩টি বাক্য লেখো।",
        "answer": "১. আমাদের দেশের নাম বাংলাদেশ। ২. এ দেশের আকাশ নীল এবং পাহাড় ও মাঠ সবুজ। ৩. দোয়েল আমাদের জাতীয় পাখি এবং খালবিলে অনেক মাছ পাওয়া যায়।",
        "marks": 5
      },
      {
        "id": "c1b-st-b2",
        "chapterId": "c1-b-u10",
        "question": "আমাদের মুক্তিযুদ্ধ সম্পর্কে ৩টি বাক্য লেখো।",
        "answer": "১. ১৯৭১ সালের ২৫শে মার্চ পাকিস্তানি মিলিটারি হামলা করলে ২৬শে মার্চ মুক্তিযুদ্ধ শুরু হয়। ২. মুক্তিযোদ্ধারা ৯ মাস ধরে সাহসিকতার সাথে যুদ্ধ করেছেন। ৩. ১৬ই ডিসেম্বর আমরা বিজয় লাভ করি ও বাংলাদেশ স্বাধীন হয়।",
        "marks": 5
      }
    ],
    "poemCompletion": [
      {
        "id": "c1b-st-poem1",
        "chapterId": "c1-b-u7",
        "title": "মামার বাড়ি",
        "poet": "জসীমউদ্দীন",
        "prompt": "কবির নামসহ ‘মামার বাড়ি’ কবিতার প্রথম ৪ চরণ লেখো:",
        "lines": [
          "আয় ছেলেরা, আয় মেয়েরা,",
          "ফুল তুলিতে যাই,",
          "ফুলের মালা গলায় দিয়ে",
          "মামার বাড়ি যাই।",
          "ঝড়ের দিনে মামার দেশে",
          "আম কুড়াতে সুখ",
          "পাকা জামের শাখায় উঠি",
          "রঙিন করি মুখ।"
        ],
        "marks": 5
      }
    ]
  },
  "class-1-english": {
    "id": "c1-e",
    "classId": "class-1",
    "subject": "English",
    "mcq": [
      {
        "id": "c1e-st-m1",
        "chapterId": "c1-e-u1",
        "question": "What do we say when we meet our teacher in the morning?",
        "options": [
          "Good morning",
          "Good night",
          "Goodbye",
          "Come in"
        ],
        "answer": "Good morning",
        "marks": 2
      },
      {
        "id": "c1e-st-m2",
        "chapterId": "c1-e-u2",
        "question": "Which word starts with the letter 'e' in Lesson 6?",
        "options": [
          "eagle",
          "apple",
          "kite",
          "sun"
        ],
        "answer": "eagle",
        "marks": 2
      },
      {
        "id": "c1e-st-m3",
        "chapterId": "c1-e-u3",
        "question": "When a teacher says 'Open your book, please', what do you do?",
        "options": [
          "Open your book",
          "Stand up",
          "Close the door",
          "Look at the floor"
        ],
        "answer": "Open your book",
        "marks": 2
      },
      {
        "id": "c1e-st-m4",
        "chapterId": "c1-e-u4",
        "question": "Which one do we use to cross a busy city road safely?",
        "options": [
          "A zebra crossing",
          "A river",
          "A boat",
          "A mat"
        ],
        "answer": "A zebra crossing",
        "marks": 2
      },
      {
        "id": "c1e-st-m5",
        "chapterId": "c1-e-u5",
        "question": "Which sound does a cow make in 'Animal Sounds'?",
        "options": [
          "Moo, moo, moo",
          "Woof, woof, woof",
          "Quack, quack, quack",
          "Meow, meow, meow"
        ],
        "answer": "Moo, moo, moo",
        "marks": 2
      }
    ],
    "fillInTheBlanks": [
      {
        "id": "c1e-st-f1",
        "chapterId": "c1-e-u1",
        "sentence": "Good ____, students.",
        "answer": "morning",
        "marks": 2
      },
      {
        "id": "c1e-st-f2",
        "chapterId": "c1-e-u2",
        "sentence": "a for ____ and b for ball.",
        "answer": "apple",
        "marks": 2
      },
      {
        "id": "c1e-st-f3",
        "chapterId": "c1-e-u3",
        "sentence": "Stand ____, please.",
        "answer": "up",
        "marks": 2
      },
      {
        "id": "c1e-st-f4",
        "chapterId": "c1-e-u4",
        "sentence": "Hi! I'm Rita. What's your ____?",
        "answer": "name",
        "marks": 2
      },
      {
        "id": "c1e-st-f5",
        "chapterId": "c1-e-u5",
        "sentence": "Baby Spider lives in its ____.",
        "answer": "web",
        "marks": 2
      }
    ],
    "trueFalse": [
      {
        "id": "c1e-st-tf1",
        "chapterId": "c1-e-u1",
        "lessonId": "c1-e-u1-l3",
        "statement": "In 'Two Little Blackbirds', the two birds are Peter and Paul.",
        "isTrue": true,
        "answer": "True",
        "marks": 1
      },
      {
        "id": "c1e-st-tf2",
        "chapterId": "c1-e-u2",
        "lessonId": "c1-e-u2-l4",
        "statement": "The word 'zebra' starts with the letter 'x'.",
        "isTrue": false,
        "answer": "False (Zebra starts with 'z', and 'x-ray' starts with 'x'.)",
        "marks": 1
      },
      {
        "id": "c1e-st-tf3",
        "chapterId": "c1-e-u3",
        "lessonId": "c1-e-u3-l2",
        "statement": "In the Simon says game, students follow instructions only when it starts with 'Simon says'.",
        "isTrue": true,
        "answer": "True",
        "marks": 1
      },
      {
        "id": "c1e-st-tf4",
        "chapterId": "c1-e-u4",
        "lessonId": "c1-e-u4-l1",
        "statement": "A boat and a bridge are seen in the village lesson.",
        "isTrue": true,
        "answer": "True",
        "marks": 1
      },
      {
        "id": "c1e-st-tf5",
        "chapterId": "c1-e-u5",
        "lessonId": "c1-e-u5-l2",
        "statement": "Father Rabbit lives in a cowshed.",
        "isTrue": false,
        "answer": "False (Father Rabbit lives in a burrow, and Mummy Cow lives in a cowshed.)",
        "marks": 1
      }
    ],
    "matching": {
      "id": "c1e-st-mat1",
      "chapterId": "c1-e-u5",
      "lessonId": "c1-e-u5-l1",
      "left": [
        "(a) The dog says",
        "(b) The cat says",
        "(c) The duck says",
        "(d) The mouse says",
        "(e) The cow says"
      ],
      "right": [
        "(i) quack, quack, quack",
        "(ii) moo, moo, moo",
        "(iii) woof, woof, woof",
        "(iv) meow, meow, meow",
        "(v) squeak, squeak, squeak"
      ],
      "marks": 5,
      "answers": [
        "(a) The dog says — (iii) woof, woof, woof",
        "(b) The cat says — (iv) meow, meow, meow",
        "(c) The duck says — (i) quack, quack, quack",
        "(d) The mouse says — (v) squeak, squeak, squeak",
        "(e) The cow says — (ii) moo, moo, moo"
      ]
    },
    "wordMeaning": [
      {
        "id": "c1e-st-w1",
        "chapterId": "c1-e-u1",
        "word": "Morning",
        "meaning": "সকাল",
        "marks": 1
      },
      {
        "id": "c1e-st-w2",
        "chapterId": "c1-e-u2",
        "word": "Lotus",
        "meaning": "পদ্ম ফুল",
        "marks": 1
      },
      {
        "id": "c1e-st-w3",
        "chapterId": "c1-e-u3",
        "word": "Shoulder",
        "meaning": "কাঁধ",
        "marks": 1
      },
      {
        "id": "c1e-st-w4",
        "chapterId": "c1-e-u4",
        "word": "Bridge",
        "meaning": "সেতু",
        "marks": 1
      },
      {
        "id": "c1e-st-w5",
        "chapterId": "c1-e-u5",
        "word": "Nest",
        "meaning": "পাখির বাসা",
        "marks": 1
      }
    ],
    "shortQuestions": [
      {
        "id": "c1e-st-s1",
        "chapterId": "c1-e-u1",
        "question": "How do you answer when someone asks 'How are you?'",
        "answer": "I am fine, thank you. And you?",
        "marks": 2
      },
      {
        "id": "c1e-st-s2",
        "chapterId": "c1-e-u2",
        "question": "Write two words beginning with 'k' and 'l' from Unit 2.",
        "answer": "kite, lotus (also kingfisher, leaf).",
        "marks": 2
      },
      {
        "id": "c1e-st-s3",
        "chapterId": "c1-e-u3",
        "question": "Write two polite classroom instructions from Unit 3.",
        "answer": "Sit down, please. / Open your book, please.",
        "marks": 2
      },
      {
        "id": "c1e-st-s4",
        "chapterId": "c1-e-u4",
        "question": "Name two things you see in the village (Unit 4, Lesson 2).",
        "answer": "A river and a boat (also house, bridge, tree).",
        "marks": 2
      },
      {
        "id": "c1e-st-s5",
        "chapterId": "c1-e-u5",
        "question": "Who are the six members shown on the Family Tree (Unit 5, Lesson 3)?",
        "answer": "Grandmother, Grandfather, Mother, Father, Sister and Brother.",
        "marks": 2
      }
    ],
    "broadQuestions": [
      {
        "id": "c1e-st-b1",
        "chapterId": "c1-e-u2",
        "question": "Write five words from Unit 2 along with their Bangla meanings (apple, eagle, lotus, umbrella, zebra).",
        "answer": "apple = আপেল, eagle = ঈগল, lotus = পদ্ম, umbrella = ছাতা, zebra = জেব্রা।",
        "marks": 5
      }
    ]
  },
  "class-1-math": {
    "id": "c1-m",
    "classId": "class-1",
    "subject": "গণিত",
    "mcq": [
      {
        "id": "c1m-st-m1",
        "chapterId": "c1-m-u3",
        "question": "শূন্যের (০) পরের ও ২-এর আগের সংখ্যা কোনটি?",
        "options": [
          "১",
          "৩",
          "৪",
          "৫"
        ],
        "answer": "১",
        "marks": 2
      },
      {
        "id": "c1m-st-m2",
        "chapterId": "c1-m-u4",
        "question": "রাতুল ৩টি ও মিতু ৪টি ফুল আনলে মোট কতটি ফুল হয়?",
        "options": [
          "৭টি",
          "৬টি",
          "৮টি",
          "৫টি"
        ],
        "answer": "৭টি",
        "marks": 2
      },
      {
        "id": "c1m-st-m3",
        "chapterId": "c1-m-u10",
        "question": "২ দশ ৪ কত হয়?",
        "options": [
          "২৪",
          "৪২",
          "২৬",
          "১৪"
        ],
        "answer": "২৪",
        "marks": 2
      },
      {
        "id": "c1m-st-m4",
        "chapterId": "c1-m-u12",
        "question": "বই বা হোয়াইট বোর্ড দেখতে কোন আকৃতির?",
        "options": [
          "চারকোনা",
          "তিনকোনা",
          "গোল",
          "কোনা নেই"
        ],
        "answer": "চারকোনা",
        "marks": 2
      },
      {
        "id": "c1m-st-m5",
        "chapterId": "c1-m-u17",
        "question": "নিচের কোন নোটটির মান সবচেয়ে বেশি?",
        "options": [
          "১০০ টাকা",
          "৫০ টাকা",
          "২০ টাকা",
          "১০ টাকা"
        ],
        "answer": "১০০ টাকা",
        "marks": 2
      }
    ],
    "fillInTheBlanks": [
      {
        "id": "c1m-st-f1",
        "chapterId": "c1-m-u3",
        "sentence": "এক হাতে মোট ____টি আঙুল থাকে।",
        "answer": "৫",
        "marks": 2
      },
      {
        "id": "c1m-st-f2",
        "chapterId": "c1-m-u4",
        "sentence": "কোনো সংখ্যার সাথে ____ যোগ করলে সংখ্যাটি একই থাকে।",
        "answer": "০",
        "marks": 2
      },
      {
        "id": "c1m-st-f3",
        "chapterId": "c1-m-u6",
        "sentence": "১ দশ ৬ মিলে হয় ____।",
        "answer": "১৬",
        "marks": 2
      },
      {
        "id": "c1m-st-f4",
        "chapterId": "c1-m-u12",
        "sentence": "ফুটবল বা প্লেট দেখতে ____ আকৃতির।",
        "answer": "গোল",
        "marks": 2
      },
      {
        "id": "c1m-st-f5",
        "chapterId": "c1-m-u17",
        "sentence": "দুইটি ১০ টাকার নোট মিলে হয় ____ টাকা।",
        "answer": "২০",
        "marks": 2
      }
    ],
    "matching": {
      "id": "c1m-st-mat1",
      "chapterId": "c1-m-u18",
      "lessonId": "c1-m-u18-l1",
      "left": [
        "(ক) ৪ দশ ১",
        "(খ) ৫ দশ ৭",
        "(গ) ৮ দশ ২",
        "(ঘ) ৭ দশ ৫",
        "(ঙ) ৯ দশ ৫"
      ],
      "right": [
        "(i) ৮২",
        "(ii) ৯৫",
        "(iii) ৪১",
        "(iv) ৫৭",
        "(v) ৭৫"
      ],
      "marks": 5,
      "answers": [
        "(ক) ৪ দশ ১ — (iii) ৪১",
        "(খ) ৫ দশ ৭ — (iv) ৫৭",
        "(গ) ৮ দশ ২ — (i) ৮২",
        "(ঘ) ৭ দশ ৫ — (v) ৭৫",
        "(ঙ) ৯ দশ ৫ — (ii) ৯৫"
      ]
    },
    "shortQuestions": [
      {
        "id": "c1m-st-s1",
        "chapterId": "c1-m-u3",
        "question": "৭ এবং ৪-এর মধ্যে কোন সংখ্যাটি বড়ো ও কোনটি ছোটো?",
        "answer": "৭ বড়ো এবং ৪ ছোটো।",
        "marks": 2
      },
      {
        "id": "c1m-st-s2",
        "chapterId": "c1-m-u5",
        "question": "সিয়ামের ৬টি আপেল ছিল। সে ২টি খেল। কয়টি রইল?",
        "answer": "৬ - ২ = ৪টি আপেল রইল।",
        "marks": 2
      },
      {
        "id": "c1m-st-s3",
        "chapterId": "c1-m-u9",
        "question": "৮, ৯, ১০ সংখ্যাগুলো কথায় লেখো।",
        "answer": "আট, নয়, দশ।",
        "marks": 2
      },
      {
        "id": "c1m-st-s4",
        "chapterId": "c1-m-u13",
        "question": "প্যাটার্নটি পূরণ করো: ১, ২, ১, ২, ১, ২, ____।",
        "answer": "১",
        "marks": 2
      },
      {
        "id": "c1m-st-s5",
        "chapterId": "c1-m-u17",
        "question": "রেজার কাছে ১টি ১০ টাকার নোট ও ১টি ২ টাকার নোট আছে। মোট কত টাকা?",
        "answer": "১০ + ২ = ১২ টাকা।",
        "marks": 2
      }
    ],
    "broadQuestions": [
      {
        "id": "c1m-st-b1",
        "chapterId": "c1-m-u4",
        "question": "মিতুর ১২টি পেন্সিল ছিল। বাবা তাকে আরও ৪টি পেন্সিল দিলেন। এখন তার মোট কয়টি পেন্সিল হলো?",
        "answer": "গাণিতিক বাক্য: ১২ + ৪ = ১৬। অতএব, মিতুর মোট ১৬টি পেন্সিল হলো।",
        "marks": 5
      },
      {
        "id": "c1m-st-b2",
        "chapterId": "c1-m-u15",
        "question": "বিদ্যালয়ের একটি শ্রেণিতে ২৩ জন ছাত্র এবং ২৫ জন ছাত্রী আছে। ওই শ্রেণিতে মোট কতজন ছাত্র-ছাত্রী আছে?",
        "answer": "২৩ + ২৫ = ৪৮। অতএব, মোট ৪৮ জন ছাত্র-ছাত্রী আছে।",
        "marks": 5
      },
      {
        "id": "c1m-st-b3",
        "chapterId": "c1-m-u16",
        "question": "রবি ৩৪ টাকা নিয়ে বাজারে গেল ও সবজি কিনল। এখন তার কাছে ১৪ টাকা আছে। সে কত টাকার সবজি কিনল?",
        "answer": "৩৪ - ১৪ = ২০। অতএব, সে ২০ টাকার সবজি কিনল।",
        "marks": 5
      }
    ]
  },
  "class-2-bangla": {
    "id": "c2-b",
    "classId": "class-2",
    "subject": "বাংলা",
    "mcq": [
      {
        "id": "c2b-st-m1",
        "chapterId": "c2-b-l4",
        "question": "রাক্ষসের প্রাণ কিসের ভেতরে লুকানো ছিল?",
        "options": [
          "টিনের কৌটার ভেতরে",
          "সোনার ঘড়ার ভেতরে",
          "মাটির হাঁড়ির ভেতরে",
          "কাঠের বাক্সের ভেতরে"
        ],
        "answer": "টিনের কৌটার ভেতরে",
        "marks": 1
      },
      {
        "id": "c2b-st-m2",
        "chapterId": "c2-b-l10",
        "question": "‘পরিষ্কার’ শব্দের ‘ষ্ক’ যুক্তবর্ণটি কোন দুটি বর্ণের মিলনে গঠিত?",
        "options": [
          "ষ + ক",
          "স + ক",
          "শ + ক",
          "ক + ষ"
        ],
        "answer": "ষ + ক",
        "marks": 1
      },
      {
        "id": "c2b-st-m3",
        "chapterId": "c2-b-l19",
        "question": "‘প্রজাপতি’ কবিতাটি কোন কবির লেখা?",
        "options": [
          "কাজী নজরুল ইসলাম",
          "রবীন্দ্রনাথ ঠাকুর",
          "সুকুমার বড়ুয়া",
          "সুফিয়া কামাল"
        ],
        "answer": "কাজী নজরুল ইসলাম",
        "marks": 1
      },
      {
        "id": "c2b-st-m4",
        "chapterId": "c2-b-l22",
        "question": "দোকানে দোকানে পুরোনো বছরের দেনা-পাওনা মেটানোর উৎসব কোনটি?",
        "options": [
          "হালখাতা",
          "নবান্ন",
          "পহেলা বৈশাখ",
          "নৌকাবাইচ"
        ],
        "answer": "হালখাতা",
        "marks": 1
      },
      {
        "id": "c2b-st-m5",
        "chapterId": "c2-b-l23",
        "question": "বৈশাখ মাসে আমাদের ছোটো নদীতে জল কেমন থাকে?",
        "options": [
          "হাঁটুজল",
          "গলা সমান",
          "বুক সমান",
          "মাথা সমান"
        ],
        "answer": "হাঁটুজল",
        "marks": 1
      }
    ],
    "fillInTheBlanks": [
      {
        "id": "c2b-st-f1",
        "chapterId": "c2-b-l15",
        "sentence": "মৌমাছি ____ আহরণ করে।",
        "answer": "মধু",
        "marks": 1
      },
      {
        "id": "c2b-st-f2",
        "chapterId": "c2-b-l19",
        "sentence": "প্রজাপতির পাখা ____ রঙিন ও আঁকাবাঁকা।",
        "answer": "ঝিলিমিলি",
        "marks": 1
      },
      {
        "id": "c2b-st-f3",
        "chapterId": "c2-b-l21",
        "sentence": "কার্তিক ও অগ্রহায়ণ মাস মিলে ____ ঋতু হয়।",
        "answer": "হেমন্ত",
        "marks": 1
      },
      {
        "id": "c2b-st-f4",
        "chapterId": "c2-b-l22",
        "sentence": "বাংলা বছরের প্রথম মাস হলো ____।",
        "answer": "বৈশাখ",
        "marks": 1
      },
      {
        "id": "c2b-st-f5",
        "chapterId": "c2-b-l27",
        "sentence": "বাংলাদেশের জাতীয় কবির ডাকনাম ছিল ____।",
        "answer": "দুখু মিয়া",
        "marks": 1
      }
    ],
    "matching": {
      "id": "c2b-st-mat1",
      "chapterId": "c2-b-l15",
      "lessonId": "c2-b-l15-l1",
      "left": [
        "(ক) ছোটো পাখি",
        "(খ) পিপীলিকা",
        "(গ) কৃষক",
        "(ঘ) মৌমাছি",
        "(ঙ) মাঝি"
      ],
      "right": [
        "(i) ফসল ফলানো",
        "(ii) নৌকা বাওয়া",
        "(iii) পাখির বাসা",
        "(iv) খাদ্য সঞ্চয়",
        "(v) মধু আহরণ"
      ],
      "marks": 5,
      "answers": [
        "(ক) ছোটো পাখি — (iii) পাখির বাসা",
        "(খ) পিপীলিকা — (iv) খাদ্য সঞ্চয়",
        "(গ) কৃষক — (i) ফসল ফলানো",
        "(ঘ) মৌমাছি — (v) মধু আহরণ",
        "(ঙ) মাঝি — (ii) নৌকা বাওয়া"
      ]
    },
    "poemCompletion": [
      {
        "id": "c2b-st-pc1",
        "chapterId": "c2-b-l23",
        "title": "আমাদের ছোটো নদী",
        "poet": "রবীন্দ্রনাথ ঠাকুর",
        "prompt": "কবির নামসহ ‘আমাদের ছোটো নদী’ কবিতার প্রথম ৮ লাইন লেখো:",
        "lines": [
          "আমাদের ছোটো নদী চলে বাঁকে বাঁকে,",
          "বৈশাখ মাসে তার হাঁটুজল থাকে।",
          "পার হয়ে যায় গরু, পার হয় গাড়ি,",
          "দুই ধার উঁচু তার, ঢালু তার পাড়ি।",
          "চিকচিক করে বালি, কোথা নাই কাদা,",
          "এক ধারে কাশবন ফুলে ফুলে সাদা।",
          "কিচিমিচি করে সেথা শালিকের ঝাঁক,",
          "রাতে ওঠে থেকে থেকে শেয়ালের হাঁক।"
        ],
        "marks": 5
      }
    ],
    "yuktaborno": [
      {
        "id": "c2b-st-y1",
        "chapterId": "c2-b-l10",
        "cluster": "স্ক",
        "breakdown": "স + ক",
        "word": "স্কুল",
        "sentence": "আমরা প্রতিদিন সকালে স্কুলে যাই।",
        "marks": 1
      },
      {
        "id": "c2b-st-y2",
        "chapterId": "c2-b-l10",
        "cluster": "ন্ধ",
        "breakdown": "ন + ধ",
        "word": "বন্ধু",
        "sentence": "রাজু ও মিতু খুব ভালো বন্ধু।",
        "marks": 1
      },
      {
        "id": "c2b-st-y3",
        "chapterId": "c2-b-l10",
        "cluster": "ন্দ",
        "breakdown": "ন + দ",
        "word": "পছন্দ",
        "sentence": "তিথি খেলতে খুব পছন্দ করে।",
        "marks": 1
      },
      {
        "id": "c2b-st-y4",
        "chapterId": "c2-b-l10",
        "cluster": "ণ্ট",
        "breakdown": "ণ + ট",
        "word": "ঘণ্টা",
        "sentence": "ছুটির ঘণ্টা বাজলে সবাই বাড়ি ফেরে।",
        "marks": 1
      },
      {
        "id": "c2b-st-y5",
        "chapterId": "c2-b-l10",
        "cluster": "স্ত",
        "breakdown": "স + ত",
        "word": "রাস্তা",
        "sentence": "জেব্রা ক্রসিং দিয়ে রাস্তা পার হব।",
        "marks": 1
      }
    ],
    "wordMeaning": [
      {
        "id": "c2b-st-w1",
        "chapterId": "c2-b-l15",
        "word": "তৃণলতা",
        "meaning": "ঘাস ও লতা",
        "marks": 1
      },
      {
        "id": "c2b-st-w2",
        "chapterId": "c2-b-l20",
        "word": "উধাও",
        "meaning": "হারিয়ে যাওয়া",
        "marks": 1
      },
      {
        "id": "c2b-st-w3",
        "chapterId": "c2-b-l22",
        "word": "নববর্ষ",
        "meaning": "নতুন বছর",
        "marks": 1
      },
      {
        "id": "c2b-st-w4",
        "chapterId": "c2-b-l23",
        "word": "হাঁটুজল",
        "meaning": "হাঁটু সমান পানি",
        "marks": 1
      },
      {
        "id": "c2b-st-w5",
        "chapterId": "c2-b-l26",
        "word": "হানাদার",
        "meaning": "আক্রমণকারী",
        "marks": 1
      }
    ],
    "rearrange": [
      {
        "id": "c2b-st-r1",
        "chapterId": "c2-b-l20",
        "jumbled": "খুব / দুটির / বিড়াল / বন্ধুত্ব",
        "correct": "বিড়াল দুটির খুব বন্ধুত্ব।",
        "marks": 1
      },
      {
        "id": "c2b-st-r2",
        "chapterId": "c2-b-l20",
        "jumbled": "ছিল / দেশে / এক / রাখাল / এক",
        "correct": "এক দেশে ছিল এক রাখাল।",
        "marks": 1
      },
      {
        "id": "c2b-st-r3",
        "chapterId": "c2-b-l20",
        "jumbled": "চাষ / গ্রামে / হয় / ফসলের",
        "correct": "গ্রামে ফসলের চাষ হয়।",
        "marks": 1
      },
      {
        "id": "c2b-st-r4",
        "chapterId": "c2-b-l20",
        "jumbled": "মার / আমি / যাব / মেলায় / সাথে",
        "correct": "আমি মার সাথে মেলায় যাব।",
        "marks": 1
      },
      {
        "id": "c2b-st-r5",
        "chapterId": "c2-b-l20",
        "jumbled": "হবে / সাথে / দেখা / বন্ধুদের / আবার",
        "correct": "বন্ধুদের সাথে আবার দেখা হবে।",
        "marks": 1
      }
    ],
    "shortQuestions": [
      {
        "id": "c2b-st-s1",
        "chapterId": "c2-b-l8",
        "question": "সিংহ কীভাবে জালের ফাঁদ থেকে মুক্তি পেয়েছিল?",
        "answer": "ইঁদুর ধারালো দাঁত দিয়ে জালের দড়িগুলো কুটিকুটি করে কেটে দেওয়ায় সিংহ মুক্তি পেয়েছিল।",
        "marks": 2
      },
      {
        "id": "c2b-st-s2",
        "chapterId": "c2-b-l15",
        "question": "ছোটো পাখি তৃণলতা দিয়ে কী বানাবে?",
        "answer": "ছোটো পাখি তৃণলতা দিয়ে নিজের বাসা বানাবে।",
        "marks": 2
      },
      {
        "id": "c2b-st-s3",
        "chapterId": "c2-b-l21",
        "question": "হেমন্ত ঋতুতে কোন উৎসব হয়?",
        "answer": "হেমন্ত ঋতুতে পাকা ধান কাটার পর নবান্ন উৎসব হয় এবং পিঠা-পায়েস তৈরি হয়।",
        "marks": 2
      },
      {
        "id": "c2b-st-s4",
        "chapterId": "c2-b-l23",
        "question": "কোন মাসে ছোটো নদীতে হাঁটুজল থাকে?",
        "answer": "বৈশাখ মাসে ছোটো নদীতে হাঁটুজল থাকে।",
        "marks": 2
      },
      {
        "id": "c2b-st-s5",
        "chapterId": "c2-b-l27",
        "question": "আমাদের জাতীয় কবির নাম কী?",
        "answer": "আমাদের জাতীয় কবির নাম কাজী নজরুল ইসলাম।",
        "marks": 2
      }
    ],
    "broadQuestions": [
      {
        "id": "c2b-st-b1",
        "chapterId": "c2-b-l21",
        "question": "বাংলাদেশের ছয়টি ঋতুর নাম লেখো এবং বসন্তকে কেন ঋতুর রাজা বলা হয় তা ৪টি বাক্যে লেখো।",
        "answer": "বাংলাদেশের ছয়টি ঋতু হলো: গ্রীষ্ম, বর্ষা, শরৎ, হেমন্ত, শীত ও বসন্ত। ফাল্গুন ও চৈত্র মাস নিয়ে বসন্ত ঋতু হয়। এ সময় প্রকৃতি নতুন পাতা ও নানা রঙের ফুলে সাজে এবং কোকিল ডাকে। এ ঋতু সবচেয়ে রঙিন ও মনোরম বলে বসন্তকে ঋতুর রাজা বলা হয়।",
        "marks": 5
      }
    ]
  },
  "class-2-english": {
    "id": "c2-e",
    "classId": "class-2",
    "subject": "English",
    "mcq": [
      {
        "id": "c2e-st-m1",
        "chapterId": "c2-e-u1",
        "question": "How old is Ashim in Unit 1, Lesson 2?",
        "options": [
          "Eight",
          "Seven",
          "Nine",
          "Ten"
        ],
        "answer": "Eight",
        "marks": 2
      },
      {
        "id": "c2e-st-m2",
        "chapterId": "c2-e-u5",
        "question": "Which day begins the week in Unit 5, Lesson 1?",
        "options": [
          "Sunday",
          "Tuesday",
          "Wednesday",
          "Friday"
        ],
        "answer": "Sunday",
        "marks": 2
      },
      {
        "id": "c2e-st-m3",
        "chapterId": "c2-e-u7",
        "question": "What does the yellow traffic light mean?",
        "options": [
          "Wait",
          "Stop",
          "Go",
          "Turn left"
        ],
        "answer": "Wait",
        "marks": 2
      },
      {
        "id": "c2e-st-m4",
        "chapterId": "c2-e-u8",
        "question": "What is Mita's mother Rahela Khatun's job?",
        "options": [
          "Health worker",
          "Teacher",
          "Farmer",
          "Driver"
        ],
        "answer": "Health worker",
        "marks": 2
      },
      {
        "id": "c2e-st-m5",
        "chapterId": "c2-e-u10",
        "question": "What is the moral of 'The crow and the jar'?",
        "options": [
          "If there is a will, there is a way",
          "Honesty is the best policy",
          "Early to bed makes a man healthy",
          "Never tell a lie"
        ],
        "answer": "If there is a will, there is a way",
        "marks": 2
      }
    ],
    "fillInTheBlanks": [
      {
        "id": "c2e-st-f1",
        "chapterId": "c2-e-u2",
        "sentence": "Out comes the ____, big and round.",
        "answer": "sun",
        "marks": 2
      },
      {
        "id": "c2e-st-f2",
        "chapterId": "c2-e-u4",
        "sentence": "I brush my teeth after ____ and dinner.",
        "answer": "breakfast",
        "marks": 2
      },
      {
        "id": "c2e-st-f3",
        "chapterId": "c2-e-u5",
        "sentence": "Rima waters the ____ on Tuesday and Thursday.",
        "answer": "seed",
        "marks": 2
      },
      {
        "id": "c2e-st-f4",
        "chapterId": "c2-e-u8",
        "sentence": "My mother rides a ____ to visit houses in the village.",
        "answer": "motorbike",
        "marks": 2
      },
      {
        "id": "c2e-st-f5",
        "chapterId": "c2-e-u9",
        "sentence": "A hen is a domestic bird that lays ____ for us.",
        "answer": "eggs",
        "marks": 2
      }
    ],
    "trueFalse": [
      {
        "id": "c2e-st-tf1",
        "chapterId": "c2-e-u1",
        "lessonId": "c2-e-u1-l1",
        "statement": "Fatiha lives near the Town Hall in Lesson 1.",
        "isTrue": false,
        "answer": "False (Ashim lives near the Town Hall, and Fatiha lives in Ukilpara.)",
        "marks": 1
      },
      {
        "id": "c2e-st-tf2",
        "chapterId": "c2-e-u3",
        "lessonId": "c2-e-u3-l2",
        "statement": "Hillol borrows a sharpner from Rita in the library.",
        "isTrue": false,
        "answer": "False (Hillol asks Rita to borrow her eraser.)",
        "marks": 1
      },
      {
        "id": "c2e-st-tf3",
        "chapterId": "c2-e-u7",
        "lessonId": "c2-e-u7-l1",
        "statement": "Seven colours make a rainbow.",
        "isTrue": true,
        "answer": "True",
        "marks": 1
      },
      {
        "id": "c2e-st-tf4",
        "chapterId": "c2-e-u8",
        "lessonId": "c2-e-u8-l2",
        "statement": "Mita's brother Kamal is ten years old and in class five.",
        "isTrue": true,
        "answer": "True",
        "marks": 1
      },
      {
        "id": "c2e-st-tf5",
        "chapterId": "c2-e-u9",
        "lessonId": "c2-e-u9-l2",
        "statement": "A tiger eats grass and leaves.",
        "isTrue": false,
        "answer": "False (A tiger eats meat.)",
        "marks": 1
      }
    ],
    "matching": {
      "id": "c2e-st-mat1",
      "chapterId": "c2-e-u9",
      "lessonId": "c2-e-u9-l1",
      "left": [
        "(a) A dog lives in",
        "(b) A cow lives in",
        "(c) A tiger lives in",
        "(d) A monkey lives in",
        "(e) A parrot lives in"
      ],
      "right": [
        "(i) a lair",
        "(ii) a tree hole",
        "(iii) a kennel",
        "(iv) a shed",
        "(v) a tree"
      ],
      "marks": 5,
      "answers": [
        "(a) A dog lives in — (iii) a kennel",
        "(b) A cow lives in — (iv) a shed",
        "(c) A tiger lives in — (i) a lair",
        "(d) A monkey lives in — (v) a tree",
        "(e) A parrot lives in — (ii) a tree hole"
      ]
    },
    "wordMeaning": [
      {
        "id": "c2e-st-w1",
        "chapterId": "c2-e-u2",
        "word": "Seed",
        "meaning": "বীজ",
        "marks": 1
      },
      {
        "id": "c2e-st-w2",
        "chapterId": "c2-e-u3",
        "word": "Eraser",
        "meaning": "রাবার বা মোছার বস্তু",
        "marks": 1
      },
      {
        "id": "c2e-st-w3",
        "chapterId": "c2-e-u7",
        "word": "Rainbow",
        "meaning": "রংধনু",
        "marks": 1
      },
      {
        "id": "c2e-st-w4",
        "chapterId": "c2-e-u8",
        "word": "Farmer",
        "meaning": "কৃষক",
        "marks": 1
      },
      {
        "id": "c2e-st-w5",
        "chapterId": "c2-e-u10",
        "word": "Pebbles",
        "meaning": "ছোট নুড়ি পাথর",
        "marks": 1
      }
    ],
    "shortQuestions": [
      {
        "id": "c2e-st-s1",
        "chapterId": "c2-e-u5",
        "question": "What was in the nest on Sunday in 'Two little birds'?",
        "answer": "On Sunday, there were two eggs in the nest.",
        "marks": 2
      },
      {
        "id": "c2e-st-s2",
        "chapterId": "c2-e-u7",
        "question": "Which traffic light tells a car to go?",
        "answer": "Green light tells a car to go.",
        "marks": 2
      },
      {
        "id": "c2e-st-s3",
        "chapterId": "c2-e-u8",
        "question": "What is the name of Mita's father and what does he do?",
        "answer": "His name is Akbar Ali and he is a farmer.",
        "marks": 2
      },
      {
        "id": "c2e-st-s4",
        "chapterId": "c2-e-u9",
        "question": "What does a cow give us?",
        "answer": "A cow gives us milk.",
        "marks": 2
      },
      {
        "id": "c2e-st-s5",
        "chapterId": "c2-e-u10",
        "question": "How did the thirsty crow raise the water in the jar?",
        "answer": "The crow dropped pebbles into the jar one by one.",
        "marks": 2
      }
    ],
    "broadQuestions": [
      {
        "id": "c2e-st-b1",
        "chapterId": "c2-e-u8",
        "question": "Write 4 simple sentences about 'Myself' following Mita's lesson (Unit 8, Lesson 1).",
        "answer": "1. My name is Mita. 2. I am seven years old. 3. I am a student of class 2. 4. I do my homework in the evening and like to draw pictures.",
        "marks": 5
      }
    ]
  },
  "class-2-math": {
    "id": "c2-m",
    "classId": "class-2",
    "subject": "গণিত",
    "mcq": [
      {
        "id": "c2m-st-m1",
        "chapterId": "c2-m-u1",
        "question": "৭ দশক ৪ একক সমান কত?",
        "options": [
          "৭৪",
          "৪৭",
          "৭৭",
          "৩৪"
        ],
        "answer": "৭৪",
        "marks": 2
      },
      {
        "id": "c2m-st-m2",
        "chapterId": "c2-m-u2",
        "question": "৭৩ + ৫৪ = কত?",
        "options": [
          "১২৭",
          "১২৫",
          "১১৭",
          "১৩৭"
        ],
        "answer": "১২৭",
        "marks": 2
      },
      {
        "id": "c2m-st-m3",
        "chapterId": "c2-m-u3",
        "question": "কোনো সংখ্যাকে ০ দিয়ে গুণ করলে গুণফল সর্বদা কত হয়?",
        "options": [
          "০",
          "১",
          "সেই সংখ্যাটি",
          "১০"
        ],
        "answer": "০",
        "marks": 2
      },
      {
        "id": "c2m-st-m4",
        "chapterId": "c2-m-u5",
        "question": "১ মিটার সমান কত সেন্টিমিটার?",
        "options": [
          "১০০ সেন্টিমিটার",
          "১০ সেন্টিমিটার",
          "৫০ সেন্টিমিটার",
          "১০০০ সেন্টিমিটার"
        ],
        "answer": "১০০ সেন্টিমিটার",
        "marks": 2
      },
      {
        "id": "c2m-st-m5",
        "chapterId": "c2-m-u6",
        "question": "১টি ১০০০ টাকার নোট সমান কতটি ৫০০ টাকার নোট?",
        "options": [
          "২টি",
          "৪টি",
          "৫টি",
          "১০টি"
        ],
        "answer": "২টি",
        "marks": 2
      }
    ],
    "fillInTheBlanks": [
      {
        "id": "c2m-st-f1",
        "chapterId": "c2-m-u1",
        "sentence": "২৩ সংখ্যাটির পরবর্তী বিজোড় সংখ্যা হলো ____।",
        "answer": "২৫",
        "marks": 2
      },
      {
        "id": "c2m-st-f2",
        "chapterId": "c2-m-u2",
        "sentence": "১২ + ____ = ১৬।",
        "answer": "৪",
        "marks": 2
      },
      {
        "id": "c2m-st-f3",
        "chapterId": "c2-m-u3",
        "sentence": "১২ × ৪ = ____।",
        "answer": "৪৮",
        "marks": 2
      },
      {
        "id": "c2m-st-f4",
        "chapterId": "c2-m-u5",
        "sentence": "১ কিলোগ্রাম বা কেজি সমান ____ গ্রাম।",
        "answer": "১০০০",
        "marks": 2
      },
      {
        "id": "c2m-st-f5",
        "chapterId": "c2-m-u7",
        "sentence": "ট্যালি চিহ্নে পঞ্চম সংখ্যাটির জন্য ৪টি খাড়া দাগের ওপর ____ দাগ টানা হয়।",
        "answer": "আড়াআড়ি",
        "marks": 2
      }
    ],
    "matching": {
      "id": "c2m-st-mat1",
      "chapterId": "c2-m-u3",
      "lessonId": "c2-m-u3-l2",
      "left": [
        "(ক) ৬ × ৭",
        "(খ) ৮ × ৫",
        "(গ) ৭ × ৭",
        "(ঘ) ৯ × ৩",
        "(ঙ) ১০ × ৬"
      ],
      "right": [
        "(i) ৪৯",
        "(ii) ৬০",
        "(iii) ৪২",
        "(iv) ৪০",
        "(v) ২৭"
      ],
      "marks": 5,
      "answers": [
        "(ক) ৬ × ৭ — (iii) ৪২",
        "(খ) ৮ × ৫ — (iv) ৪০",
        "(গ) ৭ × ৭ — (i) ৪৯",
        "(ঘ) ৯ × ৩ — (v) ২৭",
        "(ঙ) ১০ × ৬ — (ii) ৬০"
      ]
    },
    "shortQuestions": [
      {
        "id": "c2m-st-s1",
        "chapterId": "c2-m-u1",
        "question": "৩৫৬ সংখ্যাটিতে প্রতিটি অঙ্কের স্থানীয় মান লেখো।",
        "answer": "৩ শতক = ৩০০, ৫ দশক = ৫০ এবং ৬ একক = ৬।",
        "marks": 2
      },
      {
        "id": "c2m-st-s2",
        "chapterId": "c2-m-u2",
        "question": "বিয়োগ করো: ৫৩৪ - ৭৫ = কত?",
        "answer": "৪৫৯",
        "marks": 2
      },
      {
        "id": "c2m-st-s3",
        "chapterId": "c2-m-u4",
        "question": "চারকোনা (চতুর্ভুজ) আকৃতির দুটি বাস্তব বস্তুর নাম লেখো।",
        "answer": "বই ও ম্যাচের বাক্স (বা ইট)।",
        "marks": 2
      },
      {
        "id": "c2m-st-s4",
        "chapterId": "c2-m-u5",
        "question": "জ্যৈষ্ঠ মাসের পরের বাংলা মাস কোনটি এবং অগাস্ট মাসের আগের ইংরেজি মাস কোনটি?",
        "answer": "জ্যৈষ্ঠ মাসের পরের মাস আষাঢ় এবং আগস্ট মাসের আগের মাস জুলাই।",
        "marks": 2
      },
      {
        "id": "c2m-st-s5",
        "chapterId": "c2-m-u6",
        "question": "বাংলাদেশে ধাতব মুদ্রা বা কয়েন কত প্রকারের ও কী কী?",
        "answer": "১ টাকা, ২ টাকা ও ৫ টাকার ধাতব মুদ্রা (কয়েন) রয়েছে।",
        "marks": 2
      }
    ],
    "broadQuestions": [
      {
        "id": "c2m-st-b1",
        "chapterId": "c2-m-u2",
        "question": "একটি বিদ্যালয়ে ২য় শ্রেণিতে ১৩৬ জন ছাত্র এবং ১২০ জন ছাত্রী আছে। ২য় শ্রেণিতে মোট কত জন শিক্ষার্থী আছে?",
        "answer": "ছাত্র আছে = ১৩৬ জন\nছাত্রী আছে = ১২০ জন\nমোট শিক্ষার্থী = ১৩৬ + ১২০ = ২৫৬ জন।\nউত্তর: ২৫৬ জন।",
        "marks": 5
      },
      {
        "id": "c2m-st-b2",
        "chapterId": "c2-m-u3",
        "question": "রফি একদিনে একটি বইয়ের ৯ পৃষ্ঠা পড়ে। সে ৮ দিনে ওই বইয়ের কত পৃষ্ঠা পড়বে?",
        "answer": "১ দিনে পড়ে = ৯ পৃষ্ঠা\nঅতএব, ৮ দিনে পড়ে = ৯ × ৮ = ৭২ পৃষ্ঠা।\nউত্তর: ৭২ পৃষ্ঠা।",
        "marks": 5
      },
      {
        "id": "c2m-st-b3",
        "chapterId": "c2-m-u6",
        "question": "ইভা ৪৫ টাকায় ১ হালি ডিম এবং ৬৫ টাকায় ১ প্যাকেট বিস্কুট কিনল। সে মোট কত টাকা খরচ করল?",
        "answer": "ডিমের দাম = ৪৫ টাকা\nবিস্কুটের দাম = ৬৫ টাকা\nমোট খরচ = ৪৫ + ৬৫ = ১১০ টাকা।\nউত্তর: ১১০ টাকা।",
        "marks": 5
      }
    ]
  },
  "class-3-bangla": {
    "id": "c3-b",
    "classId": "class-3",
    "subject": "বাংলা",
    "mcq": [
      {
        "id": "c3b-m1",
        "chapterId": "c3-b-l7",
        "question": "শরতের দুপুরে পিঁপড়া কেন খাবার সংগ্রহ করছিল?",
        "options": [
          "শীতকালে ঘর থেকে বের হতে পারবে না বলে",
          "ঘাসফড়িংকে উপহার দেওয়ার জন্য",
          "মেলায় বিক্রি করার জন্য",
          "খেলাধুলা করার পর ক্ষুধা লেগেছিল বলে"
        ],
        "answer": "শীতকালে ঘর থেকে বের হতে পারবে না বলে",
        "marks": 2
      },
      {
        "id": "c3b-m2",
        "chapterId": "c3-b-l20",
        "question": "ঢাকাই মসলিন শাড়ি অনায়াসে কিসের ভেতর দিয়ে গলানো যেত?",
        "options": [
          "আংটির ভেতর দিয়ে",
          "কাঠের বাক্সের ভেতর দিয়ে",
          "বাঁশের বাঁশির ভেতর দিয়ে",
          "মাটির কলসির ভেতর দিয়ে"
        ],
        "answer": "আংটির ভেতর দিয়ে",
        "marks": 2
      },
      {
        "id": "c3b-m3",
        "chapterId": "c3-b-l27",
        "question": "১৯৭১ সালের ২৫শে মার্চ রাতে প্রথম সশস্ত্র প্রতিরোধ গড়ে তোলা হয় কোথায়?",
        "options": [
          "রাজারবাগ পুলিশ লাইন্সে",
          "লালবাগ কেল্লায়",
          "সোনারগাঁও জাদুঘরে",
          "চট্টগ্রাম বন্দরে"
        ],
        "answer": "রাজারবাগ পুলিশ লাইন্সে",
        "marks": 2
      }
    ],
    "fillInTheBlanks": [
      {
        "id": "c3b-f1",
        "chapterId": "c3-b-l7",
        "sentence": "সময়ের কাজ সময়ে না করলে ____ তো তোমাকে পেতেই হবে।",
        "answer": "কষ্ট",
        "marks": 2
      },
      {
        "id": "c3b-f2",
        "chapterId": "c3-b-l18",
        "sentence": "১৯৫২ সালের ____ ছাত্র-ছাত্রীরা ঢাকা বিশ্ববিদ্যালয়ে জড়ো হলো।",
        "answer": "২১শে ফেব্রুয়ারি",
        "marks": 2
      },
      {
        "id": "c3b-f3",
        "chapterId": "c3-b-l20",
        "sentence": "মসলিন কাপড়ের সুতা তৈরি হতো ____ তুলা থেকে।",
        "answer": "ফুটি",
        "marks": 2
      }
    ],
    "matching": {
      "left": [
        "(ক) শীতলক্ষ্যা",
        "(খ) পিঁপড়া",
        "(গ) সুফিয়া কামাল",
        "(ঘ) কাজী নজরুল ইসলাম",
        "(ঙ) পাগলা ঘণ্টা"
      ],
      "right": [
        "(i) ‘আমি হব’ কবিতার কবি",
        "(ii) রাজারবাগে পুলিশকে সতর্ক করার ঘণ্টা",
        "(iii) গরমকাল থেকেই খাবার সঞ্চয় করে",
        "(iv) ঢাকাই মসলিনের জন্য উপযোগী নদী",
        "(v) ‘আজিকার শিশু’ কবিতার কবি"
      ],
      "marks": 5,
      "answers": [
        "(ক) শীতলক্ষ্যা — (iv) ঢাকাই মসলিনের জন্য উপযোগী নদী",
        "(খ) পিঁপড়া — (iii) গরমকাল থেকেই খাবার সঞ্চয় করে",
        "(গ) সুফিয়া কামাল — (v) ‘আজিকার শিশু’ কবিতার কবি",
        "(ঘ) কাজী নজরুল ইসলাম — (i) ‘আমি হব’ কবিতার কবি",
        "(ঙ) পাগলা ঘণ্টা — (ii) রাজারবাগে পুলিশকে সতর্ক করার ঘণ্টা"
      ]
    },
    "shortQuestions": [
      {
        "id": "c3b-s1",
        "chapterId": "c3-b-l7",
        "question": "ঘাসফড়িং শীতকালে খাবারের জন্য কেন পিঁপড়ার বাসায় গিয়েছিল?",
        "answer": "ঘাসফড়িং গরমকালে খাবার সংগ্রহ না করে খেলাধুলা আর গান গেয়ে কাটিয়েছিল; তাই শীতে খাবার না পেয়ে সে পিঁপড়ার বাসায় গিয়েছিল।",
        "marks": 3
      },
      {
        "id": "c3b-s2",
        "chapterId": "c3-b-l21",
        "question": "হজরত আবু বকর (রা.) কীভাবে হাবশি ক্রীতদাস বেলাল (রা.)-কে মুক্ত করেছিলেন?",
        "answer": "উত্তপ্ত বালুতে শাস্তিরত বেলাল (রা.)-কে দেখে আবু বকর (রা.) তাঁর মনিবের কাছ থেকে অর্থের বিনিময়ে কিনে তাঁকে মুক্ত করে দেন।",
        "marks": 3
      }
    ],
    "broadQuestions": [
      {
        "id": "c3b-b1",
        "chapterId": "c3-b-l20",
        "question": "বাংলার ঐতিহ্যবাহী ঢাকাই মসলিন সম্পর্কে ৫টি বাক্যে লেখো।",
        "answer": "১. ঢাকাই মসলিন বাংলার প্রাচীন ও বিশ্ববিখ্যাত সূক্ষ্ম কাপড়। ২. ঢাকার সোনারগাঁ অঞ্চলের তাঁতিরা ফুটি তুলা থেকে চরকায় মিহি সুতা কেটে এটি বুনতেন। ৩. শীতলক্ষ্যা নদীর পানি ও বাতাস মসলিন বুননের জন্য উপযোগী ছিল। ৪. মসলিন শাড়ি এতটাই স্বচ্ছ ও সূক্ষ্ম ছিল যে আংটির ভেতর দিয়ে অনায়াসে গলানো যেত। ৫. গবেষক ও বিজ্ঞানীদের প্রচেষ্টায় এখন আবার নতুন মসলিন তৈরি হচ্ছে।",
        "marks": 5
      }
    ],
    "yuktaborno": [
      {
        "id": "c3b-y1",
        "chapterId": "c3-b-l7",
        "cluster": "জ্ঞ",
        "breakdown": "জ + ঞ",
        "word": "জিজ্ঞাসা",
        "sentence": "ঘাসফড়িং পিঁপড়াকে তার কাজের কথা জিজ্ঞাসা করল।",
        "marks": 3
      },
      {
        "id": "c3b-y2",
        "chapterId": "c3-b-l20",
        "cluster": "স্ব",
        "breakdown": "স + ব",
        "word": "স্বচ্ছ",
        "sentence": "মসলিন ছিল অত্যন্ত স্বচ্ছ ও মসৃণ কাপড়।",
        "marks": 3
      }
    ]
  },
  "class-3-english": {
    "id": "c3-e",
    "classId": "class-3",
    "subject": "English",
    "mcq": [
      {
        "id": "c3e-m1",
        "chapterId": "c3-e-u1",
        "question": "Where does Jerin study?",
        "options": [
          "Mohonpur Government Primary School",
          "Chechua Government Primary School",
          "Dhaka Ideal School",
          "Chittagong High School"
        ],
        "answer": "Mohonpur Government Primary School",
        "marks": 1
      },
      {
        "id": "c3e-m2",
        "chapterId": "c3-e-u2",
        "question": "What is Sabiha's father's profession?",
        "options": [
          "Teacher",
          "Doctor",
          "Banker",
          "Shopkeeper"
        ],
        "answer": "Teacher",
        "marks": 1
      },
      {
        "id": "c3e-m3",
        "chapterId": "c3-e-u5",
        "question": "What is the name of Porshi's school in Kushtia?",
        "options": [
          "Chechua Government Primary School",
          "Mohonpur Government Primary School",
          "Dhanmondi Primary School",
          "Kazipara Government Primary School"
        ],
        "answer": "Chechua Government Primary School",
        "marks": 1
      },
      {
        "id": "c3e-m4",
        "chapterId": "c3-e-u6",
        "question": "Why should we wash our hands properly with soap and water?",
        "options": [
          "To spread germs",
          "To clean germs and stay healthy",
          "To waste clean water",
          "To spoil food"
        ],
        "answer": "To clean germs and stay healthy",
        "marks": 1
      },
      {
        "id": "c3e-m5",
        "chapterId": "c3-e-u8",
        "question": "What was the ant carrying to her house in the summer?",
        "options": [
          "A green leaf",
          "An ear of corn",
          "A small pebble",
          "A flower"
        ],
        "answer": "An ear of corn",
        "marks": 1
      }
    ],
    "fillInTheBlanks": [
      {
        "id": "c3e-f1",
        "chapterId": "c3-e-u1",
        "sentence": "My name is Jerin. I am ____ years old.",
        "answer": "8 / eight",
        "marks": 1
      },
      {
        "id": "c3e-f2",
        "chapterId": "c3-e-u2",
        "sentence": "Sabiha's mother, Mrs. Afroza Begum, is a ____.",
        "answer": "banker",
        "marks": 1
      },
      {
        "id": "c3e-f3",
        "chapterId": "c3-e-u5",
        "sentence": "Rani joins lessons outside the classroom in a ____.",
        "answer": "wheelchair",
        "marks": 1
      },
      {
        "id": "c3e-f4",
        "chapterId": "c3-e-u6",
        "sentence": "Always wash your hands with clean water and ____.",
        "answer": "soap",
        "marks": 1
      },
      {
        "id": "c3e-f5",
        "chapterId": "c3-e-u7",
        "sentence": "Always ____ the tap when you brush your teeth.",
        "answer": "turn off",
        "marks": 1
      }
    ],
    "trueFalse": [
      {
        "id": "c3e-tf1",
        "chapterId": "c3-e-u1",
        "statement": "Jerin is in class 3 at Mohonpur Government Primary School.",
        "isTrue": true,
        "answer": "True",
        "marks": 1
      },
      {
        "id": "c3e-tf2",
        "chapterId": "c3-e-u2",
        "statement": "Sabiha's mother Mrs. Afroza Begum is a banker.",
        "isTrue": true,
        "answer": "True",
        "marks": 1
      },
      {
        "id": "c3e-tf3",
        "chapterId": "c3-e-u5",
        "statement": "Every Thursday, Rani and her friends borrow story books from the school library.",
        "isTrue": true,
        "answer": "True",
        "marks": 1
      },
      {
        "id": "c3e-tf4",
        "chapterId": "c3-e-u6",
        "statement": "We should wash our hands with soap before and after eating food.",
        "isTrue": true,
        "answer": "True",
        "marks": 1
      },
      {
        "id": "c3e-tf5",
        "chapterId": "c3-e-u8",
        "statement": "The grasshopper worked hard all summer to store food for winter.",
        "isTrue": false,
        "answer": "False (He sang and danced all summer)",
        "marks": 1
      }
    ],
    "matching": {
      "id": "c3e-mat1",
      "chapterId": "c3-e-u5",
      "left": [
        "(a) Porshi",
        "(b) Rani",
        "(c) Osman",
        "(d) Oyshi",
        "(e) Shihab & Kaniz"
      ],
      "right": [
        "(1) Goes fishing with his father",
        "(2) Walk to school along the river",
        "(3) Goes to Chechua Government Primary School",
        "(4) Joins outside lessons in a wheelchair",
        "(5) Attends art class on Friday and Saturday"
      ],
      "marks": 5,
      "answers": [
        "(a) Porshi — (3) Goes to Chechua Government Primary School",
        "(b) Rani — (4) Joins outside lessons in a wheelchair",
        "(c) Osman — (1) Goes fishing with his father",
        "(d) Oyshi — (5) Attends art class on Friday and Saturday",
        "(e) Shihab & Kaniz — (2) Walk to school along the river"
      ]
    },
    "shortQuestions": [
      {
        "id": "c3e-s1",
        "chapterId": "c3-e-u1",
        "question": "Who is Jerin and which school does she go to?",
        "answer": "Jerin is an 8-year-old girl in Class 3 at Mohonpur Government Primary School.",
        "marks": 2
      },
      {
        "id": "c3e-s2",
        "chapterId": "c3-e-u3",
        "question": "Write two simple drill commands from Unit 3.",
        "answer": "1. Keep your head upright. 2. Look to the front.",
        "marks": 2
      },
      {
        "id": "c3e-s3",
        "chapterId": "c3-e-u5",
        "question": "How does Rani join lessons outside the classroom?",
        "answer": "Rani joins lessons outside the classroom in a wheelchair.",
        "marks": 2
      },
      {
        "id": "c3e-s4",
        "chapterId": "c3-e-u6",
        "question": "When should we wash our hands according to Unit 6?",
        "answer": "We should wash hands before and after eating food, after using the toilet, after playing outside, and after touching pets or garbage.",
        "marks": 2
      },
      {
        "id": "c3e-s5",
        "chapterId": "c3-e-u8",
        "question": "What happens to the grasshopper in winter?",
        "answer": "The grasshopper finds no food to eat, starves, and becomes sad.",
        "marks": 2
      }
    ],
    "broadQuestions": [
      {
        "id": "c3e-b1",
        "chapterId": "c3-e-u1",
        "question": "Write 5 sentences introducing yourself (your name, age, class, school name, and favourite subject).",
        "answer": "1. My name is Jerin. 2. I am 8 years old. 3. I am in Class 3. 4. My school name is Mohonpur Government Primary School. 5. My favourite subject is English.",
        "marks": 10
      },
      {
        "id": "c3e-b2",
        "chapterId": "c3-e-u2",
        "question": "Write 5 sentences about Sabiha's family based on Unit 2.",
        "answer": "1. Sabiha is a student in Class 3. 2. There are four members in her family. 3. Her father, Mr. Aminul Islam, is a teacher. 4. Her mother, Mrs. Afroza Begum, is a banker. 5. Her brother is only one year old.",
        "marks": 10
      },
      {
        "id": "c3e-b3",
        "chapterId": "c3-e-u6",
        "question": "Write the 6 ordered steps of washing hands properly from Unit 6, Lesson 2.",
        "answer": "1. Open the tap, wet your hands with clean water, and turn the tap off. 2. Put soap on your hands. 3. Rub your hands for at least 20 seconds. 4. Rub the back of your hands, between fingers, and under the nails. 5. Rinse your hands with clean water. 6. Wipe your hands with a clean towel.",
        "marks": 10
      },
      {
        "id": "c3e-b4",
        "chapterId": "c3-e-u8",
        "question": "Write 5 sentences summarizing the story 'The Ant and the Grasshopper'.",
        "answer": "1. An ant and a grasshopper are two good friends living in a grassy field. 2. In a sunny summer morning, the grasshopper dances and sings while the ant stores ears of corn. 3. The ant asks the grasshopper to collect corn for winter, but he does not listen. 4. In cold winter, leaves fall and the starving grasshopper finds no food. 5. Meanwhile, the ant has plenty of food and lives happily at her cozy home.",
        "marks": 10
      }
    ]
  },
  "class-3-math": {
    "id": "c3-m",
    "classId": "class-3",
    "subject": "গণিত",
    "mcq": [
      {
        "id": "c3m-m1",
        "question": "৪৫ ÷ ৫ = কত?",
        "options": [
          "৮",
          "৯",
          "৭",
          "৬"
        ],
        "answer": "৯",
        "marks": 2
      },
      {
        "id": "c3m-m2",
        "question": "১ মিটারে কত সেন্টিমিটার?",
        "options": [
          "১০ সে.মি.",
          "৫০ সে.মি.",
          "১০০ সে.মি.",
          "১০০০ সে.মি."
        ],
        "answer": "১০০ সে.মি.",
        "marks": 2
      },
      {
        "id": "c3m-m3",
        "question": "যেকোনো সংখ্যাকে ০ (শূন্য) দিয়ে গুণ করলে গুণফল কত হয়?",
        "options": [
          "একই সংখ্যা",
          "১",
          "০",
          "১০"
        ],
        "answer": "০",
        "marks": 2
      }
    ],
    "fillInTheBlanks": [
      {
        "id": "c3m-f1",
        "sentence": "ভাজ্য = ভাজক × ভাগফল + ____।",
        "answer": "ভাগশেষ",
        "marks": 2
      },
      {
        "id": "c3m-f2",
        "sentence": "১ ঘণ্টায় ____ মিনিট হয়।",
        "answer": "৬০",
        "marks": 2
      },
      {
        "id": "c3m-f3",
        "sentence": "৭ এর ৮ গুণ হলো ____।",
        "answer": "৫৬",
        "marks": 2
      }
    ],
    "matching": {
      "left": [
        "(ক) ৮ × ৭",
        "(খ) ৬৩ ÷ ৯",
        "(গ) ১০০ - ৩৫",
        "(ঘ) ২৫ + ৭৫",
        "(ঙ) ৯ × ৬"
      ],
      "right": [
        "(i) ৭",
        "(ii) ১০০",
        "(iii) ৫৪",
        "(iv) ৫৬",
        "(v) ৬৫"
      ],
      "marks": 5,
      "answers": [
        "(ক) ৮ × ৭ — (iv) ৫৬",
        "(খ) ৬৩ ÷ ৯ — (i) ৭",
        "(গ) ১০০ - ৩৫ — (v) ৬৫",
        "(ঘ) ২৫ + ৭৫ — (ii) ১০০",
        "(ঙ) ৯ × ৬ — (iii) ৫৪"
      ]
    },
    "shortQuestions": [
      {
        "id": "c3m-s1",
        "question": "একটি শ্রেণিকক্ষে ৮টি বেঞ্চ আছে। প্রতি বেঞ্চে ৪ জন শিক্ষার্থী বসলে মোট কতজন বসতে পারবে?",
        "answer": "৮ × ৪ = ৩২ জন শিক্ষার্থী।",
        "marks": 3
      },
      {
        "id": "c3m-s2",
        "question": "ভগ্নাংশ কাকে বলে? একটি উদাহরণ দাও।",
        "answer": "কোনো বস্তুর সমান অংশের এক বা একাধিক অংশ প্রকাশ করার সংখ্যাকে ভগ্নাংশ বলে। যেমন: ১/২।",
        "marks": 3
      }
    ],
    "broadQuestions": [
      {
        "id": "c3m-b1",
        "question": "রহিম বাজার থেকে প্রতিটি ২৫ টাকা দরে ৪টি খাতা এবং প্রতিটি ১০ টাকা দরে ৫টি কলম কিনল। সে দোকানদারকে ২০০ টাকার একটি নোট দিল। দোকানদার তাকে কত টাকা ফেরত দেবেন?",
        "answer": "খাতার দাম = ৪ × ২৫ = ১০০ টাকা। কলমের দাম = ৫ × ১০ = ৫০ টাকা। মোট খরচ = ১০০ + ৫০ = ১৫০ টাকা। দোকানদার ফেরত দেবেন = ২০০ - ১৫০ = ৫০ টাকা।",
        "marks": 5
      }
    ]
  },
  "class-3-science": {
    "id": "c3-s",
    "classId": "class-3",
    "subject": "প্রাথমিক বিজ্ঞান",
    "mcq": [
      {
        "id": "c3s-m1",
        "chapterId": "c3-s-ch1",
        "question": "নিচের কোন উদ্ভিদের ফুল হয় না?",
        "options": [
          "গম",
          "ধান",
          "ফার্ন",
          "শাপলা"
        ],
        "answer": "ফার্ন",
        "marks": 1
      },
      {
        "id": "c3s-m2",
        "chapterId": "c3-s-ch2",
        "question": "নিচের কোন প্রাণীটি স্তন্যপায়ী?",
        "options": [
          "তিমি",
          "মাছ",
          "কবুতর",
          "টিকটিকি"
        ],
        "answer": "তিমি",
        "marks": 1
      },
      {
        "id": "c3s-m3",
        "chapterId": "c3-s-ch3",
        "question": "আম কোন ঋতুর বা সময়কালের ফল?",
        "options": [
          "গ্রীষ্মকাল",
          "বর্ষাকাল",
          "হেমন্তকাল",
          "শীতকাল"
        ],
        "answer": "গ্রীষ্মকাল",
        "marks": 1
      },
      {
        "id": "c3s-m4",
        "chapterId": "c3-s-ch4",
        "question": "পানি ও বায়ুর কোন বৈশিষ্ট্যে মিল আছে?",
        "options": [
          "নির্দিষ্ট আকৃতি আছে",
          "নির্দিষ্ট ওজন আছে",
          "নির্দিষ্ট আকার আছে",
          "নির্দিষ্ট আয়তন আছে"
        ],
        "answer": "নির্দিষ্ট ওজন আছে",
        "marks": 1
      },
      {
        "id": "c3s-m5",
        "chapterId": "c3-s-ch7",
        "question": "নিচের কোন পানি পান করা নিরাপদ নয়?",
        "options": [
          "বোতলে প্রক্রিয়াজাত করা পানি",
          "সবুজ রং করা নলকূপের পানি",
          "লাল রং করা নলকূপের পানি",
          "তাপ দিয়ে ফুটানো পানি"
        ],
        "answer": "লাল রং করা নলকূপের পানি",
        "marks": 1
      }
    ],
    "fillInTheBlanks": [
      {
        "id": "c3s-f1",
        "chapterId": "c3-s-ch2",
        "sentence": "পানিতে বাস করলেও বাচ্চা জন্ম দেয় ____।",
        "answer": "ডলফিন",
        "marks": 1
      },
      {
        "id": "c3s-f2",
        "chapterId": "c3-s-ch3",
        "sentence": "শর্করা জাতীয় খাদ্য থেকে আমরা ____ পাই।",
        "answer": "শক্তি",
        "marks": 1
      },
      {
        "id": "c3s-f3",
        "chapterId": "c3-s-ch4",
        "sentence": "রাবারের নির্দিষ্ট আকার আছে কারণ এটি ____ পদার্থ।",
        "answer": "কঠিন",
        "marks": 1
      },
      {
        "id": "c3s-f4",
        "chapterId": "c3-s-ch7",
        "sentence": "সমুদ্র হলো পানির ____ উৎস।",
        "answer": "প্রাকৃতিক",
        "marks": 1
      },
      {
        "id": "c3s-f5",
        "chapterId": "c3-s-ch8",
        "sentence": "বাংলাদেশের বেশির ভাগ এলাকা ____ মাটি দিয়ে গঠিত।",
        "answer": "দোআঁশ",
        "marks": 1
      }
    ],
    "trueFalse": [
      {
        "id": "c3s-tf1",
        "chapterId": "c3-s-ch1",
        "statement": "ফার্ন ও মসের মতো অপুষ্পক উদ্ভিদে ফুল ও ফল হয়।",
        "isTrue": false,
        "answer": "অশুদ্ধ (সঠিক: অপুষ্পক উদ্ভিদে ফুল হয় না)",
        "marks": 1
      },
      {
        "id": "c3s-tf2",
        "chapterId": "c3-s-ch2",
        "statement": "পতঙ্গ জাতীয় প্রাণীর তিনটি দেহাংশ ও ছয়টি পা থাকে।",
        "isTrue": true,
        "answer": "শুদ্ধ",
        "marks": 1
      },
      {
        "id": "c3s-tf3",
        "chapterId": "c3-s-ch4",
        "statement": "তরল পদার্থের নির্দিষ্ট আয়তন থাকলেও নির্দিষ্ট আকার নেই।",
        "isTrue": true,
        "answer": "শুদ্ধ",
        "marks": 1
      },
      {
        "id": "c3s-tf4",
        "chapterId": "c3-s-ch8",
        "statement": "বেলে মাটির পানি ধারণক্ষমতা সবচেয়ে বেশি।",
        "isTrue": false,
        "answer": "অশুদ্ধ (সঠিক: এঁটেল মাটির পানি ধারণক্ষমতা সবচেয়ে বেশি)",
        "marks": 1
      },
      {
        "id": "c3s-tf5",
        "chapterId": "c3-s-ch9",
        "statement": "আলো সরল রেখায় চলে।",
        "isTrue": true,
        "answer": "শুদ্ধ",
        "marks": 1
      }
    ],
    "matching": {
      "left": [
        "(ক) বৃষ্টির পানি",
        "(খ) পুকুর",
        "(গ) অনিরাপদ পানি",
        "(ঘ) লবণাক্ত পানি",
        "(ঙ) নিরাপদ পানি"
      ],
      "right": [
        "(i) সাগরের পানি",
        "(ii) লাল রং করা নলকূপের পানি",
        "(iii) ফুটানো পানি",
        "(iv) মানুষের তৈরি পানির উৎস",
        "(v) পানির প্রাকৃতিক উৎস"
      ],
      "marks": 5,
      "answers": [
        "(ক) বৃষ্টির পানি — (v) পানির প্রাকৃতিক উৎস",
        "(খ) পুকুর — (iv) মানুষের তৈরি পানির উৎস",
        "(গ) অনিরাপদ পানি — (ii) লাল রং করা নলকূপের পানি",
        "(ঘ) লবণাক্ত পানি — (i) সাগরের পানি",
        "(ঙ) নিরাপদ পানি — (iii) ফুটানো পানি"
      ]
    },
    "shortQuestions": [
      {
        "id": "c3s-s1",
        "chapterId": "c3-s-ch1",
        "question": "উদ্ভিদের প্রধান অংশ কয়টি ও কী কী?",
        "answer": "উদ্ভিদের প্রধান অংশ ৩টি: মূল, কাণ্ড ও পাতা।",
        "marks": 3
      },
      {
        "id": "c3s-s2",
        "chapterId": "c3-s-ch3",
        "question": "নিরাপদ ও স্বাস্থ্যকর খাদ্য বলতে কী বোঝায়?",
        "answer": "যে খাদ্যে রোগজীবাণু ও ক্ষতিকর রাসায়নিক থাকে না তাকে নিরাপদ খাদ্য এবং দেহের চাহিদা অনুযায়ী পুষ্টিগুণসমৃদ্ধ খাবারকে স্বাস্থ্যকর খাদ্য বলে।",
        "marks": 3
      },
      {
        "id": "c3s-s3",
        "chapterId": "c3-s-ch4",
        "question": "অচৌম্বক পদার্থ বলতে কী বোঝায়?",
        "answer": "যেসব পদার্থকে চুম্বক আকর্ষণ করে না তাদের অচৌম্বক পদার্থ বলে। যেমন— কাঠ, প্লাস্টিক, রাবার, কাগজ ইত্যাদি।",
        "marks": 3
      },
      {
        "id": "c3s-s4",
        "chapterId": "c3-s-ch6",
        "question": "‘‘কলম দিয়ে কাগজের উপর লেখা হলো স্পর্শ বল।’’ কেন?",
        "answer": "কাগজের উপর কলম স্পর্শ করে বল প্রয়োগ করার ফলে লেখা হয় বলে এটি স্পর্শ বল।",
        "marks": 3
      },
      {
        "id": "c3s-s5",
        "chapterId": "c3-s-ch8",
        "question": "মাটির উপাদানগুলো কী কী?",
        "answer": "নুড়িপাথর, বালু, পলি, কাদা, পানি, বায়ু ও হিউমাস (উদ্ভিদ ও প্রাণীর পচা অংশ)।",
        "marks": 3
      }
    ],
    "broadQuestions": [
      {
        "id": "c3s-b1",
        "chapterId": "c3-s-ch2",
        "question": "মেরুদণ্ডী ও অমেরুদণ্ডী প্রাণীর মধ্যে চারটি পার্থক্য লেখো।",
        "answer": "১. মেরুদণ্ডী প্রাণীর মেরুদণ্ড আছে, কিন্তু অমেরুদণ্ডী প্রাণীর মেরুদণ্ড নেই। ২. মেরুদণ্ডী প্রাণীর দেহের ভেতরে শক্ত কঙ্কাল থাকে; অমেরুদণ্ডী প্রাণীর কঙ্কাল থাকে না। ৩. মেরুদণ্ডী প্রাণী আকারে সাধারণত বড়ো; অমেরুদণ্ডী প্রাণী তুলনামূলক ছোটো। ৪. উদাহরণ: মানুষ, মাছ, পাখি মেরুদণ্ডী; আর কেঁচো, শামুক, প্রজাপতি অমেরুদণ্ডী প্রাণী।",
        "marks": 6
      },
      {
        "id": "c3s-b2",
        "chapterId": "c3-s-ch3",
        "question": "আমাদের শরীরে খাদ্যের পুষ্টি উপাদানের প্রয়োজনীয়তা বর্ণনা করো।",
        "answer": "১. শর্করা ও স্নেহ বা চর্বি শরীরে কাজ করার শক্তি ও তাপ জোগায়। ২. আমিষ দেহের বৃদ্ধি ও ক্ষয়পূরণ করে। ৩. ভিটামিন ও খনিজ লবণ দেহকে রোগের হাত থেকে রক্ষা করে ও সুস্থ রাখে। ৪. পানি শরীরের ভেতরের খাদ্য হজম, পুষ্টি পরিবহণ ও দেহ সতেজ রাখতে সহায়তা করে।",
        "marks": 6
      },
      {
        "id": "c3s-b3",
        "chapterId": "c3-s-ch9",
        "question": "যদি সূর্য না থাকতো, তাহলে আমাদের কী কী সমস্যা হতো?",
        "answer": "১. পৃথিবী সম্পূর্ণ অন্ধকার ও প্রচণ্ড বরফশীতল হয়ে যেত। ২. সূর্যের আলো ছাড়া উদ্ভিদ খাদ্য তৈরি করতে পারত না, ফলে উদ্ভিদ ও প্রাণী খাদ্য ও অক্সিজেনের অভাবে মারা যেত। ৩. পানি বাষ্প হয়ে মেঘ ও বৃষ্টি তৈরি হতো না এবং মানবদেহে ভিটামিন ডি তৈরি হতো না।",
        "marks": 6
      }
    ]
  },
  "class-3-bgs": {
    "id": "c3-bgs",
    "classId": "class-3",
    "subject": "বাংলাদেশ ও বিশ্বপরিচয়",
    "mcq": [
      {
        "id": "c3bgs-m1",
        "question": "সামাজিক পরিবেশের উপাদান কোনটি?",
        "options": [
          "পাখি",
          "গাছ",
          "নদী",
          "বিদ্যালয়"
        ],
        "answer": "বিদ্যালয়",
        "marks": 1
      },
      {
        "id": "c3bgs-m2",
        "question": "'একুশের গান' কে রচনা করেন?",
        "options": [
          "কাজী নজরুল ইসলাম",
          "রবীন্দ্রনাথ ঠাকুর",
          "শামসুর রাহমান",
          "আবদুল গাফ্ফার চৌধুরী"
        ],
        "answer": "আবদুল গাফ্ফার চৌধুরী",
        "marks": 1
      },
      {
        "id": "c3bgs-m3",
        "question": "জনসংখ্যার ভিত্তিতে বাংলা ভাষার স্থান কততম?",
        "options": [
          "৩য়",
          "৪র্থ",
          "৫ম",
          "৬ষ্ঠ"
        ],
        "answer": "৫ম",
        "marks": 1
      },
      {
        "id": "c3bgs-m4",
        "question": "পৃথিবীর সবচেয়ে ছোটো মহাদেশ কোনটি?",
        "options": [
          "এশিয়া",
          "ইউরোপ",
          "আফ্রিকা",
          "ওশেনিয়া"
        ],
        "answer": "ওশেনিয়া",
        "marks": 1
      },
      {
        "id": "c3bgs-m5",
        "question": "সাহায্য পেতে দ্রুত যোগাযোগ করার জন্য কোন নম্বরটি চালু রয়েছে?",
        "options": [
          "১১১",
          "৩৩৩",
          "৭৭৭",
          "৯৯৯"
        ],
        "answer": "৯৯৯",
        "marks": 1
      }
    ],
    "fillInTheBlanks": [
      {
        "id": "c3bgs-f1",
        "sentence": "অতিবৃষ্টির কারণে কখনো কখনো ____ হয়।",
        "answer": "বন্যা",
        "marks": 1
      },
      {
        "id": "c3bgs-f2",
        "sentence": "পৃথিবীর ____ ভাগ জল।",
        "answer": "তিন",
        "marks": 1
      },
      {
        "id": "c3bgs-f3",
        "sentence": "বাংলাদেশের প্রধান সামাজিক উৎসব হচ্ছে ____।",
        "answer": "বাংলা নববর্ষ",
        "marks": 1
      },
      {
        "id": "c3bgs-f4",
        "sentence": "কোনো বস্তুর দাম পরিশোধের আধুনিক মাধ্যম হলো ____।",
        "answer": "টাকা",
        "marks": 1
      },
      {
        "id": "c3bgs-f5",
        "sentence": "নদী থেকে মাছ ধরেন ____।",
        "answer": "জেলে",
        "marks": 1
      }
    ],
    "trueFalse": [
      {
        "id": "c3bgs-tf1",
        "statement": "পৃথিবীতে মোট ৭টি মহাদেশ ও ৫টি মহাসাগর রয়েছে।",
        "isTrue": true,
        "answer": "শুদ্ধ",
        "marks": 1
      },
      {
        "id": "c3bgs-tf2",
        "statement": "রাস্তায় জেব্রা ক্রসিং সৌন্দর্য বৃদ্ধির জন্য দেওয়া হয়।",
        "isTrue": false,
        "answer": "অশুদ্ধ (সঠিক: পথচারী পারাপারের জন্য দেওয়া হয়)",
        "marks": 1
      },
      {
        "id": "c3bgs-tf3",
        "statement": "১৯৫২ সালের ২১ ফেব্রুয়ারি ভাষা আন্দোলন সংঘটিত হয়।",
        "isTrue": true,
        "answer": "শুদ্ধ",
        "marks": 1
      },
      {
        "id": "c3bgs-tf4",
        "statement": "প্রয়োজনের বেশি খরচ করলে টাকা সঞ্চয় হয়।",
        "isTrue": false,
        "answer": "অশুদ্ধ (সঠিক: টাকার অপচয় হয়)",
        "marks": 1
      },
      {
        "id": "c3bgs-tf5",
        "statement": "সকল মানুষের পেশাই সমাজের জন্য গুরুত্বপূর্ণ ও সম্মানের।",
        "isTrue": true,
        "answer": "শুদ্ধ",
        "marks": 1
      }
    ],
    "matching": {
      "left": [
        "(ক) ফায়ার সার্ভিস",
        "(খ) অ্যাম্বুলেন্স",
        "(গ) পুলিশ সেবা",
        "(ঘ) অভিভাবক",
        "(ঙ) শিক্ষাপ্রতিষ্ঠান"
      ],
      "right": [
        "(i) নাম পাওয়ার অধিকার",
        "(ii) আইনি সহায়তা প্রদান করে",
        "(iii) আগুন নেভাতে সহায়তা করে",
        "(iv) শিক্ষার অধিকার",
        "(v) অসুস্থ ব্যক্তিকে হাসপাতালে নিতে সহায়তা করে"
      ],
      "marks": 5,
      "answers": [
        "(ক) ফায়ার সার্ভিস — (iii) আগুন নেভাতে সহায়তা করে",
        "(খ) অ্যাম্বুলেন্স — (v) অসুস্থ ব্যক্তিকে হাসপাতালে নিতে সহায়তা করে",
        "(গ) পুলিশ সেবা — (ii) আইনি সহায়তা প্রদান করে",
        "(ঘ) অভিভাবক — (i) নাম পাওয়ার অধিকার",
        "(ঙ) শিক্ষাপ্রতিষ্ঠান — (iv) শিক্ষার অধিকার"
      ]
    },
    "shortQuestions": [
      {
        "id": "c3bgs-s1",
        "question": "প্রাকৃতিক পরিবেশের কয়েকটি উপাদানের নাম লেখো।",
        "answer": "গাছপালা, নদী, মাটি, পানি, পাহাড়-পর্বত, পশুপাখি, সূর্য ও বায়ু।",
        "marks": 3
      },
      {
        "id": "c3bgs-s2",
        "question": "কালরাত বলতে কী বুঝায়?",
        "answer": "১৯৭১ সালের ২৫শে মার্চ রাতে পাকিস্তানি বাহিনী নির্বিচারে এদেশের ছাত্র, শিক্ষক, পুলিশ, ইপিআর সদস্য ও সাধারণ মানুষকে হত্যা করে; ইতিহাসে এই রাতকে কালরাত বলে।",
        "marks": 3
      },
      {
        "id": "c3bgs-s3",
        "question": "পৃথিবীর কতভাগ জল আর কতভাগ স্থল?",
        "answer": "পৃথিবীর চার ভাগের তিন ভাগ জল এবং এক ভাগ স্থল।",
        "marks": 3
      },
      {
        "id": "c3bgs-s4",
        "question": "মানবসম্পদ বলতে কী বোঝায়?",
        "answer": "একটি দেশের শিক্ষিত, সুস্থ ও কর্মদক্ষ জনসমষ্টিকে মানবসম্পদ বলে।",
        "marks": 3
      },
      {
        "id": "c3bgs-s5",
        "question": "পেশা বলতে কী বোঝায়?",
        "answer": "মানুষ যে কাজের মাধ্যমে অর্থ উপার্জন করে জীবনধারণ করে তাকে পেশা বলে।",
        "marks": 3
      }
    ],
    "broadQuestions": [
      {
        "id": "c3bgs-b1",
        "question": "ভাষা আন্দোলন কেন হয়েছিল তা বর্ণনা করো।",
        "answer": "১৯৪৭ সালে পাকিস্তান সৃষ্টির পর পূর্ব পাকিস্তানের অধিকাংশ মানুষের ভাষা ছিল বাংলা। কিন্তু পশ্চিম পাকিস্তানের শাসকেরা উর্দুকে একমাত্র রাষ্ট্রভাষা করার ঘোষণা দেয়। এর প্রতিবাদে বাংলাকে রাষ্ট্রভাষা করার দাবিতে ১৯৫২ সালের ২১শে ফেব্রুয়ারি ছাত্র-জনতা মিছিল বের করলে পুলিশ গুলি চালায়। রফিক, সালাম, বরকত, জব্বারসহ অনেকে শহিদ হন। এই আন্দোলনের ফলেই ১৯৫৬ সালে বাংলা রাষ্ট্রভাষার স্বীকৃতি পায়।",
        "marks": 6
      },
      {
        "id": "c3bgs-b2",
        "question": "আমাদের জীবনে গাছপালার গুরুত্ব সম্পর্কে লেখো।",
        "answer": "১. গাছপালা আমাদের শ্বাস-প্রশ্বাসের জন্য অক্সিজেন দেয়। ২. গাছ থেকে আমরা ফলমূল, কাঠ ও ছায়া পাই। ৩. গাছপালা পরিবেশের তাপমাত্রা নিয়ন্ত্রণে রাখে এবং বায়ু নির্মল করে। ৪. বনের গাছপালা পশুপাখির নিরাপদ আবাসস্থল। ৫. প্রাকৃতিক দুর্যোগ রোধ ও পরিবেশের ভারসাম্য রক্ষায় গাছপালা অপরিহার্য।",
        "marks": 6
      },
      {
        "id": "c3bgs-b3",
        "question": "বাংলাদেশের উত্তর, দক্ষিণ, পূর্ব ও পশ্চিম দিকে অবস্থিত দেশ ও জলভাগের নাম লেখো।",
        "answer": "বাংলাদেশের উত্তর, পূর্ব ও পশ্চিম—এই তিন দিকেই ভারত অবস্থিত; কেবল দক্ষিণ-পূর্ব কোণে মিয়ানমারের সাথে সীমানা রয়েছে। আর বাংলাদেশের দক্ষিণ দিকে বিশাল বঙ্গোপসাগর অবস্থিত।",
        "marks": 6
      }
    ]
  },
  "class-4-bangla": {
    "id": "c4-b",
    "classId": "class-4",
    "subject": "বাংলা",
    "mcq": [
      {
        "id": "c4b-m1",
        "chapterId": "c4-b-l1",
        "question": "বাংলাদেশে কয়টি মাস মিলে একটি ঋতু গঠিত হয়?",
        "options": [
          "একটি",
          "দুইটি",
          "তিনটি",
          "চারটি"
        ],
        "answer": "দুইটি",
        "marks": 1
      },
      {
        "id": "c4b-m2",
        "chapterId": "c4-b-l2",
        "question": "‘কেমন বড়াই’ ছড়ার লেখক কে?",
        "options": [
          "হাবীবুর রহমান",
          "সুকুমার রায়",
          "রবীন্দ্রনাথ ঠাকুর",
          "কাজী নজরুল ইসলাম"
        ],
        "answer": "হাবীবুর রহমান",
        "marks": 1
      },
      {
        "id": "c4b-m3",
        "chapterId": "c4-b-l6",
        "question": "আমাদের জাতীয় পাখি দোয়েল সাধারণত কোথায় বাসা বাঁধে?",
        "options": [
          "গাছের কোটরে বা ঘরের ফাঁকে",
          "মাটিতে গর্ত করে",
          "পুকুরের পানিতে",
          "পাহাড়ের চূড়ায়"
        ],
        "answer": "গাছের কোটরে বা ঘরের ফাঁকে",
        "marks": 1
      },
      {
        "id": "c4b-m4",
        "chapterId": "c4-b-l10",
        "question": "ঐতিহাসিক শালবন বিহার কোন জেলায় অবস্থিত?",
        "options": [
          "কুমিল্লা",
          "ঢাকা",
          "বগুড়া",
          "চট্টগ্রাম"
        ],
        "answer": "কুমিল্লা",
        "marks": 1
      },
      {
        "id": "c4b-m5",
        "chapterId": "c4-b-l18",
        "question": "মহীয়সী বেগম রোকেয়া কোন জেলায় জন্মগ্রহণ করেন?",
        "options": [
          "রংপুর",
          "ঢাকা",
          "যশোর",
          "খুলনা"
        ],
        "answer": "রংপুর",
        "marks": 1
      }
    ],
    "fillInTheBlanks": [
      {
        "id": "c4b-f1",
        "chapterId": "c4-b-l1",
        "sentence": "পৌষ ও মাঘ এই দুই মাস নিয়ে ____ ঋতু হয়।",
        "answer": "শীত",
        "marks": 1
      },
      {
        "id": "c4b-f2",
        "chapterId": "c4-b-l18",
        "sentence": "বেগম রোকেয়া নারী শিক্ষার ____ ছিলেন।",
        "answer": "অগ্রদূত",
        "marks": 1
      },
      {
        "id": "c4b-f3",
        "chapterId": "c4-b-l22",
        "sentence": "হজরত উমর (রা.) মুসলমানদের ____ খলিফা ছিলেন।",
        "answer": "দ্বিতীয়",
        "marks": 1
      },
      {
        "id": "c4b-f4",
        "chapterId": "c4-b-l12",
        "sentence": "বাঁশবাগানের মাথার উপর ____ উঠেছে ওই।",
        "answer": "চাঁদ",
        "marks": 1
      },
      {
        "id": "c4b-f5",
        "chapterId": "c4-b-l13",
        "sentence": "হাজি মুহম্মদ মুহসিন ছিলেন একজন পরম ____ মানুষ।",
        "answer": "দানবীর",
        "marks": 1
      }
    ],
    "matching": {
      "id": "c4b-mat1",
      "chapterId": "c4-b-l1",
      "left": [
        "(ক) গ্রীষ্মকাল",
        "(খ) বর্ষাকাল",
        "(গ) শরৎকাল",
        "(ঘ) শীতকাল",
        "(ঙ) বসন্তকাল"
      ],
      "right": [
        "(i) সাদা মেঘ ও কাশফুল",
        "(ii) কোকিলের কুহু কুহু ডাক",
        "(iii) আম ও লিচু পাকে",
        "(iv) কদম ও কেয়া ফোটে",
        "(v) কুয়াশা ও পিঠা-পুলি"
      ],
      "answers": [
        "(ক) গ্রীষ্মকাল — (iii) আম ও লিচু পাকে",
        "(খ) বর্ষাকাল — (iv) কদম ও কেয়া ফোটে",
        "(গ) শরৎকাল — (i) সাদা মেঘ ও কাশফুল",
        "(ঘ) শীতকাল — (v) কুয়াশা ও পিঠা-পুলি",
        "(ঙ) বসন্তকাল — (ii) কোকিলের কুহু কুহু ডাক"
      ],
      "marks": 5
    },
    "shortQuestions": [
      {
        "id": "c4b-s1",
        "chapterId": "c4-b-l1",
        "question": "বাংলাদেশে ষড়ঋতু বলতে কী বোঝায়? ঋতুগুলোর নাম লেখো।",
        "answer": "বাংলাদেশে বছরে ছয়টি ঋতু পর্যায়ক্রমে আসে বলে বাংলাদেশকে ষড়ঋতুর দেশ বলা হয়। ঋতু ছয়টি হলো: গ্রীষ্ম, বর্ষা, শরৎ, হেমন্ত, শীত ও বসন্ত।",
        "marks": 3
      },
      {
        "id": "c4b-s2",
        "chapterId": "c4-b-l18",
        "question": "বেগম রোকেয়াকে কেন নারী জাগরণের অগ্রদূত বলা হয়?",
        "answer": "বেগম রোকেয়া প্রতিকূল সমাজে কুসংস্কার ও বাধার মুখে মেয়েদের শিক্ষার অধিকার প্রতিষ্ঠা করেন এবং বিদ্যালয় খুলে নারী মুক্তির পথ দেখিয়েছিলেন বলে তাঁকে নারী জাগরণের অগ্রদূত বলা হয়।",
        "marks": 3
      },
      {
        "id": "c4b-s3",
        "chapterId": "c4-b-l22",
        "question": "হজরত উমর (রা.) রাতের বেলা ঘুরে ঘুরে প্রজাদের অবস্থা দেখতেন কেন?",
        "answer": "প্রজাদের কোনো অভাব-অনটন, দুঃখ-কষ্ট বা ক্ষুধার জ্বালা আছে কি না তা সরাসরি নিজে জেনে প্রয়োজনীয় ব্যবস্থা নেওয়ার জন্য তিনি রাতের বেলা ঘুরে বেড়াতেন।",
        "marks": 3
      }
    ],
    "broadQuestions": [
      {
        "id": "c4b-b1",
        "chapterId": "c4-b-l1",
        "question": "‘রূপময় বাংলাদেশ’ পাঠ অনুসরণে এ দেশের প্রাকৃতিক সৌন্দর্য ও ঋতুবৈচিত্র্যের বর্ণনা দাও।",
        "answer": "বাংলাদেশ এক রূপময় ও সুন্দর দেশ। এ দেশে প্রতি দুই মাস পর পর ঋতু বদল হয়। গ্রীষ্মে তীব্র রোদের সাথে রসালো ফল পাকে, বর্ষায় খাল-বিল পানিতে ভরে কদম ফুল ফোটে। শরতের নীল আকাশে সাদা মেঘ ও নদীপাড়ে কাশফুল ফোটে। হেমন্তে সোনালি ধানে মাঠ ভরে যায়। শীতে কুয়াশা ও উত্তুরে ঠান্ডা বাতাস নামে এবং বসন্তে রঙিন ফুলের মেলা বসে ও কোকিল ডাকে। এছাড়া নদী, পাহাড়, সুন্দরবন ও বঙ্গোপসাগর এ দেশের প্রকৃতিকে অনন্য রূপ দিয়েছে।",
        "marks": 5
      },
      {
        "id": "c4b-b2",
        "chapterId": "c4-b-l18",
        "question": "মহীয়সী বেগম রোকেয়ার শিক্ষালাভের প্রচেষ্টা এবং সমাজে নারী শিক্ষায় তাঁর অবদান বর্ণনা করো।",
        "answer": "তৎকালীন সমাজে মেয়েদের পড়ালেখার কোনো সুযোগ ছিল না। বেগম রোকেয়া রাতের বেলা মোমবাতি জ্বালিয়ে বড় ভাই ইব্রাহীম সাবেরের কাছে গোপনে বাংলা ও ইংরেজি শেখেন। বিয়ের পর স্বামী সৈয়দ সাখাওয়াত হোসেনের প্রেরণায় তিনি লেখালেখি চালিয়ে যান। স্বামীর মৃত্যুর পর তাঁর রেখে যাওয়া অর্থে ভাগলপুরে ও পরবর্তীতে কলকাতায় মেয়েদের জন্য সাখাওয়াত মেমোরিয়াল গার্লস স্কুল প্রতিষ্ঠা করেন। বাড়ি বাড়ি গিয়ে ছাত্রী সংগ্রহ করে তিনি নারী শিক্ষার দ্বার উন্মোচন করেন।",
        "marks": 5
      }
    ],
    "yuktaborno": [
      {
        "id": "c4b-y1",
        "cluster": "গ্র",
        "breakdown": "গ + র-ফলা",
        "word": "গ্রীষ্ম",
        "sentence": "গ্রীষ্মকালে গাছে গাছে রসালো আম পাকে।",
        "marks": 2
      },
      {
        "id": "c4b-y2",
        "cluster": "ষ্ক",
        "breakdown": "ষ + ক",
        "word": "পরিষ্কার",
        "sentence": "আমাদের বিদ্যালয় প্রাঙ্গণ সবসময় পরিষ্কার-পরিচ্ছন্ন রাখা উচিত।",
        "marks": 2
      },
      {
        "id": "c4b-y3",
        "cluster": "ন্ধ",
        "breakdown": "ন + ধ",
        "word": "অন্ধকার",
        "sentence": "সূর্য ওঠার সাথে সাথে চারদিকের অন্ধকার দূর হয়ে যায়।",
        "marks": 2
      },
      {
        "id": "c4b-y4",
        "cluster": "প্র",
        "breakdown": "প + র-ফলা",
        "word": "প্রকৃতি",
        "sentence": "বাংলার অপরূপ প্রকৃতি আমাদের মন ভরিয়ে দেয়।",
        "marks": 2
      }
    ]
  },
  "class-4-english": {
    "id": "c4-e",
    "classId": "class-4",
    "subject": "English",
    "mcq": [
      {
        "id": "c4e-m1",
        "chapterId": "c4-e-u1",
        "question": "Where does Fariha live in Unit 1?",
        "options": [
          "Sylhet",
          "Safipur",
          "Khulna",
          "Rajshahi"
        ],
        "answer": "Safipur",
        "marks": 1
      },
      {
        "id": "c4e-m2",
        "chapterId": "c4-e-u5",
        "question": "When does Aliya suggest students take deworming tablets?",
        "options": [
          "Before sleeping",
          "After a meal",
          "Early morning on an empty stomach",
          "During sports"
        ],
        "answer": "After a meal",
        "marks": 1
      },
      {
        "id": "c4e-m3",
        "chapterId": "c4-e-u8",
        "question": "What does Rahat's father Mr. Rakib Ahmed do?",
        "options": [
          "He has a grocery shop in the village market",
          "He is a doctor",
          "He is a banker",
          "He is a retired teacher"
        ],
        "answer": "He has a grocery shop in the village market",
        "marks": 1
      },
      {
        "id": "c4e-m4",
        "chapterId": "c4-e-u15",
        "question": "Which river do Nusair and Samin walk along on their way to school?",
        "options": [
          "The Padma",
          "The Jamuna",
          "The Buriganga",
          "The Meghna"
        ],
        "answer": "The Buriganga",
        "marks": 1
      },
      {
        "id": "c4e-m5",
        "chapterId": "c4-e-u16",
        "question": "Who did Zarin meet at the airport in Nepal?",
        "options": [
          "Biraj Thapa",
          "Dorje",
          "Pasang",
          "Riad"
        ],
        "answer": "Biraj Thapa",
        "marks": 1
      }
    ],
    "fillInTheBlanks": [
      {
        "id": "c4e-f1",
        "chapterId": "c4-e-u1",
        "sentence": "Mrs. Nasima Begum is the ____ teacher of Fariha and Shuvo.",
        "answer": "English",
        "marks": 1
      },
      {
        "id": "c4e-f2",
        "chapterId": "c4-e-u5",
        "sentence": "You need to finish prepared oral saline within ____ hours.",
        "answer": "12 / twelve",
        "marks": 1
      },
      {
        "id": "c4e-f3",
        "chapterId": "c4-e-u8",
        "sentence": "Rahat and Rita go to ____ Government Primary School in Rangpur.",
        "answer": "Kazipara",
        "marks": 1
      },
      {
        "id": "c4e-f4",
        "chapterId": "c4-e-u14",
        "sentence": "In the poem 'Tears of the Earth', the ocean cries loud because of ____.",
        "answer": "pain",
        "marks": 1
      },
      {
        "id": "c4e-f5",
        "chapterId": "c4-e-u15",
        "sentence": "Black smoke from vehicles pollutes the ____.",
        "answer": "air",
        "marks": 1
      }
    ],
    "trueFalse": [
      {
        "id": "c4e-tf1",
        "chapterId": "c4-e-u1",
        "statement": "Shuvo is 9 years old and likes to make kites.",
        "isTrue": true,
        "answer": "True",
        "marks": 1
      },
      {
        "id": "c4e-tf2",
        "chapterId": "c4-e-u5",
        "statement": "Aliya responds quickly with a first aid box when a student feels sick or gets hurt.",
        "isTrue": true,
        "answer": "True",
        "marks": 1
      },
      {
        "id": "c4e-tf3",
        "chapterId": "c4-e-u8",
        "statement": "Mrs. Nasrin Ahmed works at the Upazila Family Planning Centre.",
        "isTrue": true,
        "answer": "True",
        "marks": 1
      },
      {
        "id": "c4e-tf4",
        "chapterId": "c4-e-u14",
        "statement": "A small effort can help make our earth right and safe for you and me.",
        "isTrue": true,
        "answer": "True",
        "marks": 1
      },
      {
        "id": "c4e-tf5",
        "chapterId": "c4-e-u16",
        "statement": "Dashain is the favourite festival in Nepal and lasts for 15 days.",
        "isTrue": true,
        "answer": "True",
        "marks": 1
      }
    ],
    "matching": {
      "id": "c4e-mat1",
      "chapterId": "c4-e-u5",
      "left": [
        "(a) Aliya",
        "(b) Oral saline",
        "(c) Deworming tablets",
        "(d) First aid box",
        "(e) Safe water"
      ],
      "right": [
        "(1) Must be finished within 12 hours",
        "(2) Taken after a meal",
        "(3) Advised to students for staying healthy",
        "(4) Little doctor of her school",
        "(5) Used when a student feels sick or gets hurt"
      ],
      "marks": 5,
      "answers": [
        "(a) Aliya — (4) Little doctor of her school",
        "(b) Oral saline — (1) Must be finished within 12 hours",
        "(c) Deworming tablets — (2) Taken after a meal",
        "(d) First aid box — (5) Used when a student feels sick or gets hurt",
        "(e) Safe water — (3) Advised to students for staying healthy"
      ]
    },
    "shortQuestions": [
      {
        "id": "c4e-s1",
        "chapterId": "c4-e-u1",
        "question": "Who are Fariha and Shuvo, and what are their hobbies?",
        "answer": "Fariha lives in Safipur and likes to play with her friends, while Shuvo is 9 years old and likes to make kites.",
        "marks": 2
      },
      {
        "id": "c4e-s2",
        "chapterId": "c4-e-u5",
        "question": "Mention two duties Aliya performs as a little doctor.",
        "answer": "1. She measures the height, weight, and temperature of students. 2. She helps distribute deworming tablets and vitamin capsules.",
        "marks": 2
      },
      {
        "id": "c4e-s3",
        "chapterId": "c4-e-u8",
        "question": "Who are the grandparents of Rahat and Rita, and how old are they?",
        "answer": "Their grandfather is Mr. Amir Ahmed (70 years old) and their grandmother is Mrs. Razia Ahmed (64 years old).",
        "marks": 2
      },
      {
        "id": "c4e-s4",
        "chapterId": "c4-e-u14",
        "question": "Why is the ocean crying loud in 'Tears of the Earth'?",
        "answer": "Because of pain caused by a lot of waste instead of rain.",
        "marks": 2
      },
      {
        "id": "c4e-s5",
        "chapterId": "c4-e-u16",
        "question": "What did Biraj Thapa tell Zarin about Dashain?",
        "answer": "He said Dashain is his favourite festival, lasts for 15 days, and people sing, dance, eat, fly kites, put on tika, and visit relatives.",
        "marks": 2
      }
    ],
    "broadQuestions": [
      {
        "id": "c4e-b1",
        "chapterId": "c4-e-u5",
        "question": "Write 5-7 sentences about what a Little Doctor does at school based on Unit 5.",
        "answer": "1. A little doctor works for the physical wellbeing of students in school. 2. Like Aliya, she visits classes and measures height, weight, and temperature. 3. She helps distribute deworming tablets and vitamin capsules among students. 4. She advises them to take deworming tablets after a meal, drink safe water, and wash hands before food. 5. She keeps health records of students. 6. When someone feels sick or gets hurt, she responds quickly with a first aid box and informs teachers in emergencies.",
        "marks": 5
      },
      {
        "id": "c4e-b2",
        "chapterId": "c4-e-u8",
        "question": "Write 5-7 sentences about 'My Family' following the clues in Unit 8.",
        "answer": "1. I live in a happy family in a quiet town. 2. There are four members in my family: my father, my mother, my younger sister, and me. 3. My father works in a school and my mother works in an office. 4. They love us dearly and help us with our studies every evening. 5. On holidays, we visit our grandparents and spend quality time together. 6. I feel proud and grateful to have such a loving family.",
        "marks": 5
      },
      {
        "id": "c4e-b3",
        "chapterId": "c4-e-u15",
        "question": "Write 5-7 sentences about environment pollution and how we can keep our surroundings clean based on Unit 15.",
        "answer": "1. Environment pollution is a serious problem in our towns and rivers today. 2. Throwing trash, waste, and dirty drain water into rivers like the Buriganga causes water pollution. 3. Black smoke from cars and buses causes air pollution that makes people sick. 4. Loud horns from vehicles cause harmful sound pollution. 5. We must always put garbage in dustbins instead of streets or rivers. 6. Planting trees and avoiding unnecessary honking keep our environment clean and peaceful.",
        "marks": 5
      }
    ]
  },
  "class-4-math": {
    "id": "c4-m",
    "classId": "class-4",
    "subject": "প্রাথমিক গণিত",
    "mcq": [
      {
        "id": "c4m-m1",
        "chapterId": "c4-m-ch1",
        "question": "৮৭,৬৫,৪৩২ সংখ্যাটিতে ৭ এর স্থানীয় মান কত?",
        "options": [
          "৭ শত",
          "৭ হাজার",
          "৭ অযুত",
          "৭ লক্ষ"
        ],
        "answer": "৭ লক্ষ",
        "marks": 1
      },
      {
        "id": "c4m-m2",
        "chapterId": "c4-m-ch2",
        "question": "৮৫,০০০ - ৩৫,০০০ = কত?",
        "options": [
          "৪০,০০০",
          "৪৫,০০০",
          "৫০,০০০",
          "৫৫,০০০"
        ],
        "answer": "৫০,০০০",
        "marks": 1
      },
      {
        "id": "c4m-m3",
        "chapterId": "c4-m-ch3",
        "question": "২৫০ × ২০ = কত?",
        "options": [
          "২,৫০০",
          "৪,০০০",
          "৫,০০০",
          "১০,০০০"
        ],
        "answer": "৫,০০০",
        "marks": 1
      },
      {
        "id": "c4m-m4",
        "chapterId": "c4-m-ch4",
        "question": "৮,৪০০ ÷ ১০০ = কত?",
        "options": [
          "৮৪",
          "৮৪০",
          "৮",
          "৮৪০৪"
        ],
        "answer": "৮৪",
        "marks": 1
      },
      {
        "id": "c4m-m5",
        "chapterId": "c4-m-ch5",
        "question": "গাণিতিক বাক্যে খালি ঘরে কোন সংখ্যা বসবে? (১২ + [ ]) × ৪ = ৮০",
        "options": [
          "৬",
          "৮",
          "১০",
          "১২"
        ],
        "answer": "৮",
        "marks": 1
      },
      {
        "id": "c4m-m6",
        "chapterId": "c4-m-ch6",
        "question": "১২ ও ১৮ এর গরিষ্ঠ সাধারণ গুণনীয়ক (গ.সা.গু) কত?",
        "options": [
          "২",
          "৩",
          "৬",
          "৩৬"
        ],
        "answer": "৬",
        "marks": 1
      },
      {
        "id": "c4m-m7",
        "chapterId": "c4-m-ch7",
        "question": "নিচের কোনটি প্রকৃত ভগ্নাংশ?",
        "options": [
          "৩/৫",
          "৫/৩",
          "৭/৪",
          "৯/২"
        ],
        "answer": "৩/৫",
        "marks": 1
      },
      {
        "id": "c4m-m8",
        "chapterId": "c4-m-ch8",
        "question": "০.৭ + ০.৫ = কত?",
        "options": [
          "১.০",
          "১.১",
          "১.২",
          "০.১২"
        ],
        "answer": "১.২",
        "marks": 1
      },
      {
        "id": "c4m-m9",
        "chapterId": "c4-m-ch9",
        "question": "১ কিলোমিটার = কত মিটার?",
        "options": [
          "১০০ মিটার",
          "১০০০ মিটার",
          "১০,০০০ মিটার",
          "৫০ মিটার"
        ],
        "answer": "১০০০ মিটার",
        "marks": 1
      },
      {
        "id": "c4m-m10",
        "chapterId": "c4-m-ch10",
        "question": "সমকোণের পরিমাপ কত ডিগ্রি?",
        "options": [
          "৪৫°",
          "৬০°",
          "৯০°",
          "১৮০°"
        ],
        "answer": "৯০°",
        "marks": 1
      }
    ],
    "fillInTheBlanks": [
      {
        "id": "c4m-f1",
        "chapterId": "c4-m-ch1",
        "sentence": "১০টি দশ হাজার মিলে তৈরি হয় এক ____।",
        "answer": "লক্ষ",
        "marks": 1
      },
      {
        "id": "c4m-f2",
        "chapterId": "c4-m-ch2",
        "sentence": "যে সংখ্যা থেকে অন্য সংখ্যা বিয়োগ করা হয় তাকে ____ বলে।",
        "answer": "বিয়োজন",
        "marks": 1
      },
      {
        "id": "c4m-f3",
        "chapterId": "c4-m-ch4",
        "sentence": "ভাজ্য = (ভাজক × ____) + ভাগশেষ।",
        "answer": "ভাগফল",
        "marks": 1
      },
      {
        "id": "c4m-f4",
        "chapterId": "c4-m-ch7",
        "sentence": "যে ভগ্নাংশের লব হরের চেয়ে ছোট তাকে ____ ভগ্নাংশ বলে।",
        "answer": "প্রকৃত",
        "marks": 1
      },
      {
        "id": "c4m-f5",
        "chapterId": "c4-m-ch10",
        "sentence": "ত্রিভুজের তিন কোণের সমষ্টি ____ ডিগ্রি।",
        "answer": "১৮০",
        "marks": 1
      }
    ],
    "matching": {
      "id": "c4m-mat1",
      "chapterId": "c4-m-ch10",
      "left": [
        "(ক) সমকোণ",
        "(খ) সরলকোণ",
        "(গ) সূক্ষ্মকোণ",
        "(ঘ) স্থূলকোণ",
        "(ঙ) সামান্তরিকের বিপরীত বাহু"
      ],
      "right": [
        "(i) ৯০ ডিগ্রির চেয়ে কম",
        "(ii) পরস্পর সমান ও সমান্তরাল",
        "(iii) ৯০ ডিগ্রি",
        "(iv) ১৮০ ডিগ্রি",
        "(v) ৯০° থেকে বড় ও ১৮০° থেকে ছোট"
      ],
      "marks": 5,
      "answers": [
        "(ক) সমকোণ — (iii) ৯০ ডিগ্রি",
        "(খ) সরলকোণ — (iv) ১৮০ ডিগ্রি",
        "(গ) সূক্ষ্মকোণ — (i) ৯০ ডিগ্রির চেয়ে কম",
        "(ঘ) স্থূলকোণ — (v) ৯০° থেকে বড় ও ১৮০° থেকে ছোট",
        "(ঙ) সামান্তরিকের বিপরীত বাহু — (ii) পরস্পর সমান ও সমান্তরাল"
      ]
    },
    "shortQuestions": [
      {
        "id": "c4m-s1",
        "chapterId": "c4-m-ch1",
        "question": "সম্পর্ক প্রতীক (<, >) ব্যবহার করে তুলনা করো: ৯৫,৪২০ [ ] ৯৫,২৪০",
        "answer": "৯৫,৪২০ > ৯৫,২৪০",
        "marks": 3
      },
      {
        "id": "c4m-s2",
        "chapterId": "c4-m-ch5",
        "question": "বন্ধনী ব্যবহারের নিয়ম মেনে হিসাব করো: ২৪ ÷ (৪ + ২) × ৩",
        "answer": "২৪ ÷ (৪ + ২) × ৩ = ২৪ ÷ ৬ × ৩ = ৪ × ৩ = ১২",
        "marks": 3
      },
      {
        "id": "c4m-s3",
        "chapterId": "c4-m-ch6",
        "question": "গ.সা.গু ও ল.সা.গু-এর পূর্ণরূপ লেখো।",
        "answer": "গ.সা.গু = গরিষ্ঠ সাধারণ গুণনীয়ক, ল.সা.গু = লঘিষ্ঠ সাধারণ গুণিতক।",
        "marks": 3
      },
      {
        "id": "c4m-s4",
        "chapterId": "c4-m-ch7",
        "question": "৩/৮ এবং ৫/৮ এর মধ্যে কোনটি বড় এবং কেন?",
        "answer": "৫/৮ বড়; কারণ হর একই হলে যে ভগ্নাংশের লব বড়, সেই ভগ্নাংশটি বড় হয়।",
        "marks": 3
      },
      {
        "id": "c4m-s5",
        "chapterId": "c4-m-ch9",
        "question": "একটি আয়তাকার মেঝের দৈর্ঘ্য ৮ মিটার এবং প্রস্থ ৫ মিটার হলে এর ক্ষেত্রফল কত?",
        "answer": "ক্ষেত্রফল = দৈর্ঘ্য × প্রস্থ = ৮ × ৫ = ৪০ বর্গমিটার।",
        "marks": 3
      }
    ],
    "broadQuestions": [
      {
        "id": "c4m-b1",
        "chapterId": "c4-m-ch2",
        "question": "একটি গুদামে ৮৫,৭৫০ বস্তা চাল ছিল। প্রথম দিন ১২,৪০০ বস্তা এবং দ্বিতীয় দিন ১৮,৩৫০ বস্তা চাল বিক্রি হলো। গুদামে আর কত বস্তা চাল অবশিষ্ট রইল?",
        "answer": "মোট বিক্রি = ১২,৪০০ + ১৮,৩৫০ = ৩০,৭৫০ বস্তা। গুদামে অবশিষ্ট রইল = ৮৫,৭৫০ - ৩০,৭৫০ = ৫৫,০০০ বস্তা চাল।",
        "marks": 6
      },
      {
        "id": "c4m-b2",
        "chapterId": "c4-m-ch3",
        "question": "একটি বিদ্যালয়ের প্রতিটি শ্রেণিতে ৪৫ জন শিক্ষার্থী আছে। বিদ্যালয়ে মোট ৮টি শ্রেণি থাকলে মোট শিক্ষার্থীর সংখ্যা কত? প্রত্যেক শিক্ষার্থীকে ৬টি করে খাতা দেওয়া হলে মোট কতটি খাতা প্রয়োজন হবে?",
        "answer": "মোট শিক্ষার্থী = ৪৫ × ৮ = ৩৬০ জন। মোট খাতা = ৩৬০ × ৬ = ২,১৬০টি খাতা প্রয়োজন।",
        "marks": 6
      },
      {
        "id": "c4m-b3",
        "chapterId": "c4-m-ch6",
        "question": "একটি পরিবারে ১২টি আপেল ও ১৮টি কমলা আছে। কোনো ফল না কেটে সর্বোচ্চ কতজন শিশুর মধ্যে ফলগুলো সমানভাবে ভাগ করে দেওয়া যাবে? প্রত্যেকে কয়টি করে আপেল ও কমলা পাবে?",
        "answer": "১২ ও ১৮ এর গ.সা.গু = ৬। সুতরাং সর্বোচ্চ ৬ জন শিশুর মধ্যে সমানভাবে ভাগ করে দেওয়া যাবে। প্রত্যেকে আপেল পাবে = ১২ ÷ ৬ = ২টি এবং কমলা পাবে = ১৮ ÷ ৬ = ৩টি।",
        "marks": 6
      },
      {
        "id": "c4m-b4",
        "chapterId": "c4-m-ch10",
        "question": "চিত্রসহ সমকোণী ত্রিভুজ ও স্থূলকোণী ত্রিভুজের সংজ্ঞা ও বৈশিষ্ট্য লেখো।",
        "answer": "১. সমকোণী ত্রিভুজ: যে ত্রিভুজের একটি কোণ সমকোণ (৯০°), তাকে সমকোণী ত্রিভুজ বলে। ২. স্থূলকোণী ত্রিভুজ: যে ত্রিভুজের একটি কোণ স্থূলকোণ (৯০° এর চেয়ে বড় কিন্তু ১৮০° এর চেয়ে ছোট), তাকে স্থূলকোণী ত্রিভুজ বলে।",
        "marks": 6
      }
    ]
  },
  "class-4-science": {
    "id": "c4-s",
    "classId": "class-4",
    "subject": "প্রাথমিক বিজ্ঞান",
    "mcq": [
      {
        "id": "c4s-m1",
        "chapterId": "c4-s-ch1",
        "question": "খাদ্য তৈরি করার সময় উদ্ভিদ কী ত্যাগ করে?",
        "options": [
          "অক্সিজেন",
          "কার্বন ডাইঅক্সাইড",
          "নাইট্রোজেন",
          "জলীয়বাষ্প"
        ],
        "answer": "অক্সিজেন",
        "marks": 1
      },
      {
        "id": "c4s-m2",
        "chapterId": "c4-s-ch2",
        "question": "নিচের কোনটি সংক্রামক রোগ?",
        "options": [
          "ডায়াবেটিস",
          "উচ্চ রক্তচাপ",
          "ম্যালেরিয়া",
          "রাতকানা"
        ],
        "answer": "ম্যালেরিয়া",
        "marks": 1
      },
      {
        "id": "c4s-m3",
        "chapterId": "c4-s-ch4",
        "question": "কোন পরিবর্তনটি রাসায়নিক পরিবর্তন নয়?",
        "options": [
          "লোহায় মরিচা ধরা",
          "কাচ ভাঙা",
          "দুধ থেকে দই তৈরি হওয়া",
          "কাগজ পোড়ানো"
        ],
        "answer": "কাচ ভাঙা",
        "marks": 1
      },
      {
        "id": "c4s-m4",
        "chapterId": "c4-s-ch8",
        "question": "পূর্ণিমায় কী ঘটে?",
        "options": [
          "পৃথিবী থাকে সূর্য ও চাঁদের মাঝখানে",
          "চাঁদ থাকে সূর্য ও পৃথিবীর মাঝখানে",
          "সূর্য থাকে পৃথিবী ও চাঁদের মাঝখানে",
          "চাঁদ পৃথিবীর ছায়ায় সম্পূর্ণ ঢেকে যায়"
        ],
        "answer": "পৃথিবী থাকে সূর্য ও চাঁদের মাঝখানে",
        "marks": 1
      },
      {
        "id": "c4s-m5",
        "chapterId": "c4-s-ch10",
        "question": "কোনটি তথ্য বিনিময়ের প্রাচীনতম প্রযুক্তি?",
        "options": [
          "ই-মেইল",
          "টেলিফোন",
          "কবুতর",
          "ইন্টারনেট"
        ],
        "answer": "কবুতর",
        "marks": 1
      }
    ],
    "fillInTheBlanks": [
      {
        "id": "c4s-f1",
        "chapterId": "c4-s-ch1",
        "sentence": "ফুলের উজ্জ্বল ও রঙিন অংশ হলো ____।",
        "answer": "দল বা পাপড়ি",
        "marks": 1
      },
      {
        "id": "c4s-f2",
        "chapterId": "c4-s-ch3",
        "sentence": "প্রাথমিক চিকিৎসা ____ সম্ভাবনা কমায়।",
        "answer": "জীবনহানির",
        "marks": 1
      },
      {
        "id": "c4s-f3",
        "chapterId": "c4-s-ch5",
        "sentence": "গরম পানির ফ্লাক্স ব্যবহারে ____ শক্তির অপচয় কমে।",
        "answer": "তাপ",
        "marks": 1
      },
      {
        "id": "c4s-f4",
        "chapterId": "c4-s-ch9",
        "sentence": "সাদা পালকের মতো মেঘগুলোকে বলে ____ মেঘ।",
        "answer": "সাইরাস",
        "marks": 1
      },
      {
        "id": "c4s-f5",
        "chapterId": "c4-s-ch11",
        "sentence": "স্ক্র্যাচের একটি কার্টুন চরিত্র হলো ____।",
        "answer": "স্প্রাইট",
        "marks": 1
      }
    ],
    "trueFalse": [
      {
        "id": "c4s-tf1",
        "chapterId": "c4-s-ch1",
        "statement": "উদ্ভিদ নিজের খাদ্য নিজেই তৈরি করে।",
        "isTrue": true,
        "answer": "শুদ্ধ",
        "marks": 1
      },
      {
        "id": "c4s-tf2",
        "chapterId": "c4-s-ch1",
        "statement": "গাছের পাতায় পরাগরেণু উৎপন্ন হয়।",
        "isTrue": false,
        "answer": "অশুদ্ধ (সঠিক: ফুলের পরাগধানীতে পরাগরেণু উৎপন্ন হয়)",
        "marks": 1
      },
      {
        "id": "c4s-tf3",
        "chapterId": "c4-s-ch7",
        "statement": "প্রাকৃতিক সম্পদ মানুষ তৈরি করতে পারে না।",
        "isTrue": true,
        "answer": "শুদ্ধ",
        "marks": 1
      },
      {
        "id": "c4s-tf4",
        "chapterId": "c4-s-ch7",
        "statement": "বায়ুপ্রবাহ অনবায়নযোগ্য প্রাকৃতিক সম্পদ।",
        "isTrue": false,
        "answer": "অশুদ্ধ (সঠিক: বায়ুপ্রবাহ নবায়নযোগ্য প্রাকৃতিক সম্পদ)",
        "marks": 1
      },
      {
        "id": "c4s-tf5",
        "chapterId": "c4-s-ch7",
        "statement": "কাগজ থেকে মণ্ড তৈরি করে পুনরায় কাগজ তৈরি করা হচ্ছে সম্পদের পুনর্ব্যবহার।",
        "isTrue": false,
        "answer": "অশুদ্ধ (সঠিক: এটি সম্পদের পুনঃপ্রক্রিয়াকরণ বা রিসাইকেল)",
        "marks": 1
      }
    ],
    "matching": {
      "left": [
        "(ক) মঙ্গল গ্রহ",
        "(খ) বুধ গ্রহ",
        "(গ) শুক্র গ্রহ",
        "(ঘ) পৃথিবী",
        "(ঙ) নেপচুন"
      ],
      "right": [
        "(i) সূর্য থেকে সবচেয়ে দূরের গ্রহ",
        "(ii) এর পরিবেশ জীবদের বসবাসের উপযোগী",
        "(iii) লাল গ্রহ বলা হয়",
        "(iv) সূর্যের সবচেয়ে কাছের গ্রহ",
        "(v) তাপমাত্রা সবচেয়ে বেশি"
      ],
      "marks": 5,
      "answers": [
        "(ক) মঙ্গল গ্রহ — (iii) লাল গ্রহ বলা হয়",
        "(খ) বুধ গ্রহ — (iv) সূর্যের সবচেয়ে কাছের গ্রহ",
        "(গ) শুক্র গ্রহ — (v) তাপমাত্রা সবচেয়ে বেশি",
        "(ঘ) পৃথিবী — (ii) এর পরিবেশ জীবদের বসবাসের উপযোগী",
        "(ঙ) নেপচুন — (i) সূর্য থেকে সবচেয়ে দূরের গ্রহ"
      ]
    },
    "shortQuestions": [
      {
        "id": "c4s-s1",
        "chapterId": "c4-s-ch1",
        "question": "বীজ থেকে চারাগাছ জন্মাতে কী কী প্রয়োজন হয়?",
        "answer": "বীজ থেকে চারাগাছ জন্মাতে অর্থাৎ অঙ্কুরোদ্গমের জন্য পরিবেশের তাপ, আলো, বাতাস ও পানি প্রয়োজন হয়।",
        "marks": 3
      },
      {
        "id": "c4s-s2",
        "chapterId": "c4-s-ch2",
        "question": "ডায়রিয়া হলে স্যালাইন খেতে হয় কেন?",
        "answer": "ডায়রিয়া হলে ঘনঘন পাতলা পায়খানার ফলে শরীর পানিশূন্য হয়ে যায়। দেহের পানিশূন্যতা রোধ করতে ও সুস্থ থাকতে স্যালাইন খেতে হয়।",
        "marks": 3
      },
      {
        "id": "c4s-s3",
        "chapterId": "c4-s-ch4",
        "question": "পদার্থের কোন বৈশিষ্ট্যটি গ্লাসে রাখা পানিতে পাথর ফেললে বোঝা যায়?",
        "answer": "গ্লাসে রাখা পানিতে পাথর ফেললে পানির স্তর উপরে উঠে আসে; এর মাধ্যমে বোঝা যায় যে পদার্থ জায়গা দখল করে।",
        "marks": 3
      },
      {
        "id": "c4s-s4",
        "chapterId": "c4-s-ch8",
        "question": "ইউরেনাস গ্রহকে নীল এবং মঙ্গল গ্রহকে লাল গ্রহ বলা হয় কেন?",
        "answer": "ইউরেনাস গ্রহের বায়ুমণ্ডলে থাকা মিথেন গ্যাসের কারণে একে নীল এবং মঙ্গল গ্রহের পৃষ্ঠ কমলাভ-লাল হওয়ায় একে লাল গ্রহ বলা হয়।",
        "marks": 3
      },
      {
        "id": "c4s-s5",
        "chapterId": "c4-s-ch11",
        "question": "স্ক্র্যাচ কী?",
        "answer": "স্ক্র্যাচ (Scratch) হলো শিশুদের জন্য ব্লক-কোড ভিত্তিক একটি কম্পিউটার প্রোগ্রাম, যার মাধ্যমে ব্লক-কোড জোড়া লাগিয়ে সহজেই খেলা, অ্যানিমেশন ও ছবি তৈরি করা যায়।",
        "marks": 3
      }
    ],
    "broadQuestions": [
      {
        "id": "c4s-b1",
        "chapterId": "c4-s-ch1",
        "question": "ফুলের বিভিন্ন অংশের কাজ বর্ণনা করো।",
        "answer": "১. বৃত্তি: কুঁড়ি অবস্থায় ফুলের ভেতরের অংশকে রোদ, বৃষ্টি ও পোকামাকড় থেকে রক্ষা করে। ২. দলমণ্ডল: রঙিন পাপড়ি পোকামাকড় আকর্ষণ করে পরাগায়নে সহায়তা করে। ৩. পুংস্তবক: পরাগধানীতে পরাগরেণু উৎপন্ন করে। ৪. স্ত্রীস্তবক: ডিম্বক ও গর্ভাশয় ধারণ করে, যা নিষেকের পর যথাক্রমে বীজ ও ফলে পরিণত হয়।",
        "marks": 6
      },
      {
        "id": "c4s-b2",
        "chapterId": "c4-s-ch8",
        "question": "অমাবস্যা ও পূর্ণিমার সময় সূর্য, পৃথিবী ও চাঁদের অবস্থান ব্যাখ্যা করো।",
        "answer": "অমাবস্যা: অমাবস্যার সময় চাঁদ, সূর্য ও পৃথিবীর মাঝখানে থাকে; ফলে চাঁদের অন্ধকার দিক পৃথিবীর দিকে থাকে এবং চাঁদ দেখা যায় না। পূর্ণিমা: পূর্ণিমার সময় পৃথিবী, সূর্য ও চাঁদের মাঝখানে থাকে; ফলে চাঁদের সম্পূর্ণ আলোকিত অংশ পৃথিবী থেকে গোলাকার দেখা যায়।",
        "marks": 6
      },
      {
        "id": "c4s-b3",
        "chapterId": "c4-s-ch11",
        "question": "স্ক্র্যাচ এডিটরের কার্যাবলি বর্ণনা করো।",
        "answer": "স্ক্র্যাচ এডিটরের তিনটি প্রধান অংশ রয়েছে: ১. কোড এলাকা: বাম পাশের অংশ, যেখানে গতি, চেহারা, শব্দ, ঘটনা ইত্যাদি রঙিন ব্লক-কোড থাকে। ২. স্ক্রিপ্ট এলাকা: মাঝখানের অংশ, যেখানে কোড এলাকা থেকে ব্লক-কোড এনে পর্যায়ক্রমে জোড়া লাগানো হয়। ৩. স্টেজ বা মঞ্চ: ডান পাশের অংশ, যেখানে ব্লক-কোড অনুযায়ী স্প্রাইটের কাজটি দৃশ্যমান হয়।",
        "marks": 6
      }
    ]
  },
  "class-4-bgs": {
    "id": "c4-bgs",
    "classId": "class-4",
    "subject": "বাংলাদেশ ও বিশ্বপরিচয়",
    "mcq": [
      {
        "id": "c4bgs-m1",
        "chapterId": "c4-bgs-ch1",
        "question": "নিচের কোনটি পরিবেশকে সতেজ ও আরামদায়ক করে?",
        "options": [
          "যানবাহন",
          "হাটবাজার",
          "গাছপালা",
          "ঘরবাড়ি"
        ],
        "answer": "গাছপালা",
        "marks": 1
      },
      {
        "id": "c4bgs-m2",
        "chapterId": "c4-bgs-ch2",
        "question": "সকল ধর্মের প্রতি শ্রদ্ধা প্রদর্শন করলে কী গড়ে ওঠে?",
        "options": [
          "অবকাঠামো",
          "আর্থিক সম্পর্ক",
          "আত্মীয়তার সম্পর্ক",
          "ধর্মীয় সম্প্রীতি"
        ],
        "answer": "ধর্মীয় সম্প্রীতি",
        "marks": 1
      },
      {
        "id": "c4bgs-m3",
        "chapterId": "c4-bgs-ch4",
        "question": "চাকমাদের নিজস্ব ভাষা কোনটি?",
        "options": [
          "বিষ্ণুপ্রিয়া",
          "চাঙমা",
          "মৈতৈ",
          "ককবরক"
        ],
        "answer": "চাঙমা",
        "marks": 1
      },
      {
        "id": "c4bgs-m4",
        "chapterId": "c4-bgs-ch5",
        "question": "পূর্ব পাকিস্তানের ‘নিজস্ব মুদ্রা’ দাবি নিচের কোনটির সাথে সম্পর্কযুক্ত?",
        "options": [
          "ভাষা আন্দোলন",
          "প্রাদেশিক নির্বাচন",
          "ঊনসত্তরের গণঅভ্যুত্থান",
          "ছয় দফা"
        ],
        "answer": "ছয় দফা",
        "marks": 1
      },
      {
        "id": "c4bgs-m5",
        "chapterId": "c4-bgs-ch8",
        "question": "কত বছর বয়স থেকে ভোট প্রদান করা যাবে?",
        "options": [
          "১৭ বছর",
          "১৮ বছর",
          "১৯ বছর",
          "২০ বছর"
        ],
        "answer": "১৮ বছর",
        "marks": 1
      }
    ],
    "fillInTheBlanks": [
      {
        "id": "c4bgs-f1",
        "chapterId": "c4-bgs-ch1",
        "sentence": "মাটি ছাঁকনির মতো কাজ করে বৃষ্টির পানিকে ____ করে।",
        "answer": "বিশুদ্ধ",
        "marks": 1
      },
      {
        "id": "c4bgs-f2",
        "chapterId": "c4-bgs-ch4",
        "sentence": "ত্রিপুরাদের নববর্ষের উৎসবের নাম হলো ____।",
        "answer": "বৈসু",
        "marks": 1
      },
      {
        "id": "c4bgs-f3",
        "chapterId": "c4-bgs-ch5",
        "sentence": "ছয় দফার মাধ্যমে পূর্ব পাকিস্তানের পূর্ণ ____ দাবি করা হয়।",
        "answer": "স্বায়ত্তশাসন",
        "marks": 1
      },
      {
        "id": "c4bgs-f4",
        "chapterId": "c4-bgs-ch6",
        "sentence": "পুরান ঢাকার ঘুড়ি ওড়ানো প্রতিযোগিতা ____ নামে পরিচিত।",
        "answer": "সাকরাইন",
        "marks": 1
      },
      {
        "id": "c4bgs-f5",
        "chapterId": "c4-bgs-ch11",
        "sentence": "ভারতের তুলনায় বাংলাদেশে জনসংখ্যার ঘনত্ব ____।",
        "answer": "বেশি",
        "marks": 1
      }
    ],
    "trueFalse": [
      {
        "id": "c4bgs-tf1",
        "chapterId": "c4-bgs-ch1",
        "statement": "প্লাস্টিকের বোতল জলাশয়ে ফেললে পানিদূষণ হয়।",
        "isTrue": true,
        "answer": "শুদ্ধ",
        "marks": 1
      },
      {
        "id": "c4bgs-tf2",
        "chapterId": "c4-bgs-ch4",
        "statement": "চাকমা পরিবার পিতৃতান্ত্রিক।",
        "isTrue": true,
        "answer": "শুদ্ধ",
        "marks": 1
      },
      {
        "id": "c4bgs-tf3",
        "chapterId": "c4-bgs-ch7",
        "statement": "ব্রহ্মপুত্র পূর্ব এশিয়ার দীর্ঘতম নদী।",
        "isTrue": false,
        "answer": "অশুদ্ধ (সঠিক: ইয়াংসিকিয়াং পূর্ব এশিয়ার এবং ব্রহ্মপুত্র দক্ষিণ এশিয়ার দীর্ঘতম নদী)",
        "marks": 1
      },
      {
        "id": "c4bgs-tf4",
        "chapterId": "c4-bgs-ch8",
        "statement": "ভোট প্রদান নাগরিকের সামাজিক অধিকার।",
        "isTrue": false,
        "answer": "অশুদ্ধ (সঠিক: এটি রাজনৈতিক অধিকার)",
        "marks": 1
      },
      {
        "id": "c4bgs-tf5",
        "chapterId": "c4-bgs-ch14",
        "statement": "ঘূর্ণিঝড় শুরুর আগে নিরাপদ আশ্রয়ে যাওয়া উচিত।",
        "isTrue": true,
        "answer": "শুদ্ধ",
        "marks": 1
      }
    ],
    "matching": {
      "left": [
        "(ক) ভাষা আন্দোলন সংঘটিত হয়",
        "(খ) প্রাদেশিক পরিষদ নির্বাচন অনুষ্ঠিত হয়",
        "(গ) বাংলা ভাষাকে রাষ্ট্রভাষার স্বীকৃতি দেওয়া হয়",
        "(ঘ) ছয় দফা দাবি উত্থাপিত হয়",
        "(ঙ) পূর্ব পাকিস্তানে সাধারণ নির্বাচন অনুষ্ঠিত হয়"
      ],
      "right": [
        "(i) ১৯৫৬",
        "(ii) ১৯৬৬",
        "(iii) ১৯৫২",
        "(iv) ১৯৭০",
        "(v) ১৯৫৪"
      ],
      "marks": 5,
      "answers": [
        "(ক) ভাষা আন্দোলন সংঘটিত হয় — (iii) ১৯৫২",
        "(খ) প্রাদেশিক পরিষদ নির্বাচন অনুষ্ঠিত হয় — (v) ১৯৫৪",
        "(গ) বাংলা ভাষাকে রাষ্ট্রভাষার স্বীকৃতি দেওয়া হয় — (i) ১৯৫৬",
        "(ঘ) ছয় দফা দাবি উত্থাপিত হয় — (ii) ১৯৬৬",
        "(ঙ) পূর্ব পাকিস্তানে সাধারণ নির্বাচন অনুষ্ঠিত হয় — (iv) ১৯৭০"
      ]
    },
    "shortQuestions": [
      {
        "id": "c4bgs-s1",
        "chapterId": "c4-bgs-ch1",
        "question": "মাটিদূষণের তিনটি কারণ লেখো।",
        "answer": "১. ফসলি জমিতে কীটনাশক ব্যবহার, ২. যেখানে-সেখানে পলিথিন ও প্লাস্টিক ফেলা এবং ৩. উপকূলীয় অঞ্চলে বাঁধ দিয়ে চিংড়ি চাষ ও ইটের জন্য মাটি বিক্রি করা।",
        "marks": 3
      },
      {
        "id": "c4bgs-s2",
        "chapterId": "c4-bgs-ch4",
        "question": "চাকমা জনগোষ্ঠী বাংলাদেশের কোন অঞ্চলে বসবাস করে?",
        "answer": "চাকমা জনগোষ্ঠী বাংলাদেশের রাঙামাটি, বান্দরবান ও খাগড়াছড়ি অঞ্চলে বসবাস করে।",
        "marks": 3
      },
      {
        "id": "c4bgs-s3",
        "chapterId": "c4-bgs-ch5",
        "question": "১৯৫৪ সালে কাদের নেতৃত্বে ‘যুক্তফ্রন্ট’ গঠিত হয়েছিল?",
        "answer": "শেরে বাংলা এ. কে. ফজলুল হক, মওলানা আবদুল হামিদ খান ভাসানী ও হোসেন শহীদ সোহরাওয়ার্দীর নেতৃত্বে।",
        "marks": 3
      },
      {
        "id": "c4bgs-s4",
        "chapterId": "c4-bgs-ch10",
        "question": "বাংলাদেশের প্রধান তিনটি নদ-নদীর নাম লেখো।",
        "answer": "পদ্মা, মেঘনা ও যমুনা।",
        "marks": 3
      },
      {
        "id": "c4bgs-s5",
        "chapterId": "c4-bgs-ch14",
        "question": "অগ্নিকাণ্ডের ফলে কী ধরনের ক্ষয়ক্ষতি হতে পারে?",
        "answer": "বসতঘর, দোকানপাট ও গবাদিপশু পুড়ে যায়, প্রাণহানি ঘটে এবং পরিবেশের ব্যাপক ক্ষতি হয়।",
        "marks": 3
      }
    ],
    "broadQuestions": [
      {
        "id": "c4bgs-b1",
        "chapterId": "c4-bgs-ch5",
        "question": "১৯৫২ সালের ভাষা আন্দোলন আমাদের জন্য কেন গুরুত্বপূর্ণ?",
        "answer": "পাকিস্তানের অধিকাংশ মানুষের ভাষা ছিল বাংলা, কিন্তু পশ্চিম পাকিস্তানি শাসকেরা উর্দুকে রাষ্ট্রভাষা হিসেবে চাপিয়ে দিতে চায়। এর প্রতিবাদে ১৯৫২ সালের ২১ ফেব্রুয়ারি বাঙালিরা মিছিল করলে পুলিশ গুলি চালায় এবং রফিক, সালাম, জব্বার, বরকত ও শফিউর শহিদ হন। তাঁদের আত্মত্যাগের ফলে ১৯৫৬ সালে বাংলা রাষ্ট্রভাষার স্বীকৃতি পায় এবং স্বাধিকার আন্দোলনের পথ প্রশস্ত হয়।",
        "marks": 6
      },
      {
        "id": "c4bgs-b2",
        "chapterId": "c4-bgs-ch8",
        "question": "নাগরিক হিসেবে আমাদের কী কী অধিকার পাওয়ার সুযোগ রয়েছে তা বর্ণনা করো।",
        "answer": "বাংলাদেশের নাগরিক হিসেবে আমরা প্রধানত তিন ধরনের অধিকার ভোগ করি: ১. সামাজিক অধিকার (খাদ্য, বস্ত্র, বাসস্থান, শিক্ষা ও নিজ ধর্ম পালনের অধিকার), ২. রাজনৈতিক অধিকার (১৮ বছরে ভোটদান, মত প্রকাশ ও নির্বাচনে প্রার্থী হওয়ার অধিকার) এবং ৩. অর্থনৈতিক অধিকার (স্বাধীনভাবে আয়, ন্যায্য মজুরি ও সম্পত্তি ভোগের অধিকার)।",
        "marks": 6
      },
      {
        "id": "c4bgs-b3",
        "chapterId": "c4-bgs-ch14",
        "question": "ঘূর্ণিঝড়ের সংবাদ জেনে কী ধরনের পূর্বপ্রস্তুতি গ্রহণ করবে তা বর্ণনা করো।",
        "answer": "১. চুলার আগুন নিভিয়ে বিদ্যুৎ সংযোগের মেইন সুইচ বন্ধ করব। ২. মোবাইলে চার্জ দিয়ে প্রয়োজনীয় জিনিসপত্র গুছিয়ে রাখব। ৩. গবাদিপশু নিরাপদ স্থানে রাখব। ৪. জমির দলিল ও জরুরি কাগজপত্র পানি-নিরোধক কৌটায় ভরে রাখব। ৫. শুকনো খাবার, বিশুদ্ধ পানি, টর্চলাইট ও ওষুধ সাথে নিয়ে ঘূর্ণিঝড়ের আগেই আশ্রয়কেন্দ্রে যাব।",
        "marks": 6
      }
    ]
  },
  "class-4-islamic": {
    "id": "c4-isl",
    "classId": "class-4",
    "subject": "ইসলাম ও নৈতিক শিক্ষা",
    "mcq": [
      {
        "id": "c4isl-m1",
        "chapterId": "c4-isl-ch1",
        "question": "কোনটি মহান আল্লাহর জাতি (সত্তাগত) নাম?",
        "options": [
          "আল-কাদির",
          "আল-বাসিত",
          "আল-হালিম",
          "আল্লাহ"
        ],
        "answer": "আল্লাহ",
        "marks": 1
      },
      {
        "id": "c4isl-m2",
        "chapterId": "c4-isl-ch2",
        "question": "হজরত ইবরাহিম (আ.)-এর উপাধি কী ছিল?",
        "options": [
          "ওয়ালীউল্লাহ",
          "খলিলুল্লাহ",
          "কালিমুল্লাহ",
          "নাবিউল্লাহ"
        ],
        "answer": "খলিলুল্লাহ",
        "marks": 1
      },
      {
        "id": "c4isl-m3",
        "chapterId": "c4-isl-ch3",
        "question": "কোনটি নৈতিক গুণ?",
        "options": [
          "কৃপণতা করা",
          "সত্য কথা বলা",
          "প্রতারণা করা",
          "অপব্যয় করা"
        ],
        "answer": "সত্য কথা বলা",
        "marks": 1
      },
      {
        "id": "c4isl-m4",
        "chapterId": "c4-isl-ch4",
        "question": "‘ধর্মের ব্যাপারে কোন জবরদস্তি নেই’—এটি কোন সূরায় আছে?",
        "options": [
          "সূরা বাকারা",
          "সূরা কাফিরুন",
          "সূরা ফাতিহা",
          "সূরা নাস"
        ],
        "answer": "সূরা বাকারা",
        "marks": 1
      },
      {
        "id": "c4isl-m5",
        "chapterId": "c4-isl-ch5",
        "question": "জীববৈচিত্র্য পৃথিবীর জন্য কেন গুরুত্বপূর্ণ?",
        "options": [
          "খাদ্যের অভাব ঘটায়",
          "পরিবেশের ভারসাম্য রক্ষা করে",
          "মানুষকে অলস করে",
          "জীবন ধ্বংস করে"
        ],
        "answer": "পরিবেশের ভারসাম্য রক্ষা করে",
        "marks": 1
      }
    ],
    "fillInTheBlanks": [
      {
        "id": "c4isl-f1",
        "chapterId": "c4-isl-ch1",
        "sentence": "‘আল-আসমাউল হুসনা’ অর্থ হলো ____।",
        "answer": "সুন্দরতম নামসমূহ",
        "marks": 1
      },
      {
        "id": "c4isl-f2",
        "chapterId": "c4-isl-ch2",
        "sentence": "হজরত ____ (আ.)-কে খলিলুল্লাহ বা আল্লাহর বন্ধু বলা হয়।",
        "answer": "ইবরাহিম",
        "marks": 1
      },
      {
        "id": "c4isl-f3",
        "chapterId": "c4-isl-ch3",
        "sentence": "মক্কা বিজয়ের পর মহানবি (স.) সবাইকে ____ করে দিলেন।",
        "answer": "ক্ষমা",
        "marks": 1
      },
      {
        "id": "c4isl-f4",
        "chapterId": "c4-isl-ch4",
        "sentence": "ধর্মীয় সম্প্রীতি হলো সকল ধর্মের মানুষের মাঝে ____ বজায় রাখা।",
        "answer": "সুসম্পর্ক",
        "marks": 1
      },
      {
        "id": "c4isl-f5",
        "chapterId": "c4-isl-ch5",
        "sentence": "____ পৃথিবীর কল্যাণে সহায়ক।",
        "answer": "বৃক্ষরোপণ",
        "marks": 1
      }
    ],
    "trueFalse": [
      {
        "id": "c4isl-tf1",
        "chapterId": "c4-isl-ch1",
        "statement": "মহান আল্লাহর গুণ দ্বারা উদ্বুদ্ধ হয়ে আমরা ভালো কাজ করতে পারি।",
        "isTrue": true,
        "answer": "শুদ্ধ",
        "marks": 1
      },
      {
        "id": "c4isl-tf2",
        "chapterId": "c4-isl-ch1",
        "statement": "ইমানে মুফাসসাল হলো ইমানের বিষয়গুলোর সংক্ষিপ্ত বিবরণ।",
        "isTrue": false,
        "answer": "অশুদ্ধ (সঠিক: ইমানে মুফাসসাল হলো ইমানের বিষয়গুলোর বিস্তারিত বিবরণ।)",
        "marks": 1
      },
      {
        "id": "c4isl-tf3",
        "chapterId": "c4-isl-ch2",
        "statement": "হজরত উমর (রা.) সাধারণ জনগণের সামনে জবাবদিহিতা করতেন না।",
        "isTrue": false,
        "answer": "অশুদ্ধ (সঠিক: হজরত উমর (রা.) সাধারণ জনগণের সামনে জবাবদিহিতা করতেন।)",
        "marks": 1
      },
      {
        "id": "c4isl-tf4",
        "chapterId": "c4-isl-ch4",
        "statement": "সকল ধর্মের মানুষকে মর্যাদা দেওয়া ইসলামের শিক্ষা।",
        "isTrue": true,
        "answer": "শুদ্ধ",
        "marks": 1
      },
      {
        "id": "c4isl-tf5",
        "chapterId": "c4-isl-ch5",
        "statement": "প্রত্যেক প্রাণীর উপকার করাতে পুণ্য রয়েছে।",
        "isTrue": true,
        "answer": "শুদ্ধ",
        "marks": 1
      }
    ],
    "matching": {
      "chapterId": "c4-isl-ch1",
      "left": [
        "(ক) মহান আল্লাহর সুন্দরতম নামসমূহে",
        "(খ) পবিত্র কুরআন শুধু পড়তে পারলে হবে না",
        "(গ) মহান আল্লাহ সহনশীলতা পছন্দ করেন",
        "(ঘ) ইবাদতের মাধ্যমে আমরা",
        "(ঙ) তোমাদের মধ্যে সেই সর্বোত্তম"
      ],
      "right": [
        "(i) তা সহিহও হতে হবে।",
        "(ii) সময়ানুবর্তিতা ও নিয়মানুবর্তিতার অনুশীলন করতে পারি।",
        "(iii) যে নিজে কুরআন শেখে এবং অপরকে তা শেখায়।",
        "(iv) তার পরিচয় খুব সুন্দরভাবে ফুটে উঠেছে।",
        "(v) তাই আমরা সহনশীল হব।"
      ],
      "marks": 5,
      "answers": [
        "(ক) মহান আল্লাহর সুন্দরতম নামসমূহে — (iv) তার পরিচয় খুব সুন্দরভাবে ফুটে উঠেছে।",
        "(খ) পবিত্র কুরআন শুধু পড়তে পারলে হবে না — (i) তা সহিহও হতে হবে।",
        "(গ) মহান আল্লাহ সহনশীলতা পছন্দ করেন — (v) তাই আমরা সহনশীল হব।",
        "(ঘ) ইবাদতের মাধ্যমে আমরা — (ii) সময়ানুবর্তিতা ও নিয়মানুবর্তিতার অনুশীলন করতে পারি।",
        "(ঙ) তোমাদের মধ্যে সেই সর্বোত্তম — (iii) যে নিজে কুরআন শেখে এবং অপরকে তা শেখায়।"
      ]
    },
    "shortQuestions": [
      {
        "id": "c4isl-s1",
        "chapterId": "c4-isl-ch1",
        "question": "মহান আল্লাহর দুটি গুণবাচক নাম অর্থসহ লেখো।",
        "answer": "১. আল-খালিক — অর্থ: সৃষ্টিকর্তা ও ২. আর-রাহমান — অর্থ: পরম করুণাময়।",
        "marks": 3
      },
      {
        "id": "c4isl-s2",
        "chapterId": "c4-isl-ch1",
        "question": "সালাতের একটি আরকান ও একটি আহকাম লেখো।",
        "answer": "সালাতের একটি আহকাম হলো শরীর পবিত্র হওয়া (ওজু, তায়াম্মুম বা গোসলের মাধ্যমে) এবং একটি আরকান হলো প্রত্যেক রাকাতে রুকু করা।",
        "marks": 3
      },
      {
        "id": "c4isl-s3",
        "chapterId": "c4-isl-ch2",
        "question": "হজরত উমর ফারুক (রা.)-এর জীবনের তিনটি ভালো গুণ লেখো।",
        "answer": "১. ন্যায়পরায়ণতা ও নিরপেক্ষ বিচারব্যবস্থা, ২. অসীম সাহসিকতা ও সত্য-মিথ্যার পার্থক্য করার ক্ষমতা এবং ৩. সাম্য, উদারতা ও জনগণের সামনে জবাবদিহিতা।",
        "marks": 3
      },
      {
        "id": "c4isl-s4",
        "chapterId": "c4-isl-ch3",
        "question": "দেশপ্রেমমূলক দুটি কাজের উদাহরণ দাও।",
        "answer": "১. দেশের প্রাকৃতিক ও সামাজিক সম্পদ সংরক্ষণ করা এবং অপচয় না করা এবং ২. নিজ নিজ দায়িত্ব ও কর্তব্য সঠিকভাবে পালন করে দেশের কল্যাণে কাজ করা।",
        "marks": 3
      },
      {
        "id": "c4isl-s5",
        "chapterId": "c4-isl-ch4",
        "question": "হজরত উমর (রা.) কেন গির্জার ভিতরে নামাজ আদায় করতে রাজি হননি?",
        "answer": "হজরত উমর (রা.) ভেবেছিলেন তিনি গির্জার ভিতরে নামাজ পড়লে ভবিষ্যতে অন্যরা গির্জাকে মসজিদ হিসেবে ব্যবহার করবে; তাই ভিন্ন ধর্মের লোকদের অধিকার সংরক্ষণে তিনি গির্জার ভিতরে নামাজ পড়তে রাজি হননি।",
        "marks": 3
      }
    ],
    "broadQuestions": [
      {
        "id": "c4isl-b1",
        "chapterId": "c4-isl-ch1",
        "question": "ইমানে মুফাসসাল-এর সাতটি বিষয় ক্রমানুসারে লেখো।",
        "answer": "১. মহান আল্লাহর প্রতি ইমান, ২. তাঁর ফেরেশতাগণের প্রতি ইমান, ৩. তাঁর আসমানি কিতাবসমূহের প্রতি ইমান, ৪. তাঁর রাসুলগণের প্রতি ইমান, ৫. শেষ দিবসের (কিয়ামতের) প্রতি ইমান, ৬. তকদিরের ভালো-মন্দ মহান আল্লাহর পক্ষ থেকে হওয়ার প্রতি ইমান এবং ৭. মৃত্যুর পর পুনরুত্থানের প্রতি ইমান।",
        "marks": 6
      },
      {
        "id": "c4isl-b2",
        "chapterId": "c4-isl-ch3",
        "question": "দেশপ্রেমে উদ্বুদ্ধ হয়ে প্রাকৃতিক সম্পদ সংরক্ষণের উপায় সম্পর্কে একটি অনুচ্ছেদ লেখো।",
        "answer": "সূর্যের আলো, বাতাস, পানি, কয়লা, গ্যাস, গাছপালা ও খনিজ সম্পদ আমাদের দেশের প্রাকৃতিক সম্পদ। এগুলো সংরক্ষণে আমরা বেশি করে গাছ লাগাব, অপ্রয়োজনে বাতি, পাখা, চুলা ও পানির কল চালু রাখব না, পায়ে হাঁটব বা সাইকেল চালাব, পলিথিনের বদলে পাট ও কাপড়ের ব্যাগ ব্যবহার করব এবং অতিরিক্ত কাগজ নষ্ট করব না।",
        "marks": 6
      },
      {
        "id": "c4isl-b3",
        "chapterId": "c4-isl-ch5",
        "question": "মানুষের কল্যাণে সৃষ্টিজগতের কী ভূমিকা রয়েছে? বর্ণনা করো।",
        "answer": "মহান আল্লাহ আসমান-জমিনের সবকিছু মানুষের কল্যাণে সৃষ্টি করেছেন। সূর্য আলো ও তাপ দেয়; উদ্ভিদ অক্সিজেন, খাদ্য, কাঠ, জ্বালানি ও ওষুধ সরবরাহ করে; বৃষ্টি ও নদ-নদীর পানি পান ও কৃষিকাজের প্রয়োজন মেটায়; গবাদি পশু দুধ, মাংস ও চাষাবাদে সহায়তা করে এবং মৌমাছিসহ ক্ষুদ্র কীটপতঙ্গ মধু দান ও পরাগায়নে ভূমিকা রাখে।",
        "marks": 6
      }
    ]
  },
  "class-4-hindu": {
    "id": "c4-hin",
    "classId": "class-4",
    "subject": "হিন্দুধর্ম ও নৈতিক শিক্ষা",
    "mcq": [
      {
        "id": "c4hin-m1",
        "chapterId": "c4-hin-ch1",
        "question": "‘বহুরূপে সম্মুখে তোমার ছাড়ি কোথা খুঁজিছ ঈশ্বর’? — উক্তিটি কার?",
        "options": [
          "রবীন্দ্রনাথ ঠাকুর",
          "স্বামী বিবেকানন্দ",
          "ঋষি অরবিন্দ",
          "শ্রীচৈতন্য মহাপ্রভু"
        ],
        "answer": "স্বামী বিবেকানন্দ",
        "marks": 1
      },
      {
        "id": "c4hin-m2",
        "chapterId": "c4-hin-ch2",
        "question": "মাতা শচীদেবী নিমাইকে কোন প্রতিষ্ঠানে ভর্তি করান?",
        "options": [
          "গুরুগৃহ",
          "প্রাথমিক বিদ্যালয়",
          "চতুষ্পাঠী",
          "টোল"
        ],
        "answer": "চতুষ্পাঠী",
        "marks": 1
      },
      {
        "id": "c4hin-m3",
        "chapterId": "c4-hin-ch3",
        "question": "যুধিষ্ঠিরদের বলা হয়—",
        "options": [
          "পাণ্ডব",
          "কৌরব",
          "শকুনি",
          "কর্ণ"
        ],
        "answer": "পাণ্ডব",
        "marks": 1
      },
      {
        "id": "c4hin-m4",
        "chapterId": "c4-hin-ch4",
        "question": "বাংলাদেশের জাতীয় মন্দিরের নাম কী?",
        "options": [
          "কান্তজিউ মন্দির",
          "ঢাকেশ্বরী মন্দির",
          "রমনা কালী মন্দির",
          "শিব মন্দির"
        ],
        "answer": "ঢাকেশ্বরী মন্দির",
        "marks": 1
      },
      {
        "id": "c4hin-m5",
        "chapterId": "c4-hin-ch5",
        "question": "মানুষসহ সকল জীব নিয়ে গঠিত জগৎ হলো—",
        "options": [
          "জীবজগৎ",
          "জড়জগৎ",
          "সৌরজগৎ",
          "বিশ্বজগৎ"
        ],
        "answer": "জীবজগৎ",
        "marks": 1
      }
    ],
    "fillInTheBlanks": [
      {
        "id": "c4hin-f1",
        "chapterId": "c4-hin-ch1",
        "sentence": "ঈশ্বর জীবের মধ্যে ____ অবস্থান করেন।",
        "answer": "আত্মারূপে",
        "marks": 1
      },
      {
        "id": "c4hin-f2",
        "chapterId": "c4-hin-ch2",
        "sentence": "ছোটোবেলায় শ্রীচৈতন্যদেবের নাম ছিল ____।",
        "answer": "নিমাই",
        "marks": 1
      },
      {
        "id": "c4hin-f3",
        "chapterId": "c4-hin-ch3",
        "sentence": "ত্যাগ একটি নৈতিক ও ____ গুণ।",
        "answer": "মানবিক",
        "marks": 1
      },
      {
        "id": "c4hin-f4",
        "chapterId": "c4-hin-ch4",
        "sentence": "বেদ শব্দের অর্থ ____।",
        "answer": "জ্ঞান",
        "marks": 1
      },
      {
        "id": "c4hin-f5",
        "chapterId": "c4-hin-ch5",
        "sentence": "নিজের দেশকে যিনি ভালোবাসেন, তিনি ____।",
        "answer": "দেশপ্রেমী",
        "marks": 1
      }
    ],
    "trueFalse": [
      {
        "id": "c4hin-tf1",
        "chapterId": "c4-hin-ch1",
        "statement": "ঈশ্বর সর্বত্র বিরাজমান এবং তিনি জীবের মধ্যে আত্মারূপে অবস্থান করেন।",
        "isTrue": true,
        "answer": "শুদ্ধ",
        "marks": 1
      },
      {
        "id": "c4hin-tf2",
        "chapterId": "c4-hin-ch2",
        "statement": "দক্ষিণেশ্বর কালীমন্দির নির্মাণ ও জেলেদের জলকর মুক্তিতে রাণী রাসমণির ভূমিকা ছিল না।",
        "isTrue": false,
        "answer": "অশুদ্ধ (সঠিক: রাণী রাসমণি দক্ষিণেশ্বর কালীমন্দির নির্মাণ করেন ও জেলেদের জলকর থেকে মুক্ত করেন।)",
        "marks": 1
      },
      {
        "id": "c4hin-tf3",
        "chapterId": "c4-hin-ch3",
        "statement": "গন্ধর্বদের হাত থেকে দুর্যোধনদের উদ্ধার করে যুধিষ্ঠির উদারতার পরিচয় দেন।",
        "isTrue": true,
        "answer": "শুদ্ধ",
        "marks": 1
      },
      {
        "id": "c4hin-tf4",
        "chapterId": "c4-hin-ch4",
        "statement": "উপনিষদ বেদের প্রথমে অবস্থিত বলে এর নাম বেদান্ত।",
        "isTrue": false,
        "answer": "অশুদ্ধ (সঠিক: উপনিষদ বেদের শেষে বা অন্তিমে অবস্থিত বলে এর অপর নাম বেদান্ত।)",
        "marks": 1
      },
      {
        "id": "c4hin-tf5",
        "chapterId": "c4-hin-ch5",
        "statement": "জীবকে সেবা করলে ঈশ্বরকেও সেবা করা হয়।",
        "isTrue": true,
        "answer": "শুদ্ধ",
        "marks": 1
      }
    ],
    "matching": {
      "chapterId": "c4-hin-ch1",
      "left": [
        "(ক) ঈশ্বর আমাদের",
        "(খ) ঈশ্বরের সৃষ্টিকে ভালোবাসলে",
        "(গ) জীবে প্রেম করে যেই জন",
        "(ঘ) আমরা ঈশ্বরকে",
        "(ঙ) ঈশ্বর জীবের"
      ],
      "right": [
        "(i) ঈশ্বর সন্তুষ্ট হন।",
        "(ii) সেই জন সেবিছে ঈশ্বর।",
        "(iii) শ্রদ্ধা করব, ভক্তি করব ও ভালোবাসব।",
        "(iv) অন্তরে অবস্থান করেন।",
        "(v) সৃষ্টি করেছেন।"
      ],
      "marks": 5,
      "answers": [
        "(ক) ঈশ্বর আমাদের — (v) সৃষ্টি করেছেন।",
        "(খ) ঈশ্বরের সৃষ্টিকে ভালোবাসলে — (i) ঈশ্বর সন্তুষ্ট হন।",
        "(গ) জীবে প্রেম করে যেই জন — (ii) সেই জন সেবিছে ঈশ্বর।",
        "(ঘ) আমরা ঈশ্বরকে — (iii) শ্রদ্ধা করব, ভক্তি করব ও ভালোবাসব।",
        "(ঙ) ঈশ্বর জীবের — (iv) অন্তরে অবস্থান করেন।"
      ]
    },
    "shortQuestions": [
      {
        "id": "c4hin-s1",
        "chapterId": "c4-hin-ch1",
        "question": "উপাসনা কত প্রকার ও কী কী?",
        "answer": "উপাসনা দুই প্রকার: ১. সাকার উপাসনা ও ২. নিরাকার উপাসনা।",
        "marks": 3
      },
      {
        "id": "c4hin-s2",
        "chapterId": "c4-hin-ch2",
        "question": "ব্রহ্মবিদ্যা কী?",
        "answer": "স্রষ্টা, সৃষ্টি, আত্মা, জন্ম-মৃত্যু প্রভৃতি সম্পর্কিত গভীর জ্ঞানকে ব্রহ্মজ্ঞান বা ব্রহ্মবিদ্যা বলে; এটিই সর্বশ্রেষ্ঠ বিদ্যা।",
        "marks": 3
      },
      {
        "id": "c4hin-s3",
        "chapterId": "c4-hin-ch3",
        "question": "দধীচি মুনি পৃথিবীতে কেন অমর হয়ে আছেন?",
        "answer": "দেবতাদের দুঃখ দূর করতে ও জগতের মঙ্গলের জন্য বৃত্রাসুর বধের অস্ত্র তৈরিতে নিজের প্রাণ ও অস্থি দান করার মহান আত্মত্যাগের জন্য দধীচি মুনি অমর হয়ে আছেন।",
        "marks": 3
      },
      {
        "id": "c4hin-s4",
        "chapterId": "c4-hin-ch4",
        "question": "বেদ কাকে বলে? কত প্রকার ও কী কী?",
        "answer": "যে জ্ঞানরাশি অবগত হলে মানুষের চতুর্বর্গ (ধর্ম, অর্থ, কাম, মোক্ষ) লাভ হয়, তাই বেদ। বেদ ৪ প্রকার: ঋগ্বেদ, সামবেদ, যজুর্বেদ ও অথর্ববেদ।",
        "marks": 3
      },
      {
        "id": "c4hin-s5",
        "chapterId": "c4-hin-ch5",
        "question": "জীবসেবা কাকে বলে?",
        "answer": "জীবের মঙ্গলের জন্য যে সেবা ও কল্যাণকর কাজ (অসুস্থের শুশ্রূষা, ক্ষুধার্তকে খাদ্য, পশুপাখি ও গাছপালার যত্ন) করা হয়, তাকে জীবসেবা বলে।",
        "marks": 3
      }
    ],
    "broadQuestions": [
      {
        "id": "c4hin-b1",
        "chapterId": "c4-hin-ch1",
        "question": "উপাসনা ও প্রার্থনার গুরুত্ব বর্ণনা করো।",
        "answer": "উপাসনা ও প্রার্থনার মাধ্যমে আমরা সৎ ও ধার্মিক হতে পারি এবং ঈশ্বর ও তাঁর সৃষ্টিকে ভালোবাসতে পারি। নিয়মিত উপাসনা ও প্রার্থনায় দেহ-মন পবিত্র থাকে, শরীর সুস্থ থাকে, কাজের মনোযোগ বাড়ে এবং সমবেত উপাসনায় সকলের মধ্যে সুসম্পর্ক গড়ে ওঠে।",
        "marks": 6
      },
      {
        "id": "c4hin-b2",
        "chapterId": "c4-hin-ch2",
        "question": "শ্রীচৈতন্যদেবের জীবনাদর্শ থেকে পাঁচটি শিক্ষণীয় বিষয় উল্লেখ করো।",
        "answer": "১. জ্ঞানের প্রতিটি বিষয়ে পাণ্ডিত্য অর্জন করা। ২. পড়ালেখায় নিষ্ঠাবান হওয়া। ৩. মানুষে মানুষে ভেদাভেদ না করা। ৪. প্রেমভক্তি দিয়ে সকলকে আপন করে নেওয়া। ৫. ভগবানের প্রতি বিশ্বাস ও ভালোবাসা স্থাপন করা।",
        "marks": 6
      },
      {
        "id": "c4hin-b3",
        "chapterId": "c4-hin-ch4",
        "question": "বাংলাদেশের একটি বিখ্যাত তীর্থক্ষেত্রের বর্ণনা দাও।",
        "answer": "বাংলাদেশের একটি বিখ্যাত তীর্থক্ষেত্র হলো চন্দ্রনাথধাম। এটি চট্টগ্রাম জেলার সীতাকুণ্ড উপজেলায় ৩১০ মিটার উঁচু চন্দ্রনাথ পাহাড়ের চূড়ায় অবস্থিত একটি শিবমন্দির। প্রতিবছর ফাল্গুন মাসের কৃষ্ণপক্ষের চতুর্দশী তিথির রাতে এখানে শিবের আরাধনা ও বিশাল শিবচতুর্দশী মেলা অনুষ্ঠিত হয়।",
        "marks": 6
      }
    ]
  },
  "class-4-buddhist": {
    "id": "c4-bud",
    "classId": "class-4",
    "subject": "বৌদ্ধধর্ম ও নৈতিক শিক্ষা",
    "mcq": [
      {
        "id": "c4bud-m1",
        "chapterId": "c4-bud-ch1",
        "question": "বুদ্ধের প্রথম ধর্ম-দেশনা কী নামে পরিচিত?",
        "options": [
          "মহাপরিনির্বাণ সূত্র",
          "ধর্মচক্র প্রবর্তন সূত্র",
          "অনত্ত লক্‌খণ সূত্র",
          "মহানিদান সূত্র"
        ],
        "answer": "ধর্মচক্র প্রবর্তন সূত্র",
        "marks": 1
      },
      {
        "id": "c4bud-m2",
        "chapterId": "c4-bud-ch2",
        "question": "আনন্দ থের’কে শ্রুতিধর বলা হতো কেন?",
        "options": [
          "বুদ্ধবাণী শুনে হুবহু বলতে পারতেন বলে।",
          "ভালো দেশনা করতে পারতেন বলে।",
          "বুদ্ধবাণী লিখে রাখতেন বলে।",
          "স্মৃতিশক্তি ছিল বলে।"
        ],
        "answer": "বুদ্ধবাণী শুনে হুবহু বলতে পারতেন বলে।",
        "marks": 1
      },
      {
        "id": "c4bud-m3",
        "chapterId": "c4-bud-ch3",
        "question": "শীলের প্রভাব কোন দিকে প্রবাহিত হয়?",
        "options": [
          "বাতাসের অনুকূলে",
          "বাতাসের প্রতিকূলে",
          "বাতাসের অনুকূল-প্রতিকূল উভয়দিকে",
          "বাতাসে প্রবাহিত হয় না।"
        ],
        "answer": "বাতাসের অনুকূল-প্রতিকূল উভয়দিকে",
        "marks": 1
      },
      {
        "id": "c4bud-m4",
        "chapterId": "c4-bud-ch4",
        "question": "বৌদ্ধদের প্রধান ধর্মীয় উৎসবের নাম কী?",
        "options": [
          "বুদ্ধ পূর্ণিমা",
          "আষাঢ়ী পূর্ণিমা",
          "মধু পূর্ণিমা",
          "প্রবারণা পূর্ণিমা"
        ],
        "answer": "বুদ্ধ পূর্ণিমা",
        "marks": 1
      },
      {
        "id": "c4bud-m5",
        "chapterId": "c4-bud-ch5",
        "question": "গৌতম বুদ্ধের কোন জীবনকে ‘বোধিসত্ত্ব জীবন’ বলা হয়?",
        "options": [
          "ভবিষ্যৎ",
          "বর্তমান",
          "অতীত",
          "ধর্মীয়"
        ],
        "answer": "অতীত",
        "marks": 1
      }
    ],
    "fillInTheBlanks": [
      {
        "id": "c4bud-f1",
        "chapterId": "c4-bud-ch1",
        "sentence": "ত্রিপিটক ____ ভাষায় রচিত।",
        "answer": "পালি",
        "marks": 1
      },
      {
        "id": "c4bud-f2",
        "chapterId": "c4-bud-ch2",
        "sentence": "কৃশা গৌতমী মৃত পুত্রের জন্য বুদ্ধের কাছে ____ চাইলেন।",
        "answer": "ঔষধ",
        "marks": 1
      },
      {
        "id": "c4bud-f3",
        "chapterId": "c4-bud-ch3",
        "sentence": "ভিক্ষুর পরিধেয় সঙ্ঘাটি, উত্তরাসংঘ এবং অন্তর্বাস এই তিনটি বস্ত্রকে একত্রে ____ বলে।",
        "answer": "ত্রিচীবর",
        "marks": 1
      },
      {
        "id": "c4bud-f4",
        "chapterId": "c4-bud-ch4",
        "sentence": "দেববংশের চতুর্থ রাজা শ্রীভবদেব ____ বিহার নির্মাণ করেন।",
        "answer": "শালবন",
        "marks": 1
      },
      {
        "id": "c4bud-f5",
        "chapterId": "c4-bud-ch5",
        "sentence": "জাতক ত্রিপিটকের ____ নিকায়ের গ্রন্থ।",
        "answer": "খুদ্দক",
        "marks": 1
      }
    ],
    "trueFalse": [
      {
        "id": "c4bud-tf1",
        "chapterId": "c4-bud-ch1",
        "statement": "চতুরার্য সত্য হলো বৌদ্ধধর্মের মূল ভিত্তি।",
        "isTrue": true,
        "answer": "শুদ্ধ",
        "marks": 1
      },
      {
        "id": "c4bud-tf2",
        "chapterId": "c4-bud-ch2",
        "statement": "বুদ্ধ আনন্দ থের’র অনুরোধে ভিক্ষুণীসংঘ প্রতিষ্ঠা করেন।",
        "isTrue": true,
        "answer": "শুদ্ধ",
        "marks": 1
      },
      {
        "id": "c4bud-tf3",
        "chapterId": "c4-bud-ch3",
        "statement": "অষ্টপরিষ্কার দানের একটি দানীয় সামগ্রী হলো সাবান।",
        "isTrue": false,
        "answer": "অশুদ্ধ (সঠিক: অষ্টপরিষ্কার দানের সামগ্রীগুলো হলো—সঙ্ঘাটি, উত্তরাসংঘ, অন্তর্বাস, পিণ্ডপাত্র, ক্ষুর, সূচ-সুতা, কটিবন্ধনী ও জল ছাকুনি।)",
        "marks": 1
      },
      {
        "id": "c4bud-tf4",
        "chapterId": "c4-bud-ch4",
        "statement": "জাতিসংঘ বুদ্ধ পূর্ণিমাকে “বেসাখ ডে” হিসেবে ঘোষণা করেছে।",
        "isTrue": true,
        "answer": "শুদ্ধ",
        "marks": 1
      },
      {
        "id": "c4bud-tf5",
        "chapterId": "c4-bud-ch5",
        "statement": "শশক জাতকের বিষয়বস্তু হলো ধ্যান।",
        "isTrue": false,
        "answer": "অশুদ্ধ (সঠিক: শশক জাতকের বিষয়বস্তু হলো দানশীলতা ও ত্যাগ।)",
        "marks": 1
      }
    ],
    "matching": {
      "chapterId": "c4-bud-ch1",
      "left": [
        "(ক) সম্যক সমাধি হলো",
        "(খ) কুশীনগরে",
        "(গ) বুদ্ধের প্রথম ধর্মপ্রচারের স্থান",
        "(ঘ) সম্যক বাক্য হলো",
        "(ঙ) পাঁচজন ভিক্ষুর সমাহারে"
      ],
      "right": [
        "(i) বুদ্ধ মহাপরিনির্বাণ প্রাপ্ত হন।",
        "(ii) সারনাথের মৃগদাব।",
        "(iii) চিত্তে একাগ্রতা আনয়নের সাধনা করা।",
        "(iv) সংঘ হয়।",
        "(v) মিথ্যা, কটু, এমনকি অর্থহীন যেকোন কথা বলা থেকে বিরত থাকা।"
      ],
      "marks": 5,
      "answers": [
        "(ক) সম্যক সমাধি হলো — (iii) চিত্তে একাগ্রতা আনয়নের সাধনা করা।",
        "(খ) কুশীনগরে — (i) বুদ্ধ মহাপরিনির্বাণ প্রাপ্ত হন।",
        "(গ) বুদ্ধের প্রথম ধর্মপ্রচারের স্থান — (ii) সারনাথের মৃগদাব।",
        "(ঘ) সম্যক বাক্য হলো — (v) মিথ্যা, কটু, এমনকি অর্থহীন যেকোন কথা বলা থেকে বিরত থাকা।",
        "(ঙ) পাঁচজন ভিক্ষুর সমাহারে — (iv) সংঘ হয়।"
      ]
    },
    "shortQuestions": [
      {
        "id": "c4bud-s1",
        "chapterId": "c4-bud-ch1",
        "question": "বুদ্ধের পঞ্চবর্গীয় শিষ্যের নাম লেখো।",
        "answer": "বুদ্ধের পঞ্চবর্গীয় শিষ্যের নাম হলো— কৌণ্ডিন্য, বপ্প, ভদ্দিয়, মহানাম ও অশ্বজিৎ।",
        "marks": 3
      },
      {
        "id": "c4bud-s2",
        "chapterId": "c4-bud-ch2",
        "question": "আনন্দ থের’র পারিবারিক পরিচয় দাও।",
        "answer": "আনন্দ থের’র পিতার নাম অমিতোদন এবং মাতার নাম জনপদকল্যাণী। তিনি সিদ্ধার্থ গৌতমের কাকাতো ভাই এবং একই দিনে জন্মগ্রহণ করেছিলেন।",
        "marks": 3
      },
      {
        "id": "c4bud-s3",
        "chapterId": "c4-bud-ch3",
        "question": "কর্মের দ্বার কয়টি ও কী কী?",
        "answer": "কর্মের দ্বার তিনটি। যথা— কায় দ্বার, বাক্য দ্বার ও মন দ্বার।",
        "marks": 3
      },
      {
        "id": "c4bud-s4",
        "chapterId": "c4-bud-ch4",
        "question": "বৈশাখী পূর্ণিমাকে কেন বৌদ্ধদের প্রধান ধর্মীয় উৎসব বলা হয়?",
        "answer": "বৈশাখী পূর্ণিমা বা বুদ্ধ পূর্ণিমা তিথিতে সিদ্ধার্থ গৌতম লুম্বিনী কাননে জন্মগ্রহণ করেন, বুদ্ধগয়ায় বুদ্ধত্বলাভ করেন এবং কুশীনগরে মহাপরিনির্বাণ লাভ করেন বলে এটি বৌদ্ধদের প্রধান ধর্মীয় উৎসব।",
        "marks": 3
      },
      {
        "id": "c4bud-s5",
        "chapterId": "c4-bud-ch5",
        "question": "জাতক কী?",
        "answer": "গৌতম বুদ্ধ সিদ্ধার্থরূপে জন্ম নেবার পূর্বে ৫৪৯ বার বিভিন্নরূপে জন্ম নিয়েছিলেন। তাঁর এই অতীত বা বোধিসত্ত্ব জীবনের জন্মান্তরের কাহিনিকে জাতক বলে।",
        "marks": 3
      }
    ],
    "broadQuestions": [
      {
        "id": "c4bud-b1",
        "chapterId": "c4-bud-ch1",
        "question": "গৌতম বুদ্ধের প্রথম ধর্মপ্রচারের বর্ণনা দাও।",
        "answer": "বুদ্ধত্ব লাভের পর আষাঢ়ী পূর্ণিমা তিথিতে গৌতম বুদ্ধ সারনাথের ঋষিপত্তন মৃগদাবে তাঁর সাধনার পাঁচ সঙ্গী— কৌণ্ডিন্য, বপ্প, ভদ্দিয়, মহানাম ও অশ্বজিতের কাছে প্রথম ধর্মপ্রচার করেন ও তাঁদের দীক্ষা দিয়ে প্রথম ভিক্ষুসংঘ প্রতিষ্ঠা করেন। বুদ্ধের এই প্রথম ধর্ম-দেশনা ‘ধর্মচক্র প্রবর্তন সূত্র’ নামে খ্যাত। এতে তিনি চতুরার্য সত্য, আর্য অষ্টাঙ্গিক মার্গ, প্রতীত্য সমুৎপাদ, অনিত্য ও অনাত্ম তত্ত্ব দেশনা করেন।",
        "marks": 6
      },
      {
        "id": "c4bud-b2",
        "chapterId": "c4-bud-ch2",
        "question": "বুদ্ধ কৃশা গৌতমীকে কীভাবে শান্ত করেছিলেন ব্যাখ্যা করো।",
        "answer": "মৃত পুত্রসন্তানকে বাঁচানোর জন্য কৃশা গৌতমী জেতবন বিহারে বুদ্ধের কাছে ঔষধ চাইলে বুদ্ধ বলেন, “মানুষ মারা যায়নি এমন ঘর থেকে এক মুঠো সরিষার বীজ এনে দিতে পারলে তোমার সন্তানকে বাঁচাতে পারি।” তিনি ঘরে ঘরে ঘুরেও মানুষ মারা যায়নি এমন কোনো ঘর পেলেন না। তখন তিনি বুঝতে পারলেন যে মানুষ মরণশীল। এ সত্য উপলব্ধি করে তিনি শান্ত হন।",
        "marks": 6
      },
      {
        "id": "c4bud-b3",
        "chapterId": "c4-bud-ch5",
        "question": "দেবরাজ ইন্দ্র কীভাবে শশক পণ্ডিতের পরীক্ষা নিলেন?",
        "answer": "উপোসথের দিন শশকপণ্ডিত কোনো ক্ষুধার্ত অতিথি এলে নিজের শরীরের মাংস উৎসর্গ করার প্রতিজ্ঞা করেন। তা পরীক্ষা করতে দেবরাজ ইন্দ্র ব্রাহ্মণ বেশে এসে শশকের তিন বন্ধুর দান নিয়ে শশকের কাছে যান। শশক কাঠ জ্বালিয়ে আগুনে ঝাঁপ দিলেও তাঁর একটি লোমও পুড়ল না। তখন ইন্দ্র নিজের পরিচয় দিয়ে শশকপণ্ডিতের খ্যাতি বিশ্বে ছড়িয়ে পড়ার আশীর্বাদ করে ফিরে যান।",
        "marks": 6
      }
    ]
  },
  "class-4-christian": {
    "id": "c4-chr",
    "classId": "class-4",
    "subject": "খ্রিষ্টধর্ম ও নৈতিক শিক্ষা",
    "mcq": [
      {
        "id": "c4chr-st-m1",
        "chapterId": "c4-chr-ch1",
        "question": "দশটি আজ্ঞাকে কয়টি প্রস্তর ফলকে দেওয়া হয়েছিল?",
        "options": [
          "একটি",
          "দুটি",
          "তিনটি",
          "চারটি"
        ],
        "answer": "দুটি",
        "marks": 1
      },
      {
        "id": "c4chr-st-m2",
        "chapterId": "c4-chr-ch2",
        "question": "‘শান্ত হও স্থির হও’—এই কথা যীশু কাকে বলেছেন?",
        "options": [
          "নদীকে",
          "সাগরকে",
          "বাতাসকে",
          "বৃষ্টিকে"
        ],
        "answer": "বাতাসকে",
        "marks": 1
      },
      {
        "id": "c4chr-st-m3",
        "chapterId": "c4-chr-ch3",
        "question": "গরিব বিধবার দানের পরিমাণ কী ছিল?",
        "options": [
          "একটি মুদ্রা",
          "দুটি মুদ্রা",
          "তিনটি মুদ্রা",
          "চারটি মুদ্রা"
        ],
        "answer": "দুটি মুদ্রা",
        "marks": 1
      },
      {
        "id": "c4chr-st-m4",
        "chapterId": "c4-chr-ch4",
        "question": "সামারীয় নারীর সঙ্গে যীশু কথা বলেন কোথায়?",
        "options": [
          "পুকুর পাড়ে",
          "নদীর ধারে",
          "কুয়োর ধারে",
          "সাগর পাড়ে"
        ],
        "answer": "কুয়োর ধারে",
        "marks": 1
      },
      {
        "id": "c4chr-st-m5",
        "chapterId": "c4-chr-ch5",
        "question": "পোপ ফ্রান্সিসের প্রেরণাপত্র ‘লাউদাতো সি’-এর অর্থ কী?",
        "options": [
          "তোমার মঙ্গল হোক",
          "তোমার জয় হোক",
          "তোমার কল্যাণ হোক",
          "তোমার প্রশংসা হোক"
        ],
        "answer": "তোমার প্রশংসা হোক",
        "marks": 1
      }
    ],
    "fillInTheBlanks": [
      {
        "id": "c4chr-st-f1",
        "chapterId": "c4-chr-ch1",
        "sentence": "পার্থিব জিনিস ও মানুষের ____ ফসলকে যত্ন করতে হবে।",
        "answer": "পরিশ্রমের",
        "marks": 1
      },
      {
        "id": "c4chr-st-f2",
        "chapterId": "c4-chr-ch2",
        "sentence": "রক্তমাংসের মানুষ হয়ে যীশু ____ শহরে বড় হলেন।",
        "answer": "নাজারেথে",
        "marks": 1
      },
      {
        "id": "c4chr-st-f3",
        "chapterId": "c4-chr-ch3",
        "sentence": "প্রথম হতে চাইলে সবার ____ থাকো।",
        "answer": "শেষে",
        "marks": 1
      },
      {
        "id": "c4chr-st-f4",
        "chapterId": "c4-chr-ch4",
        "sentence": "কলকাতার ____ আর্তমানবতার সেবায় নিয়োজিত ছিলেন।",
        "answer": "মাদার তেরেজা",
        "marks": 1
      },
      {
        "id": "c4chr-st-f5",
        "chapterId": "c4-chr-ch5",
        "sentence": "ঈশ্বরের সৃষ্ট প্রিয় অভিন্ন ____ আমাদের রক্ষা করতে হবে।",
        "answer": "বসতবাটি",
        "marks": 1
      }
    ],
    "trueFalse": [
      {
        "id": "c4chr-st-tf1",
        "chapterId": "c4-chr-ch1",
        "statement": "যীশুর শিক্ষানুসারে সৎ উপায়ে অর্থ উপার্জন করবে।",
        "isTrue": true,
        "answer": "শুদ্ধ",
        "marks": 1
      },
      {
        "id": "c4chr-st-tf2",
        "chapterId": "c4-chr-ch2",
        "statement": "যীশু পিতরকে চারবার প্রশ্ন করেছেন।",
        "isTrue": false,
        "answer": "অশুদ্ধ (সঠিক: যীশু পিতরকে তিনবার প্রশ্ন করেছেন।)",
        "marks": 1
      },
      {
        "id": "c4chr-st-tf3",
        "chapterId": "c4-chr-ch3",
        "statement": "সক্কেয় যীশুর সংস্পর্শে এসে অন্যায়ের পথ পরিত্যাগ করল।",
        "isTrue": true,
        "answer": "শুদ্ধ",
        "marks": 1
      },
      {
        "id": "c4chr-st-tf4",
        "chapterId": "c4-chr-ch4",
        "statement": "বাংলাদেশ একটি সাম্প্রদায়িক দেশ।",
        "isTrue": false,
        "answer": "অশুদ্ধ (সঠিক: বাংলাদেশ একটি অসাম্প্রদায়িক দেশ।)",
        "marks": 1
      },
      {
        "id": "c4chr-st-tf5",
        "chapterId": "c4-chr-ch5",
        "statement": "বরফ গলে সমুদ্রপৃষ্ঠের উচ্চতা কমে যায়।",
        "isTrue": false,
        "answer": "অশুদ্ধ (সঠিক: পৃথিবীর তাপমাত্রা বাড়ায় বরফ গলে সমুদ্রপৃষ্ঠের উচ্চতা বেড়ে যাবে।)",
        "marks": 1
      }
    ],
    "matching": {
      "chapterId": "c4-chr-ch1",
      "left": [
        "(ক) মানুষ সৃষ্টিকে",
        "(খ) মানুষ ঈশ্বরের মহৎ পরিকল্পনা",
        "(গ) মানুষের মধ্যে ভুল বোঝাবুঝি হয়",
        "(ঘ) ধ্বংস করার অধিকার নেই",
        "(ঙ) ঈশ্বর মানুষকে তাঁর গৌরবের জন্য"
      ],
      "right": [
        "(i) মানুষের জীবন।",
        "(ii) পৃথিবীতে পাঠিয়েছেন।",
        "(iii) বুঝতে পারেনি।",
        "(iv) ঈশ্বরের মহৎ পরিকল্পনা বুঝতে না পারায়।",
        "(v) যত্ন ও রক্ষণাবেক্ষণ করবে।"
      ],
      "marks": 5,
      "answers": [
        "(ক) মানুষ সৃষ্টিকে — (v) যত্ন ও রক্ষণাবেক্ষণ করবে।",
        "(খ) মানুষ ঈশ্বরের মহৎ পরিকল্পনা — (iii) বুঝতে পারেনি।",
        "(গ) মানুষের মধ্যে ভুল বোঝাবুঝি হয় — (iv) ঈশ্বরের মহৎ পরিকল্পনা বুঝতে না পারায়।",
        "(ঘ) ধ্বংস করার অধিকার নেই — (i) মানুষের জীবন।",
        "(ঙ) ঈশ্বর মানুষকে তাঁর গৌরবের জন্য — (ii) পৃথিবীতে পাঠিয়েছেন।"
      ]
    },
    "shortQuestions": [
      {
        "id": "c4chr-st-s1",
        "chapterId": "c4-chr-ch1",
        "question": "নাথান রাজা দাউদকে গল্পটি বলেছিলেন কেন?",
        "answer": "পবিত্র বাইবেলে প্রবক্তা নাথান রাজা দাউদকে তাঁর অন্যায় ও লোভ সম্পর্কে সচেতন করার জন্য দরিদ্র লোকের একমাত্র মেষশাবকের গল্পটি বলেছিলেন।",
        "marks": 3
      },
      {
        "id": "c4chr-st-s2",
        "chapterId": "c4-chr-ch2",
        "question": "নিস্তার পর্বের পর যীশু কেন যিরুশালেমে থেকে গেলেন?",
        "answer": "যিরুশালেম মন্দিরে শাস্ত্রগুরুদের কথা শোনার এবং তাঁদের বিভিন্ন প্রশ্নের উত্তর দেওয়ার জন্য বালক যীশু থেকে গেলেন।",
        "marks": 3
      },
      {
        "id": "c4chr-st-s3",
        "chapterId": "c4-chr-ch3",
        "question": "পাঁচ হাজার লোককে খাওয়ানোর পর কী কী অবশিষ্ট ছিল?",
        "answer": "পাঁচ হাজার লোককে খাওয়ানোর পর অবশিষ্ট রুটি ও মাছের টুকরোগুলো বারোটি ঝুড়ি ভর্তি করে তুলে নেওয়া হয়েছিল।",
        "marks": 3
      },
      {
        "id": "c4chr-st-s4",
        "chapterId": "c4-chr-ch4",
        "question": "লাজার ধনী লোকটির বাড়ির ফটকে পড়ে থাকত কেন?",
        "answer": "লাজার ছিল গরিব ও পীড়িত ভিখারি; ধনী লোকটির টেবিল থেকে যেসব খাবারের টুকরো পড়ত তা খেয়ে পেট ভরানোর আশায় সে ফটকের কাছে থাকত।",
        "marks": 3
      },
      {
        "id": "c4chr-st-s5",
        "chapterId": "c4-chr-ch5",
        "question": "জলবায়ু কাকে বলে এবং জলবায়ু পরিবর্তনের মানবসৃষ্ট কারণ কী?",
        "answer": "সাধারণত ৩০-৩৫ বছরের আবহাওয়ার গড় অবস্থাকে জলবায়ু বলে। জীবাশ্ম জ্বালানি ব্যবহার, বন উজাড়, গ্রিনহাউস গ্যাস ও অপরিকল্পিত শিল্পায়ন এর মানবসৃষ্ট কারণ।",
        "marks": 3
      }
    ],
    "broadQuestions": [
      {
        "id": "c4chr-st-b1",
        "chapterId": "c4-chr-ch1",
        "question": "‘লোভ থেকে পাপ আসে’ বাক্যটি বর্ণনা করো।",
        "answer": "ধন-সম্পদের প্রতি অতিরিক্ত আসক্তি মানুষের জন্য বিপজ্জনক পথ। অনেক মেষ ও গবাদিপশু থাকা সত্ত্বেও ধনী লোকটি লোভে পড়ে গরিব লোকটির প্রিয় মেষশাবকটি কেড়ে নিয়েছিল। আবার যীশুর শিষ্য যুদাস টাকা-পয়সার প্রতি আসক্ত হয়ে নিজের জীবন ধ্বংস করেছিল। এভাবেই লোভ মানুষকে বিশ্বাস থেকে সরিয়ে পাপের পথে নিয়ে যায়।",
        "marks": 6
      },
      {
        "id": "c4chr-st-b2",
        "chapterId": "c4-chr-ch3",
        "question": "রাজা শলোমন ন্যায়ের পক্ষ সমর্থন করেছিলেন কীভাবে? বুঝিয়ে লেখো।",
        "answer": "দুজন মহিলা একটি জীবিত শিশুর মা হওয়ার দাবি নিয়ে রাজা শলোমনের কাছে এলে তিনি প্রকৃত সত্য উদ্ঘাটনের জন্য সৈন্যদের শিশুটিকে তলোয়ার দিয়ে দুটুকরো করে দুজনকে ভাগ করে দেওয়ার আদেশ দিলেন। এতে প্রকৃত মা সন্তানের প্রাণ বাঁচাতে নিজের দাবি ত্যাগ করতে রাজি হন, আর অন্য মহিলাটি কেটে ভাগ করতে বলে। এভাবে আসল মাকে চিনে নিয়ে রাজা শলোমন প্রথম স্ত্রীলোকটিকে শিশুটি ফিরিয়ে দিয়ে ন্যায়ের পক্ষ সমর্থন করেন।",
        "marks": 6
      },
      {
        "id": "c4chr-st-b3",
        "chapterId": "c4-chr-ch5",
        "question": "পবিত্র বাইবেলের আলোকে পরিবেশ রক্ষায় তুমি কীভাবে যত্নশীল হবে?",
        "answer": "বাইবেলে এদেন উদ্যানে বৃক্ষরোপণ ও যীশুর ক্রুশবৃক্ষ থেকে শুরু করে সৃষ্টির প্রতি ভালোবাসার শিক্ষা দেওয়া হয়েছে। পবিত্র বাইবেল ও পোপ ফ্রান্সিসের 'লাউদাতো সি' আহ্বান অনুযায়ী আমাদের অভিন্ন বসতবাটি পৃথিবীকে ভালোবাসা দিয়ে ব্যবহার করতে হবে। তাই আমি বেশি করে বৃক্ষরোপণ করব, প্লাস্টিক ও ময়লা যত্রতত্র ফেলব না, অপচয় রোধ করব এবং সকল জীবজন্তুর প্রতি দয়ালু হব।",
        "marks": 6
      }
    ]
  },
  "class-5-bangla": {
    "id": "c5-b",
    "classId": "class-5",
    "subject": "বাংলা",
    "mcq": [
      {
        "id": "c5b-m1",
        "question": "মারমাদের প্রধান ঐতিহ্যবাহী উৎসব কোনটি?",
        "options": [
          "সাংগ্রাই",
          "বিজু",
          "বৈসাবি",
          "ওয়ানগালা"
        ],
        "answer": "সাংগ্রাই",
        "marks": 2
      },
      {
        "id": "c5b-m2",
        "question": "শহীদ তিতুমীর ইংরেজদের বিরুদ্ধে প্রতিরোধের জন্য কোথায় বাঁশের কেল্লা নির্মাণ করেছিলেন?",
        "options": [
          "নারিকেলবাড়িয়ায়",
          "বারাসাতে",
          "হুগলিতে",
          "মুর্শিদাবাদে"
        ],
        "answer": "নারিকেলবাড়িয়ায়",
        "marks": 2
      },
      {
        "id": "c5b-m3",
        "question": "‘দূরের পাল্লা’ কবিতাটি কোন কবির লেখা?",
        "options": [
          "সত্যেন্দ্রনাথ দত্ত",
          "কাজী নজরুল ইসলাম",
          "রবীন্দ্রনাথ ঠাকুর",
          "জসীমউদ্দীন"
        ],
        "answer": "সত্যেন্দ্রনাথ দত্ত",
        "marks": 2
      },
      {
        "id": "c5b-m4",
        "question": "সুন্দরবনের কোন প্রাণীটি বিশ্বজুড়ে বাংলাদেশের অহংকার ও প্রতীক?",
        "options": [
          "রয়েল বেঙ্গল টাইগার",
          "চিত্রা হরিণ",
          "কুমির",
          "মেছো বাঘ"
        ],
        "answer": "রয়েল বেঙ্গল টাইগার",
        "marks": 2
      },
      {
        "id": "c5b-m5",
        "question": "‘সংকল্প’ কবিতায় কিশোর কবি মনে কী প্রতিজ্ঞা করেছেন?",
        "options": [
          "বদ্ধ ঘরে থাকবে না, বিশ্বজগৎ দেখবে",
          "শুধু দেশ ভ্রমণ করবে",
          "পাহাড়চূড়ায় উঠবে",
          "মহাকাশে উড়বে"
        ],
        "answer": "বদ্ধ ঘরে থাকবে না, বিশ্বজগৎ দেখবে",
        "marks": 2
      }
    ],
    "fillInTheBlanks": [
      {
        "id": "c5b-f1",
        "sentence": "বৈচিত্র্য আর ভিন্নতাই ________ করেছে বাংলাদেশকে।",
        "answer": "সমৃদ্ধ",
        "marks": 2
      },
      {
        "id": "c5b-f2",
        "sentence": "তিতুমীর ১৮৩১ সালে নারিকেলবাড়িয়ায় বিখ্যাত ________ কেল্লা গড়ে তোলেন।",
        "answer": "বাঁশের",
        "marks": 2
      },
      {
        "id": "c5b-f3",
        "sentence": "ছিপখান তিন-দাঁড়, তিনজন ________, চৌপর দিন-ভোর দেয় দূর-পাল্লা।",
        "answer": "মাল্লা",
        "marks": 2
      },
      {
        "id": "c5b-f4",
        "sentence": "থাকব না কো ________ ঘরে, দেখব এবার জগৎটাকে।",
        "answer": "বদ্ধ",
        "marks": 2
      }
    ],
    "matching": {
      "left": [
        "(ক) সাংগ্রাই",
        "(খ) বাঁশের কেল্লা",
        "(গ) ছন্দের জাদুকর",
        "(ঘ) রয়েল বেঙ্গল টাইগার",
        "(ঙ) উয়ারী-বটেশ্বর"
      ],
      "right": [
        "(i) তিতুমীরের প্রতিরোধ",
        "(ii) সুন্দরবনের অহংকার",
        "(iii) মাটির নিচের প্রাচীন নগর",
        "(iv) মারমাদের উৎসব",
        "(v) সত্যেন্দ্রনাথ দত্ত"
      ],
      "marks": 5,
      "answers": [
        "(ক) সাংগ্রাই — (iv) মারমাদের উৎসব",
        "(খ) বাঁশের কেল্লা — (i) তিতুমীরের প্রতিরোধ",
        "(গ) ছন্দের জাদুকর — (v) সত্যেন্দ্রনাথ দত্ত",
        "(ঘ) রয়েল বেঙ্গল টাইগার — (ii) সুন্দরবনের অহংকার",
        "(ঙ) উয়ারী-বটেশ্বর — (iii) মাটির নিচের প্রাচীন নগর"
      ]
    },
    "shortQuestions": [
      {
        "id": "c5b-s1",
        "question": "তিতুমীর ইংরেজ ও নীলকরদের বিরুদ্ধে কেন বাঁশের কেল্লা নির্মাণ করেছিলেন?",
        "answer": "বাংলার গরিব কৃষক ও সাধারণ মানুষকে ইংরেজদের অন্যায় শাসন ও নীলকরদের বর্বর অত্যাচার থেকে রক্ষা করার জন্য তিতুমীর নারিকেলবাড়িয়ায় বাঁশের কেল্লা তৈরি করে প্রতিরোধ গড়ে তোলেন।",
        "marks": 3
      },
      {
        "id": "c5b-s2",
        "question": "‘দূরের পাল্লা’ কবিতায় নদীর দুই তীরের কী কী দৃশ্য ফুটে উঠেছে?",
        "answer": "নদীর পাড়জুড়ে ঝোপঝাড় ও জঙ্গল এবং জেগে ওঠা চরে বন-হাঁস শ্যাওলায় ডিম ঢাকে। জলে পান্নার মতো সবুজ শৈবাল ভাসে, পান্‌কৌটি ও ঘোমটার বৌটি জলে ডুব দেয় এবং তীরে কলসি নিয়ে বধুরা ও চখাচখির ডাক শোনা যায়।",
        "marks": 3
      }
    ],
    "broadQuestions": [
      {
        "id": "c5b-b1",
        "question": "বাংলাদেশের বিভিন্ন ধর্ম ও নৃগোষ্ঠীর মানুষের মধ্যে যে সম্প্রীতি বিদ্যমান, তা ‘বৈচিত্র্যময় বাংলাদেশ’ পাঠের আলোকে বর্ণনা করো।",
        "answer": "বাংলাদেশে বাঙালি ছাড়াও চাকমা, মারমা, গারো, সাঁওতাল, তঞ্চঙ্গ্যা, রাখাইন প্রভৃতি ক্ষুদ্র নৃগোষ্ঠীর মানুষ পরম সম্প্রীতিতে বাস করে। এখানে মুসলিমদের ঈদ, হিন্দুদের দুর্গাপূজা, বৌদ্ধদের বুদ্ধপূর্ণিমা, খ্রিস্টানদের বড়দিন এবং মারমাদের সাংগ্রাই ও চাকমাদের বিজু উৎসব জাতি-ধর্ম নির্বিশেষে সবাই আনন্দের সাথে উপভোগ করে। এই নানা রঙের বৈচিত্র্য ও পারস্পরিক শ্রদ্ধাবোধই বাংলাদেশকে এক অখণ্ড ও সুন্দর সম্প্রীতির দেশে পরিণত করেছে।",
        "marks": 5
      }
    ],
    "yuktaborno": [
      {
        "id": "c5b-y1",
        "cluster": "ক্ত",
        "breakdown": "ক + ত",
        "word": "রক্ত, ভক্তি",
        "sentence": "লাখো শহিদের রক্তের বিনিময়ে অর্জিত এই প্রিয় স্বাধীনতা।",
        "marks": 3
      },
      {
        "id": "c5b-y2",
        "cluster": "ক্ষ",
        "breakdown": "ক + ষ",
        "word": "শিক্ষক, পরীক্ষা",
        "sentence": "শিক্ষক সমাজকে সত্য ও জ্ঞানের আলো দেখান।",
        "marks": 3
      }
    ]
  },
  "class-5-english": {
    "id": "c5-e",
    "classId": "class-5",
    "subject": "English",
    "mcq": [
      {
        "id": "c5e-m1",
        "chapterId": "c5-e-u1",
        "question": "Who have come to the public library to read books in Unit 1?",
        "options": [
          "Rina and Omar",
          "Rahat and Ripa",
          "Adiba and Lipi",
          "Salma and Mamun"
        ],
        "answer": "Rina and Omar",
        "marks": 1
      },
      {
        "id": "c5e-m2",
        "chapterId": "c5-e-u2",
        "question": "Which collective noun describes a group of butterflies in 'Our School Garden'?",
        "options": [
          "A flock of butterflies",
          "A swarm of butterflies",
          "A herd of butterflies",
          "A set of butterflies"
        ],
        "answer": "A swarm of butterflies",
        "marks": 1
      },
      {
        "id": "c5e-m3",
        "chapterId": "c5-e-u4",
        "question": "How many upazilas does Kishoreganj district have?",
        "options": [
          "8 upazilas",
          "10 upazilas",
          "13 upazilas",
          "15 upazilas"
        ],
        "answer": "13 upazilas",
        "marks": 1
      },
      {
        "id": "c5e-m4",
        "chapterId": "c5-e-u7",
        "question": "Where is the Sundarbans located in Bangladesh?",
        "options": [
          "Northeastern part",
          "Southwestern part",
          "Northwestern part",
          "Central plains"
        ],
        "answer": "Southwestern part",
        "marks": 1
      },
      {
        "id": "c5e-m5",
        "chapterId": "c5-e-u14",
        "question": "Which competition did Lipi win at her school?",
        "options": [
          "Drawing",
          "100-metre race",
          "Chess competition",
          "Debate"
        ],
        "answer": "Chess competition",
        "marks": 1
      }
    ],
    "fillInTheBlanks": [
      {
        "id": "c5e-f1",
        "chapterId": "c5-e-u1",
        "sentence": "Rupa's family has just moved to Rina and Omar's ____.",
        "answer": "neighbourhood",
        "marks": 1
      },
      {
        "id": "c5e-f2",
        "chapterId": "c5-e-u2",
        "sentence": "Students add ____ to the garden soil to make it fertile.",
        "answer": "compost",
        "marks": 1
      },
      {
        "id": "c5e-f3",
        "chapterId": "c5-e-u4",
        "sentence": "The river ____ flows smoothly through Kishoreganj town.",
        "answer": "Narasunda",
        "marks": 1
      },
      {
        "id": "c5e-f4",
        "chapterId": "c5-e-u14",
        "sentence": "Lipi uses a ____ to move around comfortably at school.",
        "answer": "wheelchair",
        "marks": 1
      },
      {
        "id": "c5e-f5",
        "chapterId": "c5-e-u18",
        "sentence": "Adiba's grandmother lives in a village in Bangladesh and stitches a Nakshi ____.",
        "answer": "Kantha",
        "marks": 1
      }
    ],
    "trueFalse": [
      {
        "id": "c5e-tf1",
        "chapterId": "c5-e-u1",
        "statement": "Rina, Omar, and Rupa meet at the public library and love reading books.",
        "isTrue": true,
        "answer": "True",
        "marks": 1
      },
      {
        "id": "c5e-tf2",
        "chapterId": "c5-e-u2",
        "statement": "Spades, rakes, and sickles are gardening tools.",
        "isTrue": true,
        "answer": "True",
        "marks": 1
      },
      {
        "id": "c5e-tf3",
        "chapterId": "c5-e-u4",
        "statement": "Solakia is the largest Eidgah ground in Bangladesh.",
        "isTrue": true,
        "answer": "True",
        "marks": 1
      },
      {
        "id": "c5e-tf4",
        "chapterId": "c5-e-u7",
        "statement": "Mangrove roots in the Sundarbans protect coastal land from erosion.",
        "isTrue": true,
        "answer": "True",
        "marks": 1
      },
      {
        "id": "c5e-tf5",
        "chapterId": "c5-e-u19",
        "statement": "The Wind won the contest by blowing off the man's winter jacket.",
        "isTrue": false,
        "answer": "False (The Sun won by shining gently)",
        "marks": 1
      }
    ],
    "matching": {
      "id": "c5e-mat1",
      "chapterId": "c5-e-u4",
      "left": [
        "(a) Solakia",
        "(b) Narasunda",
        "(c) Chandrabati",
        "(d) Zainul Abedin",
        "(e) Maimansingha Gitika"
      ],
      "right": [
        "(1) First female poet of Bangla literature",
        "(2) Famous folk ballad heritage of the region",
        "(3) Largest Eidgah in Kishoreganj",
        "(4) River flowing through Kishoreganj town",
        "(5) Famous Bangladeshi painter from Kishoreganj"
      ],
      "marks": 5,
      "answers": [
        "(a) Solakia — (3) Largest Eidgah in Kishoreganj",
        "(b) Narasunda — (4) River flowing through Kishoreganj town",
        "(c) Chandrabati — (1) First female poet of Bangla literature",
        "(d) Zainul Abedin — (5) Famous Bangladeshi painter from Kishoreganj",
        "(e) Maimansingha Gitika — (2) Famous folk ballad heritage of the region"
      ]
    },
    "shortQuestions": [
      {
        "id": "c5e-s1",
        "chapterId": "c5-e-u2",
        "question": "Name three flowers and three tools found in Our School Garden.",
        "answer": "Flowers: roses, sunflowers, jasmines (or marigolds). Tools: spades, rakes, sickles.",
        "marks": 2
      },
      {
        "id": "c5e-s2",
        "chapterId": "c5-e-u4",
        "question": "How did Fatiha learn details about her home district Kishoreganj?",
        "answer": "Fatiha collected information about Kishoreganj with help from her grandfather.",
        "marks": 2
      },
      {
        "id": "c5e-s3",
        "chapterId": "c5-e-u8",
        "question": "Where did Farhana's class go for a field trip and who guided them?",
        "answer": "They visited the Liberation War Museum at Agargaon, Dhaka, guided by Mr. Kamal.",
        "marks": 2
      },
      {
        "id": "c5e-s4",
        "chapterId": "c5-e-u14",
        "question": "How does Lipi participate joyfully in school activities?",
        "answer": "She uses a wheelchair with help from classmates and Ms. Anita, and won the school chess contest.",
        "marks": 2
      }
    ],
    "broadQuestions": [
      {
        "id": "c5e-b1",
        "chapterId": "c5-e-u4",
        "question": "Write 5-7 sentences about 'My Home District'.",
        "answer": "1. Kishoreganj is one of the largest districts in northeastern Bangladesh. 2. It covers 2,688 square kilometres with 8 municipalities and 13 upazilas. 3. The Narasunda river flows right through the town alongside the Old Brahmaputra and Meghna. 4. It is the birthplace of Chandrabati, Upendrakishore Roy, Sukumar Roy, and Zainul Abedin. 5. Solakia, the largest Eidgah of the country, is located in Kishoreganj Sadar.",
        "marks": 5
      },
      {
        "id": "c5e-b2",
        "chapterId": "c5-e-u13",
        "question": "Write a short paragraph on 'Why Students Should Limit Screen Time'.",
        "answer": "1. Using tablets or smartphones for too long harms children's sleep and eyesight. 2. Excessive screen time makes students tired, grumpy, and less attentive in study. 3. Like Naima and Masuk in Unit 13, we should never overuse screens without parents' permission. 4. Outdoor games like football and badminton keep our bodies healthy and active. 5. Sharing stories with family creates true joy and quality time together.",
        "marks": 5
      }
    ]
  },
  "class-5-math": {
    "id": "c5-m",
    "classId": "class-5",
    "subject": "গণিত",
    "mcq": [
      {
        "id": "c5m-m1",
        "question": "১ ডজন কলার দাম ৬০ টাকা হলে, ১টি কলার দাম কত?",
        "options": [
          "৪ টাকা",
          "৫ টাকা",
          "৬ টাকা",
          "১০ টাকা"
        ],
        "answer": "৫ টাকা",
        "marks": 2
      },
      {
        "id": "c5m-m2",
        "question": "শতকরা বলতে কী বোঝায়?",
        "options": [
          "প্রতি ১০০ তে কত",
          "প্রতি ১০ এ কত",
          "প্রতি ১০০০ এ কত",
          "একটি ভগ্নাংশ"
        ],
        "answer": "প্রতি ১০০ তে কত",
        "marks": 2
      },
      {
        "id": "c5m-m3",
        "question": "আয়তক্ষেত্রের ক্ষেত্রফল নির্ণয়ের সূত্র কোনটি?",
        "options": [
          "দৈর্ঘ্য + প্রস্থ",
          "২ × (দৈর্ঘ্য + প্রস্থ)",
          "দৈর্ঘ্য × প্রস্থ",
          "বাহু × বাহু"
        ],
        "answer": "দৈর্ঘ্য × প্রস্থ",
        "marks": 2
      }
    ],
    "fillInTheBlanks": [
      {
        "id": "c5m-f1",
        "sentence": "আসল × বার্ষিক মুনাফার হার ÷ ১০০ = ____।",
        "answer": "বার্ষিক মুনাফা",
        "marks": 2
      },
      {
        "id": "c5m-f2",
        "sentence": "১ কুইন্টাল = ____ কিলোগ্রাম।",
        "answer": "১০০",
        "marks": 2
      },
      {
        "id": "c5m-f3",
        "sentence": "গড় = রাশিগুলোর যোগফল ÷ ____।",
        "answer": "রাশিগুলোর সংখ্যা",
        "marks": 2
      }
    ],
    "matching": {
      "left": [
        "(ক) লাভ",
        "(খ) ক্ষতি",
        "(গ) বর্গক্ষেত্রের ক্ষেত্রফল",
        "(ঘ) সামান্তরিকের ক্ষেত্রফল",
        "(ঙ) আয়তক্ষেত্রের ক্ষেত্রফল"
      ],
      "right": [
        "(i) ক্রয়মূল্য - বিক্রয়মূল্য",
        "(ii) ভূমি × উচ্চতা",
        "(iii) দৈর্ঘ্য × প্রস্থ",
        "(iv) বিক্রয়মূল্য - ক্রয়মূল্য",
        "(v) বাহু × বাহু"
      ],
      "marks": 5,
      "answers": [
        "(ক) লাভ — (iv) বিক্রয়মূল্য - ক্রয়মূল্য",
        "(খ) ক্ষতি — (i) ক্রয়মূল্য - বিক্রয়মূল্য",
        "(গ) বর্গক্ষেত্রের ক্ষেত্রফল — (v) বাহু × বাহু",
        "(ঘ) সামান্তরিকের ক্ষেত্রফল — (ii) ভূমি × উচ্চতা",
        "(ঙ) আয়তক্ষেত্রের ক্ষেত্রফল — (iii) দৈর্ঘ্য × প্রস্থ"
      ]
    },
    "shortQuestions": [
      {
        "id": "c5m-s1",
        "question": "চার প্রক্রিয়া সম্পর্কিত সমস্যা সমাধানের ক্ষেত্রে বন্ধনী ও চিহ্নের অগ্রাধিকারের নিয়ম কী?",
        "answer": "প্রথমে প্রথম বন্ধনী (), পরে দ্বিতীয় বন্ধনী {}, তারপর তৃতীয় বন্ধনী []-এর ভেতরের কাজ করতে হয়; চিহ্নের ক্ষেত্রে বাম থেকে ডানে ভাগ ও গুণ এবং শেষে যোগ ও বিয়োগের কাজ করতে হয়।",
        "marks": 3
      },
      {
        "id": "c5m-s2",
        "question": "৮, ১২, ১৬ এবং ২৪ এর গড় নির্ণয় করো।",
        "answer": "যোগফল = ৮ + ১২ + ১৬ + ২৪ = ৬০। সংখ্যা = ৪। গড় = ৬০ ÷ ৪ = ১৫।",
        "marks": 3
      }
    ],
    "broadQuestions": [
      {
        "id": "c5m-b1",
        "question": "একজন কৃষক বার্ষিক ৮% সরল মুনাফায় ব্যাংক থেকে ৫,০০০ টাকা ঋণ নিলেন। ৩ বছর পর তাকে কত টাকা মুনাফা দিতে হবে এবং মোট কত টাকা পরিশোধ করতে হবে?",
        "answer": "১ বছরের মুনাফা = (৫০০০ × ৮) ÷ ১০০ = ৪০০ টাকা। ৩ বছরের মুনাফা = ৪০০ × ৩ = ১২০০ টাকা। মোট পরিশোধ করতে হবে (আসল + মুনাফা) = ৫০০০ + ১২০০ = ৬,২০০ টাকা।",
        "marks": 5
      }
    ]
  },
  "class-5-science": {
    "id": "c5-s",
    "classId": "class-5",
    "subject": "প্রাথমিক বিজ্ঞান",
    "mcq": [
      {
        "id": "c5s-m1",
        "chapterId": "c5-s-ch1",
        "question": "নিচের কোন উদ্ভিদে শ্বাসমূল দেখা যায়?",
        "options": [
          "আম",
          "সুন্দরী",
          "শাপলা",
          "ক্যাকটাস"
        ],
        "answer": "সুন্দরী",
        "marks": 1
      },
      {
        "id": "c5s-m2",
        "chapterId": "c5-s-ch2",
        "question": "জীবজগতে সকল শক্তির মূল উৎস কোনটি?",
        "options": [
          "চাঁদ",
          "বাতাস",
          "সূর্য",
          "পানি"
        ],
        "answer": "সূর্য",
        "marks": 1
      },
      {
        "id": "c5s-m3",
        "chapterId": "c5-s-ch5",
        "question": "কোন অবস্থায় পদার্থের অণুগুলোর আকর্ষণ সবচেয়ে বেশি থাকে?",
        "options": [
          "কঠিন পদার্থ",
          "তরল পদার্থ",
          "বায়বীয় পদার্থ",
          "প্লাজমা"
        ],
        "answer": "কঠিন পদার্থ",
        "marks": 1
      },
      {
        "id": "c5s-m4",
        "chapterId": "c5-s-ch10",
        "question": "বাংলাদেশে যখন মধ্যরাত, তখন নিচের কোন দেশে দিন থাকে?",
        "options": [
          "ভারত",
          "জাপান",
          "যুক্তরাষ্ট্র",
          "নেপাল"
        ],
        "answer": "যুক্তরাষ্ট্র",
        "marks": 1
      },
      {
        "id": "c5s-m5",
        "chapterId": "c5-s-ch12",
        "question": "কৃষি প্রযুক্তিতে কৃত্রিম বুদ্ধিমত্তা (AI) কোন কাজে ব্যবহৃত হয়?",
        "options": [
          "ফসলের রোগ নির্ণয় ও সঠিক তথ্য জানতে",
          "টেলিভিশন দেখতে",
          "কাগজ ছাপাতে",
          "পানি ফুটাতে"
        ],
        "answer": "ফসলের রোগ নির্ণয় ও সঠিক তথ্য জানতে",
        "marks": 1
      }
    ],
    "fillInTheBlanks": [
      {
        "id": "c5s-f1",
        "chapterId": "c5-s-ch1",
        "sentence": "জলজ উদ্ভিদকে পানিতে ভেসে থাকতে সাহায্য করে ____।",
        "answer": "বায়ুকুঠুরি",
        "marks": 1
      },
      {
        "id": "c5s-f2",
        "chapterId": "c5-s-ch2",
        "sentence": "খাদ্যশৃঙ্খলে সবুজ উদ্ভিদ হলো ____।",
        "answer": "উৎপাদক",
        "marks": 1
      },
      {
        "id": "c5s-f3",
        "chapterId": "c5-s-ch6",
        "sentence": "কঠিন পদার্থের মধ্য দিয়ে তাপ সঞ্চালিত হয় ____ পদ্ধতিতে।",
        "answer": "পরিবহণ",
        "marks": 1
      },
      {
        "id": "c5s-f4",
        "chapterId": "c5-s-ch11",
        "sentence": "বাংলাদেশের দক্ষিণ দিকে ____ অবস্থিত।",
        "answer": "বঙ্গোপসাগর",
        "marks": 1
      },
      {
        "id": "c5s-f5",
        "chapterId": "c5-s-ch13",
        "sentence": "জলীয়বাষ্পের ক্ষমতাকে কাজে লাগিয়ে বিজ্ঞানীরা ____ উদ্ভাবন করেন।",
        "answer": "বাষ্পীয় ইঞ্জিন",
        "marks": 1
      }
    ],
    "trueFalse": [
      {
        "id": "c5s-tf1",
        "chapterId": "c5-s-ch4",
        "statement": "বয়ঃসন্ধিকালীন পরিবর্তনগুলো সকলের একই সময়ে বা একইভাবে হয় না।",
        "isTrue": true,
        "answer": "শুদ্ধ",
        "marks": 1
      },
      {
        "id": "c5s-tf2",
        "chapterId": "c5-s-ch6",
        "statement": "তালপাতার চরকি তাপশক্তির সাহায্যে ঘোরে।",
        "isTrue": false,
        "answer": "অশুদ্ধ (সঠিক: তালপাতার চরকি বায়ুশক্তির সাহায্যে ঘোরে)",
        "marks": 1
      },
      {
        "id": "c5s-tf3",
        "chapterId": "c5-s-ch7",
        "statement": "লিভার ব্যবহারে ভারী বস্তু তুলতে বেশি শক্তি লাগে।",
        "isTrue": false,
        "answer": "অশুদ্ধ (সঠিক: লিভার ব্যবহারে ভারী বস্তু তুলতে কম শক্তি লাগে)",
        "marks": 1
      },
      {
        "id": "c5s-tf4",
        "chapterId": "c5-s-ch10",
        "statement": "জানুয়ারি মাসে উত্তর গোলার্ধ সূর্য থেকে দূরে থাকে।",
        "isTrue": true,
        "answer": "শুদ্ধ",
        "marks": 1
      },
      {
        "id": "c5s-tf5",
        "chapterId": "c5-s-ch13",
        "statement": "ইরি, ব্রি এবং বি আর ৩৩ উন্নত জাতের গম।",
        "isTrue": false,
        "answer": "অশুদ্ধ (সঠিক: এগুলো উন্নত জাতের ধান)",
        "marks": 1
      }
    ],
    "matching": {
      "left": [
        "(ক) মাটি দূষণ",
        "(খ) পানি দূষণ",
        "(গ) বায়ু দূষণ",
        "(ঘ) বৃক্ষরোপণ",
        "(ঙ) ৩-আর (3R) নীতি"
      ],
      "right": [
        "(i) অক্সিজেন বৃদ্ধি ও মাটির ক্ষয় রোধ",
        "(ii) বর্জ্যের ব্যবহার কমানো, পুনর্ব্যবহার ও রিসাইকেল",
        "(iii) রাসায়নিক সার ও শিল্পবর্জ্য ধুয়ে নদীতে পড়া",
        "(iv) শিল্পবর্জ্য ও কলকারখানার ধোঁয়া",
        "(v) পলিথিন ও প্লাস্টিক ফেলা"
      ],
      "marks": 5,
      "answers": [
        "(ক) মাটি দূষণ — (v) পলিথিন ও প্লাস্টিক ফেলা",
        "(খ) পানি দূষণ — (iii) রাসায়নিক সার ও শিল্পবর্জ্য ধুয়ে নদীতে পড়া",
        "(গ) বায়ু দূষণ — (iv) শিল্পবর্জ্য ও কলকারখানার ধোঁয়া",
        "(ঘ) বৃক্ষরোপণ — (i) অক্সিজেন বৃদ্ধি ও মাটির ক্ষয় রোধ",
        "(ঙ) ৩-আর (3R) নীতি — (ii) বর্জ্যের ব্যবহার কমানো, পুনর্ব্যবহার ও রিসাইকেল"
      ]
    },
    "shortQuestions": [
      {
        "id": "c5s-s1",
        "chapterId": "c5-s-ch1",
        "question": "জলজ উদ্ভিদ কীভাবে পানিতে টিকে থাকে?",
        "answer": "কচুরিপানা ও শাপলার মতো জলজ উদ্ভিদের কাণ্ড ও পাতায় বায়ুকুঠুরি থাকে যা পানিতে ভাসতে সাহায্য করে এবং মোমের মতো আবরণ এদের পচে যাওয়া থেকে রক্ষা করে।",
        "marks": 3
      },
      {
        "id": "c5s-s2",
        "chapterId": "c5-s-ch4",
        "question": "বয়ঃসন্ধিকালে পরিষ্কার-পরিচ্ছন্ন থাকা কেন জরুরি?",
        "answer": "বয়ঃসন্ধিকালে শরীরের দ্রুত পরিবর্তন ও ঘাম বেশি হওয়ার কারণে নিয়মিত গোসল, পরিষ্কার পোশাক পরা ও ব্যক্তিগত পরিচ্ছন্নতা বজায় রাখলে শরীর রোগমুক্ত ও সুস্থ থাকে।",
        "marks": 3
      },
      {
        "id": "c5s-s3",
        "chapterId": "c5-s-ch6",
        "question": "তাপ সঞ্চালনের তিনটি প্রক্রিয়া কী কী?",
        "answer": "১. পরিবহণ (কঠিন পদার্থে), ২. পরিচলন (তরল ও বায়বীয় পদার্থে) এবং ৩. বিকিরণ (কোনো মাধ্যম ছাড়াই তাপ সঞ্চালন, যেমন সূর্য থেকে পৃথিবীতে তাপ আসা)।",
        "marks": 3
      },
      {
        "id": "c5s-s4",
        "chapterId": "c5-s-ch12",
        "question": "কম্পিউটারের প্রধান চারটি অংশ বা ইউনিট কী কী?",
        "answer": "১. ইনপুট ইউনিট, ২. প্রসেসিং ইউনিট, ৩. মেমোরি ইউনিট এবং ৪. আউটপুট ইউনিট।",
        "marks": 3
      },
      {
        "id": "c5s-s5",
        "chapterId": "c5-s-ch13",
        "question": "বাংলাদেশ সরকারের তিনটি জরুরি হেল্পলাইন নম্বর ও সেবা লেখো।",
        "answer": "১. ৯৯৯: জাতীয় জরুরি সেবা (পুলিশ, ফায়ার সার্ভিস ও অ্যাম্বুলেন্স), ২. ১৬১৬৩: অ্যাম্বুলেন্স সেবা এবং ৩. ১৬২৬৩: স্বাস্থ্য বাতায়ন।",
        "marks": 3
      }
    ],
    "broadQuestions": [
      {
        "id": "c5s-b1",
        "chapterId": "c5-s-ch2",
        "question": "উদ্ভিদ ও প্রাণী কীভাবে পরিবেশে একে অপরের ওপর নির্ভরশীল তা বর্ণনা করো।",
        "answer": "১. উদ্ভিদ খাদ্য তৈরির জন্য প্রাণীর ত্যাগ করা কার্বন ডাইঅক্সাইড ব্যবহার করে এবং প্রাণী উদ্ভিদের দেওয়া অক্সিজেন গ্রহণ করে শ্বাস নেয়। ২. মানুষ ও প্রাণী খাদ্যের জন্য উদ্ভিদের ওপর নির্ভরশীল। ৩. পাখি ও পতঙ্গ উদ্ভিদের পরাগায়ন ও বীজের বিস্তরণে সাহায্য করে। ৪. প্রাণীর মৃতদেহ ও বর্জ্য পচে মাটিতে সার হয়ে উদ্ভিদের বৃদ্ধিতে সহায়তা করে।",
        "marks": 6
      },
      {
        "id": "c5s-b2",
        "chapterId": "c5-s-ch7",
        "question": "ঘর্ষণ বল কী? ঘর্ষণ বল আমাদের কীভাবে সাহায্য করে এবং সরল যন্ত্র কীভাবে কাজ সহজ করে?",
        "answer": "একটি বস্তুর পৃষ্ঠ অন্য তলের ওপর দিয়ে চলতে চাইলে গতির বিপরীত দিকে যে বাধা সৃষ্টি হয় তাই ঘর্ষণ বল। ঘর্ষণ বলের কারণে হাঁটার সময় আমরা পিছলে যাই না এবং ব্রেক চেপে গাড়ি থামাতে পারি। অন্যদিকে লিভার ও কপিকলের মতো সরল যন্ত্র ব্যবহার করে খুব কম শক্তি প্রয়োগ করেই ভারী বস্তু সহজে তোলা ও সরানো যায়।",
        "marks": 6
      },
      {
        "id": "c5s-b3",
        "chapterId": "c5-s-ch13",
        "question": "বিজ্ঞান ও প্রযুক্তি কীভাবে সম্পর্কিত এবং প্রযুক্তির নিরাপদ ব্যবহারে আমাদের করণীয় কী?",
        "answer": "বিজ্ঞান প্রকৃতির নিয়ম আবিষ্কার করে (যেমন জলীয়বাষ্পের ক্ষমতা) এবং প্রযুক্তি সেই বৈজ্ঞানিক জ্ঞান কাজে লাগিয়ে মানুষের উপযোগী যন্ত্র (যেমন বাষ্পীয় ইঞ্জিন, দূরবীক্ষণ যন্ত্র) তৈরি করে। নিরাপদ ব্যবহারের জন্য শক্তিশালী ও গোপন পাসওয়ার্ড ব্যবহার করা, দীর্ঘ সময় মোবাইল বা স্ক্রিন ব্যবহার না করে চোখের যত্ন নেওয়া এবং গুজব বা অসত্য তথ্য প্রচার থেকে বিরত থাকা প্রয়োজন।",
        "marks": 6
      }
    ]
  },
  "class-5-bgs": {
    "id": "c5-bgs",
    "classId": "class-5",
    "subject": "বাংলাদেশ ও বিশ্বপরিচয়",
    "mcq": [
      {
        "id": "c5bgs-m1",
        "chapterId": "c5-bgs-ch1",
        "question": "নিচের কোনটি জীবাশ্ম জ্বালানি?",
        "options": [
          "তাপশক্তি",
          "সৌরশক্তি",
          "প্রাকৃতিক গ্যাস",
          "বায়ুপ্রবাহ"
        ],
        "answer": "প্রাকৃতিক গ্যাস",
        "marks": 1
      },
      {
        "id": "c5bgs-m2",
        "chapterId": "c5-bgs-ch3",
        "question": "গারোদের নিজস্ব ভাষা কোনটি?",
        "options": [
          "আচিক",
          "মনখেমে",
          "কুড়ুখ",
          "সাদরি"
        ],
        "answer": "আচিক",
        "marks": 1
      },
      {
        "id": "c5bgs-m3",
        "chapterId": "c5-bgs-ch4",
        "question": "অবিভক্ত বাংলার প্রথম নির্বাচিত প্রধানমন্ত্রী কে?",
        "options": [
          "শেরে বাংলা এ কে ফজলুল হক",
          "মওলানা আব্দুল হামিদ খান ভাসানী",
          "হোসেন শহীদ সোহরাওয়ার্দী",
          "শেখ মুজিবুর রহমান"
        ],
        "answer": "শেরে বাংলা এ কে ফজলুল হক",
        "marks": 1
      },
      {
        "id": "c5bgs-m4",
        "chapterId": "c5-bgs-ch5",
        "question": "মুক্তিযুদ্ধ পরিচালনার জন্য সমগ্র দেশকে কয়টি সেক্টরে ভাগ করা হয়?",
        "options": [
          "৯টি",
          "১০টি",
          "১১টি",
          "১২টি"
        ],
        "answer": "১১টি",
        "marks": 1
      },
      {
        "id": "c5bgs-m5",
        "chapterId": "c5-bgs-ch8",
        "question": "বিশ্বশান্তি ও নিরাপত্তা প্রতিষ্ঠার জন্য কাজ করে কোন সংস্থা?",
        "options": [
          "সার্ক",
          "জাতিসংঘ",
          "ওআইসি",
          "আসিয়ান"
        ],
        "answer": "জাতিসংঘ",
        "marks": 1
      }
    ],
    "fillInTheBlanks": [
      {
        "id": "c5bgs-f1",
        "chapterId": "c5-bgs-ch3",
        "sentence": "ম্রো নৃগোষ্ঠী জীবনধারণের জন্য ____ চাষ করে।",
        "answer": "জুম",
        "marks": 1
      },
      {
        "id": "c5bgs-f2",
        "chapterId": "c5-bgs-ch4",
        "sentence": "ঋণের অত্যাচার থেকে কৃষকদের বাঁচানোর জন্য ____ গঠন করা হয়।",
        "answer": "ঋণ সালিশি বোর্ড",
        "marks": 1
      },
      {
        "id": "c5bgs-f3",
        "chapterId": "c5-bgs-ch5",
        "sentence": "২৫শে মার্চের গণহত্যা বাংলাদেশের ইতিহাসে ____ নামে পরিচিত।",
        "answer": "কালরাত",
        "marks": 1
      },
      {
        "id": "c5bgs-f4",
        "chapterId": "c5-bgs-ch6",
        "sentence": "লালবাগ কেল্লার প্রথম নাম ____।",
        "answer": "কেল্লা আওরঙ্গবাদ",
        "marks": 1
      },
      {
        "id": "c5bgs-f5",
        "chapterId": "c5-bgs-ch12",
        "sentence": "গাছপালা মাটির ____ রোধ করে।",
        "answer": "ক্ষয়",
        "marks": 1
      }
    ],
    "trueFalse": [
      {
        "id": "c5bgs-tf1",
        "chapterId": "c5-bgs-ch1",
        "statement": "জলবায়ু পরিবর্তন হলে দুর্যোগের আশঙ্কা কমে যায়।",
        "isTrue": false,
        "answer": "অশুদ্ধ (সঠিক: দুর্যোগের আশঙ্কা বেড়ে যায়)",
        "marks": 1
      },
      {
        "id": "c5bgs-tf2",
        "chapterId": "c5-bgs-ch2",
        "statement": "মিলেমিশে কাজ করলে কাজে বেশি ভুল হয়।",
        "isTrue": false,
        "answer": "অশুদ্ধ (সঠিক: কাজে ভুল কম হয় এবং সুন্দরভাবে সম্পন্ন হয়)",
        "marks": 1
      },
      {
        "id": "c5bgs-tf3",
        "chapterId": "c5-bgs-ch7",
        "statement": "কিরিবাথ হলো ভাত ও চিংড়ি দিয়ে তৈরি শ্রীলঙ্কান একটি খাবার।",
        "isTrue": false,
        "answer": "অশুদ্ধ (সঠিক: কিরিবাথ হলো ভাত ও নারিকেলের দুধ দিয়ে তৈরি শ্রীলঙ্কান একটি খাবার)",
        "marks": 1
      },
      {
        "id": "c5bgs-tf4",
        "chapterId": "c5-bgs-ch11",
        "statement": "জিপিএস-এর মাধ্যমে নির্ভুলভাবে কোনো কিছুর অবস্থান নির্ণয় করা যায়।",
        "isTrue": true,
        "answer": "শুদ্ধ",
        "marks": 1
      },
      {
        "id": "c5bgs-tf5",
        "chapterId": "c5-bgs-ch14",
        "statement": "কারিগরি শিক্ষা গ্রহণ করে প্রচুর বৈদেশিক মুদ্রা অর্জন করা যায়।",
        "isTrue": true,
        "answer": "শুদ্ধ",
        "marks": 1
      }
    ],
    "matching": {
      "left": [
        "(ক) ১৯৭১ সালের ২৫শে মার্চ",
        "(খ) ১৯৭১ সালের ১০ই এপ্রিল",
        "(গ) ১৯৭১ সালের ১৭ই এপ্রিল",
        "(ঘ) ১৯৭১ সালের ১৬ই ডিসেম্বর",
        "(ঙ) ১৯৭১ সালের ১৫ই আগস্ট"
      ],
      "right": [
        "(i) মুজিবনগর সরকারের শপথ গ্রহণ",
        "(ii) অপারেশন জ্যাকপট",
        "(iii) অপারেশন সার্চলাইট",
        "(iv) বাংলাদেশের প্রথম সরকার গঠন",
        "(v) মুক্তিযুদ্ধে চূড়ান্ত বিজয় অর্জন"
      ],
      "marks": 5,
      "answers": [
        "(ক) ১৯৭১ সালের ২৫শে মার্চ — (iii) অপারেশন সার্চলাইট",
        "(খ) ১৯৭১ সালের ১০ই এপ্রিল — (iv) বাংলাদেশের প্রথম সরকার গঠন",
        "(গ) ১৯৭১ সালের ১৭ই এপ্রিল — (i) মুজিবনগর সরকারের শপথ গ্রহণ",
        "(ঘ) ১৯৭১ সালের ১৬ই ডিসেম্বর — (v) মুক্তিযুদ্ধে চূড়ান্ত বিজয় অর্জন",
        "(ঙ) ১৯৭১ সালের ১৫ই আগস্ট — (ii) অপারেশন জ্যাকপট"
      ]
    },
    "shortQuestions": [
      {
        "id": "c5bgs-s1",
        "chapterId": "c5-bgs-ch1",
        "question": "আবহাওয়া ও জলবায়ুর মধ্যে দুটি পার্থক্য লেখো।",
        "answer": "১. কোনো স্থানের স্বল্প সময়ের তাপমাত্রা, বৃষ্টিপাত ও আর্দ্রতা হলো আবহাওয়া; আর ৩০-৩৫ বছরের গড় আবহাওয়া হলো জলবায়ু। ২. আবহাওয়া দ্রুত পরিবর্তিত হয়, কিন্তু জলবায়ু ধীরে পরিবর্তিত হয়।",
        "marks": 3
      },
      {
        "id": "c5bgs-s2",
        "chapterId": "c5-bgs-ch5",
        "question": "মুক্তিবাহিনী কাদের সমন্বয়ে গঠিত হয়?",
        "answer": "ছাত্র, যুবক, কৃষক, শ্রমিক, পুলিশ, ইপিআর ও সামরিক বাহিনীর সদস্যদের নিয়ে মুক্তিবাহিনী গঠিত হয়।",
        "marks": 3
      },
      {
        "id": "c5bgs-s3",
        "chapterId": "c5-bgs-ch8",
        "question": "সার্ক গঠনের তিনটি উদ্দেশ্য লেখো।",
        "answer": "১. দক্ষিণ এশিয়ার জনগণের জীবনযাত্রার মান উন্নয়ন করা, ২. দেশগুলোর অর্থনৈতিক, সামাজিক ও সাংস্কৃতিক উন্নয়ন ত্বরান্বিত করা এবং ৩. পারস্পরিক সহযোগিতা ও ভ্রাতৃত্ব বৃদ্ধি করা।",
        "marks": 3
      },
      {
        "id": "c5bgs-s4",
        "chapterId": "c5-bgs-ch10",
        "question": "পরমতসহিষ্ণুতা কী?",
        "answer": "অন্যের মতকে সম্মান করা এবং ধৈর্য সহকারে সবার মতামত শোনার গুণকে পরমতসহিষ্ণুতা বলে।",
        "marks": 3
      },
      {
        "id": "c5bgs-s5",
        "chapterId": "c5-bgs-ch15",
        "question": "ব্যাংকের প্রধান কাজ কী কী?",
        "answer": "সাধারণ মানুষের কাছ থেকে নিরাপদে টাকা আমানত হিসেবে জমা রাখা, মুনাফা দেওয়া এবং ব্যক্তি ও প্রতিষ্ঠানকে ঋণ প্রদান করা।",
        "marks": 3
      }
    ],
    "broadQuestions": [
      {
        "id": "c5bgs-b1",
        "chapterId": "c5-bgs-ch5",
        "question": "মুক্তিযুদ্ধে সাধারণ মানুষের অবদান বর্ণনা করো।",
        "answer": "মুক্তিযুদ্ধে সকল শ্রেণি-পেশার সাধারণ মানুষ গুরুত্বপূর্ণ অবদান রেখেছেন। অনেকে সরাসরি যুদ্ধে অংশগ্রহণ করেন; আর গ্রামের সাধারণ মানুষেরা মুক্তিযোদ্ধাদের খাদ্য, চিকিৎসা, অর্থ ও নিরাপদ আশ্রয় দিয়ে সহযোগিতা করেন। অনেকেই শত্রুবাহিনীর খবর সংগ্রহ করে মুক্তিযোদ্ধাদের পৌঁছে দিয়েছেন এবং নারীরা খাবার রান্না, জামা-কাপড় সংগ্রহ ও আহত যোদ্ধাদের সেবা করেছেন।",
        "marks": 6
      },
      {
        "id": "c5bgs-b2",
        "chapterId": "c5-bgs-ch6",
        "question": "ঐতিহাসিক স্থান ও নিদর্শন সংরক্ষণ করা প্রয়োজন কেন?",
        "answer": "ঐতিহাসিক স্থান ও প্রত্নতাত্ত্বিক নিদর্শন আমাদের প্রাচীন ইতিহাস, সভ্যতা ও সংস্কৃতির পরিচয় বহন করে। এগুলো সংরক্ষণ করলে ভবিষ্যৎ প্রজন্ম দেশের গৌরবময় অতীত সম্পর্কে জানতে পারবে এবং দেশি-বিদেশি পর্যটক আকর্ষণের মাধ্যমে দেশের অর্থনীতিও সমৃদ্ধ হবে।",
        "marks": 6
      },
      {
        "id": "c5bgs-b3",
        "chapterId": "c5-bgs-ch12",
        "question": "বাংলাদেশের প্রাকৃতিক পর্যটন স্থান সংরক্ষণে তুমি কীভাবে ভূমিকা রাখবে তা বর্ণনা করো।",
        "answer": "১. পর্যটন স্থানে পলিথিন, প্লাস্টিক ও ময়লা-আবর্জনা নির্দিষ্ট ঝুড়িতে ফেলব। ২. গাছপালা, পাহাড় বা প্রবালের ক্ষতি করব না। ৩. বন্যপ্রাণী ও পাখির আবাসস্থলে কোলাহল করব না। ৪. অন্য পর্যটকদেরও পরিবেশ রক্ষায় সচেতন করব।",
        "marks": 6
      }
    ]
  },
  "pre-primary-combined": {
    "id": "pp-com",
    "classId": "pre-primary",
    "subject": "আমার বই (সমন্বিত ৪+ ও ৫+)",
    "mcq": [
      {
        "id": "ppcom-m1",
        "chapterId": "pp-com-u1",
        "question": "বাংলাদেশের জাতীয় সংগীত কোনটি?",
        "options": [
          "আমার সোনার বাংলা",
          "ধনধান্য পুষ্প ভরা",
          "একুশের গান",
          "চল্‌ চল্‌ চল্‌"
        ],
        "answer": "আমার সোনার বাংলা",
        "marks": 1
      },
      {
        "id": "ppcom-m2",
        "chapterId": "pp-com-u6",
        "question": "নিচের কোন চিহ্ন দেখলে বুঝতে হবে সামনে রাস্তা পারাপারের স্থান আছে?",
        "options": [
          "জেব্রা ক্রসিং",
          "রেল ক্রসিং",
          "বাস থামবে",
          "সামনে বাজার"
        ],
        "answer": "জেব্রা ক্রসিং",
        "marks": 1
      },
      {
        "id": "ppcom-m3",
        "chapterId": "pp-com-u9",
        "question": "‘অশোক ফোটে ডালে ডালে’ ছড়ায় কোন মাছকে মাছের রাজা বলা হয়েছে?",
        "options": [
          "ইলিশ",
          "রুই",
          "কই",
          "মাগুর"
        ],
        "answer": "ইলিশ",
        "marks": 1
      },
      {
        "id": "ppcom-m4",
        "chapterId": "pp-com-u10",
        "question": "‘আষাঢ়’ শব্দে নিচের কোন বর্ণটি আছে?",
        "options": [
          "ঢ়",
          "ড়",
          "য়",
          "ৎ"
        ],
        "answer": "ঢ়",
        "marks": 1
      },
      {
        "id": "ppcom-m5",
        "chapterId": "pp-com-u12",
        "question": "ডালে ৩টি পাখি ছিল এবং ৩টিই উড়ে গেল—এখন ডালে কয়টি পাখি আছে?",
        "options": [
          "০",
          "১",
          "২",
          "৩"
        ],
        "answer": "০",
        "marks": 1
      }
    ],
    "fillInTheBlanks": [
      {
        "id": "ppcom-f1",
        "chapterId": "pp-com-u3",
        "sentence": "আমাদের জাতীয় ____ রঙ করে অনুশীলন করা হয়।",
        "answer": "পতাকা",
        "marks": 2
      },
      {
        "id": "ppcom-f2",
        "chapterId": "pp-com-u5",
        "sentence": "রাতের আকাশে ____ ওঠে।",
        "answer": "চাঁদ",
        "marks": 2
      },
      {
        "id": "ppcom-f3",
        "chapterId": "pp-com-u6",
        "sentence": "রোগজীবাণু থেকে বাঁচতে খাওয়ার আগে ____ দিয়ে হাত ধুতে হয়।",
        "answer": "সাবান",
        "marks": 2
      },
      {
        "id": "ppcom-f4",
        "chapterId": "pp-com-u9",
        "sentence": "‘অ’ বর্ণ দিয়ে নীল রঙের ____ ফুলের ছবি বইয়ে আছে।",
        "answer": "অপরাজিতা",
        "marks": 2
      },
      {
        "id": "ppcom-f5",
        "chapterId": "pp-com-u13",
        "sentence": "জগ, গ্লাস, জগ, গ্লাস প্যাটার্নের পরে একটি ____ বসবে।",
        "answer": "জগ",
        "marks": 2
      }
    ],
    "matching": {
      "id": "ppcom-st-match",
      "chapterId": "pp-com-u9",
      "lessonId": "pp-com-u9-l2",
      "left": [
        "(ক) ঈ",
        "(খ) ঐ",
        "(গ) জেব্রা ক্রসিং",
        "(ঘ) শ্যালো ইঞ্জিন",
        "(ঙ) এক এর পরে দুই"
      ],
      "right": [
        "(i) রাস্তা পারাপার",
        "(ii) সংখ্যার ছড়া",
        "(iii) ঈদ ও ঈগল",
        "(iv) ঐরাবত",
        "(v) বিজ্ঞান ও প্রযুক্তি"
      ],
      "marks": 10,
      "answers": [
        "(ক) ঈ — (iii) ঈদ ও ঈগল",
        "(খ) ঐ — (iv) ঐরাবত",
        "(গ) জেব্রা ক্রসিং — (i) রাস্তা পারাপার",
        "(ঘ) শ্যালো ইঞ্জিন — (v) বিজ্ঞান ও প্রযুক্তি",
        "(ঙ) এক এর পরে দুই — (ii) সংখ্যার ছড়া"
      ]
    },
    "wordMeaning": [
      {
        "id": "ppcom-wm1",
        "chapterId": "pp-com-u9",
        "word": "ঊর্মি",
        "meaning": "সাগরের ঢেউ",
        "marks": 1
      },
      {
        "id": "ppcom-wm2",
        "chapterId": "pp-com-u9",
        "word": "ঐরাবত",
        "meaning": "হাতি",
        "marks": 1
      },
      {
        "id": "ppcom-wm3",
        "chapterId": "pp-com-u5",
        "word": "গ্রীষ্ম",
        "meaning": "গরম কাল বা বছরটির প্রথম ঋতু",
        "marks": 1
      },
      {
        "id": "ppcom-wm4",
        "chapterId": "pp-com-u6",
        "word": "নিরাপদ",
        "meaning": "বিপদমুক্ত",
        "marks": 1
      },
      {
        "id": "ppcom-wm5",
        "chapterId": "pp-com-u13",
        "word": "প্যাটার্ন",
        "meaning": "নিয়ম মেনে সাজানো নকশা বা ক্রম",
        "marks": 1
      }
    ],
    "shortQuestions": [
      {
        "id": "ppcom-s1",
        "chapterId": "pp-com-u4",
        "question": "‘হাঁস ও মুরগি’ ছবিতে গল্প থেকে কী শিক্ষা পাওয়া যায়?",
        "answer": "একে অপরকে সাহায্য করে মিলেমিশে বন্ধুত্ব নিয়ে চলতে হয়।",
        "marks": 2
      },
      {
        "id": "ppcom-s2",
        "chapterId": "pp-com-u6",
        "question": "হাঁচি বা কাশির সময় কী দিয়ে নাক-মুখ ঢাকতে হয়?",
        "answer": "রুমাল, টিস্যু বা ভাঁজ করা কনুই দিয়ে নাক-মুখ ঢাকতে হয়।",
        "marks": 2
      },
      {
        "id": "ppcom-s3",
        "chapterId": "pp-com-u7",
        "question": "‘আমার বই’-এ থাকা দুটি প্রযুক্তির নাম লেখো।",
        "answer": "কম্পিউটার ও মোবাইল ফোন (অথবা টেলিভিশন, ট্রাক্টর)।",
        "marks": 2
      },
      {
        "id": "ppcom-s4",
        "chapterId": "pp-com-u11",
        "question": "আকারের তুলনায় ২টি জোড়া শব্দের নাম লেখো।",
        "answer": "ছোট-বড় এবং লম্বা-খাটো (অথবা মোটা-চিকন, উঁচু-নিচু)।",
        "marks": 2
      },
      {
        "id": "ppcom-s5",
        "chapterId": "pp-com-u12",
        "question": "দাগ টেনে যোগ করো: ৪ + ৩ = কত?",
        "answer": "৭।",
        "marks": 2
      }
    ],
    "broadQuestions": [
      {
        "id": "ppcom-b1",
        "chapterId": "pp-com-u6",
        "question": "নিরাপদ পানির ৪টি উৎস এবং রাস্তায় চলার ২টি সতর্কতার কথা লেখো।",
        "answer": "নিরাপদ পানির ৪টি উৎস হলো: ১. নলকূপের পানি, ২. ফিল্টারের পানি, ৩. ফুটানো পানি, ৪. বৃষ্টির পানি। রাস্তায় চলার সতর্কতা: ট্রাফিক সিগনাল দেখে চলা ও জেব্রা ক্রসিং দিয়ে বড়োদের সাথে রাস্তা পার হওয়া।",
        "marks": 5
      }
    ],
    "poemCompletion": [
      {
        "id": "ppcom-pc1",
        "chapterId": "pp-com-u12",
        "title": "সংখ্যার ছড়া",
        "poet": "প্রাক-প্রাথমিক (আমার বই)",
        "prompt": "‘সংখ্যার ছড়া’ কবিতার প্রথম ৬ লাইন লেখো:",
        "lines": [
          "এক এর পরে দুই",
          "আর দুই এর পরে তিন,",
          "মনের সুখে গুনব মোরা",
          "নাচব তা ধিন ধিন।",
          "তিন এর পরে চার",
          "আর চার এর পরে পাঁচ,"
        ],
        "marks": 5
      }
    ]
  },
  "class-3-islamic": {
    "id": "c3-isl",
    "classId": "class-3",
    "subject": "ইসলাম ও নৈতিক শিক্ষা",
    "mcq": [
      {
        "id": "c3isl-m1",
        "chapterId": "c3-isl-ch1",
        "question": "বিশ্বজগৎ কে সৃষ্টি করেছেন?",
        "options": [
          "নবি-রাসুলগণ",
          "মহান আল্লাহ",
          "ফেরেশতাগণ",
          "কোনো সৃষ্টিকর্তা নেই"
        ],
        "answer": "মহান আল্লাহ",
        "marks": 1
      },
      {
        "id": "c3isl-m2",
        "chapterId": "c3-isl-ch2",
        "question": "কত খ্রিষ্টাব্দে মহানবি হজরত মুহাম্মদ (স.) জন্মগ্রহণ করেন?",
        "options": [
          "৫৬০ খ্রিষ্টাব্দে",
          "৫৭০ খ্রিষ্টাব্দে",
          "৫৮০ খ্রিষ্টাব্দে",
          "৫৯০ খ্রিষ্টাব্দে"
        ],
        "answer": "৫৭০ খ্রিষ্টাব্দে",
        "marks": 1
      },
      {
        "id": "c3isl-m3",
        "chapterId": "c3-isl-ch3",
        "question": "‘আখলাক’ শব্দের অর্থ কী?",
        "options": [
          "সত্যবাদিতা",
          "চরিত্র",
          "সেবাপরায়ণতা",
          "সাহায্য"
        ],
        "answer": "চরিত্র",
        "marks": 1
      },
      {
        "id": "c3isl-m4",
        "chapterId": "c3-isl-ch4",
        "question": "‘মদিনা সনদ’ কে প্রণয়ন করেন?",
        "options": [
          "হজরত মুহাম্মদ (স.)",
          "হজরত উসমান (রা.)",
          "হজরত আবু বকর (রা.)",
          "হজরত উমর (রা.)"
        ],
        "answer": "হজরত মুহাম্মদ (স.)",
        "marks": 1
      },
      {
        "id": "c3isl-m5",
        "chapterId": "c3-isl-ch5",
        "question": "মহান আল্লাহ প্রকৃতি, পরিবেশ ও জীবজগতের রক্ষণাবেক্ষণের দায়িত্ব কার ওপর ন্যস্ত করেছেন?",
        "options": [
          "জিন জাতি",
          "মানবজাতি",
          "ফেরেশতা",
          "প্রকৃতি"
        ],
        "answer": "মানবজাতি",
        "marks": 1
      }
    ],
    "fillInTheBlanks": [
      {
        "id": "c3isl-f1",
        "chapterId": "c3-isl-ch1",
        "sentence": "পবিত্রতা ____ অঙ্গ।",
        "answer": "ইমানের",
        "marks": 1
      },
      {
        "id": "c3isl-f2",
        "chapterId": "c3-isl-ch2",
        "sentence": "হজরত আবু বকর (রা.) ছিলেন ইসলামের ____ খলিফা।",
        "answer": "প্রথম",
        "marks": 1
      },
      {
        "id": "c3isl-f3",
        "chapterId": "c3-isl-ch3",
        "sentence": "দেশপ্রেম হলো ____ দেশকে ভালোবাসা।",
        "answer": "নিজের",
        "marks": 1
      },
      {
        "id": "c3isl-f4",
        "chapterId": "c3-isl-ch4",
        "sentence": "মহানবি (স.) মদিনায় বিভিন্ন ধর্মের লোকদের মধ্যে ____ প্রতিষ্ঠা করেছিলেন।",
        "answer": "সুসম্পর্ক",
        "marks": 1
      },
      {
        "id": "c3isl-f5",
        "chapterId": "c3-isl-ch5",
        "sentence": "আমাদের সাথে প্রকৃতি ও জীবজগতের নিবিড় ____ বিদ্যমান।",
        "answer": "সম্পর্ক",
        "marks": 1
      }
    ],
    "trueFalse": [
      {
        "id": "c3isl-tf1",
        "chapterId": "c3-isl-ch1",
        "statement": "আল্লাহর সন্তুষ্টি অর্জনের উদ্দেশ্যে করা সকল কাজই ইবাদত হিসেবে গণ্য।",
        "isTrue": true,
        "answer": "শুদ্ধ",
        "marks": 1
      },
      {
        "id": "c3isl-tf2",
        "chapterId": "c3-isl-ch1",
        "statement": "রোজার মধ্যে সানা ও তাসবিহ পাঠ করতে হয়।",
        "isTrue": false,
        "answer": "অশুদ্ধ (সঠিক: সালাতের মধ্যে সানা ও তাসবিহ পাঠ করতে হয়।)",
        "marks": 1
      },
      {
        "id": "c3isl-tf3",
        "chapterId": "c3-isl-ch2",
        "statement": "মহানবি হজরত মুহাম্মদ (স.) ‘হিলফুল ফুজুল’ গঠন করেন।",
        "isTrue": true,
        "answer": "শুদ্ধ",
        "marks": 1
      },
      {
        "id": "c3isl-tf4",
        "chapterId": "c3-isl-ch4",
        "statement": "মদিনায় ধর্মীয় সম্প্রীতি প্রতিষ্ঠাকারী সনদের নাম ‘মদিনা সনদ’।",
        "isTrue": true,
        "answer": "শুদ্ধ",
        "marks": 1
      },
      {
        "id": "c3isl-tf5",
        "chapterId": "c3-isl-ch5",
        "statement": "প্রকৃতি ও জীবজগতের কোনো কিছু আমাদের উপকারে আসে না।",
        "isTrue": false,
        "answer": "অশুদ্ধ (সঠিক: প্রকৃতি ও জীবজগতের সবকিছুই আমাদের উপকারে আসে।)",
        "marks": 1
      }
    ],
    "matching": {
      "chapterId": "c3-isl-ch1",
      "left": [
        "(ক) আমরা সৃষ্টিজগতের শৃঙ্খলা দেখে",
        "(খ) ইমান শব্দের অর্থ হল",
        "(গ) জাকাত ধনীদের নিকট থেকে",
        "(ঘ) পরিষ্কার-পরিচ্ছন্ন থাকলে",
        "(ঙ) আরবি হরফগুলো"
      ],
      "right": [
        "(i) বিশ্বাস স্থাপন করা।",
        "(ii) মন ভালো থাকে।",
        "(iii) ডান দিক থেকে বাম দিকে পড়তে হয়।",
        "(iv) মহান আল্লাহর অস্তিত্ব সম্পর্কে জানতে পারি।",
        "(v) প্রাপ্য গরীবের হক।"
      ],
      "marks": 5,
      "answers": [
        "(ক) আমরা সৃষ্টিজগতের শৃঙ্খলা দেখে — (iv) মহান আল্লাহর অস্তিত্ব সম্পর্কে জানতে পারি।",
        "(খ) ইমান শব্দের অর্থ হল — (i) বিশ্বাস স্থাপন করা।",
        "(গ) জাকাত ধনীদের নিকট থেকে — (v) প্রাপ্য গরীবের হক।",
        "(ঘ) পরিষ্কার-পরিচ্ছন্ন থাকলে — (ii) মন ভালো থাকে।",
        "(ঙ) আরবি হরফগুলো — (iii) ডান দিক থেকে বাম দিকে পড়তে হয়।"
      ]
    },
    "shortQuestions": [
      {
        "id": "c3isl-s1",
        "chapterId": "c3-isl-ch1",
        "question": "পাঁচ ওয়াক্ত সালাতের নাম লেখো।",
        "answer": "১. ফজর, ২. যোহর, ৩. আসর, ৪. মাগরিব ও ৫. ইশা।",
        "marks": 3
      },
      {
        "id": "c3isl-s2",
        "chapterId": "c3-isl-ch1",
        "question": "প্রধান আসমানি কিতাব কয়টি?",
        "answer": "প্রধান আসমানি কিতাব ৪টি— তাওরাত, যাবুর, ইনজিল ও আল-কুরআন।",
        "marks": 3
      },
      {
        "id": "c3isl-s3",
        "chapterId": "c3-isl-ch2",
        "question": "কুরাইশরা হজরত মুহাম্মদ (স.)-কে আল-আমিন নামে কেন ডাকত?",
        "answer": "হজরত মুহাম্মদ (স.) সবসময় সত্য কথা বলতেন এবং কারো আমানতের খিয়ানত করতেন না বলে কুরাইশরা তাঁকে ‘আল-আমিন’ (বিশ্বাসী) বলে ডাকত।",
        "marks": 3
      },
      {
        "id": "c3isl-s4",
        "chapterId": "c3-isl-ch4",
        "question": "ধর্মীয় সম্প্রীতি কী?",
        "answer": "সকল ধর্মের মানুষের সাথে মিলেমিশে থাকা, কারো ক্ষতি না করা এবং একে অন্যকে সহযোগিতা করাকে ধর্মীয় সম্প্রীতি বলে।",
        "marks": 3
      },
      {
        "id": "c3isl-s5",
        "chapterId": "c3-isl-ch5",
        "question": "বৃক্ষরোপণ সম্পর্কে মহানবি (স.) কী নির্দেশ দিয়েছেন?",
        "answer": "মহানবি (স.) বৃক্ষরোপণের প্রতি উৎসাহ দিয়ে বলেছেন, কোনো মুসলমান বৃক্ষরোপণ বা শস্য উৎপাদন করলে তা থেকে মানুষ, পাখি বা পশু খেলে তা তার জন্য সদকা হিসেবে গণ্য হয়।",
        "marks": 3
      }
    ],
    "broadQuestions": [
      {
        "id": "c3isl-b1",
        "chapterId": "c3-isl-ch1",
        "question": "প্রধান চারটি আসমানি কিতাব কোন কোন নবির ওপর নাজিল হয় তাঁদের নাম লেখো।",
        "answer": "প্রধান চারটি আসমানি কিতাব যেসব নবি-রাসুলের ওপর নাজিল হয়েছে: ১. তাওরাত — হজরত মুসা (আ.), ২. যাবুর — হজরত দাউদ (আ.), ৩. ইনজিল — হজরত ঈসা (আ.) এবং ৪. আল-কুরআন — হজরত মুহাম্মদ (স.)।",
        "marks": 6
      },
      {
        "id": "c3isl-b2",
        "chapterId": "c3-isl-ch2",
        "question": "মহানবি (স.)-এর আদর্শ কীভাবে অনুসরণ করবে তার একটি তালিকা তৈরি করো।",
        "answer": "১. সবসময় সত্য কথা বলব ও কাউকে কথা দিলে তা রক্ষা করব। ২. বড়োদের সম্মান ও ছোটোদের স্নেহ করব। ৩. নিজের কাজ নিজে করব ও অসহায় মানুষের পাশে দাঁড়াব। ৪. কারো সাথে ঝগড়া-বিবাদ ও অহংকার করব না। ৫. পিতা-মাতা, শিক্ষক ও গুরুজনদের প্রতি শ্রদ্ধাশীল হব।",
        "marks": 6
      },
      {
        "id": "c3isl-b3",
        "chapterId": "c3-isl-ch5",
        "question": "প্রকৃতি ও পরিবেশের যত্ন সম্পর্কে ইসলামে কী বলা হয়েছে তা লেখো।",
        "answer": "প্রকৃতি, পরিবেশ ও জীবজগৎ মহান আল্লাহর সৃষ্টি এবং আমাদের বেঁচে থাকার জন্য অপরিহার্য। ইসলামে পরিবেশ পরিষ্কার-পরিচ্ছন্ন রাখতে, যেখানে-সেখানে ময়লা ও থুতু না ফেলতে, প্রাণীদের কষ্ট না দিতে এবং বেশি বেশি বৃক্ষরোপণ করতে নির্দেশ দেওয়া হয়েছে। মহানবি (স.) জীব ও প্রকৃতির প্রতি দয়া ও ভালোবাসা দেখানোর নির্দেশ দিয়েছেন।",
        "marks": 6
      }
    ]
  },
  "class-3-hindu": {
    "id": "c3-hin",
    "classId": "class-3",
    "subject": "হিন্দুধর্ম ও নৈতিক শিক্ষা",
    "mcq": [
      {
        "id": "c3hin-m1",
        "chapterId": "c3-hin-ch1",
        "question": "ঈশ্বরকে ইংরেজিতে কী বলা হয়?",
        "options": [
          "খোদা",
          "আল্লাহ",
          "গড",
          "ভগবান"
        ],
        "answer": "গড",
        "marks": 1
      },
      {
        "id": "c3hin-m2",
        "chapterId": "c3-hin-ch2",
        "question": "স্বামী প্রণবানন্দের পিতার নাম কী?",
        "options": [
          "বিষ্ণুচরণ",
          "চণ্ডীচরণ",
          "বিধুশর্মা",
          "শ্যামাচরণ"
        ],
        "answer": "বিষ্ণুচরণ",
        "marks": 1
      },
      {
        "id": "c3hin-m3",
        "chapterId": "c3-hin-ch3",
        "question": "কে বক রাক্ষসকে বধ করেন?",
        "options": [
          "যুধিষ্ঠির",
          "ভীম",
          "নকুল",
          "সহদেব"
        ],
        "answer": "ভীম",
        "marks": 1
      },
      {
        "id": "c3hin-m4",
        "chapterId": "c3-hin-ch4",
        "question": "বিদ্যার দেবী হলেন—",
        "options": [
          "দুর্গা",
          "লক্ষ্মী",
          "সরস্বতী",
          "কালী"
        ],
        "answer": "সরস্বতী",
        "marks": 1
      },
      {
        "id": "c3hin-m5",
        "chapterId": "c3-hin-ch5",
        "question": "আমাদের অক্সিজেনের উৎস কী?",
        "options": [
          "জল",
          "পর্বত",
          "ভূমি",
          "বৃক্ষ"
        ],
        "answer": "বৃক্ষ",
        "marks": 1
      }
    ],
    "fillInTheBlanks": [
      {
        "id": "c3hin-f1",
        "chapterId": "c3-hin-ch1",
        "sentence": "প্রার্থনা হলো ____ কাছে কিছু চাওয়া।",
        "answer": "ঈশ্বরের",
        "marks": 1
      },
      {
        "id": "c3hin-f2",
        "chapterId": "c3-hin-ch2",
        "sentence": "মানুষে মানুষে ____ না করা।",
        "answer": "ভেদাভেদ",
        "marks": 1
      },
      {
        "id": "c3hin-f3",
        "chapterId": "c3-hin-ch3",
        "sentence": "পরোপকারী ভীমের জন্য একটি ____ রক্ষা পেল।",
        "answer": "নগর",
        "marks": 1
      },
      {
        "id": "c3hin-f4",
        "chapterId": "c3-hin-ch4",
        "sentence": "শিবের গায়ের রং ____ মতো সাদা।",
        "answer": "তুষারের",
        "marks": 1
      },
      {
        "id": "c3hin-f5",
        "chapterId": "c3-hin-ch5",
        "sentence": "দেশকে ভালোবাসাই ____।",
        "answer": "দেশপ্রেম",
        "marks": 1
      }
    ],
    "trueFalse": [
      {
        "id": "c3hin-tf1",
        "chapterId": "c3-hin-ch1",
        "statement": "ঈশ্বরের সৃষ্টির মধ্যে জীবকে ভালোবাসা উচিত।",
        "isTrue": true,
        "answer": "শুদ্ধ",
        "marks": 1
      },
      {
        "id": "c3hin-tf2",
        "chapterId": "c3-hin-ch2",
        "statement": "স্বামী প্রণবানন্দ ভারত সেবাশ্রম সংঘ প্রতিষ্ঠা করেন।",
        "isTrue": true,
        "answer": "শুদ্ধ",
        "marks": 1
      },
      {
        "id": "c3hin-tf3",
        "chapterId": "c3-hin-ch3",
        "statement": "শুভকে বিদ্যালয়ের সবাই পাগল বলে দূরে সরিয়ে রেখেছিল।",
        "isTrue": false,
        "answer": "অশুদ্ধ (সঠিক: শুভকে সবাই সহযোগিতা করেছিল এবং ভালোবেসে কাছে টেনে নিয়েছিল।)",
        "marks": 1
      },
      {
        "id": "c3hin-tf4",
        "chapterId": "c3-hin-ch4",
        "statement": "খ্রিষ্ট ধর্মাবলম্বীরা প্রতিবছর ২৫ ডিসেম্বর যিশুর জন্মদিনকে বড়োদিন হিসেবে পালন করে।",
        "isTrue": true,
        "answer": "শুদ্ধ",
        "marks": 1
      },
      {
        "id": "c3hin-tf5",
        "chapterId": "c3-hin-ch5",
        "statement": "অকারণে জীবহত্যা করা উচিত নয় কারণ সকল জীবে ঈশ্বর বিরাজ করেন।",
        "isTrue": true,
        "answer": "শুদ্ধ",
        "marks": 1
      }
    ],
    "matching": {
      "chapterId": "c3-hin-ch1",
      "left": [
        "(ক) আমাদের মাথার উপরে রয়েছে সুনীল",
        "(খ) আমাদের মাঝে ঈশ্বর",
        "(গ) পৃথিবীর সবকিছু নির্দিষ্ট নিয়মে",
        "(ঘ) হিন্দুধর্মে স্রষ্টাকে নানা",
        "(ঙ) জীবে প্রেম করে যেই জন"
      ],
      "right": [
        "(i) বিরাজ করছেন।",
        "(ii) চলে।",
        "(iii) নামে ডাকা হয়।",
        "(iv) সেই জন সেবিছে ঈশ্বর।",
        "(v) আকাশ।"
      ],
      "marks": 5,
      "answers": [
        "(ক) আমাদের মাথার উপরে রয়েছে সুনীল — (v) আকাশ।",
        "(খ) আমাদের মাঝে ঈশ্বর — (i) বিরাজ করছেন।",
        "(গ) পৃথিবীর সবকিছু নির্দিষ্ট নিয়মে — (ii) চলে।",
        "(ঘ) হিন্দুধর্মে স্রষ্টাকে নানা — (iii) নামে ডাকা হয়।",
        "(ঙ) জীবে প্রেম করে যেই জন — (iv) সেই জন সেবিছে ঈশ্বর।"
      ]
    },
    "shortQuestions": [
      {
        "id": "c3hin-s1",
        "chapterId": "c3-hin-ch1",
        "question": "উপাসনা কী?",
        "answer": "উপাসনা অর্থ ঈশ্বরকে স্মরণ করা, একমনে তাঁকে ডাকা এবং স্তব-স্তুতি, পূজা, ধ্যান ও জপের মাধ্যমে তাঁর আরাধনা করা।",
        "marks": 3
      },
      {
        "id": "c3hin-s2",
        "chapterId": "c3-hin-ch2",
        "question": "মা আনন্দময়ীর পিতার নাম কী?",
        "answer": "মা আনন্দময়ীর পিতার নাম বিপিনবিহারী ভট্টাচার্য।",
        "marks": 3
      },
      {
        "id": "c3hin-s3",
        "chapterId": "c3-hin-ch3",
        "question": "ভীম কেমন ছিলেন?",
        "answer": "ভীম ছিলেন পঞ্চপাণ্ডবের দ্বিতীয় ভাই, প্রবল শক্তির অধিকারী, মহাবীর ও অত্যন্ত পরোপকারী যোদ্ধা।",
        "marks": 3
      },
      {
        "id": "c3hin-s4",
        "chapterId": "c3-hin-ch4",
        "question": "রামায়ণ থেকে আমরা কী নৈতিক শিক্ষা পাই?",
        "answer": "পিতা-মাতাকে শ্রদ্ধা করা, বড়ো ভাইকে সম্মান ও প্রতিজ্ঞা রক্ষা করা, অধর্মের বিনাশ করা এবং যোগ্য শাসকের ন্যায় প্রজাদের মঙ্গল চিন্তা করা।",
        "marks": 3
      },
      {
        "id": "c3hin-s5",
        "chapterId": "c3-hin-ch5",
        "question": "জন্মভূমি কাকে বলে?",
        "answer": "যেখানে মানুষ জন্ম নেয়, বেড়ে ওঠে ও বসবাস করে—সেই দেশকে সেই মানুষের জন্মভূমি বলে।",
        "marks": 3
      }
    ],
    "broadQuestions": [
      {
        "id": "c3hin-b1",
        "chapterId": "c3-hin-ch1",
        "question": "কীভাবে উপাসনা করতে হয়?",
        "answer": "প্রতিদিন সকাল, দুপুর ও সন্ধ্যায় বা যেকোনো সময় পরিষ্কার হয়ে উত্তর বা পূর্ব দিকে মুখ করে পদ্মাসন বা সুখাসনে সোজা হয়ে বসে একাগ্রচিত্তে ভক্তিসহকারে ঈশ্বরের নামগান, স্তব-স্তুতি, পূজা, ধ্যান ও জপের মাধ্যমে উপাসনা করতে হয় এবং সকলের মঙ্গল কামনা করতে হয়।",
        "marks": 6
      },
      {
        "id": "c3hin-b2",
        "chapterId": "c3-hin-ch3",
        "question": "‘মানুষের প্রধান গুণ মানবিকতা’—ব্যাখ্যা করো।",
        "answer": "সমাজে সুষ্ঠুভাবে বাস করার জন্য যেসব নৈতিক ও মানবিক গুণ (যেমন— ভালোবাসা, সত্যবাদিতা, সহমর্মিতা, শ্রদ্ধাবোধ, উদারতা ও পরোপকার) থাকা প্রয়োজন, সেগুলোর সমন্বয়েই মানুষের মানবিকতা গড়ে ওঠে। মানবিক গুণাবলির মাধ্যমেই মানুষ ভালো-মন্দ ও ন্যায়-অন্যায়ের বিচার করে সৎপথে চলে ও পরের উপকার করে।",
        "marks": 6
      },
      {
        "id": "c3hin-b3",
        "chapterId": "c3-hin-ch5",
        "question": "প্রকৃতির ওপর আমাদের নির্ভর করতে হয় কেন?",
        "answer": "আমরা প্রকৃতির বাতাস থেকে শ্বাস-প্রশ্বাসের অক্সিজেন নিই, নদী ও জলাশয় থেকে জল পাই, মাটিতে উৎপন্ন ফসল খাই, গাছপালা থেকে কাঠ ও ফলমূল পাই এবং বিভিন্ন পশুপাখি থেকে দুধ, ডিম ও খাদ্য পাই। তাই বেঁচে থাকার মৌলিক উপাদানের জন্য আমরা প্রকৃতির ওপর সম্পূর্ণ নির্ভরশীল।",
        "marks": 6
      }
    ]
  },
  "class-3-buddhist": {
    "id": "c3-bud",
    "classId": "class-3",
    "subject": "বৌদ্ধধর্ম ও নৈতিক শিক্ষা",
    "mcq": [
      {
        "id": "c3bud-m1",
        "chapterId": "c3-bud-ch1",
        "question": "সিদ্ধার্থ গৌতম কত বছর বয়সে বুদ্ধত্ব লাভ করেন?",
        "options": [
          "২৫ বছর",
          "৩০ বছর",
          "৩৫ বছর",
          "৪০ বছর"
        ],
        "answer": "৩৫ বছর",
        "marks": 1
      },
      {
        "id": "c3bud-m2",
        "chapterId": "c3-bud-ch2",
        "question": "সূত্র পিটক কয়টি নিকায়ে বিভক্ত?",
        "options": [
          "৪টি",
          "৫টি",
          "৬টি",
          "৭টি"
        ],
        "answer": "৫টি",
        "marks": 1
      },
      {
        "id": "c3bud-m3",
        "chapterId": "c3-bud-ch4",
        "question": "শীল স্বর্গ লাভের—",
        "options": [
          "সোপান বা সিঁড়ি",
          "রাস্তা",
          "সেতু",
          "উপায়"
        ],
        "answer": "সোপান বা সিঁড়ি",
        "marks": 1
      },
      {
        "id": "c3bud-m4",
        "chapterId": "c3-bud-ch7",
        "question": "ফানুস উড়ানো হয়—",
        "options": [
          "প্রবারণা পূর্ণিমায়",
          "বৈশাখী পূর্ণিমায়",
          "কার্তিকী পূর্ণিমায়",
          "ফাল্গুনী পূর্ণিমায়"
        ],
        "answer": "প্রবারণা পূর্ণিমায়",
        "marks": 1
      },
      {
        "id": "c3bud-m5",
        "chapterId": "c3-bud-ch9",
        "question": "“ভোগে নয়, ত্যাগেই সুখ”—কোন জাতকের উপদেশ?",
        "options": [
          "সুখ বিহারী জাতক",
          "নক্ষত্র জাতক",
          "বক জাতক",
          "সিংহচর্ম জাতক"
        ],
        "answer": "সুখ বিহারী জাতক",
        "marks": 1
      }
    ],
    "fillInTheBlanks": [
      {
        "id": "c3bud-f1",
        "chapterId": "c3-bud-ch1",
        "sentence": "সিদ্ধার্থের প্রিয় ঘোড়ার নাম ছিল ____।",
        "answer": "কন্থক",
        "marks": 1
      },
      {
        "id": "c3bud-f2",
        "chapterId": "c3-bud-ch2",
        "sentence": "বুদ্ধের ধর্মোপদেশ ____ ভাগে বিভক্ত করে সংরক্ষণ করা হয়েছে।",
        "answer": "তিন",
        "marks": 1
      },
      {
        "id": "c3bud-f3",
        "chapterId": "c3-bud-ch4",
        "sentence": "অষ্টশীলকে ____ বলা হয়।",
        "answer": "উপোসথ শীল",
        "marks": 1
      },
      {
        "id": "c3bud-f4",
        "chapterId": "c3-bud-ch6",
        "sentence": "সীবলী বুদ্ধের অগ্রশ্রাবক ____ নিকট প্রব্রজ্যা গ্রহণ করেন।",
        "answer": "সারিপুত্র থের'র",
        "marks": 1
      },
      {
        "id": "c3bud-f5",
        "chapterId": "c3-bud-ch8",
        "sentence": "মহাপ্রজাপতি গৌতমী ও মহাউপাসিকা বিশাখা শ্রাবস্তীতে ____ বিহার নির্মাণ করেন।",
        "answer": "পূর্বারাম",
        "marks": 1
      }
    ],
    "trueFalse": [
      {
        "id": "c3bud-tf1",
        "chapterId": "c3-bud-ch1",
        "statement": "রাজা বিম্বিসার সিদ্ধার্থ গৌতমকে রাজসিংহাসন গ্রহণের জন্য অনুরোধ করলেন।",
        "isTrue": true,
        "answer": "শুদ্ধ",
        "marks": 1
      },
      {
        "id": "c3bud-tf2",
        "chapterId": "c3-bud-ch3",
        "statement": "সপ্তমহাস্থান বন্দনায় বুদ্ধের মূর্তি বিজড়িত সাতটি মহাস্থানের প্রতি শ্রদ্ধা নিবেদন করা হয়।",
        "isTrue": false,
        "answer": "অশুদ্ধ (সঠিক: বুদ্ধের স্মৃতি বিজড়িত সাতটি মহাস্থানের প্রতি শ্রদ্ধা নিবেদন করা হয়।)",
        "marks": 1
      },
      {
        "id": "c3bud-tf3",
        "chapterId": "c3-bud-ch5",
        "statement": "সংঘদানের পুণ্যরাশি একদিন ক্ষয় হয়ে যাবে।",
        "isTrue": false,
        "answer": "অশুদ্ধ (সঠিক: সংঘদানের সুফল বা পুণ্যরাশি কখনো ক্ষয় হয় না।)",
        "marks": 1
      },
      {
        "id": "c3bud-tf4",
        "chapterId": "c3-bud-ch6",
        "statement": "সুজাতা এক কন্যা সন্তান লাভ করেছিলেন।",
        "isTrue": false,
        "answer": "অশুদ্ধ (সঠিক: সুজাতা এক পুত্র সন্তান লাভ করেছিলেন।)",
        "marks": 1
      },
      {
        "id": "c3bud-tf5",
        "chapterId": "c3-bud-ch9",
        "statement": "পাখিরাও পরম আদরে সন্তান লালন পালন করেন।",
        "isTrue": true,
        "answer": "শুদ্ধ",
        "marks": 1
      }
    ],
    "matching": {
      "chapterId": "c3-bud-ch1",
      "left": [
        "(ক) চারি নিমিত্ত দর্শন করে সিদ্ধার্থ",
        "(খ) সিদ্ধার্থ ধ্যানে নিমগ্ন হলেন",
        "(গ) দ্বিতীয় দিন দেখলেন এক",
        "(ঘ) সিদ্ধার্থ গৌতম গৃহত্যাগ করলে",
        "(ঙ) ধনী, গরিব, রাজা, প্রজা, নারী, পুরুষ সকলে"
      ],
      "right": [
        "(i) নানাভাবে দুঃখ ভোগ করে।",
        "(ii) গৃহত্যাগের সিদ্ধান্ত গ্রহণ করেন।",
        "(iii) নিগ্রোধবৃক্ষের তলে।",
        "(iv) রোগগ্রস্ত লোক দুঃখে বিলাপ করছে।",
        "(v) জগৎপূজ্য বুদ্ধ হবেন।"
      ],
      "marks": 5,
      "answers": [
        "(ক) চারি নিমিত্ত দর্শন করে সিদ্ধার্থ — (ii) গৃহত্যাগের সিদ্ধান্ত গ্রহণ করেন।",
        "(খ) সিদ্ধার্থ ধ্যানে নিমগ্ন হলেন — (iii) নিগ্রোধবৃক্ষের তলে।",
        "(গ) দ্বিতীয় দিন দেখলেন এক — (iv) রোগগ্রস্ত লোক দুঃখে বিলাপ করছে।",
        "(ঘ) সিদ্ধার্থ গৌতম গৃহত্যাগ করলে — (v) জগৎপূজ্য বুদ্ধ হবেন।",
        "(ঙ) ধনী, গরিব, রাজা, প্রজা, নারী, পুরুষ সকলে — (i) নানাভাবে দুঃখ ভোগ করে।"
      ]
    },
    "shortQuestions": [
      {
        "id": "c3bud-s1",
        "chapterId": "c3-bud-ch1",
        "question": "পঞ্চবর্গীয় শিষ্যদের নাম লেখো।",
        "answer": "কৌণ্ডিন্য, বপ্প, ভদ্দিয়, মহানাম ও অশ্বজিৎ—এই পাঁচজনকে পঞ্চবর্গীয় শিষ্য বলে।",
        "marks": 3
      },
      {
        "id": "c3bud-s2",
        "chapterId": "c3-bud-ch2",
        "question": "ত্রিপিটক কাকে বলে?",
        "answer": "গৌতম বুদ্ধ সুদীর্ঘ পঁয়তাল্লিশ বছর ধরে যেসব ধর্মোপদেশ দান করেছেন, তা সূত্র পিটক, বিনয় পিটক ও অভিধর্ম পিটক—এই তিনটি ভাগে সংরক্ষিত আছে; এ তিনটি পিটককে একত্রে ত্রিপিটক বলে।",
        "marks": 3
      },
      {
        "id": "c3bud-s3",
        "chapterId": "c3-bud-ch4",
        "question": "শীল বলতে কী বোঝ?",
        "answer": "'শীল' শব্দের অর্থ চরিত্র, স্বভাব, নিয়ম-নীতি, শৃঙ্খলা ও সংযম; অর্থাৎ কায়িক, বাচনিক ও মানসিক সংযমকেই শীল বলা হয়।",
        "marks": 3
      },
      {
        "id": "c3bud-s4",
        "chapterId": "c3-bud-ch6",
        "question": "সীবলী থেরকে লাভীশ্রেষ্ঠ বলা হয় কেন?",
        "answer": "অতীত জন্মের অসংখ্য কুশলকর্ম ও পুণ্যের ফলে ভিক্ষুসংঘে সীবলী থের যা চাইতেন তা-ই লাভ করতেন এবং তাঁর কারণে ভিক্ষুসংঘেরও লাভ-সৎকার বেড়ে যেত; তাই তিনি 'লাভীশ্রেষ্ঠ' নামে পরিচিত।",
        "marks": 3
      },
      {
        "id": "c3bud-s5",
        "chapterId": "c3-bud-ch8",
        "question": "কয়েকটি গুরুত্বপূর্ণ বৌদ্ধ তীর্থস্থানের নাম লেখো।",
        "answer": "লুম্বিনী, বুদ্ধগয়া, সারনাথ, কুশীনগর, কপিলাবস্তু, রাজগৃহ, শ্রাবস্তী ও বৈশালী।",
        "marks": 3
      }
    ],
    "broadQuestions": [
      {
        "id": "c3bud-b1",
        "chapterId": "c3-bud-ch1",
        "question": "সিদ্ধার্থ গৌতম কী কী নিমিত্ত দর্শন করেছিলেন তা বর্ণনা করো।",
        "answer": "রথচালক ছন্দককে নিয়ে নগর ভ্রমণের সময় সিদ্ধার্থ চার দিনে চারটি নিমিত্ত দর্শন করেন: ১. প্রথম দিন একজন জরাগ্রস্ত বৃদ্ধ লাঠিতে ভর দিয়ে অতি কষ্টে চলছেন, ২. দ্বিতীয় দিন একজন রোগগ্রস্ত লোক দুঃখে বিলাপ করছে, ৩. তৃতীয় দিন একটি মৃতদেহ লোকজন কাঁদতে কাঁদতে শ্মশানে নিয়ে যাচ্ছে এবং ৪. চতুর্থ দিন প্রশান্ত ও ভাবনাহীন গেরুয়া বসনধারী এক তরুণ সন্ন্যাসী।",
        "marks": 6
      },
      {
        "id": "c3bud-b2",
        "chapterId": "c3-bud-ch4",
        "question": "পঞ্চশীল বাংলায় লেখো।",
        "answer": "১. আমি প্রাণিহত্যা থেকে বিরত থাকব, এ শিক্ষাপদ গ্রহণ করছি। ২. আমি অদত্তবস্তু গ্রহণ থেকে বিরত থাকব, এ শিক্ষাপদ গ্রহণ করছি। ৩. আমি ব্যভিচার থেকে বিরত থাকব, এ শিক্ষাপদ গ্রহণ করছি। ৪. আমি মিথ্যাকথা বলা থেকে বিরত থাকব, এ শিক্ষাপদ গ্রহণ করছি। ৫. আমি সুরা এবং মাদকদ্রব্য গ্রহণ থেকে বিরত থাকব, এ শিক্ষাপদ গ্রহণ করছি।",
        "marks": 6
      },
      {
        "id": "c3bud-b3",
        "chapterId": "c3-bud-ch9",
        "question": "মিত্র চেনার ৩টি এবং অমিত্র চেনার ৩টি লক্ষণ লেখো।",
        "answer": "মিত্রের ৩টি লক্ষণ: ১. যিনি আপনার লাভ বা সাফল্যে আনন্দিত হন, ২. যিনি আপনার সুখে সুখী হন এবং ৩. যিনি আপনার নিন্দা শুনলে প্রতিবাদ করেন। অমিত্রের ৩টি লক্ষণ: ১. আপনাকে দেখলে যার মুখে হাসি থাকে না বা চোখ ফিরিয়ে নেয়, ২. আপনার প্রশংসা শুনলে যিনি সুখী হন না এবং ৩. যিনি আপনার লাভ ও সফলতায় ঈর্ষা করেন।",
        "marks": 6
      }
    ]
  },
  "class-3-christian": {
    "id": "c3-chr",
    "classId": "class-3",
    "subject": "খ্রিষ্টধর্ম ও নৈতিক শিক্ষা",
    "mcq": [
      {
        "id": "c3chr-st-m1",
        "chapterId": "c3-chr-ch1",
        "question": "ঈশ্বরের নির্দেশে কে সিনাই পর্বতের উপরে গেলেন?",
        "options": [
          "অব্রাহাম",
          "মোশী",
          "ইসয়াক",
          "যাকোব"
        ],
        "answer": "মোশী",
        "marks": 1
      },
      {
        "id": "c3chr-st-m2",
        "chapterId": "c3-chr-ch2",
        "question": "যীশু কতজনকে তাঁর কাজের জন্য বেছে নিয়েছিলেন?",
        "options": [
          "১২ জন",
          "১৪ জন",
          "১৬ জন",
          "১৮ জন"
        ],
        "answer": "১২ জন",
        "marks": 1
      },
      {
        "id": "c3chr-st-m3",
        "chapterId": "c3-chr-ch3",
        "question": "‘দয়ালু শমরীয়’ গল্পে কে সত্যিকারের পরোপকারী?",
        "options": [
          "পুরোহিত",
          "লেবীয়",
          "শমরীয় লোকটি",
          "পান্থশালার মালিক"
        ],
        "answer": "শমরীয় লোকটি",
        "marks": 1
      },
      {
        "id": "c3chr-st-m4",
        "chapterId": "c3-chr-ch4",
        "question": "মোশি ঈশ্বরের অভিমুখে কীভাবে প্রার্থনা করেছেন?",
        "options": [
          "হাঁটু পেতে",
          "উপুড় হয়ে",
          "হাত তুলে",
          "চোখ বন্ধ করে"
        ],
        "answer": "হাত তুলে",
        "marks": 1
      },
      {
        "id": "c3chr-st-m5",
        "chapterId": "c3-chr-ch5",
        "question": "ঈশ্বর প্রথমে মানুষ সৃষ্টি করে তার কী নাম দিলেন?",
        "options": [
          "হবা",
          "আদম",
          "সারা",
          "অব্রাহাম"
        ],
        "answer": "আদম",
        "marks": 1
      }
    ],
    "fillInTheBlanks": [
      {
        "id": "c3chr-st-f1",
        "chapterId": "c3-chr-ch1",
        "sentence": "অযথা ____ নাম নেবো না।",
        "answer": "ঈশ্বরের",
        "marks": 1
      },
      {
        "id": "c3chr-st-f2",
        "chapterId": "c3-chr-ch2",
        "sentence": "যীশুর সময়ে সিমোনের শাশুড়ি প্রবল ____ ভুগছিলেন।",
        "answer": "জ্বরে",
        "marks": 1
      },
      {
        "id": "c3chr-st-f3",
        "chapterId": "c3-chr-ch3",
        "sentence": "সাধু যোসেফ বেথলেহেম ও নাসারতের পবিত্র পরিবারের একজন ____ কর্মী ছিলেন।",
        "answer": "ধর্মভীরু ও নীরব",
        "marks": 1
      },
      {
        "id": "c3chr-st-f4",
        "chapterId": "c3-chr-ch4",
        "sentence": "প্রার্থনা হলো ঈশ্বরের সাথে ____ ও আত্মিক সম্পর্ক স্থাপন।",
        "answer": "যোগাযোগ",
        "marks": 1
      },
      {
        "id": "c3chr-st-f5",
        "chapterId": "c3-chr-ch5",
        "sentence": "ঈশ্বরের সৃষ্টি জীববৈচিত্র্য নষ্ট করার অপরাধে মানুষ ____ অপরাধী।",
        "answer": "পাপের",
        "marks": 1
      }
    ],
    "trueFalse": [
      {
        "id": "c3chr-st-tf1",
        "chapterId": "c3-chr-ch1",
        "statement": "ঈশ্বর দশটি আজ্ঞা দিয়েছেন।",
        "isTrue": true,
        "answer": "শুদ্ধ",
        "marks": 1
      },
      {
        "id": "c3chr-st-tf2",
        "chapterId": "c3-chr-ch2",
        "statement": "যীশু লাসারকে মোটেই ভালোবাসতেন না।",
        "isTrue": false,
        "answer": "অশুদ্ধ (সঠিক: যীশু লাসার ও তাঁর বোনদের খুব ভালোবাসতেন।)",
        "marks": 1
      },
      {
        "id": "c3chr-st-tf3",
        "chapterId": "c3-chr-ch3",
        "statement": "যীশু খ্রীষ্ট সব মানুষকে এড়িয়ে চলতেন।",
        "isTrue": false,
        "answer": "অশুদ্ধ (সঠিক: যীশু খ্রীষ্ট সব মানুষকে ভালোবাসতেন এবং সেবা করতেন।)",
        "marks": 1
      },
      {
        "id": "c3chr-st-tf4",
        "chapterId": "c3-chr-ch4",
        "statement": "বাংলাদেশে প্রধানত চারটি ধর্মের মানুষ একত্রে বসবাস করে।",
        "isTrue": true,
        "answer": "শুদ্ধ",
        "marks": 1
      },
      {
        "id": "c3chr-st-tf5",
        "chapterId": "c3-chr-ch5",
        "statement": "আদিকালে ঈশ্বর আকাশ ও পৃথিবী সৃষ্টি করেননি।",
        "isTrue": false,
        "answer": "অশুদ্ধ (সঠিক: আদিকালে ঈশ্বর আকাশ ও পৃথিবী সৃষ্টি করলেন।)",
        "marks": 1
      }
    ],
    "matching": {
      "chapterId": "c3-chr-ch1",
      "left": [
        "(ক) তুমি আপন প্রভু",
        "(খ) ঈশ্বরের নাম অনর্থক",
        "(গ) প্রতিমা পূজা",
        "(ঘ) পিতামাতাকে",
        "(ঙ) দশ আজ্ঞা দেওয়া হলো"
      ],
      "right": [
        "(i) মোশীর কাছে।",
        "(ii) করবো না।",
        "(iii) ঈশ্বরের সেবা করবে।",
        "(iv) নিবেনা।",
        "(v) সম্মান করবো।"
      ],
      "marks": 5,
      "answers": [
        "(ক) তুমি আপন প্রভু — (iii) ঈশ্বরের সেবা করবে।",
        "(খ) ঈশ্বরের নাম অনর্থক — (iv) নিবেনা।",
        "(গ) প্রতিমা পূজা — (ii) করবো না।",
        "(ঘ) পিতামাতাকে — (v) সম্মান করবো।",
        "(ঙ) দশ আজ্ঞা দেওয়া হলো — (i) মোশীর কাছে।"
      ]
    },
    "shortQuestions": [
      {
        "id": "c3chr-st-s1",
        "chapterId": "c3-chr-ch1",
        "question": "বিশ্রামবার সম্পর্কে ঈশ্বরের নির্দেশ কী?",
        "answer": "রবিবার অর্থাৎ বিশ্রামবারে কোনো কাজ না করে শুদ্ধভাবে উপাসনা, প্রার্থনা ও দয়ার কাজের মাধ্যমে তা পালন করতে হবে।",
        "marks": 3
      },
      {
        "id": "c3chr-st-s2",
        "chapterId": "c3-chr-ch2",
        "question": "অন্ধলোকটি সুস্থ হবার পর কী করলেন?",
        "answer": "দৃষ্টিশক্তি ফিরে পেয়ে অন্ধ বরতীময় ঈশ্বরের বন্দনা করতে করতে যীশুর পিছনে পিছনে চলতে শুরু করলেন।",
        "marks": 3
      },
      {
        "id": "c3chr-st-s3",
        "chapterId": "c3-chr-ch3",
        "question": "তাঁর ভাইয়েরা যোসেফকে কয়টি রৌপ্য মুদ্রায় বিক্রি করে দিলো?",
        "answer": "তাঁর ভাইয়েরা যোসেফকে বণিকদের কাছে ২০টি রৌপ্য মুদ্রায় বিক্রি করে দিয়েছিল।",
        "marks": 3
      },
      {
        "id": "c3chr-st-s4",
        "chapterId": "c3-chr-ch4",
        "question": "প্রভুর প্রার্থনা কে শিখিয়েছেন?",
        "answer": "প্রভু যীশু খ্রীষ্ট স্বয়ং তাঁর শিষ্যদের 'প্রভুর প্রার্থনা' শিখিয়েছেন।",
        "marks": 3
      },
      {
        "id": "c3chr-st-s5",
        "chapterId": "c3-chr-ch5",
        "question": "বন নিধনের ফল কী?",
        "answer": "বন নিধনের ফলে বাতাসে কার্বন ডাই-অক্সাইড বেড়ে বায়ুদূষণ, বৈশ্বিক উষ্ণতা, অনাবৃষ্টি, অতিবৃষ্টি ও পরিবেশের বিপর্যয় ঘটে।",
        "marks": 3
      }
    ],
    "broadQuestions": [
      {
        "id": "c3chr-st-b1",
        "chapterId": "c3-chr-ch1",
        "question": "ঈশ্বরকে পূজা ও সেবা করার বিষয়ে কোন আজ্ঞায়, কীভাবে গুরুত্ব দেওয়া হয়েছে?",
        "answer": "দশ আজ্ঞার প্রথম আজ্ঞায় বলা হয়েছে, 'তুমি আপন প্রভু ঈশ্বরকে পূজা (মান্য) করবে ও কেবল তাঁরই সেবা করবে। প্রতিমা পূজা করবে না।' ঈশ্বর অদ্বিতীয় ও সর্বশক্তিমান বলে একমাত্র তাঁর প্রতি সম্পূর্ণ বিশ্বাস ও শ্রদ্ধা নিবেদন করতে হবে এবং শয়তানের প্রলোভন ও মূর্তিপূজা থেকে বিরত থাকতে হবে।",
        "marks": 6
      },
      {
        "id": "c3chr-st-b2",
        "chapterId": "c3-chr-ch2",
        "question": "পর্বতের উপর প্রদত্ত যীশুর গুরুত্বপূর্ণ শিক্ষাগুলো কী এবং কীভাবে জীবনে বাস্তবায়ন করবে?",
        "answer": "যীশু শিখিয়েছেন—অন্তরে দীন, দুঃখ-শোকে কাতর, বিনয়ী, ধার্মিকতার পিপাসু, দয়ালু, অন্তরে পবিত্র, শান্তিস্থাপক ও ধর্মনিষ্ঠ নির্যাতিতরাই ধন্য ও প্রকৃতপক্ষে সুখী। জীবনে আমি নম্র ও দয়ালু হব, প্রতিবেশীর সাথে শান্তি বজায় রাখব, পিতা-মাতার বাধ্য থাকব এবং সর্বদা ঈশ্বরের ওপর নির্ভর করব।",
        "marks": 6
      },
      {
        "id": "c3chr-st-b3",
        "chapterId": "c3-chr-ch5",
        "question": "পোপ ফ্রান্সিস পরিবেশ রক্ষায় কী নির্দেশ দিয়েছেন এবং আমরা কীভাবে প্রকৃতির যত্ন নিতে পারি?",
        "answer": "ক্যাথলিক মণ্ডলীর প্রধান পোপ ফ্রান্সিস তাঁর 'তোমার প্রশংসা হোক' নামক সর্বজনীন পত্রে পৃথিবীর সব মানুষ ও প্রকৃতিকে পরস্পর সম্পর্কযুক্ত বলেছেন এবং পরিবেশ সংকট মোকাবিলায় মন পরিবর্তনের আহ্বান জানিয়েছেন। আমরা ব্যক্তিগত ও আশপাশ পরিষ্কার রেখে, গাছ লাগিয়ে, পানি-বিদ্যুতের অপচয় রোধ করে, প্লাস্টিক বর্জন করে ও অযথা পশুপাখি হত্যা না করে প্রকৃতির যত্ন নিতে পারি।",
        "marks": 6
      }
    ]
  },
  "class-5-islamic": {
    "id": "c5-isl",
    "classId": "class-5",
    "subject": "ইসলাম ও নৈতিক শিক্ষা",
    "mcq": [
      {
        "id": "c5isl-m1",
        "chapterId": "c5-isl-ch1",
        "question": "সালাতের ওয়াজিব কয়টি?",
        "options": [
          "১২টি",
          "১৩টি",
          "১৪টি",
          "১৫টি"
        ],
        "answer": "১৪টি",
        "marks": 1
      },
      {
        "id": "c5isl-m2",
        "chapterId": "c5-isl-ch2",
        "question": "মহানবি (স.) কত খ্রিষ্টাব্দে মদিনায় হিজরত করেন?",
        "options": [
          "৬২২ খ্রিষ্টাব্দে",
          "৬২৩ খ্রিষ্টাব্দে",
          "৬২৪ খ্রিষ্টাব্দে",
          "৬২৫ খ্রিষ্টাব্দে"
        ],
        "answer": "৬২২ খ্রিষ্টাব্দে",
        "marks": 1
      },
      {
        "id": "c5isl-m3",
        "chapterId": "c5-isl-ch3",
        "question": "দেশপ্রেমে উদ্বুদ্ধ হয়ে আমরা কোন কাজটি করব?",
        "options": [
          "দেশের আইন-শৃঙ্খলা মেনে চলব",
          "দেশের মানুষের দোষ-ত্রুটি খুঁজব",
          "দেশের ব্যর্থতাকে উপেক্ষা করব",
          "দেশের অকল্যাণ মেনে নেব"
        ],
        "answer": "দেশের আইন-শৃঙ্খলা মেনে চলব",
        "marks": 1
      },
      {
        "id": "c5isl-m4",
        "chapterId": "c5-isl-ch4",
        "question": "ধর্মীয় সম্প্রীতির অর্থ কী?",
        "options": [
          "বিভিন্ন ধর্মের মানুষের মিলেমিশে না থাকা",
          "ভিন্ন ধর্মের মানুষদের প্রতি অবজ্ঞা প্রদর্শন",
          "বিভিন্ন ধর্মাবলম্বীদের মধ্যে শান্তিপূর্ণ সহাবস্থান",
          "কেবল মুসলমানদের মধ্যে সম্প্রীতি বজায় রাখা"
        ],
        "answer": "বিভিন্ন ধর্মাবলম্বীদের মধ্যে শান্তিপূর্ণ সহাবস্থান",
        "marks": 1
      },
      {
        "id": "c5isl-m5",
        "chapterId": "c5-isl-ch5",
        "question": "মহান আল্লাহর কোন সৃষ্টি থেকে আমরা অক্সিজেন পাই?",
        "options": [
          "গাছপালা",
          "পশু-পাখি",
          "পাহাড়-পর্বত",
          "নদ-নদী"
        ],
        "answer": "গাছপালা",
        "marks": 1
      }
    ],
    "fillInTheBlanks": [
      {
        "id": "c5isl-f1",
        "chapterId": "c5-isl-ch1",
        "sentence": "এক ও অদ্বিতীয় আল্লাহর আদেশেই সৃষ্টিজগৎ ____ চলে।",
        "answer": "সুশৃঙ্খলভাবে",
        "marks": 1
      },
      {
        "id": "c5isl-f2",
        "chapterId": "c5-isl-ch2",
        "sentence": "হজরত উসমান (রা.) ছিলেন খুলাফায়ে রাশেদিনের ____ খলিফা।",
        "answer": "তৃতীয়",
        "marks": 1
      },
      {
        "id": "c5isl-f3",
        "chapterId": "c5-isl-ch3",
        "sentence": "আত্মত্যাগ আমাদের ____ ও সামাজিক দায়িত্ববোধ জাগ্রত করে।",
        "answer": "নৈতিক",
        "marks": 1
      },
      {
        "id": "c5isl-f4",
        "chapterId": "c5-isl-ch4",
        "sentence": "মদিনা সনদ অনুযায়ী মুসলিম ও অমুসলিমরা এক ____ হিসেবে বিবেচিত হয়েছিল।",
        "answer": "জাতিগোষ্ঠী",
        "marks": 1
      },
      {
        "id": "c5isl-f5",
        "chapterId": "c5-isl-ch5",
        "sentence": "পরিবেশ দূষণ রোধে জীববৈচিত্র্যের ____ বজায় রাখা আবশ্যক।",
        "answer": "ভারসাম্য",
        "marks": 1
      }
    ],
    "trueFalse": [
      {
        "id": "c5isl-tf1",
        "chapterId": "c5-isl-ch1",
        "statement": "সালাতে প্রত্যেক রাকাতে সূরা ফাতিহা পাঠ করা ওয়াজিব।",
        "isTrue": true,
        "answer": "শুদ্ধ",
        "marks": 1
      },
      {
        "id": "c5isl-tf2",
        "chapterId": "c5-isl-ch2",
        "statement": "‘আল-আমিন’ ছিল হজরত ঈসা (আ.)-এর উপাধি।",
        "isTrue": false,
        "answer": "অশুদ্ধ (সঠিক: ‘আল-আমিন’ ছিল মহানবি হজরত মুহাম্মদ (স.)-এর উপাধি।)",
        "marks": 1
      },
      {
        "id": "c5isl-tf3",
        "chapterId": "c5-isl-ch3",
        "statement": "মানুষ হিসেবে সবাই সমানভাবে সম্মানীয় নয়।",
        "isTrue": false,
        "answer": "অশুদ্ধ (সঠিক: মানুষ হিসেবে সকলেই সমানভাবে সম্মানীয়।)",
        "marks": 1
      },
      {
        "id": "c5isl-tf4",
        "chapterId": "c5-isl-ch4",
        "statement": "ইসলামে অন্য ধর্মের উপাসনালয় ধ্বংসের অনুমতি নেই।",
        "isTrue": true,
        "answer": "শুদ্ধ",
        "marks": 1
      },
      {
        "id": "c5isl-tf5",
        "chapterId": "c5-isl-ch5",
        "statement": "পরিবেশের পরিচর্যা ও সংরক্ষণ না করলে পৃথিবীতে বিপর্যয় দেখা দেয়।",
        "isTrue": true,
        "answer": "শুদ্ধ",
        "marks": 1
      }
    ],
    "matching": {
      "chapterId": "c5-isl-ch1",
      "left": [
        "(ক) কাউকে আল্লাহর সাথে",
        "(খ) তাশাহহুদ পাঠ করার মাধ্যমে সালাত আদায়কারী",
        "(গ) প্রাপ্তবয়স্ক, সুস্থ ও সামর্থ্যবান মুসলিম নর-নারীর প্রতি",
        "(ঘ) প্রত্যেক ভাষার বর্ণমালার একটি নির্দিষ্ট",
        "(ঙ) পবিত্র কুরআন বিশুদ্ধভাবে তিলাওয়াতের জন্য"
      ],
      "right": [
        "(i) মহান আল্লাহর মহিমা ঘোষণা করেন।",
        "(ii) জীবনে একবার হজ করা ফরজ।",
        "(iii) উচ্চারণরীতি রয়েছে।",
        "(iv) গুন্নাহ সম্পর্কে জানা প্রয়োজন।",
        "(v) সমতুল্য মনে করাকে শিরক বলে।"
      ],
      "marks": 5,
      "answers": [
        "(ক) কাউকে আল্লাহর সাথে — (v) সমতুল্য মনে করাকে শিরক বলে।",
        "(খ) তাশাহহুদ পাঠ করার মাধ্যমে সালাত আদায়কারী — (i) মহান আল্লাহর মহিমা ঘোষণা করেন।",
        "(গ) প্রাপ্তবয়স্ক, সুস্থ ও সামর্থ্যবান মুসলিম নর-নারীর প্রতি — (ii) জীবনে একবার হজ করা ফরজ।",
        "(ঘ) প্রত্যেক ভাষার বর্ণমালার একটি নির্দিষ্ট — (iii) উচ্চারণরীতি রয়েছে।",
        "(ঙ) পবিত্র কুরআন বিশুদ্ধভাবে তিলাওয়াতের জন্য — (iv) গুন্নাহ সম্পর্কে জানা প্রয়োজন।"
      ]
    },
    "shortQuestions": [
      {
        "id": "c5isl-s1",
        "chapterId": "c5-isl-ch1",
        "question": "শিরক বলতে কী বোঝায়?",
        "answer": "মহান আল্লাহ ছাড়া অন্য কাউকে বা কোনো কিছুকে স্রষ্টা, উপাস্য বা তাঁর গুণাবলির অংশীদার ও সমতুল্য মনে করাকে শিরক বলে।",
        "marks": 3
      },
      {
        "id": "c5isl-s2",
        "chapterId": "c5-isl-ch1",
        "question": "হজের দুইটি ফরজ কাজের নাম লেখো।",
        "answer": "১. ইহরাম বাঁধা এবং ২. জিলহজ মাসের ৯ তারিখে আরাফাত ময়দানে অবস্থান করা (ও তাওয়াফে জিয়ারত করা)।",
        "marks": 3
      },
      {
        "id": "c5isl-s3",
        "chapterId": "c5-isl-ch2",
        "question": "হজরত উসমান (রা.)-এর দুইটি আদর্শ লেখো।",
        "answer": "১. তিনি কুরাইশের সকল মানুষের সুবিধার্থে বিশুদ্ধ কুরআনের প্রমিত সংকলন তৈরি করেন এবং ২. ‘বি’র-ই-রুমা’ নামক পানির কূপ ২০ হাজার দিরহামে ক্রয় করে জনগণের জন্য উন্মুক্ত করে দেন।",
        "marks": 3
      },
      {
        "id": "c5isl-s4",
        "chapterId": "c5-isl-ch3",
        "question": "পরমতসহিষ্ণুতার দুইটি সুফল লেখো।",
        "answer": "১. মানুষের মধ্যে পারস্পরিক সম্পর্ক ও সহনশীলতা মজবুত হয়ে সমাজে শান্তি, শৃঙ্খলা ও সম্প্রীতি বজায় থাকে এবং ২. সংঘাত, ঝগড়া-বিবাদ ও হিংসা কমে গিয়ে ঐক্য বৃদ্ধি পায়।",
        "marks": 3
      },
      {
        "id": "c5isl-s5",
        "chapterId": "c5-isl-ch4",
        "question": "মদিনা সনদে কয়টি ধারা রয়েছে?",
        "answer": "মদিনা সনদে মোট ৬০টি ধারা রয়েছে।",
        "marks": 3
      }
    ],
    "broadQuestions": [
      {
        "id": "c5isl-b1",
        "chapterId": "c5-isl-ch1",
        "question": "জাকাতের গুরুত্ব সম্পর্কে একটি অনুচ্ছেদ লেখো।",
        "answer": "জাকাত ইসলামের অন্যতম মৌলিক স্তম্ভ; এর অর্থ বৃদ্ধি ও শুদ্ধিকরণ। জাকাত আদায় করলে দাতার আত্মা ও সম্পদ পবিত্র হয়, লোভ কমে এবং দরিদ্র-অভাবী মানুষ আর্থিক সহায়তা পেয়ে মৌলিক চাহিদা পূরণ করতে পারে। এর মাধ্যমে সমাজের অর্থনৈতিক বৈষম্য, চুরি-ডাকাতি ও দারিদ্র্য দূর হয়ে শান্তি ও ভ্রাতৃত্ব প্রতিষ্ঠিত হয়।",
        "marks": 6
      },
      {
        "id": "c5isl-b2",
        "chapterId": "c5-isl-ch2",
        "question": "হজরত ফাতেমা (রা.)-এর জীবনাদর্শ থেকে শিক্ষণীয় পাঁচটি বিষয় উল্লেখ করো।",
        "answer": "১. তাকওয়া, পবিত্রতা ও মহান আল্লাহর প্রতি গভীর ভক্তি বজায় রাখা। ২. সংসারের সকল কাজ নিজ হাতে করার অভ্যাস গড়ে তোলা। ৩. অসহায়, দরিদ্র ও ক্ষুধার্ত মানুষের প্রতি অসীম দয়া ও দানশীলতা প্রদর্শন করা। ৪. অভাব ও কষ্টের মধ্যেও ধৈর্য ধারণ করে আল্লাহর ওপর ভরসা রাখা। ৫. বিপদ-আপদ ও আহত মানুষের সেবায় এগিয়ে আসা।",
        "marks": 6
      },
      {
        "id": "c5isl-b3",
        "chapterId": "c5-isl-ch4",
        "question": "মদিনা সনদে বর্ণিত ভিন্ন ধর্মাবলম্বীদের চারটি অধিকার সম্পর্কে বর্ণনা করো।",
        "answer": "১. মুসলমানদের পাশাপাশি ইহুদি, খ্রিষ্টান ও পৌত্তলিক সম্প্রদায়ের নিজস্ব জাতিসত্তা, সমাজ ও সংস্কৃতি সংরক্ষণের অধিকার। ২. প্রত্যেক ধর্মের মানুষের স্বাধীনভাবে নিজ ধর্ম পালনের অধিকার ও জোরপূর্বক ধর্মান্তরিত না করার নিশ্চয়তা। ৩. মদিনার সকল নাগরিকের জীবন, সম্ভ্রম ও সম্পত্তির সার্বিক সুরক্ষার নিশ্চয়তা। ৪. সকল ধর্মের দুর্বল ও অসহায় মানুষের সাহায্য-সহযোগিতা ও ন্যায়বিচার লাভের অধিকার।",
        "marks": 6
      }
    ]
  },
  "class-5-hindu": {
    "id": "c5-hin",
    "classId": "class-5",
    "subject": "হিন্দুধর্ম ও নৈতিক শিক্ষা",
    "mcq": [
      {
        "id": "c5hin-m1",
        "chapterId": "c5-hin-ch1",
        "question": "‘সনাতন’ শব্দের অর্থ কী?",
        "options": [
          "ক্ষণস্থায়ী",
          "পরিবর্তনীয়",
          "চিরন্তন",
          "অপরিবর্তনীয়"
        ],
        "answer": "চিরন্তন",
        "marks": 1
      },
      {
        "id": "c5hin-m2",
        "chapterId": "c5-hin-ch2",
        "question": "কলিযুগে কোন কোন অবতার অবতীর্ণ হয়েছিলেন?",
        "options": [
          "মৎস্য ও কূর্ম",
          "নৃসিংহ ও বামন",
          "বুদ্ধ ও কল্কি",
          "রাম ও বলরাম"
        ],
        "answer": "বুদ্ধ ও কল্কি",
        "marks": 1
      },
      {
        "id": "c5hin-m3",
        "chapterId": "c5-hin-ch3",
        "question": "সহমর্মিতা হলো—",
        "options": [
          "দক্ষতা",
          "নৈতিক গুণ",
          "সততা",
          "সাধারণ আচরণ"
        ],
        "answer": "নৈতিক গুণ",
        "marks": 1
      },
      {
        "id": "c5hin-m4",
        "chapterId": "c5-hin-ch4",
        "question": "শ্রীমদ্ভগবদ্গীতায় কয়টি অধ্যায় আছে?",
        "options": [
          "১৩টি",
          "১৫টি",
          "১৮টি",
          "২০টি"
        ],
        "answer": "১৮টি",
        "marks": 1
      },
      {
        "id": "c5hin-m5",
        "chapterId": "c5-hin-ch5",
        "question": "মানুষ ও প্রাণীর মধ্যে ঈশ্বর কী রূপে বিরাজিত?",
        "options": [
          "মন রূপে",
          "চিন্তা রূপে",
          "আত্মা রূপে",
          "দেহ রূপে"
        ],
        "answer": "আত্মা রূপে",
        "marks": 1
      }
    ],
    "fillInTheBlanks": [
      {
        "id": "c5hin-f1",
        "chapterId": "c5-hin-ch1",
        "sentence": "হিন্দুধর্ম ____ নামেও পরিচিত।",
        "answer": "সনাতন ধর্ম",
        "marks": 1
      },
      {
        "id": "c5hin-f2",
        "chapterId": "c5-hin-ch2",
        "sentence": "মিথিলার রাজার নাম ছিল ____।",
        "answer": "জনক",
        "marks": 1
      },
      {
        "id": "c5hin-f3",
        "chapterId": "c5-hin-ch3",
        "sentence": "সদাচার হলো ____ আচরণ।",
        "answer": "ভালো",
        "marks": 1
      },
      {
        "id": "c5hin-f4",
        "chapterId": "c5-hin-ch4",
        "sentence": "কান্তজী মন্দির দিনাজপুর জেলার ____ নদীর তীরে অবস্থিত।",
        "answer": "ঢেপা",
        "marks": 1
      },
      {
        "id": "c5hin-f5",
        "chapterId": "c5-hin-ch5",
        "sentence": "মাহিষ্মতীপুরের রাজা ছিলেন ____।",
        "answer": "নীলধ্বজ",
        "marks": 1
      }
    ],
    "trueFalse": [
      {
        "id": "c5hin-tf1",
        "chapterId": "c5-hin-ch1",
        "statement": "ঈশ্বর এক হয়েও ভক্তের কল্যাণে নিরাকার ও সাকার উভয় রূপেই পূজিত হন।",
        "isTrue": true,
        "answer": "শুদ্ধ",
        "marks": 1
      },
      {
        "id": "c5hin-tf2",
        "chapterId": "c5-hin-ch2",
        "statement": "দত্ত পরিবারের ছেলে নরেন্দ্রনাথকে ক্ষেত্রী রাজা অজিত সিং স্বামী বিবেকানন্দ নামটি দিয়েছিলেন।",
        "isTrue": true,
        "answer": "শুদ্ধ",
        "marks": 1
      },
      {
        "id": "c5hin-tf3",
        "chapterId": "c5-hin-ch3",
        "statement": "কুরুক্ষেত্রের যুদ্ধে যুধিষ্ঠির অহংকার করে গুরুজনদের প্রণাম করেননি।",
        "isTrue": false,
        "answer": "অশুদ্ধ (সঠিক: যুধিষ্ঠির তীর-ধনুক ও রথ থেকে নেমে গুরুজন ভীষ্ম, দ্রোণ ও কৃপাচার্যকে প্রণাম করে আশীর্বাদ নেন।)",
        "marks": 1
      },
      {
        "id": "c5hin-tf4",
        "chapterId": "c5-hin-ch4",
        "statement": "শ্রীমদ্ভগবদ্গীতায় আঠারোটি অধ্যায় ও সাতশত শ্লোক রয়েছে।",
        "isTrue": true,
        "answer": "শুদ্ধ",
        "marks": 1
      },
      {
        "id": "c5hin-tf5",
        "chapterId": "c5-hin-ch5",
        "statement": "দেশপ্রেম শুধু যুদ্ধেই সীমাবদ্ধ; পরিবেশ রক্ষার সাথে এর সম্পর্ক নেই।",
        "isTrue": false,
        "answer": "অশুদ্ধ (সঠিক: প্রাকৃতিক সম্পদ ও পরিবেশের যত্ন এবং সংরক্ষণ করাও দেশপ্রেমের গুরুত্বপূর্ণ অংশ।)",
        "marks": 1
      }
    ],
    "matching": {
      "chapterId": "c5-hin-ch1",
      "left": [
        "(ক) মুনি-ঋষিরা তাঁর নাম দিয়েছেন",
        "(খ) ঈশ্বরকে হিন্দুধর্মে",
        "(গ) ঈশ্বরের সাকার রূপ হলো",
        "(ঘ) যিনি শক্তিগুণযুক্ত",
        "(ঙ) প্রকৃতি ও জীবের মধ্যে"
      ],
      "right": [
        "(i) নানা রূপে ভাবা হয়েছে।",
        "(ii) দেব-দেবী।",
        "(iii) তিনি দেবী দুর্গা।",
        "(iv) ঈশ্বরের অস্তিত্ব স্বীকৃত।",
        "(v) ব্রহ্ম, ঈশ্বর, ভগবান প্রমুখ।"
      ],
      "marks": 5,
      "answers": [
        "(ক) মুনি-ঋষিরা তাঁর নাম দিয়েছেন — (v) ব্রহ্ম, ঈশ্বর, ভগবান প্রমুখ।",
        "(খ) ঈশ্বরকে হিন্দুধর্মে — (i) নানা রূপে ভাবা হয়েছে।",
        "(গ) ঈশ্বরের সাকার রূপ হলো — (ii) দেব-দেবী।",
        "(ঘ) যিনি শক্তিগুণযুক্ত — (iii) তিনি দেবী দুর্গা।",
        "(ঙ) প্রকৃতি ও জীবের মধ্যে — (iv) ঈশ্বরের অস্তিত্ব স্বীকৃত।"
      ]
    },
    "shortQuestions": [
      {
        "id": "c5hin-s1",
        "chapterId": "c5-hin-ch1",
        "question": "সগুণ ঈশ্বর কাকে বলে?",
        "answer": "ঈশ্বর যখন ইচ্ছানুযায়ী কোনো রূপ ধারণ করেন (যেমন—সৃষ্টিরূপে ব্রহ্মা, পালনের রূপে বিষ্ণু বা বিদ্যার রূপে সরস্বতী), তখন সেই গুণবিশিষ্ট রূপকে সগুণ ঈশ্বর বলে।",
        "marks": 3
      },
      {
        "id": "c5hin-s2",
        "chapterId": "c5-hin-ch2",
        "question": "মতুয়াবাদের কয়টি স্তম্ভ ও কী কী?",
        "answer": "মতুয়াবাদের তিনটি স্তম্ভ হলো— ১. সত্য, ২. প্রেম এবং ৩. পবিত্রতা।",
        "marks": 3
      },
      {
        "id": "c5hin-s3",
        "chapterId": "c5-hin-ch3",
        "question": "সদাচার কী?",
        "answer": "সৎ + আচার = সদাচার, যার অর্থ ভালো আচরণ। প্রতিদিনের কাজকর্মে, কথাবার্তায় ও লেনদেনে ঈশ্বর, পিতামাতা, গুরুজন ও সকল জীবের প্রতি উত্তম আচরণই সদাচার।",
        "marks": 3
      },
      {
        "id": "c5hin-s4",
        "chapterId": "c5-hin-ch4",
        "question": "অগ্নির রূপ কয়টি ও কী কী?",
        "answer": "অগ্নির রূপ তিনটি: আকাশে সূর্য, অন্তরীক্ষে বিদ্যুৎ এবং পৃথিবীতে অগ্নিশিখা রূপে তিনি অবস্থান করেন।",
        "marks": 3
      },
      {
        "id": "c5hin-s5",
        "chapterId": "c5-hin-ch5",
        "question": "দেশপ্রেম সম্পর্কে রামায়ণে কী বলা হয়েছে?",
        "answer": "রামায়ণে বলা হয়েছে— ‘জননী জন্মভূমিশ্চ স্বর্গাদপি গরীয়সী’, অর্থাৎ জন্মদাত্রী মা ও জন্মভূমি স্বর্গের চেয়েও শ্রেষ্ঠ।",
        "marks": 3
      }
    ],
    "broadQuestions": [
      {
        "id": "c5hin-b1",
        "chapterId": "c5-hin-ch1",
        "question": "হিন্দুধর্মের মৌলিক বৈশিষ্ট্য সম্পর্কে আটটি বাক্য লেখো।",
        "answer": "১. হিন্দুধর্মের অপর নাম সনাতন ধর্ম, যার অর্থ চিরন্তন। ২. এই ধর্মে কোনো নির্দিষ্ট প্রবর্তক নেই। ৩. ঈশ্বর এক ও অদ্বিতীয়; মুনি-ঋষিরা তাঁকে নানা নামে ডাকেন (‘একং সদ্‌ বিপ্রা বহুধা বদন্তি’)। ৪. ঈশ্বর নিরাকার ও সাকার উভয় রূপেই পূজিত হন। ৫. আত্মা অবিনশ্বর ও জীবের মধ্যে বিরাজমান। ৬. জন্মান্তর ও কর্মফলে বিশ্বাস রয়েছে। ৭. প্রকৃতিপূজা ও জীবসেবাকে বিশেষ গুরুত্ব দেওয়া হয়। ৮. পরমতসহিষ্ণুতা ও সকল ধর্মের প্রতি শ্রদ্ধাশীল হওয়া এর মূল শিক্ষা।",
        "marks": 6
      },
      {
        "id": "c5hin-b2",
        "chapterId": "c5-hin-ch2",
        "question": "ভগিনী নিবেদিতা নারীদের কল্যাণে কী করেছেন? রবীন্দ্রনাথ ঠাকুর তাঁকে কী উপাধি দেন?",
        "answer": "বিদেশিনী হয়েও ভগিনী নিবেদিতা ভারতবাসীকে আপন করে নিয়েছিলেন। নারীদের শিক্ষার জন্য তিনি উত্তর কলকাতার বাগবাজারে একটি বালিকা বিদ্যালয় প্রতিষ্ঠা করেন এবং ঘরে ঘরে গিয়ে বালিকাদের লেখাপড়ার ব্যবস্থা করেন ও প্লেগ মহামারির সময় সেবা করেন। রবীন্দ্রনাথ ঠাকুর তাঁকে ‘লোকমাতা’ উপাধি দেন।",
        "marks": 6
      },
      {
        "id": "c5hin-b3",
        "chapterId": "c5-hin-ch5",
        "question": "‘পাখির বৃক্ষপ্রেম’ কাহিনিটি আমাদের কী শিক্ষা দেয়? পাঁচটি বাক্যে লেখো।",
        "answer": "১. বিপদের দিনেও প্রকৃত বন্ধুকে কখনো ত্যাগ করতে নেই। ২. নিজের সুখের চেয়ে কৃতজ্ঞতা ও ভালোবাসার সম্পর্ক অনেক বড়ো। ৩. গাছপালা ও প্রকৃতি মানুষের পরম বন্ধু ও আশ্রয়স্থল। ৪. প্রকৃতি ও জীবের মধ্যকার গভীর ভালোবাসা জগতকে সুন্দর করে তোলে। ৫. আমাদের উচিত গাছপালা ও পশুপাখির প্রতি সহানুভূতিশীল হওয়া ও তাদের সংরক্ষণ করা।",
        "marks": 6
      }
    ]
  },
  "class-5-buddhist": {
    "id": "c5-bud",
    "classId": "class-5",
    "subject": "বৌদ্ধধর্ম ও নৈতিক শিক্ষা",
    "mcq": [
      {
        "id": "c5bud-m1",
        "chapterId": "c5-bud-ch1",
        "question": "আদর্শ জীবন গঠন করে জীবন থেকে দুঃখ দূর করার উপায় কী?",
        "options": [
          "চতুরার্য সত্য জানা",
          "আর্য অষ্টাঙ্গিক মার্গ অনুশীলন করা",
          "শৃঙ্খলা বজায় রাখা",
          "অনুশাসন মেনে চলা"
        ],
        "answer": "আর্য অষ্টাঙ্গিক মার্গ অনুশীলন করা",
        "marks": 1
      },
      {
        "id": "c5bud-m2",
        "chapterId": "c5-bud-ch2",
        "question": "উপালি থের প্রথম সংগীতিতে কী আবৃত্তি করেন?",
        "options": [
          "বিনয়",
          "সূত্র",
          "অভিধর্ম",
          "বৌদ্ধধর্মের ইতিহাস"
        ],
        "answer": "বিনয়",
        "marks": 1
      },
      {
        "id": "c5bud-m3",
        "chapterId": "c5-bud-ch3",
        "question": "দশশীল কারা পালন করেন?",
        "options": [
          "গৃহীরা",
          "ভিক্ষুরা",
          "শ্রমণরা",
          "সন্ন্যাসীরা"
        ],
        "answer": "শ্রমণরা",
        "marks": 1
      },
      {
        "id": "c5bud-m4",
        "chapterId": "c5-bud-ch4",
        "question": "প্রবারণা পূর্ণিমার অপর নাম—",
        "options": [
          "বৈশাখী পূর্ণিমা",
          "ভাদ্র পূর্ণিমা",
          "মাঘী পূর্ণিমা",
          "আশ্বিনী পূর্ণিমা"
        ],
        "answer": "আশ্বিনী পূর্ণিমা",
        "marks": 1
      },
      {
        "id": "c5bud-m5",
        "chapterId": "c5-bud-ch5",
        "question": "সিংহচর্ম জাতকে বণিককে সাহায্যকারী প্রাণীর নাম কী?",
        "options": [
          "ঘোড়া",
          "কুকুর",
          "গরু",
          "গাধা"
        ],
        "answer": "গাধা",
        "marks": 1
      }
    ],
    "fillInTheBlanks": [
      {
        "id": "c5bud-f1",
        "chapterId": "c5-bud-ch1",
        "sentence": "বিনয়কে বুদ্ধশাসনের ____ বলা হয়।",
        "answer": "আয়ু",
        "marks": 1
      },
      {
        "id": "c5bud-f2",
        "chapterId": "c5-bud-ch2",
        "sentence": "অনাথপিণ্ডিক বহু কোটি স্বর্ণ মুদ্রা খরচ করে ____ ক্রয় করেন।",
        "answer": "জেতবন",
        "marks": 1
      },
      {
        "id": "c5bud-f3",
        "chapterId": "c5-bud-ch3",
        "sentence": "যে বিহারের ভিক্ষু ____ পালন করেন সে বিহারে কঠিন চীবর দান করা যায়।",
        "answer": "বর্ষাবাস",
        "marks": 1
      },
      {
        "id": "c5bud-f4",
        "chapterId": "c5-bud-ch4",
        "sentence": "ইউনেস্কো ১৯৯৭ সালে লুম্বিনীকে ____ তালিকায় অন্তর্ভুক্ত করেছে।",
        "answer": "বিশ্ব ঐতিহ্য স্থানের",
        "marks": 1
      },
      {
        "id": "c5bud-f5",
        "chapterId": "c5-bud-ch5",
        "sentence": "প্রাচীন ভারত ____ রাজ্যে বিভক্ত ছিল।",
        "answer": "ষোলোটি",
        "marks": 1
      }
    ],
    "trueFalse": [
      {
        "id": "c5bud-tf1",
        "chapterId": "c5-bud-ch1",
        "statement": "কুমার সিদ্ধার্থ হাঁসটিকে সুস্থ করে আকাশে উড়িয়ে দিলেন।",
        "isTrue": true,
        "answer": "শুদ্ধ",
        "marks": 1
      },
      {
        "id": "c5bud-tf2",
        "chapterId": "c5-bud-ch1",
        "statement": "বিভঙ্গকে অভিধর্ম পিটকের মূলস্তম্ভ বলা হয়।",
        "isTrue": false,
        "answer": "অশুদ্ধ (সঠিক: ধম্মসঙ্গণিকে অভিধর্ম পিটকের মূলস্তম্ভ বলা হয়।)",
        "marks": 1
      },
      {
        "id": "c5bud-tf3",
        "chapterId": "c5-bud-ch2",
        "statement": "বিনয়ধর মানে নীতিজ্ঞানে সর্বশ্রেষ্ঠ।",
        "isTrue": true,
        "answer": "শুদ্ধ",
        "marks": 1
      },
      {
        "id": "c5bud-tf4",
        "chapterId": "c5-bud-ch3",
        "statement": "কঠিন চীবর দান বছরে বহুবার করা যায়।",
        "isTrue": false,
        "answer": "অশুদ্ধ (সঠিক: কঠিন চীবর দান বছরে একটি বিহারে শুধুমাত্র একবার করা যায়।)",
        "marks": 1
      },
      {
        "id": "c5bud-tf5",
        "chapterId": "c5-bud-ch5",
        "statement": "মহাকপি জাতকে বোধিসত্ত্ব কৃষক পরিবারে জন্মগ্রহণ করেন।",
        "isTrue": false,
        "answer": "অশুদ্ধ (সঠিক: মহাকপি জাতকে বোধিসত্ত্ব বানরকুলে এবং সিংহচর্ম জাতকে কৃষক পরিবারে জন্মগ্রহণ করেন।)",
        "marks": 1
      }
    ],
    "matching": {
      "chapterId": "c5-bud-ch1",
      "left": [
        "(ক) চতুরার্য সত্য হলো",
        "(খ) সংস্কার ধর্মসমূহ",
        "(গ) আটটি উপায় দ্বারা",
        "(ঘ) বিনয় অনুশাসন ব্যতীত",
        "(ঙ) পরিশুদ্ধি লাভের জন্য"
      ],
      "right": [
        "(i) পাচিত্তিয়া কর্ম করতে হয়।",
        "(ii) মানব জীবনের চারটি শ্রেষ্ঠ বা উত্তম সত্য।",
        "(iii) একান্ত ক্ষয়শীল।",
        "(iv) জীবন থেকে দুঃখ দূর করা সম্ভব।",
        "(v) বুদ্ধশাসন চলতে পারে না।"
      ],
      "marks": 5,
      "answers": [
        "(ক) চতুরার্য সত্য হলো — (ii) মানব জীবনের চারটি শ্রেষ্ঠ বা উত্তম সত্য।",
        "(খ) সংস্কার ধর্মসমূহ — (iii) একান্ত ক্ষয়শীল।",
        "(গ) আটটি উপায় দ্বারা — (iv) জীবন থেকে দুঃখ দূর করা সম্ভব।",
        "(ঘ) বিনয় অনুশাসন ব্যতীত — (v) বুদ্ধশাসন চলতে পারে না।",
        "(ঙ) পরিশুদ্ধি লাভের জন্য — (i) পাচিত্তিয়া কর্ম করতে হয়।"
      ]
    },
    "shortQuestions": [
      {
        "id": "c5bud-s1",
        "chapterId": "c5-bud-ch1",
        "question": "চতুরার্য সত্যগুলো কী কী?",
        "answer": "চতুরার্য সত্যগুলো হলো— ১. দুঃখ, ২. দুঃখের কারণ, ৩. দুঃখ নিরোধ এবং ৪. দুঃখ নিরোধের উপায়।",
        "marks": 3
      },
      {
        "id": "c5bud-s2",
        "chapterId": "c5-bud-ch2",
        "question": "উপালি থেরকে বিনয়ধর বলা হয় কেন?",
        "answer": "বুদ্ধের সাথে থেকে বিনয় অনুশীলন করে উপালি থের ত্রিপিটকের বিনয়সংক্রান্ত সকল নিয়ম-কানুন মুখস্থ ও ব্যাখ্যা করতে পারদর্শী হয়ে ওঠেন; তাই বুদ্ধ এক ধর্মসভায় তাঁকে সর্বশ্রেষ্ঠ বিনয়ধর বা 'বিনয়জ্ঞ' ঘোষণা করেন।",
        "marks": 3
      },
      {
        "id": "c5bud-s3",
        "chapterId": "c5-bud-ch3",
        "question": "দশশীলকে কেন প্রব্রজ্যা শীল বলা হয়?",
        "answer": "যারা প্রব্রজ্যা গ্রহণ করেন অর্থাৎ শ্রমণ-শ্রামণী হন, তাঁদের প্রথম থেকেই এ দশটি শীল পালন করতে হয় বলে দশশীলকে 'প্রব্রজ্যা শীল' বলা হয়।",
        "marks": 3
      },
      {
        "id": "c5bud-s4",
        "chapterId": "c5-bud-ch4",
        "question": "বৌদ্ধদের চারটি ধর্মীয় উৎসবের নাম লেখো।",
        "answer": "বুদ্ধ পূর্ণিমা (বৈশাখী পূর্ণিমা), আষাঢ়ী পূর্ণিমা, মধু পূর্ণিমা ও প্রবারণা পূর্ণিমা (আশ্বিনী পূর্ণিমা)।",
        "marks": 3
      },
      {
        "id": "c5bud-s5",
        "chapterId": "c5-bud-ch5",
        "question": "বানরেন্দ্র জাতকে বানররূপী বোধিসত্ত্বের কয়টি গুণের উল্লেখ পাওয়া যায় এবং সেগুলো কী কী?",
        "answer": "চারটি গুণের উল্লেখ পাওয়া যায়; সেগুলো হলো— সত্য, ধৈর্য, ত্যাগ ও বিচক্ষণতা।",
        "marks": 3
      }
    ],
    "broadQuestions": [
      {
        "id": "c5bud-b1",
        "chapterId": "c5-bud-ch1",
        "question": "পাঠ্য বইয়ের চারি নিমিত্ত দর্শন পাঠ করে তুমি কী উপলব্ধি করেছো ব্যাখ্যা করো।",
        "answer": "নগর ভ্রমণে গিয়ে সিদ্ধার্থ জরাগ্রস্ত বৃদ্ধ, রোগী, মৃতদেহ ও শান্ত সন্ন্যাসী—এই চারি নিমিত্ত দর্শন করেন। এ থেকে আমি উপলব্ধি করেছি যে জরা, ব্যাধি ও মৃত্যু মানব জীবনের অনিবার্য সত্য এবং পার্থিব ভোগ-বিলাসে স্থায়ী শান্তি নেই। তাই দুঃখের কারণ অনুসন্ধান করে সৎ ও সংযত পথে চলা উচিত।",
        "marks": 6
      },
      {
        "id": "c5bud-b2",
        "chapterId": "c5-bud-ch2",
        "question": "ভিক্ষুণীসংঘ প্রতিষ্ঠায় মহাপ্রজাপতি গৌতমীর অবদান ব্যাখ্যা করো।",
        "answer": "স্বামী রাজা শুদ্ধোধনের মৃত্যুর পর মহাপ্রজাপতি গৌতমী সংসার ত্যাগের সিদ্ধান্ত নেন এবং প্রথমে কপিলাবস্তুতে বুদ্ধের কাছে প্রব্রজ্যা প্রার্থনা করেন। বুদ্ধ রাজি না হলেও তিনি হতাশ না হয়ে পাঁচশত শাক্য নারীসহ বৈশালীতে বুদ্ধের কাছে যান। তাঁর অটল দৃঢ়তা ও আনন্দের অনুরোধে বুদ্ধ নারী জাতিকে মুক্তির পথ দেখাতে ভিক্ষুণীসংঘ প্রতিষ্ঠার অনুমতি দেন।",
        "marks": 6
      },
      {
        "id": "c5bud-b3",
        "chapterId": "c5-bud-ch4",
        "question": "সপ্তমহাস্থানের বর্ণনা লেখো।",
        "answer": "বুদ্ধত্ব লাভের পর গৌতম বুদ্ধ বোধিবৃক্ষের আশপাশে ৭ দিন করে মোট ৪৯ দিন সাতটি স্থানে অবস্থান করেন— ১. বোধিপালঙ্ক (যেখানে বোধিলাভ করেন), ২. অনিমেষ স্থান (অপলক দৃষ্টিতে কৃতজ্ঞতা), ৩. চংক্রমণ স্থান (পদচারণা), ৪. রতনঘর স্থান (অভিধর্ম চিন্তা), ৫. অজপাল ন্যাগ্রোধ বৃক্ষ, ৬. মুচলিন্দ স্থান (নাগরাজ বৃষ্টি হতে রক্ষা করেন) ও ৭. রাজায়তন স্থান।",
        "marks": 6
      }
    ]
  },
  "class-5-christian": {
    "id": "c5-chr",
    "classId": "class-5",
    "subject": "খ্রিষ্টধর্ম ও নৈতিক শিক্ষা",
    "mcq": [
      {
        "id": "c5chr-st-m1",
        "chapterId": "c5-chr-ch1",
        "question": "বিশ্বাসমন্ত্রে খ্রীষ্ট বিশ্বাসীর কিসের বিবরণ নিহিত রয়েছে?",
        "options": [
          "মূল শিক্ষা",
          "প্রধান শিক্ষা",
          "পরিপূরক শিক্ষা",
          "অনুকরণীয় শিক্ষা"
        ],
        "answer": "মূল শিক্ষা",
        "marks": 1
      },
      {
        "id": "c5chr-st-m2",
        "chapterId": "c5-chr-ch2",
        "question": "গোটা দেশ অন্ধকারে ছেয়ে গেল বেলা—",
        "options": [
          "১০টায়",
          "১১টায়",
          "১২টায়",
          "০১টায়"
        ],
        "answer": "১২টায়",
        "marks": 1
      },
      {
        "id": "c5chr-st-m3",
        "chapterId": "c5-chr-ch3",
        "question": "ঈশ্বর মানুষকে সৃষ্টি করেছেন—",
        "options": [
          "পরিপূরক করে",
          "সুন্দর করে",
          "আপন করে",
          "অনন্য করে"
        ],
        "answer": "অনন্য করে",
        "marks": 1
      },
      {
        "id": "c5chr-st-m4",
        "chapterId": "c5-chr-ch4",
        "question": "প্রভু যীশু নববিধানের কয়টি সংস্কার প্রবর্তন করেছেন?",
        "options": [
          "৫টি",
          "৬টি",
          "৭টি",
          "৮টি"
        ],
        "answer": "৭টি",
        "marks": 1
      },
      {
        "id": "c5chr-st-m5",
        "chapterId": "c5-chr-ch5",
        "question": "বর্তমানে জলবায়ু-সংক্রান্ত সবচেয়ে আলোচিত ও গুরুত্বপূর্ণ বিষয়টি কী?",
        "options": [
          "জলবায়ুর পরিবর্তন",
          "যুদ্ধ-বিগ্রহ",
          "সন্ত্রাসবাদ",
          "সাম্রাজ্যবাদ"
        ],
        "answer": "জলবায়ুর পরিবর্তন",
        "marks": 1
      }
    ],
    "fillInTheBlanks": [
      {
        "id": "c5chr-st-f1",
        "chapterId": "c5-chr-ch1",
        "sentence": "পিতা, পুত্র ও পবিত্র আত্মা এই ____ ব্যক্তিতে বিশ্বাস স্থাপন করতে হয়।",
        "answer": "তিন",
        "marks": 1
      },
      {
        "id": "c5chr-st-f2",
        "chapterId": "c5-chr-ch2",
        "sentence": "দুঃখ-কষ্টের পরেই ____ আসে।",
        "answer": "আনন্দ",
        "marks": 1
      },
      {
        "id": "c5chr-st-f3",
        "chapterId": "c5-chr-ch3",
        "sentence": "দাউদ শত্রুর উপর প্রতিশোধ না নিয়ে ____ পরিচয় দিয়েছেন।",
        "answer": "সহিষ্ণুতার",
        "marks": 1
      },
      {
        "id": "c5chr-st-f4",
        "chapterId": "c5-chr-ch4",
        "sentence": "খ্রীষ্ট বিশ্বাসী হিসেবে আমরা ____ গ্রহণ করি।",
        "answer": "খ্রীষ্টপ্রসাদ",
        "marks": 1
      },
      {
        "id": "c5chr-st-f5",
        "chapterId": "c5-chr-ch5",
        "sentence": "জলবায়ুর পরিবর্তনের ____ ও ক্ষতিকর প্রভাব জানাতে সেমিনার করা উচিত।",
        "answer": "কারণ",
        "marks": 1
      }
    ],
    "trueFalse": [
      {
        "id": "c5chr-st-tf1",
        "chapterId": "c5-chr-ch1",
        "statement": "ঈশ্বরের শক্তি ছাড়া আমরা সবই করতে পারি।",
        "isTrue": false,
        "answer": "অশুদ্ধ (সঠিক: ঈশ্বরের শক্তি ছাড়া আমরা কিছুই করতে পারি না।)",
        "marks": 1
      },
      {
        "id": "c5chr-st-tf2",
        "chapterId": "c5-chr-ch2",
        "statement": "যীশু বলেছিলেন পাঁচ দিনে মন্দির গড়ে তুলবেন।",
        "isTrue": false,
        "answer": "অশুদ্ধ (সঠিক: মিথ্যাসাক্ষীরা তিন দিনে মন্দির গড়ে তোলার কথা বলেছিল।)",
        "marks": 1
      },
      {
        "id": "c5chr-st-tf3",
        "chapterId": "c5-chr-ch3",
        "statement": "ভিন্নমত প্রদর্শন করলে আমরা উত্তেজনা প্রকাশ করব।",
        "isTrue": false,
        "answer": "অশুদ্ধ (সঠিক: অন্যের মতের প্রতি আমরা কোনো ক্রোধ বা উত্তেজনা প্রকাশ না করে শ্রদ্ধাশীল ও সহনশীল হব।)",
        "marks": 1
      },
      {
        "id": "c5chr-st-tf4",
        "chapterId": "c5-chr-ch4",
        "statement": "দীক্ষাস্নানের মাধ্যমে নবজন্ম লাভ করা যায় না।",
        "isTrue": false,
        "answer": "অশুদ্ধ (সঠিক: দীক্ষাস্নানের মাধ্যমে আমরা আদিপাপ থেকে মুক্ত হয়ে পবিত্র আত্মায় নবজন্ম লাভ করি।)",
        "marks": 1
      },
      {
        "id": "c5chr-st-tf5",
        "chapterId": "c5-chr-ch5",
        "statement": "শৌচাগারের ব্যবহার শেখানো শিক্ষকদের দায়িত্ব না।",
        "isTrue": false,
        "answer": "অশুদ্ধ (সঠিক: বিদ্যালয়ে সার্বিক পরিষ্কার-পরিচ্ছন্নতা ও শৌচাগারের যথাযথ ব্যবহারে শিক্ষার্থীদের সচেতন করাও শিক্ষকদের দায়িত্ব।)",
        "marks": 1
      }
    ],
    "matching": {
      "chapterId": "c5-chr-ch1",
      "left": [
        "(ক) সর্বশক্তিমান পিতা ঈশ্বরে",
        "(খ) ঈশ্বরের অদ্বিতীয় পুত্র",
        "(গ) যীশু জীবিত ও মৃতদের বিচারার্থে",
        "(ঘ) পিতা, পুত্র ও পবিত্র আত্মার মধ্য দিয়েই",
        "(ঙ) পরোপকার ও দুঃখীর সেবা"
      ],
      "right": [
        "(i) আমাদের প্রভু যীশু খ্রীষ্ট।",
        "(ii) আগমন করিবেন।",
        "(iii) খ্রীষ্টের ভ্রাতৃপ্রেমের মানদণ্ড।",
        "(iv) আমি বিশ্বাস করি।",
        "(v) ত্রিত্ব পরমেশ্বরের পরিচয়।"
      ],
      "marks": 5,
      "answers": [
        "(ক) সর্বশক্তিমান পিতা ঈশ্বরে — (iv) আমি বিশ্বাস করি।",
        "(খ) ঈশ্বরের অদ্বিতীয় পুত্র — (i) আমাদের প্রভু যীশু খ্রীষ্ট।",
        "(গ) যীশু জীবিত ও মৃতদের বিচারার্থে — (ii) আগমন করিবেন।",
        "(ঘ) পিতা, পুত্র ও পবিত্র আত্মার মধ্য দিয়েই — (v) ত্রিত্ব পরমেশ্বরের পরিচয়।",
        "(ঙ) পরোপকার ও দুঃখীর সেবা — (iii) খ্রীষ্টের ভ্রাতৃপ্রেমের মানদণ্ড।"
      ]
    },
    "shortQuestions": [
      {
        "id": "c5chr-st-s1",
        "chapterId": "c5-chr-ch1",
        "question": "আব্রাহাম কীভাবে ধার্মিকতা লাভ করেছিলেন?",
        "answer": "আব্রাহাম ঈশ্বরের প্রতি অটল বিশ্বাস রেখে নিজ পুত্র ইসাহাককে যজ্ঞবেদিতে উৎসর্গ করতে প্রস্তুত ছিলেন; তাঁর এই বিশ্বাস ও সৎকর্মের মধ্য দিয়ে তিনি ধার্মিকতা লাভ করেছিলেন ও 'ঈশ্বরবন্ধু' হয়েছিলেন।",
        "marks": 3
      },
      {
        "id": "c5chr-st-s2",
        "chapterId": "c5-chr-ch2",
        "question": "রক্তমাংসের মানুষ হিসেবে যীশুর মনের অবস্থা কেমন ছিল?",
        "answer": "রক্তমাংসের মানুষ হিসেবে দুঃখভোগের কথা ভেবে যীশুর মন দুর্বল ও কাতর হয়েছিল এবং তিনি পিতার কাছে প্রার্থনা করেছিলেন যেন এ মর্মান্তিক কষ্ট দূর হয়, কিন্তু পরে পিতার মহিমা প্রকাশে তিনি তা মেনে নেন।",
        "marks": 3
      },
      {
        "id": "c5chr-st-s3",
        "chapterId": "c5-chr-ch3",
        "question": "বৃদ্ধের চশমার গল্পের মূল শিক্ষা কী?",
        "answer": "একজন সুস্থ দেহের জন্য সব অঙ্গ-প্রত্যঙ্গ মিলে সহযোগিতা যেমন জরুরি, তেমনি পরিবার, সমাজ ও রাষ্ট্রে শান্তিতে চলতে একে অপরের প্রতি পরমতসহিষ্ণুতা ও পারস্পরিক সহযোগিতা একান্ত প্রয়োজন।",
        "marks": 3
      },
      {
        "id": "c5chr-st-s4",
        "chapterId": "c5-chr-ch4",
        "question": "মণ্ডলীতে প্রবেশের ও আধ্যাত্মিক জীবনের প্রধান সাক্রামেন্তগুলোর নাম লেখো।",
        "answer": "সাতটি সাক্রামেন্ত হলো— ১. দীক্ষাস্নান, ২. হস্তার্পণ, ৩. খ্রীষ্টপ্রসাদ, ৪. পুনর্মিলন (পাপস্বীকার), ৫. রোগীলেপন, ৬. যাজকবরণ ও ৭. বিবাহ।",
        "marks": 3
      },
      {
        "id": "c5chr-st-s5",
        "chapterId": "c5-chr-ch5",
        "question": "পলিথিন ব্যবহার ও কলকারখানার বর্জ্য অপসারণ কীভাবে করা উচিত?",
        "answer": "পলিথিন বর্জন করে পুনর্ব্যবহারযোগ্য বস্তু ব্যবহার করতে হবে এবং কলকারখানার ব্যবহৃত রাসায়নিক বর্জ্য সরাসরি নদী-নালায় না ফেলে পরিশোধনের পর নিষ্কাশন করতে হবে।",
        "marks": 3
      }
    ],
    "broadQuestions": [
      {
        "id": "c5chr-st-b1",
        "chapterId": "c5-chr-ch1",
        "question": "বিশ্বাসমন্ত্রের মৌলিক শিক্ষাগুলো এবং ‘আমিই পথ, সত্য ও জীবন’ উক্তিটির অর্থ বর্ণনা করো।",
        "answer": "প্রেরিতিক বিশ্বাসমন্ত্রের মৌলিক শিক্ষা হলো ত্রিত্ব এক ঈশ্বরে (পিতা সৃষ্টিকর্তা, পুত্র যীশু পরিত্রাণদাতা ও পবিত্র আত্মা পরিশুদ্ধকারী) পূর্ণ বিশ্বাস, যীশুর জন্ম-মৃত্যু-পুনরুত্থান ও পাপের ক্ষমা-অনন্ত জীবনে আস্থা। যীশু বলেছেন 'আমিই পথ, সত্য ও জীবন', কারণ তাঁর দেখানো পথে চললেই মানুষ পাপ থেকে রক্ষা পেয়ে সত্য ও অনন্ত পরিত্রাণ লাভ করতে পারে।",
        "marks": 6
      },
      {
        "id": "c5chr-st-b2",
        "chapterId": "c5-chr-ch2",
        "question": "এম্মাউসের পথে যীশু কীভাবে দুইজন শিষ্যকে শাস্ত্রবাণী ব্যাখ্যা করেছিলেন ও শিষ্যরা কীভাবে তাঁকে চিনতে সক্ষম হলেন?",
        "answer": "ক্লিওপাস ও তাঁর সঙ্গী যিরুশালেম থেকে ১২ কিমি দূরের এম্মাউস গ্রামে যাওয়ার পথে যীশু তাঁদের সাথে হাঁটতে হাঁটতে মোশী ও প্রবক্তাদের শাস্ত্র থেকে খ্রীষ্টের দুঃখভোগ ও পুনরুত্থানের অর্থ বুঝিয়ে দিলেন। পরে সন্ধ্যায় তাঁদের অনুরোধে ঘরে খেতে বসে যীশু রুটি নিয়ে ঈশ্বরের ধন্যবাদ জানিয়ে টুকরো করে দিলে তাঁদের দৃষ্টি খুলে যায় ও তারা তাঁকে চিনতে পারেন।",
        "marks": 6
      },
      {
        "id": "c5chr-st-b3",
        "chapterId": "c5-chr-ch5",
        "question": "জলবায়ু পরিবর্তনের প্রভাব থেকে পরিবেশকে বাঁচানোর জন্য ও ভবিষ্যৎ প্রজন্মের জন্য সুন্দর আবাসভূমি গড়তে তোমার করণীয় লেখো।",
        "answer": "১. বৃক্ষনিধন রোধ করে বাড়ি, বিদ্যালয় ও পতিত জমিতে প্রচুর ফলদ-বনজ গাছ লাগানো। ২. কয়লা, তেল ও প্রাকৃতিক গ্যাসের অপচয় রোধ ও ইঞ্জিনচালিত গাড়ির পরিবর্তে বাইসাইকেল ব্যবহার করা। ৩. পুরাতন জিনিস রিসাইকেলিং করা ও কলকারখানার বর্জ্য পরিশোধন করা। ৪. পলিথিন বর্জন ও নির্দিষ্ট স্থানে ময়লা ফেলা। ৫. প্রাণিকুলের প্রতি দয়ালু হয়ে সচেতনতামূলক সভা-সেমিনার করা।",
        "marks": 6
      }
    ]
  }
};
