"use client";

import { useEffect, useState } from "react";
import MultimediaSlideDeck from "@/components/MultimediaSlideDeck";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import { SegmentedControl } from "@/components/ui";

export default function SlidesPage() {
  const [slidesMode, setSlidesMode] = useState<"student" | "teacher">("teacher");

  useEffect(() => {
    if (typeof window === "undefined") return;
    const params = new URLSearchParams(window.location.search);
    const modeParam = params.get("mode");
    let savedRole: string | null = null;
    try {
      savedRole = window.localStorage.getItem("pp_user_role");
    } catch {}

    const resolvedMode: "student" | "teacher" =
      modeParam === "student"
        ? "student"
        : modeParam === "teacher"
          ? "teacher"
          : savedRole === "student"
            ? "student"
            : "teacher";

    queueMicrotask(() => {
      setSlidesMode(resolvedMode);
    });
  }, []);

  const handleModeChange = (nextMode: "student" | "teacher") => {
    setSlidesMode(nextMode);
    try {
      window.localStorage.setItem("pp_user_role", nextMode);
      const url = new URL(window.location.href);
      url.searchParams.set("mode", nextMode);
      window.history.replaceState(null, "", `${url.pathname}?${url.searchParams.toString()}`);
    } catch {}
  };

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-[#F4FBF7] via-white to-[#F2F8FE] text-slate-900 w-full overflow-x-clip">
      <SiteHeader
        pageTitle={
          slidesMode === "student"
            ? "মাল্টিমিডিয়া স্লাইড হাব • শিক্ষার্থী রিভিশন"
            : "মাল্টিমিডিয়া স্লাইড হাব • ক্লাসরুম মোড"
        }
        pageSubtitle={
          slidesMode === "student"
            ? "সচিত্র পাঠ, উচ্চারণ অনুশীলন, ফ্ল্যাশকার্ড ও আনন্দ কুইজ"
            : "ডিজিটাল প্রেজেন্টেশন ও ইন্টারেক্টিভ পাঠদান"
        }
        rightActions={
          <SegmentedControl
            value={slidesMode}
            onChange={handleModeChange}
            ariaLabel="স্লাইডহাব ব্যবহার মোড নির্বাচন"
            roleMode="radiogroup"
            size="sm"
            options={[
              { value: "student", label: "🎒 শিক্ষার্থী", shortLabel: "🎒" },
              { value: "teacher", label: "👩‍🏫 শিক্ষক", shortLabel: "👩‍🏫" },
            ]}
          />
        }
      />

      <main className="flex-1 max-w-7xl mx-auto w-full min-w-0 overflow-x-clip px-2 sm:px-4 lg:px-6 py-2 sm:py-3">
        <MultimediaSlideDeck mode={slidesMode} />
      </main>

      <SiteFooter />
    </div>
  );
}
