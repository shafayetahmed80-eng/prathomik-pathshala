"use client";

import { GraduationCap, Trophy, Volume2, X } from "lucide-react";

const fireConfetti = (opts: Record<string, unknown>) => {
  void import("canvas-confetti").then((m) => m.default(opts));
};
import { Button, IconButton, SegmentedControl } from "@/components/ui";
import type { SlideItem, SyllableWord } from "@/data/slidesTypes";
import type { ChimeType } from "./SlideVisualStageHost";

export interface SlideTeacherGuideDrawerProps {
  currentSlide: SlideItem;
  onClose: () => void;
  playChime: (type: ChimeType) => void;
}

export function SlideTeacherGuideDrawer({
  currentSlide,
  onClose,
  playChime,
}: SlideTeacherGuideDrawerProps) {
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="এনসিটিবি শিক্ষক সহায়িকা নির্দেশনা"
      onClick={() => {
        onClose();
        playChime("click");
      }}
      className="fixed inset-0 z-50 flex items-end justify-center bg-slate-900/40 backdrop-blur-xs p-0 sm:p-4 animate-fade-in pointer-events-auto"
    >
      <div
        data-paper-card="true"
        className="bg-white rounded-t-3xl sm:rounded-3xl border border-purple-200 shadow-2xl w-full max-w-4xl max-h-[85vh] sm:max-h-[75vh] flex flex-col overflow-hidden animate-slide-up"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-3.5 sm:p-4 bg-[#F8FAFC] border-b border-slate-200 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-2.5">
            <span className="p-2 rounded-xl bg-[#EEF8F3] text-[#00563F] border border-[#CBE5D8] shadow-2xs">
              <GraduationCap className="w-5 h-5" />
            </span>
            <div>
              <h3 className="text-sm sm:text-base font-bold text-slate-900 flex items-center gap-2 flex-wrap">
                <span>এনসিটিবি শিক্ষক সহায়িকা নির্দেশনা (Teacher&apos;s Guide)</span>
                <span className="text-[10px] font-bold text-[#00563F] bg-[#EEF8F3] px-2 py-0.5 rounded-full border border-[#CBE5D8]">
                  NCTB TG 2026
                </span>
              </h3>
              <p className="text-xs text-slate-500 font-medium">
                {currentSlide.phase} • সময় বরাদ্দ: {currentSlide.duration}
              </p>
            </div>
          </div>
          <IconButton
            icon={<X className="w-5 h-5" />}
            ariaLabel="শিক্ষক সহায়িকা বন্ধ করুন"
            variant="ghost"
            size="sm"
            onClick={() => {
              onClose();
              playChime("click");
            }}
          />
        </div>

        <div className="p-4 sm:p-6 overflow-y-auto space-y-4 text-xs sm:text-sm">
          <div className="p-4 rounded-2xl bg-[#EEF8F3] border border-[#CBE5D8] text-slate-900 font-medium leading-relaxed">
            <p>{currentSlide.teacherNotes}</p>
          </div>

          {currentSlide.quickTeachingSteps && (
            <div className="space-y-2">
              <h4 className="text-xs font-bold uppercase text-slate-600">
                ৩-ধাপের ক্লাসরুম পাঠদান কৌশল (Quick Steps):
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                {currentSlide.quickTeachingSteps.map((step, sIdx) => (
                  <div
                    key={sIdx}
                    className="p-3 rounded-xl bg-white border border-purple-100 shadow-2xs font-semibold text-purple-900 flex items-start gap-2"
                  >
                    <span className="w-5 h-5 rounded-full bg-purple-100 text-purple-700 flex items-center justify-center text-xs font-bold shrink-0">
                      {sIdx + 1}
                    </span>
                    <span>{step}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="p-3 bg-slate-50 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500 shrink-0">
          <span>
            কিবোর্ড শর্টকাট:{" "}
            <kbd className="px-1.5 py-0.5 bg-white border rounded">Esc</kbd> চেপে বন্ধ
            করুন
          </span>
          <Button
            variant="ink"
            size="sm"
            onClick={() => {
              onClose();
              playChime("click");
            }}
          >
            বুঝেছি, বন্ধ করুন
          </Button>
        </div>
      </div>
    </div>
  );
}

export interface SlideSentencePuzzleModalProps {
  puzzleTargetSentence: string;
  scrambledWords: Array<{ id: string; word: string }>;
  userBuiltWords: Array<{ id: string; word: string }>;
  puzzleSolved: boolean;
  onPickWord: (item: { id: string; word: string }) => void;
  onRemoveWord: (item: { id: string; word: string }) => void;
  onResetWords: () => void;
  onClose: () => void;
  handleSpeak: (text: string, forceAccent?: "bd" | "intl") => void;
  playChime: (type: ChimeType) => void;
}

export function SlideSentencePuzzleModal({
  puzzleTargetSentence,
  scrambledWords,
  userBuiltWords,
  puzzleSolved,
  onPickWord,
  onRemoveWord,
  onResetWords,
  onClose,
  handleSpeak,
  playChime,
}: SlideSentencePuzzleModalProps) {
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="সেন্টেন্স বিল্ডার পাজল"
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-sm p-3 sm:p-4 overflow-y-auto animate-fade-in"
    >
      <div data-paper-card="true" className="bg-white rounded-3xl p-4 sm:p-7 max-w-xl w-full max-h-[90dvh] overflow-y-auto my-auto border border-slate-200 shadow-2xl space-y-4 sm:space-y-5 animate-scale-up">
        <div className="flex items-start justify-between gap-2 pb-2 border-b border-slate-100">
          <div className="flex items-center gap-2 min-w-0">
            <span className="p-2 bg-amber-100 text-amber-900 rounded-xl text-xl shrink-0">🧩</span>
            <div className="min-w-0">
              <h3 className="font-bold text-base sm:text-lg text-slate-900">
                সেন্টেন্স বিল্ডার পাজল (Sentence Builder)
              </h3>
              <p className="text-xs text-slate-500 font-medium">
                এলোমেলো শব্দগুলো সাজিয়ে সঠিক বাক্য তৈরি করো
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="পাজল বন্ধ করুন"
            className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-500 shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-3 rounded-2xl bg-slate-50 border border-slate-200 flex flex-wrap items-center justify-between gap-2">
          <div className="min-w-0">
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
              লক্ষ্য বাক্য অডিও (Target Audio):
            </span>
            <p className="text-xs sm:text-sm font-semibold text-slate-700 italic">
              সঠিক ক্রম শুনে শব্দে ক্লিক করো
            </p>
          </div>
          <button
            type="button"
            onClick={() => handleSpeak(puzzleTargetSentence)}
            className="inline-flex items-center gap-1.5 px-3 py-2 min-h-[36px] rounded-xl bg-purple-600 hover:bg-purple-700 text-white font-bold text-xs shadow-2xs transition-all active:scale-95 shrink-0 whitespace-nowrap"
          >
            <Volume2 className="w-4 h-4" />
            <span>বাক্যটি শুনুন</span>
          </button>
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-600 uppercase">
              তোমার সাজানো বাক্য (শব্দ বাদ দিতে ক্লিক করো):
            </span>
            {userBuiltWords.length > 0 && (
              <button
                type="button"
                onClick={onResetWords}
                className="text-[11px] text-rose-600 hover:underline font-bold"
              >
                রিসেট ↺
              </button>
            )}
          </div>
          <div className="min-h-[64px] p-3 rounded-2xl bg-amber-50/60 border-2 border-dashed border-amber-300 flex flex-wrap gap-2 items-center">
            {userBuiltWords.length === 0 ? (
              <span className="text-xs text-amber-800/60 font-medium italic">
                নিচের শব্দগুলোতে ক্লিক করে এখানে যোগ করো...
              </span>
            ) : (
              userBuiltWords.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onRemoveWord(item)}
                  className="px-3 py-1.5 rounded-xl bg-white border border-amber-300 shadow-2xs text-slate-900 font-bold text-sm hover:bg-rose-50 hover:border-rose-300 hover:text-rose-700 transition-all active:scale-95 flex items-center gap-1"
                  title="মুছে ফেলতে ক্লিক করো"
                >
                  <span>{item.word}</span>
                  <span className="text-xs text-slate-400 font-normal">✕</span>
                </button>
              ))
            )}
          </div>
        </div>

        <div className="space-y-2">
          <span className="text-xs font-bold text-slate-600 uppercase">
            শব্দ ভাণ্ডার (ক্লিক করে বাক্যে বসাও):
          </span>
          <div className="flex flex-wrap gap-2 min-h-[48px] p-2 bg-slate-50 rounded-2xl border border-slate-200">
            {scrambledWords.map((item) => (
              <Button
                key={item.id}
                variant="primary"
                size="sm"
                onClick={() => onPickWord(item)}
              >
                {item.word}
              </Button>
            ))}
            {scrambledWords.length === 0 && !puzzleSolved && (
              <span className="text-xs text-slate-400 italic">
                সকল শব্দ সাজানো হয়েছে, যাচাই হচ্ছে...
              </span>
            )}
          </div>
        </div>

        {puzzleSolved && (
          <div className="p-3.5 rounded-2xl bg-[#EEF8F3] border border-[#10956A] text-[#00563F] flex items-center justify-between gap-3 pp-pop">
            <div className="flex items-center gap-2">
              <span className="text-2xl">🎉</span>
              <div>
                <p className="font-bold text-sm">অসাধারণ! বাক্য গঠন সম্পূর্ণ হয়েছে!</p>
                <p className="text-xs font-medium text-[#006A4E]">
                  &quot;{puzzleTargetSentence}&quot;
                </p>
              </div>
            </div>
            <Button
              variant="play-green"
              size="sm"
              onClick={() => {
                playChime("fanfare");
                fireConfetti({ particleCount: 50, spread: 80, origin: { y: 0.6 } });
              }}
            >
              👏 সাবাশ!
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}

export interface SlideSyllableInspectorModalProps {
  inspectedWord: SyllableWord;
  speechSpeed: 0.25 | 0.5 | 0.7 | 0.85;
  onSpeechSpeedChange: (spd: 0.25 | 0.5 | 0.7 | 0.85) => void;
  onClose: () => void;
  handleSpeak: (text: string, forceAccent?: "bd" | "intl") => void;
  playChime: (type: ChimeType) => void;
}

export function SlideSyllableInspectorModal({
  inspectedWord,
  speechSpeed,
  onSpeechSpeedChange,
  onClose,
  handleSpeak,
  playChime,
}: SlideSyllableInspectorModalProps) {
  const isBnWord = /[\u0980-\u09FF]/.test(inspectedWord.word);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="শব্দ ও সিলেবল বিশ্লেষণ"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 backdrop-blur-sm p-3 sm:p-4 animate-fade-in overflow-y-auto"
    >
      <div data-paper-card="true" className="bg-white rounded-3xl p-5 sm:p-8 max-w-md w-full border border-slate-200 shadow-2xl space-y-4 max-h-[88vh] overflow-y-auto no-scrollbar my-auto">
        <div className="flex items-center justify-between">
          <span className="text-3xl p-2 bg-emerald-50 rounded-2xl border border-emerald-100">
            {inspectedWord.icon}
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label="শব্দ বিবরণ উইন্ডো বন্ধ করুন"
            className="p-2 min-w-[40px] min-h-[40px] rounded-xl hover:bg-slate-100 text-slate-400 hover:text-slate-600 flex items-center justify-center touch-manipulation focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200">
            {inspectedWord.partOfSpeech}
          </span>
          <h3 className="text-3xl font-extrabold text-slate-900 mt-1">
            {inspectedWord.word}
          </h3>
          <p className="text-xs font-mono text-slate-400">{inspectedWord.phonetic}</p>
        </div>

        <div className="p-4 rounded-2xl bg-purple-50 border border-purple-200 space-y-2 text-center">
          <p className="text-xs font-bold text-purple-900 uppercase">
            {isBnWord
              ? "ধ্বনি ও মূল অংশ (ক্লিক করে শুনুন):"
              : "সিলেবল ভাঙন (ক্লিক করে হাততালি ড্রিল করো):"}
          </p>
          <div className="flex items-center justify-center gap-2 flex-wrap">
            {inspectedWord.syllables.map((syl, sIdx) => (
              <button
                key={sIdx}
                type="button"
                onClick={() => {
                  playChime("click");
                  handleSpeak(syl);
                }}
                className="px-4 py-2 rounded-xl bg-white hover:bg-[#EEF8F3] active:translate-y-px border border-[#CBE5D8] text-[#0F172A] font-bold text-lg shadow-2xs transition-colors cursor-pointer inline-flex items-center gap-1.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#006A4E]"
                title={`শুনুন: ${syl}`}
              >
                <span>👏</span>
                <span>{syl}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-1">
          <strong className="text-xs uppercase text-slate-500 block">
            {isBnWord ? "সহজ অর্থ ও ধারণা:" : "বাংলা অর্থ:"}
          </strong>
          <p className="text-base font-bold text-slate-800">{inspectedWord.meaning}</p>
        </div>

        <div className="space-y-1">
          <strong className="text-xs uppercase text-slate-500 block">
            {isBnWord ? "বাক্যে ও বাস্তবে প্রয়োগ:" : "বাক্যে প্রয়োগ (Example Sentence):"}
          </strong>
          <p className="text-sm font-semibold text-slate-700 italic bg-slate-50 p-3 rounded-xl border border-slate-200">
            &quot;{inspectedWord.example}&quot;
          </p>
        </div>

        <div className="pt-3 border-t border-slate-100 space-y-2.5">
          <div className="flex items-center justify-between gap-2 flex-wrap">
            <span className="text-xs text-slate-500 font-bold">শোনার গতি:</span>
            <SegmentedControl
              value={String(speechSpeed) as "0.25" | "0.5" | "0.7" | "0.85"}
              onChange={(val) =>
                onSpeechSpeedChange(Number(val) as 0.25 | 0.5 | 0.7 | 0.85)
              }
              ariaLabel="সিলেবল শোনার গতি"
              roleMode="radiogroup"
              size="sm"
              options={[
                { value: "0.25", label: "🐢 ০.২৫x" },
                { value: "0.5", label: "০.৫x" },
                { value: "0.7", label: "০.৭x" },
                { value: "0.85", label: "স্বাভাবিক" },
              ]}
            />
          </div>

          {isBnWord ? (
            <Button
              variant="primary"
              size="md"
              leftIcon={<Volume2 className="w-4 h-4" />}
              onClick={() => handleSpeak(inspectedWord.word)}
              className="w-full"
            >
              🇧🇩 শুদ্ধ বাংলা উচ্চারণ শুনুন
            </Button>
          ) : (
            <div className="flex items-center gap-2 w-full">
              <Button
                variant="primary"
                size="md"
                leftIcon={<Volume2 className="w-4 h-4" />}
                onClick={() => handleSpeak(inspectedWord.word, "bd")}
                title="সহজ ও স্পষ্ট বাংলাদেশি ক্লাসরুম উচ্চারণ"
                className="flex-1"
              >
                🇧🇩 দেশীয় উচ্চারণ
              </Button>
              <Button
                variant="secondary"
                size="md"
                leftIcon={<Volume2 className="w-4 h-4 text-[#006A4E]" />}
                onClick={() => handleSpeak(inspectedWord.word, "intl")}
                title="আন্তর্জাতিক ব্রিটিশ/আমেরিকান এক্সেন্ট"
                className="flex-1"
              >
                🌐 আন্তর্জাতিক এক্সেন্ট
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export interface SlideTeamScoreboardProps {
  teamShaplaScore: number;
  teamGolapScore: number;
  scoreboardWinner: string | null;
  onChangeShapla: (updater: (prev: number) => number) => void;
  onChangeGolap: (updater: (prev: number) => number) => void;
  onSetWinner: (winner: string | null) => void;
  onClose: () => void;
  playChime: (type: ChimeType) => void;
  speakBangla: (text: string) => void;
}

export function SlideTeamScoreboard({
  teamShaplaScore,
  teamGolapScore,
  scoreboardWinner,
  onChangeShapla,
  onChangeGolap,
  onSetWinner,
  onClose,
  playChime,
  speakBangla,
}: SlideTeamScoreboardProps) {
  return (
    <div className="p-4 sm:p-5 rounded-3xl bg-amber-50/60 border border-amber-200 shadow-sm animate-scale-up space-y-3">
      <div className="flex items-center justify-between pb-1 border-b border-amber-200/60">
        <div className="flex items-center gap-1.5">
          <Trophy className="w-4 h-4 text-amber-500 shrink-0" />
          <h4 className="text-xs font-bold uppercase text-slate-800">
            শ্রেণিকক্ষ টিম ব্যাটেল স্কোরবোর্ড
          </h4>
        </div>
        <button
          type="button"
          onClick={onClose}
          className="text-slate-400 hover:text-slate-600 text-xs font-bold px-2 py-0.5 rounded-lg hover:bg-slate-100 transition-colors"
        >
          ✕ বন্ধ করুন
        </button>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:gap-4 max-w-md mx-auto">
        <div className="p-3 rounded-2xl bg-emerald-100/80 border border-emerald-300 text-center space-y-1.5 shadow-2xs">
          <div className="text-xs font-bold text-emerald-900 flex items-center justify-center gap-1">
            <span>🌸</span>
            <span>দল শাপলা</span>
          </div>
          <div className="text-2xl font-extrabold text-emerald-800">
            {teamShaplaScore}
          </div>
          <div className="flex items-center justify-center gap-2">
            <button
              type="button"
              onClick={() => {
                onChangeShapla((s) => s + 1);
                playChime("fanfare");
              }}
              className="w-8 h-8 rounded-lg bg-[#006A4E] text-white font-bold text-sm hover:bg-[#005C44] flex items-center justify-center active:translate-y-px shadow-2xs transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#006A4E]"
              title="পয়েন্ট যোগ"
            >
              +
            </button>
            <button
              type="button"
              onClick={() => onChangeShapla((s) => Math.max(0, s - 1))}
              className="w-8 h-8 rounded-lg bg-[#EEF8F3] border border-[#CBE5D8] text-[#00563F] font-bold text-sm hover:bg-[#E0F2E9] flex items-center justify-center active:translate-y-px transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#006A4E]"
              title="পয়েন্ট বিয়োগ"
            >
              -
            </button>
          </div>
        </div>

        <div className="p-3 rounded-2xl bg-rose-100/80 border border-rose-300 text-center space-y-1.5 shadow-2xs">
          <div className="text-xs font-bold text-rose-900 flex items-center justify-center gap-1">
            <span>🌹</span>
            <span>দল গোলাপ</span>
          </div>
          <div className="text-2xl font-extrabold text-rose-800">
            {teamGolapScore}
          </div>
          <div className="flex items-center justify-center gap-2">
            <button
              type="button"
              onClick={() => {
                onChangeGolap((s) => s + 1);
                playChime("fanfare");
              }}
              className="w-8 h-8 rounded-lg bg-[#C0362C] text-white font-bold text-sm hover:bg-[#A1271F] flex items-center justify-center active:translate-y-px shadow-2xs transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C0362C]"
              title="পয়েন্ট যোগ"
            >
              +
            </button>
            <button
              type="button"
              onClick={() => onChangeGolap((s) => Math.max(0, s - 1))}
              className="w-8 h-8 rounded-lg bg-[#FEF2F1] border border-[#F4C7C3] text-[#A1271F] font-bold text-sm hover:bg-[#FDE4E1] flex items-center justify-center active:translate-y-px transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C0362C]"
              title="পয়েন্ট বিয়োগ"
            >
              -
            </button>
          </div>
        </div>
      </div>

      {scoreboardWinner && (
        <div className="p-3 bg-amber-600 text-white font-bold text-center text-xs sm:text-sm rounded-2xl shadow-md flex items-center justify-center gap-2 pp-pop">
          <span className="text-lg">🏆</span>
          <span>{scoreboardWinner}</span>
        </div>
      )}

      <div className="text-center pt-1 flex items-center justify-center gap-2">
        <button
          type="button"
          onClick={() => {
            playChime("fanfare");
            fireConfetti({ particleCount: 65, spread: 85, origin: { y: 0.6 } });
            const winner =
              teamShaplaScore > teamGolapScore
                ? "দল শাপলা 🌸 বিজয়ী হয়েছে!"
                : teamGolapScore > teamShaplaScore
                  ? "দল গোলাপ 🌹 বিজয়ী হয়েছে!"
                  : "উভয় দলই সমান পারদর্শী হয়েছে! 🤝";
            onSetWinner(winner);
            speakBangla(`অভিনন্দন! ${winner}`);
          }}
          className="px-5 py-2 rounded-xl bg-amber-500 hover:bg-amber-600 text-white font-bold text-xs shadow-xs transition-all active:scale-95 inline-flex items-center justify-center gap-1.5"
          title="ফলাফল ঘোষণা ও কনফেটি"
        >
          <Trophy className="w-3.5 h-3.5" />
          <span>ফলাফল ঘোষণা ও কনফেটি</span>
        </button>
        {scoreboardWinner && (
          <button
            type="button"
            onClick={() => onSetWinner(null)}
            className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-500 text-xs font-bold"
            title="ব্যানার লুকান"
          >
            বন্ধ
          </button>
        )}
      </div>
    </div>
  );
}
