"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import { X, Play, Pause, ChevronLeft, ChevronRight, Volume2, Shuffle, RefreshCw } from "lucide-react";
import { BornomalaItem } from "@/data/bornomalaData";
import { EnglishAlphabetItem } from "@/data/englishAlphabetData";
import { safeSpeak, stopSpeech, unlockMobileAudio } from "@/utils/mobileSpeech";
import {
  getBornomalaAssetKey,
  getBornomalaRhymeTtsText,
} from "@/utils/bornomalaSpeech";
import { playPopSound } from "@/utils/bornomalaAudio";
import { applyShuffledIdOrder, shuffleOrder } from "@/utils/bornomalaOrder";
import { toBnDigits } from "@/utils/bnDigits";
import { Button, IconButton } from "@/components/ui";

interface Props {
  items: (BornomalaItem | EnglishAlphabetItem)[];
  initialShuffledItems?: (BornomalaItem | EnglishAlphabetItem)[];
  isOpen: boolean;
  onClose: () => void;
  languageMode?: "bangla" | "english";
  teacherVoice?: "nabanita" | "pradeep" | "ana" | "guy";
}

export default function BornomalaFlashcardModal({
  items,
  initialShuffledItems,
  isOpen,
  onClose,
  languageMode = "bangla",
  teacherVoice,
}: Props) {
  const [index, setIndex] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [isShuffled, setIsShuffled] = useState<boolean>(
    Boolean(initialShuffledItems && initialShuffledItems.length > 0)
  );
  const [shuffledOrderIds, setShuffledOrderIds] = useState<string[]>(() =>
    initialShuffledItems ? initialShuffledItems.map((item) => item.id) : []
  );
  const advanceTimerRef = useRef<NodeJS.Timeout | null>(null);

  const activeItems = isShuffled
    ? applyShuffledIdOrder(items, shuffledOrderIds)
    : items;

  const safeLength = Math.max(1, activeItems.length);
  const safeIndex = index >= safeLength ? 0 : index;
  const currentItem = activeItems[safeIndex] || activeItems[0];
  const isEng = languageMode === "english" || (currentItem && (/[a-zA-Z]/.test(currentItem.char) || ("upperChar" in currentItem)));
  const isNum = currentItem?.type === "number";

  const clearAdvanceTimer = useCallback(() => {
    if (advanceTimerRef.current) {
      clearTimeout(advanceTimerRef.current);
      advanceTimerRef.current = null;
    }
  }, []);

  const handleClose = useCallback(() => {
    clearAdvanceTimer();
    setIsPlaying(false);
    stopSpeech();
    onClose();
  }, [clearAdvanceTimer, onClose]);

  const handleSpeakCurrent = useCallback(
    (item: BornomalaItem | EnglishAlphabetItem, onFinish?: () => void) => {
      const itemIsEng = /[a-zA-Z]/.test(item.char) || ("upperChar" in item);
      const text = getBornomalaRhymeTtsText(item);
      const assetKey = getBornomalaAssetKey(item, "rhyme");

      const resolvedVoice = itemIsEng
        ? teacherVoice === "guy" || teacherVoice === "pradeep"
          ? "guy"
          : "ana"
        : teacherVoice === "pradeep" || teacherVoice === "guy"
          ? "pradeep"
          : "nabanita";

      safeSpeak(text, {
        lang: itemIsEng ? "en-US" : "bn-BD",
        voice: resolvedVoice,
        rate: itemIsEng ? 0.88 : 0.85,
        assetKey,
        onEnd: () => onFinish?.(),
        onError: () => onFinish?.(),
      });
    },
    [teacherVoice]
  );

  // Autoplay loop synchronized with speech ending
  useEffect(() => {
    if (!isOpen || !isPlaying || !currentItem) {
      clearAdvanceTimer();
      stopSpeech();
      return;
    }

    handleSpeakCurrent(currentItem, () => {
      // Pause for 1.4s after teacher speech finishes before switching to next card
      clearAdvanceTimer();
      advanceTimerRef.current = setTimeout(() => {
        setIndex((prev) => (prev + 1) % safeLength);
      }, 1400);
    });

    return () => {
      clearAdvanceTimer();
    };
  }, [isPlaying, safeIndex, isOpen, safeLength, currentItem, handleSpeakCurrent, clearAdvanceTimer]);

  const handleNext = useCallback(() => {
    playPopSound();
    unlockMobileAudio({ primeSilent: true });
    clearAdvanceTimer();
    stopSpeech();
    const nextIdx = (safeIndex + 1) % safeLength;
    setIndex(nextIdx);
    if (!isPlaying && activeItems[nextIdx]) {
      handleSpeakCurrent(activeItems[nextIdx]);
    }
  }, [activeItems, clearAdvanceTimer, handleSpeakCurrent, isPlaying, safeIndex, safeLength]);

  const handlePrev = useCallback(() => {
    playPopSound();
    unlockMobileAudio({ primeSilent: true });
    clearAdvanceTimer();
    stopSpeech();
    const prevIdx = (safeIndex - 1 + safeLength) % safeLength;
    setIndex(prevIdx);
    if (!isPlaying && activeItems[prevIdx]) {
      handleSpeakCurrent(activeItems[prevIdx]);
    }
  }, [activeItems, clearAdvanceTimer, handleSpeakCurrent, isPlaying, safeIndex, safeLength]);

  const handleToggleShuffle = useCallback(() => {
    if (items.length <= 1) return;
    playPopSound();
    unlockMobileAudio({ primeSilent: true });
    clearAdvanceTimer();
    stopSpeech();

    if (isShuffled) {
      const sequentialIdx = currentItem
        ? items.findIndex((item) => item.id === currentItem.id)
        : 0;
      setIsShuffled(false);
      setIndex(sequentialIdx >= 0 ? sequentialIdx : 0);
    } else {
      const nextShuffled = shuffleOrder(items);
      setShuffledOrderIds(nextShuffled.map((item) => item.id));
      setIsShuffled(true);
      setIndex(0);
    }
  }, [clearAdvanceTimer, currentItem, isShuffled, items]);

  const handleReshuffle = useCallback(() => {
    if (items.length <= 1) return;
    playPopSound();
    unlockMobileAudio({ primeSilent: true });
    clearAdvanceTimer();
    stopSpeech();

    const nextShuffled = shuffleOrder(items);
    setShuffledOrderIds(nextShuffled.map((item) => item.id));
    setIsShuffled(true);
    setIndex(0);
  }, [clearAdvanceTimer, items]);

  // Keyboard navigation listeners: Escape to close, Arrows to flip, Space to speak
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      const targetTag = (e.target as HTMLElement)?.tagName?.toLowerCase();
      if (targetTag === "input" || targetTag === "textarea") return;

      if (e.key === "Escape") {
        e.preventDefault();
        handleClose();
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        handleNext();
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        handlePrev();
      } else if (e.key === " " || e.key === "Spacebar") {
        e.preventDefault();
        if (currentItem) {
          playPopSound();
          unlockMobileAudio({ primeSilent: true });
          handleSpeakCurrent(currentItem);
        }
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, handleClose, handleNext, handlePrev, currentItem, handleSpeakCurrent]);

  if (!isOpen || !currentItem) return null;

  return (
    <div 
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          handleClose();
        }
      }}
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-slate-950/85 backdrop-blur-md overflow-y-auto animate-in fade-in duration-200"
    >
      <div 
        className="bg-white rounded-3xl max-w-2xl w-full shadow-2xl border border-pink-200 overflow-hidden flex flex-col my-auto relative"
        role="dialog"
        aria-modal="true"
        aria-labelledby="flashcard-title"
      >
        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-2 px-4 sm:px-6 py-3.5 sm:py-4 border-b border-slate-200 bg-[#F8FAFC]">
          <div className="flex items-center gap-2 min-w-0">
            <span className="text-xl shrink-0" aria-hidden="true">🎴</span>
            <h3 id="flashcard-title" className="text-sm sm:text-base font-bold text-slate-900 truncate">
              <span className="hidden sm:inline">ক্লাসরুম </span>ফ্ল্যাশ কার্ড মোড (
              {isEng
                ? `${safeIndex + 1}/${activeItems.length}`
                : `${toBnDigits(safeIndex + 1)}/${toBnDigits(activeItems.length)}`}
              )
            </h3>
          </div>
          <div className="flex items-center gap-1.5 shrink-0">
            {activeItems.length > 1 && (
              <>
                <Button
                  variant={isShuffled ? "primary" : "secondary"}
                  size="sm"
                  leftIcon={<Shuffle className="w-3.5 h-3.5" />}
                  onClick={handleToggleShuffle}
                  aria-pressed={isShuffled}
                  title={
                    isEng
                      ? "Toggle shuffled card order"
                      : "ক্রমানুসার বা এলোমেলো (শাফল) মোড চালু/বন্ধ করুন"
                  }
                >
                  {isShuffled
                    ? isEng ? "Shuffled" : "এলোমেলো"
                    : isEng ? "Shuffle" : "শাফল"}
                </Button>
                {isShuffled && (
                  <IconButton
                    icon={<RefreshCw className="w-4 h-4" />}
                    ariaLabel={isEng ? "Reshuffle cards" : "আবার শাফল করুন"}
                    variant="secondary"
                    size="sm"
                    onClick={handleReshuffle}
                  />
                )}
              </>
            )}
            <IconButton
              icon={<X className="w-5 h-5" />}
              ariaLabel="ফ্ল্যাশ কার্ড বন্ধ করুন"
              variant="ghost"
              size="sm"
              onClick={handleClose}
            />
          </div>
        </div>

        {/* Big Interactive Card Body */}
        <div className="p-4 sm:p-10 md:p-12 text-center space-y-5 sm:space-y-6 bg-gradient-to-b from-white via-pink-50/30 to-purple-50/30">
          <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-10">
            <div className="w-24 h-24 xs:w-28 xs:h-28 sm:w-44 sm:h-44 px-2 rounded-3xl bg-pink-600 text-white flex items-center justify-center text-4xl xs:text-5xl sm:text-7xl font-black shadow-xl shadow-pink-500/20 border-4 border-pink-300 shrink-0 leading-none">
              {isEng && "displayPair" in currentItem ? (currentItem as EnglishAlphabetItem).displayPair : currentItem.char}
            </div>
            <div className="w-24 h-24 xs:w-28 xs:h-28 sm:w-40 sm:h-40 flex items-center justify-center text-5xl xs:text-6xl sm:text-8xl p-2 sm:p-4 bg-white rounded-3xl shadow-lg border border-pink-100 animate-bounce duration-1000 shrink-0">
              {currentItem.imageEmoji}
            </div>
          </div>

          <div className="space-y-2">
            <div className="inline-block px-3 py-1 rounded-full bg-pink-100 text-pink-800 text-xs font-bold">
              {currentItem.matraLabel || currentItem.type}
            </div>
            <h2 className="text-3xl sm:text-5xl font-black text-slate-900">
              {isEng
                ? isNum
                  ? `${currentItem.char} — ${currentItem.word}`
                  : `${currentItem.char} is for ${currentItem.word}`
                : isNum
                ? `${currentItem.char} — ${currentItem.word}`
                : `${currentItem.char}-তে ${currentItem.word}`}
            </h2>
            {isEng && "wordMeaningBn" in currentItem && (
              <p className="text-sm font-bold text-slate-600">
                বাংলা অর্থ: {(currentItem as EnglishAlphabetItem).wordMeaningBn}
              </p>
            )}
            <p className="text-base sm:text-xl font-bold text-pink-800 max-w-md mx-auto">
              &quot;{currentItem.rhyme}&quot;
            </p>
            {isEng && "rhymeBn" in currentItem && (
              <p className="text-xs sm:text-sm font-medium text-slate-500">
                {(currentItem as EnglishAlphabetItem).rhymeBn}
              </p>
            )}
            {"breakdown" in currentItem && currentItem.breakdown && (
              <p className="text-sm font-semibold text-purple-700 bg-purple-50 py-1.5 px-3 rounded-xl inline-block">
                গঠন: {(currentItem as BornomalaItem).breakdown}
              </p>
            )}
          </div>

          {/* Audio Button */}
          <div>
            <Button
              variant="play-green"
              leftIcon={<Volume2 className="w-5 h-5" />}
              onClick={() => {
                unlockMobileAudio({ primeSilent: true });
                handleSpeakCurrent(currentItem);
              }}
            >
              উচ্চারণ ও ছড়া শোনো
            </Button>
          </div>
        </div>

        {/* Footer Navigation Bar */}
        <div className="flex flex-wrap items-center justify-between gap-2 px-6 py-4 border-t border-slate-200 bg-slate-50">
          <Button
            variant="secondary"
            size="md"
            leftIcon={<ChevronLeft className="w-4 h-4" />}
            onClick={handlePrev}
            title="আগের বর্ণ (কিবোর্ড: ⬅️)"
          >
            আগের বর্ণ
          </Button>

          <div className="flex items-center gap-2">
            <Button
              variant={isPlaying ? "play-marigold" : "ink"}
              size="md"
              leftIcon={isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
              onClick={() => {
                playPopSound();
                unlockMobileAudio({ primeSilent: true });
                setIsPlaying(!isPlaying);
              }}
              aria-pressed={isPlaying}
              className={isPlaying ? "h-11 px-5 text-sm rounded-[12px]" : undefined}
            >
              {isPlaying ? "বিরতি দাও" : "অটোপ্লে (স্মার্টবোর্ড)"}
            </Button>
            <span className="text-[11px] font-medium text-slate-400 hidden md:inline-block">
              কিবোর্ড: ⬅️ ➡️ • Space উচ্চারণ
            </span>
          </div>

          <Button
            variant="secondary"
            size="md"
            rightIcon={<ChevronRight className="w-4 h-4 pp-arrow" />}
            onClick={handleNext}
            title="পরের বর্ণ (কিবোর্ড: ➡️)"
          >
            পরের বর্ণ
          </Button>
        </div>
      </div>
    </div>
  );
}
