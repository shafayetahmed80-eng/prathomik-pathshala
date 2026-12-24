import type { Metadata } from "next";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import PromoReelPlayer from "@/components/PromoReelPlayer";

export const metadata: Metadata = {
  title: "ইন্টারেক্টিভ প্রমো ভিডিও | প্রাথমিক পাঠশালা",
  description:
    "তিথি ও আকাশের প্রাণবন্ত সংলাপ, মোশন ইনফোগ্রাফিক ও লাইভ ইন্টারঅ্যাক্টিভ ডেমোর মাধ্যমে ৬৫ সেকেন্ডে প্রাথমিক পাঠশালা প্ল্যাটফর্ম পরিচিতি।",
};

export default function PromoVideoPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#FAFCFB] text-[#0F172A] antialiased selection:bg-[#DDF1E7]">
      <SiteHeader
        pageTitle="ইন্টারেক্টিভ প্রমো স্টুডিও"
        pageSubtitle="৬৫ সেকেন্ডে প্রাথমিক পাঠশালা"
      />

      <main id="main-content" className="flex-1 w-full px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        <div className="max-w-6xl mx-auto mb-6 text-center sm:text-left flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3 border-b border-[#DCE6E0] pb-4">
          <div>
            <p className="text-xs font-bold text-[#006A4E]">
              🎬 পাঠশালা ডায়েরি #০১ • ইন্টারেক্টিভ অ্যানিমেটেড রিল
            </p>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0F172A] mt-0.5 tracking-tight">
              এক নজরে প্রাথমিক পাঠশালা: ইন্টারেক্টিভ প্রমো ভিডিও
            </h1>
          </div>
          <p className="text-xs sm:text-sm text-[#475569] max-w-md leading-relaxed">
            দ্বৈত বাংলা কণ্ঠস্বরসহ ভিডিওটি দেখুন, মাঝপথে শিক্ষার্থী বা শিক্ষক ট্র্যাক বেছে নিন এবং যেকোনো কার্ডে ট্যাপ করে লাইভ ট্রাই করুন।
          </p>
        </div>

        <PromoReelPlayer />
      </main>

      <SiteFooter />
    </div>
  );
}
