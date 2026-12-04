"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  BookMarked,
  BookOpen,
  CheckCircle2,
  FileText,
  GraduationCap,
  Monitor,
  Music,
  PenTool,
  Search,
  Volume2,
  X,
} from "lucide-react";
import BookReaderModal from "@/components/BookReaderModal";
import GlobalNCTBSearch from "@/components/GlobalNCTBSearch";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import { Button, SegmentedControl, getButtonClasses } from "@/components/ui";

type UserRole = "student" | "teacher";

interface DirectoryItem {
  id: string;
  href?: string;
  isSearch?: boolean;
  label: string;
  meta: string;
  description: string;
  icon: React.ElementType;
}

const STUDENT_MODULES: DirectoryItem[] = [
  {
    id: "books",
    href: "/books?mode=student",
    label: "পাঠ্যবই লাইব্রেরি",
    meta: "৪৬টি বোর্ড বই",
    description: "প্রাক-প্রাথমিক থেকে ৫ম শ্রেণির সকল সরকারি পাঠ্যবই সরাসরি ব্রাউজারে পড়ো",
    icon: BookOpen,
  },
  {
    id: "bornomala",
    href: "/bornomala",
    label: "বর্ণমালা ল্যাব",
    meta: "বাংলা ও ইংরেজি",
    description: "হাত ঘুরিয়ে বর্ণ লেখা, শুদ্ধ উচ্চারণ ও যুক্তবর্ণ অনুশীলন করো",
    icon: PenTool,
  },
  {
    id: "quiz",
    href: "/quiz",
    label: "অনুশীলন কুইজ",
    meta: "অধ্যায়ভিত্তিক MCQ",
    description: "শ্রেণি ও অধ্যায় বেছে বহুনির্বাচনি প্রশ্নের অনুশীলন ও ব্যাখ্যা দেখো",
    icon: CheckCircle2,
  },
  {
    id: "rhymes",
    href: "/rhymes",
    label: "ছড়া ও গল্প",
    meta: "অডিও আবৃত্তি",
    description: "পাঠ্যবইয়ের ছড়া-কবিতা শুনে শুনে কারাওকে পদ্ধতিতে আবৃত্তি শেখো",
    icon: Music,
  },
  {
    id: "slides-student",
    href: "/slides?mode=student",
    label: "মাল্টিমিডিয়া পাঠ",
    meta: "৯৬টি পাঠ",
    description: "সচিত্র স্লাইড, শুদ্ধ উচ্চারণ, ফ্ল্যাশকার্ড ও অনুশীলন পাতা",
    icon: Monitor,
  },
  {
    id: "student-search",
    isSearch: true,
    label: "পাঠ্যবই অনুসন্ধান",
    meta: "দ্রুত সূচিপত্র",
    description: "যেকোনো শ্রেণির বই, অধ্যায় বা কবিতা লিখে দ্রুত খুঁজে বের করো",
    icon: Search,
  },
];

const TEACHER_MODULES: DirectoryItem[] = [
  {
    id: "exams",
    href: "/exams",
    label: "প্রশ্নপত্র ও ওয়ার্কশিট",
    meta: "এনসিটিবি ২০২৬",
    description: "শ্রেণি ও অধ্যায় নির্বাচন করে A4 প্রশ্নপত্র তৈরি, সম্পাদনা ও প্রিন্ট করুন",
    icon: FileText,
  },
  {
    id: "slides",
    href: "/slides?mode=teacher",
    label: "মাল্টিমিডিয়া স্লাইড",
    meta: "৯৬টি ক্লাসরুম ডেক",
    description: "ডিজিটাল বোর্ডে পাঠ উপস্থাপনার জন্য স্লাইড, অডিও ও শিক্ষক নোট",
    icon: Monitor,
  },
  {
    id: "lesson-planner",
    href: "/lesson-planner",
    label: "দৈনিক পাঠ পরিকল্পনা",
    meta: "৫-ধাপীয় ছক",
    description: "শিখনফল, উপকরণ ও মূল্যায়নসহ সরকারি কাঠামোয় দৈনিক পাঠ পরিকল্পনা",
    icon: BookMarked,
  },
  {
    id: "certificates",
    href: "/certificates",
    label: "প্রত্যয়নপত্র ও সনদ",
    meta: "৫টি ফরম্যাট",
    description: "বিদ্যালয়ের প্রত্যয়নপত্র, ছাড়পত্র ও প্রশংসা সনদ তৈরি ও প্রিন্ট",
    icon: Award,
  },
  {
    id: "books-and-guides",
    href: "/books?mode=teacher",
    label: "পাঠ্যবই ও সহায়িকা",
    meta: "৯২টি বই",
    description: "৪৬টি মূল পাঠ্যবই ও ৪৬টি এনসিটিবি শিক্ষক সহায়িকা এক তালিকায়",
    icon: BookOpen,
  },
  {
    id: "teacher-search",
    isSearch: true,
    label: "কারিকুলাম অনুসন্ধান",
    meta: "দ্রুত সূচিপত্র",
    description: "অধ্যায়, পাঠ বা বিষয়বস্তুর নাম লিখে দ্রুত বই ও পৃষ্ঠা খুঁজুন",
    icon: Search,
  },
];

