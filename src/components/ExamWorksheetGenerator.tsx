"use client";

import React, { useState, useEffect } from "react";
import { 
  Printer, 
  Copy, 
  Eye, 
  EyeOff, 
  Plus,
  Trash2,
  ArrowUp,
  ArrowDown,
  RotateCcw,
  Columns2,
  FileText,
  Pencil,
  Save,
  CheckCircle2,
  Sparkles
} from "lucide-react";
import AiExamGeneratorModal from "@/components/AiExamGeneratorModal";
import ChapterMultiSelect from "@/components/ChapterMultiSelect";
import ExamBlueprintPanel from "@/components/ExamBlueprintPanel";
import { Button, IconButton, SegmentedControl } from "@/components/ui";
import { NCTB_CURRICULUM_TOPICS } from "@/data/curriculumTopics";
import { buildRichExamFromPool, buildNctb2026ExamFromPool, buildDynamicExamFromPool } from "@/data/questionPool";
import { getNctb2026Blueprint } from "@/data/nctb2026Blueprints";
import { getDefaultBlueprint, getDefaultSeenConfig, PresetType, calculateBlueprintTotal } from "@/data/blueprintConfig";
import { toBnDigits } from "@/utils/bnDigits";
import { 
  EXAM_DATABASE, 
  CLASS_SUBJECTS_MAP, 
  ExamQuestionItem,
  McqQuestion,
  FillBlankQuestion,
  ShortQuestion,
  BroadQuestion,
  YuktabornoQuestion,
  WordMeaningQuestion,
  TrueFalseQuestion,
  ExamBlueprintConfig,
  SeenBlueprintConfig,
  SeenPassageItem
} from "@/data/examQuestions";

const EXAM_TIME_OPTIONS = [
  "১০ মিনিট",
  "২০ মিনিট",
  "৩০ মিনিট",
  "৪০ মিনিট",
  "৫০ মিনিট",
  "১ ঘণ্টা",
  "১ ঘণ্টা ৩০ মিনিট",
  "২ ঘণ্টা",
  "২ ঘণ্টা ৩০ মিনিট",
] as const;

const EXAM_TYPE_OPTIONS_BANGLA = [
  "১ম প্রান্তিক মূল্যায়ন ২০২৬",
  "২য় প্রান্তিক মূল্যায়ন ২০২৬",
  "৩য় প্রান্তিক মূল্যায়ন ২০২৬",
  "অর্ধবার্ষিক পরীক্ষা ২০২৬",
  "বার্ষিক পরীক্ষা ২০২৬",
  "ধারাবাহিক শিখনকালীন মূল্যায়ন ও কার্যপত্র ২০২৬",
  "ধারাবাহিক মূল্যায়ন ও ক্লাস টেস্ট",
  "দৈনিক অনুশীলন ওয়ার্কশিট",
] as const;

const EXAM_TYPE_OPTIONS_ENGLISH = [
  "1st Terminal Summative Assessment 2026",
  "2nd Terminal Summative Assessment 2026",
  "3rd Terminal Summative Assessment 2026",
  "Half-Yearly Examination 2026",
  "Annual Examination 2026",
  "Continuous Learning Assessment & Worksheet 2026",
  "Continuous Assessment & Class Test",
  "Daily Practice Worksheet",
] as const;

