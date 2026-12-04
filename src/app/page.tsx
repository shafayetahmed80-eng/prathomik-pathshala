"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { GraduationCap, Sparkles, X, ArrowRight } from "lucide-react";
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
  zone: UserRole;
}

const STUDENT_FEATURES: FeatureCardItem[] = [
  {
    id: "books",
    href: "/books?mode=student",
    label: "পাঠ্যবই লাইব্রেরি",
    mobileLabel: "পাঠ্যবই",
    icon: "📚",
    badge: "৪৬টি বোর্ড বই",
    description: "প্রাক-প্রাথমিক থেকে ৫ম শ্রেণির সকল সরকারি পাঠ্যবই ব্রাউজারে পড়ো",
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
    zone: "student",
  },
  {
    id: "slides-student",
    href: "/slides?mode=student",
    label: "মাল্টিমিডিয়া পাঠ ও রিভিশন",
    mobileLabel: "স্লাইড পাঠ",
    icon: "📽️",
    badge: "১১৯টি ইন্টারেক্টিভ পাঠ",
    description: "সচিত্র মাল্টিমিডিয়া স্লাইড, শুদ্ধ উচ্চারণ, ফ্ল্যাশকার্ড ও কুইজে নিজে নিজে অনুশীলন",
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
    badge: "NCTB ২০২৬ ব্লুপ্রিন্ট",
    description: "১-ক্লিকে সরকারি কাঠামোর প্রশ্নপত্র ও ওয়ার্কশিট তৈরি, সম্পাদনা ও A4 প্রিন্ট",
    zone: "teacher",
  },
  {
    id: "slides",
    href: "/slides?mode=teacher",
    label: "মাল্টিমিডিয়া স্লাইড হাব",
    mobileLabel: "স্লাইড হাব",
    icon: "📽️",
    badge: "১১৯টি ক্লাসরুম ডেক",
    description: "ডিজিটাল বোর্ড স্লাইড, অ্যানিমেশন, টিম স্কোরবোর্ড ও শিক্ষক নোট",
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

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-sky-50 via-white to-amber-50/40 text-slate-900 antialiased selection:bg-emerald-200">
      {/* 🌟 Universal Responsive Site Header with Mobile Navigation Drawer */}
      <SiteHeader showBackLink={false} />

      {/* 🚀 Semantic Main Landmark */}
      <main id="main-content" className="flex-1 w-full flex flex-col items-center">
        {/* 🌟 Compact Inspiring Hero Section */}
        <section
          aria-labelledby="hero-heading"
          className="relative overflow-hidden pt-6 sm:pt-10 pb-6 sm:pb-8 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full text-center"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#EEF8F3] border border-[#CBEADB] text-[#00563F] text-[11px] sm:text-xs font-semibold mb-4 max-w-xl mx-auto leading-normal">
            <Sparkles className="w-3.5 h-3.5 text-[#006A4E] shrink-0" aria-hidden="true" />
            <span className="pt-[1px]">জাতীয় শিক্ষাক্রম ও পাঠ্যপুস্তক বোর্ড (NCTB) ২০২৬ ডিজিটাল কারিকুলাম</span>
          </div>

          <h1
            id="hero-heading"
            className="text-2xl sm:text-4xl lg:text-5xl font-bold text-slate-900 leading-snug sm:leading-tight max-w-4xl mx-auto tracking-tight"
          >
            {role === "student" ? (
              <>
                প্রাথমিকের শিশুদের জন্য{" "}
                <span className="text-[#006A4E]">আনন্দময় ও স্মার্ট</span>{" "}
                শেখার ঠিকানা
              </>
            ) : (
              <>
                প্রাথমিক শিক্ষকদের জন্য{" "}
                <span className="text-[#006A4E]">আধুনিক এআই টুলস ও ক্লাসরুম</span>{" "}
                সহায়িকা
              </>
            )}
          </h1>

          <p className="mt-3 text-xs sm:text-sm lg:text-base text-slate-600 max-w-2xl mx-auto leading-relaxed px-2">
            {role === "student"
              ? "প্রাক-প্রাথমিক থেকে ৫ম শ্রেণি পর্যন্ত সকল পাঠ্যবই, বর্ণমালা লেখার ক্যানভাস, আনন্দ কুইজ ও ছড়া শোনার উন্মুক্ত প্ল্যাটফর্ম।"
              : "প্রশ্নপত্র তৈরি, ক্লাসরুম প্রেজেন্টেশন স্লাইড, এআই লেসন প্ল্যানার ও ৯২টি অফিশিয়াল শিক্ষক সহায়িকা এক ছাদের নিচে।"}
          </p>

          {/* Quick Metrics Bar */}
          <div className="mt-4 sm:mt-5 flex items-center justify-center gap-2 sm:gap-4 flex-wrap text-[11px] sm:text-xs font-semibold text-slate-600">
            <span className="px-3 py-1 rounded-full bg-white border border-slate-200 shadow-2xs">
              {role === "student" ? "📚 ৪৬টি সরকারি পাঠ্যবই" : "📚 ৯২টি সরকারি বই ও সহায়িকা"}
            </span>
            <span className="px-3 py-1 rounded-full bg-white border border-slate-200 shadow-2xs">
              📽️ ক্লাসরুম মাল্টিমিডিয়া স্লাইড
            </span>
            <span className="px-3 py-1 rounded-full bg-white border border-slate-200 shadow-2xs">
              📝 ১-ক্লিক প্রশ্নপত্র জেনারেটর
            </span>
          </div>

          {/* 🎛️ Primary Role Switcher (Student / Teacher Soft-Solid Segmented Control) */}
          <div className="mt-5 sm:mt-6 flex justify-center">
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
          </div>
        </section>

        {/* ⚡ Role-Based Platform Feature Launchpad Grid */}
        <section
          aria-labelledby="quick-launch-heading"
          className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 pb-12 pt-2 space-y-6"
        >
          <header className="text-center space-y-2">
            <div
              className={`inline-flex items-center gap-2 px-3.5 py-1 rounded-full border text-xs font-semibold ${
                role === "student"
                  ? "bg-[#EEF8F3] border-[#CBEADB] text-[#00563F]"
                  : "bg-slate-100 border-slate-200 text-slate-800"
              }`}
            >
              <span>
                {role === "student"
                  ? "🎈 শিক্ষার্থী মোড • ৬টি ইন্টারঅ্যাক্টিভ লার্নিং ফিচার"
                  : "👩‍🏫 শিক্ষক স্টুডিও • ৬টি প্রফেশনাল ক্লাসরুম ও এআই টুল"}
              </span>
            </div>

            <h2 id="quick-launch-heading" className="text-2xl sm:text-3xl font-bold text-slate-900">
              প্ল্যাটফর্মের সকল ফিচার এক নজরে
            </h2>

            <p className="text-xs sm:text-sm text-slate-600 max-w-2xl mx-auto leading-relaxed">
              {role === "student"
                ? "যেকোনো ফিচার কার্ডে ক্লিক করে সরাসরি পাঠ্যবই পড়া, বর্ণমালা অনুশীলন, মাল্টিমিডিয়া পাঠ, কুইজ বা ছড়া শোনা শুরু করো"
                : "যেকোনো টুলে ক্লিক করে সরাসরি প্রশ্নপত্র তৈরি, ক্লাসরুম স্লাইড, লেসন প্ল্যান, প্রত্যয়নপত্র বা শিক্ষক সহায়িকায় প্রবেশ করুন"}
            </p>
          </header>

          <div className="grid grid-cols-3 sm:grid-cols-2 lg:grid-cols-3 gap-2.5 sm:gap-4">
            {activeFeatures.map((item) => {
              const isStudent = item.zone === "student";
              const isActiveSearch = Boolean(item.isSearch && showSearch);

              const cardClasses = `group bg-white border rounded-[16px] sm:rounded-2xl p-3 sm:p-5 text-center sm:text-left transition-all duration-200 flex flex-col items-center sm:items-stretch justify-between min-h-[110px] sm:min-h-0 gap-1.5 sm:gap-4 shadow-2xs hover:shadow-md active:scale-[0.98] touch-manipulation focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#006A4E] cursor-pointer ${
                isActiveSearch
                  ? "border-[#006A4E] bg-[#EEF8F3]/60 ring-2 ring-[#006A4E]/15"
                  : isStudent
                  ? "border-[#D5DCE4] hover:border-[#006A4E] hover:bg-[#EEF8F3]/35"
                  : "border-[#D5DCE4] hover:border-[#0F172A] hover:bg-slate-50/70"
              }`;

              const cardBody = (
                <>
                  <div className="flex items-center sm:items-start justify-center sm:justify-between gap-2.5 w-full">
                    <span
                      aria-hidden="true"
                      className={`w-12 h-12 rounded-[14px] flex items-center justify-center text-2xl shrink-0 transition-transform duration-200 group-hover:-translate-y-0.5 ${
                        isStudent
                          ? "bg-[#EEF8F3] border border-[#CBEADB]"
                          : "bg-slate-100 border border-slate-200/80"
                      }`}
                    >
                      {item.icon}
                    </span>
                    <span
                      className={`hidden sm:inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-semibold border ${
                        isStudent
                          ? "bg-[#EEF8F3] border-[#CBEADB] text-[#00563F]"
                          : "bg-slate-100 border-slate-200 text-slate-700"
                      }`}
                    >
                      {item.badge}
                    </span>
                  </div>

                  <div className="space-y-1.5 flex-1 flex flex-col justify-center sm:block w-full">
                    <h3 className="font-semibold sm:font-bold text-xs sm:text-base text-slate-900 group-hover:text-[#00563F] transition-colors leading-tight sm:leading-snug line-clamp-1 sm:line-clamp-none mt-1 sm:mt-0">
                      <span className="sm:hidden">{item.mobileLabel}</span>
                      <span className="hidden sm:inline">{item.label}</span>
                    </h3>
                    <p className="hidden sm:block text-xs text-slate-600 leading-relaxed">
                      {item.description}
                    </p>
                  </div>

                  <div className="hidden sm:flex items-center justify-between pt-2 border-t border-slate-100 w-full text-xs font-semibold text-[#006A4E]">
                    <span>
                      {item.isSearch
                        ? showSearch
                          ? "সার্চ প্যানেল খোলা আছে"
                          : "এখানেই খুঁজুন"
                        : "প্রবেশ করুন"}
                    </span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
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
