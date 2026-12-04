"use client";

import { CheckCircle2, HelpCircle, Sparkles, Volume2 } from "lucide-react";
import type { SlideDebatePrompt, SlideDeck, SlideItem, SyllableWord } from "@/data/slidesTypes";

const fireConfetti = (opts: Record<string, unknown>) => {
  void import("canvas-confetti").then((m) => m.default(opts));
};

interface SlideInteractiveActivitiesProps {
  activeDeck: SlideDeck;
  currentSlide: SlideItem;
  activeDebate?: SlideDebatePrompt;
  compactGrid?: boolean;
  isStudentMode?: boolean;
  sortedItems: { [id: string]: string };
  punctuationAnswers: { [id: string]: string };
  quizAnswer: string | null;
  moralVote: "help" | "strict" | null;
  onInspectWord: (word: SyllableWord) => void;
  onSortItem: (itemId: string, categoryId: string) => void;
  onPunctuationAnswer: (challengeId: string, mark: string) => void;
  onSelectQuizAnswer: (answer: string | null) => void;
  onSelectMoralVote: (vote: "help" | "strict" | null) => void;
  playChime: (type: "correct" | "click" | "fanfare") => void;
}

export default function SlideInteractiveActivities({
  activeDeck,
  currentSlide,
  activeDebate,
  compactGrid = false,
  isStudentMode = false,
  sortedItems,
  punctuationAnswers,
  quizAnswer,
  moralVote,
  onInspectWord,
  onSortItem,
  onPunctuationAnswer,
  onSelectQuizAnswer,
  onSelectMoralVote,
  playChime,
}: SlideInteractiveActivitiesProps) {
  const hasBlocks = Boolean(
    (currentSlide.content.vocabulary && currentSlide.content.vocabulary.length > 0) ||
      currentSlide.content.sortingGame ||
      currentSlide.content.punctuationDrill ||
      currentSlide.content.quiz ||
      activeDebate
  );

  if (!hasBlocks) return null;

  return (
    <div className="space-y-4">
      {/* 🔤 Syllable Phonics Lab & Visual Picture Cards */}
      {currentSlide.content.vocabulary && currentSlide.content.vocabulary.length > 0 && (
        <div className="space-y-2.5">
          <div className="flex items-center justify-between pb-1 border-b border-slate-100">
            <p className="text-xs font-bold uppercase tracking-wider text-slate-600 flex items-center gap-1.5">
              <Volume2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
              <span>শব্দভাণ্ডার ও পিকচার ফ্ল্যাশকার্ড (শব্দে ক্লিক করে বড় করে দেখুন):</span>
            </p>
            <span className="text-[11px] text-emerald-700 font-bold hidden sm:inline shrink-0">
              🎴 ফ্ল্যাশকার্ড ভিউ
            </span>
          </div>

          <div
            className={`grid gap-2.5 ${
              compactGrid ? "grid-cols-1 sm:grid-cols-2" : "grid-cols-2 sm:grid-cols-3"
            }`}
          >
            {currentSlide.content.vocabulary.map((v, vIdx) => (
              <button
                key={vIdx}
                type="button"
                onClick={() => onInspectWord(v)}
                className="group p-3.5 rounded-2xl border border-slate-200 bg-slate-50/80 hover:bg-emerald-50 hover:border-emerald-300 active:bg-emerald-100 text-left transition-all hover:scale-102 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 shadow-2xs touch-manipulation select-none relative overflow-hidden cursor-pointer"
              >
                <div className="flex items-center justify-between gap-1">
                  <strong className="text-emerald-800 text-sm sm:text-base flex items-center gap-1.5">
                    <span className="text-xl sm:text-2xl p-1 bg-white rounded-lg shadow-2xs shrink-0">
                      {v.icon}
                    </span>
                    <span>{v.word}</span>
                  </strong>
                  <span className="text-[10px] text-slate-400 font-mono">{v.phonetic}</span>
                </div>
                <div className="text-[11px] font-bold text-purple-700 mt-2 flex items-center gap-1">
                  <span>{v.syllables.join(" • ")}</span>
                </div>
                <span className="text-xs text-slate-600 block mt-0.5 font-medium">
                  {v.meaning}
                </span>
                <div className="mt-2 text-[10px] font-bold text-emerald-600 flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                  <span>🔍 বিস্তারিত ফ্ল্যাশকার্ড খুলুন</span>
                </div>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* 🧺 Dynamic Sorting Game */}
      {currentSlide.content.sortingGame &&
        (() => {
          const categories = currentSlide.content.sortingGame.categories || {
            cat1: {
              id: "summer",
              label: "☀️ Summer Basket (গ্রীষ্মের ঝুড়ি)",
              icon: "☀️",
              theme: "amber",
            },
            cat2: {
              id: "winter",
              label: "❄️ Winter Basket (শীতের ঝুড়ি)",
              icon: "❄️",
              theme: "sky",
            },
          };

          return (
            <div className="space-y-3">
              <div className="flex items-center justify-between pb-1 border-b border-slate-100 gap-2 flex-wrap">
                <span className="text-xs font-bold uppercase text-amber-800 tracking-wider flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4 text-amber-600 shrink-0" />
                  <span>
                    {currentSlide.content.sortingGame.instruction ||
                      "শব্দ বাছাই খেলা (Sorting Game)"}
                  </span>
                </span>
                <span className="text-[11px] text-slate-500 font-semibold">
                  কার্ডে ক্লিক করে সঠিক ঝুড়িতে পাঠাও
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {/* Basket 1 */}
                <div className="p-3.5 rounded-2xl bg-amber-50/80 border-2 border-amber-300/80 space-y-2 min-h-[120px] flex flex-col">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-bold text-amber-900 text-xs sm:text-sm flex items-center gap-1.5">
                      <span>{categories.cat1.icon}</span>
                      <span>{categories.cat1.label}</span>
                    </span>
                    <span className="text-xs font-bold text-amber-800 px-2 py-0.5 rounded-full bg-white shrink-0">
                      {Object.values(sortedItems).filter((v) => v === categories.cat1.id).length} টি
                    </span>
                  </div>
                  <div className="flex-1 flex flex-wrap gap-1.5 content-start pt-1">
                    {currentSlide.content.sortingGame.items
                      .filter((item) => sortedItems[item.id] === categories.cat1.id)
                      .map((item) => (
                        <span
                          key={item.id}
                          className="px-2.5 py-1 rounded-xl text-xs font-bold bg-white text-amber-900 border border-amber-200 shadow-2xs flex items-center gap-1 animate-scale-up"
                        >
                          <span>{item.icon}</span>
                          <span>{item.label}</span>
                        </span>
                      ))}
                  </div>
                </div>

                {/* Basket 2 */}
                <div className="p-3.5 rounded-2xl bg-sky-50/80 border-2 border-sky-300/80 space-y-2 min-h-[120px] flex flex-col">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-bold text-sky-900 text-xs sm:text-sm flex items-center gap-1.5">
                      <span>{categories.cat2.icon}</span>
                      <span>{categories.cat2.label}</span>
                    </span>
                    <span className="text-xs font-bold text-sky-800 px-2 py-0.5 rounded-full bg-white shrink-0">
                      {Object.values(sortedItems).filter((v) => v === categories.cat2.id).length} টি
                    </span>
                  </div>
                  <div className="flex-1 flex flex-wrap gap-1.5 content-start pt-1">
                    {currentSlide.content.sortingGame.items
                      .filter((item) => sortedItems[item.id] === categories.cat2.id)
                      .map((item) => (
                        <span
                          key={item.id}
                          className="px-2.5 py-1 rounded-xl text-xs font-bold bg-white text-sky-900 border border-sky-200 shadow-2xs flex items-center gap-1 animate-scale-up"
                        >
                          <span>{item.icon}</span>
                          <span>{item.label}</span>
                        </span>
                      ))}
                  </div>
                </div>
              </div>

              <div className="space-y-1.5 pt-1">
                <p className="text-[11px] font-bold uppercase text-slate-500">
                  বাকি আইটেমগুলো ঝুড়িতে পাঠাও (ক্লিক করো):
                </p>
                <div className="flex flex-wrap gap-2">
                  {currentSlide.content.sortingGame.items
                    .filter((item) => !sortedItems[item.id])
                    .map((item) => (
                      <div
                        key={item.id}
                        className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl border border-slate-200"
                      >
                        <span className="text-xs font-bold px-2 py-0.5 text-slate-800">
                          {item.icon} {item.label}
                        </span>
                        <button
                          type="button"
                          onClick={() => onSortItem(item.id, categories.cat1.id)}
                          className="px-2.5 py-1 min-h-[32px] rounded-lg bg-amber-500 text-white font-bold text-xs hover:bg-amber-600 active:scale-95 touch-manipulation select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 cursor-pointer"
                          title={`${categories.cat1.label} এ দাও`}
                        >
                          {categories.cat1.label.split("(")[0]}
                        </button>
                        <button
                          type="button"
                          onClick={() => onSortItem(item.id, categories.cat2.id)}
                          className="px-2.5 py-1 min-h-[32px] rounded-lg bg-sky-500 text-white font-bold text-xs hover:bg-sky-600 active:scale-95 touch-manipulation select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 cursor-pointer"
                          title={`${categories.cat2.label} এ দাও`}
                        >
                          {categories.cat2.label.split("(")[0]}
                        </button>
                      </div>
                    ))}
                  {currentSlide.content.sortingGame.items.every((item) => sortedItems[item.id]) && (
                    <div className="w-full p-2.5 rounded-xl bg-emerald-100 text-emerald-800 font-bold text-xs text-center flex items-center justify-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                      <span>চমৎকার! সকল উপাদান সঠিকভাবে সাজানো সম্পন্ন হয়েছে! 🎉</span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          );
        })()}

      {/* ✍️ Punctuation Detective Drill */}
      {currentSlide.content.punctuationDrill && (
        <div className="space-y-3">
          <div className="flex items-center justify-between pb-1 border-b border-slate-100 gap-2 flex-wrap">
            <span className="text-xs font-bold uppercase text-indigo-800 tracking-wider flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-indigo-600 shrink-0" />
              <span>
                {currentSlide.content.punctuationDrill.instruction ||
                  `${activeDeck.unit} • বিরামচিহ্ন ডিটেকটিভ (Punctuation Detective)`}
              </span>
            </span>
            <span className="text-[11px] text-slate-500 font-semibold">সঠিক চিহ্ন বাছাই করো</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {currentSlide.content.punctuationDrill.challenges.map((c) => {
              const userChoice = punctuationAnswers[c.id];
              const isCorrect = userChoice === c.missingMark;

              return (
                <div
                  key={c.id}
                  className="p-3.5 rounded-2xl border border-slate-200 bg-slate-50 space-y-2"
                >
                  <p className="font-bold text-sm text-slate-800">
                    <span>{c.sentenceBefore} </span>
                    <span
                      className={`inline-block px-2 py-0.5 rounded-md font-mono font-bold text-sm border ${
                        userChoice
                          ? isCorrect
                            ? "bg-emerald-100 text-emerald-800 border-emerald-300"
                            : "bg-rose-100 text-rose-800 border-rose-300"
                          : "bg-white text-slate-400 border-slate-300"
                      }`}
                    >
                      {userChoice || "[ ? ]"}
                    </span>
                    <span> {c.sentenceAfter || ""}</span>
                  </p>
                  <p className="text-[11px] text-slate-500 font-medium">অর্থ: {c.meaning}</p>
                  <div className="flex items-center gap-1.5 pt-1">
                    {c.options.map((opt) => (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => onPunctuationAnswer(c.id, opt)}
                        className={`px-3 py-1.5 min-h-[32px] rounded-lg text-xs font-bold border transition-all touch-manipulation focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 cursor-pointer ${
                          userChoice === opt
                            ? isCorrect
                              ? "bg-emerald-600 text-white border-emerald-700"
                              : "bg-rose-500 text-white border-rose-600"
                            : "bg-white text-slate-700 border-slate-200 hover:bg-slate-100"
                        }`}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* 🎯 Interactive MCQ Quiz Activity with Instant Hint Feedback */}
      {currentSlide.content.quiz && (
        <div className="p-3.5 sm:p-4 rounded-2xl bg-slate-50/90 border border-slate-200 space-y-3">
          <p className="text-xs sm:text-sm font-bold text-purple-800 flex items-center gap-1.5">
            <HelpCircle className="w-4 h-4 text-purple-600 shrink-0" />
            <span>শ্রেণিকক্ষের কুইজ: {currentSlide.content.quiz.question}</span>
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {currentSlide.content.quiz.options.map((opt, oIdx) => {
              const isCorrect = opt === currentSlide.content.quiz?.answer;
              const isSelected = quizAnswer === opt;
              let btnStyle = "bg-white border-slate-200 text-slate-800 hover:bg-slate-100";

              if (quizAnswer) {
                if (isCorrect) {
                  btnStyle = "bg-emerald-600 text-white border-emerald-700 shadow-xs";
                } else if (isSelected && !isCorrect) {
                  btnStyle = "bg-rose-500 text-white border-rose-600";
                } else {
                  btnStyle = "bg-white border-slate-200 opacity-60";
                }
              }

              return (
                <button
                  key={oIdx}
                  type="button"
                  onClick={() => {
                    onSelectQuizAnswer(opt);
                    if (isCorrect) playChime("fanfare");
                    else playChime("click");
                  }}
                  className={`p-3 rounded-xl border font-bold text-xs sm:text-sm text-left transition-all cursor-pointer ${btnStyle}`}
                >
                  {opt}
                </button>
              );
            })}
          </div>
          {quizAnswer && (
            <div
              className={`p-2.5 rounded-xl border text-xs font-semibold flex items-center justify-between gap-2 ${
                quizAnswer === currentSlide.content.quiz.answer
                  ? "bg-emerald-50 border-emerald-200 text-emerald-900"
                  : "bg-amber-50 border-amber-200 text-amber-900"
              }`}
            >
              <span>
                {quizAnswer === currentSlide.content.quiz.answer
                  ? `✅ সঠিক উত্তর! ${currentSlide.content.quiz.hint || ""}`
                  : `💡 ইঙ্গিত: ${currentSlide.content.quiz.hint || `সঠিক উত্তর: ${currentSlide.content.quiz.answer}`}`}
              </span>
              <button
                type="button"
                onClick={() => onSelectQuizAnswer(null)}
                className="text-[11px] underline font-bold shrink-0 cursor-pointer"
              >
                আবার চেষ্টা
              </button>
            </div>
          )}
        </div>
      )}

      {/* 🤔 Schema-Driven Classroom Debate / Moral Compass */}
      {activeDebate && (
        <div className="p-4 rounded-2xl bg-purple-50/80 border-2 border-purple-200/80 shadow-xs space-y-3">
          <div className="flex items-center justify-between gap-2 flex-wrap">
            <span className="text-xs font-bold uppercase text-purple-900 tracking-wider flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-purple-600 shrink-0" />
              <span>{activeDebate.title || "🤔 মোরাল কম্পাস: নৈতিক সিদ্ধান্ত (Moral Dilemma)"}</span>
            </span>
            <span className="text-[11px] font-bold text-purple-700 bg-white/90 px-2 py-0.5 rounded-full border border-purple-200">
              শ্রেণিকক্ষে বিতর্ক
            </span>
          </div>
          <p className="text-xs sm:text-sm font-bold text-slate-800">
            &quot;{activeDebate.question}&quot;
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={() => {
                onSelectMoralVote("help");
                playChime("fanfare");
                fireConfetti({ particleCount: 35, spread: 60, origin: { y: 0.6 } });
              }}
              className={`p-3 rounded-xl border text-left transition-all active:scale-95 cursor-pointer ${
                moralVote === "help"
                  ? "bg-emerald-600 text-white border-emerald-700 shadow-md ring-2 ring-emerald-400 font-bold"
                  : "bg-white text-slate-800 border-slate-200 hover:bg-emerald-50 hover:border-emerald-300 font-semibold"
              }`}
            >
              <div className="flex items-center justify-between text-xs sm:text-sm gap-2">
                <span>{activeDebate.optionA.label}</span>
                {moralVote && (
                  <span className="font-mono font-bold text-xs shrink-0">
                    {activeDebate.optionA.statLabel}
                  </span>
                )}
              </div>
              <p
                className={`text-[11px] mt-1 ${
                  moralVote === "help" ? "text-emerald-100" : "text-slate-500"
                }`}
              >
                {activeDebate.optionA.reason}
              </p>
            </button>

            <button
              type="button"
              onClick={() => {
                onSelectMoralVote("strict");
                playChime("click");
                fireConfetti({ particleCount: 20, spread: 40, origin: { y: 0.6 } });
              }}
              className={`p-3 rounded-xl border text-left transition-all active:scale-95 cursor-pointer ${
                moralVote === "strict"
                  ? "bg-amber-600 text-white border-amber-700 shadow-md ring-2 ring-amber-400 font-bold"
                  : "bg-white text-slate-800 border-slate-200 hover:bg-amber-50 hover:border-amber-300 font-semibold"
              }`}
            >
              <div className="flex items-center justify-between text-xs sm:text-sm gap-2">
                <span>{activeDebate.optionB.label}</span>
                {moralVote && (
                  <span className="font-mono font-bold text-xs shrink-0">
                    {activeDebate.optionB.statLabel}
                  </span>
                )}
              </div>
              <p
                className={`text-[11px] mt-1 ${
                  moralVote === "strict" ? "text-amber-100" : "text-slate-500"
                }`}
              >
                {activeDebate.optionB.reason}
              </p>
            </button>
          </div>

          {moralVote && (
            <div className="p-2.5 rounded-xl bg-white/90 border border-purple-200 text-xs font-semibold text-purple-900 flex items-center justify-between gap-2 animate-fade-in">
              <span>
                {isStudentMode
                  ? "💡 মূল ভাবনা: উভয় যুক্তি মনোযোগ দিয়ে পড়ে নিজের মতামত যাচাই করো!"
                  : `💡 শিক্ষক সহায়িকা নোট: ${
                      activeDebate.teacherTip ||
                      "উভয় উত্তরেরই যৌক্তিক ভিত্তি রয়েছে। শিক্ষার্থীদের যুক্তি উপস্থাপনের সুযোগ দিন!"
                    }`}
              </span>
              <button
                type="button"
                onClick={() => onSelectMoralVote(null)}
                className="text-[11px] text-purple-600 hover:underline shrink-0 font-bold cursor-pointer"
              >
                ভোট রিসেট
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
