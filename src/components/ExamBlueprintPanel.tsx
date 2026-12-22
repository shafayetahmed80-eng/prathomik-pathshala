"use client";

import React, { useState } from "react";
import { 
  ExamBlueprintConfig, 
  CategoryBlueprintConfig,
  SeenBlueprintConfig
} from "@/data/examQuestions";
import { 
  PRESET_OPTIONS, 
  PresetType, 
  calculateBlueprintTotal,
  calculateSeenMarks,
  CategoryGroup
} from "@/data/blueprintConfig";
import { getPassagesForSubject } from "@/data/seenPassages";
import { 
  Sliders, 
  ChevronDown, 
  ChevronUp, 
  Sparkles, 
  RotateCcw, 
  Plus, 
  Minus, 
  CheckSquare, 
  Square,
  BookOpen,
  Calculator,
  Compass,
  FileCheck2,
  Layers
} from "lucide-react";
import { Button, SegmentedControl, type SegmentedOption } from "@/components/ui";
import { toBnDigits } from "@/utils/bnDigits";

interface ExamBlueprintPanelProps {
  blueprint: ExamBlueprintConfig;
  onChange: (updatedBlueprint: ExamBlueprintConfig | ((prev: ExamBlueprintConfig) => ExamBlueprintConfig)) => void;
  selectedPreset: PresetType;
  onSelectPreset: (preset: PresetType) => void;
  onGenerate: () => void;
  classId: string;
  subjectKey: string;
  seenConfig?: SeenBlueprintConfig;
  onSeenConfigChange?: (updated: SeenBlueprintConfig) => void;
}

