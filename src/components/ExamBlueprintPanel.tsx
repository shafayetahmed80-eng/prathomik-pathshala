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
  const [isOpen, setIsOpen] = useState(false);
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
    <div className="bg-[var(--pp-surface)] rounded-2xl border border-[var(--pp-border)] print:hidden overflow-hidden">
      {/* Header Bar */}
      <div 
        role="button"
        tabIndex={0}
        aria-expanded={isOpen}
        aria-label="প্রশ্ন কাঠামো ও নম্বর বিন্যাস কন্ট্রোলার টগল করুন"
        onClick={() => setIsOpen(!isOpen)}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            setIsOpen(!isOpen);
          }
        }}
        className="px-4 sm:px-5 py-3 bg-[var(--pp-surface)] hover:bg-[var(--pp-surface-hover)] flex flex-wrap items-center justify-between gap-2 cursor-pointer select-none transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#006A4E]"
      >
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-8 h-8 rounded-lg bg-[var(--pp-tint-50)] text-[var(--pp-on-tint)] flex items-center justify-center shrink-0">
            <Sliders className="w-4 h-4 stroke-[1.5]" />
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <h3 className="font-semibold text-sm text-[var(--pp-text)] leading-snug">
                প্রশ্ন কাঠামো ও নম্বর বিন্যাস
              </h3>
              <span className="hidden sm:inline text-xs text-[var(--pp-muted)] tabular-nums">
                · {toBnDigits(enabledCategoryCount)}/{toBnDigits(allCategories.length)}টি বিভাগ সক্রিয়
              </span>
            </div>
            <p className="text-xs text-[var(--pp-muted)] hidden sm:block">
              প্রিসেট পরিবর্তন, প্রশ্ন সংখ্যা ও প্রতি প্রশ্নের নম্বর নির্ধারণ করুন
            </p>
          </div>
        </div>

        {/* Live Summary & Toggle Indicator */}
        <div className="flex items-center gap-3 shrink-0">
          <div className="flex items-center gap-2 text-xs font-medium tabular-nums">
            <span className="px-2.5 py-1 rounded-lg bg-[var(--pp-surface-pressed)] text-[var(--pp-text)]">
              মোট: {toBnDigits(totalQuestions)}টি প্রশ্ন
            </span>
            <span className="px-2.5 py-1 rounded-lg bg-[var(--pp-tint-50)] text-[var(--pp-on-tint)] font-semibold">
              পূর্ণমান: {toBnDigits(totalMarks)} নম্বর
            </span>
          </div>

          <span
            className="inline-flex items-center gap-1 text-xs font-medium text-[var(--pp-muted)]"
            aria-hidden="true"
          >
            <span className="hidden md:inline">{isOpen ? "সংকুচিত" : "পরিবর্তন"}</span>
            {isOpen ? <ChevronUp className="w-4 h-4 stroke-[1.5]" /> : <ChevronDown className="w-4 h-4 stroke-[1.5]" />}
          </span>
        </div>
      </div>

      {/* Accordion Content */}
      {isOpen && (
        <div className="p-4 sm:p-5 border-t border-[var(--pp-border)] space-y-5">
          {/* Preset Buttons */}
          <fieldset>
            <legend className="block text-xs font-semibold text-[var(--pp-muted)] mb-2">
              মূল্যায়নের প্রিসেট কাঠামো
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
                    className={`min-w-0 px-3 py-2 rounded-xl border text-left transition-colors duration-150 cursor-pointer flex items-center touch-manipulation focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#006A4E] ${
                      isSelected
                        ? "bg-[var(--pp-ink)] border-[var(--pp-ink)] text-white"
                        : "bg-[var(--pp-surface)] hover:bg-[var(--pp-surface-hover)] border-[var(--pp-border)] hover:border-[var(--pp-border-strong)] text-[var(--pp-text)]"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-1.5 w-full flex-wrap">
                      <span className="font-medium text-xs leading-snug">{opt.label}</span>
                      <span className={`text-[11px] font-medium px-1.5 py-0.5 rounded whitespace-nowrap shrink-0 tabular-nums ${
                        isSelected ? "bg-[#006A4E] text-white" : "bg-[var(--pp-tint-50)] text-[var(--pp-on-tint)]"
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

          {/* Seen Comprehension Card */}
          {isSeenApplicable && seenConfig && (
            <div className={`rounded-xl border transition-colors duration-150 p-4 ${
              seenConfig.enabled 
                ? "bg-[var(--background)] border-[#006A4E]/40" 
                : "bg-[var(--pp-surface-pressed)]/50 border-[var(--pp-border)] opacity-80"
            }`}>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-[var(--pp-border)]">
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    role="checkbox"
                    aria-checked={seenConfig.enabled}
                    aria-label="Seen Comprehension পাঠ্যাংশ অন্তর্ভুক্ত করুন"
                    onClick={handleToggleSeen}
                    className="p-2 min-w-[40px] min-h-[40px] rounded-lg hover:bg-black/5 touch-manipulation flex items-center justify-center cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#006A4E]"
                  >
                    {seenConfig.enabled ? (
                      <CheckSquare className="w-5 h-5 text-[#006A4E]" />
                    ) : (
                      <Square className="w-5 h-5 text-[var(--pp-subtle)]" />
                    )}
                  </button>
                  <div>
                    <div className="flex items-center gap-2 flex-wrap">
                      <BookOpen className="w-4 h-4 stroke-[1.5] text-[#006A4E] shrink-0" aria-hidden="true" />
                      <h4 className="font-semibold text-sm text-[var(--pp-text)]">
                        পাঠ্যবইয়ের পাঠ্যাংশ (Seen Comprehension)
                      </h4>
                      <span className="text-xs font-medium text-[var(--pp-on-tint)] tabular-nums">
                        · অংশ ক · {toBnDigits(seenMarksData.totalMarks)} নম্বর
                      </span>
                    </div>
                    <p className="text-xs text-[var(--pp-muted)] mt-0.5">
                      পাঠ্যাংশের আলোকে ১ (MCQ), ২ (Fill in blanks), ৩ (True/False), ৪ (Short Questions) তৈরি হবে
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2 self-start sm:self-auto">
                  <Button
                    variant={seenConfig.enabled ? "primary" : "secondary"}
                    size="sm"
                    onClick={handleToggleSeen}
                  >
                    {seenConfig.enabled ? "চালু আছে" : "চালু করুন"}
                  </Button>
                </div>
              </div>

              {seenConfig.enabled && (
                <div className="pt-4 space-y-4">
                  {/* Passage Selector */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 bg-[var(--pp-surface)] p-3 rounded-xl border border-[var(--pp-border)]">
                    <div className="flex items-center gap-2">
                      <BookOpen className="w-4 h-4 stroke-[1.5] text-[#006A4E] shrink-0" />
                      <label htmlFor="seen-passage-select" className="text-xs font-semibold text-[var(--pp-text)]">
                        পাঠ্যবইয়ের অনুচ্ছেদ নির্বাচন
                      </label>
                    </div>
                    <select
                      id="seen-passage-select"
                      value={seenConfig.passageId}
                      onChange={(e) => handlePassageSelect(e.target.value)}
                      className="h-9 text-xs font-medium px-2.5 border border-[var(--pp-border-strong)] rounded-lg bg-[var(--pp-surface)] text-[var(--pp-text)] focus:outline-none focus:ring-2 focus:ring-[#006A4E] max-w-full sm:max-w-md"
                    >
                      <option value="auto">স্বয়ংক্রিয় নির্বাচন (নির্বাচিত ইউনিট/লেসন অনুযায়ী)</option>
                      {availablePassages.map((p) => (
                        <option key={p.id} value={p.id}>
                          {p.unitTitle} · {p.title}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* 4 Sub-questions Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
                    {/* 1. MCQ */}
                    <div className="p-3 bg-[var(--pp-surface)] rounded-xl border border-[var(--pp-border)] text-xs space-y-2">
                      <div className="flex items-center justify-between font-semibold text-[var(--pp-text)]">
                        <span>১. MCQ (টিক চিহ্ন)</span>
                        <span className="text-[var(--pp-on-tint)] tabular-nums">
                          {toBnDigits(seenConfig.subQuestions.mcqCount * seenConfig.subQuestions.mcqMarks)} নম্বর
                        </span>
                      </div>
                      <div className="flex items-center justify-between gap-2 pt-2 border-t border-[var(--pp-border)]">
                        <div className="flex items-center gap-1">
                          <button
                            type="button"
                            onClick={() => handleSeenSubCount("mcqCount", -1)}
                            className="w-7 h-7 sm:w-6 sm:h-6 rounded-lg border border-[var(--pp-border)] bg-[var(--pp-surface)] hover:bg-[var(--pp-surface-pressed)] flex items-center justify-center font-semibold text-[var(--pp-text)] cursor-pointer text-sm sm:text-xs transition-colors focus-visible:outline-2 focus-visible:outline-[#006A4E]"
                            title="MCQ ১টি কমান"
                            aria-label="পাঠ্যাংশ MCQ ১টি কমান"
                          >
                            -
                          </button>
                          <span className="w-8 text-center font-semibold text-[var(--pp-text)] tabular-nums">{toBnDigits(seenConfig.subQuestions.mcqCount)}টি</span>
                          <button
                            type="button"
                            onClick={() => handleSeenSubCount("mcqCount", 1)}
                            className="w-7 h-7 sm:w-6 sm:h-6 rounded-lg border border-[var(--pp-border)] bg-[var(--pp-surface)] hover:bg-[var(--pp-surface-pressed)] flex items-center justify-center font-semibold text-[var(--pp-text)] cursor-pointer text-sm sm:text-xs transition-colors focus-visible:outline-2 focus-visible:outline-[#006A4E]"
                            title="MCQ ১টি বাড়ান"
                            aria-label="পাঠ্যাংশ MCQ ১টি বাড়ান"
                          >
                            +
                          </button>
                        </div>
                        <div className="flex items-center gap-1 text-[11px] text-[var(--pp-muted)]">
                          <span>মান:</span>
                          <input
                            type="number"
                            min="0.5"
                            max="5"
                            step="0.5"
                            aria-label="পাঠ্যাংশ MCQ প্রতি প্রশ্নের মান"
                            value={seenConfig.subQuestions.mcqMarks}
                            onChange={(e) => handleSeenSubMarks("mcqMarks", parseFloat(e.target.value) || 1)}
                            className="w-10 text-center font-semibold p-0.5 border border-[var(--pp-border-strong)] rounded bg-[var(--background)] tabular-nums"
                          />
                        </div>
                      </div>
                    </div>

                    {/* 2. Fill in the blanks */}
                    <div className="p-3 bg-[var(--pp-surface)] rounded-xl border border-[var(--pp-border)] text-xs space-y-2">
                      <div className="flex items-center justify-between font-semibold text-[var(--pp-text)]">
                        <span>২. ক্লু সহ শূন্যস্থান</span>
                        <span className="text-[var(--pp-on-tint)] tabular-nums">
                          {toBnDigits(seenConfig.subQuestions.fillCount * seenConfig.subQuestions.fillMarks)} নম্বর
                        </span>
                      </div>
                      <div className="flex items-center justify-between gap-2 pt-2 border-t border-[var(--pp-border)]">
                        <div className="flex items-center gap-1">
                          <button
                            type="button"
                            onClick={() => handleSeenSubCount("fillCount", -1)}
                            className="w-7 h-7 sm:w-6 sm:h-6 rounded-lg border border-[var(--pp-border)] bg-[var(--pp-surface)] hover:bg-[var(--pp-surface-pressed)] flex items-center justify-center font-semibold text-[var(--pp-text)] cursor-pointer text-sm sm:text-xs transition-colors focus-visible:outline-2 focus-visible:outline-[#006A4E]"
                            title="শূন্যস্থান ১টি কমান"
                            aria-label="পাঠ্যাংশ শূন্যস্থান ১টি কমান"
                          >
                            -
                          </button>
                          <span className="w-8 text-center font-semibold text-[var(--pp-text)] tabular-nums">{toBnDigits(seenConfig.subQuestions.fillCount)}টি</span>
                          <button
                            type="button"
                            onClick={() => handleSeenSubCount("fillCount", 1)}
                            className="w-7 h-7 sm:w-6 sm:h-6 rounded-lg border border-[var(--pp-border)] bg-[var(--pp-surface)] hover:bg-[var(--pp-surface-pressed)] flex items-center justify-center font-semibold text-[var(--pp-text)] cursor-pointer text-sm sm:text-xs transition-colors focus-visible:outline-2 focus-visible:outline-[#006A4E]"
                            title="শূন্যস্থান ১টি বাড়ান"
                            aria-label="পাঠ্যাংশ শূন্যস্থান ১টি বাড়ান"
                          >
                            +
                          </button>
                        </div>
                        <div className="flex items-center gap-1 text-[11px] text-[var(--pp-muted)]">
                          <span>মান:</span>
                          <input
                            type="number"
                            min="0.5"
                            max="5"
                            step="0.5"
                            aria-label="পাঠ্যাংশ শূন্যস্থান প্রতি প্রশ্নের মান"
                            value={seenConfig.subQuestions.fillMarks}
                            onChange={(e) => handleSeenSubMarks("fillMarks", parseFloat(e.target.value) || 1)}
                            className="w-10 text-center font-semibold p-0.5 border border-[var(--pp-border-strong)] rounded bg-[var(--background)] tabular-nums"
                          />
                        </div>
                      </div>
                    </div>

                    {/* 3. True / False */}
                    <div className="p-3 bg-[var(--pp-surface)] rounded-xl border border-[var(--pp-border)] text-xs space-y-2">
                      <div className="flex items-center justify-between font-semibold text-[var(--pp-text)]">
                        <span>৩. সত্য বা মিথ্যা</span>
                        <span className="text-[var(--pp-on-tint)] tabular-nums">
                          {toBnDigits(seenConfig.subQuestions.trueFalseCount * seenConfig.subQuestions.trueFalseMarks)} নম্বর
                        </span>
                      </div>
                      <div className="flex items-center justify-between gap-2 pt-2 border-t border-[var(--pp-border)]">
                        <div className="flex items-center gap-1">
                          <button
                            type="button"
                            onClick={() => handleSeenSubCount("trueFalseCount", -1)}
                            className="w-7 h-7 sm:w-6 sm:h-6 rounded-lg border border-[var(--pp-border)] bg-[var(--pp-surface)] hover:bg-[var(--pp-surface-pressed)] flex items-center justify-center font-semibold text-[var(--pp-text)] cursor-pointer text-sm sm:text-xs transition-colors focus-visible:outline-2 focus-visible:outline-[#006A4E]"
                            title="সত্য/মিথ্যা ১টি কমান"
                            aria-label="পাঠ্যাংশ সত্য/মিথ্যা ১টি কমান"
                          >
                            -
                          </button>
                          <span className="w-8 text-center font-semibold text-[var(--pp-text)] tabular-nums">{toBnDigits(seenConfig.subQuestions.trueFalseCount)}টি</span>
                          <button
                            type="button"
                            onClick={() => handleSeenSubCount("trueFalseCount", 1)}
                            className="w-7 h-7 sm:w-6 sm:h-6 rounded-lg border border-[var(--pp-border)] bg-[var(--pp-surface)] hover:bg-[var(--pp-surface-pressed)] flex items-center justify-center font-semibold text-[var(--pp-text)] cursor-pointer text-sm sm:text-xs transition-colors focus-visible:outline-2 focus-visible:outline-[#006A4E]"
                            title="সত্য/মিথ্যা ১টি বাড়ান"
                            aria-label="পাঠ্যাংশ সত্য/মিথ্যা ১টি বাড়ান"
                          >
                            +
                          </button>
                        </div>
                        <div className="flex items-center gap-1 text-[11px] text-[var(--pp-muted)]">
                          <span>মান:</span>
                          <input
                            type="number"
                            min="0.5"
                            max="5"
                            step="0.5"
                            aria-label="পাঠ্যাংশ সত্য/মিথ্যা প্রতি প্রশ্নের মান"
                            value={seenConfig.subQuestions.trueFalseMarks}
                            onChange={(e) => handleSeenSubMarks("trueFalseMarks", parseFloat(e.target.value) || 1)}
                            className="w-10 text-center font-semibold p-0.5 border border-[var(--pp-border-strong)] rounded bg-[var(--background)] tabular-nums"
                          />
                        </div>
                      </div>
                    </div>

                    {/* 4. Short Answer Questions */}
                    <div className="p-3 bg-[var(--pp-surface)] rounded-xl border border-[var(--pp-border)] text-xs space-y-2">
                      <div className="flex items-center justify-between font-semibold text-[var(--pp-text)]">
                        <span>৪. সংক্ষিপ্ত প্রশ্নোত্তর</span>
                        <span className="text-[var(--pp-on-tint)] tabular-nums">
                          {toBnDigits(seenConfig.subQuestions.shortCount * seenConfig.subQuestions.shortMarks)} নম্বর
                        </span>
                      </div>
                      <div className="flex items-center justify-between gap-2 pt-2 border-t border-[var(--pp-border)]">
                        <div className="flex items-center gap-1">
                          <button
                            type="button"
                            onClick={() => handleSeenSubCount("shortCount", -1)}
                            className="w-7 h-7 sm:w-6 sm:h-6 rounded-lg border border-[var(--pp-border)] bg-[var(--pp-surface)] hover:bg-[var(--pp-surface-pressed)] flex items-center justify-center font-semibold text-[var(--pp-text)] cursor-pointer text-sm sm:text-xs transition-colors focus-visible:outline-2 focus-visible:outline-[#006A4E]"
                            title="সংক্ষিপ্ত প্রশ্ন ১টি কমান"
                            aria-label="পাঠ্যাংশ সংক্ষিপ্ত প্রশ্ন ১টি কমান"
                          >
                            -
                          </button>
                          <span className="w-8 text-center font-semibold text-[var(--pp-text)] tabular-nums">{toBnDigits(seenConfig.subQuestions.shortCount)}টি</span>
                          <button
                            type="button"
                            onClick={() => handleSeenSubCount("shortCount", 1)}
                            className="w-7 h-7 sm:w-6 sm:h-6 rounded-lg border border-[var(--pp-border)] bg-[var(--pp-surface)] hover:bg-[var(--pp-surface-pressed)] flex items-center justify-center font-semibold text-[var(--pp-text)] cursor-pointer text-sm sm:text-xs transition-colors focus-visible:outline-2 focus-visible:outline-[#006A4E]"
                            title="সংক্ষিপ্ত প্রশ্ন ১টি বাড়ান"
                            aria-label="পাঠ্যাংশ সংক্ষিপ্ত প্রশ্ন ১টি বাড়ান"
                          >
                            +
                          </button>
                        </div>
                        <div className="flex items-center gap-1 text-[11px] text-[var(--pp-muted)]">
                          <span>মান:</span>
                          <input
                            type="number"
                            min="1"
                            max="10"
                            step="0.5"
                            aria-label="পাঠ্যাংশ সংক্ষিপ্ত প্রশ্ন প্রতি প্রশ্নের মান"
                            value={seenConfig.subQuestions.shortMarks}
                            onChange={(e) => handleSeenSubMarks("shortMarks", parseFloat(e.target.value) || 2)}
                            className="w-10 text-center font-semibold p-0.5 border border-[var(--pp-border-strong)] rounded bg-[var(--background)] tabular-nums"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Collapsible Category-wise Question Count & Marks Section */}
          <div className="rounded-xl border border-[var(--pp-border)] bg-[var(--background)] overflow-hidden">
            <button
              type="button"
              data-testid="toggle-categories-section"
              aria-expanded={isCategoriesOpen}
              onClick={() => setIsCategoriesOpen(!isCategoriesOpen)}
              className="w-full px-4 py-2.5 flex items-center justify-between gap-2 text-left hover:bg-[var(--pp-surface-pressed)] transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#006A4E]"
            >
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-xs font-semibold text-[var(--pp-text)]">
                  বিভাগভিত্তিক প্রশ্ন সংখ্যা ও মান নির্ধারণ
                </span>
                <span className="text-xs font-medium text-[var(--pp-on-tint)] tabular-nums">
                  · {toBnDigits(enabledCategoryCount)}টি সক্রিয় / {toBnDigits(allCategories.length)}টি
                </span>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <span className="hidden sm:inline text-xs text-[var(--pp-muted)]">
                  {isCategoriesOpen ? "বন্ধ করুন" : "খুলুন"}
                </span>
                {isCategoriesOpen ? (
                  <ChevronUp className="w-4 h-4 stroke-[1.5] text-[var(--pp-muted)]" />
                ) : (
                  <ChevronDown className="w-4 h-4 stroke-[1.5] text-[var(--pp-muted)]" />
                )}
              </div>
            </button>

            {isCategoriesOpen && (
              <div className="p-4 border-t border-[var(--pp-border)] space-y-3 bg-[var(--pp-surface)]">
                {/* Group Filter Tabs */}
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--pp-border)] pb-3">
                  <SegmentedControl
                    value={activeTab}
                    onChange={setActiveTab}
                    ariaLabel="প্রশ্ন ক্যাটাগরি ফিল্টার"
                    roleMode="tablist"
                    size="sm"
                    options={groupTabOptions}
                  />
                  <span className="text-xs text-[var(--pp-muted)]">
                    টিক চিহ্ন তুলে দিলে বিভাগটি বাদ পড়বে
                  </span>
                </div>

                {/* Dynamic Categories Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3">
                  {filteredCategories.map((cat) => {
                    const subtotal = cat.enabled ? cat.count * cat.marksPerQuestion : 0;
                    const displayLabel =
                      subjectKey !== "english" && cat.key === "punctuation"
                        ? "বিরামচিহ্ন ও যতিচিহ্নের ব্যবহার"
                        : cat.label;
                    return (
                      <div
                        key={cat.key}
                        className={`p-3 rounded-xl border transition-colors duration-150 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 sm:gap-3 ${
                          cat.enabled
                            ? "bg-[var(--pp-surface)] border-[#006A4E]/35"
                            : "bg-[var(--background)] border-[var(--pp-border)] opacity-75"
                        }`}
                      >
                        <button
                          type="button"
                          role="checkbox"
                          aria-checked={cat.enabled}
                          aria-label={`${displayLabel} ${cat.enabled ? "বাদ দিন" : "যুক্ত করুন"}`}
                          onClick={() => handleToggleCategory(cat.key)}
                          className="flex items-center gap-2.5 cursor-pointer select-none flex-1 min-w-0 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#006A4E] rounded-lg p-1"
                        >
                          <span className="shrink-0">
                            {cat.enabled ? (
                              <CheckSquare className="w-4 h-4 text-[#006A4E]" />
                            ) : (
                              <Square className="w-4 h-4 text-[var(--pp-subtle)]" />
                            )}
                          </span>
                          <div className="flex-1 min-w-0">
                            <span className={`text-xs font-medium block ${
                              cat.enabled ? "text-[var(--pp-text)]" : "text-[var(--pp-muted)]"
                            }`}>
                              {displayLabel}
                            </span>
                          </div>
                        </button>

                        {cat.enabled && (
                          <div className="flex items-center justify-between sm:justify-end gap-2 shrink-0 pt-2 sm:pt-0 border-t border-[var(--pp-border)] sm:border-0 w-full sm:w-auto">
                            <div className="flex items-center bg-[var(--background)] rounded-lg border border-[var(--pp-border)] p-0.5">
                              <button
                                type="button"
                                onClick={() => handleCountChange(cat.key, -1)}
                                className="w-7 h-7 sm:w-6 sm:h-6 rounded-md flex items-center justify-center text-[var(--pp-muted)] hover:bg-[var(--pp-surface)] hover:text-[var(--pp-text)] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#006A4E]"
                                title="১টি কমান"
                                aria-label={`${cat.label} ১টি প্রশ্ন কমান`}
                              >
                                <Minus className="w-3.5 h-3.5 sm:w-3 sm:h-3" />
                              </button>
                              <span className="w-7 sm:w-6 text-center font-semibold text-xs text-[var(--pp-text)] tabular-nums">
                                {toBnDigits(cat.count)}
                              </span>
                              <button
                                type="button"
                                onClick={() => handleCountChange(cat.key, 1)}
                                className="w-7 h-7 sm:w-6 sm:h-6 rounded-md flex items-center justify-center text-[var(--pp-muted)] hover:bg-[var(--pp-surface)] hover:text-[var(--pp-text)] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#006A4E]"
                                title="১টি বাড়ান"
                                aria-label={`${cat.label} ১টি প্রশ্ন বাড়ান`}
                              >
                                <Plus className="w-3.5 h-3.5 sm:w-3 sm:h-3" />
                              </button>
                            </div>

                            <div className="flex items-center gap-1">
                              <span className="text-[var(--pp-muted)] text-xs">মান:</span>
                              <input
                                type="number"
                                min="0.5"
                                max="20"
                                step="0.5"
                                aria-label={`${cat.label} প্রতি প্রশ্নের মান`}
                                value={cat.marksPerQuestion}
                                onChange={(e) => handleMarksChange(cat.key, parseFloat(e.target.value) || 1)}
                                className="w-11 h-7 sm:h-6 px-1 text-center text-xs font-semibold rounded-md border border-[var(--pp-border-strong)] bg-[var(--pp-surface)] text-[var(--pp-text)] focus:outline-hidden focus:border-[#006A4E] tabular-nums"
                                title="প্রতি প্রশ্নের নম্বর"
                              />
                            </div>

                            <div className="min-w-10 text-right">
                              <span className="text-xs font-semibold text-[var(--pp-on-tint)] tabular-nums">
                                ={toBnDigits(subtotal)}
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
          <div className="pt-3 border-t border-[var(--pp-border)] flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-xs text-[var(--pp-muted)] tabular-nums">
              <FileCheck2 className="w-4 h-4 stroke-[1.5] text-[#006A4E] shrink-0" />
              <span>
                নির্বাচিত: <strong className="font-semibold text-[var(--pp-text)]">{toBnDigits(totalQuestions)}টি প্রশ্ন</strong> · পূর্ণমান{" "}
                <strong className="font-semibold text-[var(--pp-text)]">{toBnDigits(totalMarks)} নম্বর</strong>
              </span>
            </div>

            <div className="flex items-center gap-2 flex-wrap">
              <Button
                variant="secondary"
                size="sm"
                leftIcon={<RotateCcw className="w-3.5 h-3.5 stroke-[1.5]" />}
                onClick={() => onSelectPreset("nctb_summative")}
              >
                ডিফল্ট রিসেট
              </Button>

              <Button
                variant="primary"
                size="sm"
                leftIcon={<FileCheck2 className="w-4 h-4 stroke-[1.5]" />}
                onClick={handleGenerateClick}
              >
                কাঠামো অনুযায়ী তৈরি করুন
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
