"use client";

import ExamWorksheetGenerator from "@/components/ExamWorksheetGenerator";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";

export default function ExamsPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[var(--background)] text-[var(--pp-text)] w-full overflow-x-clip">
      <SiteHeader
        pageTitle="প্রশ্নপত্র ও ওয়ার্কশিট স্টুডিও"
        pageSubtitle="এনসিটিবি ২০২৬ শিক্ষাক্রম অনুযায়ী প্রশ্নপত্র তৈরি ও প্রিন্ট"
      />

      <main className="flex-1 max-w-7xl mx-auto w-full px-3 sm:px-6 lg:px-8 py-5 sm:py-6 print:p-0 print:m-0 print:max-w-none">
        <ExamWorksheetGenerator />
      </main>

      <SiteFooter />
    </div>
  );
}
