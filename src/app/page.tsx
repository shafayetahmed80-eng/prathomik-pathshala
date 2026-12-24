"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { GraduationCap, X } from "lucide-react";
import BookReaderModal from "@/components/BookReaderModal";
import GlobalNCTBSearch from "@/components/GlobalNCTBSearch";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import { Button, SegmentedControl } from "@/components/ui";

type UserRole = "student" | "teacher";

interface FeatureCardItem {
  id: string;
  href?: string;
  isSearch?: boolean;
  label: string;
  mobileLabel: string;
  icon: string;
  badge: string;
  description: string;
  ctaLabel: string;
  zone: UserRole;
}

const STUDENT_FEATURES: FeatureCardItem[] = [
  {
    id: "books",
    href: "/books?mode=student",
    label: "পাঠ্যবই লাইব্রেরি",
    mobileLabel: "পাঠ্যবই",
    icon: "📚",
    badge: "৪৬টি সরকারি বোর্ড বই",
    description: "প্রাক-প্রাথমিক থেকে ৫ম শ্রেণির সকল সরকারি পাঠ্যবই সরাসরি ব্রাউজারে পড়ো ও ডাউনলোড করো",
    ctaLabel: "পাঠ্যবই পড়ুন",
    zone: "student",
  },
  {
    id: "slides-student",
    href: "/slides?mode=student",
    label: "মাল্টিমিডিয়া পাঠ ও রিভিশন",
    mobileLabel: "স্লাইড পাঠ",
    icon: "📽️",
    badge: "৪১১টি ইন্টারেক্টিভ পাঠ",
    description: "সচিত্র মাল্টিমিডিয়া স্লাইড, শুদ্ধ উচ্চারণ, ফ্ল্যাশকার্ড ও কুইজে নিজে নিজে অনুশীলন",
    ctaLabel: "পাঠ শুরু করুন",
    zone: "student",
  },
  {
    id: "bornomala",
    href: "/bornomala",
    label: "বর্ণমালা ল্যাব",
    mobileLabel: "বর্ণমালা ল্যাব",
    icon: "🎨",
    badge: "বাংলা ও English",
    description: "হাত ঘুরিয়ে বর্ণ লেখা, শুদ্ধ উচ্চারণ, যুক্তবর্ণ ও মজার আর্কেড গেমস",
    ctaLabel: "লেখা চর্চা",
    zone: "student",
  },
  {
    id: "quiz",
    href: "/quiz",
    label: "আনন্দ কুইজ",
    mobileLabel: "আনন্দ কুইজ",
    icon: "🎮",
    badge: "শ্রেণিভিত্তিক MCQ",
    description: "খেলার ছলে প্রশ্নোত্তর, তাৎক্ষণিক ব্যাখ্যা ও স্টার পয়েন্ট অর্জন",
    ctaLabel: "কুইজ খেলুন",
    zone: "student",
  },
  {
    id: "rhymes",
    href: "/rhymes",
    label: "ছড়া ও গল্প",
    mobileLabel: "ছড়া ও গল্প",
    icon: "🌙",
    badge: "কারাওকে ও আবৃত্তি",
    description: "বাউন্সিং বল কারাওকে ও মিষ্টি কণ্ঠে ছড়া-কবিতা ও শিক্ষণীয় গল্প",
    ctaLabel: "ছড়া শুনুন",
    zone: "student",
  },
  {
    id: "student-search",
    isSearch: true,
    label: "স্মার্ট সার্চ",
    mobileLabel: "স্মার্ট সার্চ",
    icon: "🔍",
    badge: "দ্রুত অনুসন্ধান",
    description: "যেকোনো শ্রেণির বই, অধ্যায়, ছড়া বা বিষয়বস্তু এক নিমেষে খুঁজো",
    ctaLabel: "অধ্যায় খুঁজুন",
    zone: "student",
  },
];

