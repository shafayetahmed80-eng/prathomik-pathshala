"use client";

import { useState, useMemo } from "react";
import {
  Search,
  X,
  ChevronRight,
  BookOpen,
} from "lucide-react";
import { NCTB_SEARCH_INDEX } from "@/data/searchIndex";
import { Button, IconButton, SegmentedControl } from "@/components/ui";
import { toBnDigits } from "@/utils/bnDigits";

interface GlobalNCTBSearchProps {
  mode?: "student" | "teacher";
  onOpenBook: (bookInfo: {
    name: string;
    classId: string;
    classNameTitle: string;
    type: "textbook" | "teachers_guide";
    subject: string;
    icon: string;
  }) => void;
  onClose?: () => void;
}

const GRADE_FILTERS = [
  { id: "all", label: "সকল শ্রেণি" },
  { id: "pre-primary", label: "প্রাক-প্রাথমিক" },
  { id: "class-1", label: "১ম শ্রেণি" },
  { id: "class-2", label: "২য় শ্রেণি" },
  { id: "class-3", label: "৩য় শ্রেণি" },
  { id: "class-4", label: "৪র্থ শ্রেণি" },
  { id: "class-5", label: "৫ম শ্রেণি" },
];

const SUBJECT_FILTERS = [
  "সকল বিষয়",
  "বাংলা",
  "English",
  "গণিত",
  "বিজ্ঞান",
  "সমাজ",
];

const SUGGESTED_TAGS = [
  "পাখিদের কথা",
  "লসাগু",
  "শতকরা",
  "সালোকসংশ্লেষণ",
  "যোগের ধারণা",
  "স্বরবর্ণ",
  "The Ant and the Grasshopper",
];

