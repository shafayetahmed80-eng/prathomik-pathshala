"use client";

import { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Menu,
  X,
  ArrowLeft,
  Home,
  BookOpen,
  PenTool,
  Monitor,
  FileText,
  Award,
  BookMarked,
  CheckCircle2,
  Music,
  ChevronRight,
} from "lucide-react";
import BrandHomeLink from "@/components/BrandHomeLink";
import InstallAppButton from "@/components/InstallAppButton";
import { Button, IconButton, getButtonClasses } from "@/components/ui";

export interface NavItem {
  href: string;
  label: string;
  shortLabel: string;
  lucideIcon: React.ElementType;
  category: "student" | "teacher";
  description: string;
}

export const MAIN_NAV_ITEMS: NavItem[] = [
  {
    href: "/books",
    label: "পাঠ্যবই",
    shortLabel: "পাঠ্যবই",
    lucideIcon: BookOpen,
    category: "student",
    description: "প্রাক-প্রাথমিক থেকে ৫ম শ্রেণির সকল সরকারি বোর্ড বই ও শিক্ষক সহায়িকা",
  },
  {
    href: "/bornomala",
    label: "বর্ণমালা",
    shortLabel: "বর্ণমালা",
    lucideIcon: PenTool,
    category: "student",
    description: "বাংলা ও ইংরেজি বর্ণ লেখা, উচ্চারণ অনুশীলন ও যুক্তবর্ণ চর্চা",
  },
  {
    href: "/quiz",
    label: "কুইজ",
    shortLabel: "কুইজ",
    lucideIcon: CheckCircle2,
    category: "student",
    description: "শ্রেণি ও অধ্যায়ভিত্তিক MCQ অনুশীলন এবং তাৎক্ষণিক ব্যাখ্যা",
  },
  {
    href: "/rhymes",
    label: "ছড়া ও গল্প",
    shortLabel: "ছড়া ও গল্প",
    lucideIcon: Music,
    category: "student",
    description: "পাঠ্যবইয়ের ছড়া-কবিতার অডিও আবৃত্তি ও গল্প শোনার কর্নার",
  },
  {
    href: "/exams",
    label: "প্রশ্নপত্র",
    shortLabel: "প্রশ্নপত্র",
    lucideIcon: FileText,
    category: "teacher",
    description: "এনসিটিবি ২০২৬ কাঠামো অনুযায়ী A4 প্রশ্নপত্র ও ওয়ার্কশিট তৈরি",
  },
  {
    href: "/slides",
    label: "স্লাইড",
    shortLabel: "স্লাইড",
    lucideIcon: Monitor,
    category: "teacher",
    description: "শ্রেণিকক্ষের পাঠ উপস্থাপনার জন্য মাল্টিমিডিয়া স্লাইড ও বোর্ড টুলস",
  },
  {
    href: "/lesson-planner",
    label: "পাঠ পরিকল্পনা",
    shortLabel: "পরিকল্পনা",
    lucideIcon: BookMarked,
    category: "teacher",
    description: "শিখনফল, উপকরণ ও মূল্যায়নসহ দৈনিক পাঠ পরিকল্পনা তৈরি",
  },
  {
    href: "/certificates",
    label: "প্রত্যয়নপত্র",
    shortLabel: "প্রত্যয়নপত্র",
    lucideIcon: Award,
    category: "teacher",
    description: "৫টি সরকারি ফরম্যাটে প্রত্যয়নপত্র, ছাড়পত্র ও সনদপত্র মুদ্রণ",
  },
];

interface SiteHeaderProps {
  /** Optional title of current subpage */
  pageTitle?: string;
  /** Optional subtitle or badge */
  pageSubtitle?: string;
  /** Optional extra elements on the right */
  rightActions?: React.ReactNode;
  /** Whether to show 'হোমে ফিরুন' back link (defaults to true if pathname !== '/') */
  showBackLink?: boolean;
}

