"use client";

import { FileText, Printer, X } from "lucide-react";
import { Button, IconButton } from "@/components/ui";
import type { SlideDeck } from "@/data/slidesTypes";
import { toBnDigits } from "@/utils/bnDigits";

export interface SlideWorksheetModalProps {
  activeDeck: SlideDeck;
  onClose: () => void;
}

interface McqObjectItem {
  q: string;
  options?: string[];
  answer?: string;
}

interface MatchingPairItem {
  a: string;
  b?: string;
  [key: string]: unknown;
}

function getMatchingRightText(item: MatchingPairItem): string {
  for (const key of ["b", "c", "d", "e", "f", "right"]) {
    if (typeof item[key] === "string") return item[key] as string;
  }
  return "";
}

function formatNumberedLeft(text: string, idx: number): string {
  return /^[0-9০-৯]+[.)]\s/.test(text.trim()) ? text : `${idx + 1}. ${text}`;
}

function isMcqObjectArray(content: unknown): content is McqObjectItem[] {
  return (
    Array.isArray(content) &&
    content.length > 0 &&
    typeof content[0] === "object" &&
    content[0] !== null &&
    "q" in content[0]
  );
}

function isMatchingPairArray(content: unknown): content is MatchingPairItem[] {
  return (
    Array.isArray(content) &&
    content.length > 0 &&
    typeof content[0] === "object" &&
    content[0] !== null &&
    "a" in content[0]
  );
}

function isStringArray(content: unknown): content is string[] {
  return (
    Array.isArray(content) &&
    content.every((item) => typeof item === "string")
  );
}