export default function GlobalNCTBSearch({
  mode = "teacher",
  onOpenBook,
  onClose,
}: GlobalNCTBSearchProps) {
  const [searchTerm, setSearchTerm] = useState<string>("");
  const [selectedGrade, setSelectedGrade] = useState<string>("all");
  const [selectedSubject, setSelectedSubject] = useState<string>("সকল বিষয়");

  const filteredResults = useMemo(() => {
    const term = searchTerm.trim().toLowerCase();

    return NCTB_SEARCH_INDEX.filter((item) => {
      // Role filter: Student Mode hides Teacher's Guides
      if (mode === "student" && item.type !== "textbook") {
        return false;
      }

      // Grade filter
      if (selectedGrade !== "all" && item.classId !== selectedGrade) {
        return false;
      }

      // Subject filter
      if (selectedSubject !== "সকল বিষয়" && !item.subject.includes(selectedSubject)) {
        return false;
      }

      // Search term query
      if (!term) return true;

      const matchesTitle = item.title.toLowerCase().includes(term);
      const matchesChapter = item.chapterName.toLowerCase().includes(term);
      const matchesSnippet = item.snippet.toLowerCase().includes(term);
      const matchesSubject = item.subject.toLowerCase().includes(term);
      const matchesBook = item.bookName.toLowerCase().includes(term);
      const matchesKeywords = item.keywords.some((k) => k.toLowerCase().includes(term));

      return matchesTitle || matchesChapter || matchesSnippet || matchesSubject || matchesBook || matchesKeywords;
    });
  }, [mode, searchTerm, selectedGrade, selectedSubject]);

  const handleTagClick = (tag: string) => {
    setSearchTerm(tag);
  };

  const clearSearch = () => {
    setSearchTerm("");
    setSelectedGrade("all");
    setSelectedSubject("সকল বিষয়");
  };

  return (
    <article
      aria-labelledby="global-search-heading"
      className="bg-[var(--pp-surface)] rounded-2xl p-4 sm:p-6 border border-[var(--pp-border)] shadow-[0_1px_2px_rgba(0,0,0,0.05)] space-y-5 w-full"
    >
      {/* Top Header */}
      <header className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-[var(--pp-border)] gap-3">
        <div className="flex items-center gap-3">
          <div
            aria-hidden="true"
            className="w-9 h-9 rounded-lg bg-[var(--pp-tint-50)] text-[var(--pp-on-tint)] flex items-center justify-center shrink-0"
          >
            <Search className="w-4 h-4 stroke-[1.5]" />
          </div>
          <div>
            <h3 id="global-search-heading" className="text-base sm:text-lg font-semibold text-[var(--pp-text)]">
              পাঠ্যবই ও বিষয় অনুসন্ধান
            </h3>
            <p className="text-xs text-[var(--pp-muted)] mt-0.5">
              {mode === "student"
                ? "৪৬টি সরকারি পাঠ্যবইয়ের অধ্যায়, কবিতা বা বিষয় খুঁজো"
                : "৯২টি সরকারি বই ও শিক্ষক সহায়িকার অধ্যায় বা বিষয় খুঁজুন"}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 self-start sm:self-auto">
          <span className="px-2.5 py-1 rounded-lg bg-[var(--pp-tint-50)] text-[var(--pp-on-tint)] text-xs font-medium whitespace-nowrap tabular-nums">
            {toBnDigits(filteredResults.length)}টি ফলাফল
          </span>
          {onClose && (
            <Button
              variant="ghost"
              size="sm"
              leftIcon={<X className="w-4 h-4 stroke-[1.5]" />}
              onClick={onClose}
            >
              বন্ধ করুন
            </Button>
          )}
        </div>
      </header>

      {/* Search Bar Input */}
      <form
        onSubmit={(e) => e.preventDefault()}
        role="search"
        aria-label="এনসিটিবি পাঠ্যক্রম অনুসন্ধান ফর্ম"
        className="relative w-full"
      >
        <div className="relative flex items-center">
          <Search className="w-4 h-4 stroke-[1.5] text-[var(--pp-subtle)] absolute left-3.5 pointer-events-none" aria-hidden="true" />
          <input
            id="nctb-search-input"
            type="search"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="বিষয় বা অধ্যায়ের নাম লিখুন (যেমন: লসাগু, পাখিদের কথা)"
            className="w-full h-11 pl-10 pr-10 rounded-xl border border-[var(--pp-border-strong)] bg-[var(--background)] focus:bg-[var(--pp-surface)] text-[var(--pp-text)] text-sm font-medium placeholder:text-[var(--pp-subtle)] focus:outline-none focus:border-[#006A4E] transition-colors duration-150"
            aria-label="এনসিটিবি পাঠ্যক্রম অনুসন্ধান ইনপুট"
          />
          {searchTerm && (
            <IconButton
              icon={<X className="w-4 h-4 stroke-[1.5]" />}
              ariaLabel="অনুসন্ধান টেক্সট মুছে ফেলুন"
              variant="ghost"
              size="sm"
              showTooltip={false}
              onClick={() => setSearchTerm("")}
              className="absolute right-1.5"
            />
          )}
        </div>
      </form>

      {/* Suggested Terms */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 text-xs no-scrollbar" role="region" aria-label="প্রচলিত বিষয়">
        <span className="text-[var(--pp-muted)] font-medium shrink-0">
          দ্রুত খুঁজুন:
        </span>
        {SUGGESTED_TAGS.map((tag) => (
          <button
            key={tag}
            type="button"
            onClick={() => handleTagClick(tag)}
            className="px-2.5 py-1 rounded-lg bg-[var(--background)] border border-[var(--pp-border)] hover:bg-[var(--pp-tint-50)] hover:text-[var(--pp-on-tint)] hover:border-[#006A4E]/35 text-[var(--pp-muted)] font-medium shrink-0 transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#006A4E]"
          >
            {tag}
          </button>
        ))}
      </div>

      {/* Dual Filter Bar: Grade & Subject */}
      <div className="flex flex-wrap items-center gap-3 pt-1">
        <SegmentedControl
          value={selectedGrade}
          onChange={setSelectedGrade}
          ariaLabel="শ্রেণি ফিল্টার"
          roleMode="radiogroup"
          size="sm"
          options={GRADE_FILTERS.map((gf) => ({
            value: gf.id,
            label: gf.label,
          }))}
        />

        <SegmentedControl
          value={selectedSubject}
          onChange={setSelectedSubject}
          ariaLabel="বিষয় ফিল্টার"
          roleMode="radiogroup"
          size="sm"
          options={SUBJECT_FILTERS.map((subj) => ({
            value: subj,
            label: subj,
          }))}
        />
      </div>

      {/* Search Results Cards Grid */}
      <section aria-label="অনুসন্ধানের ফলাফল তালিকা" className="space-y-4 pt-1">
        {filteredResults.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
            {filteredResults.map((item) => (
              <article
                key={item.id}
                className="group p-4 rounded-xl border border-[var(--pp-border)] hover:border-[var(--pp-border-strong)] bg-[var(--background)] hover:bg-[var(--pp-surface)] transition-colors duration-150 flex flex-col justify-between gap-3"
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="w-8 h-8 rounded-lg bg-[var(--pp-surface-pressed)] text-[var(--pp-muted)] flex items-center justify-center shrink-0">
                      <BookOpen className="w-4 h-4 stroke-[1.5]" aria-hidden="true" />
                    </span>
                    <span className="text-xs font-medium text-[var(--pp-muted)] tabular-nums">
                      {item.gradeName} · {item.subject}
                    </span>
                  </div>

                  <div>
                    <h4 className="font-semibold text-[var(--pp-text)] text-sm sm:text-[15px] group-hover:text-[var(--pp-on-tint)] transition-colors duration-150 leading-snug">
                      {item.title}
                    </h4>
                    <p className="text-xs text-[var(--pp-on-tint)] font-medium mt-1">
                      অধ্যায়: {item.chapterName}
                    </p>
                    <p className="text-xs text-[var(--pp-muted)] mt-1 leading-relaxed">
                      {item.snippet}
                    </p>
                  </div>
                </div>

                <footer className="pt-3 border-t border-[var(--pp-border)] flex items-center justify-between gap-2">
                  <span className="text-xs font-medium text-[var(--pp-muted)] truncate max-w-[170px] sm:max-w-[210px]">
                    {item.bookName}
                  </span>

                  <Button
                    variant="secondary"
                    size="sm"
                    rightIcon={<ChevronRight className="w-3.5 h-3.5 stroke-[1.5]" />}
                    onClick={() => {
                      onOpenBook({
                        name: item.bookName,
                        classId: item.classId,
                        classNameTitle: item.gradeName,
                        type: item.type,
                        subject: item.subject,
                        icon: item.icon,
                      });
                    }}
                  >
                    বই পড়ুন
                  </Button>
                </footer>
              </article>
            ))}
          </div>
        ) : (
          /* Empty Search Fallback */
          <div className="py-10 text-center space-y-3 max-w-md mx-auto">
            <div className="w-11 h-11 rounded-xl bg-[var(--pp-surface-pressed)] text-[var(--pp-muted)] mx-auto flex items-center justify-center" aria-hidden="true">
              <Search className="w-5 h-5 stroke-[1.5]" />
            </div>
            <div className="space-y-1">
              <h4 className="text-base font-semibold text-[var(--pp-text)]">কোনো ফলাফল পাওয়া যায়নি</h4>
              <p className="text-xs text-[var(--pp-muted)] leading-relaxed">
                &ldquo;{searchTerm}&rdquo; দিয়ে কোনো বিষয় পাওয়া যায়নি। বানান যাচাই করুন অথবা ফিল্টার বদলে আবার খুঁজুন।
              </p>
            </div>
            <Button
              variant="secondary"
              size="sm"
              onClick={clearSearch}
            >
              ফিল্টার রিসেট করুন
            </Button>
          </div>
        )}
      </section>
    </article>
  );
}
