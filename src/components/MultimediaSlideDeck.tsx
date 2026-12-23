"use client";

import { useState, useEffect, useRef } from "react";
import dynamic from "next/dynamic";
import {
  ChevronLeft,
  ChevronRight,
  Maximize2,
  Minimize2,
  Volume2,
  Download,
  Clock,
  GraduationCap,
  Sparkles,
  Music,
  PenTool,
  RotateCcw,
  Play,
  Pause,
  FileText,
  X,
  ChevronDown,
  Mic,
  Puzzle,
  Trophy,
  Eye,
  EyeOff,
  Languages,
  Wind,
  BookOpen,
  LayoutList,
  Columns2,
  Image as ImageIcon,
} from "lucide-react";
import type { SlideDeck, SlideItem, SyllableWord } from "@/data/slidesTypes";
import {
  DEFAULT_SLIDE_DECK,
  DEFAULT_SLIDE_DECK_ID,
  SLIDE_DECK_MANIFEST_BY_ID,
  getCachedSlideDeck,
  loadSlideDeck,
  resolveSlideDeckId,
} from "@/data/slidesRegistry";
import { WORD_BANGLA_MAP } from "@/data/slideWordDictionary";
import {
  cancelLookaheadSpeech,
  isMobileBrowser,
  peekDecodedExpressiveBundle,
  playExpressiveSegment,
  preloadExpressiveSegment,
  safeSpeak,
  stopSpeech,
  unlockMobileAudio,
} from "@/utils/mobileSpeech";
import type { ExpressiveSegment } from "@/utils/prosodyAnalyzer";
import {
  buildSlideSentenceSegment,
  tokenizeSlideSentence,
} from "@/utils/slideSpeechSync";
import { Button, IconButton, SegmentedControl, AudioButton } from "@/components/ui";
import { toBnDigits } from "@/utils/bnDigits";
import SlideInteractiveActivities from "./SlideInteractiveActivities";
import SlideVisualStageHost, { DynamicActivityColoringCanvas } from "./slides/SlideVisualStageHost";
import type { ModalClassFilter, ModalSubjectFilter } from "./slides/SlideLessonSelectorModal";
import {
  SlideSentencePuzzleModal,
  SlideSyllableInspectorModal,
  SlideTeacherGuideDrawer,
  SlideTeamScoreboard,
} from "./slides/SlideDialogs";

const DynamicSlideSmartMarkerOverlay = dynamic(
  () => import("./slides/SlideSmartMarkerOverlay"),
  { ssr: false }
);

const DynamicSlideWorksheetModal = dynamic(
  () => import("./slides/SlideWorksheetModal"),
  { ssr: false }
);

const DynamicSlideLessonSelectorModal = dynamic(
  () => import("./slides/SlideLessonSelectorModal"),
  { ssr: false }
);

const fireConfetti = (opts: Record<string, unknown>) => {
  void import("canvas-confetti").then((m) => m.default(opts));
};

type WebkitFullscreenDocument = Document & {
  webkitFullscreenElement?: Element | null;
  webkitExitFullscreen?: () => Promise<void> | void;
};

type WebkitFullscreenElement = HTMLElement & {
  webkitRequestFullscreen?: () => Promise<void> | void;
};

type WebkitAudioWindow = Window & {
  webkitAudioContext?: typeof AudioContext;
};

export interface MultimediaSlideDeckProps {
  mode?: "student" | "teacher";
}