export default function SiteHeader({
  pageTitle,
  pageSubtitle,
  rightActions,
  showBackLink,
}: SiteHeaderProps) {
  const pathname = usePathname();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    queueMicrotask(() => {
      setMounted(true);
    });
  }, []);

  const isHomePage = pathname === "/";
  const shouldShowBack = showBackLink !== undefined ? showBackLink : !isHomePage;

  // Prevent background body scroll when mobile drawer is open
  useEffect(() => {
    if (drawerOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [drawerOpen]);

  // Close drawer on escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && drawerOpen) {
        setDrawerOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [drawerOpen]);

  return (
    <>
      <header data-site-header="true" className="sticky top-0 z-40 bg-[var(--pp-surface)] border-b border-[var(--pp-border)] print:hidden w-full max-w-full overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4 w-full max-w-full">
        {/* Left Section: Brand & Optional Subpage Title / Back Button */}
        <div className="flex items-center gap-3 min-w-0">
          {shouldShowBack ? (
            <div className="flex items-center gap-3 min-w-0">
              <Link
                href="/"
                className={getButtonClasses({
                  variant: "secondary",
                  size: "sm",
                  className: "shrink-0 px-2.5",
                })}
                title="হোম পেজে ফিরে যান"
                aria-label="হোম পেজে ফিরে যান"
              >
                <ArrowLeft className="w-4 h-4 stroke-[1.5]" aria-hidden="true" />
                <span className="hidden sm:inline xl:hidden">হোম</span>
              </Link>
              <div className="h-5 w-px bg-[var(--pp-border)] hidden sm:block shrink-0" />
              {pageTitle ? (
                <div className="min-w-0">
                  <h1 className="text-sm sm:text-[15px] font-semibold text-[var(--pp-text)] leading-tight truncate">
                    {pageTitle}
                  </h1>
                  {pageSubtitle && (
                    <p className="text-xs text-[var(--pp-muted)] hidden sm:block truncate mt-0.5">
                      {pageSubtitle}
                    </p>
                  )}
                </div>
              ) : (
                <BrandHomeLink variant="compact" />
              )}
            </div>
          ) : (
            <BrandHomeLink variant="header" />
          )}
        </div>

        {/* Center / Desktop Navigation Links (Visible on >= 1280px) */}
        <nav
          aria-label="প্রধান লিঙ্কসমূহ"
          className="hidden xl:flex items-center gap-1 text-[13px] font-medium shrink-0"
        >
          {MAIN_NAV_ITEMS.map((item) => {
            const isActive = pathname === item.href;
            const Icon = item.lucideIcon;
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive ? "page" : undefined}
                className={`px-2.5 h-9 rounded-lg transition-colors duration-150 inline-flex items-center gap-1.5 whitespace-nowrap touch-manipulation focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#006A4E] ${
                  isActive
                    ? "bg-[var(--pp-tint-50)] text-[var(--pp-on-tint)] font-semibold"
                    : "text-[var(--pp-muted)] hover:bg-[var(--pp-surface-pressed)] hover:text-[var(--pp-text)]"
                }`}
              >
                <Icon
                  className={`w-4 h-4 stroke-[1.5] shrink-0 ${
                    isActive ? "text-[var(--pp-on-tint)]" : "text-[var(--pp-subtle)]"
                  }`}
                  aria-hidden="true"
                />
                <span>{item.shortLabel}</span>
              </Link>
            );
          })}
        </nav>

        {/* Right Section: Custom Actions, Install Button & Mobile Hamburger Toggle */}
        <div className="flex items-center gap-2 shrink-0">
          {rightActions}
          <InstallAppButton variant="compact" />

          {/* Mobile & Tablet Hamburger Button */}
          <div className="xl:hidden">
            <IconButton
              icon={<Menu className="w-5 h-5 stroke-[1.5]" />}
              ariaLabel="প্রধান নেভিগেশন মেনু খুলুন"
              showTooltip={false}
              variant="secondary"
              size="md"
              onClick={() => setDrawerOpen(true)}
              aria-expanded={drawerOpen}
              title="সকল মডিউল দেখুন"
            />
          </div>
        </div>
      </div>
    </header>

    {/* SLIDE-OVER MOBILE & TABLET NAVIGATION DRAWER */}
    {mounted && drawerOpen && typeof document !== "undefined" && createPortal(
      <div
        role="dialog"
        aria-modal="true"
        aria-label="প্রধান নেভিগেশন মেনু"
        className="fixed inset-0 z-50 flex justify-end bg-black/40 animate-fade-in"
        onClick={(e) => {
          if (e.target === e.currentTarget) setDrawerOpen(false);
        }}
      >
          <div className="w-full max-w-sm sm:max-w-md h-full bg-[var(--pp-surface)] shadow-lg flex flex-col border-l border-[var(--pp-border)] animate-slide-left overflow-hidden">
            {/* Drawer Top Header */}
            <div className="px-5 py-4 border-b border-[var(--pp-border)] flex items-center justify-between bg-[var(--background)]">
              <BrandHomeLink variant="compact" />

              <IconButton
                icon={<X className="w-5 h-5 stroke-[1.5]" />}
                ariaLabel="মেনু বন্ধ করুন"
                showTooltip={false}
                variant="ghost"
                size="md"
                onClick={() => setDrawerOpen(false)}
              />
            </div>

            {/* Quick Home Jump */}
            <div className="p-4 border-b border-[var(--pp-border)]">
              <Link
                href="/"
                onClick={() => setDrawerOpen(false)}
                className={`flex items-center justify-between px-3 h-11 rounded-lg transition-colors duration-150 touch-manipulation ${
                  isHomePage
                    ? "bg-[var(--pp-tint-50)] text-[var(--pp-on-tint)] font-semibold"
                    : "hover:bg-[var(--pp-surface-pressed)] text-[var(--pp-text)] font-medium"
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <Home
                    className={`w-4 h-4 stroke-[1.5] ${
                      isHomePage ? "text-[var(--pp-on-tint)]" : "text-[var(--pp-muted)]"
                    }`}
                    aria-hidden="true"
                  />
                  <span className="text-sm">হোম পেজে যান</span>
                </div>
                <ChevronRight className="w-4 h-4 stroke-[1.5] text-[var(--pp-subtle)]" aria-hidden="true" />
              </Link>
            </div>

            {/* Drawer Navigation List */}
            <div className="flex-1 overflow-y-auto p-4 space-y-6">
              {/* Student Section */}
              <div className="space-y-2">
                <span className="text-xs font-medium text-[var(--pp-muted)] block px-2">
                  শিক্ষার্থী কর্নার
                </span>
                <div className="grid grid-cols-1 gap-1.5">
                  {MAIN_NAV_ITEMS.filter((i) => i.category === "student").map((item) => {
                    const isActive = pathname === item.href;
                    const Icon = item.lucideIcon;
                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={() => setDrawerOpen(false)}
                        className={`px-3 py-2 min-h-[44px] rounded-xl flex items-center justify-between transition-colors duration-150 border touch-manipulation cursor-pointer ${
                          isActive
                            ? "bg-[var(--pp-tint-50)] border-[#006A4E]/35 text-[var(--pp-on-tint)] font-semibold"
                            : "bg-[var(--pp-surface)] hover:bg-[var(--pp-surface-hover)] border-[var(--pp-border)] font-medium text-[var(--pp-text)]"
                        }`}
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <span
                            aria-hidden="true"
                            className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
                              isActive
                                ? "bg-[#006A4E] text-white"
                                : "bg-[var(--pp-surface-pressed)] text-[var(--pp-muted)]"
                            }`}
                          >
                            <Icon className="w-4 h-4 stroke-[1.5]" />
                          </span>
                          <div className="min-w-0">
                            <span className="text-sm block truncate">{item.label}</span>
                            <p className="text-xs text-[var(--pp-muted)] font-normal truncate">
                              {item.description}
                            </p>
                          </div>
                        </div>
                        <ChevronRight className="w-4 h-4 stroke-[1.5] text-[var(--pp-subtle)] shrink-0 ml-2" aria-hidden="true" />
                      </Link>
                    );
                  })}
                </div>
              </div>

              {/* Teacher Studio Section */}
              <div className="space-y-2">
                <span className="text-xs font-medium text-[var(--pp-muted)] block px-2">
                  শিক্ষক কর্মশালা
                </span>
                <div className="grid grid-cols-1 gap-1.5">
                  {MAIN_NAV_ITEMS.filter((i) => i.category === "teacher").map((item) => {
                    const isActive = pathname === item.href;
                    const Icon = item.lucideIcon;
                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={() => setDrawerOpen(false)}
                        className={`px-3 py-2 min-h-[44px] rounded-xl flex items-center justify-between transition-colors duration-150 border touch-manipulation cursor-pointer ${
                          isActive
                            ? "bg-[var(--pp-tint-50)] border-[#006A4E]/35 text-[var(--pp-on-tint)] font-semibold"
                            : "bg-[var(--pp-surface)] hover:bg-[var(--pp-surface-hover)] border-[var(--pp-border)] font-medium text-[var(--pp-text)]"
                        }`}
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <span
                            aria-hidden="true"
                            className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
                              isActive
                                ? "bg-[#006A4E] text-white"
                                : "bg-[var(--pp-surface-pressed)] text-[var(--pp-muted)]"
                            }`}
                          >
                            <Icon className="w-4 h-4 stroke-[1.5]" />
                          </span>
                          <div className="min-w-0">
                            <span className="text-sm block truncate">{item.label}</span>
                            <p className="text-xs text-[var(--pp-muted)] font-normal truncate">
                              {item.description}
                            </p>
                          </div>
                        </div>
                        <ChevronRight className="w-4 h-4 stroke-[1.5] text-[var(--pp-subtle)] shrink-0 ml-2" aria-hidden="true" />
                      </Link>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Drawer Bottom Footer */}
            <div className="p-4 border-t border-[var(--pp-border)] bg-[var(--background)] flex flex-col sm:flex-row items-center justify-between gap-2.5">
              <InstallAppButton variant="footer" className="w-full justify-center h-11 text-sm" />
              <Button
                variant="ghost"
                size="md"
                onClick={() => setDrawerOpen(false)}
                className="w-full sm:w-auto"
              >
                <span>বন্ধ করুন</span>
              </Button>
            </div>
          </div>
        </div>,
        document.body
      )}
    </>
  );
}