export default function ExamBlueprintPanel({
  blueprint,
  onChange,
  selectedPreset,
  onSelectPreset,
  onGenerate,
  classId,
  subjectKey,
  seenConfig,
  onSeenConfigChange
}: ExamBlueprintPanelProps) {
  const [isOpen, setIsOpen] = useState(true);
  const [isCategoriesOpen, setIsCategoriesOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<"all" | CategoryGroup>("all");

  const { totalQuestions, totalMarks } = calculateBlueprintTotal(blueprint, seenConfig);

  const availablePassages = getPassagesForSubject(classId, subjectKey);
  const isSeenApplicable = subjectKey === "english" && availablePassages.length > 0;
  const seenMarksData = calculateSeenMarks(seenConfig);

  const handleToggleSeen = () => {
    if (!seenConfig || !onSeenConfigChange) return;
    onSeenConfigChange({
      ...seenConfig,
      enabled: !seenConfig.enabled
    });
  };

  const handlePassageSelect = (passageId: string) => {
    if (!seenConfig || !onSeenConfigChange) return;
    onSeenConfigChange({
      ...seenConfig,
      passageId
    });
  };

  const handleSeenSubCount = (key: "mcqCount" | "fillCount" | "trueFalseCount" | "shortCount", delta: number) => {
    if (!seenConfig || !onSeenConfigChange) return;
    const current = seenConfig.subQuestions[key];
    const nextVal = Math.max(0, current + delta);
    onSeenConfigChange({
      ...seenConfig,
      subQuestions: {
        ...seenConfig.subQuestions,
        [key]: nextVal
      }
    });
  };

  const handleSeenSubMarks = (key: "mcqMarks" | "fillMarks" | "trueFalseMarks" | "shortMarks", val: number) => {
    if (!seenConfig || !onSeenConfigChange) return;
    const safeMarks = Math.max(0.5, Math.min(10, val));
    onSeenConfigChange({
      ...seenConfig,
      subQuestions: {
        ...seenConfig.subQuestions,
        [key]: safeMarks
      }
    });
  };

  const handleGenerateClick = () => {
    if (typeof window !== "undefined" && window.innerWidth < 768) {
      setIsOpen(false);
      setTimeout(() => {
        const container = document.getElementById("exam-paper-container");
        if (container) {
          container.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      }, 100);
    }
    onGenerate();
  };

  const handleToggleCategory = (key: string) => {
    const singleItemKeys = ["matching", "poemCompletion", "formFillup", "dialogue", "classification", "differences", "causeEffect"];
    const defaultAddCount = singleItemKeys.includes(key) ? 1 : key === "broadQuestions" ? 2 : 5;
    onChange((prev) => {
      const current = prev[key];
      if (!current) return prev;
      const nextEnabled = !current.enabled;
      const nextCount = nextEnabled && current.count === 0 ? defaultAddCount : current.count;
      return {
        ...prev,
        [key]: {
          ...current,
          enabled: nextEnabled,
          count: nextCount
        }
      };
    });
  };

  const handleCountChange = (key: string, delta: number) => {
    onChange((prev) => {
      const current = prev[key];
      if (!current) return prev;
      const nextCount = Math.max(0, current.count + delta);
      return {
        ...prev,
        [key]: {
          ...current,
          count: nextCount,
          enabled: nextCount > 0 ? true : current.enabled
        }
      };
    });
  };

  const handleMarksChange = (key: string, newMarks: number) => {
    const safeMarks = Math.max(0.5, Math.min(20, newMarks));
    onChange((prev) => {
      const current = prev[key];
      if (!current) return prev;
      return {
        ...prev,
        [key]: {
          ...current,
          marksPerQuestion: safeMarks
        }
      };
    });
  };

  // Filter categories applicable to the current subject and selected group
  const allCategories = Object.values(blueprint);
  const enabledCategoryCount = allCategories.filter((c) => c.enabled && c.count > 0).length;
  const filteredCategories = activeTab === "all" 
    ? allCategories 
    : allCategories.filter(cat => cat.group === activeTab);

  // Group counts for tabs
  const groupCounts = {
    all: allCategories.length,
    core: allCategories.filter(c => c.group === "core").length,
    language: allCategories.filter(c => c.group === "language").length,
    math: allCategories.filter(c => c.group === "math").length,
    science: allCategories.filter(c => c.group === "science").length
  };

  const groupTabOptions: SegmentedOption<"all" | CategoryGroup>[] = [
    {
      value: "all",
      label: `সকল ক্যাটাগরি (${toBnDigits(groupCounts.all)})`,
      icon: <Layers className="w-3.5 h-3.5" />,
    },
    ...(groupCounts.core > 0
      ? [
          {
            value: "core" as const,
            label: `মৌলিক ক্যাটাগরি (${toBnDigits(groupCounts.core)})`,
            icon: <FileCheck2 className="w-3.5 h-3.5" />,
          },
        ]
      : []),
    ...(groupCounts.language > 0
      ? [
          {
            value: "language" as const,
            label: `ভাষা ও ব্যাকরণ (${toBnDigits(groupCounts.language)})`,
            icon: <BookOpen className="w-3.5 h-3.5" />,
          },
        ]
      : []),
    ...(groupCounts.math > 0
      ? [
          {
            value: "math" as const,
            label: `গণিত বিশেষ (${toBnDigits(groupCounts.math)})`,
            icon: <Calculator className="w-3.5 h-3.5" />,
          },
        ]
      : []),
    ...(groupCounts.science > 0
      ? [
          {
            value: "science" as const,
            label: `বিজ্ঞান ও অনুসন্ধান (${toBnDigits(groupCounts.science)})`,
            icon: <Compass className="w-3.5 h-3.5" />,
          },
        ]
      : []),
  ];

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-xs print:hidden overflow-hidden transition-all duration-300 mb-5">
      {/* Header Bar */}
      <div 
        role="button"
        tabIndex={0}
        aria-expanded={isOpen}
        aria-label="ডাইনামিক প্রশ্ন কাঠামো ও নম্বর বিন্যাস কন্ট্রোলার টগল করুন"
        onClick={() => setIsOpen(!isOpen)}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            setIsOpen(!isOpen);
          }
        }}
        className="px-3.5 sm:px-6 py-3.5 bg-[#F8FAFC] hover:bg-[#F1F5F9]/70 border-b border-slate-200/80 flex flex-wrap items-center justify-between gap-2 cursor-pointer select-none transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#006A4E]"
      >
        <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
          <div className="w-9 h-9 rounded-xl bg-[#006A4E] text-white flex items-center justify-center shadow-xs shrink-0">
            <Sliders className="w-5 h-5" />
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <h3 className="font-bold text-sm sm:text-base text-slate-800 leading-snug">
                ডাইনামিক প্রশ্ন কাঠামো ও নম্বর বিন্যাস
              </h3>
              <span className="hidden sm:inline-block px-2 py-0.5 rounded-full text-[10px] font-semibold bg-[#EEF8F3] text-[#00563F] border border-[#CBE5D8] whitespace-nowrap shrink-0">
                {toBnDigits(allCategories.length)}টি ক্যাটাগরি উপলব্ধ
              </span>
            </div>
            <p className="text-xs text-slate-500 font-medium hidden sm:block">
              প্রশ্নের সংখ্যা, প্রতি প্রশ্নের নম্বর ও যেকোনো ক্যাটাগরি ইচ্ছামতো যুক্ত বা পরিবর্তন করুন
            </p>
          </div>
        </div>

        {/* Live Badges and Toggle Indicator */}
        <div className="flex items-center gap-2.5 shrink-0">
          <div className="flex items-center gap-1.5 sm:gap-2">
            <div className="px-2.5 py-1 rounded-lg bg-slate-100 border border-slate-200 text-slate-800 text-xs font-semibold flex items-center gap-1.5 whitespace-nowrap">
              <span className="text-[11px] text-slate-500 font-medium hidden xs:inline">মোট প্রশ্ন:</span>
              <span className="font-bold text-[#0F172A]">{toBnDigits(totalQuestions)}টি</span>
            </div>
            <div className="px-2.5 py-1 rounded-lg bg-[#EEF8F3] border border-[#CBE5D8] text-[#00563F] text-xs font-semibold flex items-center gap-1.5 whitespace-nowrap">
              <span className="text-[11px] text-[#006A4E] font-medium hidden xs:inline">পূর্ণমান:</span>
              <span className="font-bold text-[#00563F]">{toBnDigits(totalMarks)} নম্বর</span>
            </div>
          </div>
          
          <span 
            className="p-2 min-w-[40px] min-h-[40px] rounded-xl text-slate-500 transition-colors flex items-center justify-center"
            aria-hidden="true"
          >
            {isOpen ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
          </span>
        </div>
      </div>

      {/* Accordion Content */}
      {isOpen && (
        <div className="p-4 sm:p-6 space-y-5">
          {/* Preset Buttons */}
          <fieldset>
            <legend className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-2">
              আদর্শ প্রিসেট সিলেক্ট করুন (১-ক্লিকে রেডি ফরম্যাট)
            </legend>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2">
              {PRESET_OPTIONS.map((opt) => {
                const isSelected = selectedPreset === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => onSelectPreset(opt.id)}
                    className={`min-w-0 px-3 py-2.5 rounded-[12px] border text-left transition-all cursor-pointer flex items-center touch-manipulation focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#006A4E] ${
                      isSelected
                        ? "bg-[#0F172A] border-[#0F172A] text-white shadow-xs"
                        : "bg-white hover:bg-[#F8FAFC] border-[#D5DCE4] hover:border-[#94A3B8] text-[#0F172A]"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-1.5 w-full flex-wrap">
                      <span className="font-semibold text-xs leading-snug">{opt.label}</span>
                      <span className={`text-[10px] font-semibold px-1.5 py-0.5 rounded-md whitespace-nowrap shrink-0 ${
                        isSelected ? "bg-[#006A4E] text-white" : "bg-[#EEF8F3] text-[#00563F]"
                      }`}>
                        {opt.id === "nctb_summative" 
                          ? (classId === "pre-primary" || classId === "class-1" || classId === "class-2" ? "৫০ নম্বর" : "৭০ নম্বর")
                          : opt.marksBadge}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </fieldset>

          {/* 📖 Seen Comprehension (পাঠ্যাংশ ভিত্তিক সমন্বিত মূল্যায়ন) Card */}
          {isSeenApplicable && seenConfig && (
            <div className={`rounded-2xl border-2 transition-all p-4 sm:p-5 ${
              seenConfig.enabled 
                ? "bg-[#FFFBEB] border-[#F59E0B]/60 shadow-xs" 
                : "bg-slate-50 border-slate-200 opacity-80"
            }`}>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-amber-200/60">
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    role="checkbox"
                    aria-checked={seenConfig.enabled}
                    aria-label="Seen Comprehension পাঠ্যাংশ অন্তর্ভুক্ত করুন"
                    onClick={handleToggleSeen}
                    className="p-2 min-w-[40px] min-h-[40px] rounded-xl text-amber-700 hover:text-amber-800 touch-manipulation flex items-center justify-center cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#006A4E]"
                  >
                    {seenConfig.enabled ? (
                      <CheckSquare className="w-5 h-5 text-[#006A4E]" />
                    ) : (
                      <Square className="w-5 h-5 text-slate-400" />
                    )}
                  </button>
                  <div>
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="text-base">📖</span>
                      <h4 className="font-bold text-sm sm:text-base text-slate-900">
                        SEEN COMPREHENSION (পাঠ্যবইয়ের পাঠ্যাংশ)
                      </h4>
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-100 text-amber-900 border border-amber-300">
                        PART - A • {seenMarksData.totalMarks} নম্বর
                      </span>
                    </div>
                    <p className="text-xs text-slate-600 mt-0.5">
                      পাঠ্যবইয়ের প্যাসেজের আলোকে ১ (MCQ), ২ (Fill in blanks), ৩ (True/False), ৪ (Short Questions) তৈরি হবে
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2 self-start sm:self-auto">
                  <Button
                    variant={seenConfig.enabled ? "primary" : "secondary"}
                    size="sm"
                    onClick={handleToggleSeen}
                  >
                    {seenConfig.enabled ? "✓ চালু আছে" : "চালু করুন"}
                  </Button>
                </div>
              </div>

              {seenConfig.enabled && (
                <div className="pt-4 space-y-4">
                  {/* Passage Selector */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 bg-white p-3 rounded-xl border border-amber-200">
                    <div className="flex items-center gap-2">
                      <Sparkles className="w-4 h-4 text-amber-600 shrink-0" />
                      <label htmlFor="seen-passage-select" className="text-xs font-bold text-slate-800">
                        পাঠ্যবইয়ের প্যাসেজ নির্বাচন:
                      </label>
                    </div>
                    <select
                      id="seen-passage-select"
                      value={seenConfig.passageId}
                      onChange={(e) => handlePassageSelect(e.target.value)}
                      className="text-base sm:text-sm font-semibold p-2 border border-amber-300 rounded-lg bg-amber-50/50 text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#006A4E] w-full sm:w-auto sm:max-w-md"
                    >
                      <option value="auto">✨ স্বয়ংক্রিয় নির্বাচন (Auto - নির্বাচিত ইউনিট/লেসন অনুযায়ী)</option>
                      {availablePassages.map((p) => (
                        <option key={p.id} value={p.id}>
                          {p.unitTitle} • {p.title}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* 4 Sub-questions Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
                    {/* 1. MCQ */}
                    <div className="p-2.5 bg-white rounded-xl border border-amber-200 text-xs space-y-1.5">
                      <div className="flex items-center justify-between gap-1 font-bold text-slate-800">
                        <span>১. MCQ (টিক চিহ্ন)</span>
                        <span className="text-amber-800 font-bold whitespace-nowrap shrink-0">
                          {seenConfig.subQuestions.mcqCount * seenConfig.subQuestions.mcqMarks} নম্বর
                        </span>
                      </div>
                      <div className="flex items-center justify-between gap-2 pt-1 border-t border-slate-100">
                        <div className="flex items-center gap-1">
                          <button
                            type="button"
                            onClick={() => handleSeenSubCount("mcqCount", -1)}
                            className="w-8 h-8 sm:w-7 sm:h-7 rounded-[8px] border border-[#D5DCE4] bg-white hover:bg-[#F1F5F9] flex items-center justify-center font-semibold text-[#0F172A] cursor-pointer text-sm sm:text-xs transition-colors focus-visible:outline-2 focus-visible:outline-[#006A4E]"
                            title="MCQ ১টি কমান"
                            aria-label="পাঠ্যাংশ MCQ ১টি কমান"
                          >
                            -
                          </button>
                          <span className="w-6 text-center font-bold text-slate-800">{seenConfig.subQuestions.mcqCount}টি</span>
                          <button
                            type="button"
                            onClick={() => handleSeenSubCount("mcqCount", 1)}
                            className="w-8 h-8 sm:w-7 sm:h-7 rounded-[8px] border border-[#D5DCE4] bg-white hover:bg-[#F1F5F9] flex items-center justify-center font-semibold text-[#0F172A] cursor-pointer text-sm sm:text-xs transition-colors focus-visible:outline-2 focus-visible:outline-[#006A4E]"
                            title="MCQ ১টি বাড়ান"
                            aria-label="পাঠ্যাংশ MCQ ১টি বাড়ান"
                          >
                            +
                          </button>
                        </div>
                        <div className="flex items-center gap-1 text-[11px] text-slate-500">
                          <span>মান:</span>
                          <input
                            type="number"
                            min="0.5"
                            max="5"
                            step="0.5"
                            aria-label="পাঠ্যাংশ MCQ প্রতি প্রশ্নের মান"
                            value={seenConfig.subQuestions.mcqMarks}
                            onChange={(e) => handleSeenSubMarks("mcqMarks", parseFloat(e.target.value) || 1)}
                            className="w-12 sm:w-10 h-8 sm:h-7 text-center font-bold text-base sm:text-xs p-0.5 border border-slate-300 rounded bg-slate-50"
                          />
                        </div>
                      </div>
                    </div>

                    {/* 2. Fill in the blanks */}
                    <div className="p-2.5 bg-white rounded-xl border border-amber-200 text-xs space-y-1.5">
                      <div className="flex items-center justify-between gap-1 font-bold text-slate-800">
                        <span>২. ক্লু সহ শূন্যস্থান</span>
                        <span className="text-amber-800 font-bold whitespace-nowrap shrink-0">
                          {seenConfig.subQuestions.fillCount * seenConfig.subQuestions.fillMarks} নম্বর
                        </span>
                      </div>
                      <div className="flex items-center justify-between gap-2 pt-1 border-t border-slate-100">
                        <div className="flex items-center gap-1">
                          <button
                            type="button"
                            onClick={() => handleSeenSubCount("fillCount", -1)}
                            className="w-8 h-8 sm:w-7 sm:h-7 rounded-[8px] border border-[#D5DCE4] bg-white hover:bg-[#F1F5F9] flex items-center justify-center font-semibold text-[#0F172A] cursor-pointer text-sm sm:text-xs transition-colors focus-visible:outline-2 focus-visible:outline-[#006A4E]"
                            title="শূন্যস্থান ১টি কমান"
                            aria-label="পাঠ্যাংশ শূন্যস্থান ১টি কমান"
                          >
                            -
                          </button>
                          <span className="w-6 text-center font-bold text-slate-800">{seenConfig.subQuestions.fillCount}টি</span>
                          <button
                            type="button"
                            onClick={() => handleSeenSubCount("fillCount", 1)}
                            className="w-8 h-8 sm:w-7 sm:h-7 rounded-[8px] border border-[#D5DCE4] bg-white hover:bg-[#F1F5F9] flex items-center justify-center font-semibold text-[#0F172A] cursor-pointer text-sm sm:text-xs transition-colors focus-visible:outline-2 focus-visible:outline-[#006A4E]"
                            title="শূন্যস্থান ১টি বাড়ান"
                            aria-label="পাঠ্যাংশ শূন্যস্থান ১টি বাড়ান"
                          >
                            +
                          </button>
                        </div>
                        <div className="flex items-center gap-1 text-[11px] text-slate-500">
                          <span>মান:</span>
                          <input
                            type="number"
                            min="0.5"
                            max="5"
                            step="0.5"
                            aria-label="পাঠ্যাংশ শূন্যস্থান প্রতি প্রশ্নের মান"
                            value={seenConfig.subQuestions.fillMarks}
                            onChange={(e) => handleSeenSubMarks("fillMarks", parseFloat(e.target.value) || 1)}
                            className="w-12 sm:w-10 h-8 sm:h-7 text-center font-bold text-base sm:text-xs p-0.5 border border-slate-300 rounded bg-slate-50"
                          />
                        </div>
                      </div>
                    </div>

                    {/* 3. True / False */}
                    <div className="p-2.5 bg-white rounded-xl border border-amber-200 text-xs space-y-1.5">
                      <div className="flex items-center justify-between gap-1 font-bold text-slate-800">
                        <span>৩. সত্য বা মিথ্যা</span>
                        <span className="text-amber-800 font-bold whitespace-nowrap shrink-0">
                          {seenConfig.subQuestions.trueFalseCount * seenConfig.subQuestions.trueFalseMarks} নম্বর
                        </span>
                      </div>
                      <div className="flex items-center justify-between gap-2 pt-1 border-t border-slate-100">
                        <div className="flex items-center gap-1">
                          <button
                            type="button"
                            onClick={() => handleSeenSubCount("trueFalseCount", -1)}
                            className="w-8 h-8 sm:w-7 sm:h-7 rounded-[8px] border border-[#D5DCE4] bg-white hover:bg-[#F1F5F9] flex items-center justify-center font-semibold text-[#0F172A] cursor-pointer text-sm sm:text-xs transition-colors focus-visible:outline-2 focus-visible:outline-[#006A4E]"
                            title="সত্য/মিথ্যা ১টি কমান"
                            aria-label="পাঠ্যাংশ সত্য/মিথ্যা ১টি কমান"
                          >
                            -
                          </button>
                          <span className="w-6 text-center font-bold text-slate-800">{seenConfig.subQuestions.trueFalseCount}টি</span>
                          <button
                            type="button"
                            onClick={() => handleSeenSubCount("trueFalseCount", 1)}
                            className="w-8 h-8 sm:w-7 sm:h-7 rounded-[8px] border border-[#D5DCE4] bg-white hover:bg-[#F1F5F9] flex items-center justify-center font-semibold text-[#0F172A] cursor-pointer text-sm sm:text-xs transition-colors focus-visible:outline-2 focus-visible:outline-[#006A4E]"
                            title="সত্য/মিথ্যা ১টি বাড়ান"
                            aria-label="পাঠ্যাংশ সত্য/মিথ্যা ১টি বাড়ান"
                          >
                            +
                          </button>
                        </div>
                        <div className="flex items-center gap-1 text-[11px] text-slate-500">
                          <span>মান:</span>
                          <input
                            type="number"
                            min="0.5"
                            max="5"
                            step="0.5"
                            aria-label="পাঠ্যাংশ সত্য/মিথ্যা প্রতি প্রশ্নের মান"
                            value={seenConfig.subQuestions.trueFalseMarks}
                            onChange={(e) => handleSeenSubMarks("trueFalseMarks", parseFloat(e.target.value) || 1)}
                            className="w-12 sm:w-10 h-8 sm:h-7 text-center font-bold text-base sm:text-xs p-0.5 border border-slate-300 rounded bg-slate-50"
                          />
                        </div>
                      </div>
                    </div>

                    {/* 4. Short Answer Questions */}
                    <div className="p-2.5 bg-white rounded-xl border border-amber-200 text-xs space-y-1.5">
                      <div className="flex items-center justify-between gap-1 font-bold text-slate-800">
                        <span>৪. সংক্ষিপ্ত প্রশ্নোত্তর</span>
                        <span className="text-amber-800 font-bold whitespace-nowrap shrink-0">
                          {seenConfig.subQuestions.shortCount * seenConfig.subQuestions.shortMarks} নম্বর
                        </span>
                      </div>
                      <div className="flex items-center justify-between gap-2 pt-1 border-t border-slate-100">
                        <div className="flex items-center gap-1">
                          <button
                            type="button"
                            onClick={() => handleSeenSubCount("shortCount", -1)}
                            className="w-8 h-8 sm:w-7 sm:h-7 rounded-[8px] border border-[#D5DCE4] bg-white hover:bg-[#F1F5F9] flex items-center justify-center font-semibold text-[#0F172A] cursor-pointer text-sm sm:text-xs transition-colors focus-visible:outline-2 focus-visible:outline-[#006A4E]"
                            title="সংক্ষিপ্ত প্রশ্ন ১টি কমান"
                            aria-label="পাঠ্যাংশ সংক্ষিপ্ত প্রশ্ন ১টি কমান"
                          >
                            -
                          </button>
                          <span className="w-6 text-center font-bold text-slate-800">{seenConfig.subQuestions.shortCount}টি</span>
                          <button
                            type="button"
                            onClick={() => handleSeenSubCount("shortCount", 1)}
                            className="w-8 h-8 sm:w-7 sm:h-7 rounded-[8px] border border-[#D5DCE4] bg-white hover:bg-[#F1F5F9] flex items-center justify-center font-semibold text-[#0F172A] cursor-pointer text-sm sm:text-xs transition-colors focus-visible:outline-2 focus-visible:outline-[#006A4E]"
                            title="সংক্ষিপ্ত প্রশ্ন ১টি বাড়ান"
                            aria-label="পাঠ্যাংশ সংক্ষিপ্ত প্রশ্ন ১টি বাড়ান"
                          >
                            +
                          </button>
                        </div>
                        <div className="flex items-center gap-1 text-[11px] text-slate-500">
                          <span>মান:</span>
                          <input
                            type="number"
                            min="1"
                            max="10"
                            step="0.5"
                            aria-label="পাঠ্যাংশ সংক্ষিপ্ত প্রশ্ন প্রতি প্রশ্নের মান"
                            value={seenConfig.subQuestions.shortMarks}
                            onChange={(e) => handleSeenSubMarks("shortMarks", parseFloat(e.target.value) || 2)}
                            className="w-12 sm:w-10 h-8 sm:h-7 text-center font-bold text-base sm:text-xs p-0.5 border border-slate-300 rounded bg-slate-50"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Collapsible Category-wise Question Count & Marks Section (collapsed by default) */}
          <div className="rounded-xl border border-slate-200 bg-[#F8FAFC]/60 overflow-hidden">
            <button
              type="button"
              data-testid="toggle-categories-section"
              aria-expanded={isCategoriesOpen}
              onClick={() => setIsCategoriesOpen(!isCategoriesOpen)}
              className="w-full px-3.5 py-2.5 flex items-center justify-between gap-2 text-left hover:bg-slate-100/80 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#006A4E]"
            >
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                  ক্যাটাগরি ভিত্তিক প্রশ্ন সংখ্যা ও প্রতি প্রশ্নের মান
                </span>
                <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-[#EEF8F3] text-[#00563F] border border-[#CBE5D8]">
                  {toBnDigits(enabledCategoryCount)}টি সক্রিয় / {toBnDigits(allCategories.length)}টি
                </span>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <span className="hidden sm:inline text-[11px] text-slate-500 font-medium">
                  {isCategoriesOpen ? "বন্ধ করুন" : "ক্লিক করে বিস্তারিত খুলুন"}
                </span>
                {isCategoriesOpen ? (
                  <ChevronUp className="w-4 h-4 text-slate-500" />
                ) : (
                  <ChevronDown className="w-4 h-4 text-slate-500" />
                )}
              </div>
            </button>

            {isCategoriesOpen && (
              <div className="p-3.5 pt-2.5 border-t border-slate-200 space-y-3 bg-white">
                {/* Group Filter Tabs (Sliding Soft-Solid 2.0 Segmented Control) */}
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-3">
                  <SegmentedControl
                    value={activeTab}
                    onChange={setActiveTab}
                    ariaLabel="প্রশ্ন ক্যাটাগরি ফিল্টার"
                    roleMode="tablist"
                    size="sm"
                    options={groupTabOptions}
                  />
                  <span className="text-[11px] text-slate-500 font-medium">
                    টিক চিহ্ন তুলে দিলে ওই ক্যাটাগরি বাদ পড়বে
                  </span>
                </div>

                {/* Dynamic Categories Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-3">
              {filteredCategories.map((cat) => {
                const subtotal = cat.enabled ? cat.count * cat.marksPerQuestion : 0;
                const displayLabel =
                  subjectKey !== "english" && cat.key === "punctuation"
                    ? "বিরামচিহ্ন / যতিচিহ্নের ব্যবহার (Punctuation)"
                    : cat.label;
                return (
                  <div
                    key={cat.key}
                    className={`p-3 rounded-xl border transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 sm:gap-3 ${
                      cat.enabled
                        ? "bg-white border-slate-300 shadow-2xs ring-1 ring-[#006A4E]/10"
                        : "bg-slate-50/70 border-slate-200 opacity-75"
                    }`}
                  >
                    {/* Left: Checkbox + Label */}
                    <button 
                      type="button"
                      role="checkbox"
                      aria-checked={cat.enabled}
                      aria-label={`${displayLabel} ${cat.enabled ? "বাদ দিন" : "যুক্ত করুন"}`}
                      onClick={() => handleToggleCategory(cat.key)}
                      className="flex items-center gap-2.5 cursor-pointer select-none flex-1 min-w-0 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#006A4E] rounded-lg p-1"
                    >
                      <span className="text-[#006A4E] shrink-0">
                        {cat.enabled ? (
                          <CheckSquare className="w-5 h-5 text-[#006A4E] fill-[#EEF8F3]" />
                        ) : (
                          <Square className="w-5 h-5 text-slate-400" />
                        )}
                      </span>
                      <div className="flex-1 min-w-0">
                        <span className={`text-xs font-semibold block ${
                          cat.enabled ? "text-slate-800" : "text-slate-500"
                        }`}>
                          {displayLabel}
                        </span>
                      </div>
                    </button>

                    {/* Right: Steppers + Marks Input + Subtotal */}
                    {cat.enabled && (
                      <div className="flex flex-wrap items-center justify-between sm:justify-end gap-2 shrink-0 pt-2 sm:pt-0 border-t border-slate-100 sm:border-0 w-full sm:w-auto">
                        {/* Questions Count Stepper */}
                        <div className="flex items-center bg-slate-100 rounded-lg border border-slate-200 p-0.5 shrink-0">
                          <button
                            type="button"
                            onClick={() => handleCountChange(cat.key, -1)}
                            className="w-8 h-8 sm:w-7 sm:h-7 rounded-md flex items-center justify-center text-slate-700 hover:bg-white hover:text-[#0F172A] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#006A4E]"
                            title="১টি কমান"
                            aria-label={`${cat.label} ১টি প্রশ্ন কমান`}
                          >
                            <Minus className="w-3.5 h-3.5 sm:w-3 sm:h-3" />
                          </button>
                          <span className="w-7 sm:w-6 text-center font-bold text-xs text-slate-800">
                            {cat.count}
                          </span>
                          <button
                            type="button"
                            onClick={() => handleCountChange(cat.key, 1)}
                            className="w-8 h-8 sm:w-7 sm:h-7 rounded-md flex items-center justify-center text-slate-700 hover:bg-white hover:text-[#0F172A] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#006A4E]"
                            title="১টি বাড়ান"
                            aria-label={`${cat.label} ১টি প্রশ্ন বাড়ান`}
                          >
                            <Plus className="w-3.5 h-3.5 sm:w-3 sm:h-3" />
                          </button>
                        </div>

                        {/* Marks Per Question */}
                        <div className="flex items-center gap-1 shrink-0">
                          <span className="text-slate-400 text-xs">মান:</span>
                          <input
                            type="number"
                            min="0.5"
                            max="20"
                            step="0.5"
                            aria-label={`${cat.label} প্রতি প্রশ্নের মান`}
                            value={cat.marksPerQuestion}
                            onChange={(e) => handleMarksChange(cat.key, parseFloat(e.target.value) || 1)}
                            className="w-12 sm:w-11 h-8 sm:h-7 px-1 text-center text-base sm:text-xs font-bold rounded-md border border-slate-200 bg-white text-slate-800 focus:outline-hidden focus:border-[#006A4E]"
                            title="প্রতি প্রশ্নের নম্বর"
                          />
                        </div>

                        {/* Subtotal */}
                        <div className="text-right shrink-0">
                          <span className="inline-block whitespace-nowrap text-xs font-bold text-[#00563F] bg-[#EEF8F3] px-2 py-1 rounded border border-[#CBE5D8]">
                            = {subtotal} নম্বর
                          </span>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
                </div>
              </div>
            )}
          </div>

          {/* Action Bar */}
          <div className="pt-3 border-t border-slate-200/80 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-xs text-slate-600">
              <Sparkles className="w-4 h-4 text-[#006A4E] shrink-0" />
              <span>
                বর্তমানে নির্বাচিত: <strong>{totalQuestions}টি প্রশ্ন</strong>, সর্বমোট পূর্ণমান <strong>{totalMarks} নম্বর</strong>
              </span>
            </div>

            <div className="flex items-center gap-2 flex-wrap">
              <Button
                variant="secondary"
                size="sm"
                leftIcon={<RotateCcw className="w-3.5 h-3.5" />}
                onClick={() => onSelectPreset("nctb_summative")}
              >
                ডিফল্ট রিসেট
              </Button>

              <Button
                variant="ink"
                size="sm"
                leftIcon={<Sparkles className="w-4 h-4" />}
                onClick={handleGenerateClick}
              >
                এই ব্লুপ্রিন্টে প্রশ্নপত্র তৈরি করুন
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