export default function MultimediaSlideDeck({ mode = "teacher" }: MultimediaSlideDeckProps = {}) {
  const isStudentMode = mode === "student";
  const [selectedDeckId, setSelectedDeckId] = useState<string>("introducing-jerin");
  const [isDeckSelectorOpen, setIsDeckSelectorOpen] = useState<boolean>(false);
  const [currentSlideIndex, setCurrentSlideIndex] = useState<number>(0);
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);
  const [isZenMode, setIsZenMode] = useState<boolean>(false);
  const deckContainerRef = useRef<HTMLElement | null>(null);
  const [isTeacherNotesExpanded, setIsTeacherNotesExpanded] = useState<boolean>(false);
  const [isSpeaking, setIsSpeaking] = useState<boolean>(false);
  const [sfxEnabled, setSfxEnabled] = useState<boolean>(true);

  // Dual Accent Engine & Speed Control
  const [accentMode, setAccentMode] = useState<"bd" | "intl">("bd"); // Default: Bangladeshi Classroom Phonics
  const [speechSpeed, setSpeechSpeed] = useState<0.25 | 0.5 | 0.7 | 0.85>(0.5); // Default: 0.5x (Ultra-slow Phonics)

  // Real-time Synchronized Word Karaoke Tracking
  const [activeSentenceIndex, setActiveSentenceIndex] = useState<number | null>(null);
  const [activeWordIndex, setActiveWordIndex] = useState<number | null>(null);

  // Robust Audio Engine: Edge Neural TTS WordBoundary Sync & Speech Anchoring
  const activeUtteranceRef = useRef<SpeechSynthesisUtterance | null>(null);
  const playbackTokenRef = useRef<number>(0);
  const lookaheadScheduledPosRef = useRef<number | null>(null);
  const pauseBetweenTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const audioStreamPlayerRef = useRef<HTMLAudioElement | null>(null);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const speechRecognitionRef = useRef<any>(null);
  const [isBanglaSpeaking, setIsBanglaSpeaking] = useState<boolean>(false);

  // Lesson Picker Filter & Search State
  const [modalClassFilter, setModalClassFilter] = useState<ModalClassFilter>("all");
  const [modalSubjectFilter, setModalSubjectFilter] = useState<ModalSubjectFilter>("all");
  const [modalSearchQuery, setModalSearchQuery] = useState<string>("");

  // Active word in Syllable Phonics Inspector modal
  const [inspectedWord, setInspectedWord] = useState<SyllableWord | null>(null);

  // Teacher Smart Marker / Annotation Suite (Lazy-loaded overlay)
  const [isPenActive, setIsPenActive] = useState<boolean>(false);
  const [hasOpenedMarker, setHasOpenedMarker] = useState<boolean>(false);
  const [isDrawing, setIsDrawing] = useState<boolean>(false);

  // Classroom Countdown Timer
  const [timerSeconds, setTimerSeconds] = useState<number>(180); // 3 minutes default
  const [isTimerRunning, setIsTimerRunning] = useState<boolean>(false);
  const [showTimerWidget, setShowTimerWidget] = useState<boolean>(false);

  // 🌟 10 Content Interactive Features States
  // 1. Voice Practice (Speak & Score with Mic)
  const [activeMicSentence, setActiveMicSentence] = useState<number | null>(null);
  const [speechFeedback, setSpeechFeedback] = useState<{ sentenceIdx: number; score: number; text: string; status: "listening" | "success" | "retry" } | null>(null);

  // 2. Dynamic Character Roleplay Mode (keyed per slide so teams auto-reset cleanly)
  const [roleplayState, setRoleplayState] = useState<{ key: string; mode: string }>({
    key: "",
    mode: "none",
  });
  const hasHydratedSlidePrefsRef = useRef<boolean>(false);

  // 3. Sentence Builder Puzzle
  const [showSentencePuzzle, setShowSentencePuzzle] = useState<boolean>(false);
  const [puzzleTargetSentence, setPuzzleTargetSentence] = useState<string>("");
  const [scrambledWords, setScrambledWords] = useState<Array<{ id: string; word: string }>>([]);
  const [userBuiltWords, setUserBuiltWords] = useState<Array<{ id: string; word: string }>>([]);
  const [puzzleSolved, setPuzzleSolved] = useState<boolean>(false);

  // 5. Memory Blinder (Cloze hide words)
  const [isMemoryBlinderActive, setIsMemoryBlinderActive] = useState<boolean>(false);
  const [revealedWords, setRevealedWords] = useState<{ [key: string]: boolean }>({});

  // 6. Classroom Team Battle Scoreboard
  const [showScoreboard, setShowScoreboard] = useState<boolean>(false);
  const [teamShaplaScore, setTeamShaplaScore] = useState<number>(0);
  const [teamGolapScore, setTeamGolapScore] = useState<number>(0);
  const [scoreboardWinner, setScoreboardWinner] = useState<string | null>(null);

  // 7. Ambient Story Soundscape
  const [isAmbiencePlaying, setIsAmbiencePlaying] = useState<boolean>(false);
  const ambienceOscRef = useRef<OscillatorNode | null>(null);

  // 8. Dual-Language Interlinear Translation
  const [showInterlinear, setShowInterlinear] = useState<boolean>(false);

  // Story Reading Presentation Layout Mode (Natural Paragraph vs Focus Sentence Cards)
  const [storyLayoutMode, setStoryLayoutMode] = useState<"paragraph" | "strips">("paragraph");

  // 3-in-1 Story Presentation Layout Mode (Split-View 50/50, Full Theater Scene, Full-Width Reading)
  const [storyViewMode, setStoryViewMode] = useState<"split" | "visual" | "text">("split");

  // Story Sub-tab Mode (Reading vs Roleplay Dialogue - Option ক)
  const [activeStorySubTab, setActiveStorySubTab] = useState<"reading" | "roleplay">("reading");

  // 9. Interactive Moral Compass / Classroom Debate Decision (keyed per slide)
  const [moralVoteState, setMoralVoteState] = useState<{
    key: string;
    vote: "help" | "strict" | null;
  }>({ key: "", vote: null });

  // Sorting Game State (Slide 6 & 7)
  const [sortedItems, setSortedItems] = useState<{ [id: string]: string }>({});
  const [quizState, setQuizState] = useState<{ key: string; answer: string | null }>({
    key: "",
    answer: null,
  });

  // Punctuation Game State (Slide 8)
  const [punctuationAnswers, setPunctuationAnswers] = useState<{ [id: string]: string }>({});

  // Worksheet Print Modal
  const [showWorksheetModal, setShowWorksheetModal] = useState<boolean>(false);

  // Snowflake Canvas ref for winter scene
  const snowCanvasRef = useRef<HTMLCanvasElement | null>(null);

  const [loadedDeck, setLoadedDeck] = useState<SlideDeck>(DEFAULT_SLIDE_DECK);
  const [isDeckLoading, setIsDeckLoading] = useState<boolean>(false);
  const deckLoadSeqRef = useRef<number>(0);

  const activeDeck: SlideDeck = loadedDeck;
  const activeHeaderMeta = SLIDE_DECK_MANIFEST_BY_ID[selectedDeckId] || activeDeck;
  const currentSlide: SlideItem = activeDeck.slides[currentSlideIndex] || activeDeck.slides[0];
  const totalSlides = activeDeck.slides.length;
  const slideStateKey = `${activeDeck.id}::${currentSlideIndex}`;

  const selectAndLoadDeck = (deckId: string, targetSlideIdx = 0) => {
    const cached = getCachedSlideDeck(deckId);
    if (cached) {
      const clampedIdx = Math.min(Math.max(0, targetSlideIdx), Math.max(0, cached.slides.length - 1));
      setLoadedDeck(cached);
      setSelectedDeckId(cached.id);
      setCurrentSlideIndex(clampedIdx);
      setIsDeckLoading(false);
      return;
    }

    const seq = ++deckLoadSeqRef.current;
    setSelectedDeckId(deckId);
    setIsDeckLoading(true);
    void loadSlideDeck(deckId)
      .then((deck) => {
        if (deckLoadSeqRef.current !== seq) return;
        const clampedIdx = Math.min(Math.max(0, targetSlideIdx), Math.max(0, deck.slides.length - 1));
        setLoadedDeck(deck);
        setSelectedDeckId(deck.id);
        setCurrentSlideIndex(clampedIdx);
        setIsDeckLoading(false);
      })
      .catch(() => {
        if (deckLoadSeqRef.current !== seq) return;
        setIsDeckLoading(false);
      });
  };

  const roleplayMode = roleplayState.key === slideStateKey ? roleplayState.mode : "none";
  const setRoleplayMode = (mode: string) => setRoleplayState({ key: slideStateKey, mode });

  const quizAnswer = quizState.key === slideStateKey ? quizState.answer : null;
  const setQuizAnswer = (answer: string | null) => setQuizState({ key: slideStateKey, answer });

  const moralVote = moralVoteState.key === slideStateKey ? moralVoteState.vote : null;
  const setMoralVote = (vote: "help" | "strict" | null) =>
    setMoralVoteState({ key: slideStateKey, vote });

  // Reusable sound chime helper using Web Audio API (Mobile-Safe Singleton)
  const audioCtxRef = useRef<AudioContext | null>(null);

  const playChime = (type: "correct" | "click" | "fanfare" | "pop" | "wrong") => {
    if (!sfxEnabled || typeof window === "undefined") return;
    try {
      if (!audioCtxRef.current) {
        audioCtxRef.current = new (window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext)();
      }
      const audioCtx = audioCtxRef.current;
      if (audioCtx.state === "suspended") {
        audioCtx.resume().catch(() => {});
      }

      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.connect(gain);
      gain.connect(audioCtx.destination);

      if (type === "correct") {
        osc.frequency.setValueAtTime(523.25, audioCtx.currentTime); // C5
        osc.frequency.exponentialRampToValueAtTime(659.25, audioCtx.currentTime + 0.15); // E5
        gain.gain.setValueAtTime(0.15, audioCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.3);
        osc.start();
        osc.stop(audioCtx.currentTime + 0.3);
      } else if (type === "click") {
        osc.frequency.setValueAtTime(400, audioCtx.currentTime);
        gain.gain.setValueAtTime(0.08, audioCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.08);
        osc.start();
        osc.stop(audioCtx.currentTime + 0.08);
      } else if (type === "pop") {
        // High-pitched pleasant bubble pop (700Hz -> 1250Hz)
        osc.type = "sine";
        osc.frequency.setValueAtTime(700, audioCtx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(1250, audioCtx.currentTime + 0.08);
        gain.gain.setValueAtTime(0.12, audioCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.09);
        osc.start();
        osc.stop(audioCtx.currentTime + 0.09);
      } else if (type === "wrong") {
        // Soft downward chime for retry (240Hz -> 140Hz)
        osc.type = "triangle";
        osc.frequency.setValueAtTime(240, audioCtx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(140, audioCtx.currentTime + 0.22);
        gain.gain.setValueAtTime(0.1, audioCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.24);
        osc.start();
        osc.stop(audioCtx.currentTime + 0.24);
      } else if (type === "fanfare") {
        const now = audioCtx.currentTime;
        [523.25, 659.25, 783.99, 1046.5].forEach((freq, i) => {
          const o = audioCtx.createOscillator();
          const g = audioCtx.createGain();
          o.connect(g);
          g.connect(audioCtx.destination);
          o.frequency.value = freq;
          g.gain.setValueAtTime(0.1, now + i * 0.1);
          g.gain.exponentialRampToValueAtTime(0.01, now + i * 0.1 + 0.3);
          o.start(now + i * 0.1);
          o.stop(now + i * 0.1 + 0.3);
        });
      }
    } catch {
      // AudioContext not allowed or not supported on this device
    }
  };


  // Countdown timer interval
  useEffect(() => {
    let timer: NodeJS.Timeout | null = null;
    if (isTimerRunning && timerSeconds > 0) {
      timer = setInterval(() => {
        setTimerSeconds((prev) => {
          if (prev <= 1) {
            setIsTimerRunning(false);
            playChime("fanfare");
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => {
      if (timer) clearInterval(timer);
    };
  }, [isTimerRunning, timerSeconds]);

  // Snowfall Particle Animation for Winter scenes (Slide 5)
  useEffect(() => {
    if (currentSlide.sceneType !== "winter") return;
    const canvas = snowCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrame: number;
    canvas.width = canvas.parentElement?.clientWidth || 800;
    canvas.height = canvas.parentElement?.clientHeight || 450;

    const snowflakes = Array.from({ length: 65 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      radius: Math.random() * 3 + 1,
      density: Math.random() * 1.5 + 0.5,
      alpha: Math.random() * 0.7 + 0.3
    }));

    const renderSnow = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = "rgba(255, 255, 255, 0.85)";

      snowflakes.forEach((f) => {
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(220, 240, 255, ${f.alpha})`;
        ctx.fill();

        f.y += f.density;
        f.x += Math.sin(f.y * 0.02) * 0.5;

        if (f.y > canvas.height) {
          f.y = -5;
          f.x = Math.random() * canvas.width;
        }
      });

      animationFrame = requestAnimationFrame(renderSnow);
    };

    renderSnow();

    const handleResize = () => {
      if (!canvas || !canvas.parentElement) return;
      canvas.width = canvas.parentElement.clientWidth;
      canvas.height = canvas.parentElement.clientHeight;
    };
    window.addEventListener("resize", handleResize);

    return () => {
      cancelAnimationFrame(animationFrame);
      window.removeEventListener("resize", handleResize);
    };
  }, [currentSlide.sceneType]);

  // Pre-fetch voices on mount (critical for mobile Chrome & iOS Safari)
  useEffect(() => {
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.getVoices();
      const onVoicesChanged = () => {
        window.speechSynthesis.getVoices();
      };
      window.speechSynthesis.onvoiceschanged = onVoicesChanged;
      return () => {
        if ("speechSynthesis" in window) {
          window.speechSynthesis.onvoiceschanged = null;
        }
      };
    }
  }, []);

  // Helper to pick best available English system voice on this device
  const getDeviceVoiceAndLang = (mode: "bd" | "intl") => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) {
      return { voice: null, lang: "en-US", hasEnglishVoice: false };
    }
    const voices = window.speechSynthesis.getVoices() || [];
    let chosen: SpeechSynthesisVoice | null = null;

    if (mode === "bd") {
      chosen =
        voices.find(
          (v) =>
            v.lang.includes("en-IN") ||
            v.name.includes("India") ||
            v.name.includes("Ravi") ||
            v.name.includes("Heera")
        ) ||
        voices.find((v) => v.lang.startsWith("en-GB")) ||
        voices.find((v) => v.lang.startsWith("en")) ||
        null;
    } else {
      chosen =
        voices.find(
          (v) =>
            (v.lang.startsWith("en-US") || v.lang.startsWith("en-GB")) &&
            (v.name.includes("Natural") || v.name.includes("Google") || v.name.includes("Online"))
        ) ||
        voices.find((v) => v.lang.startsWith("en-US") || v.lang.startsWith("en-GB")) ||
        voices.find((v) => v.lang.startsWith("en")) ||
        null;
    }

    return {
      voice: chosen,
      lang: chosen ? chosen.lang : mode === "bd" ? "en-IN" : "en-US",
      hasEnglishVoice: Boolean(chosen),
    };
  };

  // Safe speed for mobile TTS engines (Android Google TTS crashes if rate < 0.5)
  const getSafeSpeed = (spd: number) => {
    if (isMobileBrowser()) {
      return Math.max(0.5, spd);
    }
    return spd;
  };

  // Stop all active audio streams, syntheses, karaoke timers, and mic recognition
  const stopAllSpeech = () => {
    playbackTokenRef.current += 1;
    lookaheadScheduledPosRef.current = null;
    if (pauseBetweenTimerRef.current) {
      clearTimeout(pauseBetweenTimerRef.current);
      pauseBetweenTimerRef.current = null;
    }
    cancelLookaheadSpeech();
    stopSpeech();
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      try {
        window.speechSynthesis.cancel();
      } catch {}
    }
    if (audioStreamPlayerRef.current) {
      try {
        audioStreamPlayerRef.current.pause();
        audioStreamPlayerRef.current.currentTime = 0;
      } catch {}
      audioStreamPlayerRef.current = null;
    }
    if (speechRecognitionRef.current) {
      try {
        speechRecognitionRef.current.abort();
      } catch {}
      speechRecognitionRef.current = null;
    }
    activeUtteranceRef.current = null;
    setIsSpeaking(false);
    setIsBanglaSpeaking(false);
    setActiveSentenceIndex(null);
    setActiveWordIndex(null);
    setActiveMicSentence(null);
  };

  // Cleanup all audio streams, Web Audio oscillators, and mic recognition when leaving /slides
  useEffect(() => {
    return () => {
      playbackTokenRef.current += 1;
      lookaheadScheduledPosRef.current = null;
      if (pauseBetweenTimerRef.current) {
        clearTimeout(pauseBetweenTimerRef.current);
        pauseBetweenTimerRef.current = null;
      }
      cancelLookaheadSpeech();
      stopSpeech();
      if (typeof window !== "undefined" && "speechSynthesis" in window) {
        try {
          window.speechSynthesis.cancel();
        } catch {}
      }
      if (audioStreamPlayerRef.current) {
        try {
          audioStreamPlayerRef.current.pause();
        } catch {}
        audioStreamPlayerRef.current = null;
      }
      if (speechRecognitionRef.current) {
        try {
          speechRecognitionRef.current.abort();
        } catch {}
        speechRecognitionRef.current = null;
      }
      if (ambienceOscRef.current) {
        try {
          ambienceOscRef.current.stop();
        } catch {}
        ambienceOscRef.current = null;
      }
      if (audioCtxRef.current) {
        try {
          audioCtxRef.current.close();
        } catch {}
        audioCtxRef.current = null;
      }
    };
  }, []);

  // Hydrate initial deck, slide, and classroom studio preferences from URL (?deck=&slide=) & localStorage
  useEffect(() => {
    if (typeof window === "undefined") return;
    const params = new URLSearchParams(window.location.search);
    const urlDeck = params.get("deck");
    const urlSlideRaw = Number.parseInt(params.get("slide") || "", 10);

    let saved: {
      deckId?: string;
      slideIndex?: number;
      accentMode?: "bd" | "intl";
      speechSpeed?: 0.25 | 0.5 | 0.7 | 0.85;
      storyViewMode?: "split" | "visual" | "text";
      teamShaplaScore?: number;
      teamGolapScore?: number;
    } | null = null;

    try {
      const raw = window.localStorage.getItem("pp_slides_state_v1");
      if (raw) saved = JSON.parse(raw);
    } catch {}

    const mappedUrlDeck = resolveSlideDeckId(urlDeck);
    const mappedSavedDeck = resolveSlideDeckId(saved?.deckId);
    const resolvedDeckId = mappedUrlDeck ?? mappedSavedDeck ?? DEFAULT_SLIDE_DECK_ID;

    const manifestTotalSlides =
      SLIDE_DECK_MANIFEST_BY_ID[resolvedDeckId]?.totalSlides ?? DEFAULT_SLIDE_DECK.slides.length;
    const maxIdx = Math.max(0, manifestTotalSlides - 1);

    let resolvedSlideIdx = 0;
    if (mappedUrlDeck) {
      if (Number.isFinite(urlSlideRaw) && urlSlideRaw >= 1) {
        resolvedSlideIdx = Math.min(urlSlideRaw - 1, maxIdx);
      }
    } else if (Number.isFinite(urlSlideRaw) && urlSlideRaw >= 1) {
      resolvedSlideIdx = Math.min(urlSlideRaw - 1, maxIdx);
    } else if (typeof saved?.slideIndex === "number" && saved.slideIndex >= 0) {
      resolvedSlideIdx = Math.min(saved.slideIndex, maxIdx);
    }

    queueMicrotask(() => {
      if (saved?.accentMode === "bd" || saved?.accentMode === "intl") {
        setAccentMode(saved.accentMode);
      }
      if (
        saved?.speechSpeed === 0.25 ||
        saved?.speechSpeed === 0.5 ||
        saved?.speechSpeed === 0.7 ||
        saved?.speechSpeed === 0.85
      ) {
        setSpeechSpeed(saved.speechSpeed);
      }
      if (
        saved?.storyViewMode === "split" ||
        saved?.storyViewMode === "visual" ||
        saved?.storyViewMode === "text"
      ) {
        setStoryViewMode(saved.storyViewMode);
      }
      if (typeof saved?.teamShaplaScore === "number" && saved.teamShaplaScore >= 0) {
        setTeamShaplaScore(saved.teamShaplaScore);
      }
      if (typeof saved?.teamGolapScore === "number" && saved.teamGolapScore >= 0) {
        setTeamGolapScore(saved.teamGolapScore);
      }

      const cached = getCachedSlideDeck(resolvedDeckId);
      if (cached) {
        setLoadedDeck(cached);
        setSelectedDeckId(cached.id);
        setCurrentSlideIndex(Math.min(resolvedSlideIdx, Math.max(0, cached.slides.length - 1)));
        setIsDeckLoading(false);
        hasHydratedSlidePrefsRef.current = true;
      } else {
        const seq = ++deckLoadSeqRef.current;
        setSelectedDeckId(resolvedDeckId);
        setIsDeckLoading(true);
        void loadSlideDeck(resolvedDeckId)
          .then((deck) => {
            if (deckLoadSeqRef.current !== seq) return;
            setLoadedDeck(deck);
            setSelectedDeckId(deck.id);
            setCurrentSlideIndex(Math.min(resolvedSlideIdx, Math.max(0, deck.slides.length - 1)));
            setIsDeckLoading(false);
            hasHydratedSlidePrefsRef.current = true;
          })
          .catch(() => {
            if (deckLoadSeqRef.current !== seq) return;
            setIsDeckLoading(false);
            hasHydratedSlidePrefsRef.current = true;
          });
      }
    });
  }, []);

  // Persist active deck/slide to URL query params (?deck=&slide=) & localStorage
  useEffect(() => {
    if (
      typeof window === "undefined" ||
      !hasHydratedSlidePrefsRef.current ||
      isDeckLoading ||
      activeDeck.id !== selectedDeckId
    ) {
      return;
    }

    try {
      window.localStorage.setItem(
        "pp_slides_state_v1",
        JSON.stringify({
          deckId: activeDeck.id,
          slideIndex: currentSlideIndex,
          accentMode,
          speechSpeed,
          storyViewMode,
          teamShaplaScore,
          teamGolapScore,
        })
      );
    } catch {}

    try {
      const url = new URL(window.location.href);
      const desiredSlide = String(currentSlideIndex + 1);
      if (
        url.searchParams.get("deck") !== activeDeck.id ||
        url.searchParams.get("slide") !== desiredSlide
      ) {
        url.searchParams.set("deck", activeDeck.id);
        url.searchParams.set("slide", desiredSlide);
        window.history.replaceState(null, "", `${url.pathname}?${url.searchParams.toString()}`);
      }
    } catch {}
  }, [
    activeDeck.id,
    selectedDeckId,
    isDeckLoading,
    currentSlideIndex,
    accentMode,
    speechSpeed,
    storyViewMode,
    teamShaplaScore,
    teamGolapScore,
  ]);

  // Auto-stop speech on slide change or deck switch
  useEffect(() => {
    const id = window.setTimeout(() => {
      stopAllSpeech();
    }, 0);
    return () => window.clearTimeout(id);
  }, [selectedDeckId, currentSlideIndex]);

  // Stream Microsoft Edge Neural Bengali Voice (/api/tts with offline cache & watchdog)
  const speakBangla = (text: string) => {
    stopAllSpeech();
    unlockMobileAudio();
    setIsBanglaSpeaking(true);
    safeSpeak(text, {
      lang: "bn-BD",
      voice: "nabanita",
      rate: 0.9,
      onEnd: () => setIsBanglaSpeaking(false),
      onError: () => setIsBanglaSpeaking(false),
    });
  };

  // Play a queue of slide sentences/dialogues using millisecond WordBoundary karaoke sync + lookahead preloading
  const playSegmentQueue = (
    segments: ExpressiveSegment[],
    onQueueComplete?: () => void
  ) => {
    if (typeof window === "undefined" || segments.length === 0) return;

    stopAllSpeech();
    unlockMobileAudio();

    const token = playbackTokenRef.current;
    setIsSpeaking(true);

    const runAt = (pos: number, scheduleAtCtxTime?: number) => {
      if (playbackTokenRef.current !== token) return;
      if (pos >= segments.length) {
        stopAllSpeech();
        onQueueComplete?.();
        return;
      }

      const seg = segments[pos];
      if (!seg.text.trim()) {
        runAt(pos + 1);
        return;
      }

      // Preload next 2 sentences in background for seamless transitions
      if (segments[pos + 1]) preloadExpressiveSegment(segments[pos + 1]);
      if (segments[pos + 2]) preloadExpressiveSegment(segments[pos + 2]);

      const lineIndex = seg.lineIndices[0] ?? 0;
      const firstWordIdx = seg.wordTargets[0]?.wordIndex ?? 0;

      if (scheduleAtCtxTime === undefined) {
        setActiveSentenceIndex(lineIndex);
        setActiveWordIndex(firstWordIdx);
      }

      playExpressiveSegment(
        seg,
        {
          onStart: () => {
            if (playbackTokenRef.current !== token) return;
            setIsSpeaking(true);
            setActiveSentenceIndex(lineIndex);
            setActiveWordIndex(firstWordIdx);
          },
          onWordHighlight: (highlightedLineIdx, highlightedWordIdx) => {
            if (playbackTokenRef.current !== token) return;
            setActiveSentenceIndex(highlightedLineIdx);
            setActiveWordIndex(highlightedWordIdx);
          },
          onPreEndSchedule: (endCtxTime) => {
            if (playbackTokenRef.current !== token) return;
            const nextPos = pos + 1;
            if (nextPos >= segments.length) return;
            const nextSeg = segments[nextPos];
            const nextBundle = peekDecodedExpressiveBundle(nextSeg);
            if (nextBundle?.audioBuffer) {
              lookaheadScheduledPosRef.current = nextPos;
              runAt(nextPos, endCtxTime + seg.pauseAfterMs / 1000);
            }
          },
          onEnd: () => {
            if (playbackTokenRef.current !== token) return;
            const nextPos = pos + 1;
            if (lookaheadScheduledPosRef.current === nextPos) {
              lookaheadScheduledPosRef.current = null;
              return;
            }
            if (nextPos < segments.length) {
              pauseBetweenTimerRef.current = setTimeout(() => {
                pauseBetweenTimerRef.current = null;
                if (playbackTokenRef.current === token) {
                  runAt(nextPos);
                }
              }, seg.pauseAfterMs);
            } else {
              stopAllSpeech();
              onQueueComplete?.();
            }
          },
          onError: () => {
            if (playbackTokenRef.current !== token) return;
            const nextPos = pos + 1;
            if (nextPos < segments.length) {
              pauseBetweenTimerRef.current = setTimeout(() => {
                pauseBetweenTimerRef.current = null;
                if (playbackTokenRef.current === token) {
                  runAt(nextPos);
                }
              }, 150);
            } else {
              stopAllSpeech();
              onQueueComplete?.();
            }
          },
        },
        scheduleAtCtxTime !== undefined ? { scheduleAtCtxTime } : undefined
      );
    };

    runAt(0);
  };

  // Play an individual sentence with exact WordBoundary karaoke sync
  const playSentence = (
    sentenceText: string,
    sentenceIndex: number,
    speaker?: string,
    onComplete?: () => void
  ) => {
    if (typeof window === "undefined" || !sentenceText.trim()) return;
    const effectiveSpeed = getSafeSpeed(speechSpeed);
    const segment = buildSlideSentenceSegment({
      text: sentenceText,
      sentenceIndex,
      accentMode,
      speed: effectiveSpeed,
      speaker,
    });
    playSegmentQueue([segment], onComplete);
  };

  // Play all sentences & dialogues sequentially on the slide with exact WordBoundary karaoke
  const playSlideAudio = () => {
    if (typeof window === "undefined") return;
    if (isSpeaking || isBanglaSpeaking) {
      stopAllSpeech();
      return;
    }

    const sentences = currentSlide.content.englishText || [];
    const dialogues = currentSlide.content.dialogue || [];
    const vocab = currentSlide.content.vocabulary || [];
    const vocabLines =
      sentences.length === 0 && dialogues.length === 0 && vocab.length > 0
        ? vocab
            .map((item) => (item.example ? `${item.word}. ${item.example}` : item.word))
            .filter(Boolean)
        : [];
    const banglaFallback =
      sentences.length === 0 && dialogues.length === 0 && vocabLines.length === 0
        ? currentSlide.content.banglaExplanation || currentSlide.content.activityTask || ""
        : "";

    if (
      sentences.length === 0 &&
      dialogues.length === 0 &&
      vocabLines.length === 0 &&
      !banglaFallback.trim()
    ) {
      return;
    }

    // Unlock shared WebAudio/HTMLAudio pipeline synchronously inside user tap gesture on mobile
    unlockMobileAudio();

    if (sentences.length === 0 && dialogues.length === 0 && vocabLines.length === 0) {
      if (/[\u0980-\u09FF]/.test(banglaFallback)) {
        speakBangla(banglaFallback);
      } else {
        playSentence(banglaFallback, 0);
      }
      return;
    }

    const effectiveSpeed = getSafeSpeed(speechSpeed);
    const activeSentences = sentences.length > 0 ? sentences : vocabLines;
    const queue: ExpressiveSegment[] = [];

    activeSentences.forEach((text, sIdx) => {
      if (!text.trim()) return;
      queue.push(
        buildSlideSentenceSegment({
          text,
          sentenceIndex: sIdx,
          accentMode,
          speed: effectiveSpeed,
        })
      );
    });

    dialogues.forEach((d, dIdx) => {
      if (!d.text.trim()) return;
      queue.push(
        buildSlideSentenceSegment({
          text: d.text,
          sentenceIndex: 100 + dIdx,
          accentMode,
          speed: effectiveSpeed,
          speaker: d.speaker,
        })
      );
    });

    playSegmentQueue(queue);
  };

  // Dual-Accent Speech Synthesis Engine (🇧🇩 Bangladeshi Classroom Phonics vs 🌐 International Neural Accent)
  // Auto-routes Bengali phrases, mobile browsers & International accent to Microsoft Edge Neural Voice (/api/tts)
  const handleSpeak = (
    text: string,
    forceAccent?: "bd" | "intl",
    customSpeed?: 0.25 | 0.5 | 0.7 | 0.85
  ) => {
    if (!text || text.trim().length === 0) return;

    // If text contains Bengali characters, route to Edge Neural Bengali Voice
    if (/[\u0980-\u09FF]/.test(text)) {
      speakBangla(text);
      return;
    }

    if (typeof window === "undefined") return;
    stopAllSpeech();
    unlockMobileAudio();

    // Strip punctuation for crisp single-word articulation
    const cleanWord = text.replace(/[.,/#!$%^&*;:{}=\-_`~()?"']/g, "").trim();
    const targetText = cleanWord.length > 0 ? cleanWord : text;

    const effectiveAccent = forceAccent || accentMode;
    const effectiveSpeed = getSafeSpeed(customSpeed || speechSpeed);
    const { voice, lang, hasEnglishVoice } = getDeviceVoiceAndLang(effectiveAccent);

    const speakWithNeuralEnglish = () => {
      const useIndianEnglish = effectiveAccent === "bd";
      setIsSpeaking(true);
      safeSpeak(targetText, {
        lang: useIndianEnglish ? "en-IN" : "en-US",
        voice: useIndianEnglish ? "neerja" : "ana",
        rate: effectiveSpeed,
        onEnd: () => setIsSpeaking(false),
        onError: () => setIsSpeaking(false),
      });
    };

    if (
      isMobileBrowser() ||
      effectiveAccent === "intl" ||
      !hasEnglishVoice ||
      !("speechSynthesis" in window)
    ) {
      speakWithNeuralEnglish();
      return;
    }

    const utterance = new SpeechSynthesisUtterance(targetText);
    activeUtteranceRef.current = utterance; // Anchor reference against GC
    if (voice) utterance.voice = voice;
    utterance.lang = lang;
    utterance.rate = effectiveSpeed;
    utterance.pitch = 1.05;

    setIsSpeaking(true);
    utterance.onend = () => {
      if (activeUtteranceRef.current === utterance) activeUtteranceRef.current = null;
      setIsSpeaking(false);
    };
    utterance.onerror = () => {
      if (activeUtteranceRef.current === utterance) activeUtteranceRef.current = null;
      speakWithNeuralEnglish();
    };

    try {
      if (window.speechSynthesis.paused) {
        window.speechSynthesis.resume();
      }
      window.speechSynthesis.speak(utterance);
    } catch {
      activeUtteranceRef.current = null;
      speakWithNeuralEnglish();
    }
  };

  const handleNext = () => {
    stopAllSpeech();
    setActiveStorySubTab("reading");
    setIsTeacherNotesExpanded(false);
    if (currentSlideIndex < totalSlides - 1) {
      setCurrentSlideIndex((prev) => prev + 1);
      setQuizAnswer(null);
      playChime("click");
    }
  };

  const handlePrev = () => {
    stopAllSpeech();
    setActiveStorySubTab("reading");
    setIsTeacherNotesExpanded(false);
    if (currentSlideIndex > 0) {
      setCurrentSlideIndex((prev) => prev - 1);
      setQuizAnswer(null);
      playChime("click");
    }
  };

  // Native Fullscreen API integration with seamless fallback
  const toggleFullscreen = async () => {
    try {
      const webkitDoc = document as WebkitFullscreenDocument;
      const isCurrentlyFullscreen = !!(
        document.fullscreenElement ||
        webkitDoc.webkitFullscreenElement ||
        isFullscreen
      );

      if (!isCurrentlyFullscreen) {
        const container = (deckContainerRef.current || document.documentElement) as WebkitFullscreenElement;
        if (container.requestFullscreen) {
          await container.requestFullscreen();
        } else if (container.webkitRequestFullscreen) {
          await container.webkitRequestFullscreen();
        }
        setIsFullscreen(true);
      } else {
        if (document.fullscreenElement || webkitDoc.webkitFullscreenElement) {
          if (document.exitFullscreen) {
            await document.exitFullscreen();
          } else if (webkitDoc.webkitExitFullscreen) {
            await webkitDoc.webkitExitFullscreen();
          }
        }
        setIsFullscreen(false);
      }
    } catch {
      // Fallback to CSS pseudo-fullscreen if native API is restricted by iframe/policy
      setIsFullscreen((prev) => !prev);
    }
    playChime("click");
  };

  // Sync state when native fullscreen state changes (e.g. via F11 or Esc)
  useEffect(() => {
    const handleFullscreenChange = () => {
      const webkitDoc = document as WebkitFullscreenDocument;
      const activeFullscreen = !!(
        document.fullscreenElement ||
        webkitDoc.webkitFullscreenElement
      );
      setIsFullscreen(activeFullscreen);
    };

    document.addEventListener("fullscreenchange", handleFullscreenChange);
    document.addEventListener("webkitfullscreenchange", handleFullscreenChange);
    return () => {
      document.removeEventListener("fullscreenchange", handleFullscreenChange);
      document.removeEventListener("webkitfullscreenchange", handleFullscreenChange);
    };
  }, []);

  // Keyboard & Wireless Presenter Remote Navigation (PageDown, PageUp, Arrows, Space, F, Home, End)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Don't intercept if user is typing in form inputs/modals
      const target = e.target as HTMLElement;
      if (target?.tagName === "INPUT" || target?.tagName === "TEXTAREA" || target?.isContentEditable) {
        return;
      }

      // If user is actively drawing a stroke with pen, don't trigger navigation
      if (isDrawing) return;

      if (e.key === "ArrowRight" || e.key === "PageDown" || e.key === " " || e.code === "Space") {
        e.preventDefault();
        handleNext();
      } else if (e.key === "ArrowLeft" || e.key === "PageUp") {
        e.preventDefault();
        handlePrev();
      } else if (e.key === "Home") {
        e.preventDefault();
        setCurrentSlideIndex(0);
        setQuizAnswer(null);
        playChime("click");
      } else if (e.key === "End") {
        e.preventDefault();
        setCurrentSlideIndex(totalSlides - 1);
        setQuizAnswer(null);
        playChime("click");
      } else if ((e.key === "f" || e.key === "F") && !e.ctrlKey && !e.metaKey && !e.altKey) {
        e.preventDefault();
        toggleFullscreen();
      } else if ((e.key === "z" || e.key === "Z") && !e.ctrlKey && !e.metaKey && !e.altKey) {
        e.preventDefault();
        setIsZenMode((prev) => !prev);
        playChime("click");
      } else if (e.key === "Escape") {
        if (isDeckSelectorOpen) {
          setIsDeckSelectorOpen(false);
          playChime("click");
          return;
        }
        if (showWorksheetModal) {
          setShowWorksheetModal(false);
          playChime("click");
          return;
        }
        if (showSentencePuzzle) {
          setShowSentencePuzzle(false);
          playChime("click");
          return;
        }
        if (inspectedWord) {
          setInspectedWord(null);
          playChime("click");
          return;
        }
        if (isZenMode) {
          setIsZenMode(false);
          playChime("click");
          return;
        }
        if (isTeacherNotesExpanded) {
          setIsTeacherNotesExpanded(false);
          playChime("click");
          return;
        }
        if (isFullscreen) {
          toggleFullscreen();
        }
      } else if ((e.key === "v" || e.key === "V") && !e.ctrlKey && !e.metaKey && !e.altKey) {
        e.preventDefault();
        setStoryViewMode((prev) => (prev === "split" ? "visual" : prev === "visual" ? "text" : "split"));
        playChime("click");
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [
    currentSlideIndex,
    totalSlides,
    isFullscreen,
    isZenMode,
    isDrawing,
    isDeckSelectorOpen,
    showWorksheetModal,
    showSentencePuzzle,
    inspectedWord,
    isTeacherNotesExpanded,
  ]);

  // Sorting game action (Slide 6 & 7)
  const handleSortItem = (itemId: string, targetCategory: string) => {
    const item = currentSlide.content.sortingGame?.items.find((i) => i.id === itemId);
    if (!item) return;

    if (item.category === targetCategory) {
      playChime("correct");
    } else {
      playChime("click");
    }

    setSortedItems((prev) => ({
      ...prev,
      [itemId]: targetCategory
    }));
  };

  // Punctuation detective action (Slide 8)
  const handlePunctuationAnswer = (challengeId: string, mark: string) => {
    setPunctuationAnswers((prev) => ({
      ...prev,
      [challengeId]: mark
    }));
    playChime("correct");
  };

  // 1. Voice Practice (Speak & Score with Mic)
  const startVoicePractice = (targetSentence: string, sIdx: number) => {
    if (typeof window === "undefined") return;
    stopAllSpeech();
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRecognition) {
      setSpeechFeedback({
        sentenceIdx: sIdx,
        score: 0,
        text: "এই ব্রাউজারে সরাসরি মাইক্রোফোন স্পিচ সাপোর্ট নেই; ক্রোম বা এজ ব্যবহার করুন।",
        status: "retry",
      });
      return;
    }

    try {
      const recognition = new SpeechRecognition();
      recognition.lang = /[\u0980-\u09FF]/.test(targetSentence)
        ? "bn-BD"
        : accentMode === "bd"
          ? "en-IN"
          : "en-US";
      recognition.interimResults = false;
      recognition.maxAlternatives = 1;
      speechRecognitionRef.current = recognition;

      setSpeechFeedback({ sentenceIdx: sIdx, score: 0, text: "শুনছি... এখন বলো! 🎙️", status: "listening" });
      setActiveMicSentence(sIdx);

      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      recognition.onresult = (e: any) => {
        speechRecognitionRef.current = null;
        setActiveMicSentence(null);
        const spokenText = e.results[0][0].transcript.toLowerCase();
        const targetWords = targetSentence.toLowerCase().replace(/[.,/#!$%^&*;:{}=\-_`~()?"']/g, "").split(" ");
        const spokenWords = spokenText.replace(/[.,/#!$%^&*;:{}=\-_`~()?"']/g, "").split(" ");

        let matchCount = 0;
        targetWords.forEach((tw: string) => {
          if (spokenWords.includes(tw)) matchCount++;
        });
        const score = Math.min(100, Math.round((matchCount / Math.max(1, targetWords.length)) * 100));

        if (score >= 50) {
          setSpeechFeedback({
            sentenceIdx: sIdx,
            score,
            text: `চমৎকার হয়েছে! "${spokenText}" (${score}% সঠিক)`,
            status: "success"
          });
          playChime("fanfare");
          fireConfetti({ particleCount: 30, spread: 60, origin: { y: 0.6 } });
        } else {
          setSpeechFeedback({
            sentenceIdx: sIdx,
            score,
            text: `আবার চেষ্টা করো! শুনা গেছে: "${spokenText}" (${score}%)`,
            status: "retry"
          });
          playChime("wrong");
        }
      };

      recognition.onerror = () => {
        speechRecognitionRef.current = null;
        setActiveMicSentence(null);
        setSpeechFeedback({
          sentenceIdx: sIdx,
          score: 0,
          text: "কথা বোঝা যায়নি, স্পষ্ট করে আবার বলুন।",
          status: "retry"
        });
        playChime("wrong");
      };

      recognition.onend = () => {
        speechRecognitionRef.current = null;
        setActiveMicSentence(null);
      };

      recognition.start();
    } catch {
      speechRecognitionRef.current = null;
      setActiveMicSentence(null);
      setSpeechFeedback({
        sentenceIdx: sIdx,
        score: 0,
        text: "মাইক্রোফোন চালু করা সম্ভব হয়নি। পারমিশন চেক করুন।",
        status: "retry"
      });
    }
  };

  // 2. Sentence Builder Puzzle
  const initSentencePuzzle = (sentence: string) => {
    setPuzzleTargetSentence(sentence);
    const cleanWords = sentence.replace(/[.,/#!$%^&*;:{}=\-_`~()?"']/g, "").split(" ").filter(Boolean);
    const items = cleanWords.map((w, idx) => ({ id: `puz-${idx}-${w}`, word: w }));
    // Shuffle
    const shuffled = [...items].sort(() => Math.random() - 0.5);
    setScrambledWords(shuffled);
    setUserBuiltWords([]);
    setPuzzleSolved(false);
    setShowSentencePuzzle(true);
    playChime("click");
  };

  const handlePickPuzzleWord = (item: { id: string; word: string }) => {
    const nextBuilt = [...userBuiltWords, item];
    setUserBuiltWords(nextBuilt);
    setScrambledWords((prev) => prev.filter((w) => w.id !== item.id));

    // Check if finished
    const targetClean = puzzleTargetSentence.replace(/[.,/#!$%^&*;:{}=\-_`~()?"']/g, "").split(" ").filter(Boolean).join(" ").toLowerCase();
    const currentBuilt = nextBuilt.map((w) => w.word).join(" ").toLowerCase();

    if (currentBuilt === targetClean) {
      setPuzzleSolved(true);
      playChime("fanfare");
      fireConfetti({ particleCount: 45, spread: 75, origin: { y: 0.6 } });
      setTimeout(() => {
        handleSpeak(puzzleTargetSentence);
      }, 700);
    } else {
      playChime("click");
      handleSpeak(item.word);
    }
  };

  const handleRemovePuzzleWord = (item: { id: string; word: string }) => {
    setUserBuiltWords((prev) => prev.filter((w) => w.id !== item.id));
    setScrambledWords((prev) => [...prev, item]);
    setPuzzleSolved(false);
    playChime("click");
  };

  // 3. Ambient Story Soundscape
  const toggleAmbience = () => {
    if (isAmbiencePlaying) {
      if (ambienceOscRef.current) {
        try { ambienceOscRef.current.stop(); } catch {}
        ambienceOscRef.current = null;
      }
      setIsAmbiencePlaying(false);
    } else {
      try {
        if (!audioCtxRef.current) {
          const AudioCtx = window.AudioContext || (window as WebkitAudioWindow).webkitAudioContext;
          if (!AudioCtx) return;
          audioCtxRef.current = new AudioCtx();
        }
        const ctx = audioCtxRef.current;
        if (ctx.state === "suspended") ctx.resume();

        const osc = ctx.createOscillator();
        const gain = ctx.createGain();

        if (currentSlide.sceneType === "winter") {
          // Cold wind whistle
          osc.type = "sine";
          osc.frequency.setValueAtTime(140, ctx.currentTime);
          osc.frequency.exponentialRampToValueAtTime(180, ctx.currentTime + 3);
          gain.gain.setValueAtTime(0.025, ctx.currentTime);
        } else {
          // Warm summer breeze
          osc.type = "triangle";
          osc.frequency.setValueAtTime(220, ctx.currentTime);
          gain.gain.setValueAtTime(0.02, ctx.currentTime);
        }

        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();
        ambienceOscRef.current = osc;
        setIsAmbiencePlaying(true);
      } catch {}
    }
  };

  // Helper to check if a word is key word for Cloze
  const isKeyword = (word: string) => {
    const clean = word.toLowerCase().replace(/[.,/#!$%^&*;:{}=\-_`~()?"']/g, "");
    return clean.length >= 4 && !["that", "this", "they", "from", "with"].includes(clean);
  };

  // Download Standalone Offline HTML Presentation (Lazy-loaded exporter)
  const handleDownloadOfflineHtml = () => {
    void import("./slides/slideOfflineHtmlExport").then((m) =>
      m.downloadOfflineSlideDeckHtml(activeDeck)
    );
  };

  const isColoringSlide = Boolean(
    currentSlide.content.enableColoringStudio ||
      (currentSlide.id === 1 && selectedDeckId === "ant-and-grasshopper")
  );
  const isStorySlide = Boolean(
    currentSlide.hasVisualStage ||
      currentSlide.id === 3 ||
      currentSlide.id === 4 ||
      currentSlide.id === 5
  );

  // Extract dynamic roleplay teams from current slide's dialogue (replaces hardcoded Ant/Grasshopper)
  const dialogueRoles = Array.from(
    new Map(
      (currentSlide.content.dialogue || []).map((d) => {
        const roleKey = d.team || d.speaker;
        const cleanSpeaker = d.speaker.replace(/\s*\([^)]*\)/g, "").trim();
        return [
          roleKey,
          {
            value: roleKey,
            label: `${d.avatar} ${cleanSpeaker}`,
            speaker: d.speaker,
          },
        ];
      })
    ).values()
  );

  const readingSectionLabel =
    activeDeck.category === "math"
      ? "গাণিতিক ধারণা ও সমাধান"
      : activeDeck.category === "science"
        ? "বৈজ্ঞানিক পর্যবেক্ষণ ও পাঠ"
        : activeDeck.category === "bgs"
          ? "সামাজিক ও ঐতিহাসিক পাঠ"
          : activeDeck.category === "religion"
            ? "নৈতিক ও ধর্মীয় পাঠ"
            : activeDeck.category === "bangla"
            ? "পাঠ্যবইয়ের অংশ ও আবৃত্তি"
            : "গল্প পাঠ";

  // Reusable Story Reading & Roleplay Dialogue Arena Renderer (Option ক: Sub-tabbed Architecture)
  const renderStoryContent = () => {
    const hasDialogue = Boolean(currentSlide.content.dialogue && currentSlide.content.dialogue.length > 0);
    const hasEnglishSentences = Boolean(
      currentSlide.content.englishText && currentSlide.content.englishText.length > 0
    );

    if (!hasDialogue && !hasEnglishSentences) {
      return null;
    }

    return (
      <div className="space-y-3">
        {/* Sub-tab Switcher Header when slide has dialogue */}
        {hasDialogue ? (
          <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-2 border-b border-slate-200 gap-2 shrink-0">
            {hasEnglishSentences ? (
              <SegmentedControl
                value={activeStorySubTab}
                onChange={(v) => {
                  setActiveStorySubTab(v);
                  playChime("click");
                }}
                ariaLabel="গল্প ও সংলাপ মোড"
                roleMode="tablist"
                size="sm"
                options={[
                  { value: "reading", label: `📖 ${readingSectionLabel}`, icon: <BookOpen className="w-3.5 h-3.5" /> },
                  { value: "roleplay", label: "🎭 রোলপ্লে সংলাপ", icon: <Sparkles className="w-3.5 h-3.5" /> },
                ]}
              />
            ) : (
              <span className="flex items-center gap-1.5 text-xs font-bold text-[#0F172A]">
                <Sparkles className="w-4 h-4 text-[#006A4E]" />
                <span>🎭 রোলপ্লে সংলাপ</span>
              </span>
            )}

            {hasEnglishSentences && activeStorySubTab === "reading" ? (
              <SegmentedControl
                value={storyLayoutMode}
                onChange={(v) => {
                  setStoryLayoutMode(v);
                  playChime("click");
                }}
                ariaLabel="পাঠ প্রদর্শন লেআউট"
                roleMode="radiogroup"
                size="sm"
                className="self-end sm:self-auto"
                options={[
                  { value: "paragraph", label: "অনুচ্ছেদ", icon: <BookOpen className="w-3.5 h-3.5" /> },
                  { value: "strips", label: "বাক্য কার্ড", icon: <LayoutList className="w-3.5 h-3.5" /> },
                ]}
              />
            ) : (
              <SegmentedControl<string>
                value={roleplayMode}
                onChange={(v) => {
                  setRoleplayMode(v);
                  playChime("click");
                }}
                ariaLabel="রোলপ্লে দল নির্বাচন"
                roleMode="radiogroup"
                size="sm"
                className="self-end sm:self-auto"
                options={[
                  { value: "none", label: "সকল" },
                  ...dialogueRoles.map((r) => ({ value: r.value, label: r.label })),
                ]}
              />
            )}
          </div>
        ) : (
          /* Standard Reading Helper Bar with View Switcher */
          <div className="flex flex-wrap items-center justify-between text-xs text-slate-500 pb-2 border-b border-slate-200 gap-2 shrink-0">
            <div className="flex items-center gap-2 min-w-0">
              <span className="flex items-center gap-1.5 font-bold text-[#0F172A] shrink-0">
                <BookOpen className="w-4 h-4 text-[#006A4E]" />
                <span>{readingSectionLabel}</span>
              </span>
              <span className="text-[11px] font-semibold text-slate-400 hidden 2xl:inline-flex items-center gap-1 truncate">
                <Volume2 className="w-3.5 h-3.5 text-[#006A4E] shrink-0" />
                <span>বাক্য বা শব্দে ক্লিক করে উচ্চারণ শুনুন</span>
              </span>
            </div>

            {/* Layout Mode Switcher Toggle (Paragraph vs Sentence Strips) */}
            <SegmentedControl
              value={storyLayoutMode}
              onChange={(v) => {
                setStoryLayoutMode(v);
                playChime("click");
              }}
              ariaLabel="পাঠ প্রদর্শন লেআউট"
              roleMode="radiogroup"
              size="sm"
              className="shrink-0"
              options={[
                { value: "paragraph", label: "অনুচ্ছেদ", icon: <BookOpen className="w-3.5 h-3.5" /> },
                { value: "strips", label: "বাক্য কার্ড", icon: <LayoutList className="w-3.5 h-3.5" /> },
              ]}
            />
          </div>
        )}

        {/* Sub-Tab 1: Reading Text Area */}
        {hasEnglishSentences && (!hasDialogue || activeStorySubTab === "reading") && (
          <div className="space-y-3">

      {/* Mode 1: Natural Flowing Textbook Paragraph */}
      {storyLayoutMode === "paragraph" ? (
        <div data-paper-card="true" className="p-4 sm:p-6 md:p-7 rounded-2xl bg-white border border-[#DCE6E0] space-y-4">
          <div className="font-literary prose-patshala flex flex-wrap items-baseline gap-x-2 gap-y-3 text-xl sm:text-2xl md:text-[26px] font-semibold text-[#0F172A] leading-[1.82]">
            {currentSlide.content.englishText.map((sentence, sIdx) => {
              const tokens = tokenizeSlideSentence(sentence);
              const isCurrentSentence = activeSentenceIndex === sIdx;
              const isMicActive = activeMicSentence === sIdx;

              return (
                <span
                  key={sIdx}
                  role="button"
                  tabIndex={0}
                  aria-label={`বাক্য ${sIdx + 1}: ${sentence} - সম্পূর্ণ বাক্যটি শুনতে চাপুন`}
                  onClick={() => playSentence(sentence, sIdx)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      playSentence(sentence, sIdx);
                    }
                  }}
                  className={`inline-flex flex-wrap items-baseline gap-x-1.5 py-1 px-2 rounded-2xl transition-all cursor-pointer select-none touch-manipulation group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#006A4E] ${
                    isCurrentSentence
                      ? "bg-[#EEF8F3] ring-2 ring-[#006A4E]/35 text-[#00563F]"
                      : "hover:bg-[#F5F9F7]"
                  }`}
                  title="সম্পূর্ণ বাক্যটি শুনতে ক্লিক করুন"
                >
                  {tokens.map((token) => {
                    const w = token.text;
                    const wIdx = token.index;
                    if (!token.isSpeakable) {
                      return (
                        <span
                          key={wIdx}
                          aria-hidden="true"
                          className="text-slate-400 select-none px-0.5 font-normal"
                        >
                          {w}
                        </span>
                      );
                    }
                    const cleanWord = token.normalized;
                    const isHighlighted = isCurrentSentence && activeWordIndex === wIdx;
                    const wKey = `${sIdx}-${wIdx}-${cleanWord}`;
                    const isMasked = isMemoryBlinderActive && isKeyword(w) && !revealedWords[wKey];
                    const banglaMeaning = WORD_BANGLA_MAP[cleanWord];

                    return (
                      <span key={wIdx} className="inline-flex flex-col items-center">
                        {isMasked ? (
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              setRevealedWords(prev => ({ ...prev, [wKey]: true }));
                              playChime("click");
                            }}
                            className="px-2 py-0.5 rounded-lg bg-[#FFFBEB] hover:bg-[#FEF3C7] text-[#3A2300] font-mono font-bold text-xs border border-[#FFB020] shadow-2xs cursor-pointer transition-colors"
                            title="ক্লিক করে লুকানো শব্দটি উন্মোচন করো"
                          >
                            [ ? ]
                          </button>
                        ) : (
                          <span
                            role="button"
                            tabIndex={0}
                            aria-label={`শব্দ: ${w} - উচ্চারণ শুনতে চাপুন`}
                            onClick={(e) => {
                              e.stopPropagation();
                              handleSpeak(w);
                            }}
                            onKeyDown={(e) => {
                              if (e.key === "Enter" || e.key === " ") {
                                e.preventDefault();
                                e.stopPropagation();
                                handleSpeak(w);
                              }
                            }}
                            className={`cursor-pointer select-none active:scale-95 touch-manipulation transition-all duration-150 inline-block px-1 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#006A4E] ${
                              isHighlighted
                                ? "bg-gradient-to-r from-amber-300 to-yellow-300 text-amber-950 font-bold scale-110 shadow-xs ring-2 ring-amber-400 border border-amber-400 "
                                : "text-[#0F172A] hover:bg-[#DDF1E7] hover:text-[#00563F]"
                            }`}
                            title="উচ্চারণ শুনতে ক্লিক করুন"
                          >
                            {w}
                          </span>
                        )}

                        {showInterlinear && banglaMeaning && (
                          <span className="text-[11px] font-semibold text-[#006A4E] -mt-0.5 select-none animate-fade-in leading-tight">
                            {banglaMeaning}
                          </span>
                        )}
                      </span>
                    );
                  })}

                  {/* Inline Audio & Mic Quick Action for this sentence */}
                  <span className="inline-flex items-center gap-0.5 opacity-75 sm:opacity-50 group-hover:opacity-100 transition-opacity ml-1 align-middle">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        playSentence(sentence, sIdx);
                      }}
                      className="min-w-[32px] min-h-[32px] sm:min-w-[28px] sm:min-h-[28px] inline-flex items-center justify-center p-1.5 rounded-lg text-slate-400 hover:text-[#006A4E] hover:bg-[#EEF8F3] transition-colors"
                      title="এই বাক্যটি শুনুন"
                    >
                      <Volume2 className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        startVoicePractice(sentence, sIdx);
                      }}
                      className={`min-w-[32px] min-h-[32px] sm:min-w-[28px] sm:min-h-[28px] inline-flex items-center justify-center p-1.5 rounded-lg transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#006A4E] ${
                        isMicActive && speechFeedback?.status === "listening"
                          ? "text-[#A1271F] bg-[#FEF2F1] ring-1 ring-[#F4C7C3]"
                          : "text-slate-400 hover:text-[#C0362C] hover:bg-[#FEF2F1]"
                      }`}
                      title="মাইক দিয়ে উচ্চারণ প্র্যাকটিস করো"
                    >
                      <Mic className="w-3.5 h-3.5" />
                    </button>
                    {sentence.trim().split(/\s+/).length >= 3 && (
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          initSentencePuzzle(sentence);
                        }}
                        className="min-w-[32px] min-h-[32px] sm:min-w-[28px] sm:min-h-[28px] inline-flex items-center justify-center p-1.5 rounded-lg text-slate-400 hover:text-indigo-700 hover:bg-indigo-50 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#006A4E]"
                        title="বাক্য সাজানোর পাজল খেলো"
                      >
                        <Puzzle className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </span>
                </span>
              );
            })}
          </div>

          {/* Active Speech Recognition Feedback Badge for Paragraph mode */}
          {speechFeedback && (
            <div className={`p-2.5 rounded-xl text-xs font-bold flex items-center justify-between gap-2 border animate-scale-up ${
              speechFeedback.status === "listening"
                ? "bg-rose-50 text-rose-700 border-rose-200"
                : speechFeedback.status === "success"
                ? "bg-emerald-50 text-emerald-800 border-emerald-300"
                : "bg-amber-50 text-amber-800 border-amber-300"
            }`}>
              <span className="flex items-center gap-1.5">
                {speechFeedback.status === "listening" ? "🎙️" : speechFeedback.status === "success" ? "🌟" : "💡"}
                <span>{speechFeedback.text}</span>
              </span>
              <button
                type="button"
                onClick={() => setSpeechFeedback(null)}
                className="text-[10px] text-slate-400 hover:text-slate-600 px-1.5 py-0.5 rounded bg-white shadow-2xs"
              >
                বন্ধ
              </button>
            </div>
          )}
        </div>
      ) : (
        /* Mode 2: Compact Interactive Sentence Strips */
        <div className="space-y-2">
          {currentSlide.content.englishText.map((sentence, sIdx) => {
            const tokens = tokenizeSlideSentence(sentence);
            const isCurrentSentence = activeSentenceIndex === sIdx;
            const isMicActive = activeMicSentence === sIdx;

            return (
              <div 
                key={sIdx} 
                role="button"
                tabIndex={0}
                aria-label={`বাক্য ${sIdx + 1}: ${sentence} - পুরো বাক্যটি শুনতে চাপুন`}
                onClick={() => playSentence(sentence, sIdx)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    playSentence(sentence, sIdx);
                  }
                }}
                className={`p-2.5 sm:p-3 rounded-2xl transition-all cursor-pointer select-none touch-manipulation relative group border focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#006A4E] ${
                  isCurrentSentence
                    ? "bg-[#EEF8F3] border-[#006A4E]/45 ring-2 ring-[#006A4E]/20"
                    : "bg-white hover:bg-[#F5F9F7] border-[#DCE6E0] hover:border-[#006A4E]/40"
                }`}
                title="পুরো বাক্যটি শুনতে ক্লিক করুন"
              >
                <div className="flex items-center justify-between gap-3">
                  {/* Sentence Number Badge */}
                  <span className="text-[11px] font-mono font-bold text-[#475569] bg-[#F5F9F7] border border-[#DCE6E0] px-2 py-0.5 rounded-lg shrink-0">
                    {sIdx + 1}
                  </span>

                  {/* Words with Karaoke, Memory Blinder & Interlinear */}
                  <div className="font-literary flex flex-wrap gap-x-2 gap-y-1.5 items-end text-lg sm:text-xl md:text-2xl font-semibold text-[#0F172A] leading-[1.75] flex-1">
                    {tokens.map((token) => {
                      const w = token.text;
                      const wIdx = token.index;
                      if (!token.isSpeakable) {
                        return (
                          <span
                            key={wIdx}
                            aria-hidden="true"
                            className="text-slate-400 select-none px-0.5 font-normal"
                          >
                            {w}
                          </span>
                        );
                      }
                      const cleanWord = token.normalized;
                      const isHighlighted = isCurrentSentence && activeWordIndex === wIdx;
                      const wKey = `${sIdx}-${wIdx}-${cleanWord}`;
                      const isMasked = isMemoryBlinderActive && isKeyword(w) && !revealedWords[wKey];
                      const banglaMeaning = WORD_BANGLA_MAP[cleanWord];

                      return (
                        <div key={wIdx} className="inline-flex flex-col items-center">
                          {isMasked ? (
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                setRevealedWords(prev => ({ ...prev, [wKey]: true }));
                                playChime("click");
                              }}
                              className="px-2.5 py-0.5 rounded-lg bg-[#FFF4DC] hover:bg-[#FFE7B3] text-[#3A2300] font-mono font-bold text-xs border border-[#F5CA7A] shadow-2xs transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#006A4E]"
                              title="ক্লিক করে লুকানো শব্দটি উন্মোচন করো"
                            >
                              [ ? ]
                            </button>
                          ) : (
                            <span
                              role="button"
                              tabIndex={0}
                              aria-label={`শব্দ: ${w} - উচ্চারণ শুনতে চাপুন`}
                              onClick={(e) => {
                                e.stopPropagation();
                                handleSpeak(w);
                              }}
                              onKeyDown={(e) => {
                                if (e.key === "Enter" || e.key === " ") {
                                  e.preventDefault();
                                  e.stopPropagation();
                                  handleSpeak(w);
                                }
                              }}
                              className={`cursor-pointer select-none active:scale-95 touch-manipulation transition-all duration-150 inline-block px-1.5 py-0.5 rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#006A4E] ${
                                isHighlighted
                                  ? "bg-gradient-to-r from-amber-300 to-yellow-300 text-amber-950 font-bold scale-110 shadow-xs ring-2 ring-amber-400 border border-amber-400 "
                                  : "text-[#0F172A] hover:bg-[#DDF1E7] hover:text-[#00563F]"
                              }`}
                              title="উচ্চারণ শুনতে ক্লিক করুন"
                            >
                              {w}
                            </span>
                          )}

                          {/* Dual Language Interlinear Word Meaning */}
                          {showInterlinear && banglaMeaning && (
                            <span className="text-[11px] font-semibold text-[#006A4E] -mt-0.5 select-none animate-fade-in leading-tight">
                              {banglaMeaning}
                            </span>
                          )}
                        </div>
                      );
                    })}
                  </div>

                  {/* Subtle on-hover quick actions */}
                  <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity self-center shrink-0">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        playSentence(sentence, sIdx);
                      }}
                      className="p-1.5 rounded-xl text-slate-400 hover:text-[#006A4E] hover:bg-[#EEF8F3] transition-colors"
                      title="এই বাক্যটি শুনুন"
                    >
                      <Volume2 className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        startVoicePractice(sentence, sIdx);
                      }}
                      className={`p-1.5 rounded-xl transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#006A4E] ${
                        isMicActive && speechFeedback?.status === "listening"
                          ? "text-[#A1271F] bg-[#FEF2F1] ring-1 ring-[#F4C7C3]"
                          : "text-slate-400 hover:text-[#C0362C] hover:bg-[#FEF2F1]"
                      }`}
                      title="মাইক দিয়ে উচ্চারণ প্র্যাকটিস করো"
                    >
                      <Mic className="w-4 h-4" />
                    </button>
                    {sentence.trim().split(/\s+/).length >= 3 && (
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          initSentencePuzzle(sentence);
                        }}
                        className="p-1.5 rounded-xl text-slate-400 hover:text-indigo-700 hover:bg-indigo-50 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#006A4E]"
                        title="বাক্য সাজানোর পাজল খেলো"
                      >
                        <Puzzle className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                </div>

                {/* Voice Practice Speech Recognition Feedback Badge */}
                {speechFeedback && speechFeedback.sentenceIdx === sIdx && (
                  <div className={`mt-2 p-2 rounded-xl text-xs font-bold flex items-center justify-between gap-2 border animate-scale-up ${
                    speechFeedback.status === "listening"
                      ? "bg-rose-50 text-rose-700 border-rose-200"
                      : speechFeedback.status === "success"
                      ? "bg-emerald-50 text-emerald-800 border-emerald-300"
                      : "bg-amber-50 text-amber-800 border-amber-300"
                  }`}>
                    <span className="flex items-center gap-1.5">
                      {speechFeedback.status === "listening" ? "🎙️" : speechFeedback.status === "success" ? "🌟" : "💡"}
                      <span>{speechFeedback.text}</span>
                    </span>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setSpeechFeedback(null);
                      }}
                      className="text-[10px] text-slate-400 hover:text-slate-600 px-1.5 py-0.5 rounded bg-white shadow-2xs"
                    >
                      বন্ধ
                    </button>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  )}

  {/* Sub-Tab 2: Roleplay Dialogue Arena */}
  {hasDialogue && (!hasEnglishSentences || activeStorySubTab === "roleplay") && (
    <div className="space-y-3 animate-fade-in">
      <div className="grid grid-cols-1 gap-2.5">
            {currentSlide.content.dialogue?.map((d, dIdx) => {
              const roleKey = d.team || d.speaker;
              const roleIndex = dialogueRoles.findIndex((r) => r.value === roleKey);
              const isWarmTone = roleIndex <= 0 || roleIndex % 2 === 0;
              const isMyTeam = roleplayMode !== "none" && roleplayMode === roleKey;
              const isOtherTeam = roleplayMode !== "none" && roleplayMode !== roleKey;

              return (
                <div 
                  key={dIdx}
                  role="button"
                  tabIndex={0}
                  aria-label={`সংলাপ বক্তা ${d.speaker}: ${d.text}`}
                  onClick={() => {
                    playSentence(d.text, 100 + dIdx, d.speaker);
                    if (isMyTeam) {
                      playChime("fanfare");
                      fireConfetti({ particleCount: 25, spread: 50, origin: { y: 0.6 } });
                    }
                  }}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      playSentence(d.text, 100 + dIdx, d.speaker);
                      if (isMyTeam) {
                        playChime("fanfare");
                        fireConfetti({ particleCount: 25, spread: 50, origin: { y: 0.6 } });
                      }
                    }
                  }}
                  className={`p-4 rounded-2xl border text-sm font-semibold flex items-start gap-3.5 cursor-pointer hover:shadow-md transition-all touch-manipulation select-none active:scale-98 relative focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-500 ${
                    isWarmTone 
                      ? "bg-amber-50/80 border-amber-200 text-amber-950 hover:border-amber-300 active:bg-amber-100" 
                      : "bg-sky-50/80 border-sky-200 text-sky-950 hover:border-sky-300 active:bg-sky-100"
                  } ${isMyTeam ? "ring-2 ring-purple-500 shadow-md scale-102" : isOtherTeam ? "opacity-75" : ""}`}
                  title="সংলাপটি শব্দ ধরে ধরে শুনতে ক্লিক করুন"
                >
                  {isMyTeam && (
                    <span className="absolute -top-2.5 right-3 px-2 py-0.5 rounded-full bg-purple-600 text-white text-[10px] font-bold shadow-xs flex items-center gap-1">
                      <span>⭐ তোমার দলের সংলাপ!</span>
                    </span>
                  )}
                  <span className="text-3xl shrink-0 p-1 bg-white rounded-xl shadow-2xs" aria-hidden="true">
                    {d.avatar}
                  </span>
                  <div className="flex-1">
                    <div className="flex items-center gap-1.5">
                      <strong className={`block text-xs uppercase tracking-wider ${isWarmTone ? "text-amber-800" : "text-sky-800"}`}>
                        {d.speaker}:
                      </strong>
                      <span className="text-[10px] px-2 py-0.2 rounded-full font-bold bg-white/80 border border-slate-200 text-slate-600">
                        {d.team}
                      </span>
                    </div>
                    <p className="text-sm sm:text-base mt-1 italic font-bold flex flex-wrap gap-x-1.5 gap-y-1">
                      {tokenizeSlideSentence(d.text).map((token) => {
                        const isDwHighlighted =
                          token.isSpeakable &&
                          activeSentenceIndex === 100 + dIdx &&
                          activeWordIndex === token.index;
                        return (
                          <span
                            key={token.index}
                            className={`inline-block px-1 py-0.5 rounded transition-all ${
                              !token.isSpeakable
                                ? "text-slate-400 font-normal"
                                : isDwHighlighted
                                ? "bg-amber-300 text-amber-950 font-bold scale-110 ring-2 ring-amber-400"
                                : "text-slate-900"
                            }`}
                          >
                            {token.text}
                          </span>
                        );
                      })}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};

  const activeDebate =
    currentSlide.content.debatePrompt ||
    ((currentSlide.id === 6 || currentSlide.id === 5) && selectedDeckId === "ant-and-grasshopper"
      ? {
          title: "🤔 মোরাল কম্পাস: নৈতিক সিদ্ধান্ত (Moral Dilemma)",
          question:
            "তুমি যদি সেই পরিশ্রমী পিঁপড়া হতে, তবে অনাহারে কাঁপতে থাকা বন্ধু ঘাসফড়িংকে খাবার দিতে?",
          optionA: {
            label: "💚 অপশন ১: খাবার দিয়ে বাঁচাতাম",
            statLabel: "৬৪% শিক্ষার্থী",
            reason:
              "কারণ: বিপদের দিনে প্রকৃত বন্ধুকে ফিরিয়ে দেওয়া যায় না (সহমর্মিতা ও বন্ধুত্ব)।",
          },
          optionB: {
            label: "🧡 অপশন ২: কঠোর হয়ে শিক্ষা দিতাম",
            statLabel: "৩৬% শিক্ষার্থী",
            reason:
              "কারণ: অলসতার কুফল না বুঝলে সে ভবিষ্যতেও পরিশ্রম করতে শিখবে না (দায়িত্ববোধ)।",
          },
          teacherTip:
            "উভয় উত্তরেরই যৌক্তিক ভিত্তি রয়েছে। শিক্ষার্থীদের যুক্তি উপস্থাপনের সুযোগ দিন!",
        }
      : undefined);

  const hasInteractiveBlocks = Boolean(
    (currentSlide.content.vocabulary && currentSlide.content.vocabulary.length > 0) ||
      currentSlide.content.sortingGame ||
      currentSlide.content.punctuationDrill ||
      currentSlide.content.quiz ||
      activeDebate
  );

  const handleInspectWord = (word: SyllableWord) => {
    setInspectedWord(word);
    handleSpeak(word.word);
    playChime("click");
  };

  return (
    <article 
      ref={deckContainerRef}
      aria-labelledby="slideshow-title"
      className={`bg-white border border-slate-200 shadow-xl transition-all flex flex-col relative select-none ${
        isFullscreen 
          ? "fixed inset-0 z-50 rounded-none h-[100dvh] w-full overflow-hidden bg-slate-900" 
          : isZenMode
          ? "fixed inset-0 z-50 rounded-none h-[100dvh] w-full overflow-hidden bg-slate-950 text-slate-100"
          : "w-full min-w-0 min-h-[520px] sm:min-h-[680px] rounded-2xl sm:rounded-3xl overflow-x-clip sm:overflow-hidden"
      }`}
    >
      {/* 🧘 Minimalist Zen / Classroom Focus Bar */}
      {isZenMode ? (
        <div className="px-3 sm:px-6 py-2.5 bg-slate-900/95 backdrop-blur-md border-b border-slate-800 text-slate-100 flex items-center justify-between z-30 shrink-0 gap-2">
          <div className="flex items-center gap-2 sm:gap-3 min-w-0">
            <span className="text-xl sm:text-2xl" aria-hidden="true">🧘</span>
            <div className="min-w-0">
              <span className="text-xs sm:text-sm font-bold text-white truncate block">
                {activeDeck.lesson} {currentSlide?.title ? `• ${currentSlide.title}` : ""}
              </span>
              <span className="text-[10px] sm:text-[11px] text-purple-300 font-bold block">
                {activeDeck.grade} • স্লাইড {currentSlideIndex + 1} / {totalSlides}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {/* Quick Play Audio Button */}
            <AudioButton
              isPlaying={isSpeaking}
              onClick={playSlideAudio}
              size="sm"
              ariaLabel="স্লাইড অডিও শুনুন"
              playingAriaLabel="অডিও থামান"
            />

            {/* Native Fullscreen Button */}
            <IconButton
              icon={isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
              ariaLabel={isFullscreen ? "ফুলস্ক্রিন বন্ধ (F)" : "ফুলস্ক্রিন করুন (F)"}
              tooltipPosition="bottom"
              variant="ghost"
              size="sm"
              onClick={toggleFullscreen}
              className="bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700"
            />

            {/* Exit Zen Mode Button */}
            <Button
              variant="primary"
              size="sm"
              leftIcon={<Minimize2 className="w-3.5 h-3.5" />}
              onClick={() => {
                setIsZenMode(false);
                playChime("click");
              }}
              title="ফোকাস মোড বন্ধ করুন (Z / Esc)"
            >
              ফোকাস বন্ধ (Z)
            </Button>
          </div>
        </div>
      ) : (
      /* 🌟 Consolidated Command Header & Classroom Studio Dock (Row 1) */
      <div data-paper-card="true" className={`px-3 sm:px-5 bg-[#FAFCFB]/95 backdrop-blur-md flex flex-wrap items-center justify-between border-b border-[#DCE6E0] shrink-0 gap-1.5 print:hidden z-30 transition-all ${
        isFullscreen ? "py-1" : "py-1.5"
      }`}>
        {/* Left: Lesson & Grade Branding */}
        <div className="w-full lg:w-auto flex-1 lg:flex-initial flex items-center gap-2 min-w-0 max-w-full flex-wrap sm:flex-nowrap">
          <Button
            variant="tonal"
            size="sm"
            rightIcon={<ChevronDown className="w-3.5 h-3.5" />}
            onClick={() => {
              setIsDeckSelectorOpen(true);
              playChime("click");
            }}
            title="অন্য পাঠ বা অধ্যায় নির্বাচন করতে ক্লিক করুন"
            className="shrink-0"
          >
            📚 পাঠ পরিবর্তন
          </Button>
          <div className="flex-1 min-w-0 flex items-center gap-1.5 flex-wrap">
            <span className="text-[10px] sm:text-[11px] font-medium text-[#475569] truncate max-w-full sm:max-w-[140px]">
              {activeHeaderMeta.unit}
            </span>
            <span className="text-[10px] sm:text-[11px] px-2 py-0.5 rounded-full font-semibold bg-[#EEF8F3] text-[#00563F] border border-[#CBEADB] shrink-0">
              {activeHeaderMeta.grade}
            </span>
            <h2 id="slideshow-title" className="font-bold text-xs sm:text-sm text-[#0F172A] truncate min-w-0 max-w-full sm:max-w-[260px] md:max-w-[320px] xl:max-w-[440px]">
              {activeHeaderMeta.lesson}
            </h2>
          </div>
        </div>

        {/* Center: 3-in-1 Story Presentation Mode Switcher (Integrated directly into Top Dock) */}
        {isStorySlide && (
          <div className="max-w-full overflow-x-auto no-scrollbar">
            <SegmentedControl
              value={storyViewMode}
              onChange={(v) => {
                setStoryViewMode(v);
                playChime("click");
              }}
              ariaLabel="গল্প উপস্থাপনা মোড"
              roleMode="radiogroup"
              size="sm"
              options={[
                {
                  value: "split",
                  label: "স্প্লিট (৫০/৫০)",
                  shortLabel: "স্প্লিট",
                  icon: <Columns2 className="w-3.5 h-3.5" />,
                },
                {
                  value: "visual",
                  label: "ছবি",
                  icon: <ImageIcon className="w-3.5 h-3.5" />,
                },
                {
                  value: "text",
                  label: "লেখা",
                  icon: <BookOpen className="w-3.5 h-3.5" />,
                },
              ]}
            />
          </div>
        )}

        {/* Right: Audio Phonics Capsule & Studio Tools */}
        <div className="flex items-center gap-1.5 sm:gap-2 max-w-full flex-wrap">
          {/* Audio Capsule */}
          <div className="flex items-center gap-1.5 bg-[#F5F9F7] px-1.5 py-0.5 rounded-xl border border-[#DCE6E0] max-w-full flex-wrap">
            {/* Circular Soft-Solid 2.0 AudioButton with 3px Equalizer Bars */}
            <AudioButton
              isPlaying={isSpeaking}
              onClick={playSlideAudio}
              size="sm"
              ariaLabel={`পাঠ শোনো (${accentMode === "bd" ? "দেশীয় উচ্চারণ" : "আন্তর্জাতিক এক্সেন্ট"})`}
              playingAriaLabel="পাঠ শোনা থামান"
              title={`শব্দ ধরে ধরে পাঠ শুনুন (${accentMode === "bd" ? "🇧🇩 দেশীয় সহজ উচ্চারণ" : "🌐 আন্তর্জাতিক এক্সেন্ট"})`}
            />

            {/* Accent Mode Toggle */}
            <SegmentedControl
              value={accentMode}
              onChange={(v) => {
                setAccentMode(v);
                playChime("click");
              }}
              ariaLabel="উচ্চারণের ধরন"
              roleMode="radiogroup"
              size="sm"
              options={[
                { value: "bd", label: "🇧🇩 দেশীয়" },
                { value: "intl", label: "🌐" },
              ]}
            />

            {/* Speed Selector */}
            <div className="hidden md:block">
              <SegmentedControl
                value={String(speechSpeed) as "0.25" | "0.5" | "0.7" | "0.85"}
                onChange={(val) => {
                  setSpeechSpeed(Number(val) as 0.25 | 0.5 | 0.7 | 0.85);
                  playChime("click");
                }}
                ariaLabel="উচ্চারণের গতি"
                roleMode="radiogroup"
                size="sm"
                options={[
                  { value: "0.25", label: "🐢 .২৫" },
                  { value: "0.5", label: ".৫x" },
                  { value: "0.7", label: ".৭x" },
                  { value: "0.85", label: "১x" },
                ]}
              />
            </div>

            {/* Sound FX Toggle */}
            <IconButton
              icon={<Music className="w-3.5 h-3.5" />}
              ariaLabel={sfxEnabled ? "সাউন্ড ইফেক্ট চালু" : "সাউন্ড বন্ধ"}
              tooltipPosition="bottom"
              variant={sfxEnabled ? "tonal" : "secondary"}
              size="sm"
              onClick={() => setSfxEnabled(!sfxEnabled)}
              aria-pressed={sfxEnabled}
            />
          </div>

          {!isStudentMode && (
            <>
              {/* Teacher Digital Pen */}
              <Button
                variant={isPenActive ? "danger" : "secondary"}
                size="sm"
                leftIcon={<PenTool className="w-3.5 h-3.5" />}
                onClick={() => {
                  const next = !isPenActive;
                  if (next) setHasOpenedMarker(true);
                  setIsPenActive(next);
                  playChime("click");
                }}
                aria-pressed={isPenActive}
                title="স্ক্রিনে লেখার ডিজিটাল পেন"
              >
                <span className="hidden sm:inline">মার্কার</span>
              </Button>

              {/* Classroom Timer */}
              <Button
                variant={showTimerWidget ? "primary" : "secondary"}
                size="sm"
                leftIcon={<Clock className="w-3.5 h-3.5" />}
                onClick={() => setShowTimerWidget(!showTimerWidget)}
                aria-pressed={showTimerWidget}
                title="ক্লাসরুম টাইমার"
              >
                <span className="hidden sm:inline">টাইমার</span>
              </Button>

              {/* Zen / Focus Presentation Mode Toggle */}
              <Button
                variant={isZenMode ? "primary" : "secondary"}
                size="sm"
                onClick={() => {
                  setIsZenMode((prev) => !prev);
                  playChime("click");
                }}
                aria-pressed={isZenMode}
                title="ক্লাসরুম ফোকাস / জেন মোড (Z)"
              >
                <span>🧘</span>
                <span className="hidden sm:inline">ফোকাস মোড</span>
              </Button>
            </>
          )}

          {/* Fullscreen Button */}
          <IconButton
            icon={isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
            ariaLabel={isFullscreen ? "ফুলস্ক্রিন বন্ধ করুন (Esc / F)" : "ক্লাসরুম ফুলস্ক্রিন (F)"}
            tooltipPosition="bottom"
            variant={isFullscreen ? "tonal" : "secondary"}
            size="sm"
            onClick={toggleFullscreen}
          />
        </div>
      </div>
      )}

      {/* 🌟 Slide Context & Utilities Ribbon (Row 2 - Meta Ribbon) */}
      {!isZenMode && (
      <div className="relative w-full overflow-hidden print:hidden">
        <div data-paper-inner="true" className={`px-3 sm:px-5 bg-[#F5F9F7] border-b border-[#DCE6E0] flex flex-wrap items-center justify-between gap-1.5 z-20 shrink-0 transition-all ${
          isFullscreen ? "py-1" : "py-1 sm:py-1.5"
        }`}>
        {/* Left: Slide Number, Phase, Slide Title */}
        <div className="flex items-center gap-2 min-w-0 max-w-full flex-wrap">
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold bg-[#006A4E] text-white shrink-0">
            <span>স্লাইড {toBnDigits(currentSlideIndex + 1)}/{toBnDigits(totalSlides)}</span>
          </span>
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-semibold bg-white text-[#00563F] border border-[#CBE5D8] max-w-full truncate">
            <Clock className="w-3 h-3 text-[#006A4E] shrink-0" />
            <span className="truncate">{currentSlide.phase} ({currentSlide.duration})</span>
          </span>
          <h3 className="text-xs sm:text-sm font-bold text-slate-800 truncate max-w-[160px] hidden 2xl:block">
            {currentSlide.title}
          </h3>
        </div>

        {/* Right: Learning Modes, Scoreboard, Teacher Notes Drawer Trigger, Worksheet, Download */}
        <div className="flex items-center gap-1.5 flex-wrap">
          {/* Dual Language Interlinear */}
          <Button
            variant={showInterlinear ? "primary" : "secondary"}
            size="sm"
            leftIcon={<Languages className="w-3.5 h-3.5" />}
            onClick={() => { setShowInterlinear(!showInterlinear); playChime("click"); }}
            aria-pressed={showInterlinear}
            title="প্রতিটি ইংরেজি শব্দের নিচে বাংলা শব্দার্থ দেখুন"
          >
            <span className="hidden sm:inline">শব্দার্থ</span>
          </Button>

          {/* Memory Blinder */}
          <Button
            variant={isMemoryBlinderActive ? "primary" : "secondary"}
            size="sm"
            leftIcon={isMemoryBlinderActive ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
            onClick={() => {
              setIsMemoryBlinderActive(!isMemoryBlinderActive);
              if (!isMemoryBlinderActive) setRevealedWords({});
              playChime("click");
            }}
            aria-pressed={isMemoryBlinderActive}
            title="কঠিন শব্দগুলো লুকিয়ে স্মৃতি পরীক্ষা করুন"
          >
            <span className="hidden sm:inline">স্মৃতি পরীক্ষা</span>
          </Button>

          {/* Ambience Audio Toggle */}
          <Button
            variant={isAmbiencePlaying ? "tonal" : "secondary"}
            size="sm"
            leftIcon={<Wind className="w-3.5 h-3.5" />}
            onClick={toggleAmbience}
            aria-pressed={isAmbiencePlaying}
            title="গল্পের আবহ শব্দ"
          >
            <span className="hidden md:inline">{isAmbiencePlaying ? "আবহ চালু" : "আবহ ধ্বনি"}</span>
          </Button>

          {isStudentMode ? (
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-xl text-xs font-bold bg-[#EEF8F3] text-[#00563F] border border-[#CBE5D8]">
              <span>🎒 সেলফ-স্টাডি রিভিশন</span>
            </span>
          ) : (
            <>
              {/* Team Scoreboard Toggle */}
              <Button
                variant={showScoreboard ? "tonal" : "secondary"}
                size="sm"
                leftIcon={<Trophy className="w-3.5 h-3.5 text-[#D98A00]" />}
                onClick={() => { setShowScoreboard(!showScoreboard); playChime("click"); }}
                aria-pressed={showScoreboard}
                title="শ্রেণিকক্ষে দল শাপলা ও গোলাপ এর স্কোর কাউন্টার"
              >
                <span className="hidden md:inline">টিম স্কোর</span>
              </Button>

              <div className="h-4 w-px bg-slate-200 mx-0.5 hidden sm:block" />

              {/* Teacher Guide Slide-Up Drawer Trigger */}
              <Button
                variant={isTeacherNotesExpanded ? "primary" : "tonal"}
                size="sm"
                leftIcon={<GraduationCap className="w-3.5 h-3.5" />}
                onClick={() => {
                  setIsTeacherNotesExpanded(!isTeacherNotesExpanded);
                  playChime("click");
                }}
                title="এনসিটিবি শিক্ষক সহায়িকা টেলিপ্রম্পটার খুলুন"
                aria-pressed={isTeacherNotesExpanded}
              >
                শিক্ষক সহায়িকা
              </Button>

              {/* Worksheet Print */}
              <Button
                variant="secondary"
                size="sm"
                leftIcon={<FileText className="w-3.5 h-3.5 text-[#006A4E]" />}
                onClick={() => setShowWorksheetModal(true)}
                title="১ পাতার প্র্যাকটিস শিট প্রিন্ট করুন"
              >
                <span className="hidden lg:inline">ওয়ার্কশিট</span>
              </Button>

              {/* Download HTML */}
              <Button
                variant="secondary"
                size="sm"
                leftIcon={<Download className="w-3.5 h-3.5 text-[#006A4E]" />}
                onClick={handleDownloadOfflineHtml}
                title="অফলাইন স্লাইড ডাউনলোড (.html)"
              >
                <span className="hidden xl:inline">ডাউনলোড</span>
              </Button>
            </>
          )}
        </div>
      </div>
      <span className="scroll-fade-edge-r sm:hidden" aria-hidden="true" />
    </div>
    )}

      {/* ⏱️ Floating Classroom Activity Countdown Timer Widget */}
      {!isStudentMode && showTimerWidget && !isZenMode && (
        <aside 
          data-floating-menu="true"
          aria-label="ক্লাসরুম টাইমার"
          className="absolute top-28 right-4 z-40 bg-white/95 backdrop-blur-md p-4 rounded-2xl border border-amber-200 shadow-xl space-y-3 w-64 animate-fade-in"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase text-amber-800 flex items-center gap-1.5">
              <Clock className="w-4 h-4 text-amber-600 animate-spin" />
              <span>ক্লাসরুম ড্রিল টাইমার</span>
            </span>
            <button
              type="button"
              onClick={() => setShowTimerWidget(false)}
              className="text-slate-400 hover:text-slate-600"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="text-3xl font-bold text-center text-slate-800 font-mono tracking-wider py-1 bg-amber-50 rounded-xl border border-amber-200">
            {Math.floor(timerSeconds / 60)}:{(timerSeconds % 60).toString().padStart(2, "0")}
          </div>

          <div className="flex items-center justify-center gap-2">
            <button
              type="button"
              onClick={() => setIsTimerRunning(!isTimerRunning)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold text-white flex items-center gap-1 shadow-xs ${
                isTimerRunning ? "bg-amber-600 hover:bg-amber-700" : "bg-emerald-600 hover:bg-emerald-700"
              }`}
            >
              {isTimerRunning ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
              <span>{isTimerRunning ? "থামাও" : "শুরু"}</span>
            </button>

            <button
              type="button"
              onClick={() => {
                setIsTimerRunning(false);
                setTimerSeconds(180);
              }}
              className="px-3 py-1.5 rounded-xl text-xs font-bold bg-slate-100 text-slate-700 hover:bg-slate-200 border border-slate-200 flex items-center gap-1"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>রিসেট</span>
            </button>
          </div>

          <div className="flex items-center justify-center gap-1.5 pt-1.5 border-t border-slate-100 text-xs text-slate-500">
            <span>দ্রুত সেট:</span>
            <button
              type="button"
              onClick={() => { setTimerSeconds(60); setIsTimerRunning(false); }}
              aria-label="টাইমার ১ মিনিট নির্ধারণ করুন"
              className="px-2.5 py-1 min-h-[36px] sm:min-h-[30px] rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold transition-colors touch-manipulation focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-500"
            >
              ১মি
            </button>
            <button
              type="button"
              onClick={() => { setTimerSeconds(180); setIsTimerRunning(false); }}
              aria-label="টাইমার ৩ মিনিট নির্ধারণ করুন"
              className="px-2.5 py-1 min-h-[36px] sm:min-h-[30px] rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold transition-colors touch-manipulation focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-500"
            >
              ৩মি
            </button>
            <button
              type="button"
              onClick={() => { setTimerSeconds(300); setIsTimerRunning(false); }}
              aria-label="টাইমার ৫ মিনিট নির্ধারণ করুন"
              className="px-2.5 py-1 min-h-[36px] sm:min-h-[30px] rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold transition-colors touch-manipulation focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-500"
            >
              ৫মি
            </button>
          </div>
        </aside>
      )}

      {/* 📽️ Main Slide Display Arena with Dynamic Motion Scenery Engine */}
      <div className={`flex-1 flex flex-col justify-between relative bg-gradient-to-br from-slate-50/80 via-white to-purple-50/20 min-h-0 overflow-y-auto transition-all ${
        isFullscreen || isZenMode ? "p-3 sm:p-6 lg:p-8" : "p-3.5 sm:p-8 lg:p-10"
      }`}>
        {/* 🖍️ Teacher Smart Marker / Annotation Suite (Lazy-loaded on first use) */}
        {!isStudentMode && hasOpenedMarker && (
          <DynamicSlideSmartMarkerOverlay
            isActive={isPenActive}
            onClose={() => setIsPenActive(false)}
            activeDeck={activeDeck}
            currentSlide={currentSlide}
            currentSlideIndex={currentSlideIndex}
            totalSlides={totalSlides}
            isFullscreen={isFullscreen}
            onDrawingChange={setIsDrawing}
            playChime={playChime}
          />
        )}
        {/* Dynamic Winter Snow Particle Canvas (Only active on winter scene) */}
        {currentSlide.sceneType === "winter" && (
          <canvas
            ref={snowCanvasRef}
            data-slide-overlay-canvas="true"
            className="absolute inset-0 z-0 pointer-events-none opacity-80"
          />
        )}

        <div className={`mx-auto w-full space-y-3 sm:space-y-4 relative z-10 transition-all ${isFullscreen || isZenMode ? "max-w-6xl" : "max-w-5xl"}`}>
          {/* 🏆 Classroom Team Battle Scoreboard */}
          {!isStudentMode && showScoreboard && (
            <SlideTeamScoreboard
              teamShaplaScore={teamShaplaScore}
              teamGolapScore={teamGolapScore}
              scoreboardWinner={scoreboardWinner}
              onChangeShapla={setTeamShaplaScore}
              onChangeGolap={setTeamGolapScore}
              onSetWinner={setScoreboardWinner}
              onClose={() => setShowScoreboard(false)}
              playChime={playChime}
              speakBangla={speakBangla}
            />
          )}

          {/* 📖 Slide Presentation Arena */}
          <div className="w-full">
            {isDeckLoading ? (
              <div
                role="status"
                aria-live="polite"
                className="w-full min-h-[420px] rounded-3xl bg-white border border-slate-200 p-8 flex flex-col items-center justify-center gap-3 text-center shadow-2xs"
              >
                <span
                  aria-hidden="true"
                  className="w-8 h-8 rounded-full border-2 border-[#006A4E]/25 border-t-[#006A4E] animate-spin"
                />
                <p className="text-sm font-bold text-slate-800">
                  {activeHeaderMeta.lesson} পাঠটি লোড হচ্ছে...
                </p>
              </div>
            ) : (
              <>
            {/* 🎨 Interactive SVG Coloring Studio (Schema-driven via enableColoringStudio) */}
            {isColoringSlide && (
              <div className="p-3.5 sm:p-5 rounded-3xl bg-white border border-slate-200 shadow-xs">
                <DynamicActivityColoringCanvas deckId={activeDeck.id} playChime={playChime} />
              </div>
            )}

            {/* 🌟 3-in-1 Story & Activity Presentation Layout (Visual Stage Slides) */}
            {isStorySlide ? (
              <div className="space-y-3">
                {/* Mode 1: Split-View (50/50 Side-by-Side) */}
                {storyViewMode === "split" && (
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 sm:gap-4 items-stretch min-h-[460px] lg:h-[calc(100vh-215px)] lg:max-h-[580px] min-w-0">
                    {/* Left 50%: Lazy-Loaded Visual Stage */}
                    <div className="h-full flex flex-col min-h-0 min-w-0">
                      <SlideVisualStageHost
                        deckId={activeDeck.id}
                        activeDeck={activeDeck}
                        currentSlide={currentSlide}
                        isFullTheater={false}
                        playChime={playChime}
                        handleSpeak={handleSpeak}
                        onOpenWorksheet={() => setShowWorksheetModal(true)}
                      />
                    </div>
                    {/* Right 50%: Tabbed Story Reading & Roleplay Arena */}
                    <div data-paper-card="true" className="h-full flex flex-col min-h-0 min-w-0 p-3 sm:p-4 rounded-2xl bg-white border border-[#DCE6E0]">
                      <div className="flex-1 overflow-y-auto pr-1 sm:pr-1.5 scrollbar-thin scrollbar-thumb-[#CBEADB] hover:scrollbar-thumb-[#006A4E]/40 min-h-0 space-y-4">
                        {renderStoryContent()}
                        <SlideInteractiveActivities
                          activeDeck={activeDeck}
                          currentSlide={currentSlide}
                          activeDebate={activeDebate}
                          compactGrid={true}
                          isStudentMode={isStudentMode}
                          sortedItems={sortedItems}
                          punctuationAnswers={punctuationAnswers}
                          quizAnswer={quizAnswer}
                          moralVote={moralVote}
                          onInspectWord={handleInspectWord}
                          onSortItem={handleSortItem}
                          onPunctuationAnswer={handlePunctuationAnswer}
                          onSelectQuizAnswer={setQuizAnswer}
                          onSelectMoralVote={setMoralVote}
                          playChime={playChime}
                        />
                      </div>
                      {currentSlide.content.banglaExplanation && (
                        <div className="mt-2.5 pt-2 border-t border-[#DCE6E0] flex flex-wrap items-start justify-between gap-2 shrink-0 min-w-0">
                          <p className="font-literary text-xs sm:text-[13px] text-[#334155] font-medium leading-relaxed min-w-0 flex-1">
                            <strong className="text-[#006A4E] font-bold">বাংলা ভাবার্থ:</strong> {currentSlide.content.banglaExplanation}
                          </p>
                          <Button
                            size="sm"
                            variant={isBanglaSpeaking ? "danger" : "tonal"}
                            onClick={() => isBanglaSpeaking ? stopAllSpeech() : speakBangla(currentSlide.content.banglaExplanation!)}
                            leftIcon={<Volume2 className="w-3.5 h-3.5" />}
                            title="বাংলায় ভাবার্থ শুনুন"
                            className="shrink-0"
                          >
                            {isBanglaSpeaking ? "থামাও" : "ভাবার্থ শোনো"}
                          </Button>
                        </div>
                      )}
                    </div>
                  </div>
                )}

                    {/* Mode 2: Full-Screen Visual Storybook Showcase */}
                    {storyViewMode === "visual" && (
                      <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 sm:gap-4 items-stretch min-w-0">
                        <div className="lg:col-span-8 min-w-0 flex flex-col">
                          <SlideVisualStageHost
                            deckId={activeDeck.id}
                            activeDeck={activeDeck}
                            currentSlide={currentSlide}
                            isFullTheater={true}
                            playChime={playChime}
                            handleSpeak={handleSpeak}
                            onOpenWorksheet={() => setShowWorksheetModal(true)}
                          />
                        </div>
                        {/* Coordinated Light Storybook Caption & Audio Spotlight */}
                        <div
                          data-paper-card="true"
                          className="lg:col-span-4 min-w-0 p-4 rounded-3xl bg-white border border-[#CBE5D8] shadow-xs flex flex-col justify-between gap-3"
                        >
                          <div className="space-y-2.5">
                            <div className="flex items-center gap-2">
                              <span className="p-2 bg-[#EEF8F3] text-[#006A4E] border border-[#CBE5D8] rounded-xl shrink-0">
                                <Volume2 className="w-4 h-4" />
                              </span>
                              <div className="min-w-0">
                                <p className="text-xs font-bold text-[#00563F] truncate">
                                  সচিত্র পাঠ ও ধ্বনি স্পটলাইট
                                </p>
                                <p className="text-[11px] text-slate-500 font-medium">
                                  উচ্চারণ শুনতে বাক্য বা ছবিতে চাপুন
                                </p>
                              </div>
                            </div>

                            <div className="p-3 rounded-2xl bg-[#F4FBF7] border border-[#D4ECDF]">
                              <p className="text-sm font-bold text-slate-900 leading-relaxed">
                                {activeSentenceIndex !== null && currentSlide.content.englishText[activeSentenceIndex]
                                  ? currentSlide.content.englishText[activeSentenceIndex]
                                  : currentSlide.content.englishText[0]}
                              </p>
                            </div>

                            {currentSlide.content.banglaExplanation && (
                              <p className="text-xs text-slate-700 font-medium leading-relaxed px-1">
                                <strong className="text-[#006A4E]">ভাবার্থ:</strong> {currentSlide.content.banglaExplanation}
                              </p>
                            )}
                          </div>

                          <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-slate-100">
                            <button
                              type="button"
                              onClick={playSlideAudio}
                              className="flex-1 justify-center px-3 py-2 rounded-xl bg-[#006A4E] hover:bg-[#005C44] text-white font-bold text-xs flex items-center gap-1.5 shadow-2xs transition-colors cursor-pointer"
                            >
                              <Play className="w-3.5 h-3.5" />
                              <span>পুরো দৃশ্য শুনুন</span>
                            </button>
                            <button
                              type="button"
                              onClick={() => {
                                setStoryViewMode("text");
                                playChime("click");
                              }}
                              className="px-3 py-2 rounded-xl bg-[#EEF8F3] hover:bg-[#DDF1E7] text-[#00563F] border border-[#CBE5D8] font-bold text-xs flex items-center gap-1.5 transition-colors cursor-pointer"
                            >
                              <BookOpen className="w-3.5 h-3.5" />
                              <span>বড় টেক্সট পড়ুন</span>
                            </button>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Mode 3: Full-Width Story Text Reading */}
                    {storyViewMode === "text" && (
                      <div data-paper-card="true" className="p-4 sm:p-6 rounded-2xl bg-white border border-[#DCE6E0] space-y-4">
                        {renderStoryContent()}
                        <SlideInteractiveActivities
                          activeDeck={activeDeck}
                          currentSlide={currentSlide}
                          activeDebate={activeDebate}
                          compactGrid={false}
                          isStudentMode={isStudentMode}
                          sortedItems={sortedItems}
                          punctuationAnswers={punctuationAnswers}
                          quizAnswer={quizAnswer}
                          moralVote={moralVote}
                          onInspectWord={handleInspectWord}
                          onSortItem={handleSortItem}
                          onPunctuationAnswer={handlePunctuationAnswer}
                          onSelectQuizAnswer={setQuizAnswer}
                          onSelectMoralVote={setMoralVote}
                          playChime={playChime}
                        />
                        {currentSlide.content.banglaExplanation && (
                          <div className="mt-3 pt-2.5 border-t border-[#DCE6E0] flex items-start justify-between gap-2">
                            <p className="font-literary text-xs sm:text-sm text-[#334155] font-medium leading-relaxed">
                              <strong className="text-[#00563F] font-bold">বাংলা ভাবার্থ:</strong> {currentSlide.content.banglaExplanation}
                            </p>
                            <Button
                              size="sm"
                              variant={isBanglaSpeaking ? "danger" : "tonal"}
                              onClick={() => isBanglaSpeaking ? stopAllSpeech() : speakBangla(currentSlide.content.banglaExplanation!)}
                              leftIcon={<Volume2 className="w-4 h-4" />}
                              title="বাংলায় ভাবার্থ শুনুন"
                              className="shrink-0"
                            >
                              {isBanglaSpeaking ? "থামাও" : "ভাবার্থ শোনো"}
                            </Button>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                ) : !(
                    isColoringSlide &&
                    !currentSlide.content.englishText?.length &&
                    !hasInteractiveBlocks &&
                    !currentSlide.content.banglaExplanation
                  ) ? (
                  <div data-paper-card="true" className="p-4 sm:p-6 rounded-3xl bg-white border border-slate-200 shadow-xs space-y-4">
                    {renderStoryContent()}
                    <SlideInteractiveActivities
                      activeDeck={activeDeck}
                      currentSlide={currentSlide}
                      activeDebate={activeDebate}
                      compactGrid={false}
                          isStudentMode={isStudentMode}
                      sortedItems={sortedItems}
                      punctuationAnswers={punctuationAnswers}
                      quizAnswer={quizAnswer}
                      moralVote={moralVote}
                      onInspectWord={handleInspectWord}
                      onSortItem={handleSortItem}
                      onPunctuationAnswer={handlePunctuationAnswer}
                      onSelectQuizAnswer={setQuizAnswer}
                      onSelectMoralVote={setMoralVote}
                      playChime={playChime}
                    />

                    {/* Bangla Meaning & Context Box */}
                    {currentSlide.content.banglaExplanation && (
                      <div className="p-3.5 rounded-2xl bg-[#EEF8F3]/70 border border-[#CBE5D8] flex items-start justify-between gap-3">
                        <p className="text-xs sm:text-sm text-[#0F172A] leading-relaxed font-medium">
                          <strong className="text-[#00563F] font-bold">বাংলা ভাবার্থ:</strong> {currentSlide.content.banglaExplanation}
                        </p>
                        <AudioButton
                          isPlaying={isBanglaSpeaking}
                          onClick={() => isBanglaSpeaking ? stopAllSpeech() : speakBangla(currentSlide.content.banglaExplanation!)}
                          size="sm"
                          ariaLabel="বাংলায় ভাবার্থ শুনুন"
                          playingAriaLabel="বাংলা ভাবার্থ থামান"
                          className="shrink-0"
                        />
                      </div>
                    )}
                  </div>
                ) : null}
              </>
            )}
          </div>
        </div>

        {/* 🧭 Navigation & Slide Progress Bar (Sticky & Compact) */}
        <nav 
          data-paper-card="true"
          aria-label="স্লাইড নেভিগেশন ও জাম্প বার"
          className={`mx-auto w-full pt-2 sm:pt-2.5 mt-2 sm:mt-3 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-2.5 z-10 sticky bottom-0 bg-white/95 backdrop-blur-md pb-1.5 rounded-t-2xl px-3 shadow-2xs transition-all ${
            isFullscreen || isZenMode ? "max-w-6xl" : "max-w-5xl"
          }`}
        >
          {/* Prev / Next Buttons */}
          <div className="flex flex-wrap items-center justify-center gap-2 order-2 sm:order-1 max-w-full">
            <Button
              variant="secondary"
              size="md"
              disabled={currentSlideIndex === 0}
              onClick={handlePrev}
              leftIcon={<ChevronLeft className="w-4 h-4" />}
            >
              পূর্ববর্তী স্লাইড
            </Button>

            <Button
              variant="ink"
              size="md"
              disabled={currentSlideIndex === totalSlides - 1}
              onClick={handleNext}
              rightIcon={<ChevronRight className="w-4 h-4 pp-arrow" />}
            >
              পরবর্তী স্লাইড
            </Button>
          </div>

          {/* Slide Indicator Dots */}
          <div className="flex items-center gap-0.5 sm:gap-1.5 order-1 sm:order-2 flex-nowrap overflow-x-auto no-scrollbar max-w-full justify-start sm:justify-center py-1 px-1">
            {activeDeck.slides.map((s, idx) => (
              <button
                key={s.id}
                type="button"
                onClick={() => {
                  setCurrentSlideIndex(idx);
                  setQuizAnswer(null);
                  playChime("click");
                }}
                className="p-0.5 flex items-center justify-center min-w-[32px] min-h-[32px] sm:min-w-[28px] sm:min-h-[28px] shrink-0 touch-manipulation group cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#006A4E] rounded-full"
                title={`স্লাইড ${toBnDigits(idx + 1)}`}
                aria-label={`স্লাইড ${toBnDigits(idx + 1)} এ যান`}
                aria-current={currentSlideIndex === idx ? "step" : undefined}
              >
                <span
                  className={`h-2.5 rounded-full transition-all ${
                    currentSlideIndex === idx
                      ? "w-7 bg-[#006A4E]"
                      : "w-2.5 bg-slate-300 group-hover:bg-slate-400"
                  }`}
                />
              </button>
            ))}
          </div>
        </nav>
      </div>

      {/* 👩‍🏫 NCTB Teacher's Guide Slide-Up Teleprompter Drawer */}
      {!isStudentMode && isTeacherNotesExpanded && (
        <SlideTeacherGuideDrawer
          currentSlide={currentSlide}
          onClose={() => setIsTeacherNotesExpanded(false)}
          playChime={playChime}
        />
      )}

      {/* 🧩 Interactive Sentence Builder Puzzle Modal */}
      {showSentencePuzzle && (
        <SlideSentencePuzzleModal
          puzzleTargetSentence={puzzleTargetSentence}
          scrambledWords={scrambledWords}
          userBuiltWords={userBuiltWords}
          puzzleSolved={puzzleSolved}
          onPickWord={handlePickPuzzleWord}
          onRemoveWord={handleRemovePuzzleWord}
          onResetWords={() => {
            setScrambledWords((prev) => [...prev, ...userBuiltWords]);
            setUserBuiltWords([]);
            setPuzzleSolved(false);
          }}
          onClose={() => setShowSentencePuzzle(false)}
          handleSpeak={handleSpeak}
          playChime={playChime}
        />
      )}

      {/* 🔍 Syllable Phonics Inspector Modal */}
      {inspectedWord && (
        <SlideSyllableInspectorModal
          inspectedWord={inspectedWord}
          speechSpeed={speechSpeed}
          onSpeechSpeedChange={setSpeechSpeed}
          onClose={() => setInspectedWord(null)}
          handleSpeak={handleSpeak}
          playChime={playChime}
        />
      )}

      {/* 📄 1-Click Printable Practice Worksheet Modal */}
      {!isStudentMode && showWorksheetModal && (
        <DynamicSlideWorksheetModal
          activeDeck={activeDeck}
          onClose={() => setShowWorksheetModal(false)}
        />
      )}

      {/* 📚 Lesson Selector Modal */}
      {isDeckSelectorOpen && (
        <DynamicSlideLessonSelectorModal
          selectedDeckId={selectedDeckId}
          modalClassFilter={modalClassFilter}
          modalSubjectFilter={modalSubjectFilter}
          modalSearchQuery={modalSearchQuery}
          onClassFilterChange={setModalClassFilter}
          onSubjectFilterChange={setModalSubjectFilter}
          onSearchQueryChange={setModalSearchQuery}
          onSelectDeck={(deckId) => {
            stopAllSpeech();
            selectAndLoadDeck(deckId, 0);
            setIsDeckSelectorOpen(false);
            setSortedItems({});
            setPunctuationAnswers({});
            playChime("fanfare");
          }}
          onClose={() => setIsDeckSelectorOpen(false)}
          playChime={playChime}
        />
      )}
    </article>
  );
}