function StudentProductPreview() {
  return (
    <div className="rounded-2xl border border-[var(--pp-border)] bg-[var(--pp-surface)] p-4 sm:p-5 space-y-4 shadow-[0_1px_2px_rgba(0,0,0,0.05)]">
      {/* Preview Window Header */}
      <div className="flex items-center justify-between gap-2 pb-3 border-b border-[var(--pp-border)]">
        <div className="flex items-center gap-2 text-xs text-[var(--pp-muted)] font-medium">
          <BookOpen className="w-4 h-4 stroke-[1.5] text-[#006A4E]" aria-hidden="true" />
          <span>তৃতীয় শ্রেণি · আমার বাংলা বই ও হাতেখড়ি</span>
        </div>
        <Link
          href="/books?mode=student"
          className="text-xs font-medium text-[var(--pp-on-tint)] hover:underline underline-offset-4 inline-flex items-center gap-1 py-1.5 px-2 -mr-2 rounded-lg"
        >
          <span>বই পড়ুন</span>
          <ArrowRight className="w-3.5 h-3.5 stroke-[1.5]" aria-hidden="true" />
        </Link>
      </div>

      {/* Tactile Warm Paper Book Spread + Letter Slate */}
      <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">
        {/* Book Page Excerpt */}
        <div className="sm:col-span-7 rounded-xl bg-[#FDFBF7] text-[#1F1B16] border border-[#DFD5C5] p-4 space-y-3">
          <div className="flex items-center justify-between text-[11px] text-[#5E554A] border-b border-[#EAE0CE] pb-2">
            <span>পাঠ ৮ · গদ্য</span>
            <span className="tabular-nums">পৃষ্ঠা ৩০</span>
          </div>
          <h3 className="text-base font-semibold text-[#1F1B16]">
            পাখিদের কথা
          </h3>
          <p className="text-xs sm:text-[13px] leading-[1.7] text-[#3D362D]">
            রোজ সকালে পাখির ডাকে আমাদের ঘুম ভাঙে। ওরা আমাদের অনেক উপকার করে। দোয়েল আমাদের জাতীয় পাখি। কালো ও সাদা রঙে সাজানো তার শরীর।
          </p>
          <div className="pt-2 border-t border-[#EAE0CE] flex items-center justify-between text-[11px] text-[#5E554A]">
            <span>অনুশীলনী: ৫টি প্রশ্ন ও শূন্যস্থান</span>
            <span className="font-medium text-[#006A4E]">যুক্তবর্ণ: গ্ব, ত্ত, ন্দ</span>
          </div>
        </div>

        {/* Bornomala Tracing Slate + Practice Queue */}
        <div className="sm:col-span-5 flex flex-col gap-3">
          <Link
            href="/bornomala"
            className="flex-1 rounded-xl bg-[#F7F4EE] text-[#1F1B16] border border-[#DFD5C5] hover:border-[#006A4E] p-4 flex flex-col justify-between transition-colors duration-150"
          >
            <div className="flex items-center justify-between text-[11px] text-[#5E554A]">
              <span>হাতেখড়ি স্লেট</span>
              <Volume2 className="w-3.5 h-3.5 stroke-[1.5] text-[#006A4E]" aria-hidden="true" />
            </div>
            <div className="my-2 flex items-center justify-between gap-3">
              <span className="text-4xl font-semibold text-[#006A4E] leading-none">
                অ
              </span>
              <div className="text-right">
                <p className="text-sm font-semibold text-[#1F1B16]">অজগর</p>
                <p className="text-[11px] text-[#5E554A]">স্বরবর্ণ · ১/১১</p>
              </div>
            </div>
            <div className="h-1.5 w-full rounded-full bg-[#E6DDD0] overflow-hidden">
              <div className="h-full w-2/3 bg-[#006A4E] rounded-full" />
            </div>
          </Link>

          <Link
            href="/quiz"
            className="rounded-xl bg-[#FDFBF7] text-[#1F1B16] border border-[#DFD5C5] hover:border-[#006A4E] px-3.5 py-3 flex items-center justify-between transition-colors duration-150"
          >
            <div>
              <p className="text-xs font-semibold text-[#1F1B16]">অধ্যায়ভিত্তিক কুইজ</p>
              <p className="text-[11px] text-[#5E554A]">১ম থেকে ৫ম শ্রেণি</p>
            </div>
            <ArrowRight className="w-4 h-4 stroke-[1.5] text-[#5E554A]" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </div>
  );
}

