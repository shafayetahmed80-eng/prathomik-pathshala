import { CLASS_SUBJECTS_MAP } from "@/data/examQuestions";
import { DEEP_QUESTION_BANKS, DeepSubjectBank } from "@/data/questionPool";
import { NCTB_CURRICULUM_TOPICS, ChapterTopic } from "@/data/curriculumTopics";

export type QuizQuestionType = "mcq" | "trueFalse" | "vocabulary" | "mathSpecial";
export type QuizTypeFilter = "all" | QuizQuestionType;

export interface QuizQuestion {
  id: string;
  classId: string;
  gradeName: string;
  subjectKey: string;
  subject: string;
  chapterId?: string;
  chapterName?: string;
  questionType: QuizQuestionType;
  typeLabel: string;
  question: string;
  imageEmoji: string;
  options: {
    label: string;
    isCorrect: boolean;
  }[];
  explanation: string;
  hint?: string;
}

export interface QuizSubjectOption {
  key: string;
  label: string;
  fullName: string;
  emoji: string;
}

export const GRADE_LABEL_MAP: Record<string, string> = {
  "pre-primary": "প্রাক-প্রাথমিক",
  "class-1": "১ম শ্রেণি",
  "class-2": "২য় শ্রেণি",
  "class-3": "৩য় শ্রেণি",
  "class-4": "৪র্থ শ্রেণি",
  "class-5": "৫ম শ্রেণি",
};

const SUBJECT_UI_META: Record<string, { shortLabel: string; emoji: string }> = {
  bangla: { shortLabel: "বাংলা", emoji: "📖" },
  english: { shortLabel: "English", emoji: "🔤" },
  math: { shortLabel: "গণিত", emoji: "📐" },
  combined: { shortLabel: "আমার বই", emoji: "🎨" },
  science: { shortLabel: "বিজ্ঞান", emoji: "🔬" },
  bgs: { shortLabel: "বাংলাদেশ ও বিশ্বপরিচয়", emoji: "🌍" },
  islamic: { shortLabel: "ইসলাম শিক্ষা", emoji: "🕌" },
  hindu: { shortLabel: "হিন্দুধর্ম শিক্ষা", emoji: "🕉️" },
  buddhist: { shortLabel: "বৌদ্ধধর্ম শিক্ষা", emoji: "☸️" },
  christian: { shortLabel: "খ্রিষ্টধর্ম শিক্ষা", emoji: "✝️" },
};

export const QUIZ_TYPE_FILTERS: { id: QuizTypeFilter; label: string; icon: string }[] = [
  { id: "all", label: "সব ধরন", icon: "✨" },
  { id: "mcq", label: "বহুনির্বাচনী (MCQ)", icon: "📝" },
  { id: "trueFalse", label: "সত্য / মিথ্যা", icon: "✅" },
  { id: "vocabulary", label: "শব্দ, বিপরীত ও বানান", icon: "🔤" },
  { id: "mathSpecial", label: "গাণিতিক ধাঁধা", icon: "🔢" },
];

export function getQuizSubjectsForClass(classId: string): QuizSubjectOption[] {
  const subs = CLASS_SUBJECTS_MAP[classId] || [];
  return subs.map((s) => {
    const meta = SUBJECT_UI_META[s.key] || { shortLabel: s.name, emoji: "📘" };
    return {
      key: s.key,
      label: classId === "pre-primary" && s.key === "bangla" ? "বাংলা ও বর্ণমালা" : meta.shortLabel,
      fullName: s.name,
      emoji: meta.emoji,
    };
  });
}

export function getQuizChaptersForSubject(classId: string, subjectKey: string): ChapterTopic[] {
  if (!subjectKey || subjectKey === "all") return [];
  const topics = NCTB_CURRICULUM_TOPICS[classId] || [];
  return topics.find((t) => t.subjectKey === subjectKey)?.chapters || [];
}

