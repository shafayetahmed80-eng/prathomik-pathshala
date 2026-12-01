"use client";

import { Search, X } from "lucide-react";
import { Button, IconButton, SegmentedControl } from "@/components/ui";
import { SLIDE_DECK_MANIFEST, preloadSlideDeck } from "@/data/slidesRegistry";
import { toBnDigits } from "@/utils/bnDigits";
import type { ChimeType } from "./SlideVisualStageHost";

export type ModalClassFilter = "all" | "class3" | "class4" | "class5";

export interface SlideLessonSelectorModalProps {
  selectedDeckId: string;
  modalClassFilter: ModalClassFilter;
  modalSearchQuery: string;
  onClassFilterChange: (filter: ModalClassFilter) => void;
  onSearchQueryChange: (query: string) => void;
  onSelectDeck: (deckId: string) => void;
  onClose: () => void;
  playChime: (type: ChimeType) => void;
}

const C3_COUNT = SLIDE_DECK_MANIFEST.filter(
  (d) => d.grade.includes("3") || d.grade.includes("৩")
).length;
const C4_COUNT = SLIDE_DECK_MANIFEST.filter(
  (d) => d.grade.includes("4") || d.grade.includes("৪")
).length;
const C5_COUNT = SLIDE_DECK_MANIFEST.filter(
  (d) => d.grade.includes("5") || d.grade.includes("৫")
).length;

export default function SlideLessonSelectorModal({
  selectedDeckId,
  modalClassFilter,
  modalSearchQuery,
  onClassFilterChange,
  onSearchQueryChange,
  onSelectDeck,
  onClose,
  playChime,
}: SlideLessonSelectorModalProps) {
  const query = modalSearchQuery.trim().toLowerCase();

  const filteredDecks = SLIDE_DECK_MANIFEST.filter((deck) => {
    if (
      modalClassFilter === "class3" &&
      !deck.grade.includes("3") &&
      !deck.grade.includes("৩")
    ) {
      return false;
    }
    if (
      modalClassFilter === "class4" &&
      !deck.grade.includes("4") &&
      !deck.grade.includes("৪")
    ) {
      return false;
    }
    if (
      modalClassFilter === "class5" &&
      !deck.grade.includes("5") &&
      !deck.grade.includes("৫")
    ) {
      return false;
    }

    if (query) {
      return (
        deck.id.toLowerCase().includes(query) ||
        deck.grade.toLowerCase().includes(query) ||
        deck.unit.toLowerCase().includes(query) ||
        deck.lesson.toLowerCase().includes(query) ||
        deck.topic.toLowerCase().includes(query) ||
        deck.firstSlideSubtitle.toLowerCase().includes(query)
      );
    }

    return true;
  });

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="মাল্টিমিডিয়া পাঠ ও অধ্যায় নির্বাচন"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-sm p-3 sm:p-4 animate-fade-in"
    >
      <div className="bg-white rounded-3xl max-w-2xl w-full border border-slate-200 shadow-2xl overflow-hidden animate-scale-up flex flex-col max-h-[90vh]">
        {/* Modal Header */}
        <div className="p-4 sm:p-5 bg-[#F8FAFC] border-b border-slate-200 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="p-2.5 rounded-2xl bg-[#006A4E] text-white shadow-xs text-xl">
              📚
            </span>
            <div>
              <h3 className="font-bold text-base sm:text-lg text-slate-900">
                মাল্টিমিডিয়া পাঠ ও অধ্যায় নির্বাচন (Lesson Hub)
              </h3>
              <p className="text-xs text-slate-600 font-medium">
                শ্রেণিকক্ষে উপস্থাপনার জন্য এনসিটিবি অনুমোদিত অধ্যায় বেছে নিন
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

        {/* Filter Tabs & Search Bar */}
        <div className="p-3.5 sm:p-4 bg-slate-50 border-b border-slate-200 space-y-3 shrink-0">
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={modalSearchQuery}
              onChange={(e) => onSearchQueryChange(e.target.value)}
              placeholder="পাঠ বা বিষয় খুঁজুন (যেমন: Ant, Mita, Jerin, Unit, শ্রেণি)..."
              className="w-full pl-9 pr-8 py-2 rounded-xl text-xs sm:text-sm bg-white border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#006A4E] text-slate-800 placeholder-slate-400 shadow-2xs"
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

          <SegmentedControl
            value={modalClassFilter}
            onChange={(val) => {
              onClassFilterChange(val);
              playChime("click");
            }}
            ariaLabel="শ্রেণি অনুযায়ী পাঠ ফিল্টার"
            roleMode="tablist"
            size="sm"
            options={[
              { value: "all", label: `সকল পাঠ (${toBnDigits(SLIDE_DECK_MANIFEST.length)})` },
              { value: "class3", label: `৩য় শ্রেণি (${toBnDigits(C3_COUNT)})` },
              { value: "class4", label: `৪র্থ শ্রেণি (${toBnDigits(C4_COUNT)})` },
              { value: "class5", label: `৫ম শ্রেণি (${toBnDigits(C5_COUNT)})` },
            ]}
          />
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
                }}
                className="text-xs text-purple-600 hover:underline font-bold"
              >
                ফিল্টার রিসেট করুন
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2.5 sm:gap-3">
              {filteredDecks.map((deck) => {
                const isSelected = selectedDeckId === deck.id;
                return (
                  <button
                    key={deck.id}
                    type="button"
                    onPointerEnter={() => preloadSlideDeck(deck.id)}
                    onFocus={() => preloadSlideDeck(deck.id)}
                    onClick={() => onSelectDeck(deck.id)}
                    aria-pressed={isSelected}
                    aria-label={`${deck.lesson} পাঠটি শুরু করুন`}
                    className={`group p-3.5 sm:p-4 rounded-2xl border-2 transition-all flex flex-col items-center justify-between text-center min-h-[125px] sm:min-h-[136px] cursor-pointer touch-manipulation active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#006A4E] relative overflow-hidden ${
                      isSelected
                        ? "border-[#006A4E] bg-[#EEF8F3] shadow-sm"
                        : "border-[#D5DCE4] bg-white hover:border-[#006A4E]/50 hover:bg-[#F8FAFC] shadow-2xs"
                    }`}
                  >
                    <span className="h-11 sm:h-12 px-2.5 max-w-full rounded-2xl bg-[#EEF8F3] border border-[#CBE5D8] inline-flex items-center justify-center text-lg sm:text-xl leading-none whitespace-nowrap overflow-hidden shrink-0 tracking-tight">
                      {deck.thumbnailEmoji || "📖"}
                    </span>
                    <span className="font-bold text-xs sm:text-sm text-slate-900 group-hover:text-[#00563F] transition-colors line-clamp-2 leading-snug mt-2">
                      {deck.lesson}
                    </span>
                    {isSelected && (
                      <span className="absolute top-2 right-2 w-5 h-5 rounded-full bg-[#006A4E] text-white flex items-center justify-center text-[10px] shadow-xs">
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
          <span>যেকোনো পাঠে ক্লিক করলেই স্লাইড স্বয়ংক্রিয়ভাবে লোড হবে</span>
          <Button variant="secondary" size="sm" onClick={onClose}>
            বন্ধ করুন
          </Button>
        </div>
      </div>
    </div>
  );
}