export default function SlideWorksheetModal({
  activeDeck,
  onClose,
}: SlideWorksheetModalProps) {
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="ক্লাসরুম প্র্যাকটিস ওয়ার্কশিট"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-sm p-2 sm:p-4 animate-fade-in overflow-y-auto"
    >
      <div className="bg-white rounded-3xl p-3 sm:p-8 max-w-3xl w-full border border-slate-200 shadow-2xl space-y-4 sm:space-y-6 my-auto max-h-[92dvh] overflow-y-auto no-scrollbar print:max-h-none print:overflow-visible">
        {/* Modal Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-200 print:hidden">
          <div className="flex items-center gap-2">
            <FileText className="w-5 h-5 text-purple-600 shrink-0" />
            <h3 className="font-bold text-sm sm:text-lg text-slate-900 leading-snug">
              ক্লাসরুম প্র্যাকটিস ওয়ার্কশিট
            </h3>
          </div>
          <div className="flex items-center gap-2 self-end sm:self-auto shrink-0">
            <Button
              variant="ink"
              size="sm"
              leftIcon={<Printer className="w-3.5 h-3.5" />}
              onClick={() => window.print()}
            >
              প্রিন্ট করুন
            </Button>
            <IconButton
              icon={<X className="w-4 h-4" />}
              ariaLabel="ওয়ার্কশিট উইন্ডো বন্ধ করুন"
              variant="secondary"
              size="sm"
              onClick={onClose}
            />
          </div>
        </div>

        {/* Printable A4 Paper Layout Preview */}
        <div className="worksheet-print-area p-3 sm:p-8 rounded-2xl border-2 border-slate-300 bg-white space-y-5 text-slate-900 print:border-none print:p-0">
          {/* Paper Top Heading */}
          <div className="text-center border-b-2 border-slate-900 pb-3 space-y-1">
            <h2 className="text-lg sm:text-xl font-bold">
              {activeDeck.worksheetCompanion.schoolHeader}
            </h2>
            <h3 className="text-sm sm:text-base font-bold text-slate-700">
              {activeDeck.worksheetCompanion.examTitle}
            </h3>
            <div className="flex items-center justify-center gap-2 sm:gap-4 text-xs font-semibold pt-1 flex-wrap">
              <span>শ্রেণি: {activeDeck.worksheetCompanion.classGrade}</span>
              <span>•</span>
              <span>বিষয়: {activeDeck.worksheetCompanion.subject}</span>
              <span>•</span>
              <span>সময়: {activeDeck.worksheetCompanion.time}</span>
              <span>•</span>
              <span>
                পূর্ণমান:{" "}
                {activeDeck.category === "english"
                  ? activeDeck.worksheetCompanion.marks
                  : toBnDigits(activeDeck.worksheetCompanion.marks)}
              </span>
            </div>
            <div className="pt-2 flex flex-wrap gap-2 justify-between text-xs text-slate-600">
              <div className="flex items-center gap-1.5 flex-1 min-w-[140px]">
                <span className="shrink-0 font-bold">শিক্ষার্থীর নাম:</span>
                <span className="border-b border-dotted border-slate-400 flex-1 min-w-[50px] h-3" />
              </div>
              <div className="flex items-center gap-1">
                <span className="shrink-0 font-bold">রোল:</span>
                <span className="border-b border-dotted border-slate-400 w-10 h-3" />
              </div>
              <div className="flex items-center gap-1">
                <span className="shrink-0 font-bold">তারিখ:</span>
                <span className="border-b border-dotted border-slate-400 w-20 h-3" />
              </div>
            </div>
          </div>

          {/* Sections */}
          <div className="space-y-4 text-xs sm:text-sm">
            {activeDeck.worksheetCompanion?.sections?.map((sec, idx) => (
              <div key={idx} className="space-y-2">
                <h4 className="font-bold text-slate-900">{sec.title}</h4>
                <p className="text-slate-600 font-medium italic">
                  {sec.instruction}
                </p>

                {sec.type === "drawing" && isStringArray(sec.content) ? (
                  <div className="space-y-2 pl-2">
                    <div className="h-28 border-2 border-dashed border-slate-300 rounded-xl flex items-center justify-center text-slate-400 font-medium">
                      (শিক্ষার্থীরা এখানে চিত্র আঁকবে ও লেবেল করবে)
                    </div>
                    {sec.content.map((line, lIdx) => (
                      <p key={lIdx} className="font-semibold text-slate-600">
                        {line}
                      </p>
                    ))}
                  </div>
                ) : sec.type === "moral" && isStringArray(sec.content) ? (
                  <div className="space-y-1 pl-2 font-mono text-slate-600">
                    {sec.content.map((line, lIdx) => (
                      <p key={lIdx}>{line}</p>
                    ))}
                  </div>
                ) : isMcqObjectArray(sec.content) ? (
                  <div className="space-y-2 pl-2">
                    {sec.content.map((q, qIdx) => (
                      <div key={qIdx} className="space-y-1">
                        <p className="font-bold">{q.q}</p>
                        {Array.isArray(q.options) && (
                          <div className="grid grid-cols-1 sm:grid-cols-2 print:grid-cols-2 gap-1.5 sm:gap-2 pl-3 sm:pl-4">
                            {q.options.map((opt, oIdx) => (
                              <span key={oIdx} className="text-slate-700">
                                ▢ {opt}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                ) : isMatchingPairArray(sec.content) ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 print:grid-cols-2 gap-3 pl-2">
                    <div className="space-y-1 font-bold">
                      <p className="underline text-slate-500">
                        {activeDeck.category === "english" ? "Column A" : "বাম অংশ"}
                      </p>
                      {sec.content.map((m, mIdx) => (
                        <p key={mIdx}>{formatNumberedLeft(m.a, mIdx)}</p>
                      ))}
                    </div>
                    <div className="space-y-1 font-bold">
                      <p className="underline text-slate-500">
                        {activeDeck.category === "english" ? "Column B" : "ডান অংশ"}
                      </p>
                      {sec.content.map((m, mIdx) => (
                        <p key={mIdx}>(__) {getMatchingRightText(m)}</p>
                      ))}
                    </div>
                  </div>
                ) : isStringArray(sec.content) ? (
                  <div className="space-y-1.5 pl-2 font-bold whitespace-pre-line">
                    {sec.content.map((line, lIdx) => (
                      <p key={lIdx}>{line}</p>
                    ))}
                  </div>
                ) : null}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