const TEACHER_FEATURES: FeatureCardItem[] = [
  {
    id: "exams",
    href: "/exams",
    label: "প্রশ্নপত্র ও ওয়ার্কশিট মেকার",
    mobileLabel: "প্রশ্নপত্র",
    icon: "📝",
    badge: "এনসিটিবি ২০২৬ ব্লুপ্রিন্ট",
    description: "এক ক্লিকে সরকারি কাঠামোর প্রশ্নপত্র ও ওয়ার্কশিট তৈরি, সম্পাদনা ও A4 প্রিন্ট",
    ctaLabel: "প্রশ্নপত্র সাজান",
    zone: "teacher",
  },
  {
    id: "slides",
    href: "/slides?mode=teacher",
    label: "মাল্টিমিডিয়া স্লাইড হাব",
    mobileLabel: "স্লাইড হাব",
    icon: "📽️",
    badge: "৪১১টি ক্লাসরুম ডেক",
    description: "ডিজিটাল বোর্ড স্লাইড, ভিজ্যুয়াল স্টেজ, টিম স্কোরবোর্ড ও শিক্ষক নোট",
    ctaLabel: "স্লাইড চালান",
    zone: "teacher",
  },
  {
    id: "lesson-planner",
    href: "/lesson-planner",
    label: "এআই লেসন প্ল্যানার",
    mobileLabel: "লেসন প্ল্যানার",
    icon: "👩‍🏫",
    badge: "৫-ধাপীয় পাঠ পরিকল্পনা",
    description: "শিখনফল, উপকরণ ও মূল্যায়নসহ সরকারি ফরম্যাটে দৈনিক পাঠ পরিকল্পনা",
    ctaLabel: "পরিকল্পনা গড়ুন",
    zone: "teacher",
  },
  {
    id: "certificates",
    href: "/certificates",
    label: "প্রত্যয়নপত্র ও সনদ স্টুডিও",
    mobileLabel: "প্রত্যয়নপত্র",
    icon: "📜",
    badge: "৫টি সরকারি ফরম্যাট",
    description: "প্রত্যয়নপত্র, ছাড়পত্র ও প্রশংসা সনদ ডিজিটাল বা ব্ল্যাঙ্ক প্রিন্ট",
    ctaLabel: "সনদ তৈরি",
    zone: "teacher",
  },
  {
    id: "books-and-guides",
    href: "/books?mode=teacher",
    label: "পাঠ্যবই ও শিক্ষক সহায়িকা",
    mobileLabel: "বই ও সহায়িকা",
    icon: "📚",
    badge: "৯২টি বই ও গাইড",
    description: "সকল শ্রেণির ৪৬টি মূল পাঠ্যবই ও ৪৬টি এনসিটিবি শিক্ষক সহায়িকা এক জায়গায়",
    ctaLabel: "সহায়িকা খুলুন",
    zone: "teacher",
  },
  {
    id: "teacher-search",
    isSearch: true,
    label: "স্মার্ট কারিকুলাম সার্চ",
    mobileLabel: "স্মার্ট সার্চ",
    icon: "🔍",
    badge: "দ্রুত রেফারেন্স",
    description: "সকল শ্রেণির পাঠ্যবই, শিক্ষক সহায়িকা ও অধ্যায় দ্রুত অনুসন্ধান করুন",
    ctaLabel: "বিষয় খুঁজুন",
    zone: "teacher",
  },
];

