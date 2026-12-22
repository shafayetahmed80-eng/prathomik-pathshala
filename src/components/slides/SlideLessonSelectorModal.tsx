"use client";

import { useState } from "react";
import { Search, X } from "lucide-react";
import { Button, IconButton } from "@/components/ui";
import { SLIDE_DECK_MANIFEST, preloadSlideDeck } from "@/data/slidesRegistry";
import type { SlideDeckManifestItem, SlideSubjectCategory } from "@/data/slidesTypes";
import { toBnDigits } from "@/utils/bnDigits";
import type { ChimeType } from "./SlideVisualStageHost";

export type ModalClassFilter =
  | "all"
  | "pre-primary"
  | "class1"
  | "class2"
  | "class3"
  | "class4"
  | "class5";

export type ModalSubjectFilter = "all" | SlideSubjectCategory;

export interface SlideLessonSelectorModalProps {
  selectedDeckId: string;
  modalClassFilter: ModalClassFilter;
  modalSubjectFilter: ModalSubjectFilter;
  modalSearchQuery: string;
  onClassFilterChange: (filter: ModalClassFilter) => void;
  onSubjectFilterChange: (filter: ModalSubjectFilter) => void;
  onSearchQueryChange: (query: string) => void;
  onSelectDeck: (deckId: string) => void;
  onClose: () => void;
  playChime: (type: ChimeType) => void;
}

export function matchesClassFilter(grade: string, filter: ModalClassFilter): boolean {
  if (filter === "all") return true;
  if (filter === "pre-primary") {
    return grade.includes("প্রাক") || /pre-?primary/i.test(grade);
  }
  if (filter === "class1") {
    return /\bclass\s*1\b/i.test(grade) || grade.includes("১ম");
  }
  if (filter === "class2") {
    return /\bclass\s*2\b/i.test(grade) || grade.includes("২য়") || grade.includes("২য়");
  }
  if (filter === "class3") {
    return /\bclass\s*3\b/i.test(grade) || grade.includes("৩য়") || grade.includes("৩য়");
  }
  if (filter === "class4") {
    return /\bclass\s*4\b/i.test(grade) || grade.includes("৪র্থ");
  }
  if (filter === "class5") {
    return /\bclass\s*5\b/i.test(grade) || grade.includes("৫ম");
  }
  return true;
}

const CLASS_FILTER_DEFS: Array<{ value: ModalClassFilter; label: string }> = [
  { value: "all", label: "সকল শ্রেণি" },
  { value: "pre-primary", label: "প্রাক-প্রাথমিক" },
  { value: "class1", label: "১ম শ্রেণি" },
  { value: "class2", label: "২য় শ্রেণি" },
  { value: "class3", label: "৩য় শ্রেণি" },
  { value: "class4", label: "৪র্থ শ্রেণি" },
  { value: "class5", label: "৫ম শ্রেণি" },
];

const SUBJECT_FILTER_DEFS: Array<{
  value: ModalSubjectFilter;
  label: string;
  icon: string;
}> = [
  { value: "all", label: "সকল বিষয়", icon: "📚" },
  { value: "bangla", label: "বাংলা", icon: "অ" },
  { value: "english", label: "ইংরেজি", icon: "🔤" },
  { value: "math", label: "গণিত", icon: "🔢" },
  { value: "science", label: "বিজ্ঞান", icon: "🔬" },
  { value: "bgs", label: "বিশ্বপরিচয়", icon: "🌏" },
  { value: "religion", label: "ধর্ম শিক্ষা", icon: "🕊️" },
];

type ReligionSubFilter = "all" | "ইসলাম" | "হিন্দু" | "বৌদ্ধ" | "খ্রিষ্ট";

const RELIGION_SUB_FILTERS: Array<{
  value: ReligionSubFilter;
  label: string;
  icon: string;
}> = [
  { value: "all", label: "সকল ধর্ম", icon: "🕊️" },
  { value: "ইসলাম", label: "ইসলাম", icon: "☪️" },
  { value: "হিন্দু", label: "হিন্দুধর্ম", icon: "🕉️" },
  { value: "বৌদ্ধ", label: "বৌদ্ধধর্ম", icon: "☸️" },
  { value: "খ্রিষ্ট", label: "খ্রিষ্টধর্ম", icon: "✝️" },
];

function matchesReligionSubFilter(subject: string, subFilter: ReligionSubFilter): boolean {
  if (subFilter === "all") return true;
  return subject.includes(subFilter);
}