export default function ExamWorksheetGenerator() {
  const [schoolName, setSchoolName] = useState<string>("নারান্দিয়া সরকারি প্রাথমিক বিদ্যালয়");
  const [selectedClassId, setSelectedClassId] = useState<string>("class-3");
  const [selectedSubjectKey, setSelectedSubjectKey] = useState<string>("bangla");
  const [examType, setExamType] = useState<string>("১ম প্রান্তিক মূল্যায়ন ২০২৬");
  const [examTime, setExamTime] = useState<string>("২ ঘণ্টা ৩০ মিনিট");
  const [selectedPreset, setSelectedPreset] = useState<PresetType>("nctb_summative");
  const [blueprint, setBlueprint] = useState<ExamBlueprintConfig>(() => 
    getDefaultBlueprint("class-3", "bangla", "nctb_summative")
  );
  const [seenConfig, setSeenConfig] = useState<SeenBlueprintConfig>(() => 
    getDefaultSeenConfig("class-3", "bangla", "nctb_summative")
  );
  
  // Customization & Layout States
  const [showAnswerKey, setShowAnswerKey] = useState<boolean>(false);
  const [printTeacherCopy, setPrintTeacherCopy] = useState<boolean>(false);
  const [isEditMode, setIsEditMode] = useState<boolean>(false);
  const [paperMode, setPaperMode] = useState<"exam" | "worksheet">("exam");
  const [columnLayout, setColumnLayout] = useState<1 | 2>(1);
  const [fontSize, setFontSize] = useState<"compact" | "normal" | "large">("normal");

  // Feedback states
  const [copied, setCopied] = useState<boolean>(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [isAiModalOpen, setIsAiModalOpen] = useState<boolean>(false);
  const [selectedChapterIds, setSelectedChapterIds] = useState<string[]>([]);
  const [selectedLessonIds, setSelectedLessonIds] = useState<string[]>([]);

  // Available subjects for the active class
  const availableSubjects = CLASS_SUBJECTS_MAP[selectedClassId] || [
    { key: "bangla", name: "বাংলা" },
    { key: "english", name: "English" },
    { key: "math", name: "গণিত" }
  ];

  const currentSubjectObj = availableSubjects.find(s => s.key === selectedSubjectKey) || availableSubjects[0];
  const selectedSubjectName = currentSubjectObj.name;

  // Chapters for the active class and subject
  const subjectTopicsList = NCTB_CURRICULUM_TOPICS[selectedClassId] || [];
  const activeSubjectData = subjectTopicsList.find(s => s.subjectKey === selectedSubjectKey);
  const currentChapters = activeSubjectData?.chapters || [];
  const isEnglish = selectedSubjectKey === "english";
  const unitLabel = isEnglish ? "Unit" : "অধ্যায়";
  const isClass1Or2 = selectedClassId === "pre-primary" || selectedClassId === "class-1" || selectedClassId === "class-2";

  // Active editable exam questions in state initialized with deterministic baseline
  const [activeExam, setActiveExam] = useState<ExamQuestionItem>(() => {
    return EXAM_DATABASE["class-3-bangla"] || EXAM_DATABASE["class-1-bangla"];
  });

  // Load fresh randomized NCTB 2026 blueprint on client mount
  useEffect(() => {
    const initialBp = getDefaultBlueprint("class-3", "bangla", "nctb_summative");
    const initialSeen = getDefaultSeenConfig("class-3", "bangla", "nctb_summative");
    setBlueprint(initialBp);
    setSeenConfig(initialSeen);
    const generated = buildDynamicExamFromPool("class-3", "bangla", initialBp, [], [], initialSeen);
    setActiveExam(generated);
  }, []);

  // Apply Blueprint Preset
  const handleApplyPreset = (preset: PresetType) => {
    setSelectedPreset(preset);
    const isClass1Or2 = selectedClassId === "pre-primary" || selectedClassId === "class-1" || selectedClassId === "class-2";

    if (preset === "nctb_summative") {
      setExamTime(isClass1Or2 ? "১ ঘণ্টা" : "২ ঘণ্টা ৩০ মিনিট");
      setPaperMode(isClass1Or2 ? "worksheet" : "exam");
      setExamType(prev => {
        if (isClass1Or2) {
          return selectedSubjectKey === "english" ? "Continuous Learning Assessment & Worksheet 2026" : "ধারাবাহিক শিখনকালীন মূল্যায়ন ও কার্যপত্র ২০২৬";
        }
        if (prev.includes("প্রান্তিক") || prev.includes("Terminal") || prev.includes("অর্ধবার্ষিক") || prev.includes("Half-Yearly")) {
          return prev;
        }
        return selectedSubjectKey === "english" ? "1st Terminal Summative Assessment 2026" : "১ম প্রান্তিক মূল্যায়ন ২০২৬";
      });
    } else if (preset === "class_test") {
      setExamTime(isClass1Or2 ? "৩০ মিনিট" : "২০ মিনিট");
      setExamType(selectedSubjectKey === "english" ? "Continuous Assessment & Class Test" : "ধারাবাহিক মূল্যায়ন ও ক্লাস টেস্ট");
    } else if (preset === "quiz") {
      setExamTime("২০ মিনিট");
      setExamType(selectedSubjectKey === "english" ? "Daily Practice Worksheet" : "দৈনিক অনুশীলন ওয়ার্কশিট");
    } else if (preset === "annual") {
      setExamTime("২ ঘণ্টা ৩০ মিনিট");
      setExamType(selectedSubjectKey === "english" ? "Annual Examination 2026" : "বার্ষিক পরীক্ষা ২০২৬");
    } else if (preset === "custom") {
      setExamType(selectedSubjectKey === "english" ? "Custom Assessment Examination" : "কাস্টম মূল্যায়ন পরীক্ষা");
    }

    const newBp = getDefaultBlueprint(selectedClassId, selectedSubjectKey, preset);
    const newSeen = getDefaultSeenConfig(selectedClassId, selectedSubjectKey, preset);
    setBlueprint(newBp);
    setSeenConfig(newSeen);
    const generated = buildDynamicExamFromPool(selectedClassId, selectedSubjectKey, newBp, selectedChapterIds, selectedLessonIds, newSeen);
    setActiveExam(generated);
    showToast(
      preset === "nctb_summative" 
        ? `🏛️ এনসিটিবি ২০২৬ সরকারি কাঠামো (${isClass1Or2 ? "৫০ নম্বর" : "৭০ নম্বর"}) প্রস্তুত!`
        : `⏱️ ${preset === "class_test" ? "ক্লাস টেস্ট" : preset === "quiz" ? "কুইজ" : preset === "annual" ? "বার্ষিক পরীক্ষা" : "কাস্টম ব্লুপ্রিন্ট"} প্রস্তুত করা হয়েছে!`
    );
  };

  // Generate directly from current interactive blueprint
  const handleGenerateWithBlueprint = () => {
    const generated = buildDynamicExamFromPool(selectedClassId, selectedSubjectKey, blueprint, selectedChapterIds, selectedLessonIds, seenConfig);
    setActiveExam(generated);
    showToast("🎯 আপনার কাস্টম ব্লুপ্রিন্ট অনুযায়ী প্রশ্নপত্র তৈরি করা হয়েছে!");
  };

  // Reload data when class or subject changes
  const handleClassChange = (newClassId: string) => {
    setSelectedClassId(newClassId);
    const isClass1Or2 = newClassId === "pre-primary" || newClassId === "class-1" || newClassId === "class-2";

    if (selectedPreset === "nctb_summative") {
      setExamTime(isClass1Or2 ? "১ ঘণ্টা" : "২ ঘণ্টা ৩০ মিনিট");
      setPaperMode(isClass1Or2 ? "worksheet" : "exam");
      if (isClass1Or2) {
        setExamType(selectedSubjectKey === "english" ? "Continuous Learning Assessment & Worksheet 2026" : "ধারাবাহিক শিখনকালীন মূল্যায়ন ও কার্যপত্র ২০২৬");
      } else {
        setExamType(prev => {
          if (prev.includes("প্রান্তিক") || prev.includes("Terminal") || prev.includes("অর্ধবার্ষিক") || prev.includes("Half-Yearly")) return prev;
          return selectedSubjectKey === "english" ? "1st Terminal Summative Assessment 2026" : "১ম প্রান্তিক মূল্যায়ন ২০২৬";
        });
      }
    } else if (selectedPreset === "class_test") {
      setExamTime(isClass1Or2 ? "৩০ মিনিট" : "২০ মিনিট");
    }

    const newSubjects = CLASS_SUBJECTS_MAP[newClassId] || [];
    const exists = newSubjects.some(s => s.key === selectedSubjectKey);
    const nextSubKey = exists ? selectedSubjectKey : (newSubjects[0]?.key || "bangla");
    if (!exists) setSelectedSubjectKey(nextSubKey);

    setSelectedChapterIds([]);
    setSelectedLessonIds([]);
    const newBp = getDefaultBlueprint(newClassId, nextSubKey, selectedPreset);
    const newSeen = getDefaultSeenConfig(newClassId, nextSubKey, selectedPreset);
    setBlueprint(newBp);
    setSeenConfig(newSeen);
    const generated = buildDynamicExamFromPool(newClassId, nextSubKey, newBp, [], [], newSeen);
    setActiveExam(generated);
  };

  const handleSubjectChange = (newSubKey: string) => {
    setSelectedSubjectKey(newSubKey);
    setSelectedChapterIds([]);
    setSelectedLessonIds([]);

    if (newSubKey === "english") {
      setExamType(prev => {
        if (prev.includes("২য়") || prev.includes("2nd")) return "2nd Terminal Summative Assessment 2026";
        if (prev.includes("৩য়") || prev.includes("3rd")) return "3rd Terminal Summative Assessment 2026";
        if (prev.includes("অর্ধবার্ষিক") || prev.includes("Half-Yearly")) return "Half-Yearly Examination 2026";
        if (prev.includes("বার্ষিক") || prev.includes("Annual")) return "Annual Examination 2026";
        if (prev.includes("শিখনকালীন") || prev.includes("Continuous Learning")) return "Continuous Learning Assessment & Worksheet 2026";
        if (prev.includes("ক্লাস টেস্ট") || prev.includes("Class Test")) return "Continuous Assessment & Class Test";
        if (prev.includes("ওয়ার্কশিট") || prev.includes("Worksheet")) return "Daily Practice Worksheet";
        return "1st Terminal Summative Assessment 2026";
      });
    } else {
      setExamType(prev => {
        if (prev.includes("2nd") || prev.includes("২য়")) return "২য় প্রান্তিক মূল্যায়ন ২০২৬";
        if (prev.includes("3rd") || prev.includes("৩য়")) return "৩য় প্রান্তিক মূল্যায়ন ২০২৬";
        if (prev.includes("Half-Yearly") || prev.includes("অর্ধবার্ষিক")) return "অর্ধবার্ষিক পরীক্ষা ২০২৬";
        if (prev.includes("Annual") || prev.includes("বার্ষিক")) return "বার্ষিক পরীক্ষা ২০২৬";
        if (prev.includes("Continuous Learning") || prev.includes("শিখনকালীন")) return "ধারাবাহিক শিখনকালীন মূল্যায়ন ও কার্যপত্র ২০২৬";
        if (prev.includes("Class Test") || prev.includes("ক্লাস টেস্ট")) return "ধারাবাহিক মূল্যায়ন ও ক্লাস টেস্ট";
        if (prev.includes("Worksheet") || prev.includes("ওয়ার্কশিট")) return "দৈনিক অনুশীলন ওয়ার্কশিট";
        return "১ম প্রান্তিক মূল্যায়ন ২০২৬";
      });
    }
    const newBp = getDefaultBlueprint(selectedClassId, newSubKey, selectedPreset);
    const newSeen = getDefaultSeenConfig(selectedClassId, newSubKey, selectedPreset);
    setBlueprint(newBp);
    setSeenConfig(newSeen);
    const generated = buildDynamicExamFromPool(selectedClassId, newSubKey, newBp, [], [], newSeen);
    setActiveExam(generated);
  };

  // Reset to fresh questions from rich pool
  const handleResetToDefault = () => {
    const generated = buildDynamicExamFromPool(selectedClassId, selectedSubjectKey, blueprint, selectedChapterIds, selectedLessonIds, seenConfig);
    setActiveExam(generated);
    showToast("বর্তমান কাঠামো অনুযায়ী নতুন প্রশ্ন সেট সাজানো হয়েছে!");
  };

  // AI Exam Generated Handler
  const handleAiExamGenerated = (newExam: ExamQuestionItem, notice?: string) => {
    setActiveExam(newExam);
    setSelectedClassId(newExam.classId);
    setSelectedSubjectKey(newExam.subject);
    const newBp = getDefaultBlueprint(newExam.classId, newExam.subject, "custom");
    const newSeen = getDefaultSeenConfig(newExam.classId, newExam.subject, "custom");
    setBlueprint(newBp);
    setSeenConfig(newSeen);
    setSelectedPreset("custom");
    showToast(notice || "✨ এআই দ্বারা সম্পূর্ণ নতুন প্রশ্নপত্র সফলভাবে প্রস্তুত করা হয়েছে!");
  };

  // Toast Helper
  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  // LocalStorage Draft Save & Load
  const handleSaveDraft = () => {
    try {
      const draftKey = `draft_${selectedClassId}_${selectedSubjectKey}`;
      localStorage.setItem(draftKey, JSON.stringify({
        schoolName,
        examType,
        examTime,
        activeExam
      }));
      showToast("প্রশ্নপত্রের ড্রাফট লোকাল স্টোরেজে সংরক্ষিত হয়েছে!");
    } catch {
      showToast("ড্রাফট সংরক্ষণ ব্যর্থ হয়েছে");
    }
  };

  const handleLoadDraft = () => {
    try {
      const draftKey = `draft_${selectedClassId}_${selectedSubjectKey}`;
      const saved = localStorage.getItem(draftKey);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed.schoolName) setSchoolName(parsed.schoolName);
        if (parsed.examType) {
          const cleanExamType = parsed.examType === "১ম/২য়/৩য় প্রান্তিক সামষ্টিক মূল্যায়ন ২০২৬"
            ? "১ম প্রান্তিক মূল্যায়ন ২০২৬"
            : parsed.examType;
          setExamType(cleanExamType);
        }
        if (parsed.examTime) setExamTime(String(parsed.examTime).replace(/ঘন্টা/g, "ঘণ্টা"));
        if (parsed.activeExam) setActiveExam(parsed.activeExam);
        showToast("সংরক্ষিত ড্রাফট সফলভাবে লোড করা হয়েছে!");
      } else {
        showToast("কোনো সংরক্ষিত ড্রাফট পাওয়া যায়নি");
      }
    } catch {
      showToast("ড্রাফট লোড করা যায়নি");
    }
  };

  // Reordering & Editing Handlers
  const moveItem = <T,>(arr: T[], index: number, direction: "up" | "down"): T[] => {
    const copy = [...arr];
    const targetIdx = direction === "up" ? index - 1 : index + 1;
    if (targetIdx < 0 || targetIdx >= copy.length) return copy;
    const temp = copy[index];
    copy[index] = copy[targetIdx];
    copy[targetIdx] = temp;
    return copy;
  };

  // MCQ Handlers
  const handleUpdateMcq = (idx: number, field: keyof McqQuestion, value: any) => {
    const updated = [...activeExam.mcq];
    updated[idx] = { ...updated[idx], [field]: value };
    setActiveExam({ ...activeExam, mcq: updated });
  };
  const handleUpdateMcqOption = (qIdx: number, optIdx: number, val: string) => {
    const updated = [...activeExam.mcq];
    const opts = [...updated[qIdx].options];
    opts[optIdx] = val;
    updated[qIdx] = { ...updated[qIdx], options: opts };
    setActiveExam({ ...activeExam, mcq: updated });
  };
  const handleAddMcq = () => {
    const newQ: McqQuestion = {
      id: `mcq-custom-${Date.now()}`,
      question: "নতুন বহুনির্বাচনি প্রশ্ন লিখুন...",
      options: ["বিকল্প ক", "বিকল্প খ", "বিকল্প গ", "বিকল্প ঘ"],
      answer: "বিকল্প ক",
      marks: 2
    };
    setActiveExam({ ...activeExam, mcq: [...activeExam.mcq, newQ] });
  };
  const handleDeleteMcq = (idx: number) => {
    setActiveExam({ ...activeExam, mcq: activeExam.mcq.filter((_, i) => i !== idx) });
  };

  // Fill in blanks Handlers
  const handleUpdateFill = (idx: number, field: keyof FillBlankQuestion, value: any) => {
    const updated = [...activeExam.fillInTheBlanks];
    updated[idx] = { ...updated[idx], [field]: value };
    setActiveExam({ ...activeExam, fillInTheBlanks: updated });
  };
  const handleAddFill = () => {
    const newF: FillBlankQuestion = {
      id: `fill-custom-${Date.now()}`,
      sentence: "বাক্যের নির্দিষ্ট অংশ ____ পূরণ করুন।",
      answer: "সঠিক শব্দ",
      marks: 2
    };
    setActiveExam({ ...activeExam, fillInTheBlanks: [...activeExam.fillInTheBlanks, newF] });
  };
  const handleDeleteFill = (idx: number) => {
    setActiveExam({ ...activeExam, fillInTheBlanks: activeExam.fillInTheBlanks.filter((_, i) => i !== idx) });
  };

  // Matching Handlers
  const handleUpdateMatchingLeft = (idx: number, val: string) => {
    const left = [...activeExam.matching.left];
    left[idx] = val;
    setActiveExam({ ...activeExam, matching: { ...activeExam.matching, left } });
  };
  const handleUpdateMatchingRight = (idx: number, val: string) => {
    const right = [...activeExam.matching.right];
    right[idx] = val;
    setActiveExam({ ...activeExam, matching: { ...activeExam.matching, right } });
  };
  const handleAddMatchingRow = () => {
    setActiveExam({
      ...activeExam,
      matching: {
        ...activeExam.matching,
        left: [...activeExam.matching.left, "বাম পাশের তথ্য"],
        right: [...activeExam.matching.right, "ডান পাশের তথ্য"],
        marks: (activeExam.matching.marks || 4) + 1
      }
    });
  };
  const handleDeleteMatchingRow = (idx: number) => {
    if (activeExam.matching.left.length <= 1) return;
    setActiveExam({
      ...activeExam,
      matching: {
        ...activeExam.matching,
        left: activeExam.matching.left.filter((_, i) => i !== idx),
        right: activeExam.matching.right.filter((_, i) => i !== idx),
        marks: Math.max(1, (activeExam.matching.marks || 4) - 1)
      }
    });
  };

  // Short Question Handlers
  const handleUpdateShort = (idx: number, field: keyof ShortQuestion, value: any) => {
    const updated = [...activeExam.shortQuestions];
    updated[idx] = { ...updated[idx], [field]: value };
    setActiveExam({ ...activeExam, shortQuestions: updated });
  };
  const handleAddShort = () => {
    const newQ: ShortQuestion = {
      id: `short-custom-${Date.now()}`,
      question: "নতুন সংক্ষিপ্ত প্রশ্ন লিখুন...",
      answer: "সংক্ষিপ্ত প্রশ্নের নমুনা উত্তর।",
      marks: 3
    };
    setActiveExam({ ...activeExam, shortQuestions: [...activeExam.shortQuestions, newQ] });
  };
  const handleDeleteShort = (idx: number) => {
    setActiveExam({ ...activeExam, shortQuestions: activeExam.shortQuestions.filter((_, i) => i !== idx) });
  };

  // Broad Question Handlers
  const handleUpdateBroad = (idx: number, field: keyof BroadQuestion, value: any) => {
    const updated = [...activeExam.broadQuestions];
    updated[idx] = { ...updated[idx], [field]: value };
    setActiveExam({ ...activeExam, broadQuestions: updated });
  };
  const handleAddBroad = () => {
    const newB: BroadQuestion = {
      id: `broad-custom-${Date.now()}`,
      question: "নতুন বর্ণনামূলক অথবা সমস্যা সমাধান প্রশ্ন লিখুন...",
      answer: "বর্ণনামূলক প্রশ্নের বিস্তারিত উত্তর।",
      marks: 5
    };
    setActiveExam({ ...activeExam, broadQuestions: [...activeExam.broadQuestions, newB] });
  };
  const handleDeleteBroad = (idx: number) => {
    setActiveExam({ ...activeExam, broadQuestions: activeExam.broadQuestions.filter((_, i) => i !== idx) });
  };

  // Yuktaborno Handlers
  const handleUpdateYukta = (idx: number, field: keyof YuktabornoQuestion, value: any) => {
    const updated = [...(activeExam.yuktaborno || [])];
    updated[idx] = { ...updated[idx], [field]: value };
    setActiveExam({ ...activeExam, yuktaborno: updated });
  };
  const handleAddYukta = () => {
    const newY: YuktabornoQuestion = {
      id: `yukta-custom-${Date.now()}`,
      cluster: "ক্ষ",
      breakdown: "ক + ষ",
      word: "শিক্ষক",
      sentence: "শিক্ষক আমাদের আদর্শ পথ দেখান।",
      marks: 1
    };
    setActiveExam({ ...activeExam, yuktaborno: [...(activeExam.yuktaborno || []), newY] });
  };
  const handleDeleteYukta = (idx: number) => {
    setActiveExam({ ...activeExam, yuktaborno: (activeExam.yuktaborno || []).filter((_, i) => i !== idx) });
  };

  // Word Meaning Handlers
  const handleUpdateWord = (idx: number, field: keyof WordMeaningQuestion, value: any) => {
    const updated = [...(activeExam.wordMeaning || [])];
    updated[idx] = { ...updated[idx], [field]: value };
    setActiveExam({ ...activeExam, wordMeaning: updated });
  };
  const handleAddWord = () => {
    const newW: WordMeaningQuestion = {
      id: `word-custom-${Date.now()}`,
      word: "নতুন শব্দ",
      meaning: "শব্দের সহজ অর্থ",
      marks: 2
    };
    setActiveExam({ ...activeExam, wordMeaning: [...(activeExam.wordMeaning || []), newW] });
  };
  const handleDeleteWord = (idx: number) => {
    setActiveExam({ ...activeExam, wordMeaning: (activeExam.wordMeaning || []).filter((_, i) => i !== idx) });
  };

  // True / False Handlers (NCTB 2026 Official Item)
  const handleUpdateTrueFalse = (idx: number, field: keyof TrueFalseQuestion, value: any) => {
    const updated = [...(activeExam.trueFalse || [])];
    updated[idx] = { ...updated[idx], [field]: value };
    setActiveExam({ ...activeExam, trueFalse: updated });
  };
  const handleAddTrueFalse = () => {
    const newTf: TrueFalseQuestion = {
      id: `tf-custom-${Date.now()}`,
      statement: "নতুন বিবৃতি লিখুন...",
      isTrue: true,
      answer: "শুদ্ধ",
      marks: 1
    };
    setActiveExam({ ...activeExam, trueFalse: [...(activeExam.trueFalse || []), newTf] });
  };
  const handleDeleteTrueFalse = (idx: number) => {
    setActiveExam({ ...activeExam, trueFalse: (activeExam.trueFalse || []).filter((_, i) => i !== idx) });
  };

  // Real-time Dynamic Marks Calculation
  const mcqMarks = activeExam.mcq.reduce((acc, m) => acc + (Number(m.marks) || 0), 0);
  const fillMarks = activeExam.fillInTheBlanks.reduce((acc, f) => acc + (Number(f.marks) || 0), 0);
  const tfMarks = (activeExam.trueFalse || []).reduce((acc, tf) => acc + (Number(tf.marks) || 0), 0);
  const matchMarks = activeExam.matching.left.length > 0 ? (Number(activeExam.matching.marks) || 5) : 0;
  const yuktaMarks = (activeExam.yuktaborno || []).reduce((acc, y) => acc + (Number(y.marks) || 0), 0);
  const wordMarks = (activeExam.wordMeaning || []).reduce((acc, w) => acc + (Number(w.marks) || 0), 0);
  const shortMarks = activeExam.shortQuestions.reduce((acc, s) => acc + (Number(s.marks) || 0), 0);
  const broadMarks = activeExam.broadQuestions.reduce((acc, b) => acc + (Number(b.marks) || 0), 0);
  const rearrangeMarks = (activeExam.rearrange || []).reduce((acc, r) => acc + (Number(r.marks) || 0), 0);
  const oppositeMarks = (activeExam.oppositeWords || []).reduce((acc, o) => acc + (Number(o.marks) || 0), 0);
  const poemMarks = (activeExam.poemCompletion || []).reduce((acc, p) => acc + (Number(p.marks) || 0), 0);
  const oneWordMarks = (activeExam.oneWord || []).reduce((acc, o) => acc + (Number(o.marks) || 0), 0);
  const synonymMarks = (activeExam.synonyms || []).reduce((acc, s) => acc + (Number(s.marks) || 0), 0);
  const puncMarks = (activeExam.punctuation || []).reduce((acc, p) => acc + (Number(p.marks) || 0), 0);
  const whMarks = (activeExam.whQuestions || []).reduce((acc, w) => acc + (Number(w.marks) || 0), 0);
  const transMarks = (activeExam.translation || []).reduce((acc, t) => acc + (Number(t.marks) || 0), 0);
  const spellMarks = (activeExam.spelling || []).reduce((acc, s) => acc + (Number(s.marks) || 0), 0);
  const dialMarks = (activeExam.dialogue || []).reduce((acc, d) => acc + (Number(d.marks) || 0), 0);
  const formMarks = (activeExam.formFillup || []).reduce((acc, f) => acc + (Number(f.marks) || 0), 0);
  const mentalMarks = (activeExam.mentalMath || []).reduce((acc, m) => acc + (Number(m.marks) || 0), 0);
  const relationMarks = (activeExam.relationSymbols || []).reduce((acc, r) => acc + (Number(r.marks) || 0), 0);
  const placeValMarks = (activeExam.placeValue || []).reduce((acc, pv) => acc + (Number(pv.marks) || 0), 0);
  const inWordsMarks = (activeExam.inWords || []).reduce((acc, iw) => acc + (Number(iw.marks) || 0), 0);
  const geomMarks = (activeExam.geometry || []).reduce((acc, g) => acc + (Number(g.marks) || 0), 0);
  const timeMeasMarks = (activeExam.timeMeasurement || []).reduce((acc, tm) => acc + (Number(tm.marks) || 0), 0);
  const classMarks = (activeExam.classification || []).reduce((acc, c) => acc + (Number(c.marks) || 0), 0);
  const diffMarks = (activeExam.differences || []).reduce((acc, df) => acc + (Number(df.marks) || 0), 0);
  const causeMarks = (activeExam.causeEffect || []).reduce((acc, ce) => acc + (Number(ce.marks) || 0), 0);

  // 📖 Seen Comprehension Marks (শুধুমাত্র ইংরেজি বিষয়ের জন্য প্রযোজ্য)
  const hasSeenSubject = selectedSubjectKey === "english";
  const seenPassage = hasSeenSubject ? activeExam.seenPassage : undefined;
  const seenMcqMarks = (seenPassage?.mcq || []).reduce((acc, m) => acc + (Number(m.marks) || 0), 0);
  const seenFillMarks = (seenPassage?.fillInTheBlanks || []).reduce((acc, f) => acc + (Number(f.marks) || 0), 0);
  const seenTfMarks = (seenPassage?.trueFalse || []).reduce((acc, tf) => acc + (Number(tf.marks) || 0), 0);
  const seenShortMarks = (seenPassage?.shortQuestions || []).reduce((acc, s) => acc + (Number(s.marks) || 0), 0);
  const seenTotalMarks = seenMcqMarks + seenFillMarks + seenTfMarks + seenShortMarks;

  const calculatedTotalMarks = (seenPassage ? seenTotalMarks : 0) + mcqMarks + fillMarks + tfMarks + matchMarks + yuktaMarks + wordMarks + shortMarks + broadMarks + rearrangeMarks + oppositeMarks + poemMarks + oneWordMarks + synonymMarks + puncMarks + whMarks + transMarks + spellMarks + dialMarks + formMarks + mentalMarks + relationMarks + placeValMarks + inWordsMarks + geomMarks + timeMeasMarks + classMarks + diffMarks + causeMarks;

  const calculatedTotalQuestions =
    (seenPassage
      ? seenPassage.mcq.length + seenPassage.fillInTheBlanks.length + (seenPassage.trueFalse?.length || 0) + seenPassage.shortQuestions.length
      : 0) +
    activeExam.mcq.length +
    activeExam.fillInTheBlanks.length +
    (activeExam.trueFalse?.length || 0) +
    (activeExam.matching.left.length > 0 ? 1 : 0) +
    (activeExam.wordMeaning?.length || 0) +
    (activeExam.yuktaborno?.length || 0) +
    activeExam.shortQuestions.length +
    activeExam.broadQuestions.length +
    (activeExam.rearrange?.length || 0) +
    (activeExam.oppositeWords?.length || 0) +
    (activeExam.poemCompletion?.length || 0) +
    (activeExam.oneWord?.length || 0) +
    (activeExam.synonyms?.length || 0) +
    (activeExam.punctuation?.length || 0) +
    (activeExam.whQuestions?.length || 0) +
    (activeExam.translation?.length || 0) +
    (activeExam.spelling?.length || 0) +
    (activeExam.dialogue?.length || 0) +
    (activeExam.formFillup?.length || 0) +
    (activeExam.mentalMath?.length || 0) +
    (activeExam.relationSymbols?.length || 0) +
    (activeExam.placeValue?.length || 0) +
    (activeExam.inWords?.length || 0) +
    (activeExam.geometry?.length || 0) +
    (activeExam.timeMeasurement?.length || 0) +
    (activeExam.classification?.length || 0) +
    (activeExam.differences?.length || 0) +
    (activeExam.causeEffect?.length || 0);

  // Dynamic selected marks & question count from active blueprint (always live while selecting/customizing)
  const { totalMarks: blueprintTotalMarks } = calculateBlueprintTotal(blueprint, seenConfig);

  const fmtNum = (val: number | string) => (isEnglish ? String(val) : toBnDigits(val));
  const formatExamTimeForPaper = (timeStr: string) => {
    if (!isEnglish) return timeStr;
    const map: Record<string, string> = {
      "১০ মিনিট": "10 minutes",
      "২০ মিনিট": "20 minutes",
      "৩০ মিনিট": "30 minutes",
      "৪০ মিনিট": "40 minutes",
      "৫০ মিনিট": "50 minutes",
      "১ ঘণ্টা": "1 hour",
      "১ ঘণ্টা ৩০ মিনিট": "1 hour 30 minutes",
      "২ ঘণ্টা": "2 hours",
      "২ ঘণ্টা ৩০ মিনিট": "2 hours 30 minutes",
    };
    return map[timeStr] || timeStr;
  };
  const listStyleObj = isEnglish ? { listStyleType: "decimal" as const } : { listStyleType: "bengali" as const };
  const hasAnswerRendered = showAnswerKey || printTeacherCopy;
  const ansPrintBlock = showAnswerKey
    ? (!printTeacherCopy ? "print:hidden" : "")
    : (printTeacherCopy ? "hidden print:block" : "hidden print:hidden");
  const ansPrintInlineBlock = showAnswerKey
    ? (!printTeacherCopy ? "print:hidden" : "")
    : (printTeacherCopy ? "hidden print:inline-block" : "hidden print:hidden");
  const ansPrintInline = showAnswerKey
    ? (!printTeacherCopy ? "print:hidden" : "")
    : (printTeacherCopy ? "hidden print:inline" : "hidden print:hidden");

  useEffect(() => {
    const handleAfterPrint = () => setPrintTeacherCopy(false);
    window.addEventListener("afterprint", handleAfterPrint);
    return () => window.removeEventListener("afterprint", handleAfterPrint);
  }, []);

  const classLabelText = 
    selectedClassId === "pre-primary" ? (isEnglish ? "Pre-Primary (4+ & 5+ Combined)" : "প্রাক-প্রাথমিক (৪+ ও ৫+ সমন্বিত)") :
    selectedClassId === "class-1" ? (isEnglish ? "Class 1" : "১ম শ্রেণি") : 
    selectedClassId === "class-2" ? (isEnglish ? "Class 2" : "২য় শ্রেণি") : 
    selectedClassId === "class-3" ? (isEnglish ? "Class 3" : "৩য় শ্রেণি") : 
    selectedClassId === "class-4" ? (isEnglish ? "Class 4" : "৪র্থ শ্রেণি") : (isEnglish ? "Class 5" : "৫ম শ্রেণি");

  // Browser Print (Student Copy vs Teacher Solution Copy)
  const handlePrint = (withAnswers: boolean = false) => {
    setToastMessage(null);
    setPrintTeacherCopy(withAnswers);
    setTimeout(() => {
      window.print();
    }, 90);
  };

  const stripMatchingPrefix = (text: string) =>
    (text || "").replace(/^\s*(?:\([ক-ঙ০-৯0-9a-eivx]+\)|[ক-ঙ০-৯0-9a-e]+[.)।])\s*/i, "").trim();

  const getRightMatchLabel = (idx: number) =>
    isEnglish
      ? String.fromCharCode(97 + idx)
      : ["ক", "খ", "গ", "ঘ", "ঙ", "চ", "ছ", "জ", "ঝ", "ঞ"][idx] || toBnDigits(idx + 1);

  const getFormattedMatchingAnswers = () => {
    const leftClean = activeExam.matching.left.map(stripMatchingPrefix);
    const rightClean = activeExam.matching.right.map(stripMatchingPrefix);
    if (!activeExam.matching.answers || activeExam.matching.answers.length === 0) {
      return leftClean.map(
        (l, i) => `(${fmtNum(i + 1)}) ${l} — (${getRightMatchLabel(i)}) ${rightClean[i] || ""}`
      );
    }
    return activeExam.matching.answers.map((ans) => {
      let parts = ans.split(/\s*(?:—|–|->|→)\s*/);
      if (parts.length < 2) {
        parts = ans.split(/\s*(?:\+|:)\s*/);
      }
      if (parts.length >= 2) {
        const lText = stripMatchingPrefix(parts[0]);
        const rText = stripMatchingPrefix(parts.slice(1).join(" "));
        const lIdx = leftClean.findIndex((item) => item === lText);
        const rIdx = rightClean.findIndex((item) => item === rText);
        if (lIdx !== -1 && rIdx !== -1) {
          return `(${fmtNum(lIdx + 1)}) ${lText} — (${getRightMatchLabel(rIdx)}) ${rText}`;
        }
      }
      return ans;
    });
  };

  // Copy Plain Text
  const handleCopy = () => {
    let secIndex = (hasSeenSubject && activeExam.seenPassage) ? 5 : 1;
    let questionsText = "";

    const appendPoemToCopy = () => {
      if (activeExam.poemCompletion && activeExam.poemCompletion.length > 0) {
        const poemHeading = isEnglish
          ? "Write the lines of the rhyme/poem from memory:"
          : isEarlyBanglaRhyme
          ? "ছড়াটি মুখস্থ লেখো:"
          : "কবিতা ও কবির নামসহ নির্ধারিত চরণগুলো লেখো:";
        questionsText += `\n${fmtNum(secIndex++)}. ${poemHeading}\n` +
          activeExam.poemCompletion.map((p, i) => `(${fmtNum(i + 1)}) ${p.prompt}`).join("\n") + "\n";
      }
    };

    if (hasSeenSubject && activeExam.seenPassage) {
      const sp = activeExam.seenPassage;
      questionsText += `PART - A: SEEN COMPREHENSION (Mark: ${seenTotalMarks})\n` +
        `Read the text carefully and answer questions 1, 2, 3 and 4:\n` +
        `"${sp.sourceText}"\n\n` +
        `1. Choose the best answer from the alternatives:\n` +
        sp.mcq.map((m, i) => `   (${String.fromCharCode(97 + i)}) ${m.question}\n      i) ${m.options[0]}  ii) ${m.options[1]}  iii) ${m.options[2]}  iv) ${m.options[3]}`).join("\n") + "\n\n" +
        `2. Fill in the blanks with the given words from the box [${sp.clues.join(", ")}]:\n` +
        sp.fillInTheBlanks.map((f, i) => `   (${String.fromCharCode(97 + i)}) ${f.sentence}`).join("\n") + "\n\n" +
        `3. Write 'True' or 'False':\n` +
        sp.trueFalse.map((tf, i) => `   (${String.fromCharCode(97 + i)}) ${tf.statement}`).join("\n") + "\n\n" +
        `4. Answer the following short questions:\n` +
        sp.shortQuestions.map((q, i) => `   (${String.fromCharCode(97 + i)}) ${q.question}`).join("\n") + "\n\n" +
        `PART - B: GRAMMAR, VOCABULARY & WRITING\n`;
    }

    if (isBanglaSubject) {
      appendPoemToCopy();
    }

    if (activeExam.mcq.length > 0) {
      questionsText += `\n${fmtNum(secIndex++)}. ${isEnglish ? "Choose the correct answer:" : "সঠিক উত্তরটি খাতায় লেখো:"}\n` +
        activeExam.mcq.map((m, i) => `(${fmtNum(i + 1)}) ${m.question}\n   ${isEnglish ? "a." : "ক."} ${m.options[0]}   ${isEnglish ? "b." : "খ."} ${m.options[1]}   ${isEnglish ? "c." : "গ."} ${m.options[2]}   ${isEnglish ? "d." : "ঘ."} ${m.options[3]}`).join("\n") + "\n";
    }

    if (activeExam.fillInTheBlanks.length > 0) {
      questionsText += `\n${fmtNum(secIndex++)}. ${isEnglish ? "Fill in the blanks:" : "উপযুক্ত শব্দ দিয়ে শূন্যস্থান পূরণ করো:"}\n` +
        activeExam.fillInTheBlanks.map((f, i) => `(${fmtNum(i + 1)}) ${f.sentence}`).join("\n") + "\n";
    }

    if (activeExam.trueFalse && activeExam.trueFalse.length > 0) {
      questionsText += `\n${fmtNum(secIndex++)}. ${isEnglish ? "Write True or False:" : "সত্য হলে 'শুদ্ধ' এবং মিথ্যা হলে 'অশুদ্ধ' লেখো:"}\n` +
        activeExam.trueFalse.map((tf, i) => `(${fmtNum(i + 1)}) ${tf.statement}`).join("\n") + "\n";
    }

    if (activeExam.matching.left.length > 0) {
      questionsText += `\n${fmtNum(secIndex++)}. ${isEnglish ? "Match Column A with Column B:" : "বাম পাশের সাথে ডান পাশ মিল করো:"}\n` +
        activeExam.matching.left.map((l, i) => `(${fmtNum(i + 1)}) ${stripMatchingPrefix(l)}  |  (${getRightMatchLabel(i)}) ${stripMatchingPrefix(activeExam.matching.right[i] || "")}`).join("\n") + "\n";
    }

    if (activeExam.wordMeaning && activeExam.wordMeaning.length > 0) {
      questionsText += `\n${fmtNum(secIndex++)}. ${isEnglish ? "Write the word meanings:" : "শব্দার্থ লেখো:"}\n` +
        activeExam.wordMeaning.map((w, i) => `(${fmtNum(i + 1)}) ${w.word}`).join("\n") + "\n";
    }

    if (activeExam.yuktaborno && activeExam.yuktaborno.length > 0) {
      questionsText += `\n${fmtNum(secIndex++)}. যুক্তবর্ণ ভেঙে শব্দ ও বাক্যে প্রয়োগ করো:\n` +
        activeExam.yuktaborno.map((y, i) => `(${fmtNum(i + 1)}) ${y.cluster}`).join("\n") + "\n";
    }

    if (activeExam.rearrange && activeExam.rearrange.length > 0) {
      questionsText += `\n${fmtNum(secIndex++)}. ${isEnglish ? "Rearrange the words into sentences:" : "সাজিয়ে লেখো:"}\n` +
        activeExam.rearrange.map((r, i) => `(${fmtNum(i + 1)}) ${r.jumbled}`).join("\n") + "\n";
    }

    if (activeExam.oppositeWords && activeExam.oppositeWords.length > 0) {
      questionsText += `\n${fmtNum(secIndex++)}. ${isEnglish ? "Write the opposite words:" : "বিপরীত শব্দ লেখো:"}\n` +
        activeExam.oppositeWords.map((o, i) => `(${fmtNum(i + 1)}) ${o.word}`).join("\n") + "\n";
    }

    if (activeExam.shortQuestions.length > 0) {
      questionsText += `\n${fmtNum(secIndex++)}. ${isEnglish ? "Answer the following short questions:" : "সংক্ষিপ্ত প্রশ্নের উত্তর দাও:"}\n` +
        activeExam.shortQuestions.map((q, i) => `(${fmtNum(i + 1)}) ${q.question}`).join("\n") + "\n";
    }

    if (activeExam.broadQuestions.length > 0) {
      const broadHeading = isEnglish
        ? "Answer the following descriptive questions:"
        : selectedSubjectKey === "math"
        ? "সমস্যা সমাধান ও বর্ণনামূলক প্রশ্ন:"
        : "বর্ণনামূলক প্রশ্নের উত্তর দাও:";
      questionsText += `\n${fmtNum(secIndex++)}. ${broadHeading}\n` +
        activeExam.broadQuestions.map((b, i) => `(${fmtNum(i + 1)}) ${b.question}`).join("\n") + "\n";
    }

    if (!isBanglaSubject) {
      appendPoemToCopy();
    }

    if (activeExam.oneWord && activeExam.oneWord.length > 0) {
      questionsText += `\n${fmtNum(secIndex++)}. ${isEnglish ? "Write in one word:" : "এক কথায় প্রকাশ করো:"}\n` +
        activeExam.oneWord.map((o, i) => `(${fmtNum(i + 1)}) ${o.phrase}`).join("\n") + "\n";
    }

    if (activeExam.synonyms && activeExam.synonyms.length > 0) {
      questionsText += `\n${fmtNum(secIndex++)}. ${isEnglish ? "Write a synonym for each word:" : "প্রদত্ত শব্দগুলোর সমার্থক শব্দ লেখো:"}\n` +
        activeExam.synonyms.map((s, i) => `(${fmtNum(i + 1)}) ${s.word}`).join("\n") + "\n";
    }

    if (activeExam.punctuation && activeExam.punctuation.length > 0) {
      questionsText += `\n${fmtNum(secIndex++)}. ${isEnglish ? "Rewrite the sentences using capital letters and correct punctuation marks:" : "সঠিক বিরামচিহ্ন (যতিচিহ্ন) ব্যবহার করে বাক্য বা অনুচ্ছেদটি পুনরায় লেখো:"}\n` +
        activeExam.punctuation.map((p, i) => `(${fmtNum(i + 1)}) ${p.unpunctuated}`).join("\n") + "\n";
    }

    if (activeExam.whQuestions && activeExam.whQuestions.length > 0) {
      questionsText += `\n${fmtNum(secIndex++)}. Make Wh-questions from the given sentences with the underlined words:\n` +
        activeExam.whQuestions.map((w, i) => `(${fmtNum(i + 1)}) ${w.statement}${w.underlined ? ` [Underlined: ${w.underlined}]` : ""}`).join("\n") + "\n";
    }

    if (activeExam.translation && activeExam.translation.length > 0) {
      questionsText += `\n${fmtNum(secIndex++)}. ${isEnglish ? "Translate the sentences into English / Bengali:" : "বাক্যগুলোর অনুবাদ লেখো:"}\n` +
        activeExam.translation.map((t, i) => `(${fmtNum(i + 1)}) ${t.source}`).join("\n") + "\n";
    }

    if (activeExam.spelling && activeExam.spelling.length > 0) {
      questionsText += `\n${fmtNum(secIndex++)}. ${isEnglish ? "Correct the spelling errors:" : "সঠিক বানানটি চিহ্নিত করো বা শুদ্ধ করে লেখো:"}\n` +
        activeExam.spelling.map((sp, i) => `(${fmtNum(i + 1)}) ${sp.incorrect}`).join("\n") + "\n";
    }

    if (activeExam.dialogue && activeExam.dialogue.length > 0) {
      questionsText += `\n${fmtNum(secIndex++)}. ${isEnglish ? "Complete the conversation:" : "কথোপকথনটির খালি অংশ পূরণ করো:"}\n` +
        activeExam.dialogue.map((d, i) => {
          const lines = d.conversation.map((line) => `   ${line.speaker}: ${line.isBlank ? "________________________" : line.text}`).join("\n");
          return `(${fmtNum(i + 1)})${d.context ? ` (${d.context})` : ""}\n${lines}`;
        }).join("\n\n") + "\n";
    }

    if (activeExam.formFillup && activeExam.formFillup.length > 0) {
      questionsText += `\n${fmtNum(secIndex++)}. ${isEnglish ? "Fill in the following form:" : "প্রদত্ত তথ্যের আলোকে ফরমটি পূরণ করো:"}\n` +
        activeExam.formFillup.map((f, i) => `(${fmtNum(i + 1)}) ${f.formTitle}\n` + f.fields.map((fl) => `   ${fl.label}: ____________________`).join("\n")).join("\n\n") + "\n";
    }

    if (activeExam.mentalMath && activeExam.mentalMath.length > 0) {
      questionsText += `\n${fmtNum(secIndex++)}. সংক্ষেপে উত্তর দাও / মুখে মুখে গণনা করো:\n` +
        activeExam.mentalMath.map((mm, i) => `(${fmtNum(i + 1)}) ${mm.problem}`).join("\n") + "\n";
    }

    if (activeExam.relationSymbols && activeExam.relationSymbols.length > 0) {
      questionsText += `\n${fmtNum(secIndex++)}. খালি ঘরে সঠিক সম্পর্ক প্রতীক (<, > বা =) বসাও:\n` +
        activeExam.relationSymbols.map((rs, i) => `(${fmtNum(i + 1)}) ${rs.left} [   ] ${rs.right}`).join("\n") + "\n";
    }

    if (activeExam.placeValue && activeExam.placeValue.length > 0) {
      questionsText += `\n${fmtNum(secIndex++)}. চিহ্নিত অঙ্কের স্থানীয় মান নির্ণয় করো:\n` +
        activeExam.placeValue.map((pv, i) => `(${fmtNum(i + 1)}) সংখ্যা: ${pv.number} (অঙ্ক: ${pv.digit})`).join("\n") + "\n";
    }

    if (activeExam.inWords && activeExam.inWords.length > 0) {
      questionsText += `\n${fmtNum(secIndex++)}. সংখ্যাগুলো কথায় লেখো:\n` +
        activeExam.inWords.map((iw, i) => `(${fmtNum(i + 1)}) ${iw.figure}`).join("\n") + "\n";
    }

    if (activeExam.geometry && activeExam.geometry.length > 0) {
      questionsText += `\n${fmtNum(secIndex++)}. চিত্রসহ সংজ্ঞা লেখো ও চিত্র অঙ্কন করো:\n` +
        activeExam.geometry.map((g, i) => `(${fmtNum(i + 1)}) ${g.drawInstruction}`).join("\n") + "\n";
    }

    if (activeExam.timeMeasurement && activeExam.timeMeasurement.length > 0) {
      questionsText += `\n${fmtNum(secIndex++)}. সময় ও পরিমাপের সমস্যার সমাধান করো:\n` +
        activeExam.timeMeasurement.map((tm, i) => `(${fmtNum(i + 1)}) ${tm.problem}`).join("\n") + "\n";
    }

    if (activeExam.classification && activeExam.classification.length > 0) {
      questionsText += `\n${fmtNum(secIndex++)}. উপাদানগুলো সঠিক ছকে পৃথক করে লেখো:\n` +
        activeExam.classification.map((cl, i) => `(${fmtNum(i + 1)}) ${cl.title}\n   উপাদান তালিকা: ${cl.items.join(" , ")}\n   ছক: [ ${cl.columns.map(c => c.name).join("  |  ")} ]`).join("\n\n") + "\n";
    }

    if (activeExam.differences && activeExam.differences.length > 0) {
      const diffTitle = activeExam.differences.length === 1
        ? `${activeExam.differences[0]?.itemA} ও ${activeExam.differences[0]?.itemB}-এর মধ্যে পার্থক্য লেখো:`
        : "নিচের বিষয়গুলোর মধ্যে পার্থক্য লেখো:";
      questionsText += `\n${fmtNum(secIndex++)}. ${diffTitle}\n` +
        activeExam.differences.map((df, i) => `(${fmtNum(i + 1)}) ${df.itemA} ও ${df.itemB}`).join("\n") + "\n";
    }

    if (activeExam.causeEffect && activeExam.causeEffect.length > 0) {
      const ceTitle = activeExam.causeEffect.length === 1
        ? `${activeExam.causeEffect[0]?.topic}-এর কারণ ও ফলাফল (প্রভাব) লেখো:`
        : "নিচের বিষয়গুলোর কারণ ও ফলাফল (প্রভাব) লেখো:";
      questionsText += `\n${fmtNum(secIndex++)}. ${ceTitle}\n` +
        activeExam.causeEffect.map((ce, i) => `(${fmtNum(i + 1)}) ${ce.topic}`).join("\n") + "\n";
    }

    const chaptersText = selectedChapterIds.length === 0 || selectedChapterIds.length === currentChapters.length
      ? (isEnglish ? "All Units" : "সম্পূর্ণ বই")
      : selectedLessonIds.length > 0
      ? (isEnglish
          ? `${selectedChapterIds.length} Unit(s) (${selectedLessonIds.length} Lesson(s))`
          : `${fmtNum(selectedChapterIds.length)}টি ${unitLabel} (${fmtNum(selectedLessonIds.length)}টি Lesson)`)
      : (isEnglish
          ? `${selectedChapterIds.length} Unit(s)`
          : `${fmtNum(selectedChapterIds.length)}টি ${unitLabel}`);

    const metaLines = isEnglish
      ? `Class: ${classLabelText} | Subject: ${selectedSubjectName} | ${unitLabel}: ${chaptersText}\nTime: ${formatExamTimeForPaper(examTime)} | Full Marks: ${fmtNum(calculatedTotalMarks)}`
      : `শ্রেণি: ${classLabelText} | বিষয়: ${selectedSubjectName} | ${unitLabel}: ${chaptersText}\nসময়: ${examTime} | পূর্ণমান: ${fmtNum(calculatedTotalMarks)}`;

    const text = `
${schoolName}
${examType}
${metaLines}

${questionsText.trim()}
    `.trim();

    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
    showToast("ক্লিপবোর্ডে কপি করা হয়েছে!");
  };

  // Font size classes for paper sheet
  const fontSizeClasses = {
    compact: "text-xs sm:text-xs leading-snug",
    normal: "text-xs sm:text-sm leading-relaxed",
    large: "text-sm sm:text-base leading-loose"
  }[fontSize];

  let questionSectionCounter = seenPassage ? 5 : 1;
  const isBanglaSubject = selectedSubjectKey === "bangla";
  const isEarlyBanglaRhyme = selectedClassId === "pre-primary" || selectedClassId === "class-1";

  const banglaFillClues = isBanglaSubject
    ? Array.from(
        new Set(
          activeExam.fillInTheBlanks
            .map((f) => String(f.answer || "").split(/\s*\/\s*|\s+বা\s+/)[0].replace(/[।,]+$/g, "").trim())
            .filter(Boolean)
        )
      ).sort((a, b) => a.localeCompare(b, "bn"))
    : [];

  const renderPoemSection = () => {
    if (!activeExam.poemCompletion || activeExam.poemCompletion.length === 0) return null;
    return (
      <section aria-labelledby="sec-poem" className="space-y-3 mb-6">
        <div className="flex items-center justify-between font-bold border-b border-slate-200 pb-1 break-after-avoid">
          <div className="flex items-center gap-2">
            <h4 id="sec-poem">
              {fmtNum(questionSectionCounter++)}. {isEnglish ? "Write the lines of the rhyme/poem from memory:" : isEarlyBanglaRhyme ? "ছড়াটি মুখস্থ লেখো:" : "কবিতা ও কবির নামসহ নির্ধারিত চরণগুলো লেখো:"}
            </h4>
          </div>
          <span className="text-xs bg-slate-100 px-2 py-0.5 rounded-sm whitespace-nowrap shrink-0">
            {fmtNum(activeExam.poemCompletion[0]?.marks || 5)} × {fmtNum(activeExam.poemCompletion.length)} = {fmtNum(poemMarks)}
          </span>
        </div>
        <div className="space-y-3">
          {activeExam.poemCompletion.map((p, idx) => {
            const totalWorksheetLines = Math.max(p.lines?.length || 4, isEarlyBanglaRhyme || isEnglish ? 4 : 8) + (p.poet ? 2 : 0);
            return (
              <div key={p.id || idx} className="p-3 rounded-lg border border-slate-200 bg-slate-50/50 space-y-2 break-inside-avoid">
                <p className="font-bold text-slate-800">({fmtNum(idx + 1)}) {p.prompt}</p>
                {paperMode === "worksheet" && (
                  <div className="space-y-2 pt-1">
                    {Array.from({ length: totalWorksheetLines }).map((_, lineIdx) => (
                      <div key={lineIdx} className="border-b border-dashed border-slate-400 h-4 w-full"></div>
                    ))}
                  </div>
                )}
                {hasAnswerRendered && (
                  <div className={`text-xs text-emerald-800 ${ansPrintBlock} font-medium mt-2 bg-emerald-50/60 p-2.5 rounded border border-emerald-200 space-y-0.5`}>
                    {(p.title || p.poet) && (
                      <div className="not-italic font-bold text-emerald-900 pb-1 border-b border-emerald-200/70 mb-1">
                        {p.title && <p>{isEnglish ? "Poem Title: " : "কবিতার নাম: "}{p.title}</p>}
                        {p.poet && <p>{isEnglish ? "Poet: " : "কবি: "}{p.poet}</p>}
                      </div>
                    )}
                    <div className="italic">
                      {p.lines.map((l, li) => (
                        <p key={li}>{l}</p>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>
    );
  };

  return (
    <article 
      id="exam-paper-container"
      aria-labelledby="exam-maker-heading"
      className="bg-white rounded-3xl p-4 sm:p-8 lg:p-10 border border-slate-200 shadow-xl space-y-6 sm:space-y-8 print:p-0 print:border-none print:shadow-none w-full"
    >
      {/* Toast Notification (positioned cleanly above sticky footer action bar) */}
      {toastMessage && (
        <div className="print:hidden fixed bottom-20 left-4 right-4 sm:left-auto sm:right-6 z-50 max-w-[calc(100vw-2rem)] sm:max-w-md flex items-center gap-2 bg-slate-900 text-white text-xs sm:text-sm font-semibold px-4 py-3 rounded-2xl shadow-2xl border border-slate-700 animate-in fade-in slide-in-from-bottom-3 duration-300">
          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
          <span className="min-w-0 break-words">{toastMessage}</span>
        </div>
      )}

      {/* Top Header Banner */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 border-b border-slate-200 print:hidden">
        <div className="flex items-center gap-3">
          <div 
            aria-hidden="true" 
            className="w-12 h-12 rounded-2xl bg-[#0F172A] flex items-center justify-center text-white text-2xl shadow-xs shrink-0"
          >
            📝
          </div>
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <h2 id="exam-maker-heading" className="text-xl sm:text-2xl font-bold text-slate-900">
                স্মার্ট প্রশ্নপত্র ও ওয়ার্কশিট স্টুডিও
              </h2>
              <span className="px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-[#EEF8F3] text-[#00563F] border border-[#CBE5D8] whitespace-nowrap shrink-0">
                ডায়নামিক V2
              </span>
            </div>
            <p className="text-xs text-slate-500 mt-0.5">
              এনসিটিবি প্রাথমিক শিক্ষাক্রমের আলোকে কাস্টমাইজেবল প্রশ্নপত্র ও হাতে লেখার ওয়ার্কশিট বিল্ডার
            </p>
          </div>
        </div>

        {/* Primary Authoring Controls (Answer Key & Print live in the footer bar) */}
        <div className="flex items-center gap-2 self-start lg:self-auto flex-wrap">
          <Button
            variant="tonal"
            size="sm"
            leftIcon={<Sparkles className="w-3.5 h-3.5 text-[#006A4E]" />}
            onClick={() => setIsAiModalOpen(true)}
          >
            এআই জেনারেটর
          </Button>

          <Button
            variant={isEditMode ? "primary" : "secondary"}
            size="sm"
            leftIcon={<Pencil className="w-3.5 h-3.5" />}
            onClick={() => setIsEditMode(!isEditMode)}
            aria-pressed={isEditMode}
          >
            {isEditMode ? "✓ সম্পাদনা সম্পন্ন" : "সম্পাদনা মোড"}
          </Button>

          <Button
            variant={copied ? "tonal" : "secondary"}
            size="sm"
            state={copied ? "success" : "idle"}
            successLabel="কপি হয়েছে!"
            leftIcon={<Copy className="w-3.5 h-3.5" />}
            onClick={handleCopy}
          >
            কপি
          </Button>
        </div>
      </div>

      {/* 🛠️ Dynamic Studio Toolbar (Mode, Layout, Storage) */}
      <section 
        aria-label="লেআউট ও স্টুডিও কন্ট্রোল" 
        className="flex flex-wrap items-center justify-between gap-3 p-3.5 rounded-2xl bg-[#F8FAFC] border border-slate-200 print:hidden text-xs"
      >
        <div className="flex items-center gap-2.5 flex-wrap">
          {/* Mode Switch: Exam vs Worksheet */}
          <SegmentedControl
            value={paperMode}
            onChange={setPaperMode}
            ariaLabel="কাগজের ধরন নির্বাচন"
            roleMode="radiogroup"
            size="sm"
            options={[
              {
                value: "exam",
                label: "পরীক্ষার প্রশ্নপত্র",
                shortLabel: "প্রশ্নপত্র",
                icon: <FileText className="w-3.5 h-3.5" />,
              },
              {
                value: "worksheet",
                label: "ওয়ার্কশিট (রুলটানা)",
                shortLabel: "ওয়ার্কশিট",
                icon: <Pencil className="w-3.5 h-3.5" />,
              },
            ]}
          />

          {/* Column Switch */}
          <SegmentedControl
            value={String(columnLayout) as "1" | "2"}
            onChange={(val) => setColumnLayout(val === "2" ? 2 : 1)}
            ariaLabel="কলাম লেআউট"
            roleMode="radiogroup"
            size="sm"
            options={[
              { value: "1", label: "১ কলাম" },
              {
                value: "2",
                label: "২ কলাম (সাশ্রয়ী)",
                shortLabel: "২ কলাম",
                icon: <Columns2 className="w-3.5 h-3.5" />,
              },
            ]}
          />

          {/* Font Size Adjuster */}
          <SegmentedControl
            value={fontSize}
            onChange={setFontSize}
            ariaLabel="ফন্টের আকার"
            roleMode="radiogroup"
            size="sm"
            options={[
              { value: "compact", label: "ফন্ট: ছোট", shortLabel: "ছোট" },
              { value: "normal", label: "মাঝারি" },
              { value: "large", label: "বড়" },
            ]}
          />
        </div>

        {/* Draft Storage & Reset Controls */}
        <div className="flex items-center gap-2 flex-wrap">
          <Button
            variant="secondary"
            size="sm"
            leftIcon={<Save className="w-3.5 h-3.5" />}
            onClick={handleSaveDraft}
            title="প্রশ্নপত্রটি ব্রাউজারের লোকাল স্টোরেজে সংরক্ষণ করুন"
          >
            ড্রাফট সেভ
          </Button>
          <Button
            variant="secondary"
            size="sm"
            onClick={handleLoadDraft}
            title="পূর্বে সংরক্ষিত ড্রাফট ফিরিয়ে আনুন"
          >
            লোড
          </Button>
          <Button
            variant="danger-tonal"
            size="sm"
            leftIcon={<RotateCcw className="w-3.5 h-3.5" />}
            onClick={handleResetToDefault}
            title="এনসিটিবি মূল ডিফল্ট প্রশ্নে ফিরিয়ে নিন"
          >
            রিসেট
          </Button>
        </div>
      </section>

      {/* 🎯 প্রাথমিক নির্বাচন ও তথ্য ফর্ম (শ্রেণি, বিষয়, অধ্যায়, মূল্যায়ন ও প্রতিষ্ঠান) */}
      <form 
        onSubmit={(e) => e.preventDefault()}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-7 items-end gap-3.5 p-4 sm:p-5 rounded-2xl bg-slate-50 border border-slate-200 print:hidden text-xs font-semibold text-slate-700 shadow-xs"
        aria-label="প্রশ্নপত্র কাস্টমাইজেশন ফর্ম"
      >
        <div>
          <label htmlFor="class-select" className="block mb-1.5 text-slate-800 font-bold">
            শ্রেণি
          </label>
          <select
            id="class-select"
            value={selectedClassId}
            onChange={(e) => handleClassChange(e.target.value)}
            className="w-full h-10 px-3 py-2 rounded-xl border border-slate-300 bg-white text-base sm:text-xs font-medium text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-500"
          >
            <option value="pre-primary">প্রাক-প্রাথমিক (৪+ ও ৫+)</option>
            <option value="class-1">১ম শ্রেণি</option>
            <option value="class-2">২য় শ্রেণি</option>
            <option value="class-3">৩য় শ্রেণি</option>
            <option value="class-4">৪র্থ শ্রেণি</option>
            <option value="class-5">৫ম শ্রেণি</option>
          </select>
        </div>

        <div>
          <label htmlFor="subject-select-exam" className="block mb-1.5 text-slate-800 font-bold">
            বিষয়
          </label>
          <select
            id="subject-select-exam"
            value={selectedSubjectKey}
            onChange={(e) => handleSubjectChange(e.target.value)}
            className="w-full h-10 px-3 py-2 rounded-xl border border-slate-300 bg-white text-base sm:text-xs font-medium text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-500"
          >
            {availableSubjects.map((sub) => (
              <option key={sub.key} value={sub.key}>
                {sub.name}
              </option>
            ))}
          </select>
        </div>

        {/* 📚 Multi-Chapter / Unit & Lesson Selector */}
        <div>
          <ChapterMultiSelect
            chapters={currentChapters}
            selectedIds={selectedChapterIds}
            selectedLessonIds={selectedLessonIds}
            onChange={(chIds, lIds) => {
              setSelectedChapterIds(chIds);
              setSelectedLessonIds(lIds);
              const generated = buildDynamicExamFromPool(selectedClassId, selectedSubjectKey, blueprint, chIds, lIds, seenConfig);
              setActiveExam(generated);
              showToast(`নির্বাচিত ${unitLabel} ও Lesson অনুযায়ী প্রশ্ন সাজানো হয়েছে!`);
            }}
            unitLabel={unitLabel}
          />
        </div>

        <div>
          <label htmlFor="exam-type-select" className="block mb-1.5 text-slate-800 font-bold">
            মূল্যায়নের ধরন
          </label>
          <select
            id="exam-type-select"
            value={examType}
            onChange={(e) => {
              const val = e.target.value;
              setExamType(val);
              if ((val.includes("ক্লাস টেস্ট") || val.includes("Class Test")) && selectedPreset !== "class_test") {
                handleApplyPreset("class_test");
              } else if ((val.includes("ওয়ার্কশিট") || val.includes("Worksheet") || val.includes("অনুশীলন")) && selectedPreset !== "quiz") {
                handleApplyPreset("quiz");
              } else if ((val.includes("বার্ষিক") || val.includes("Annual")) && selectedPreset !== "annual") {
                handleApplyPreset("annual");
              } else if ((val.includes("প্রান্তিক") || val.includes("Terminal") || val.includes("অর্ধবার্ষিক") || val.includes("Half-Yearly")) && selectedPreset !== "nctb_summative" && selectedPreset !== "custom") {
                handleApplyPreset("nctb_summative");
              }
            }}
            className="w-full h-10 px-3 py-2 rounded-xl border border-slate-300 bg-white text-base sm:text-xs font-medium text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-500"
          >
            {!(selectedSubjectKey === "english" ? EXAM_TYPE_OPTIONS_ENGLISH : EXAM_TYPE_OPTIONS_BANGLA).includes(examType as (typeof EXAM_TYPE_OPTIONS_BANGLA)[number] & (typeof EXAM_TYPE_OPTIONS_ENGLISH)[number]) && (
              <option value={examType}>{examType}</option>
            )}
            {(selectedSubjectKey === "english" ? EXAM_TYPE_OPTIONS_ENGLISH : EXAM_TYPE_OPTIONS_BANGLA).map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="time-input" className="block mb-1.5 text-slate-800 font-bold">
            নির্ধারিত সময়
          </label>
          <select
            id="time-input"
            value={examTime}
            onChange={(e) => setExamTime(e.target.value)}
            className="w-full h-10 px-3 py-2 rounded-xl border border-slate-300 bg-white text-base sm:text-xs font-medium text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-500"
          >
            {!EXAM_TIME_OPTIONS.includes(examTime as (typeof EXAM_TIME_OPTIONS)[number]) && (
              <option value={examTime}>{examTime}</option>
            )}
            {EXAM_TIME_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>

        <div className="xl:col-span-2">
          <label htmlFor="school-input" className="block mb-1.5 text-slate-800 font-bold">
            বিদ্যালয়ের নাম
          </label>
          <input
            id="school-input"
            type="text"
            value={schoolName}
            onChange={(e) => setSchoolName(e.target.value)}
            className="w-full h-10 px-3 py-2 rounded-xl border border-slate-300 bg-white text-base sm:text-xs font-medium text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-500"
          />
        </div>
      </form>

      {/* 🎛️ ডাইনামিক প্রশ্ন কাঠামো ও নম্বর বিন্যাস কন্ট্রোলার প্যানেল */}
      <ExamBlueprintPanel
        blueprint={blueprint}
        onChange={(updated) => {
          setBlueprint(updated);
          setSelectedPreset("custom");
        }}
        selectedPreset={selectedPreset}
        onSelectPreset={handleApplyPreset}
        onGenerate={handleGenerateWithBlueprint}
        classId={selectedClassId}
        subjectKey={selectedSubjectKey}
        seenConfig={seenConfig}
        onSeenConfigChange={(updatedSeen) => {
          setSeenConfig(updatedSeen);
          setSelectedPreset("custom");
          const generated = buildDynamicExamFromPool(selectedClassId, selectedSubjectKey, blueprint, selectedChapterIds, selectedLessonIds, updatedSeen);
          setActiveExam(generated);
        }}
      />

      {/* 📄 Print-Ready Question Paper Sheet + Scoped Sticky Footer Wrapper */}
      <div className="space-y-4 sm:space-y-6">
      <section 
        id="printable-exam-sheet"
        aria-label="প্রস্তুতকৃত পরীক্ষার প্রশ্নপত্র ও ওয়ার্কশিট"
        data-paper-card="true"
        className={`max-w-4xl mx-auto p-3.5 xs:p-5 sm:p-10 md:p-12 rounded-2xl bg-white border border-slate-300 text-slate-900 shadow-sm print:p-0 print:border-none print:shadow-none print:max-w-none font-sans transition-colors ${fontSizeClasses}`}
      >
        {/* Institutional Exam Header */}
        <header className="header text-center pb-4 border-b-2 border-slate-900 space-y-1.5">
          <h2 className="text-2xl sm:text-3xl font-black tracking-tight">{schoolName}</h2>
          <p className="text-base sm:text-lg font-bold text-slate-800">{examType}</p>
          <div className="flex items-center justify-center gap-2 sm:gap-6 text-xs sm:text-sm font-semibold text-slate-700 pt-1 flex-wrap">
            <span>{isEnglish ? "Class:" : "শ্রেণি:"} <strong>{classLabelText}</strong></span>
            <span aria-hidden="true">•</span>
            <span>{isEnglish ? "Subject:" : "বিষয়:"} <strong>{selectedSubjectName}</strong></span>
            <span aria-hidden="true">•</span>
            <span>{unitLabel}: <strong>{selectedChapterIds.length === 0 || selectedChapterIds.length === currentChapters.length ? (isEnglish ? "All Units" : "সম্পূর্ণ বই") : selectedLessonIds.length > 0 ? (isEnglish ? `${selectedChapterIds.length} Unit(s) (${selectedLessonIds.length} Lesson(s))` : `${fmtNum(selectedChapterIds.length)}টি ${unitLabel} (${fmtNum(selectedLessonIds.length)}টি Lesson)`) : (isEnglish ? `${selectedChapterIds.length} Unit(s)` : `${fmtNum(selectedChapterIds.length)}টি ${unitLabel}`)}</strong></span>
            <span aria-hidden="true">•</span>
            <span>{isEnglish ? "Time:" : "সময়:"} <strong>{formatExamTimeForPaper(examTime)}</strong></span>
            <span aria-hidden="true">•</span>
            <span>{isEnglish ? "Full Marks:" : "পূর্ণমান:"} <strong>{fmtNum(calculatedTotalMarks)}</strong></span>
            {selectedPreset === "nctb_summative" && (
              <span className="text-[10px] text-emerald-800 font-bold bg-emerald-50 border border-emerald-300 rounded-md px-2 py-0.5 print:hidden">
                {isClass1Or2 ? "✓ এনসিটিবি ২০২৬ সরকারি নিয়ম: ১ম ও ২য় শ্রেণিতে ১০০% ধারাবাহিক শিখন মূল্যায়ন" : "✓ এনসিটিবি ২০২৬ সরকারি কাঠামো"}
              </span>
            )}
          </div>
        </header>

        {/* Student Info Box */}
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-2.5 py-3 border-b border-slate-300 text-xs text-slate-700 font-medium">
          <div className="sm:col-span-2 border-b sm:border-b-0 sm:border-r border-slate-200 pb-2 sm:pb-0 flex items-center gap-1.5 min-w-0">
            <span className="shrink-0 font-bold">{isEnglish ? "Student Name:" : "শিক্ষার্থীর নাম:"}</span>
            <span className="border-b border-dotted border-slate-400 flex-1 min-w-[70px] h-3"></span>
          </div>
          <div className="border-b sm:border-b-0 sm:border-r border-slate-200 pb-2 sm:pb-0 sm:px-2 flex items-center gap-2 min-w-0">
            <span className="shrink-0 font-bold">{isEnglish ? "Roll:" : "রোল:"}</span>
            <span className="border-b border-dotted border-slate-400 w-12 h-3"></span>
            <span className="shrink-0 ml-1 font-bold">{isEnglish ? "Section:" : "শাখা:"}</span>
            <span className="border-b border-dotted border-slate-400 flex-1 min-w-[35px] h-3"></span>
          </div>
          <div className="flex items-center sm:justify-end gap-1.5 min-w-0">
            <span className="shrink-0 font-bold">{paperMode === "worksheet" ? (isEnglish ? "Marks:" : "প্রাপ্ত নম্বর:") : (isEnglish ? "Date:" : "তারিখ:")}</span>
            <span className="border-b border-dotted border-slate-400 w-24 h-3"></span>
          </div>
        </div>

        {/* General Instructions */}
        <div className="pt-2.5 pb-2 text-[11px] sm:text-xs text-slate-600 text-center font-medium">
          {paperMode === "worksheet" 
            ? (isEnglish 
                ? "[ Instructions: Write your answers directly on the question sheet in the spaces provided. ]"
                : "[ নির্দেশিকা: প্রতিটি প্রশ্নের উত্তর নির্ধারিত ফাঁকা জায়গায় সুন্দর হস্তাক্ষরে লেখো। ]")
            : isEnglish
              ? "[ Note: Figures in the right margin indicate full marks. Answer all the questions. ]"
              : "[ দ্রষ্টব্য: ডান পাশের সংখ্যা প্রশ্নের পূর্ণমান জ্ঞাপক। সকল প্রশ্নের উত্তর দেওয়া আবশ্যক। ]"}
        </div>

        {/* Question Sections Layout (1 Column vs 2 Column) */}
        <div className={`pt-4 ${columnLayout === 2 ? "columns-1 md:columns-2 print:columns-2 gap-8" : "space-y-6"}`}>
          
          {/* ========================================================= */}
          {/* 📖 PART - A: SEEN COMPREHENSION (পাঠ্যবইয়ের অনুচ্ছেদ ভিত্তিক মূল্যায়ন) */}
          {/* ========================================================= */}
          {seenPassage && (
            <section aria-labelledby="sec-seen-part-a" className="space-y-6 mb-8 p-4 sm:p-6 rounded-2xl border-2 border-slate-900 bg-amber-50/20">
              {/* Part A Header */}
              <div className="flex flex-wrap items-center justify-between gap-2 border-b-2 border-slate-900 pb-2">
                <div className="flex flex-wrap items-center gap-2 min-w-0">
                  <span className="bg-slate-900 text-white text-xs font-black px-2.5 py-1 rounded shrink-0">
                    PART - A
                  </span>
                  <h3 id="sec-seen-part-a" className="font-black text-sm sm:text-base text-slate-900 tracking-wide uppercase min-w-0">
                    {isEnglish ? "SEEN COMPREHENSION" : "SEEN COMPREHENSION (পাঠ্যাংশ ভিত্তিক মূল্যায়ন)"}
                  </h3>
                </div>
                <span className="text-xs font-black bg-white border border-slate-300 px-2.5 py-1 rounded shadow-2xs whitespace-nowrap shrink-0">
                  {isEnglish ? `Full Marks: ${fmtNum(seenTotalMarks)}` : `পূর্ণমান: ${seenTotalMarks}`}
                </span>
              </div>

              {/* Passage Presentation Card */}
              <div className="p-4 sm:p-5 rounded-xl border border-amber-300/80 bg-amber-50/50 text-slate-900 space-y-2 break-inside-avoid">
                <div className="border-b border-amber-200/70 pb-1.5">
                  <span className="italic font-serif text-xs font-bold text-slate-700">
                    Read the text carefully and answer questions 1, 2, 3 and 4:
                  </span>
                </div>
                {isEditMode ? (
                  <textarea
                    value={seenPassage.sourceText}
                    onChange={(e) => {
                      setActiveExam({
                        ...activeExam,
                        seenPassage: {
                          ...seenPassage,
                          sourceText: e.target.value
                        }
                      });
                    }}
                    rows={4}
                    className="w-full text-xs sm:text-sm font-serif p-2 border border-sky-300 rounded bg-sky-50/40"
                  />
                ) : (
                  <p className="text-xs sm:text-sm leading-relaxed font-serif text-slate-800 text-justify">
                    {seenPassage.sourceText}
                  </p>
                )}
              </div>

              {/* Sub-Question 1: MCQ */}
              {seenPassage.mcq && seenPassage.mcq.length > 0 && (
                <div className="space-y-3 pt-2">
                  <div className="flex items-center justify-between font-bold border-b border-slate-200 pb-1 break-after-avoid">
                    <h4 className="text-xs sm:text-sm">
                      {selectedSubjectKey === "bangla" ? "১. সঠিক উত্তরটি খাতায় লেখো:" : "1. Choose the best answer from the alternatives:"}
                    </h4>
                    <span className="text-xs bg-slate-100 px-2 py-0.5 rounded-sm whitespace-nowrap shrink-0">
                      {(seenPassage.mcq[0]?.marks || 1)} × {seenPassage.mcq.length} = {seenMcqMarks}
                    </span>
                  </div>
                  <ol className="space-y-3 pl-4 list-[lower-alpha]">
                    {seenPassage.mcq.map((m, idx) => (
                      <li key={m.id || idx} className="space-y-1">
                        <p className="font-semibold">{m.question}</p>
                        <div className="grid grid-cols-2 sm:grid-cols-4 print:grid-cols-4 gap-2 pt-0.5 text-xs">
                          {m.options.map((opt, oIdx) => {
                            const roman = oIdx === 0 ? "i" : oIdx === 1 ? "ii" : oIdx === 2 ? "iii" : "iv";
                            return (
                              <div key={oIdx} className="flex items-center gap-1.5">
                                <span className="text-slate-500 font-bold">({roman})</span>
                                <span className="text-slate-800">{opt}</span>
                              </div>
                            );
                          })}
                        </div>
                        {paperMode === "worksheet" && (
                          <div className="flex items-center gap-2 pt-1 text-[11px] text-slate-500 font-medium">
                            <span>{selectedSubjectKey === "bangla" ? "উত্তর: " : "Ans: "}</span>
                            <span className="border-b border-dashed border-slate-400 flex-1 max-w-[140px] h-3"></span>
                          </div>
                        )}
                        {hasAnswerRendered && (
                          <div className={`mt-1 text-xs text-emerald-700 ${ansPrintInlineBlock} font-bold bg-emerald-50 p-1 rounded inline-block`}>
                            ✓ Ans: {m.answer}
                          </div>
                        )}
                      </li>
                    ))}
                  </ol>
                </div>
              )}

              {/* Sub-Question 2: Fill in the blanks with clue box */}
              {seenPassage.fillInTheBlanks && seenPassage.fillInTheBlanks.length > 0 && (
                <div className="space-y-3 pt-2">
                  <div className="flex items-center justify-between font-bold border-b border-slate-200 pb-1 break-after-avoid">
                    <h4 className="text-xs sm:text-sm">
                      {selectedSubjectKey === "bangla" ? "২. প্রদত্ত শব্দগুলো দিয়ে শূন্যস্থান পূরণ করো:" : "2. Fill in the blanks with the given words from the box:"}
                    </h4>
                    <span className="text-xs bg-slate-100 px-2 py-0.5 rounded-sm whitespace-nowrap shrink-0">
                      {(seenPassage.fillInTheBlanks[0]?.marks || 1)} × {seenPassage.fillInTheBlanks.length} = {seenFillMarks}
                    </span>
                  </div>
                  {/* Clues Box */}
                  <div className="p-2 sm:p-2.5 bg-white border-2 border-dashed border-amber-300 rounded-xl flex items-center justify-center gap-2 sm:gap-4 flex-wrap text-xs font-semibold text-slate-800">
                    {seenPassage.clues.map((clue, cIdx) => (
                      <span key={cIdx} className="bg-amber-50/70 border border-amber-200 px-2.5 py-0.5 rounded-md">
                        {clue}
                      </span>
                    ))}
                  </div>
                  <ol className="space-y-2.5 pl-4 list-[lower-alpha]">
                    {seenPassage.fillInTheBlanks.map((f, idx) => (
                      <li key={f.id || idx} className="space-y-1">
                        <span>{f.sentence}</span>
                        {hasAnswerRendered && (
                          <span className={`ml-2 text-xs text-emerald-700 ${ansPrintInlineBlock} font-bold bg-emerald-50 px-2 py-0.5 rounded-md inline-block`}>
                            [ Ans: {f.answer} ]
                          </span>
                        )}
                      </li>
                    ))}
                  </ol>
                </div>
              )}

              {/* Sub-Question 3: True / False */}
              {seenPassage.trueFalse && seenPassage.trueFalse.length > 0 && (
                <div className="space-y-3 pt-2">
                  <div className="flex items-center justify-between font-bold border-b border-slate-200 pb-1 break-after-avoid">
                    <h4 className="text-xs sm:text-sm">
                      {selectedSubjectKey === "bangla" ? "৩. সত্য অথবা মিথ্যা নির্ণয় করো:" : "3. Write 'True' for correct statement or 'False' for incorrect statement:"}
                    </h4>
                    <span className="text-xs bg-slate-100 px-2 py-0.5 rounded-sm whitespace-nowrap shrink-0">
                      {(seenPassage.trueFalse[0]?.marks || 1)} × {seenPassage.trueFalse.length} = {seenTfMarks}
                    </span>
                  </div>
                  <ol className="space-y-2.5 pl-4 list-[lower-alpha]">
                    {seenPassage.trueFalse.map((tf, idx) => (
                      <li key={tf.id || idx} className="space-y-1">
                        <div className="flex items-center justify-between w-full">
                          <p className="font-semibold">{tf.statement}</p>
                        </div>
                        {hasAnswerRendered && (
                          <span className={`text-xs text-emerald-700 ${ansPrintInlineBlock} font-bold bg-emerald-50 px-2 py-0.5 rounded-md inline-block`}>
                            [ {selectedSubjectKey === "bangla" ? "উত্তর: " : "Ans: "}{selectedSubjectKey === "bangla" ? (tf.isTrue ? "শুদ্ধ" : "অশুদ্ধ") : (tf.isTrue ? "True" : tf.answer || "False")} ]
                          </span>
                        )}
                      </li>
                    ))}
                  </ol>
                </div>
              )}

              {/* Sub-Question 4: Short Answer Questions */}
              {seenPassage.shortQuestions && seenPassage.shortQuestions.length > 0 && (
                <div className="space-y-3 pt-2">
                  <div className="flex items-center justify-between font-bold border-b border-slate-200 pb-1 break-after-avoid">
                    <h4 className="text-xs sm:text-sm">
                      {selectedSubjectKey === "bangla" ? "৪. নিচের প্রশ্নগুলোর সংক্ষেপে উত্তর দাও:" : "4. Answer the following short questions in one or two sentences:"}
                    </h4>
                    <span className="text-xs bg-slate-100 px-2 py-0.5 rounded-sm whitespace-nowrap shrink-0">
                      {(seenPassage.shortQuestions[0]?.marks || 2)} × {seenPassage.shortQuestions.length} = {seenShortMarks}
                    </span>
                  </div>
                  <ol className="space-y-3 pl-4 list-[lower-alpha]">
                    {seenPassage.shortQuestions.map((q, idx) => (
                      <li key={q.id || idx} className="space-y-1">
                        <p className="font-semibold">{q.question}</p>
                        {paperMode === "worksheet" && (
                          <div className="space-y-1.5 pt-1">
                            <div className="border-b border-dashed border-slate-400 h-4 w-full"></div>
                            <div className="border-b border-dashed border-slate-400 h-4 w-full"></div>
                          </div>
                        )}
                        {hasAnswerRendered && (
                          <div className={`mt-1 text-xs text-emerald-800 ${ansPrintBlock} bg-emerald-50 p-2 rounded-md font-medium border border-emerald-200`}>
                            <strong>Ans:</strong> {q.answer}
                          </div>
                        )}
                      </li>
                    ))}
                  </ol>
                </div>
              )}
            </section>
          )}

          {/* PART - B Header */}
          {seenPassage && (
            <div className="flex items-center justify-between border-b-2 border-slate-900 pb-2 mb-6 break-inside-avoid">
              <div className="flex items-center gap-2">
                <span className="bg-slate-900 text-white text-xs font-black px-2.5 py-1 rounded">
                  PART - B
                </span>
                <h3 className="font-black text-sm sm:text-base text-slate-900 tracking-wide uppercase">
                  {isEnglish ? "GRAMMAR, VOCABULARY & WRITING" : "GRAMMAR, VOCABULARY & WRITING (ভাষাগত দক্ষতা ও অন্যান্য)"}
                </h3>
              </div>
            </div>
          )}
          
          {/* বাংলা বিষয়ে ১ নম্বরে কবিতা ও কবির নামসহ প্রথম ৮ লাইন */}
          {isBanglaSubject && renderPoemSection()}

          {/* ১. বহুনির্বাচনি প্রশ্ন (MCQ) */}
          {activeExam.mcq.length > 0 && (
            <section aria-labelledby="sec-mcq" className="space-y-3 mb-6">
              <div className="flex items-center justify-between font-bold border-b border-slate-200 pb-1 break-after-avoid">
                <div className="flex items-center gap-2">
                  <h4 id="sec-mcq">
                    {fmtNum(questionSectionCounter++)}. {isEnglish ? "Choose the correct answer:" : "সঠিক উত্তরটি খাতায় লেখো:"}
                  </h4>
                  {isEditMode && (
                    <button
                      type="button"
                      onClick={handleAddMcq}
                      className="print:hidden text-xs bg-[#EEF8F3] text-[#00563F] hover:bg-[#DCF2E7] font-semibold px-2.5 py-1.5 min-h-[32px] rounded-[10px] border border-[#CBE5D8] inline-flex items-center gap-1 cursor-pointer transition-colors touch-manipulation focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#006A4E]"
                    >
                      <Plus className="w-3 h-3" /> প্রশ্ন যোগ
                    </button>
                  )}
                </div>
                <span className="text-xs bg-slate-100 px-2 py-0.5 rounded-sm whitespace-nowrap shrink-0">
                  {fmtNum(activeExam.mcq[0]?.marks || 2)} × {fmtNum(activeExam.mcq.length)} = {fmtNum(mcqMarks)}
                </span>
              </div>
              <ol className="space-y-3 pl-6" style={listStyleObj}>
                {activeExam.mcq.map((m, idx) => (
                  <li key={m.id || idx} className="space-y-1 group break-inside-avoid">
                    <div className="flex items-start justify-between gap-2">
                      {isEditMode ? (
                        <input
                          type="text"
                          value={m.question}
                          onChange={(e) => handleUpdateMcq(idx, "question", e.target.value)}
                          className="w-full text-xs sm:text-sm font-semibold p-1 border border-sky-300 rounded bg-sky-50/40"
                        />
                      ) : (
                        <p className="font-semibold">{m.question}</p>
                      )}

                      {/* Edit Mode Action Tools */}
                      {isEditMode && (
                        <div className="flex items-center gap-1 shrink-0 print:hidden">
                          <button
                            type="button"
                            onClick={() => setActiveExam({ ...activeExam, mcq: moveItem(activeExam.mcq, idx, "up") })}
                            disabled={idx === 0}
                            title="উপরে নিন"
                            aria-label="প্রশ্নটি উপরে নিন"
                            className="p-1.5 min-w-[34px] min-h-[34px] rounded-[10px] border border-transparent hover:bg-[#F1F5F9] hover:border-[#D5DCE4] disabled:opacity-30 cursor-pointer transition-colors touch-manipulation flex items-center justify-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#006A4E]"
                          >
                            <ArrowUp className="w-3.5 h-3.5 text-slate-700" />
                          </button>
                          <button
                            type="button"
                            onClick={() => setActiveExam({ ...activeExam, mcq: moveItem(activeExam.mcq, idx, "down") })}
                            disabled={idx === activeExam.mcq.length - 1}
                            title="নিচে নিন"
                            aria-label="প্রশ্নটি নিচে নিন"
                            className="p-1.5 min-w-[34px] min-h-[34px] rounded-[10px] border border-transparent hover:bg-[#F1F5F9] hover:border-[#D5DCE4] disabled:opacity-30 cursor-pointer transition-colors touch-manipulation flex items-center justify-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#006A4E]"
                          >
                            <ArrowDown className="w-3.5 h-3.5 text-slate-700" />
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDeleteMcq(idx)}
                            title="প্রশ্নটি মুছুন"
                            aria-label="প্রশ্নটি মুছে ফেলুন"
                            className="p-1.5 min-w-[34px] min-h-[34px] rounded-[10px] bg-[#FEF2F1] hover:bg-[#FEE2E2] text-[#A1271F] cursor-pointer transition-colors touch-manipulation flex items-center justify-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C0362C]"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      )}
                    </div>

                    {/* MCQ Options */}
                    <div className="grid grid-cols-2 sm:grid-cols-4 print:grid-cols-4 gap-x-2 gap-y-1.5 pt-0.5 text-xs">
                      {m.options.map((opt, oIdx) => {
                        const prefix = isEnglish 
                          ? String.fromCharCode(97 + oIdx) 
                          : (oIdx === 0 ? "ক" : oIdx === 1 ? "খ" : oIdx === 2 ? "গ" : "ঘ");
                        return (
                          <div key={oIdx} className="flex items-center gap-1.5">
                            <span className="text-slate-600 shrink-0 font-bold">({prefix})</span>
                            {isEditMode ? (
                              <input
                                type="text"
                                value={opt}
                                onChange={(e) => handleUpdateMcqOption(idx, oIdx, e.target.value)}
                                className="w-full text-xs p-1 border border-slate-300 rounded bg-white"
                              />
                            ) : (
                              <span className="text-slate-800">{opt}</span>
                            )}
                          </div>
                        );
                      })}
                    </div>

                    {/* Worksheet Handwriting Line for MCQ */}
                    {paperMode === "worksheet" && (
                      <div className="flex items-center gap-2 pt-1 text-[11px] text-slate-500 font-medium">
                        <span>{isEnglish ? "Ans: " : "উত্তর: "}</span>
                        <span className="border-b border-dashed border-slate-400 flex-1 max-w-[120px] h-3"></span>
                      </div>
                    )}

                    {/* Answer Key Display */}
                    {hasAnswerRendered && (
                      <div className={`mt-1 text-xs text-emerald-700 ${ansPrintInlineBlock} font-bold bg-emerald-50 p-1.5 rounded-md inline-block`}>
                        ✓ {isEnglish ? "Correct Ans: " : "সঠিক উত্তর: "}{m.answer}
                      </div>
                    )}
                  </li>
                ))}
              </ol>
            </section>
          )}

          {/* ২. শূন্যস্থান পূরণ */}
          {activeExam.fillInTheBlanks.length > 0 && (
            <section aria-labelledby="sec-fill" className="space-y-3 mb-6">
              <div className="flex items-center justify-between font-bold border-b border-slate-200 pb-1 break-after-avoid">
                <div className="flex items-center gap-2">
                  <h4 id="sec-fill">
                    {fmtNum(questionSectionCounter++)}. {isEnglish ? "Fill in the blanks with suitable words:" : isBanglaSubject && banglaFillClues.length > 0 ? "বক্স থেকে উপযুক্ত শব্দ নিয়ে শূন্যস্থান পূরণ করো:" : "উপযুক্ত শব্দ দিয়ে শূন্যস্থান পূরণ করো:"}
                  </h4>
                  {isEditMode && (
                    <button
                      type="button"
                      onClick={handleAddFill}
                      className="print:hidden text-xs bg-[#EEF8F3] text-[#00563F] hover:bg-[#DCF2E7] font-semibold px-2.5 py-1.5 min-h-[32px] rounded-[10px] border border-[#CBE5D8] inline-flex items-center gap-1 cursor-pointer transition-colors touch-manipulation focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#006A4E]"
                    >
                      <Plus className="w-3 h-3" /> প্রশ্ন যোগ
                    </button>
                  )}
                </div>
                <span className="text-xs bg-slate-100 px-2 py-0.5 rounded-sm whitespace-nowrap shrink-0">
                  {fmtNum(activeExam.fillInTheBlanks[0]?.marks || 2)} × {fmtNum(activeExam.fillInTheBlanks.length)} = {fmtNum(fillMarks)}
                </span>
              </div>
              {isBanglaSubject && banglaFillClues.length > 0 && (
                <div
                  data-testid="bangla-fill-clues"
                  className="p-2 sm:p-2.5 bg-amber-50/30 print:bg-white border-2 border-dashed border-amber-300 print:border print:border-solid print:border-slate-500 rounded-xl flex items-center justify-center gap-2 sm:gap-3 flex-wrap text-xs font-semibold text-slate-900"
                >
                  {banglaFillClues.map((clue, cIdx) => (
                    <span
                      key={cIdx}
                      className="bg-amber-50/80 print:bg-white border border-amber-200 print:border-slate-400 px-2.5 py-0.5 rounded-md"
                    >
                      {clue}
                    </span>
                  ))}
                </div>
              )}
              <ol className="space-y-2.5 pl-6" style={listStyleObj}>
                {activeExam.fillInTheBlanks.map((f, idx) => (
                  <li key={f.id || idx} className="space-y-1 break-inside-avoid">
                    <div className="flex items-start justify-between gap-2">
                      {isEditMode ? (
                        <input
                          type="text"
                          value={f.sentence}
                          onChange={(e) => handleUpdateFill(idx, "sentence", e.target.value)}
                          className="w-full text-xs sm:text-sm p-1 border border-sky-300 rounded bg-sky-50/40 font-medium"
                        />
                      ) : (
                        <span>{f.sentence}</span>
                      )}

                      {isEditMode && (
                        <div className="flex items-center gap-1 shrink-0 print:hidden">
                          <button
                            type="button"
                            onClick={() => setActiveExam({ ...activeExam, fillInTheBlanks: moveItem(activeExam.fillInTheBlanks, idx, "up") })}
                            disabled={idx === 0}
                            title="উপরে নিন"
                            aria-label="শূন্যস্থান প্রশ্নটি উপরে নিন"
                            className="p-1.5 min-w-[34px] min-h-[34px] rounded-[10px] border border-transparent hover:bg-[#F1F5F9] hover:border-[#D5DCE4] disabled:opacity-30 cursor-pointer transition-colors touch-manipulation flex items-center justify-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#006A4E]"
                          >
                            <ArrowUp className="w-3.5 h-3.5 text-slate-700" />
                          </button>
                          <button
                            type="button"
                            onClick={() => setActiveExam({ ...activeExam, fillInTheBlanks: moveItem(activeExam.fillInTheBlanks, idx, "down") })}
                            disabled={idx === activeExam.fillInTheBlanks.length - 1}
                            title="নিচে নিন"
                            aria-label="শূন্যস্থান প্রশ্নটি নিচে নিন"
                            className="p-1.5 min-w-[34px] min-h-[34px] rounded-[10px] border border-transparent hover:bg-[#F1F5F9] hover:border-[#D5DCE4] disabled:opacity-30 cursor-pointer transition-colors touch-manipulation flex items-center justify-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#006A4E]"
                          >
                            <ArrowDown className="w-3.5 h-3.5 text-slate-700" />
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDeleteFill(idx)}
                            title="প্রশ্নটি মুছুন"
                            aria-label="শূন্যস্থান প্রশ্নটি মুছে ফেলুন"
                            className="p-1.5 min-w-[34px] min-h-[34px] rounded-[10px] bg-[#FEF2F1] hover:bg-[#FEE2E2] text-[#A1271F] cursor-pointer transition-colors touch-manipulation flex items-center justify-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C0362C]"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      )}
                    </div>

                    {/* Answer Key Display */}
                    {hasAnswerRendered && (
                      <span className={`ml-2 text-xs text-emerald-700 ${ansPrintInlineBlock} font-bold bg-emerald-50 px-2 py-0.5 rounded-md inline-block`}>
                        [ {isEnglish ? "Ans: " : "উত্তর: "}{f.answer} ]
                      </span>
                    )}
                  </li>
                ))}
              </ol>
            </section>
          )}

          {/* ৩. সত্য হলে 'শুদ্ধ' এবং মিথ্যা হলে 'অশুদ্ধ' নির্বাচন (NCTB 2026 Official Item) */}
          {activeExam.trueFalse && activeExam.trueFalse.length > 0 && (
            <section aria-labelledby="sec-tf" className="space-y-3 mb-6">
              <div className="flex items-center justify-between font-bold border-b border-slate-200 pb-1 break-after-avoid">
                <div className="flex items-center gap-2">
                  <h4 id="sec-tf">
                    {fmtNum(questionSectionCounter++)}. {isEnglish ? "Write 'True' for correct statement or 'False' for incorrect statement:" : "সত্য হলে 'শুদ্ধ' এবং মিথ্যা হলে 'অশুদ্ধ' লেখো:"}
                  </h4>
                  {isEditMode && (
                    <button
                      type="button"
                      onClick={handleAddTrueFalse}
                      className="print:hidden text-xs bg-[#EEF8F3] text-[#00563F] hover:bg-[#DCF2E7] font-semibold px-2.5 py-1.5 min-h-[32px] rounded-[10px] border border-[#CBE5D8] inline-flex items-center gap-1 cursor-pointer transition-colors touch-manipulation focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#006A4E]"
                    >
                      <Plus className="w-3 h-3" /> প্রশ্ন যোগ
                    </button>
                  )}
                </div>
                <span className="text-xs bg-slate-100 px-2 py-0.5 rounded-sm whitespace-nowrap shrink-0">
                  {fmtNum(activeExam.trueFalse[0]?.marks || 1)} × {fmtNum(activeExam.trueFalse.length)} = {fmtNum(tfMarks)}
                </span>
              </div>
              <ol className="space-y-2.5 pl-6" style={listStyleObj}>
                {activeExam.trueFalse.map((tf, idx) => (
                  <li key={tf.id || idx} className="space-y-1 break-inside-avoid">
                    <div className="flex items-start justify-between gap-2">
                      {isEditMode ? (
                        <div className="w-full flex items-center gap-2">
                          <input
                            type="text"
                            value={tf.statement}
                            onChange={(e) => handleUpdateTrueFalse(idx, "statement", e.target.value)}
                            className="flex-1 text-xs sm:text-sm font-semibold p-1 border border-sky-300 rounded bg-sky-50/40"
                          />
                          <select
                            value={tf.isTrue ? "true" : "false"}
                            onChange={(e) => handleUpdateTrueFalse(idx, "isTrue", e.target.value === "true")}
                            className="text-xs p-1 border border-slate-300 rounded bg-white"
                          >
                            <option value="true">{isEnglish ? "True" : "শুদ্ধ"}</option>
                            <option value="false">{isEnglish ? "False" : "অশুদ্ধ"}</option>
                          </select>
                        </div>
                      ) : (
                        <div className="flex items-center justify-between w-full">
                          <p className="font-semibold">{tf.statement}</p>
                        </div>
                      )}

                      {isEditMode && (
                        <div className="flex items-center gap-1 shrink-0 print:hidden">
                          <button
                            type="button"
                            onClick={() => handleDeleteTrueFalse(idx)}
                            title="প্রশ্নটি মুছুন"
                            aria-label="সত্য/মিথ্যা প্রশ্নটি মুছে ফেলুন"
                            className="p-1.5 min-w-[34px] min-h-[34px] rounded-[10px] bg-[#FEF2F1] hover:bg-[#FEE2E2] text-[#A1271F] cursor-pointer transition-colors touch-manipulation flex items-center justify-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C0362C]"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      )}
                    </div>

                    {hasAnswerRendered && (
                      <span className={`text-xs text-emerald-700 ${ansPrintInlineBlock} font-bold bg-emerald-50 px-2 py-0.5 rounded-md inline-block`}>
                        [ {isEnglish ? "Ans: " : "উত্তর: "}{isEnglish
                          ? (tf.isTrue ? "True" : "False")
                          : (tf.answer && /^(শুদ্ধ|অশুদ্ধ)/.test(tf.answer)
                              ? tf.answer
                              : tf.answer && /^সত্য(\s*\(|$)/.test(tf.answer)
                              ? tf.answer.replace(/^সত্য/, "শুদ্ধ")
                              : tf.answer && /^মিথ্যা(\s*\(|$)/.test(tf.answer)
                              ? tf.answer.replace(/^মিথ্যা/, "অশুদ্ধ")
                              : tf.isTrue ? "শুদ্ধ" : "অশুদ্ধ")} ]
                      </span>
                    )}
                  </li>
                ))}
              </ol>
            </section>
          )}

          {/* ৪. বাম-ডান মিলকরণ */}
          {activeExam.matching.left.length > 0 && (
            <section aria-labelledby="sec-matching" className="space-y-3 mb-6">
              <div className="flex items-center justify-between font-bold border-b border-slate-200 pb-1 break-after-avoid">
                <div className="flex items-center gap-2">
                  <h4 id="sec-matching">
                    {fmtNum(questionSectionCounter++)}. {isEnglish ? "Match the items of Column A with Column B:" : "বাম পাশের সাথে ডান পাশ মিল করো:"}
                  </h4>
                  {isEditMode && (
                    <button
                      type="button"
                      onClick={handleAddMatchingRow}
                      className="print:hidden text-xs bg-[#EEF8F3] text-[#00563F] hover:bg-[#DCF2E7] font-semibold px-2.5 py-1.5 min-h-[32px] rounded-[10px] border border-[#CBE5D8] inline-flex items-center gap-1 cursor-pointer transition-colors touch-manipulation focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#006A4E]"
                    >
                      <Plus className="w-3 h-3" /> সারি যোগ
                    </button>
                  )}
                </div>
                <span className="text-xs bg-slate-100 px-2 py-0.5 rounded-sm whitespace-nowrap shrink-0">
                  {fmtNum(activeExam.matching.left.length > 0 ? ((matchMarks / activeExam.matching.left.length) % 1 === 0 ? (matchMarks / activeExam.matching.left.length) : (matchMarks / activeExam.matching.left.length).toFixed(1)) : 1)} × {fmtNum(activeExam.matching.left.length)} = {fmtNum(matchMarks)}
                </span>
              </div>
              <div className="overflow-x-auto no-scrollbar break-inside-avoid">
                <table className="w-full text-left text-xs sm:text-sm border border-slate-300">
                  <caption className="sr-only">বাম-ডান মিলকরণ ছক</caption>
                  <thead className="bg-slate-100 border-b border-slate-300">
                    <tr>
                      <th scope="col" className="p-2 border-r border-slate-300 w-1/2 font-bold">{isEnglish ? "Column A" : "বাম পাশ (ক)"}</th>
                      <th scope="col" className="p-2 w-1/2 font-bold">{isEnglish ? "Column B" : "ডান পাশ (খ)"}</th>
                      {isEditMode && <th scope="col" className="p-2 w-12 print:hidden font-bold">টুল</th>}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    {activeExam.matching.left.map((lItem, idx) => (
                      <tr key={idx}>
                        <td className="p-2 border-r border-slate-300">
                          {isEditMode ? (
                            <input
                              type="text"
                              value={lItem}
                              onChange={(e) => handleUpdateMatchingLeft(idx, e.target.value)}
                              className="w-full text-xs p-1 border border-slate-300 rounded bg-white"
                            />
                          ) : (
                            <span>({fmtNum(idx + 1)}) {stripMatchingPrefix(lItem)}</span>
                          )}
                        </td>
                        <td className="p-2">
                          {isEditMode ? (
                            <input
                              type="text"
                              value={activeExam.matching.right[idx] || ""}
                              onChange={(e) => handleUpdateMatchingRight(idx, e.target.value)}
                              className="w-full text-xs p-1 border border-slate-300 rounded bg-white"
                            />
                          ) : (
                            <span>({getRightMatchLabel(idx)}) {stripMatchingPrefix(activeExam.matching.right[idx] || "")}</span>
                          )}
                        </td>
                        {isEditMode && (
                          <td className="p-2 text-center print:hidden">
                            <button
                              type="button"
                              onClick={() => handleDeleteMatchingRow(idx)}
                              title="সারিটি মুছুন"
                              aria-label="মিলকরণের এই সারিটি মুছে ফেলুন"
                              className="p-1.5 min-w-[34px] min-h-[34px] rounded-[10px] bg-[#FEF2F1] hover:bg-[#FEE2E2] text-[#A1271F] cursor-pointer transition-colors touch-manipulation flex items-center justify-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C0362C]"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </td>
                        )}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              {paperMode === "worksheet" && (
                <div className="flex items-center gap-2 pt-2 text-xs font-semibold text-slate-700 flex-wrap">
                  <span className="font-bold">{isEnglish ? "Answer Matching:" : "উত্তর মেলানো:"}</span>
                  {activeExam.matching.left.map((_, mIdx) => (
                    <span key={mIdx} className="px-2.5 py-0.5 border border-slate-300 rounded bg-white font-mono shadow-2xs">
                      ({fmtNum(mIdx + 1)}) + [ &nbsp;&nbsp;&nbsp;&nbsp; ]
                    </span>
                  ))}
                </div>
              )}
              {hasAnswerRendered && (
                <div className={`mt-2 p-2.5 rounded-lg bg-emerald-50 border border-emerald-200 text-xs text-emerald-800 ${ansPrintBlock}`}>
                  <p className="font-bold mb-1">💡 {isEnglish ? "Matching Answer Key:" : "মিলকরণের সঠিক উত্তর:"}</p>
                  <div className="flex flex-wrap gap-2">
                    {getFormattedMatchingAnswers().map((ans, aIdx) => (
                      <span key={aIdx} className="bg-white px-2 py-0.5 rounded border border-emerald-200 font-semibold">
                        {ans}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </section>
          )}

          {/* ৪. শব্দার্থ (যদি থাকে) */}
          {activeExam.wordMeaning && activeExam.wordMeaning.length > 0 && (
            <section aria-labelledby="sec-words" className="space-y-3 mb-6">
              <div className="flex items-center justify-between font-bold border-b border-slate-200 pb-1 break-after-avoid">
                <div className="flex items-center gap-2">
                  <h4 id="sec-words">
                    {fmtNum(questionSectionCounter++)}. {isEnglish ? "Write the Bengali meanings of the following words:" : "নিচের শব্দগুলোর অর্থ লেখো:"}
                  </h4>
                  {isEditMode && (
                    <button
                      type="button"
                      onClick={handleAddWord}
                      className="print:hidden text-xs bg-[#EEF8F3] text-[#00563F] hover:bg-[#DCF2E7] font-semibold px-2.5 py-1.5 min-h-[32px] rounded-[10px] border border-[#CBE5D8] inline-flex items-center gap-1 cursor-pointer transition-colors touch-manipulation focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#006A4E]"
                    >
                      <Plus className="w-3 h-3" /> শব্দ যোগ
                    </button>
                  )}
                </div>
                <span className="text-xs bg-slate-100 px-2 py-0.5 rounded-sm whitespace-nowrap shrink-0">
                  {fmtNum(activeExam.wordMeaning[0]?.marks || 2)} × {fmtNum(activeExam.wordMeaning.length)} = {fmtNum(wordMarks)}
                </span>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {activeExam.wordMeaning.map((w, idx) => (
                  <div key={w.id || idx} className="p-2.5 rounded-lg border border-slate-200 bg-slate-50/50 space-y-1 break-inside-avoid">
                    <div className="flex items-center justify-between">
                      {isEditMode ? (
                        <input
                          type="text"
                          value={w.word}
                          onChange={(e) => handleUpdateWord(idx, "word", e.target.value)}
                          className="w-full text-xs font-bold p-1 border border-slate-300 rounded bg-white"
                        />
                      ) : (
                        <p className="font-bold text-slate-800">({fmtNum(idx + 1)}) {w.word}</p>
                      )}

                      {isEditMode && (
                        <button
                          type="button"
                          onClick={() => handleDeleteWord(idx)}
                          title="শব্দটি মুছুন"
                          aria-label="শব্দার্থটি মুছে ফেলুন"
                          className="p-1.5 min-w-[34px] min-h-[34px] rounded-[10px] bg-[#FEF2F1] hover:bg-[#FEE2E2] text-[#A1271F] print:hidden shrink-0 ml-1 cursor-pointer transition-colors touch-manipulation flex items-center justify-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C0362C]"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>

                    {paperMode === "worksheet" && (
                      <div className="border-b border-dashed border-slate-400 h-4 w-full mt-1"></div>
                    )}

                    {hasAnswerRendered && (
                      <p className={`text-xs text-emerald-700 font-semibold mt-1 ${ansPrintBlock}`}>
                        {isEnglish ? "Meaning: " : "অর্থ: "}{w.meaning}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* ৫. যুক্তবর্ণ ভেঙে বাক্য গঠন (যদি থাকে) */}
          {activeExam.yuktaborno && activeExam.yuktaborno.length > 0 && (
            <section aria-labelledby="sec-yukta" className="space-y-3 mb-6">
              <div className="flex items-center justify-between font-bold border-b border-slate-200 pb-1 break-after-avoid">
                <div className="flex items-center gap-2">
                  <h4 id="sec-yukta">{fmtNum(questionSectionCounter++)}. যুক্তবর্ণ ভেঙে শব্দ ও বাক্যে প্রয়োগ করো:</h4>
                  {isEditMode && (
                    <button
                      type="button"
                      onClick={handleAddYukta}
                      className="print:hidden text-xs bg-[#EEF8F3] text-[#00563F] hover:bg-[#DCF2E7] font-semibold px-2.5 py-1.5 min-h-[32px] rounded-[10px] border border-[#CBE5D8] inline-flex items-center gap-1 cursor-pointer transition-colors touch-manipulation focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#006A4E]"
                    >
                      <Plus className="w-3 h-3" /> যুক্তবর্ণ যোগ
                    </button>
                  )}
                </div>
                <span className="text-xs bg-slate-100 px-2 py-0.5 rounded-sm whitespace-nowrap shrink-0">
                  {fmtNum(activeExam.yuktaborno[0]?.marks || 3)} × {fmtNum(activeExam.yuktaborno.length)} = {fmtNum(yuktaMarks)}
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {activeExam.yuktaborno.map((y, idx) => (
                  <div key={y.id || idx} className="p-3 rounded-lg border border-slate-200 bg-slate-50/50 space-y-1 break-inside-avoid">
                    <div className="flex items-center justify-between">
                      {isEditMode ? (
                        <input
                          type="text"
                          value={y.cluster}
                          onChange={(e) => handleUpdateYukta(idx, "cluster", e.target.value)}
                          className="w-20 text-sm font-bold p-1 border border-slate-300 rounded bg-white text-sky-800"
                        />
                      ) : (
                        <p className="font-bold text-base text-sky-800">({fmtNum(idx + 1)}) {y.cluster}</p>
                      )}

                      {isEditMode && (
                        <button
                          type="button"
                          onClick={() => handleDeleteYukta(idx)}
                          title="যুক্তবর্ণটি মুছুন"
                          aria-label="যুক্তবর্ণটি মুছে ফেলুন"
                          className="p-1.5 min-w-[34px] min-h-[34px] rounded-[10px] bg-[#FEF2F1] hover:bg-[#FEE2E2] text-[#A1271F] print:hidden cursor-pointer transition-colors touch-manipulation flex items-center justify-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C0362C]"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>

                    {paperMode === "worksheet" && (
                      <div className="space-y-1.5 pt-1">
                        <div className="border-b border-dashed border-slate-400 h-4 w-full flex items-center text-[10px] text-slate-400">ভেঙে:</div>
                        <div className="border-b border-dashed border-slate-400 h-4 w-full flex items-center text-[10px] text-slate-400">শব্দ ও বাক্য:</div>
                      </div>
                    )}

                    {hasAnswerRendered && (
                      <div className={`text-xs text-emerald-800 space-y-0.5 pt-1 ${ansPrintBlock}`}>
                        <p><strong>ভাঙলে হয়:</strong> {y.breakdown}</p>
                        <p><strong>শব্দ:</strong> {y.word}</p>
                        <p><strong>বাক্য:</strong> {y.sentence}</p>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* ৬. Rearrange / বাক্য পুনর্বিন্যাস (যদি থাকে) */}
          {activeExam.rearrange && activeExam.rearrange.length > 0 && (
            <section aria-labelledby="sec-rearrange" className="space-y-3 mb-6">
              <div className="flex items-center justify-between font-bold border-b border-slate-200 pb-1 break-after-avoid">
                <div className="flex items-center gap-2">
                  <h4 id="sec-rearrange">
                    {fmtNum(questionSectionCounter++)}. {isEnglish ? "Rearrange the words in correct order to make meaningful sentences:" : "এলোমেলো শব্দগুলো সাজিয়ে অর্থপূর্ণ বাক্য তৈরি করো:"}
                  </h4>
                </div>
                <span className="text-xs bg-slate-100 px-2 py-0.5 rounded-sm whitespace-nowrap shrink-0">
                  {fmtNum(activeExam.rearrange[0]?.marks || 1)} × {fmtNum(activeExam.rearrange.length)} = {fmtNum(rearrangeMarks)}
                </span>
              </div>
              <div className="space-y-2.5">
                {activeExam.rearrange.map((r, idx) => (
                  <div key={r.id || idx} className="p-2.5 rounded-lg border border-slate-200 bg-slate-50/50 flex flex-col gap-1">
                    <p className="font-semibold text-slate-800 text-sm">
                      ({fmtNum(idx + 1)}) <span className="font-mono bg-white px-2 py-0.5 rounded border border-slate-300 text-slate-700">{r.jumbled}</span>
                    </p>
                    {paperMode === "worksheet" && (
                      <div className="border-b border-dashed border-slate-400 h-5 w-full mt-1"></div>
                    )}
                    {hasAnswerRendered && (
                      <p className={`text-xs text-emerald-700 font-bold mt-0.5 ${ansPrintBlock}`}>
                        {isEnglish ? "Correct Sentence: " : "সঠিক বাক্য: "}{r.correct}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* ৭. বিপরীত শব্দ লিখন (যদি থাকে) */}
          {activeExam.oppositeWords && activeExam.oppositeWords.length > 0 && (
            <section aria-labelledby="sec-opposite" className="space-y-3 mb-6">
              <div className="flex items-center justify-between font-bold border-b border-slate-200 pb-1 break-after-avoid">
                <div className="flex items-center gap-2">
                  <h4 id="sec-opposite">
                    {fmtNum(questionSectionCounter++)}. {isEnglish ? "Write the opposite words for the following:" : "প্রদত্ত শব্দগুলোর বিপরীত শব্দ লেখো:"}
                  </h4>
                </div>
                <span className="text-xs bg-slate-100 px-2 py-0.5 rounded-sm whitespace-nowrap shrink-0">
                  {fmtNum(activeExam.oppositeWords[0]?.marks || 1)} × {fmtNum(activeExam.oppositeWords.length)} = {fmtNum(oppositeMarks)}
                </span>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {activeExam.oppositeWords.map((ow, idx) => (
                  <div key={ow.id || idx} className="p-2.5 rounded-lg border border-slate-200 bg-slate-50/50 space-y-1 break-inside-avoid">
                    <p className="font-bold text-slate-800">({fmtNum(idx + 1)}) {ow.word}</p>
                    {paperMode === "worksheet" && (
                      <div className="border-b border-dashed border-slate-400 h-4 w-full mt-1"></div>
                    )}
                    {hasAnswerRendered && (
                      <p className={`text-xs text-emerald-700 font-semibold mt-1 ${ansPrintBlock}`}>
                        {isEnglish ? "Opposite: " : "বিপরীত: "}{ow.opposite}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* ৮. ছড়া বা কবিতার স্তবক লিখন (অন্যান্য বিষয়ের জন্য নিচে) */}
          {!isBanglaSubject && renderPoemSection()}

          {/* ৬. সংক্ষিপ্ত প্রশ্ন */}
          {activeExam.shortQuestions.length > 0 && (
            <section aria-labelledby="sec-short" className="space-y-3 mb-6">
              <div className="flex items-center justify-between font-bold border-b border-slate-200 pb-1 break-after-avoid">
                <div className="flex items-center gap-2">
                  <h4 id="sec-short">
                    {fmtNum(questionSectionCounter++)}. {isEnglish ? "Answer the following short questions:" : "সংক্ষিপ্ত প্রশ্নের উত্তর দাও:"}
                  </h4>
                  {isEditMode && (
                    <button
                      type="button"
                      onClick={handleAddShort}
                      className="print:hidden text-xs bg-[#EEF8F3] text-[#00563F] hover:bg-[#DCF2E7] font-semibold px-2.5 py-1.5 min-h-[32px] rounded-[10px] border border-[#CBE5D8] inline-flex items-center gap-1 cursor-pointer transition-colors touch-manipulation focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#006A4E]"
                    >
                      <Plus className="w-3 h-3" /> প্রশ্ন যোগ
                    </button>
                  )}
                </div>
                <span className="text-xs bg-slate-100 px-2 py-0.5 rounded-sm whitespace-nowrap shrink-0">
                  {fmtNum(activeExam.shortQuestions[0]?.marks || 3)} × {fmtNum(activeExam.shortQuestions.length)} = {fmtNum(shortMarks)}
                </span>
              </div>
              <ol className="space-y-3 pl-6" style={listStyleObj}>
                {activeExam.shortQuestions.map((q, idx) => (
                  <li key={q.id || idx} className="space-y-1 break-inside-avoid">
                    <div className="flex items-start justify-between gap-2">
                      {isEditMode ? (
                        <input
                          type="text"
                          value={q.question}
                          onChange={(e) => handleUpdateShort(idx, "question", e.target.value)}
                          className="w-full text-xs sm:text-sm font-semibold p-1 border border-sky-300 rounded bg-sky-50/40"
                        />
                      ) : (
                        <p className="font-semibold">{q.question}</p>
                      )}

                      {isEditMode && (
                        <div className="flex items-center gap-1 shrink-0 print:hidden">
                          <button
                            type="button"
                            onClick={() => setActiveExam({ ...activeExam, shortQuestions: moveItem(activeExam.shortQuestions, idx, "up") })}
                            disabled={idx === 0}
                            title="উপরে নিন"
                            aria-label="সংক্ষিপ্ত প্রশ্নটি উপরে নিন"
                            className="p-1.5 min-w-[34px] min-h-[34px] rounded-[10px] border border-transparent hover:bg-[#F1F5F9] hover:border-[#D5DCE4] disabled:opacity-30 cursor-pointer transition-colors touch-manipulation flex items-center justify-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#006A4E]"
                          >
                            <ArrowUp className="w-3.5 h-3.5 text-slate-700" />
                          </button>
                          <button
                            type="button"
                            onClick={() => setActiveExam({ ...activeExam, shortQuestions: moveItem(activeExam.shortQuestions, idx, "down") })}
                            disabled={idx === activeExam.shortQuestions.length - 1}
                            title="নিচে নিন"
                            aria-label="সংক্ষিপ্ত প্রশ্নটি নিচে নিন"
                            className="p-1.5 min-w-[34px] min-h-[34px] rounded-[10px] border border-transparent hover:bg-[#F1F5F9] hover:border-[#D5DCE4] disabled:opacity-30 cursor-pointer transition-colors touch-manipulation flex items-center justify-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#006A4E]"
                          >
                            <ArrowDown className="w-3.5 h-3.5 text-slate-700" />
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDeleteShort(idx)}
                            title="প্রশ্নটি মুছুন"
                            aria-label="সংক্ষিপ্ত প্রশ্নটি মুছে ফেলুন"
                            className="p-1.5 min-w-[34px] min-h-[34px] rounded-[10px] bg-[#FEF2F1] hover:bg-[#FEE2E2] text-[#A1271F] cursor-pointer transition-colors touch-manipulation flex items-center justify-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C0362C]"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      )}
                    </div>

                    {/* Dotted Answer Lines in Worksheet Mode */}
                    {paperMode === "worksheet" && (
                      <div className="space-y-2 mt-2 pt-1">
                        <div className="border-b border-dashed border-slate-400 h-5 w-full flex items-center text-[10px] text-slate-400 pl-1">
                          {isEnglish ? "Ans: " : "উত্তর: "}
                        </div>
                        <div className="border-b border-dashed border-slate-400 h-5 w-full"></div>
                      </div>
                    )}

                    {/* Answer Key Display */}
                    {hasAnswerRendered && (
                      <p className={`text-xs text-emerald-800 ${ansPrintBlock} bg-emerald-50 p-2 rounded-md font-medium leading-relaxed`}>
                        💡 {isEnglish ? "Sample Answer: " : "নমুনা উত্তর: "}{q.answer}
                      </p>
                    )}
                  </li>
                ))}
              </ol>
            </section>
          )}

          {/* ৭. বর্ণনামূলক প্রশ্ন */}
          {activeExam.broadQuestions.length > 0 && (
            <section aria-labelledby="sec-broad" className="space-y-3 mb-6">
              <div className="flex items-center justify-between font-bold border-b border-slate-200 pb-1 break-after-avoid">
                <div className="flex items-center gap-2">
                  <h4 id="sec-broad">
                    {fmtNum(questionSectionCounter++)}. {isEnglish ? "Answer the following questions:" : selectedSubjectKey === "math" ? "সমস্যা সমাধান ও বর্ণনামূলক প্রশ্ন:" : "বর্ণনামূলক প্রশ্নের উত্তর দাও:"}
                  </h4>
                  {isEditMode && (
                    <button
                      type="button"
                      onClick={handleAddBroad}
                      className="print:hidden text-xs bg-[#EEF8F3] text-[#00563F] hover:bg-[#DCF2E7] font-semibold px-2.5 py-1.5 min-h-[32px] rounded-[10px] border border-[#CBE5D8] inline-flex items-center gap-1 cursor-pointer transition-colors touch-manipulation focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#006A4E]"
                    >
                      <Plus className="w-3 h-3" /> প্রশ্ন যোগ
                    </button>
                  )}
                </div>
                <span className="text-xs bg-slate-100 px-2 py-0.5 rounded-sm whitespace-nowrap shrink-0">
                  {fmtNum(activeExam.broadQuestions[0]?.marks || 5)} × {fmtNum(activeExam.broadQuestions.length)} = {fmtNum(broadMarks)}
                </span>
              </div>
              <ol className="space-y-3 pl-6" style={listStyleObj}>
                {activeExam.broadQuestions.map((b, idx) => (
                  <li key={b.id || idx} className="space-y-1 break-inside-avoid">
                    <div className="flex items-start justify-between gap-2">
                      {isEditMode ? (
                        <textarea
                          rows={2}
                          value={b.question}
                          onChange={(e) => handleUpdateBroad(idx, "question", e.target.value)}
                          className="w-full text-xs sm:text-sm font-semibold p-1 border border-sky-300 rounded bg-sky-50/40 leading-relaxed"
                        />
                      ) : (
                        <p className="font-semibold leading-relaxed whitespace-pre-line">{b.question}</p>
                      )}

                      {isEditMode && (
                        <div className="flex items-center gap-1 shrink-0 print:hidden">
                          <button
                            type="button"
                            onClick={() => setActiveExam({ ...activeExam, broadQuestions: moveItem(activeExam.broadQuestions, idx, "up") })}
                            disabled={idx === 0}
                            title="উপরে নিন"
                            aria-label="বর্ণনামূলক প্রশ্নটি উপরে নিন"
                            className="p-1.5 min-w-[34px] min-h-[34px] rounded-[10px] border border-transparent hover:bg-[#F1F5F9] hover:border-[#D5DCE4] disabled:opacity-30 cursor-pointer transition-colors touch-manipulation flex items-center justify-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#006A4E]"
                          >
                            <ArrowUp className="w-3.5 h-3.5 text-slate-700" />
                          </button>
                          <button
                            type="button"
                            onClick={() => setActiveExam({ ...activeExam, broadQuestions: moveItem(activeExam.broadQuestions, idx, "down") })}
                            disabled={idx === activeExam.broadQuestions.length - 1}
                            title="নিচে নিন"
                            aria-label="বর্ণনামূলক প্রশ্নটি নিচে নিন"
                            className="p-1.5 min-w-[34px] min-h-[34px] rounded-[10px] border border-transparent hover:bg-[#F1F5F9] hover:border-[#D5DCE4] disabled:opacity-30 cursor-pointer transition-colors touch-manipulation flex items-center justify-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#006A4E]"
                          >
                            <ArrowDown className="w-3.5 h-3.5 text-slate-700" />
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDeleteBroad(idx)}
                            title="প্রশ্নটি মুছুন"
                            aria-label="বর্ণনামূলক প্রশ্নটি মুছে ফেলুন"
                            className="p-1.5 min-w-[34px] min-h-[34px] rounded-[10px] bg-[#FEF2F1] hover:bg-[#FEE2E2] text-[#A1271F] cursor-pointer transition-colors touch-manipulation flex items-center justify-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C0362C]"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      )}
                    </div>

                    {/* Dotted Answer Lines or Drawing Frame in Worksheet Mode */}
                    {paperMode === "worksheet" && (
                      (b.question.includes("আঁকো") || b.question.includes("ছবি") || b.question.includes("চিত্র") || b.question.includes("Draw") || b.question.includes("Color") || selectedClassId === "pre-primary") ? (
                        <div className="w-full h-36 border-2 border-dashed border-slate-300 rounded-xl bg-white flex flex-col items-center justify-center text-xs text-slate-400 gap-1 my-2 break-inside-avoid">
                          <span className="font-semibold text-slate-500">🎨 {isEnglish ? "Drawing & Coloring Box" : "এখানে ছবি অঙ্কন ও রঙ করার ফাঁকা জায়গা"}</span>
                        </div>
                      ) : (
                        <div className="space-y-2 mt-2 pt-1 break-inside-avoid">
                          <div className="border-b border-dashed border-slate-400 h-5 w-full flex items-center text-[10px] text-slate-400 pl-1">
                            {isEnglish ? "Answer / Writing: " : "সমাধান / উত্তর: "}
                          </div>
                          <div className="border-b border-dashed border-slate-400 h-5 w-full"></div>
                          <div className="border-b border-dashed border-slate-400 h-5 w-full"></div>
                          <div className="border-b border-dashed border-slate-400 h-5 w-full"></div>
                        </div>
                      )
                    )}

                    {/* Answer Key Display */}
                    {hasAnswerRendered && (
                      <p className={`text-xs text-emerald-800 ${ansPrintBlock} bg-emerald-50 p-2.5 rounded-md font-medium leading-relaxed whitespace-pre-line`}>
                        💡 {isEnglish ? "Detailed Answer: " : "বিস্তারিত নমুনা উত্তর: "}{b.answer}
                      </p>
                    )}
                  </li>
                ))}
              </ol>
            </section>
          )}

          {/* এক কথায় প্রকাশ */}
          {activeExam.oneWord && activeExam.oneWord.length > 0 && (
            <section aria-labelledby="sec-oneword" className="space-y-3 mb-6">
              <div className="flex items-center justify-between font-bold border-b border-slate-200 pb-1 break-after-avoid">
                <h4 id="sec-oneword">{fmtNum(questionSectionCounter++)}. {isEnglish ? "Write in one word for the following phrases:" : "এক কথায় প্রকাশ করো:"}</h4>
                <span className="text-xs bg-slate-100 px-2 py-0.5 rounded-sm whitespace-nowrap shrink-0">
                  {fmtNum(activeExam.oneWord[0]?.marks || 1)} × {fmtNum(activeExam.oneWord.length)} = {fmtNum(oneWordMarks)}
                </span>
              </div>
              <ol className="space-y-2.5 pl-6" style={listStyleObj}>
                {activeExam.oneWord.map((ow, idx) => (
                  <li key={ow.id || idx} className="space-y-1 break-inside-avoid">
                    <p className="font-semibold text-slate-800">{ow.phrase}</p>
                    {paperMode === "worksheet" && <div className="border-b border-dashed border-slate-400 h-4 w-48 mt-1"></div>}
                    {hasAnswerRendered && <p className={`text-xs text-emerald-700 font-bold ${ansPrintBlock}`}>{isEnglish ? "Ans: " : "উত্তর: "}{ow.answer}</p>}
                  </li>
                ))}
              </ol>
            </section>
          )}

          {/* সমার্থক শব্দ */}
          {activeExam.synonyms && activeExam.synonyms.length > 0 && (
            <section aria-labelledby="sec-synonyms" className="space-y-3 mb-6">
              <div className="flex items-center justify-between font-bold border-b border-slate-200 pb-1 break-after-avoid">
                <h4 id="sec-synonyms">{fmtNum(questionSectionCounter++)}. {isEnglish ? "Write a synonym for each word:" : "প্রদত্ত শব্দগুলোর সমার্থক শব্দ লেখো:"}</h4>
                <span className="text-xs bg-slate-100 px-2 py-0.5 rounded-sm whitespace-nowrap shrink-0">
                  {fmtNum(activeExam.synonyms[0]?.marks || 1)} × {fmtNum(activeExam.synonyms.length)} = {fmtNum(synonymMarks)}
                </span>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {activeExam.synonyms.map((sy, idx) => (
                  <div key={sy.id || idx} className="p-2.5 rounded-lg border border-slate-200 bg-slate-50/50 space-y-1 break-inside-avoid">
                    <p className="font-bold text-slate-800">({fmtNum(idx + 1)}) {sy.word}</p>
                    {paperMode === "worksheet" && <div className="border-b border-dashed border-slate-400 h-4 w-full mt-1"></div>}
                    {hasAnswerRendered && <p className={`text-xs text-emerald-700 font-bold ${ansPrintBlock}`}>{isEnglish ? "Synonym: " : "সমার্থক: "}{sy.answer}</p>}
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* যতিচিহ্ন / বিরামচিহ্ন ও ক্যাপিটালাইজেশন */}
          {activeExam.punctuation && activeExam.punctuation.length > 0 && (
            <section aria-labelledby="sec-punctuation" className="space-y-3 mb-6">
              <div className="flex items-center justify-between font-bold border-b border-slate-200 pb-1 break-after-avoid">
                <h4 id="sec-punctuation">{fmtNum(questionSectionCounter++)}. {isEnglish ? "Rewrite the sentences using capital letters and correct punctuation marks:" : "সঠিক বিরামচিহ্ন (যতিচিহ্ন) ব্যবহার করে বাক্য বা অনুচ্ছেদটি পুনরায় লেখো:"}</h4>
                <span className="text-xs bg-slate-100 px-2 py-0.5 rounded-sm whitespace-nowrap shrink-0">
                  {fmtNum(activeExam.punctuation[0]?.marks || 1)} × {fmtNum(activeExam.punctuation.length)} = {fmtNum(puncMarks)}
                </span>
              </div>
              <ol className="space-y-3 pl-6" style={listStyleObj}>
                {activeExam.punctuation.map((p, idx) => (
                  <li key={p.id || idx} className="space-y-1.5 break-inside-avoid">
                    <p
                      className={
                        isEnglish
                          ? "font-mono text-slate-800 bg-white p-1.5 rounded border border-slate-200 inline-block"
                          : "text-slate-800 bg-white p-2.5 sm:p-3 rounded-lg border border-slate-200 block leading-relaxed whitespace-pre-line"
                      }
                    >
                      {p.unpunctuated}
                    </p>
                    {paperMode === "worksheet" && (
                      <div className="space-y-2 pt-1">
                        {Array.from({ length: isEnglish ? 1 : 4 }).map((_, lineIdx) => (
                          <div key={lineIdx} className="border-b border-dashed border-slate-400 h-5 w-full" />
                        ))}
                      </div>
                    )}
                    {hasAnswerRendered && (
                      <p className={`text-xs text-emerald-700 font-bold mt-1 leading-relaxed whitespace-pre-line ${ansPrintBlock}`}>
                        {isEnglish ? "Correct: " : "সঠিক: "}{p.punctuated}
                      </p>
                    )}
                  </li>
                ))}
              </ol>
            </section>
          )}

          {/* Wh-Questions */}
          {activeExam.whQuestions && activeExam.whQuestions.length > 0 && (
            <section aria-labelledby="sec-wh" className="space-y-3 mb-6">
              <div className="flex items-center justify-between font-bold border-b border-slate-200 pb-1 break-after-avoid">
                <h4 id="sec-wh">{fmtNum(questionSectionCounter++)}. Make Wh-questions from the given sentences with the underlined words:</h4>
                <span className="text-xs bg-slate-100 px-2 py-0.5 rounded-sm whitespace-nowrap shrink-0">
                  {fmtNum(activeExam.whQuestions[0]?.marks || 2)} × {fmtNum(activeExam.whQuestions.length)} = {fmtNum(whMarks)}
                </span>
              </div>
              <ol className="space-y-3 pl-6" style={listStyleObj}>
                {activeExam.whQuestions.map((w, idx) => {
                  const rawTarget = (w.underlined || "").trim();
                  const norm = (s: string) => s.replace(/[\u2018\u2019]/g, "'");
                  const matchIdx = rawTarget ? norm(w.statement).indexOf(norm(rawTarget)) : -1;
                  return (
                    <li key={w.id || idx} className="space-y-1 break-inside-avoid">
                      <p className="font-semibold text-slate-800">
                        {matchIdx >= 0 ? (
                          <>
                            {w.statement.slice(0, matchIdx)}
                            <span className="underline decoration-2 underline-offset-4 decoration-slate-900 font-bold">
                              {w.statement.slice(matchIdx, matchIdx + rawTarget.length)}
                            </span>
                            {w.statement.slice(matchIdx + rawTarget.length)}
                          </>
                        ) : w.statement}
                      </p>
                      {paperMode === "worksheet" && <div className="border-b border-dashed border-slate-400 h-5 w-full mt-1"></div>}
                      {hasAnswerRendered && <p className={`text-xs text-emerald-700 font-bold mt-1 ${ansPrintBlock}`}>{isEnglish ? "Question: " : "প্রশ্ন: "}{w.expectedQuestion}</p>}
                    </li>
                  );
                })}
              </ol>
            </section>
          )}

          {/* অনুবাদ */}
          {activeExam.translation && activeExam.translation.length > 0 && (
            <section aria-labelledby="sec-translation" className="space-y-3 mb-6">
              <div className="flex items-center justify-between font-bold border-b border-slate-200 pb-1 break-after-avoid">
                <h4 id="sec-translation">{fmtNum(questionSectionCounter++)}. {isEnglish ? "Translate the sentences into English / Bengali:" : "বাক্যগুলোর অনুবাদ লেখো:"}</h4>
                <span className="text-xs bg-slate-100 px-2 py-0.5 rounded-sm whitespace-nowrap shrink-0">
                  {fmtNum(activeExam.translation[0]?.marks || 2)} × {fmtNum(activeExam.translation.length)} = {fmtNum(transMarks)}
                </span>
              </div>
              <ol className="space-y-2.5 pl-6" style={listStyleObj}>
                {activeExam.translation.map((t, idx) => (
                  <li key={t.id || idx} className="space-y-1 break-inside-avoid">
                    <p className="font-semibold text-slate-800">{t.source}</p>
                    {paperMode === "worksheet" && <div className="border-b border-dashed border-slate-400 h-5 w-full mt-1"></div>}
                    {hasAnswerRendered && <p className={`text-xs text-emerald-700 font-bold mt-1 ${ansPrintBlock}`}>{isEnglish ? "Translation: " : "অনুবাদ: "}{t.target}</p>}
                  </li>
                ))}
              </ol>
            </section>
          )}

          {/* বানান শুদ্ধিকরণ */}
          {activeExam.spelling && activeExam.spelling.length > 0 && (
            <section aria-labelledby="sec-spelling" className="space-y-3 mb-6">
              <div className="flex items-center justify-between font-bold border-b border-slate-200 pb-1 break-after-avoid">
                <h4 id="sec-spelling">{fmtNum(questionSectionCounter++)}. {isEnglish ? "Identify or correct the spelling errors:" : "সঠিক বানানটি চিহ্নিত করো বা শুদ্ধ করে লেখো:"}</h4>
                <span className="text-xs bg-slate-100 px-2 py-0.5 rounded-sm whitespace-nowrap shrink-0">
                  {fmtNum(activeExam.spelling[0]?.marks || 1)} × {fmtNum(activeExam.spelling.length)} = {fmtNum(spellMarks)}
                </span>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {activeExam.spelling.map((sp, idx) => (
                  <div key={sp.id || idx} className="p-2.5 rounded-lg border border-slate-200 bg-slate-50/50 space-y-1 break-inside-avoid">
                    <p className="font-semibold text-rose-700">({fmtNum(idx + 1)}) {sp.incorrect} ❌</p>
                    {paperMode === "worksheet" && <div className="border-b border-dashed border-slate-400 h-4 w-full mt-1"></div>}
                    {hasAnswerRendered && <p className={`text-xs text-emerald-700 font-bold ${ansPrintBlock}`}>{isEnglish ? "Correct: " : "শুদ্ধ: "}{sp.correct} ✅</p>}
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* সংলাপ পূরণ */}
          {activeExam.dialogue && activeExam.dialogue.length > 0 && (
            <section aria-labelledby="sec-dialogue" className="space-y-3 mb-6">
              <div className="flex items-center justify-between font-bold border-b border-slate-200 pb-1 break-after-avoid">
                <h4 id="sec-dialogue">{fmtNum(questionSectionCounter++)}. {isEnglish ? "Complete the conversation:" : "কথোপকথনটির খালি অংশ পূরণ করো:"}</h4>
                <span className="text-xs bg-slate-100 px-2 py-0.5 rounded-sm whitespace-nowrap shrink-0">
                  {fmtNum(activeExam.dialogue[0]?.marks || 5)} × {fmtNum(activeExam.dialogue.length)} = {fmtNum(dialMarks)}
                </span>
              </div>
              {activeExam.dialogue.map((d, idx) => (
                <div key={d.id || idx} className="p-3.5 rounded-xl border border-slate-200 bg-slate-50/60 space-y-2 break-inside-avoid">
                  {d.context && <p className="text-xs text-slate-500 italic mb-1">({d.context})</p>}
                  <div className="space-y-1.5 pl-2 border-l-2 border-sky-400">
                    {d.conversation.map((line, li) => (
                      <p key={li} className="text-xs sm:text-sm font-medium">
                        <strong>{line.speaker}:</strong>{" "}
                        {line.isBlank ? (
                          <>
                            {hasAnswerRendered && (
                              <span className={`text-emerald-700 font-bold underline decoration-dotted ${ansPrintInline}`}>
                                {/^[\s_.…?-]+$/.test(line.text || "") ? "—" : line.text}
                              </span>
                            )}
                            <span className={showAnswerKey ? (printTeacherCopy ? "hidden" : "hidden print:inline") : (printTeacherCopy ? "print:hidden" : "")}>
                              {paperMode === "worksheet" ? "________________________________" : "[ . . . . . . . . . . . . . . . . . ]"}
                            </span>
                          </>
                        ) : line.text}
                      </p>
                    ))}
                  </div>
                </div>
              ))}
            </section>
          )}

          {/* ফরম ও কার্ড পূরণ */}
          {activeExam.formFillup && activeExam.formFillup.length > 0 && (
            <section aria-labelledby="sec-form" className="space-y-3 mb-6">
              <div className="flex items-center justify-between font-bold border-b border-slate-200 pb-1 break-after-avoid">
                <h4 id="sec-form">{fmtNum(questionSectionCounter++)}. {isEnglish ? "Fill in the following card/form:" : "প্রদত্ত তথ্যের আলোকে ফরমটি পূরণ করো:"}</h4>
                <span className="text-xs bg-slate-100 px-2 py-0.5 rounded-sm whitespace-nowrap shrink-0">
                  {fmtNum(activeExam.formFillup[0]?.marks || 5)} × {fmtNum(activeExam.formFillup.length)} = {fmtNum(formMarks)}
                </span>
              </div>
              {activeExam.formFillup.map((f, idx) => (
                <div key={f.id || idx} className="p-4 rounded-xl border-2 border-slate-300 bg-white max-w-md mx-auto space-y-3 break-inside-avoid">
                  <h5 className="font-black text-sm text-center border-b pb-2 text-slate-800">{f.formTitle}</h5>
                  <div className="space-y-2.5 text-xs sm:text-sm">
                    {f.fields.map((field, fi) => (
                      <div key={fi} className="flex items-center gap-2">
                        <span className="w-36 sm:w-44 shrink-0 font-bold text-slate-700">{field.label}:</span>
                        <div className="flex-1 border-b border-dashed border-slate-400 min-h-[20px] flex items-end pb-0.5">
                          {hasAnswerRendered && (
                            <span className={`text-xs font-semibold text-emerald-700 ${ansPrintInline}`}>
                              {field.value || field.placeholder || (isEnglish ? "[Sample Student Entry]" : "[শিক্ষার্থীর নমুনা তথ্য]")}
                            </span>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </section>
          )}

          {/* মুখে মুখে গণনা / সংক্ষেপে উত্তর */}
          {activeExam.mentalMath && activeExam.mentalMath.length > 0 && (
            <section aria-labelledby="sec-mental" className="space-y-3 mb-6">
              <div className="flex items-center justify-between font-bold border-b border-slate-200 pb-1 break-after-avoid">
                <h4 id="sec-mental">{fmtNum(questionSectionCounter++)}. সংক্ষেপে উত্তর দাও / মুখে মুখে গণনা করো:</h4>
                <span className="text-xs bg-slate-100 px-2 py-0.5 rounded-sm whitespace-nowrap shrink-0">
                  {fmtNum(activeExam.mentalMath[0]?.marks || 1)} × {fmtNum(activeExam.mentalMath.length)} = {fmtNum(mentalMarks)}
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {activeExam.mentalMath.map((mm, idx) => (
                  <div key={mm.id || idx} className="p-2.5 rounded-lg border border-slate-200 bg-slate-50/50 flex items-center justify-between break-inside-avoid">
                    <span className="font-bold text-slate-800 text-sm">({fmtNum(idx + 1)}) {mm.problem}</span>
                    {paperMode === "worksheet" ? (
                      <div className="w-20 h-7 border border-slate-300 rounded bg-white"></div>
                    ) : null}
                    {hasAnswerRendered && <span className={`text-xs font-black text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded ${ansPrintInlineBlock}`}>{mm.answer}</span>}
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* সম্পর্ক প্রতীক বসাও */}
          {activeExam.relationSymbols && activeExam.relationSymbols.length > 0 && (
            <section aria-labelledby="sec-rel" className="space-y-3 mb-6">
              <div className="flex items-center justify-between font-bold border-b border-slate-200 pb-1 break-after-avoid">
                <h4 id="sec-rel">{fmtNum(questionSectionCounter++)}. খালি ঘরে সঠিক সম্পর্ক প্রতীক (&lt;, &gt; বা =) বসাও:</h4>
                <span className="text-xs bg-slate-100 px-2 py-0.5 rounded-sm whitespace-nowrap shrink-0">
                  {fmtNum(activeExam.relationSymbols[0]?.marks || 1)} × {fmtNum(activeExam.relationSymbols.length)} = {fmtNum(relationMarks)}
                </span>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {activeExam.relationSymbols.map((rs, idx) => (
                  <div key={rs.id || idx} className="p-2.5 rounded-lg border border-slate-200 bg-slate-50/50 flex items-center justify-center gap-2 break-inside-avoid">
                    <span className="font-bold text-sm text-slate-800">({fmtNum(idx + 1)}) {rs.left}</span>
                    <div className="w-8 h-8 rounded border-2 border-slate-400 bg-white flex items-center justify-center font-black text-emerald-700">
                      <span className={ansPrintInline}>{hasAnswerRendered ? rs.correctSymbol : ""}</span>
                    </div>
                    <span className="font-bold text-sm text-slate-800">{rs.right}</span>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* স্থানীয় মান নির্ণয় */}
          {activeExam.placeValue && activeExam.placeValue.length > 0 && (
            <section aria-labelledby="sec-pv" className="space-y-3 mb-6">
              <div className="flex items-center justify-between font-bold border-b border-slate-200 pb-1 break-after-avoid">
                <h4 id="sec-pv">{fmtNum(questionSectionCounter++)}. চিহ্নিত অঙ্কের স্থানীয় মান নির্ণয় করো:</h4>
                <span className="text-xs bg-slate-100 px-2 py-0.5 rounded-sm whitespace-nowrap shrink-0">
                  {fmtNum(activeExam.placeValue[0]?.marks || 2)} × {fmtNum(activeExam.placeValue.length)} = {fmtNum(placeValMarks)}
                </span>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {activeExam.placeValue.map((pv, idx) => (
                  <div key={pv.id || idx} className="p-2.5 rounded-lg border border-slate-200 bg-slate-50/50 space-y-1 break-inside-avoid">
                    <p className="font-bold text-sm text-slate-800">({fmtNum(idx + 1)}) সংখ্যা: {pv.number} (অঙ্ক: {pv.digit})</p>
                    {paperMode === "worksheet" && <div className="border-b border-dashed border-slate-400 h-4 w-full mt-1"></div>}
                    {hasAnswerRendered && <p className={`text-xs text-emerald-700 font-bold ${ansPrintBlock}`}>স্থানীয় মান: {pv.placeValue}</p>}
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* কথায় ও অঙ্কে লেখা */}
          {activeExam.inWords && activeExam.inWords.length > 0 && (
            <section aria-labelledby="sec-iw" className="space-y-3 mb-6">
              <div className="flex items-center justify-between font-bold border-b border-slate-200 pb-1 break-after-avoid">
                <h4 id="sec-iw">{fmtNum(questionSectionCounter++)}. সংখ্যাগুলো কথায় লেখো:</h4>
                <span className="text-xs bg-slate-100 px-2 py-0.5 rounded-sm whitespace-nowrap shrink-0">
                  {fmtNum(activeExam.inWords[0]?.marks || 1)} × {fmtNum(activeExam.inWords.length)} = {fmtNum(inWordsMarks)}
                </span>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {activeExam.inWords.map((iw, idx) => (
                  <div key={iw.id || idx} className="p-2.5 rounded-lg border border-slate-200 bg-slate-50/50 space-y-1 break-inside-avoid">
                    <p className="font-bold text-base text-sky-800">({fmtNum(idx + 1)}) {iw.figure}</p>
                    {paperMode === "worksheet" && <div className="border-b border-dashed border-slate-400 h-4 w-full mt-1"></div>}
                    {hasAnswerRendered && <p className={`text-xs text-emerald-700 font-bold ${ansPrintBlock}`}>কথায়: {iw.inWords}</p>}
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* জ্যামিতি ও চিত্রাঙ্কন */}
          {activeExam.geometry && activeExam.geometry.length > 0 && (
            <section aria-labelledby="sec-geom" className="space-y-3 mb-6">
              <div className="flex items-center justify-between font-bold border-b border-slate-200 pb-1 break-after-avoid">
                <h4 id="sec-geom">{fmtNum(questionSectionCounter++)}. চিত্রসহ সংজ্ঞা লেখো ও চিত্র অঙ্কন করো:</h4>
                <span className="text-xs bg-slate-100 px-2 py-0.5 rounded-sm whitespace-nowrap shrink-0">
                  {fmtNum(activeExam.geometry[0]?.marks || 5)} × {fmtNum(activeExam.geometry.length)} = {fmtNum(geomMarks)}
                </span>
              </div>
              <div className="space-y-4">
                {activeExam.geometry.map((g, idx) => (
                  <div key={g.id || idx} className="p-3.5 rounded-xl border border-slate-200 bg-slate-50/50 space-y-2 break-inside-avoid">
                    <p className="font-bold text-slate-800">({fmtNum(idx + 1)}) {g.drawInstruction}</p>
                    {paperMode === "worksheet" && (
                      <div className="w-full h-32 border-2 border-dashed border-slate-300 rounded-lg bg-white flex items-center justify-center text-xs text-slate-400">
                        এখানে চিত্র আঁকো ও চিহ্নিত করো
                      </div>
                    )}
                    {hasAnswerRendered && (
                      <div className={`text-xs text-emerald-800 bg-emerald-50 p-2 rounded ${ansPrintBlock}`}>
                        <p><strong>সংজ্ঞা ({g.term}):</strong> {g.definition}</p>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* সময় ও পরিমাপ সম্পর্কিত হিসাব */}
          {activeExam.timeMeasurement && activeExam.timeMeasurement.length > 0 && (
            <section aria-labelledby="sec-tm" className="space-y-3 mb-6">
              <div className="flex items-center justify-between font-bold border-b border-slate-200 pb-1 break-after-avoid">
                <h4 id="sec-tm">{fmtNum(questionSectionCounter++)}. সময় ও পরিমাপের সমস্যার সমাধান করো:</h4>
                <span className="text-xs bg-slate-100 px-2 py-0.5 rounded-sm whitespace-nowrap shrink-0">
                  {fmtNum(activeExam.timeMeasurement[0]?.marks || 3)} × {fmtNum(activeExam.timeMeasurement.length)} = {fmtNum(timeMeasMarks)}
                </span>
              </div>
              <ol className="space-y-3 pl-6" style={listStyleObj}>
                {activeExam.timeMeasurement.map((tm, idx) => (
                  <li key={tm.id || idx} className="space-y-1 break-inside-avoid">
                    <p className="font-semibold text-slate-800">{tm.problem}</p>
                    {paperMode === "worksheet" && <div className="space-y-1.5 pt-1"><div className="border-b border-dashed border-slate-400 h-4 w-full"></div><div className="border-b border-dashed border-slate-400 h-4 w-full"></div></div>}
                    {hasAnswerRendered && <p className={`text-xs text-emerald-700 font-bold mt-1 ${ansPrintBlock}`}>উত্তর: {tm.answer}</p>}
                  </li>
                ))}
              </ol>
            </section>
          )}

          {/* ছক পূরণ ও শ্রেণিবিন্যাস */}
          {activeExam.classification && activeExam.classification.length > 0 && (
            <section aria-labelledby="sec-class" className="space-y-3 mb-6">
              <div className="flex items-center justify-between font-bold border-b border-slate-200 pb-1 break-after-avoid">
                <h4 id="sec-class">{fmtNum(questionSectionCounter++)}. উপাদানগুলো সঠিক ছকে পৃথক করে লেখো:</h4>
                <span className="text-xs bg-slate-100 px-2 py-0.5 rounded-sm whitespace-nowrap shrink-0">
                  {fmtNum(activeExam.classification[0]?.marks || 5)} × {fmtNum(activeExam.classification.length)} = {fmtNum(classMarks)}
                </span>
              </div>
              {activeExam.classification.map((cl, idx) => (
                <div key={cl.id || idx} className="p-3.5 rounded-xl border border-slate-200 bg-white space-y-2.5 break-inside-avoid">
                  <p className="font-bold text-slate-800 text-xs sm:text-sm">
                    ({fmtNum(idx + 1)}) {cl.title}:
                  </p>
                  <p className="text-xs text-slate-600 bg-slate-50 p-2 rounded border border-slate-200">
                    <strong>উপাদান তালিকা:</strong> {cl.items.join(" , ")}
                  </p>
                  <div className="grid grid-cols-2 border border-slate-300 rounded-lg overflow-hidden">
                    {cl.columns.map((col, ci) => (
                      <div key={ci} className={ci > 0 ? "border-l border-slate-300" : ""}>
                        <div className="bg-slate-100 font-bold text-xs p-2 text-center text-slate-800 border-b border-slate-300">{col.name}</div>
                        <div className="p-2 space-y-1 min-h-[70px]">
                          {hasAnswerRendered && (
                            <div className={`space-y-1 ${ansPrintBlock}`}>
                              {col.items.map((it, iti) => <p key={iti} className="text-xs text-emerald-700 font-medium">• {it}</p>)}
                            </div>
                          )}
                          {paperMode === "worksheet" && (
                            <div className={`space-y-2 pt-1 ${showAnswerKey ? (printTeacherCopy ? "hidden" : "hidden print:block") : (printTeacherCopy ? "print:hidden" : "")}`}>
                              <div className="border-b border-dashed border-slate-300 h-4"></div>
                              <div className="border-b border-dashed border-slate-300 h-4"></div>
                              <div className="border-b border-dashed border-slate-300 h-4"></div>
                            </div>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </section>
          )}

          {/* পার্থক্য বা তুলনা লিখন */}
          {activeExam.differences && activeExam.differences.length > 0 && (
            <section aria-labelledby="sec-diff" className="space-y-3 mb-6">
              <div className="flex items-center justify-between font-bold border-b border-slate-200 pb-1 break-after-avoid">
                <h4 id="sec-diff">
                  {fmtNum(questionSectionCounter++)}. {activeExam.differences.length === 1
                    ? `${activeExam.differences[0]?.itemA} ও ${activeExam.differences[0]?.itemB}-এর মধ্যে পার্থক্য লেখো:`
                    : "নিচের বিষয়গুলোর মধ্যে পার্থক্য লেখো:"}
                </h4>
                <span className="text-xs bg-slate-100 px-2 py-0.5 rounded-sm whitespace-nowrap shrink-0">
                  {fmtNum(activeExam.differences[0]?.marks || 5)} × {fmtNum(activeExam.differences.length)} = {fmtNum(diffMarks)}
                </span>
              </div>
              {activeExam.differences.map((df, idx) => (
                <div key={df.id || idx} className="p-3 rounded-xl border border-slate-200 bg-white space-y-2 break-inside-avoid">
                  {activeExam.differences && activeExam.differences.length > 1 && (
                    <p className="font-bold text-slate-800 text-xs sm:text-sm">
                      ({fmtNum(idx + 1)}) {df.itemA} ও {df.itemB}-এর মধ্যে পার্থক্য:
                    </p>
                  )}
                  <div className="overflow-x-auto pb-1">
                    <div className="min-w-[420px] sm:min-w-0 grid grid-cols-3 border border-slate-300 rounded-lg overflow-hidden text-xs">
                      <div className="bg-slate-100 font-bold p-1.5 text-center border-b border-r border-slate-300">বৈশিষ্ট্য</div>
                      <div className="bg-slate-100 font-bold p-1.5 text-center border-b border-r border-slate-300 text-sky-900">{df.itemA}</div>
                      <div className="bg-slate-100 font-bold p-1.5 text-center border-b border-slate-300 text-emerald-900">{df.itemB}</div>
                      {df.points.map((pt, pti) => (
                        <React.Fragment key={pti}>
                          <div className="p-2 font-semibold bg-slate-50 border-r border-b border-slate-200 text-slate-700">{pt.aspect}</div>
                          <div className="p-2 border-r border-b border-slate-200">
                            {hasAnswerRendered && <span className={ansPrintInline}>{pt.valA}</span>}
                            <span className={`inline-block w-full min-w-[4rem] border-b border-dashed border-slate-400 align-bottom ${showAnswerKey ? (printTeacherCopy ? "hidden" : "hidden print:inline-block") : (printTeacherCopy ? "print:hidden" : "")}`}>&nbsp;</span>
                          </div>
                          <div className="p-2 border-b border-slate-200">
                            {hasAnswerRendered && <span className={ansPrintInline}>{pt.valB}</span>}
                            <span className={`inline-block w-full min-w-[4rem] border-b border-dashed border-slate-400 align-bottom ${showAnswerKey ? (printTeacherCopy ? "hidden" : "hidden print:inline-block") : (printTeacherCopy ? "print:hidden" : "")}`}>&nbsp;</span>
                          </div>
                        </React.Fragment>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </section>
          )}

          {/* কারণ ও ফলাফল নির্ণয় */}
          {activeExam.causeEffect && activeExam.causeEffect.length > 0 && (
            <section aria-labelledby="sec-ce" className="space-y-3 mb-6">
              <div className="flex items-center justify-between font-bold border-b border-slate-200 pb-1 break-after-avoid">
                <h4 id="sec-ce">
                  {fmtNum(questionSectionCounter++)}. {activeExam.causeEffect.length === 1
                    ? `${activeExam.causeEffect[0]?.topic}-এর কারণ ও ফলাফল লেখো:`
                    : "নিচের বিষয়গুলোর কারণ ও ফলাফল লেখো:"}
                </h4>
                <span className="text-xs bg-slate-100 px-2 py-0.5 rounded-sm whitespace-nowrap shrink-0">
                  {fmtNum(activeExam.causeEffect[0]?.marks || 4)} × {fmtNum(activeExam.causeEffect.length)} = {fmtNum(causeMarks)}
                </span>
              </div>
              {activeExam.causeEffect.map((ce, idx) => (
                <div key={ce.id || idx} className="p-3.5 rounded-xl border border-slate-200 bg-white space-y-2 break-inside-avoid">
                  {activeExam.causeEffect && activeExam.causeEffect.length > 1 && (
                    <p className="font-bold text-slate-800 text-xs sm:text-sm">
                      ({fmtNum(idx + 1)}) {ce.topic}
                    </p>
                  )}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="p-2.5 rounded-lg border border-rose-200 bg-rose-50/30">
                      <h5 className="font-bold text-xs text-rose-800 mb-1 border-b border-rose-200 pb-1">কারণসমূহ:</h5>
                      <div className="space-y-1 text-xs">
                        {hasAnswerRendered && <div className={ansPrintBlock}>{ce.causes.map((c, ci) => <p key={ci}>• {c}</p>)}</div>}
                        <div className={`space-y-2 pt-1 ${showAnswerKey ? (printTeacherCopy ? "hidden" : "hidden print:block") : (printTeacherCopy ? "print:hidden" : "")}`}>
                          <div className="border-b border-dashed border-rose-300 h-4"></div>
                          <div className="border-b border-dashed border-rose-300 h-4"></div>
                        </div>
                      </div>
                    </div>
                    <div className="p-2.5 rounded-lg border border-amber-200 bg-amber-50/30">
                      <h5 className="font-bold text-xs text-amber-800 mb-1 border-b border-amber-200 pb-1">ফলাফল ও প্রভাব:</h5>
                      <div className="space-y-1 text-xs">
                        {hasAnswerRendered && <div className={ansPrintBlock}>{ce.effects.map((e, ei) => <p key={ei}>• {e}</p>)}</div>}
                        <div className={`space-y-2 pt-1 ${showAnswerKey ? (printTeacherCopy ? "hidden" : "hidden print:block") : (printTeacherCopy ? "print:hidden" : "")}`}>
                          <div className="border-b border-dashed border-amber-300 h-4"></div>
                          <div className="border-b border-dashed border-amber-300 h-4"></div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </section>
          )}
        </div>

        {/* Paper Footer for Print (Minimal) */}
        <footer className="mt-4 pt-2 border-t border-slate-200 text-[10px] text-slate-400 flex justify-between items-center print:mt-3 print:pt-1.5 print:flex">
          <span>{isEnglish ? "Prathomik Pathshala" : "প্রাথমিক পাঠশালা"}</span>
          <span>
            {paperMode === "worksheet"
              ? isEnglish
                ? "Teacher's Signature: ____________"
                : "শিক্ষকের স্বাক্ষর: ____________"
              : isEnglish
              ? "— End —"
              : "— সমাপ্ত —"}
          </span>
        </footer>
      </section>

      {/* Sticky Footer Action Bar (Scoped to paper sheet so it never occludes config/blueprint above) */}
      <nav
        aria-label="প্রশ্নপত্র উত্তরমালা ও প্রিন্ট ফুটার কন্ট্রোল"
        className="sticky bottom-2 sm:bottom-3 z-30 rounded-2xl bg-white/95 backdrop-blur-md border border-slate-200/90 p-2 sm:p-3 px-2.5 sm:px-4 flex flex-col sm:flex-row sm:items-center justify-between shadow-xl gap-1.5 sm:gap-2 print:hidden"
      >
        <div className="flex items-center justify-between sm:justify-start gap-1.5 sm:gap-2 w-full sm:w-auto min-w-0">
          <div className="flex items-center gap-1.5 sm:gap-2 min-w-0 flex-1 sm:flex-initial">
            <Button
              variant={showAnswerKey ? "tonal" : "secondary"}
              size="sm"
              leftIcon={showAnswerKey ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              onClick={() => setShowAnswerKey(!showAnswerKey)}
              aria-label={showAnswerKey ? "উত্তরমালা লুকান" : "উত্তরমালা দেখুন"}
              aria-pressed={showAnswerKey}
              className="shrink-0"
            >
              {showAnswerKey ? "লুকান" : "উত্তরমালা"}
            </Button>

            <div
              data-testid="footer-selected-marks"
              aria-live="polite"
              className="px-2 sm:px-2.5 py-1.5 rounded-xl bg-[#EEF8F3] border border-[#CBE5D8] text-[#00563F] text-xs font-semibold flex items-center gap-1 sm:gap-1.5 min-w-0 truncate"
              title="বর্তমানে প্রস্তুতকৃত প্রশ্নপত্র ও নির্বাচিত কাঠামোর নম্বর"
            >
              <span className="hidden md:inline text-[#006A4E] shrink-0">
                {calculatedTotalMarks === blueprintTotalMarks ? "নির্বাচিত:" : "মূলপত্র:"}
              </span>
              <strong className="font-bold shrink-0">{toBnDigits(calculatedTotalMarks)} নম্বর</strong>
              <span className="text-[11px] text-[#006A4E] font-medium truncate">
                ({toBnDigits(calculatedTotalQuestions)}টি{calculatedTotalMarks !== blueprintTotalMarks ? ` / ${toBnDigits(blueprintTotalMarks)}` : ""})
              </span>
            </div>
          </div>

          <span className="sm:hidden shrink-0">
            <IconButton
              icon={<ArrowUp className="w-4 h-4" />}
              ariaLabel="পৃষ্ঠার শুরুতে স্ক্রোল করুন"
              variant="secondary"
              size="sm"
              showTooltip={false}
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            />
          </span>
        </div>

        <div className="flex flex-wrap sm:flex-nowrap items-center gap-1.5 sm:gap-2 w-full sm:w-auto sm:ml-auto">
          <Button
            variant="secondary"
            size="sm"
            onClick={() => handlePrint(true)}
            title="উত্তরমালাসহ শিক্ষকের সমাধান কপি প্রিন্ট করুন"
            aria-label="উত্তরমালাসহ প্রিন্ট"
            className="flex-1 sm:flex-initial min-w-0 px-2.5 sm:px-3"
          >
            <span className="hidden xs:inline">+ উত্তরমালাসহ প্রিন্ট</span>
            <span className="xs:hidden">+ উত্তরমালাসহ</span>
          </Button>

          <Button
            variant="ink"
            size="sm"
            leftIcon={<Printer className="w-4 h-4" />}
            onClick={() => handlePrint(false)}
            title="শিক্ষার্থীদের জন্য পরিষ্কার প্রশ্নপত্র প্রিন্ট বা PDF করুন"
            aria-label="প্রশ্নপত্র প্রিন্ট বা PDF হিসেবে সংরক্ষণ"
            className="flex-1 sm:flex-initial min-w-0 px-2.5 sm:px-3"
          >
            প্রিন্ট / PDF
          </Button>

          <span className="hidden sm:inline-flex shrink-0">
            <IconButton
              icon={<ArrowUp className="w-4 h-4" />}
              ariaLabel="পৃষ্ঠার শুরুতে স্ক্রোল করুন"
              variant="secondary"
              size="sm"
              showTooltip={false}
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            />
          </span>
        </div>
      </nav>
      </div>

      {/* ✨ AI Exam Generator Modal */}
      <AiExamGeneratorModal
        isOpen={isAiModalOpen}
        onClose={() => setIsAiModalOpen(false)}
        currentClassId={selectedClassId}
        currentSubjectKey={selectedSubjectKey}
        onExamGenerated={handleAiExamGenerated}
      />
    </article>
  );
}