export default function HomePage() {
  const [role, setRole] = useState<UserRole>("student");
  const [showSearch, setShowSearch] = useState<boolean>(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    try {
      const savedRole = window.localStorage.getItem("pp_user_role");
      if (savedRole === "teacher" || savedRole === "student") {
        queueMicrotask(() => setRole(savedRole));
      }
    } catch {}
  }, []);

  // Active book for the in-browser interactive PDF reader
  const [readerBook, setReaderBook] = useState<{
    name: string;
    classId: string;
    classNameTitle: string;
    type: "textbook" | "teachers_guide";
    subject: string;
    icon: string;
  } | null>(null);

  const activeFeatures = role === "student" ? STUDENT_FEATURES : TEACHER_FEATURES;
  const featuredPair = activeFeatures.slice(0, 2);
  const compactTools = activeFeatures.slice(2);

  return (
    <div className="min-h-screen flex flex-col bg-[#FAFCFB] text-[#0F172A] antialiased selection:bg-[#DDF1E7]">
      {/* 🌟 Universal Responsive Site Header with Mobile Navigation Drawer */}
      <SiteHeader showBackLink={false} />

      {/* 🚀 Semantic Main Landmark */}
      <main id="main-content" className="flex-1 w-full flex flex-col items-center">
        {/* 🌟 Sunlit Editorial Hero Section */}
        <section
          aria-labelledby="hero-heading"
          className="relative pt-7 sm:pt-11 pb-6 sm:pb-8 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full text-center"
        >
          <p className="text-[11px] sm:text-xs font-semibold tracking-wide text-[#006A4E] mb-3">
            জাতীয় শিক্ষাক্রম ও পাঠ্যপুস্তক বোর্ড (NCTB) ২০২৬ কারিকুলাম
          </p>

          <h1
            id="hero-heading"
            className="text-2xl sm:text-4xl lg:text-[44px] font-extrabold text-[#0F172A] leading-[1.32] sm:leading-[1.2] max-w-3xl mx-auto tracking-tight"
          >
            {role === "student"
              ? "প্রাথমিকের শিশুদের জন্য আনন্দময় ও সুশৃঙ্খল শেখার ঠিকানা"
              : "প্রাথমিক শিক্ষকদের আধুনিক এআই টুলস ও ক্লাসরুম সহায়িকা"}
          </h1>

          <p className="mt-3 text-sm sm:text-base text-[#475569] max-w-2xl mx-auto leading-relaxed px-2">
            {role === "student"
              ? "প্রাক-প্রাথমিক থেকে ৫ম শ্রেণি পর্যন্ত সকল পাঠ্যবই, বর্ণমালা লেখার ক্যানভাস, আনন্দ কুইজ ও ছড়া শোনার উন্মুক্ত প্ল্যাটফর্ম।"
              : "প্রশ্নপত্র তৈরি, ৪১১টি ক্লাসরুম প্রেজেন্টেশন স্লাইড, এআই লেসন প্ল্যানার ও ৯২টি অফিশিয়াল শিক্ষক সহায়িকা এক ছাদের নিচে।"}
          </p>

          {/* Clean Tabular Summary Ledger (Zero Pill Spam, Zero Dangling Dividers on Wrap) */}
          <div className="mt-5 inline-flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 border-y border-[#DCE6E0] py-2 px-3 text-[11px] sm:text-xs font-semibold text-[#334155]">
            <span className="py-0.5 tabular-nums">
              {role === "student" ? "৪৬টি সরকারি পাঠ্যবই" : "৯২টি সরকারি বই ও সহায়িকা"}
            </span>
            <span className="hidden sm:inline text-[#CBD5E1]" aria-hidden="true">|</span>
            <span className="py-0.5 tabular-nums">
              ৪১১টি মাল্টিমিডিয়া স্লাইড ডেক
            </span>
            <span className="hidden sm:inline text-[#CBD5E1]" aria-hidden="true">|</span>
            <span className="py-0.5">
              এনসিটিবি কাঠামোর প্রশ্নপত্র ও কুইজ
            </span>
          </div>

          {/* 🎛️ Primary Role Switcher (Student / Teacher Soft-Solid Segmented Control) */}
          <div className="mt-5 sm:mt-6 flex flex-wrap items-center justify-center gap-3">
            <SegmentedControl<UserRole>
              ariaLabel="ব্যবহারকারীর ভূমিকা নির্বাচন"
              roleMode="radiogroup"
              size="md"
              value={role}
              onChange={(nextRole) => {
                setRole(nextRole);
                setShowSearch(false);
                try {
                  window.localStorage.setItem("pp_user_role", nextRole);
                } catch {}
              }}
              options={[
                { value: "student", label: "শিক্ষার্থী মোড", shortLabel: "শিক্ষার্থী", icon: <span className="text-base leading-none">🎈</span> },
                { value: "teacher", label: "শিক্ষক স্টুডিও", shortLabel: "শিক্ষক", icon: <GraduationCap className="w-4 h-4" /> },
              ]}
            />

            <Link
              href="/promo"
              className="inline-flex items-center gap-2 px-3.5 py-2 min-h-[40px] rounded-xl bg-white hover:bg-[#EEF8F3] text-[#0F172A] hover:text-[#006A4E] border border-[#DCE6E0] hover:border-[#006A4E] text-xs sm:text-sm font-bold shadow-2xs transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#006A4E]"
            >
              <span aria-hidden="true">🎬</span>
              <span>ইন্টারেক্টিভ প্রমো ভিডিও</span>
            </Link>
          </div>
        </section>

        {/* ⚡ Role-Based Platform Feature Launchpad (Asymmetric Spotlight + Compact Tools) */}
        <section
          aria-labelledby="quick-launch-heading"
          className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 pb-12 pt-2 space-y-5"
        >
          <header className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-2 pb-3 border-b border-[#DCE6E0]">
            <div>
              <p className="text-[11px] font-semibold text-[#006A4E]">
                {role === "student" ? "শিক্ষার্থী অনুশীলন ও পাঠাগার" : "শিক্ষক স্টুডিও ও ক্লাসরুম ব্যবস্থাপনা"}
              </p>
              <h2 id="quick-launch-heading" className="text-xl sm:text-2xl font-bold text-[#0F172A] mt-0.5">
                প্ল্যাটফর্মের সকল মডিউল এক নজরে
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-[#475569] max-w-md leading-relaxed">
              {role === "student"
                ? "যেকোনো মডিউল বেছে নিয়ে বই পড়া, বর্ণমালা চর্চা বা মাল্টিমিডিয়া পাঠে প্রবেশ করো।"
                : "এক ক্লিকে প্রশ্নপত্র, ক্লাসরুম স্লাইড, লেসন প্ল্যান, সনদ বা শিক্ষক সহায়িকায় প্রবেশ করুন।"}
            </p>
          </header>

          {/* Row 1: Asymmetric Showcase Pair (Featured Focus 7/12 + Companion 5/12) */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
            {featuredPair.map((item, idx) => {
              const isPrimaryFocus = idx === 0;
              const isStudent = item.zone === "student";
              const accentBorder = isPrimaryFocus
                ? isStudent
                  ? "border-[#DCE6E0] border-l-4 border-l-[#006A4E] hover:border-[#006A4E]"
                  : "border-[#DCE6E0] border-l-4 border-l-[#0F172A] hover:border-[#0F172A]"
                : "border-[#DCE6E0] hover:border-[#006A4E]";

              return (
                <Link
                  key={item.id}
                  href={item.href || "/"}
                  className={`group bg-white border rounded-2xl p-5 sm:p-6 transition-all duration-150 flex flex-col justify-between gap-5 hover:bg-[#F5F9F7]/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#006A4E] ${
                    isPrimaryFocus ? "md:col-span-7" : "md:col-span-5"
                  } ${accentBorder}`}
                >
                  <div className="flex items-start gap-4">
                    <span
                      aria-hidden="true"
                      className={`w-12 h-12 sm:w-14 sm:h-14 rounded-2xl flex items-center justify-center text-2xl sm:text-3xl shrink-0 border ${
                        isPrimaryFocus
                          ? isStudent
                            ? "bg-[#EEF8F3] border-[#CBEADB]"
                            : "bg-[#F1F5F9] border-[#CBD5E1]"
                          : "bg-[#FFFBEB] border-[#FDE68A]"
                      }`}
                    >
                      {item.icon}
                    </span>
                    <div className="min-w-0 flex-1 space-y-1.5">
                      <span className="block text-[11px] font-semibold text-[#006A4E] tabular-nums">
                        {item.badge}
                      </span>
                      <h3 className="font-bold text-lg sm:text-xl text-[#0F172A] group-hover:text-[#006A4E] transition-colors leading-snug">
                        {item.label}
                      </h3>
                      <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-3 border-t border-[#DCE6E0]">
                    <span
                      className={`text-xs sm:text-sm font-semibold ${
                        isPrimaryFocus
                          ? isStudent
                            ? "text-[#006A4E]"
                            : "text-[#0F172A]"
                          : "text-[#006A4E]"
                      }`}
                    >
                      {item.ctaLabel}
                    </span>
                    <span className="text-[11px] font-medium text-[#64748B] group-hover:text-[#0F172A] transition-colors">
                      সরাসরি খুলুন
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>

          {/* Row 2: 4-Column Compact Supporting Strip */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-4">
            {compactTools.map((item) => {
              const isStudent = item.zone === "student";
              const isActiveSearch = Boolean(item.isSearch && showSearch);

              const cardClasses = `group bg-white border rounded-2xl p-3 sm:p-5 text-left transition-all duration-150 flex flex-col justify-between min-h-[124px] sm:min-h-0 gap-3 touch-manipulation focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#006A4E] cursor-pointer ${
                isActiveSearch
                  ? "border-[#006A4E] bg-[#EEF8F3]/60 ring-2 ring-[#006A4E]/15"
                  : isStudent
                  ? "border-[#DCE6E0] hover:border-[#006A4E] hover:bg-[#F5F9F7]/70"
                  : "border-[#DCE6E0] hover:border-[#0F172A] hover:bg-slate-50/70"
              }`;

              const cardBody = (
                <>
                  <div className="space-y-2.5 w-full min-w-0">
                    <div className="flex flex-wrap xs:flex-nowrap items-center gap-2 sm:gap-2.5 min-w-0">
                      <span
                        aria-hidden="true"
                        className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-[#F5F9F7] border border-[#DCE6E0] flex items-center justify-center text-lg sm:text-xl shrink-0"
                      >
                        {item.icon}
                      </span>
                      <span className="text-[11px] font-semibold text-[#475569] leading-tight min-w-0 break-words">
                        {item.badge}
                      </span>
                    </div>

                    <div className="space-y-1">
                      <h3 className="font-bold text-sm sm:text-base text-[#0F172A] group-hover:text-[#006A4E] transition-colors leading-snug">
                        <span className="sm:hidden">{item.mobileLabel}</span>
                        <span className="hidden sm:inline">{item.label}</span>
                      </h3>
                      <p className="hidden sm:block text-xs text-[#475569] leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>

                  <div className="pt-2 border-t border-[#DCE6E0] w-full text-xs font-semibold text-[#006A4E]">
                    {item.isSearch
                      ? showSearch
                        ? "সার্চ প্যানেল খোলা আছে"
                        : item.ctaLabel
                      : item.ctaLabel}
                  </div>
                </>
              );

              if (item.isSearch) {
                return (
                  <button
                    key={item.id}
                    type="button"
                    aria-expanded={showSearch}
                    aria-controls="inline-smart-search"
                    onClick={() => setShowSearch((prev) => !prev)}
                    className={cardClasses}
                  >
                    {cardBody}
                  </button>
                );
              }

              return (
                <Link key={item.id} href={item.href || "/"} className={cardClasses}>
                  {cardBody}
                </Link>
              );
            })}
          </div>

          {/* 🔍 Collapsible Inline Smart Curriculum Search Panel */}
          {showSearch && (
            <div
              id="inline-smart-search"
              className="bg-white rounded-3xl p-4 sm:p-6 border border-[#CBEADB] shadow-lg space-y-4 animate-in fade-in duration-200"
            >
              <div className="flex items-center justify-between gap-3 pb-3 border-b border-slate-100">
                <div className="flex items-center gap-2">
                  <span className="text-lg" aria-hidden="true">🔍</span>
                  <h3 className="text-sm sm:text-base font-bold text-slate-900">
                    {role === "teacher" ? "স্মার্ট কারিকুলাম ও সহায়িকা সার্চ" : "স্মার্ট পাঠ্যবই ও বিষয় সার্চ"}
                  </h3>
                </div>
                <Button
                  variant="secondary"
                  size="sm"
                  leftIcon={<X className="w-3.5 h-3.5" />}
                  onClick={() => setShowSearch(false)}
                >
                  সার্চ বন্ধ করুন
                </Button>
              </div>

              <GlobalNCTBSearch mode={role} onOpenBook={setReaderBook} />
            </div>
          )}
        </section>
      </main>

      {/* 📖 In-Browser Book Reader Modal */}
      {readerBook && (
        <BookReaderModal
          isOpen={Boolean(readerBook)}
          onClose={() => setReaderBook(null)}
          bookName={readerBook.name}
          classNameTitle={readerBook.classNameTitle}
          classId={readerBook.classId}
          type={readerBook.type}
          subject={readerBook.subject}
          icon={readerBook.icon}
        />
      )}

      {/* 🦶 Semantic Dynamic Footer */}
      <SiteFooter />
    </div>
  );
}