function getSubjectBadgeMeta(category: SlideSubjectCategory, subject = ""): {
  label: string;
  className: string;
} {
  switch (category) {
    case "bangla":
      return {
        label: "বাংলা",
        className: "bg-emerald-50 text-emerald-800 border-emerald-200",
      };
    case "math":
      return {
        label: "গণিত",
        className: "bg-amber-50 text-amber-800 border-amber-200",
      };
    case "science":
      return {
        label: "বিজ্ঞান",
        className: "bg-sky-50 text-sky-800 border-sky-200",
      };
    case "bgs":
      return {
        label: "বিশ্বপরিচয়",
        className: "bg-teal-50 text-teal-800 border-teal-200",
      };
    case "religion":
      if (subject.includes("ইসলাম")) {
        return {
          label: "ইসলাম",
          className: "bg-emerald-50 text-emerald-800 border-emerald-200",
        };
      }
      if (subject.includes("হিন্দু")) {
        return {
          label: "হিন্দুধর্ম",
          className: "bg-orange-50 text-orange-800 border-orange-200",
        };
      }
      if (subject.includes("বৌদ্ধ")) {
        return {
          label: "বৌদ্ধধর্ম",
          className: "bg-amber-50 text-amber-800 border-amber-200",
        };
      }
      if (subject.includes("খ্রিষ্ট")) {
        return {
          label: "খ্রিষ্টধর্ম",
          className: "bg-indigo-50 text-indigo-800 border-indigo-200",
        };
      }
      return {
        label: "ধর্ম শিক্ষা",
        className: "bg-rose-50 text-rose-800 border-rose-200",
      };
    default:
      return {
        label: "English",
        className: "bg-purple-50 text-purple-800 border-purple-200",
      };
  }
}

function getShortGradeLabel(grade: string): string {
  if (grade.includes("প্রাক") || /pre-?primary/i.test(grade)) return "প্রাক-প্রাথমিক";
  if (/\bclass\s*1\b/i.test(grade) || grade.includes("১ম")) return "১ম শ্রেণি";
  if (/\bclass\s*2\b/i.test(grade) || grade.includes("২য়") || grade.includes("২য়")) return "২য় শ্রেণি";
  if (/\bclass\s*3\b/i.test(grade) || grade.includes("৩য়") || grade.includes("৩য়")) return "৩য় শ্রেণি";
  if (/\bclass\s*4\b/i.test(grade) || grade.includes("৪র্থ")) return "৪র্থ শ্রেণি";
  if (/\bclass\s*5\b/i.test(grade) || grade.includes("৫ম")) return "৫ম শ্রেণি";
  return grade;
}

function matchesSearch(deck: SlideDeckManifestItem, query: string): boolean {
  if (!query) return true;
  return (
    deck.id.toLowerCase().includes(query) ||
    deck.grade.toLowerCase().includes(query) ||
    deck.subject.toLowerCase().includes(query) ||
    deck.unit.toLowerCase().includes(query) ||
    deck.lesson.toLowerCase().includes(query) ||
    deck.topic.toLowerCase().includes(query) ||
    deck.firstSlideSubtitle.toLowerCase().includes(query)
  );
}