function TeacherProductPreview() {
  return (
    <div className="rounded-2xl border border-[var(--pp-border)] bg-[var(--pp-surface)] p-4 sm:p-5 space-y-4 shadow-[0_1px_2px_rgba(0,0,0,0.05)]">
      {/* Preview Window Header */}
      <div className="flex items-center justify-between gap-2 pb-3 border-b border-[var(--pp-border)]">
        <div className="flex items-center gap-2 text-xs text-[var(--pp-muted)] font-medium">
          <FileText className="w-4 h-4 stroke-[1.5] text-[#006A4E]" aria-hidden="true" />
          <span>প্রশ্নপত্র নমুনা · A4 প্রিন্ট ফরম্যাট</span>
        </div>
        <Link
          href="/exams"
          className="text-xs font-medium text-[var(--pp-on-tint)] hover:underline underline-offset-4 inline-flex items-center gap-1 py-1.5 px-2 -mr-2 rounded-lg"
        >
          <span>প্রশ্নপত্র তৈরি করুন</span>
          <ArrowRight className="w-3.5 h-3.5 stroke-[1.5]" aria-hidden="true" />
        </Link>
      </div>

      {/* Miniature A4 Printed Sheet Specimen (kept crisp paper-white across themes) */}
      <div
        data-specimen-sheet="true"
        className="rounded-xl bg-white text-[#111827] border border-black/12 p-4 sm:p-5 space-y-3.5"
      >
        <div className="text-center border-b border-[#111827] pb-2.5 space-y-1">
          <p className="text-sm sm:text-base font-semibold text-[#111827]">
            নারান্দিয়া সরকারি প্রাথমিক বিদ্যালয়
          </p>
          <p className="text-xs text-[#334155] font-medium">
            ১ম প্রান্তিক মূল্যায়ন ২০২৬ · তৃতীয় শ্রেণি · বিষয়: বাংলা
          </p>
          <div className="flex items-center justify-center gap-4 text-[11px] text-[#475569] tabular-nums">
            <span>সময়: ২ ঘণ্টা ৩০ মিনিট</span>
            <span>·</span>
            <span>পূর্ণমান: ৭০</span>
          </div>
        </div>

        {/* Sample Question Block */}
        <div className="space-y-2 text-xs">
          <div className="flex items-center justify-between font-semibold text-[#111827]">
            <span>১. সঠিক উত্তরটি উত্তরপত্রে লেখো</span>
            <span className="tabular-nums text-[#475569]">৫ × ১ = ৫</span>
          </div>
          <p className="text-[#1F2937]">
            (ক) আমাদের জাতীয় পাখির নাম কী?
          </p>
          <div className="grid grid-cols-2 gap-1.5 text-[11px] text-[#334155]">
            <span className="px-2 py-1 rounded border border-slate-200 bg-slate-50/70">ক) ময়না</span>
            <span className="px-2 py-1 rounded border border-[#006A4E]/40 bg-[#EDF6F1] text-[#00563F] font-medium">খ) দোয়েল</span>
            <span className="px-2 py-1 rounded border border-slate-200 bg-slate-50/70">গ) শালিক</span>
            <span className="px-2 py-1 rounded border border-slate-200 bg-slate-50/70">ঘ) বুলবুলি</span>
          </div>
        </div>

        {/* Sample Matching Row Footer */}
        <div className="pt-2 border-t border-slate-200 flex items-center justify-between text-[11px] text-[#475569]">
          <span>অন্তর্ভুক্ত: শূন্যস্থান, মিলকরণ, প্রশ্নোত্তর, অনুচ্ছেদ</span>
          <span className="font-medium text-[#006A4E]">উত্তরমালাসহ প্রিন্ট</span>
        </div>
      </div>
    </div>
  );
}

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

  const [readerBook, setReaderBook] = useState<{
    name: string;
    classId: string;
    classNameTitle: string;
    type: "textbook" | "teachers_guide";
    subject: string;
    icon: string;
  } | null>(null);

  const activeModules = role === "student" ? STUDENT_MODULES : TEACHER_MODULES;

  const handleRoleChange = (nextRole: UserRole) => {
    setRole(nextRole);
    setShowSearch(false);
    try {
      window.localStorage.setItem("pp_user_role", nextRole);
    } catch {}
  };

  return (
    <div className="min-h-screen flex flex-col bg-[var(--background)] text-[var(--pp-text)] antialiased selection:bg-[#C8E2D5]">
      <SiteHeader showBackLink={false} />

      <main id="main-content" className="flex-1 w-full">
        {/* Asymmetric Split Hero */}
        <section
          aria-labelledby="hero-heading"
          className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 pt-10 pb-12 sm:pt-14 sm:pb-16 lg:pt-16 lg:pb-20"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left: Editorial Statement & Primary Actions */}
            <div className="lg:col-span-6 space-y-6 pp-enter">
              <div className="space-y-4">
                <p className="text-xs sm:text-[13px] font-medium text-[var(--pp-muted)]">
                  এনসিটিবি ২০২৬ শিক্ষাক্রম · প্রাক-প্রাথমিক থেকে ৫ম শ্রেণি
                </p>

                <h1
                  id="hero-heading"
                  className="text-3xl sm:text-4xl lg:text-[44px] font-medium text-[var(--pp-text)] leading-[1.2]"
                >
                  {role === "student" ? (
                    <>
                      পাঠ্যবই, বর্ণমালা ও অনুশীলনের{" "}
                      <span className="text-[var(--pp-on-tint)] font-semibold">সহজ ঘর</span>
                    </>
                  ) : (
                    <>
                      প্রাথমিক শিক্ষকদের{" "}
                      <span className="text-[var(--pp-on-tint)] font-semibold">
                        প্রশ্নপত্র ও শ্রেণি পাঠ-সহায়িকা
                      </span>
                    </>
                  )}
                </h1>

                <p className="text-sm sm:text-base text-[var(--pp-muted)] max-w-[34rem] leading-[1.7]">
                  {role === "student"
                    ? "প্রাক-প্রাথমিক থেকে ৫ম শ্রেণির ৪৬টি সরকারি বোর্ড বই পড়া, বর্ণমালা অনুশীলন, ছড়া আবৃত্তি এবং অধ্যায়ভিত্তিক কুইজ এক ঠিকানায়।"
                    : "৯২টি সরকারি বই ও শিক্ষক সহায়িকা, ১-ক্লিকে এনসিটিবি কাঠামোর A4 প্রশ্নপত্র তৈরি, শ্রেণিকক্ষ স্লাইড, পাঠ পরিকল্পনা এবং প্রত্যয়নপত্র।"}
                </p>
              </div>

              {/* Role Switcher */}
              <div className="space-y-4 pt-1">
                <SegmentedControl<UserRole>
                  ariaLabel="ব্যবহারকারীর ভূমিকা নির্বাচন"
                  roleMode="radiogroup"
                  size="md"
                  value={role}
                  onChange={handleRoleChange}
                  options={[
                    {
                      value: "student",
                      label: "শিক্ষার্থী মোড",
                      shortLabel: "শিক্ষার্থী",
                      icon: <BookOpen className="w-4 h-4 stroke-[1.5]" />,
                    },
                    {
                      value: "teacher",
                      label: "শিক্ষক স্টুডিও",
                      shortLabel: "শিক্ষক",
                      icon: <GraduationCap className="w-4 h-4 stroke-[1.5]" />,
                    },
                  ]}
                />

                {/* Single Primary + Single Secondary Action */}
                <div className="flex flex-wrap items-center gap-3">
                  <Link
                    href={role === "student" ? "/books?mode=student" : "/exams"}
                    className={getButtonClasses({
                      variant: "primary",
                      size: "md",
                      className: "gap-2",
                    })}
                  >
                    <span>
                      {role === "student" ? "পাঠ্যবই খুলুন" : "প্রশ্নপত্র তৈরি করুন"}
                    </span>
                    <ArrowRight className="w-4 h-4 stroke-[1.5]" aria-hidden="true" />
                  </Link>

                  <Link
                    href={role === "student" ? "/bornomala" : "/books?mode=teacher"}
                    className={getButtonClasses({
                      variant: "secondary",
                      size: "md",
                    })}
                  >
                    <span>
                      {role === "student" ? "বর্ণমালা ল্যাব" : "পাঠ্যবই ও সহায়িকা"}
                    </span>
                  </Link>
                </div>
              </div>
            </div>

            {/* Right: Coded Real Product Preview */}
            <div className="lg:col-span-6 pp-enter" style={{ animationDelay: "60ms" }}>
              {role === "student" ? <StudentProductPreview /> : <TeacherProductPreview />}
            </div>
          </div>
        </section>

        {/* Quiet Structured Workbench Directory */}
        <section
          aria-labelledby="directory-heading"
          className="border-t border-[var(--pp-border)] bg-[var(--pp-surface)]/50"
        >
          <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-10 sm:py-12 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h2
                  id="directory-heading"
                  className="text-lg sm:text-xl font-semibold text-[var(--pp-text)]"
                >
                  {role === "student" ? "শিক্ষার্থীর শেখার অংশ" : "শিক্ষক কর্মশালার টুলসমূহ"}
                </h2>
                <p className="text-xs sm:text-sm text-[var(--pp-muted)] mt-0.5">
                  {role === "student"
                    ? "পাঠ্যবই, বর্ণমালা অনুশীলন, কুইজ ও ছড়া কর্নারে সরাসরি প্রবেশ করো"
                    : "প্রশ্নপত্র, স্লাইড, দৈনিক পাঠ পরিকল্পনা ও সহায়িকা ব্যবহার করুন"}
                </p>
              </div>

              <Button
                variant={showSearch ? "tonal" : "secondary"}
                size="sm"
                leftIcon={showSearch ? <X className="w-4 h-4 stroke-[1.5]" /> : <Search className="w-4 h-4 stroke-[1.5]" />}
                onClick={() => setShowSearch((prev) => !prev)}
                aria-expanded={showSearch}
                aria-controls="inline-smart-search"
              >
                {showSearch ? "অনুসন্ধান বন্ধ করুন" : "বই বা অধ্যায় খুঁজুন"}
              </Button>
            </div>

            {/* Collapsible Inline Search Panel */}
            {showSearch && (
              <div id="inline-smart-search" className="pp-enter">
                <GlobalNCTBSearch
                  mode={role}
                  onOpenBook={setReaderBook}
                  onClose={() => setShowSearch(false)}
                />
              </div>
            )}

            {/* Symmetric 3x2 Module Directory (6 Student & 6 Teacher Modules) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
              {activeModules.map((item) => {
                const Icon = item.icon;
                const isActiveSearch = Boolean(item.isSearch && showSearch);

                const itemClasses = `group rounded-xl border p-4 text-left transition-colors duration-150 flex flex-col justify-between gap-3 cursor-pointer touch-manipulation focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#006A4E] ${
                  isActiveSearch
                    ? "bg-[var(--pp-tint-50)] border-[#006A4E]"
                    : "bg-[var(--pp-surface)] border-[var(--pp-border)] hover:border-[var(--pp-border-strong)] hover:bg-[var(--pp-surface-hover)]"
                }`;

                const itemContent = (
                  <>
                    <div className="flex items-start justify-between gap-3">
                      <span
                        aria-hidden="true"
                        className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 transition-colors duration-150 ${
                          isActiveSearch
                            ? "bg-[#006A4E] text-white"
                            : "bg-[var(--pp-surface-pressed)] text-[var(--pp-muted)] group-hover:text-[var(--pp-on-tint)]"
                        }`}
                      >
                        <Icon className="w-4 h-4 stroke-[1.5]" />
                      </span>
                      <span className="text-xs font-medium text-[var(--pp-muted)] tabular-nums">
                        {item.meta}
                      </span>
                    </div>

                    <div className="space-y-1">
                      <div className="flex items-center justify-between gap-2">
                        <h3 className="text-[15px] font-semibold text-[var(--pp-text)] group-hover:text-[var(--pp-on-tint)] transition-colors duration-150">
                          {item.label}
                        </h3>
                        <ArrowRight
                          className="w-4 h-4 stroke-[1.5] text-[var(--pp-subtle)] group-hover:text-[var(--pp-on-tint)] shrink-0"
                          aria-hidden="true"
                        />
                      </div>
                      <p className="text-xs text-[var(--pp-muted)] leading-relaxed">
                        {item.description}
                      </p>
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
                      className={itemClasses}
                    >
                      {itemContent}
                    </button>
                  );
                }

                return (
                  <Link key={item.id} href={item.href || "/"} className={itemClasses}>
                    {itemContent}
                  </Link>
                );
              })}
            </div>
          </div>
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