function hashString(input: string): number {
  let h = 2166136261;
  for (let i = 0; i < input.length; i++) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function deterministicSort<T>(arr: T[], seedStr: string, keyFn: (item: T) => string): T[] {
  return [...arr].sort((a, b) => {
    const ha = hashString(`${seedStr}:${keyFn(a)}`);
    const hb = hashString(`${seedStr}:${keyFn(b)}`);
    return ha - hb;
  });
}

const POSITIONAL_OPTION_RE =
  /উপরের সব|সবগুলো|সবকটি|কোনোটিই নয়|উভয়ই|ক ও খ|a & b|both|all of the|none of/i;

function buildChapterNameMap(classId: string, subjectKey: string): Map<string, string> {
  const map = new Map<string, string>();
  const chapters = getQuizChaptersForSubject(classId, subjectKey);
  for (const ch of chapters) {
    map.set(ch.id, ch.name);
  }
  return map;
}

function pickDistractors(
  correct: string,
  promptKey: string,
  allCandidates: string[],
  seedKey: string,
  count: number = 3
): string[] {
  const normCorrect = correct.trim().toLowerCase();
  const normPrompt = promptKey.trim().toLowerCase();
  const seen = new Set<string>([normCorrect, normPrompt]);
  const valid: string[] = [];

  for (const raw of allCandidates) {
    const c = (raw || "").trim();
    if (!c || c.length > 70) continue;
    const normC = c.toLowerCase();
    if (seen.has(normC)) continue;
    if (normC.includes(normCorrect) || normCorrect.includes(normC)) continue;
    seen.add(normC);
    valid.push(c);
  }

  if (valid.length < count) return [];
  return deterministicSort(valid, seedKey, (s) => s).slice(0, count);
}

function buildOptionsWithDistractors(
  correct: string,
  distractors: string[],
  seedKey: string
): { label: string; isCorrect: boolean }[] {
  const items = [
    { label: correct.trim(), isCorrect: true },
    ...distractors.map((d) => ({ label: d.trim(), isCorrect: false })),
  ];
  return deterministicSort(items, seedKey, (x) => x.label);
}

function extractSubjectQuizItems(
  classId: string,
  sub: QuizSubjectOption,
  bank: DeepSubjectBank
): QuizQuestion[] {
  const result: QuizQuestion[] = [];
  const gradeName = GRADE_LABEL_MAP[classId] || classId;
  const isEnglish = sub.key === "english";
  const chapterNames = buildChapterNameMap(classId, sub.key);
  const seenQuestions = new Set<string>();

  const pushUnique = (q: QuizQuestion) => {
    const sig = `${q.questionType}:${q.question.trim()}`;
    if (seenQuestions.has(sig)) return;
    if (q.options.length < 2) return;
    const correctCount = q.options.filter((o) => o.isCorrect).length;
    if (correctCount !== 1) return;
    seenQuestions.add(sig);
    result.push(q);
  };

  // 1. Native MCQs
  for (let i = 0; i < (bank.mcq || []).length; i++) {
    const m = bank.mcq[i];
    if (!m.options || m.options.length < 2 || !m.answer) continue;
    const normAns = m.answer.trim();
    const dedupedOpts: { label: string; isCorrect: boolean }[] = [];
    const seenOpt = new Set<string>();
    for (const rawOpt of m.options) {
      const label = (rawOpt || "").trim();
      if (!label || seenOpt.has(label)) continue;
      seenOpt.add(label);
      dedupedOpts.push({ label, isCorrect: label === normAns });
    }
    if (dedupedOpts.length < 2 || !dedupedOpts.some((o) => o.isCorrect)) continue;

    const hasPositional = dedupedOpts.some((o) => POSITIONAL_OPTION_RE.test(o.label));
    const seed = m.id || `${classId}-${sub.key}-m-${i}`;
    const finalOpts = hasPositional ? dedupedOpts : deterministicSort(dedupedOpts, seed, (o) => o.label);
    const chName = m.chapterId ? chapterNames.get(m.chapterId) : undefined;

    pushUnique({
      id: seed,
      classId,
      gradeName,
      subjectKey: sub.key,
      subject: sub.fullName,
      chapterId: m.chapterId,
      chapterName: chName,
      questionType: "mcq",
      typeLabel: isEnglish ? "MCQ" : "বহুনির্বাচনী",
      question: m.question,
      imageEmoji: sub.emoji,
      options: finalOpts,
      explanation: `এই প্রশ্নের সঠিক উত্তর হলো: "${normAns}"।`,
      hint: chName ? `অধ্যায় "${chName}" থেকে মনে করে দেখো।` : "বিকল্পগুলো মনোযোগ দিয়ে পড়ে সঠিক উত্তরটি বেছে নাও।",
    });
  }

  // 2. True / False
  for (let i = 0; i < (bank.trueFalse || []).length; i++) {
    const tf = bank.trueFalse![i];
    if (!tf.statement) continue;
    const seed = tf.id || `${classId}-${sub.key}-tf-${i}`;
    const chName = tf.chapterId ? chapterNames.get(tf.chapterId) : undefined;
    const rawAns = (tf.answer || "").trim();
    const hasRichExplanation = rawAns.length > 12;

    const options = isEnglish
      ? [
          { label: "True", isCorrect: tf.isTrue === true },
          { label: "False", isCorrect: tf.isTrue === false },
        ]
      : [
          { label: "সত্য (শুদ্ধ)", isCorrect: tf.isTrue === true },
          { label: "মিথ্যা (অশুদ্ধ)", isCorrect: tf.isTrue === false },
        ];

    const explanation = hasRichExplanation
      ? rawAns
      : isEnglish
        ? `This statement is ${tf.isTrue ? "True" : "False"}.`
        : `বক্তব্যটি ${tf.isTrue ? "সত্য (শুদ্ধ)" : "মিথ্যা (অশুদ্ধ)"}।`;

    pushUnique({
      id: seed,
      classId,
      gradeName,
      subjectKey: sub.key,
      subject: sub.fullName,
      chapterId: tf.chapterId,
      chapterName: chName,
      questionType: "trueFalse",
      typeLabel: isEnglish ? "True / False" : "সত্য / মিথ্যা",
      question: isEnglish
        ? `True or False: "${tf.statement}"`
        : `সত্য নাকি মিথ্যা নির্ণয় করো: “${tf.statement}”`,
      imageEmoji: sub.emoji,
      options,
      explanation,
      hint: chName ? `অধ্যায় "${chName}"-এর মূল তথ্যের সাথে মিলিয়ে ভাবো।` : undefined,
    });
  }

  // 3. Spelling
  for (let i = 0; i < (bank.spelling || []).length; i++) {
    const sp = bank.spelling![i];
    if (!sp.correct) continue;
    const seed = sp.id || `${classId}-${sub.key}-sp-${i}`;
    const chName = sp.chapterId ? chapterNames.get(sp.chapterId) : undefined;
    const normCorrect = sp.correct.trim();

    let options: { label: string; isCorrect: boolean }[] = [];
    if (sp.options && sp.options.length >= 2) {
      const seenOpt = new Set<string>();
      for (const rawOpt of sp.options) {
        const label = (rawOpt || "").trim();
        if (!label || seenOpt.has(label)) continue;
        seenOpt.add(label);
        options.push({ label, isCorrect: label === normCorrect });
      }
      options = deterministicSort(options, seed, (o) => o.label);
    } else if (sp.incorrect && sp.incorrect.trim() !== normCorrect && !sp.incorrect.includes(",")) {
      options = deterministicSort(
        [
          { label: normCorrect, isCorrect: true },
          { label: sp.incorrect.trim(), isCorrect: false },
        ],
        seed,
        (o) => o.label
      );
    }

    if (options.length < 2 || options.filter((o) => o.isCorrect).length !== 1) continue;

    pushUnique({
      id: seed,
      classId,
      gradeName,
      subjectKey: sub.key,
      subject: sub.fullName,
      chapterId: sp.chapterId,
      chapterName: chName,
      questionType: "vocabulary",
      typeLabel: isEnglish ? "Spelling" : "বানান শুদ্ধি",
      question: isEnglish
        ? "Choose the correct English spelling:"
        : "নিচের কোন বানানটি শুদ্ধ?",
      imageEmoji: "✍️",
      options,
      explanation: isEnglish
        ? `The correct spelling is "${normCorrect}".`
        : `শুদ্ধ বানানটি হলো "${normCorrect}"।`,
      hint: chName ? `অধ্যায় "${chName}"-এর পাঠ্যবইয়ের বানান মনে করো।` : undefined,
    });
  }

  // 4. Word Meaning (only when 3 unambiguous distractors exist in the same subject)
  const wmList = bank.wordMeaning || [];
  if (wmList.length >= 4) {
    const wmMeanings = wmList.map((w) => w.meaning);
    for (let i = 0; i < wmList.length; i++) {
      const wm = wmList[i];
      if (!wm.word || !wm.meaning) continue;
      const seed = wm.id || `${classId}-${sub.key}-wm-${i}`;
      const distractors = pickDistractors(wm.meaning, wm.word, wmMeanings, seed);
      if (distractors.length < 3) continue;
      const chName = wm.chapterId ? chapterNames.get(wm.chapterId) : undefined;

      pushUnique({
        id: seed,
        classId,
        gradeName,
        subjectKey: sub.key,
        subject: sub.fullName,
        chapterId: wm.chapterId,
        chapterName: chName,
        questionType: "vocabulary",
        typeLabel: isEnglish ? "Word Meaning" : "শব্দার্থ",
        question: isEnglish
          ? `What does the word "${wm.word}" mean?`
          : `‘${wm.word}’ শব্দের সঠিক অর্থ কোনটি?`,
        imageEmoji: "📚",
        options: buildOptionsWithDistractors(wm.meaning, distractors, seed),
        explanation: `‘${wm.word}’ শব্দের অর্থ হলো: "${wm.meaning}"।`,
        hint: chName ? `অধ্যায় "${chName}"-এ শব্দটি কীভাবে ব্যবহৃত হয়েছে মনে করো।` : undefined,
      });
    }
  }

  // 5. Opposite Words
  const owList = bank.oppositeWords || [];
  if (owList.length >= 4) {
    const owOpposites = owList.map((o) => o.opposite);
    for (let i = 0; i < owList.length; i++) {
      const ow = owList[i];
      if (!ow.word || !ow.opposite) continue;
      const seed = ow.id || `${classId}-${sub.key}-ow-${i}`;
      const distractors = pickDistractors(ow.opposite, ow.word, owOpposites, seed);
      if (distractors.length < 3) continue;
      const chName = ow.chapterId ? chapterNames.get(ow.chapterId) : undefined;

      pushUnique({
        id: seed,
        classId,
        gradeName,
        subjectKey: sub.key,
        subject: sub.fullName,
        chapterId: ow.chapterId,
        chapterName: chName,
        questionType: "vocabulary",
        typeLabel: isEnglish ? "Opposite Word" : "বিপরীত শব্দ",
        question: isEnglish
          ? `What is the opposite word of "${ow.word}"?`
          : `‘${ow.word}’ শব্দের বিপরীত শব্দ কোনটি?`,
        imageEmoji: "🔁",
        options: buildOptionsWithDistractors(ow.opposite, distractors, seed),
        explanation: `‘${ow.word}’-এর বিপরীত শব্দ হলো "${ow.opposite}"।`,
      });
    }
  }

  // 6. One Word Expressions
  const oneList = bank.oneWord || [];
  if (oneList.length >= 4) {
    const oneAnswers = oneList.map((o) => o.answer);
    for (let i = 0; i < oneList.length; i++) {
      const one = oneList[i];
      if (!one.phrase || !one.answer) continue;
      const seed = one.id || `${classId}-${sub.key}-one-${i}`;
      const distractors = pickDistractors(one.answer, one.phrase, oneAnswers, seed);
      if (distractors.length < 3) continue;
      const chName = one.chapterId ? chapterNames.get(one.chapterId) : undefined;

      pushUnique({
        id: seed,
        classId,
        gradeName,
        subjectKey: sub.key,
        subject: sub.fullName,
        chapterId: one.chapterId,
        chapterName: chName,
        questionType: "vocabulary",
        typeLabel: isEnglish ? "One-Word" : "এক কথায় প্রকাশ",
        question: isEnglish
          ? `One-word expression for "${one.phrase}":`
          : `এক কথায় প্রকাশ করো: “${one.phrase}”`,
        imageEmoji: "💡",
        options: buildOptionsWithDistractors(one.answer, distractors, seed),
        explanation: `“${one.phrase}” — এক কথায়: "${one.answer}"।`,
      });
    }
  }

  // 7. Relation Symbols (<, >, =) for Math
  for (let i = 0; i < (bank.relationSymbols || []).length; i++) {
    const rs = bank.relationSymbols![i];
    if (!rs.left || !rs.right || !rs.correctSymbol) continue;
    const seed = rs.id || `${classId}-${sub.key}-rs-${i}`;
    const chName = rs.chapterId ? chapterNames.get(rs.chapterId) : undefined;

    pushUnique({
      id: seed,
      classId,
      gradeName,
      subjectKey: sub.key,
      subject: sub.fullName,
      chapterId: rs.chapterId,
      chapterName: chName,
      questionType: "mathSpecial",
      typeLabel: "সম্পর্ক প্রতীক",
      question: `মাঝের খালি ঘরে কোন সম্পর্ক প্রতীকটি বসবে? ${rs.left} [ ? ] ${rs.right}`,
      imageEmoji: "⚖️",
      options: [
        { label: "< (ক্ষুদ্রতর)", isCorrect: rs.correctSymbol === "<" },
        { label: "> (বৃহত্তর)", isCorrect: rs.correctSymbol === ">" },
        { label: "= (সমান)", isCorrect: rs.correctSymbol === "=" },
      ],
      explanation: `সঠিক সম্পর্ক হলো: ${rs.left} ${rs.correctSymbol} ${rs.right}`,
      hint: "বাম পাশের সংখ্যাটি ডান পাশের চেয়ে ছোট (<), বড় (>) নাকি সমান (=) তা তুলনা করো।",
    });
  }

  // 8. In Words for Math
  const iwList = bank.inWords || [];
  if (iwList.length >= 4) {
    const iwTexts = iwList.map((x) => x.inWords);
    for (let i = 0; i < iwList.length; i++) {
      const iw = iwList[i];
      if (!iw.figure || !iw.inWords) continue;
      const seed = iw.id || `${classId}-${sub.key}-iw-${i}`;
      const distractors = pickDistractors(iw.inWords, iw.figure, iwTexts, seed);
      if (distractors.length < 3) continue;
      const chName = iw.chapterId ? chapterNames.get(iw.chapterId) : undefined;

      pushUnique({
        id: seed,
        classId,
        gradeName,
        subjectKey: sub.key,
        subject: sub.fullName,
        chapterId: iw.chapterId,
        chapterName: chName,
        questionType: "mathSpecial",
        typeLabel: "কথায় লেখা",
        question: `‘${iw.figure}’ সংখ্যাটি কথায় লিখলে কোনটি সঠিক হবে?`,
        imageEmoji: "🔢",
        options: buildOptionsWithDistractors(iw.inWords, distractors, seed),
        explanation: `${iw.figure} কথায়: "${iw.inWords}"।`,
      });
    }
  }

  return result;
}

const classPoolCache = new Map<string, QuizQuestion[]>();

export function buildClassQuizPool(
  classId: string,
  subjectFilter: string = "all",
  chapterFilter: string = "all",
  typeFilter: QuizTypeFilter = "all"
): QuizQuestion[] {
  let allForClass = classPoolCache.get(classId);
  if (!allForClass) {
    allForClass = [];
    const subjects = getQuizSubjectsForClass(classId);
    for (const sub of subjects) {
      const bank = DEEP_QUESTION_BANKS[`${classId}-${sub.key}`];
      if (!bank) continue;
      allForClass.push(...extractSubjectQuizItems(classId, sub, bank));
    }
    classPoolCache.set(classId, allForClass);
  }

  return allForClass.filter((q) => {
    if (subjectFilter !== "all" && q.subjectKey !== subjectFilter) return false;
    if (chapterFilter !== "all" && q.chapterId !== chapterFilter) return false;
    if (typeFilter !== "all" && q.questionType !== typeFilter) return false;
    return true;
  });
}

export function pickQuizRound(
  pool: QuizQuestion[],
  roundSize: number = 10,
  shuffle: boolean = false
): QuizQuestion[] {
  if (pool.length <= roundSize) {
    return shuffle ? [...pool].sort(() => Math.random() - 0.5) : [...pool];
  }
  if (!shuffle) return pool.slice(0, roundSize);
  const shuffled = [...pool].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, roundSize);
}