export default function SlideLessonSelectorModal({
  selectedDeckId,
  modalClassFilter,
  modalSubjectFilter,
  modalSearchQuery,
  onClassFilterChange,
  onSubjectFilterChange,
  onSearchQueryChange,
  onSelectDeck,
  onClose,
  playChime,
}: SlideLessonSelectorModalProps) {
  const [religionSubFilter, setReligionSubFilter] = useState<ReligionSubFilter>("all");
  const query = modalSearchQuery.trim().toLowerCase();

  // Counts for class tabs (respecting active subject filter)
  const subjectScopedDecks =
    modalSubjectFilter === "all"
      ? SLIDE_DECK_MANIFEST
      : SLIDE_DECK_MANIFEST.filter((d) => d.category === modalSubjectFilter);

  // Counts for subject tabs (respecting active class filter)
  const classScopedDecks = SLIDE_DECK_MANIFEST.filter((d) =>
    matchesClassFilter(d.grade, modalClassFilter)
  );

  const religionScopedDecks = classScopedDecks.filter((d) => d.category === "religion");

  const filteredDecks = classScopedDecks.filter((deck) => {
    if (modalSubjectFilter !== "all" && deck.category !== modalSubjectFilter) {
      return false;
    }
    if (
      modalSubjectFilter === "religion" &&
      !matchesReligionSubFilter(deck.subject, religionSubFilter)
    ) {
      return false;
    }
    return matchesSearch(deck, query);
  });

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="মাল্টিমিডিয়া পাঠ ও অধ্যায় নির্বাচন"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-sm p-2.5 sm:p-4 animate-fade-in"
    >
      <div data-paper-card="true" className="bg-white rounded-3xl max-w-4xl w-full border border-slate-200 shadow-2xl overflow-hidden animate-scale-up flex flex-col max-h-[92vh]">
        {/* Modal Header */}
        <div className="p-4 sm:p-5 bg-[#F8FAFC] border-b border-slate-200 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className="p-2.5 rounded-2xl bg-[#006A4E] text-white shadow-xs text-xl">
              📚
            </span>
            <div>
              <h3 className="font-bold text-base sm:text-lg text-slate-900">
                মাল্টিমিডিয়া পাঠ ও অধ্যায় নির্বাচন (Lesson Hub)
              </h3>
              <p className="text-xs text-slate-600 font-medium">
                প্রাক-প্রাথমিক থেকে ৫ম শ্রেণি • বাংলা, ইংরেজি, গণিত, বিজ্ঞান, বিশ্বপরিচয় ও ধর্ম শিক্ষা ({toBnDigits(SLIDE_DECK_MANIFEST.length)}টি পাঠ)
              </p>
            </div>
          </div>
          <IconButton
            icon={<X className="w-5 h-5" />}
            ariaLabel="পাঠ নির্বাচন উইন্ডো বন্ধ করুন"
            variant="secondary"
            size="sm"
            onClick={onClose}
          />
        </div>

        {/* Search + Class & Subject Filter Bars */}
        <div className="p-3.5 sm:p-4 bg-slate-50 border-b border-slate-200 space-y-2.5 shrink-0">
          {/* Search Input */}
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={modalSearchQuery}
              onChange={(e) => onSearchQueryChange(e.target.value)}
              placeholder="পাঠ, বিষয় বা শ্রেণি খুঁজুন (যেমন: স্বরবর্ণ, ভগ্নাংশ, উদ্ভিদ, Mita, Food Pyramid)..."
              className="w-full pl-9 pr-8 py-2 rounded-xl text-base sm:text-sm bg-white border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#006A4E] text-slate-800 placeholder-slate-400 shadow-2xs"
            />
            {modalSearchQuery && (
              <button
                type="button"
                onClick={() => onSearchQueryChange("")}
                aria-label="অনুসন্ধান মুছুন"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 p-0.5 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Class Filter Tabs (All 6 Primary Levels) */}
          <div
            role="tablist"
            aria-label="শ্রেণি অনুযায়ী পাঠ ফিল্টার"
            className="flex items-center gap-1.5 overflow-x-auto pb-0.5 no-scrollbar"
          >
            {CLASS_FILTER_DEFS.map((tab) => {
              const count = subjectScopedDecks.filter((d) =>
                matchesClassFilter(d.grade, tab.value)
              ).length;
              const active = modalClassFilter === tab.value;
              return (
                <button
                  key={tab.value}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    onClassFilterChange(tab.value);
                    playChime("click");
                  }}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap border transition-colors cursor-pointer shrink-0 ${
                    active
                      ? "bg-[#006A4E] text-white border-[#006A4E] shadow-2xs"
                      : "bg-white text-slate-700 border-slate-200 hover:bg-[#EEF8F3] hover:border-[#CBE5D8]"
                  }`}
                >
                  {tab.label} ({toBnDigits(count)})
                </button>
              );
            })}
          </div>

          {/* Subject Filter Tabs (All / Bangla / English / Math / Science) */}
          <div
            role="tablist"
            aria-label="বিষয় অনুযায়ী পাঠ ফিল্টার"
            className="flex items-center gap-1.5 overflow-x-auto pb-0.5 no-scrollbar"
          >
            {SUBJECT_FILTER_DEFS.map((subj) => {
              const count =
                subj.value === "all"
                  ? classScopedDecks.length
                  : classScopedDecks.filter((d) => d.category === subj.value).length;
              const active = modalSubjectFilter === subj.value;
              return (
                <button
                  key={subj.value}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    onSubjectFilterChange(subj.value);
                    if (subj.value !== "religion") setReligionSubFilter("all");
                    playChime("click");
                  }}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap border transition-colors cursor-pointer shrink-0 ${
                    active
                      ? "bg-[#006A4E] text-white border-[#006A4E] shadow-2xs"
                      : "bg-white text-slate-700 border-slate-200 hover:bg-slate-100"
                  }`}
                >
                  <span>{subj.icon}</span>
                  <span>
                    {subj.label} ({toBnDigits(count)})
                  </span>
                </button>
              );
            })}
          </div>

          {modalSubjectFilter === "religion" && (
            <div
              role="tablist"
              aria-label="ধর্মীয় বিষয় অনুযায়ী ফিল্টার"
              className="flex items-center gap-1.5 overflow-x-auto pb-0.5 no-scrollbar"
            >
              {RELIGION_SUB_FILTERS.map((sub) => {
                const count =
                  sub.value === "all"
                    ? religionScopedDecks.length
                    : religionScopedDecks.filter((d) => matchesReligionSubFilter(d.subject, sub.value)).length;
                const active = religionSubFilter === sub.value;
                return (
                  <button
                    key={sub.value}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => {
                      setReligionSubFilter(sub.value);
                      playChime("click");
                    }}
                    className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-bold whitespace-nowrap border transition-colors cursor-pointer shrink-0 ${
                      active
                        ? "bg-indigo-700 text-white border-indigo-700 shadow-2xs"
                        : "bg-white text-slate-600 border-slate-200 hover:bg-indigo-50"
                    }`}
                  >
                    <span>{sub.icon}</span>
                    <span>
                      {sub.label} ({toBnDigits(count)})
                    </span>
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Modal Decks Grid */}
        <div className="p-3 sm:p-5 overflow-y-auto flex-1 scrollbar-thin scrollbar-thumb-purple-200">
          {filteredDecks.length === 0 ? (
            <div className="text-center py-12 text-slate-400 space-y-2">
              <p className="text-2xl">🔍</p>
              <p className="text-sm font-semibold">কোনো পাঠ পাওয়া যায়নি</p>
              <button
                type="button"
                onClick={() => {
                  onSearchQueryChange("");
                  onClassFilterChange("all");
                  onSubjectFilterChange("all");
                  setReligionSubFilter("all");
                }}
                className="text-xs text-purple-600 hover:underline font-bold"
              >
                সব ফিল্টার রিসেট করুন
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2.5 sm:gap-3">
              {filteredDecks.map((deck) => {
                const isSelected = selectedDeckId === deck.id;
                const subjMeta = getSubjectBadgeMeta(deck.category, deck.subject);
                return (
                  <button
                    key={deck.id}
                    type="button"
                    onPointerEnter={() => preloadSlideDeck(deck.id)}
                    onFocus={() => preloadSlideDeck(deck.id)}
                    onClick={() => onSelectDeck(deck.id)}
                    aria-pressed={isSelected}
                    aria-label={`${deck.lesson} পাঠটি শুরু করুন`}
                    className={`group p-3 sm:p-3.5 rounded-2xl border-2 transition-all flex flex-col items-center justify-between text-center min-h-[142px] sm:min-h-[152px] cursor-pointer touch-manipulation active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#006A4E] relative overflow-hidden ${
                      isSelected
                        ? "border-[#006A4E] bg-[#EEF8F3] shadow-sm"
                        : "border-[#D5DCE4] bg-white hover:border-[#006A4E]/50 hover:bg-[#F8FAFC] shadow-2xs"
                    }`}
                  >
                    <div className="w-full flex items-center justify-between gap-1 text-[10px] font-bold">
                      <span className="px-1.5 py-0.5 rounded-md bg-slate-100 text-slate-600 border border-slate-200 truncate">
                        {getShortGradeLabel(deck.grade)}
                      </span>
                      <span
                        className={`px-1.5 py-0.5 rounded-md border shrink-0 ${subjMeta.className}`}
                      >
                        {subjMeta.label}
                      </span>
                    </div>

                    <span className="h-10 sm:h-11 px-2.5 mt-1.5 max-w-full rounded-2xl bg-[#EEF8F3] border border-[#CBE5D8] inline-flex items-center justify-center text-lg sm:text-xl leading-none whitespace-nowrap overflow-hidden shrink-0 tracking-tight">
                      {deck.thumbnailEmoji || "📖"}
                    </span>

                    <span className="font-bold text-xs sm:text-sm text-slate-900 group-hover:text-[#00563F] transition-colors line-clamp-2 leading-snug mt-1.5">
                      {deck.lesson}
                    </span>

                    {isSelected && (
                      <span className="absolute bottom-2 right-2 w-5 h-5 rounded-full bg-[#006A4E] text-white flex items-center justify-center text-[10px] shadow-xs">
                        ✓
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="p-3 bg-slate-50 border-t border-slate-200 flex items-center justify-between text-xs text-slate-500 shrink-0">
          <span>
            প্রদর্শিত পাঠ: {toBnDigits(filteredDecks.length)}টি • ক্লিক করলেই স্লাইড লোড হবে
          </span>
          <Button variant="secondary" size="sm" onClick={onClose}>
            বন্ধ করুন
          </Button>
        </div>
      </div>
    </div>
  );
}
