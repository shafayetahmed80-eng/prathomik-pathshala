"use client";

import { useState, useEffect, useRef } from "react";
import { 
  Play, 
  Pause,
  RotateCcw, 
  Square, 
  Sparkles, 
  Music, 
  Mic, 
  MicOff, 
  Star, 
  CheckCircle2, 
  Smile, 
  Zap, 
  Drama, 
  Radio, 
  Trash2,
  Search,
  X,
  ChevronLeft,
  ChevronRight,
  Sliders,
  ExternalLink,
  Video,
  Loader2
} from "lucide-react";
import confetti from "canvas-confetti";
import { RHYMES_STORIES_DATA, AudioRhymeStory } from "@/data/rhymesData";
import {
  safeSpeak,
  stopSpeech,
  preloadExpressiveSegment,
  peekDecodedExpressiveBundle,
  playExpressiveSegment,
  cancelLookaheadSpeech,
  pauseSpeech,
  resumeSpeech,
  unlockMobileAudio,
  getTtsProviderConfig,
  setTtsProviderConfig,
  type TtsTierMode,
} from "@/utils/mobileSpeech";
import {
  buildExpressiveSequence,
  buildSingleLineSegments,
  detectDuetSpeaker,
  hasDialogueLines,
  type DuetSpeaker,
  type ExpressiveSegment,
} from "@/utils/prosodyAnalyzer";
import { bgmEngine, BgmMood } from "@/utils/audioBgm";
import { studioAcoustics, AcousticPreset } from "@/utils/studioAcoustics";
import { Button, IconButton, SegmentedControl, AudioButton } from "@/components/ui";

// Detect best supported audio mime type for cross-platform MediaRecorder (iOS Safari / Android / PC)
function getSupportedMimeType(): string {
  if (typeof window === "undefined" || typeof MediaRecorder === "undefined") return "";
  const types = [
    "audio/webm;codecs=opus",
    "audio/webm",
    "audio/mp4",
    "audio/aac",
    "audio/ogg;codecs=opus",
    "audio/wav",
  ];
  for (const type of types) {
    if (MediaRecorder.isTypeSupported(type)) {
      return type;
    }
  }
  return "";
}

function cleanStringForMatch(str: string): string[] {
  return str
    .toLowerCase()
    .replace(/[.,/#!$%^&*;:{}=\-_`~()"।?!]/g, "")
    .split(/\s+/)
    .filter(Boolean);
}

/**
 * 🌟 Phase 3: Computes word-level overlap and match percentage
 * between the target poem line and what the child recited.
 */
function calculateWordMatchScore(target: string, spoken: string): number {
  const targetWords = cleanStringForMatch(target);
  const spokenWords = cleanStringForMatch(spoken);
  if (targetWords.length === 0 || spokenWords.length === 0) return 0;

  let matched = 0;
  for (const tWord of targetWords) {
    if (
      spokenWords.some(
        (sWord) => sWord === tWord || sWord.includes(tWord) || tWord.includes(sWord)
      )
    ) {
      matched++;
    }
  }

  const score = Math.round((matched / targetWords.length) * 100);
  return Math.min(100, Math.max(0, score));
}

export interface VoicePersonaOption {
  id: string;
  name: string;
  role: string;
  avatar: string;
  sampleText: string;
  lang: string;
}

export const VOICE_PERSONAS: VoicePersonaOption[] = [
  {
    id: "didimoni",
    name: "স্নেহময়ী দিদিমণি",
    role: "মিষ্টি ও মমতাময়ী সুর",
    avatar: "👩‍🏫",
    sampleText: "খোকন খোকন ডাক পাড়ি, খোকন মোদের কার?",
    lang: "bn-BD",
  },
  {
    id: "shikkhok",
    name: "উদাত্ত শিক্ষক",
    role: "স্পষ্ট ও গম্ভীর কণ্ঠ",
    avatar: "👨‍🏫",
    sampleText: "আমাদের দেশ তারে কত ভালোবাসি!",
    lang: "bn-BD",
  },
  {
    id: "khukumoni",
    name: "ছোট্ট খুকুমণি",
    role: "কচি ও চঞ্চল সুর",
    avatar: "👧",
    sampleText: "আতা গাছে তোতা পাখি, ডালিম গাছে মৌ।",
    lang: "bn-BD",
  },
  {
    id: "kishor",
    name: "চঞ্চল কিশোর",
    role: "দ্রুত ও হাসিখুশি তাল",
    avatar: "👦",
    sampleText: "হাট্টিমা টিম টিম, তারা মাঠে পাড়ে ডিম!",
    lang: "bn-BD",
  },
  {
    id: "dadu",
    name: "গল্পের দাদু",
    role: "অভিজ্ঞ ও স্নেহভরা সুর",
    avatar: "👴",
    sampleText: "এক যে ছিল সোনার হরিণ, রূপকথার দেশে...",
    lang: "bn-BD",
  },
  {
    id: "buddy",
    name: "গ্লোবাল বাডি",
    role: "English Phonics Buddy",
    avatar: "🇬🇧",
    sampleText: "Twinkle twinkle little star, how I wonder what you are!",
    lang: "en-US",
  },
];

export { detectDuetSpeaker, hasDialogueLines, type DuetSpeaker } from "@/utils/prosodyAnalyzer";

const GRADE_OPTIONS = [
  { id: "all", label: "সকল শ্রেণি", icon: "🌈" },
  { id: "pre-primary", label: "প্রাক-প্রাথমিক", icon: "🧸" },
  { id: "class-1", label: "১ম শ্রেণি", icon: "🎒" },
  { id: "class-2", label: "২য় শ্রেণি", icon: "✏️" },
  { id: "class-3", label: "৩য় শ্রেণি", icon: "📖" },
  { id: "class-4", label: "৪র্থ শ্রেণি", icon: "🔬" },
  { id: "class-5", label: "৫ম শ্রেণি", icon: "🚀" },
];

const CATEGORY_OPTIONS: { id: string; label: string; icon: string }[] = [
  { id: "all", label: "সব ক্যাটাগরি", icon: "✨" },
  { id: "ছড়া ও কবিতা", label: "বাংলা ছড়া ও কবিতা", icon: "🌸" },
  { id: "English Rhymes", label: "English Rhymes & Fables", icon: "🇬🇧" },
  { id: "শিক্ষণীয় গল্প", label: "শিক্ষণীয় গল্প", icon: "💡" },
];

const SPEED_OPTIONS = [
  { value: 0.75, label: "০.৭৫×", title: "ধীর গতি (Slow)" },
  { value: 1.0, label: "১.০×", title: "স্বাভাবিক গতি (Normal)" },
  { value: 1.25, label: "১.২৫×", title: "দ্রুত গতি (Fast)" },
];

export default function AudioRhymesCorner() {
  const [selectedClassId, setSelectedClassId] = useState<string>("all");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [selectedItem, setSelectedItem] = useState<AudioRhymeStory>(RHYMES_STORIES_DATA[0]);

  const lineButtonRefs = useRef<Record<number, HTMLButtonElement | null>>({});
  const carouselNavRef = useRef<HTMLElement | null>(null);
  const carouselItemRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [isPaused, setIsPaused] = useState<boolean>(false);
  const [isBuffering, setIsBuffering] = useState<boolean>(false);
  const [currentLineIndex, setCurrentLineIndex] = useState<number>(-1);
  const [currentWordIndex, setCurrentWordIndex] = useState<number>(-1);

  // Language Detection & Dynamic Voices
  const isEnglishItem = selectedItem.language === "en-US" || selectedItem.category === "English Rhymes";
  const [selectedPersona, setSelectedPersona] = useState<string>("didimoni");
  const [echoPreset, setEchoPreset] = useState<AcousticPreset>("off");
  const [isDuetMode, setIsDuetMode] = useState<boolean>(false);
  const [currentDuetSpeaker, setCurrentDuetSpeaker] = useState<DuetSpeaker | null>(null);
  const [previewingPersona, setPreviewingPersona] = useState<string | null>(null);

  const isEnglishVoiceId = (id: string) => id === "buddy" || id === "ana" || id === "guy";

  const effectiveVoice = isEnglishItem
    ? isEnglishVoiceId(selectedPersona)
      ? selectedPersona
      : "buddy"
    : isEnglishVoiceId(selectedPersona)
    ? "didimoni"
    : selectedPersona;

  const [selectedMood, setSelectedMood] = useState<BgmMood>("melody");
  const [playbackSpeed, setPlaybackSpeed] = useState<number>(1.0);
  const [isBgmEnabled, setIsBgmEnabled] = useState<boolean>(true);

  // 🌟 Tier-2 Pro Studio Engine & Static Cache Settings
  const [showVoiceEnginePanel, setShowVoiceEnginePanel] = useState<boolean>(false);
  const [ttsTierMode, setTtsTierMode] = useState<TtsTierMode>("auto");
  const [geminiTtsKey, setGeminiTtsKey] = useState<string>("");
  const [azureSpeechKey, setAzureSpeechKey] = useState<string>("");
  const [azureSpeechRegion, setAzureSpeechRegion] = useState<string>("eastus");
  const [activeProviderBadge, setActiveProviderBadge] = useState<string>("edge");
  const [serverCapabilities, setServerCapabilities] = useState<{
    hasServerAzure: boolean;
    hasServerGemini: boolean;
    staticCacheCount: number;
  }>({ hasServerAzure: false, hasServerGemini: false, staticCacheCount: 0 });

  // 🌟 Feature 3: Listen & Repeat Practice Mode State
  const [isRepeatMode, setIsRepeatMode] = useState<boolean>(false);
  const [repeatPhase, setRepeatPhase] = useState<"idle" | "speaking_system" | "waiting_user" | "user_success">("idle");
  const [completedLineIndices, setCompletedLineIndices] = useState<Set<number>>(new Set());
  const [countdown, setCountdown] = useState<number>(4);

  // Clamped earned stars (strictly bounded by total lines: 0 <= earnedStars <= totalLines)
  const earnedStars = Math.min(selectedItem.lines.length, completedLineIndices.size);

  // 🌟 Phase 3: Speech Recognition States for 'Listen & Repeat'
  const [userTranscript, setUserTranscript] = useState<string>("");
  const [matchScore, setMatchScore] = useState<number | null>(null);
  const [isRecognizing, setIsRecognizing] = useState<boolean>(false);
  const [isCompletedPoem, setIsCompletedPoem] = useState<boolean>(false);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const speechRecognizerRef = useRef<any>(null);

  // 🌟 Feature 4: My Recitation Audio Recorder State
  const [isRecording, setIsRecording] = useState<boolean>(false);
  const [recordingSeconds, setRecordingSeconds] = useState<number>(0);
  const [recordedAudioUrl, setRecordedAudioUrl] = useState<string | null>(null);
  const [recorderError, setRecorderError] = useState<string | null>(null);

  const speechTimerRef = useRef<NodeJS.Timeout | null>(null);
  const countdownTimerRef = useRef<NodeJS.Timeout | null>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);
  const recordTimerRef = useRef<NodeJS.Timeout | null>(null);
  const recordStartTimeRef = useRef<number>(0);

  // Live setting refs & expressive queue state so mid-playback controls take effect without stopping
  const playbackTokenRef = useRef<number>(0);
  const activeQueueRef = useRef<ExpressiveSegment[]>([]);
  const activeQueuePosRef = useRef<number>(0);
  const settingsDirtyRef = useRef<boolean>(false);
  const pausedBetweenNextLineRef = useRef<number | null>(null);
  const lookaheadScheduledPosRef = useRef<number | null>(null);
  const youtubeIframeRef = useRef<HTMLIFrameElement | null>(null);

  const pauseYouTubePlayer = () => {
    try {
      youtubeIframeRef.current?.contentWindow?.postMessage(
        JSON.stringify({ event: "command", func: "pauseVideo", args: [] }),
        "*"
      );
    } catch {}
  };

  const selectedItemRef = useRef<AudioRhymeStory>(selectedItem);
  const selectedMoodRef = useRef<BgmMood>(selectedMood);
  const playbackSpeedRef = useRef<number>(playbackSpeed);
  const effectiveVoiceRef = useRef<string>(effectiveVoice);
  const isDuetModeRef = useRef<boolean>(isDuetMode);
  const isBgmEnabledRef = useRef<boolean>(isBgmEnabled);
  const isRepeatModeRef = useRef<boolean>(isRepeatMode);
  const isPlayingRef = useRef<boolean>(isPlaying);
  const isPausedRef = useRef<boolean>(isPaused);

  selectedItemRef.current = selectedItem;
  selectedMoodRef.current = selectedMood;
  playbackSpeedRef.current = playbackSpeed;
  effectiveVoiceRef.current = effectiveVoice;
  isDuetModeRef.current = isDuetMode;
  isBgmEnabledRef.current = isBgmEnabled;
  isRepeatModeRef.current = isRepeatMode;
  isPlayingRef.current = isPlaying;
  isPausedRef.current = isPaused;

  // Stop playback and reset transient states
  const stopAudio = () => {
    playbackTokenRef.current += 1;
    activeQueueRef.current = [];
    activeQueuePosRef.current = 0;
    settingsDirtyRef.current = false;
    pausedBetweenNextLineRef.current = null;
    lookaheadScheduledPosRef.current = null;
    stopSpeech();
    bgmEngine.stopBgm();
    if (speechTimerRef.current) {
      clearTimeout(speechTimerRef.current);
      speechTimerRef.current = null;
    }
    if (countdownTimerRef.current) {
      clearInterval(countdownTimerRef.current);
      countdownTimerRef.current = null;
    }
    if (recordTimerRef.current) {
      clearInterval(recordTimerRef.current);
      recordTimerRef.current = null;
    }
    if (mediaRecorderRef.current && isRecording) {
      try {
        mediaRecorderRef.current.stop();
      } catch {}
      setIsRecording(false);
    }
    if (speechRecognizerRef.current) {
      try {
        speechRecognizerRef.current.abort();
      } catch {}
      speechRecognizerRef.current = null;
    }
    setIsPlaying(false);
    setIsPaused(false);
    setIsBuffering(false);
    setIsRecognizing(false);
    setCurrentLineIndex(-1);
    setCurrentWordIndex(-1);
    setRepeatPhase("idle");
    setUserTranscript("");
    setMatchScore(null);
    setCurrentDuetSpeaker(null);
    setPreviewingPersona(null);
  };

  const updatePersona = (personaId: string) => {
    setSelectedPersona(personaId);
    settingsDirtyRef.current = true;
    try {
      localStorage.setItem("pp_rhyme_persona", personaId);
    } catch {}
  };

  const handleToggleEcho = () => {
    const next = studioAcoustics.toggleEcho();
    setEchoPreset(next);
    try {
      localStorage.setItem("pp_studio_echo", next);
    } catch {}
  };

  const updateDuetMode = (enabled: boolean) => {
    setIsDuetMode(enabled);
    isDuetModeRef.current = enabled;
    settingsDirtyRef.current = true;
    try {
      localStorage.setItem("pp_duet_mode", String(enabled));
    } catch {}
  };

  const updateBgmEnabled = (enabled: boolean) => {
    setIsBgmEnabled(enabled);
    isBgmEnabledRef.current = enabled;
    if (!enabled) bgmEngine.stopBgm();
    else if (isPlayingRef.current) {
      bgmEngine.setMood(selectedMoodRef.current);
      bgmEngine.startBgm();
    }
    try {
      localStorage.setItem("pp_bgm_enabled", String(enabled));
    } catch {}
  };

  const updatePlaybackSpeed = (speed: number) => {
    setPlaybackSpeed(speed);
    playbackSpeedRef.current = speed;
    settingsDirtyRef.current = true;
    try {
      localStorage.setItem("pp_rhyme_speed", String(speed));
    } catch {}
  };

  const handleSelectItem = (item: AudioRhymeStory) => {
    stopAudio();
    setIsCompletedPoem(false);
    setCompletedLineIndices(new Set());
    setRecordedAudioUrl(null);
    setSelectedItem(item);
    selectedItemRef.current = item;

    const isEng = item.language === "en-US" || item.category === "English Rhymes";
    let baseVoice = selectedPersona;
    if (isEng && selectedPersona !== "buddy" && selectedPersona !== "ana" && selectedPersona !== "guy") {
      baseVoice = "buddy";
      updatePersona("buddy");
    } else if (!isEng && (selectedPersona === "buddy" || selectedPersona === "ana" || selectedPersona === "guy")) {
      baseVoice = "didimoni";
      updatePersona("didimoni");
    }

    // ⚡ Pre-decode initial expressive phrase/couplet immediately so playback begins with ZERO delay
    if (item.lines.length > 0) {
      const seq = buildExpressiveSequence(item, 0, {
        mood: selectedMoodRef.current,
        playbackSpeed: playbackSpeedRef.current,
        effectiveVoice: baseVoice,
        isDuetMode: isDuetModeRef.current,
        isRepeatMode: isRepeatModeRef.current,
      });
      if (seq[0]) preloadExpressiveSegment(seq[0]);
      if (seq[1]) preloadExpressiveSegment(seq[1]);
    }
  };

  useEffect(() => {
    // Load persisted audio studio preferences first, then pre-buffer initial rhyme phrase
    let initPersona = selectedPersona;
    let initMood = selectedMood;
    let initDuet = isDuetMode;
    let initSpeed = playbackSpeed;

    const isInitEng = selectedItem.language === "en-US" || selectedItem.category === "English Rhymes";

    try {
      const savedPersona = localStorage.getItem("pp_rhyme_persona");
      const savedEcho = localStorage.getItem("pp_studio_echo");
      const savedDuet = localStorage.getItem("pp_duet_mode");
      const savedBgm = localStorage.getItem("pp_bgm_enabled");
      const savedSpeed = localStorage.getItem("pp_rhyme_speed");

      if (savedPersona && VOICE_PERSONAS.some((p) => p.id === savedPersona)) {
        initPersona =
          !isInitEng && isEnglishVoiceId(savedPersona)
            ? "didimoni"
            : isInitEng && !isEnglishVoiceId(savedPersona)
            ? "buddy"
            : savedPersona;
      }
      if (savedDuet !== null) {
        initDuet = savedDuet === "true";
      }
      if (savedSpeed) {
        const parsed = parseFloat(savedSpeed);
        if ([0.75, 1.0, 1.25].includes(parsed)) {
          initSpeed = parsed;
        }
      }

      queueMicrotask(() => {
        if (savedPersona && VOICE_PERSONAS.some((p) => p.id === savedPersona)) {
          setSelectedPersona(initPersona);
        }
        const cfg = getTtsProviderConfig();
        setTtsTierMode(cfg.tierMode);
        setGeminiTtsKey(cfg.geminiApiKey || "");
        setAzureSpeechKey(cfg.azureSpeechKey || "");
        setAzureSpeechRegion(cfg.azureSpeechRegion || "eastus");
        if (savedEcho === "studio" || savedEcho === "hall" || savedEcho === "off") {
          setEchoPreset(savedEcho);
          studioAcoustics.setPreset(savedEcho);
        }
        if (savedDuet !== null) {
          setIsDuetMode(savedDuet === "true");
        }
        if (savedBgm !== null) {
          setIsBgmEnabled(savedBgm === "true");
        }
        if (savedSpeed) {
          const parsed = parseFloat(savedSpeed);
          if ([0.75, 1.0, 1.25].includes(parsed)) {
            setPlaybackSpeed(parsed);
          }
        }
      });
    } catch {
      // Storage access may be restricted in sandboxed or private contexts
    }

    if (selectedItem.lines.length > 0) {
      const seq = buildExpressiveSequence(selectedItem, 0, {
        mood: initMood,
        playbackSpeed: initSpeed,
        effectiveVoice: initPersona,
        isDuetMode: initDuet,
        isRepeatMode: false,
      });
      if (seq[0]) preloadExpressiveSegment(seq[0]);
    }

    fetch("/api/tts?capabilities=1")
      .then((res) => (res.ok ? res.json() : null))
      .then((caps) => {
        if (caps) setServerCapabilities(caps);
      })
      .catch(() => {});

    return () => {
      stopAudio();
      if (recordTimerRef.current) clearInterval(recordTimerRef.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Automatically pause TTS recitation if the embedded YouTube player begins playing
  useEffect(() => {
    if (typeof window === "undefined") return;
    const onMessage = (event: MessageEvent) => {
      if (
        event.origin !== "https://www.youtube.com" &&
        event.origin !== "https://www.youtube-nocookie.com"
      ) {
        return;
      }
      try {
        const parsed =
          typeof event.data === "string" ? JSON.parse(event.data) : event.data;
        const playerState =
          parsed?.event === "onStateChange"
            ? parsed?.info
            : parsed?.info?.playerState;
        if (playerState === 1 && (isPlayingRef.current || isPausedRef.current)) {
          stopAudio();
        }
      } catch {}
    };
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handlePreviewPersona = (personaId: string) => {
    const p = VOICE_PERSONAS.find((item) => item.id === personaId);
    if (!p) return;
    unlockMobileAudio({ primeSilent: true });
    pauseYouTubePlayer();
    stopAudio();
    setPreviewingPersona(personaId);
    safeSpeak(p.sampleText, {
      lang: p.lang,
      voice: p.id,
      rate: 0.9,
      onEnd: () => setPreviewingPersona(null),
      onError: () => setPreviewingPersona(null),
    });
  };

  // Smoothly keep the currently spoken line visible inside long poems & stories
  useEffect(() => {
    if (currentLineIndex >= 0) {
      const el = lineButtonRefs.current[currentLineIndex];
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "nearest" });
      }
    }
  }, [currentLineIndex]);

  // Horizontally scroll ONLY the carousel strip so switching items never jumps the main viewport vertically
  useEffect(() => {
    const nav = carouselNavRef.current;
    const el = carouselItemRefs.current[selectedItem.id];
    if (nav && el) {
      const targetLeft = el.offsetLeft - nav.clientWidth / 2 + el.clientWidth / 2;
      nav.scrollTo({ left: Math.max(0, targetLeft), behavior: "smooth" });
    }
  }, [selectedItem.id]);

  // Filtered dataset based on Grade, Category and Search query
  const filterBy = (classId: string, catId: string, query: string) => {
    const q = query.trim().toLowerCase();
    return RHYMES_STORIES_DATA.filter((item) => {
      const matchClass = classId === "all" || item.classId === classId;
      const matchCat =
        catId === "all" ||
        item.category === catId ||
        (catId === "English Rhymes" && item.language === "en-US");
      if (!matchClass || !matchCat) return false;
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        item.author.toLowerCase().includes(q) ||
        item.gradeName.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.moralOrTheme.toLowerCase().includes(q)
      );
    });
  };

  const filteredItems = filterBy(selectedClassId, selectedCategory, searchQuery);

  const handleClassFilter = (classId: string) => {
    stopAudio();
    setSelectedClassId(classId);
    const nextFiltered = filterBy(classId, selectedCategory, searchQuery);
    if (nextFiltered.length > 0 && !nextFiltered.some((i) => i.id === selectedItem.id)) {
      handleSelectItem(nextFiltered[0]);
    }
  };

  const handleCategoryFilter = (catId: string) => {
    stopAudio();
    setSelectedCategory(catId);
    const nextFiltered = filterBy(selectedClassId, catId, searchQuery);
    if (nextFiltered.length > 0 && !nextFiltered.some((i) => i.id === selectedItem.id)) {
      handleSelectItem(nextFiltered[0]);
    }
  };

  const handleSearchChange = (q: string) => {
    setSearchQuery(q);
    const nextFiltered = filterBy(selectedClassId, selectedCategory, q);
    if (nextFiltered.length > 0 && !nextFiltered.some((i) => i.id === selectedItem.id)) {
      handleSelectItem(nextFiltered[0]);
    }
  };

  const currentFilteredIdx = filteredItems.findIndex((i) => i.id === selectedItem.id);
  const handleStepItem = (delta: -1 | 1) => {
    if (filteredItems.length <= 1) return;
    const baseIdx = currentFilteredIdx >= 0 ? currentFilteredIdx : 0;
    const nextIdx = (baseIdx + delta + filteredItems.length) % filteredItems.length;
    handleSelectItem(filteredItems[nextIdx]);
  };

  const finishRecitation = () => {
    stopAudio();
    setIsCompletedPoem(true);
    bgmEngine.playCelebrationChime();
    confetti({ particleCount: 160, spread: 90, origin: { y: 0.5 } });
  };

  const stopSpeechRecognition = () => {
    if (speechRecognizerRef.current) {
      try {
        speechRecognizerRef.current.abort();
      } catch {}
      speechRecognizerRef.current = null;
    }
    setIsRecognizing(false);
  };

  // 🌟 Phase 3: Interactive user completion with speech recognition scoring
  const handleUserFinishedLine = (index: number) => {
    stopSpeechRecognition();
    if (countdownTimerRef.current) {
      clearInterval(countdownTimerRef.current);
      countdownTimerRef.current = null;
    }
    setRepeatPhase("user_success");
    setCompletedLineIndices((prev) => {
      const next = new Set(prev);
      next.add(index);
      return next;
    });
    bgmEngine.playCelebrationChime();
    confetti({
      particleCount: 75,
      spread: 80,
      origin: { y: 0.6 },
      colors: ["#ec4899", "#f59e0b", "#10b981", "#3b82f6"]
    });

    speechTimerRef.current = setTimeout(() => {
      startRecitationFromLine(index + 1);
    }, 1500);
  };

  const startUserCountdown = (index: number, initialTime = 5) => {
    let timeLeft = initialTime;
    setCountdown(timeLeft);
    if (countdownTimerRef.current) clearInterval(countdownTimerRef.current);

    countdownTimerRef.current = setInterval(() => {
      timeLeft -= 1;
      setCountdown(timeLeft);
      if (timeLeft <= 0) {
        if (countdownTimerRef.current) clearInterval(countdownTimerRef.current);
        handleUserFinishedLine(index);
      }
    }, 1000);
  };

  // 🌟 Phase 3: Web Speech Recognition Engine
  const startListeningUser = (index: number) => {
    setUserTranscript("");
    setMatchScore(null);
    stopSpeechRecognition();

    const targetLine = selectedItem.lines[index];
    const isEn = selectedItem.language === "en-US" || selectedItem.category === "English Rhymes";

    // Check for browser SpeechRecognition API support
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const SpeechRec = typeof window !== "undefined" ? ((window as any).SpeechRecognition || (window as any).webkitSpeechRecognition) : null;

    if (!SpeechRec) {
      // Clean fallback if browser lacks ASR support
      startUserCountdown(index, 4);
      return;
    }

    try {
      const recognizer = new SpeechRec();
      recognizer.lang = isEn ? "en-US" : "bn-BD";
      recognizer.interimResults = true;
      recognizer.continuous = false;
      recognizer.maxAlternatives = 1;

      recognizer.onstart = () => {
        setIsRecognizing(true);
      };

      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      recognizer.onresult = (event: any) => {
        const transcript = event.results[0][0].transcript;
        setUserTranscript(transcript);
        const score = calculateWordMatchScore(targetLine, transcript);
        setMatchScore(score);

        if (score >= 50) {
          // Successful recitation detected
          stopSpeechRecognition();
          handleUserFinishedLine(index);
        }
      };

      recognizer.onerror = () => {
        setIsRecognizing(false);
      };

      recognizer.onend = () => {
        setIsRecognizing(false);
      };

      speechRecognizerRef.current = recognizer;
      recognizer.start();

      startUserCountdown(index, 6);
    } catch {
      startUserCountdown(index, 4);
    }
  };

  const playQueueSegment = (qPos: number, token: number, scheduleAtCtxTime?: number) => {
    if (typeof window === "undefined" || playbackTokenRef.current !== token) return;

    const queue = activeQueueRef.current;
    const item = selectedItemRef.current;

    if (qPos >= queue.length) {
      finishRecitation();
      return;
    }

    const seg = queue[qPos];
    const isLookahead = scheduleAtCtxTime !== undefined;
    const hasPreDecoded = Boolean(peekDecodedExpressiveBundle(seg)?.audioBuffer);

    if (!isLookahead) {
      activeQueuePosRef.current = qPos;
      pausedBetweenNextLineRef.current = null;
      lookaheadScheduledPosRef.current = null;
      setIsCompletedPoem(false);
      if (!hasPreDecoded) {
        setIsBuffering(true);
      }

      if (isBgmEnabledRef.current) {
        bgmEngine.setMood(selectedMoodRef.current);
        bgmEngine.startBgm();
        bgmEngine.duckBgm(hasPreDecoded ? "speaking" : "idle");
      }

      if (isRepeatModeRef.current) {
        setRepeatPhase("speaking_system");
      }
    }

    // Pre-decode next 2 phrases in the background for zero-gap recitation transitions
    if (queue[qPos + 1]) preloadExpressiveSegment(queue[qPos + 1]);
    if (queue[qPos + 2]) preloadExpressiveSegment(queue[qPos + 2]);

    playExpressiveSegment(
      seg,
      {
        onProviderResolved: (provider) => {
          if (playbackTokenRef.current === token) {
            setActiveProviderBadge(provider);
          }
        },
        onStart: () => {
          if (playbackTokenRef.current !== token) return;
          activeQueuePosRef.current = qPos;
          pausedBetweenNextLineRef.current = null;
          setIsBuffering(false);
          setIsCompletedPoem(false);
          setCurrentDuetSpeaker(seg.duetSpeaker);
          setCurrentLineIndex(seg.lineIndices[0]);
          if (seg.wordTargets[0]) {
            setCurrentWordIndex(seg.wordTargets[0].wordIndex);
          } else {
            setCurrentWordIndex(-1);
          }
          if (isRepeatModeRef.current) {
            setRepeatPhase("speaking_system");
          }
          if (isBgmEnabledRef.current) {
            bgmEngine.setMood(selectedMoodRef.current);
            bgmEngine.startBgm();
            bgmEngine.duckBgm("speaking");
          }
        },
        onWordHighlight: (lineIdx, wordIdx) => {
          if (playbackTokenRef.current !== token) return;
          setIsBuffering(false);
          setCurrentLineIndex(lineIdx);
          setCurrentWordIndex(wordIdx);
        },
        onPreEndSchedule: (endCtxTime) => {
          if (
            playbackTokenRef.current !== token ||
            isRepeatModeRef.current ||
            settingsDirtyRef.current ||
            isPausedRef.current
          ) {
            return;
          }
          const nextPos = qPos + 1;
          if (nextPos >= queue.length) return;
          const nextSeg = queue[nextPos];
          const nextBundle = peekDecodedExpressiveBundle(nextSeg);
          if (nextBundle?.audioBuffer) {
            lookaheadScheduledPosRef.current = nextPos;
            playQueueSegment(nextPos, token, endCtxTime + seg.pauseAfterMs / 1000);
          }
        },
        onEnd: () => {
          if (playbackTokenRef.current !== token) return;

          const isLastSubSegInRepeatLine =
            isRepeatModeRef.current &&
            (qPos + 1 >= queue.length ||
              queue[qPos + 1].lineIndices[0] !== seg.lineIndices[0]);

          if (isRepeatModeRef.current) {
            if (lookaheadScheduledPosRef.current !== null) {
              cancelLookaheadSpeech();
              lookaheadScheduledPosRef.current = null;
            }
            if (isLastSubSegInRepeatLine) {
              if (isBgmEnabledRef.current) {
                bgmEngine.duckBgm("idle");
              }
              setRepeatPhase("waiting_user");
              startListeningUser(seg.lineIndices[0]);
            } else {
              speechTimerRef.current = setTimeout(() => {
                playQueueSegment(qPos + 1, token);
              }, Math.min(350, seg.pauseAfterMs));
            }
            return;
          }

          const lastCompletedLine = seg.lineIndices[seg.lineIndices.length - 1];
          const nextLine = lastCompletedLine + 1;

          if (qPos + 1 >= queue.length && !settingsDirtyRef.current) {
            finishRecitation();
            return;
          }

          if (settingsDirtyRef.current && nextLine >= item.lines.length) {
            finishRecitation();
            return;
          }

          // Smooth non-pumping BGM ducking: keep gentle bed on short breaths, bloom on stanza breaks
          if (isBgmEnabledRef.current) {
            bgmEngine.duckBgm(seg.pauseAfterMs >= 750 ? "idle" : "pause");
          }

          if (settingsDirtyRef.current) {
            if (lookaheadScheduledPosRef.current !== null) {
              cancelLookaheadSpeech();
              lookaheadScheduledPosRef.current = null;
            }
            pausedBetweenNextLineRef.current = nextLine;
            speechTimerRef.current = setTimeout(() => {
              if (playbackTokenRef.current !== token) return;
              pausedBetweenNextLineRef.current = null;
              startRecitationFromLine(nextLine);
            }, seg.pauseAfterMs);
            return;
          }

          if (lookaheadScheduledPosRef.current === qPos + 1) {
            lookaheadScheduledPosRef.current = null;
            return;
          }

          pausedBetweenNextLineRef.current = nextLine;
          speechTimerRef.current = setTimeout(() => {
            if (playbackTokenRef.current !== token) return;
            pausedBetweenNextLineRef.current = null;
            if (settingsDirtyRef.current) {
              startRecitationFromLine(nextLine);
            } else {
              playQueueSegment(qPos + 1, token);
            }
          }, seg.pauseAfterMs);
        },
        onError: () => {
          if (playbackTokenRef.current === token) {
            setIsBuffering(false);
            stopAudio();
          }
        },
      },
      scheduleAtCtxTime !== undefined ? { scheduleAtCtxTime } : undefined
    );
  };

  const startRecitationFromLine = (startLineIdx: number) => {
    if (typeof window === "undefined") return;
    pauseYouTubePlayer();
    const item = selectedItemRef.current;

    if (startLineIdx >= item.lines.length) {
      finishRecitation();
      return;
    }

    if (speechTimerRef.current) {
      clearTimeout(speechTimerRef.current);
      speechTimerRef.current = null;
    }

    const token = playbackTokenRef.current;
    const options = {
      mood: selectedMoodRef.current,
      playbackSpeed: playbackSpeedRef.current,
      effectiveVoice: effectiveVoiceRef.current,
      isDuetMode: isDuetModeRef.current,
    };

    activeQueueRef.current = isRepeatModeRef.current
      ? buildSingleLineSegments(item, startLineIdx, options)
      : buildExpressiveSequence(item, startLineIdx, { ...options, isRepeatMode: false });

    activeQueuePosRef.current = 0;
    settingsDirtyRef.current = false;
    pausedBetweenNextLineRef.current = null;
    lookaheadScheduledPosRef.current = null;
    playQueueSegment(0, token);
  };

  const handlePlay = () => {
    if (isPlaying) {
      // Pause cleanly at current millisecond position (or cancel pending cold fetch while buffering)
      if (speechTimerRef.current) {
        clearTimeout(speechTimerRef.current);
        speechTimerRef.current = null;
      }
      lookaheadScheduledPosRef.current = null;
      setIsBuffering(false);
      if (!pauseSpeech()) {
        stopSpeech({ preserveBgm: true });
      }
      bgmEngine.duckBgm("idle");
      setIsPlaying(false);
      setIsPaused(true);
      return;
    }

    unlockMobileAudio({ primeSilent: true });

    if (isPaused) {
      // Resume from exact paused position (either mid-segment AudioBuffer or inter-line breath)
      setIsPlaying(true);
      setIsPaused(false);
      if (isBgmEnabledRef.current) {
        bgmEngine.setMood(selectedMoodRef.current);
        bgmEngine.startBgm();
        bgmEngine.duckBgm("speaking");
      }
      if (resumeSpeech()) {
        return;
      }
      if (pausedBetweenNextLineRef.current !== null) {
        const nextLine = pausedBetweenNextLineRef.current;
        pausedBetweenNextLineRef.current = null;
        startRecitationFromLine(nextLine);
        return;
      }
      playQueueSegment(activeQueuePosRef.current, playbackTokenRef.current);
      return;
    }

    if (isRecording) {
      stopRecording();
    }
    setIsPlaying(true);
    setIsPaused(false);
    startRecitationFromLine(0);
  };

  const handleRestart = () => {
    unlockMobileAudio({ primeSilent: true });
    stopAudio();
    setCompletedLineIndices(new Set());
    setTimeout(() => {
      setIsPlaying(true);
      setIsPaused(false);
      startRecitationFromLine(0);
    }, 60);
  };

  // MediaRecorder Handlers with cross-platform MIME type detection (iOS Safari / Android / PC)
  const startRecording = async () => {
    try {
      setRecorderError(null);
      pauseYouTubePlayer();
      stopAudio();
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      audioChunksRef.current = [];

      const mimeType = getSupportedMimeType();
      const options = mimeType ? { mimeType } : undefined;
      const mediaRecorder = new MediaRecorder(stream, options);
      const actualMimeType = mediaRecorder.mimeType || mimeType || "audio/webm";

      mediaRecorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
          audioChunksRef.current.push(event.data);
        }
      };

      mediaRecorder.onstop = () => {
        const audioBlob = new Blob(audioChunksRef.current, { type: actualMimeType });
        const url = URL.createObjectURL(audioBlob);
        setRecordedAudioUrl(url);
        stream.getTracks().forEach((track) => track.stop());
      };

      if (recordTimerRef.current) {
        clearInterval(recordTimerRef.current);
        recordTimerRef.current = null;
      }

      mediaRecorderRef.current = mediaRecorder;
      recordStartTimeRef.current = Date.now();
      setRecordingSeconds(0);
      mediaRecorder.start();
      setIsRecording(true);

      recordTimerRef.current = setInterval(() => {
        const elapsed = Math.max(0, Math.floor((Date.now() - recordStartTimeRef.current) / 1000));
        setRecordingSeconds(elapsed);
      }, 1000);
    } catch {
      setRecorderError("মাইক্রোফোন চালু করা যায়নি। ব্রাউজারের অডিও পারমিশন চেক করুন।");
      setIsRecording(false);
    }
  };

  const stopRecording = () => {
    if (recordTimerRef.current) {
      clearInterval(recordTimerRef.current);
      recordTimerRef.current = null;
    }
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
      bgmEngine.playCelebrationChime();
    }
  };

  const itemTypeLabel =
    selectedItem.category === "শিক্ষণীয় গল্প"
      ? "গল্পটি"
      : isEnglishItem
      ? "Rhyme-টি"
      : "ছড়াটি";

  const playButtonLabel = isPlaying
    ? "বিরতি (Pause)"
    : isPaused
    ? "আবার চালু করো"
    : isRepeatMode
    ? "অনুশীলন শুরু করো"
    : selectedItem.category === "শিক্ষণীয় গল্প"
    ? "গল্পটি শোনো"
    : "আবৃত্তি শোনো";

  const currentItemHasDialogue = hasDialogueLines(selectedItem);

  return (
    <article 
      aria-labelledby="audio-corner-heading"
      className="bg-white rounded-3xl p-3.5 sm:p-8 lg:p-10 border border-slate-200 shadow-xl space-y-6 sm:space-y-8 w-full max-w-full overflow-hidden"
    >
      {/* 🌟 Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 border-b border-slate-200 gap-4 min-w-0 w-full">
        <div className="flex items-center gap-3 min-w-0 flex-1">
          <div 
            aria-hidden="true" 
            className="w-12 h-12 rounded-2xl bg-[#006A4E] flex items-center justify-center text-white text-2xl shadow-xs shrink-0"
          >
            🌙
          </div>
          <div className="min-w-0 flex-1">
            <h2 id="audio-corner-heading" className="text-lg sm:text-2xl font-bold text-slate-900 leading-snug break-words">
              গল্প ও ছড়ার অডিও কর্নার <span className="hidden sm:inline-block font-semibold text-slate-400 text-sm">(Interactive Poetry Studio)</span>
            </h2>
            <p className="text-xs text-slate-500 mt-0.5 leading-relaxed">
              প্রাক-প্রাথমিক থেকে ৫ম শ্রেণি: বাউন্সিং বল কারাওকে, নিউরাল আবৃত্তি ও ৩টি ছড়ার মুড
            </p>
          </div>
        </div>

        {/* 🎭 Feature: Poetry Mood Selector (Soft-Solid 2.0 SegmentedControl) */}
        <div className="self-start sm:self-auto">
          <SegmentedControl
            value={selectedMood}
            onChange={(mood) => {
              setSelectedMood(mood);
              selectedMoodRef.current = mood;
              settingsDirtyRef.current = true;
              bgmEngine.setMood(mood);
            }}
            ariaLabel="ছড়ার মুড নির্বাচন"
            roleMode="radiogroup"
            size="sm"
            options={[
              { value: "melody", label: "মিষ্টি সুর", icon: <Smile className="w-3.5 h-3.5" /> },
              { value: "beat", label: "দ্রুত তাল", icon: <Zap className="w-3.5 h-3.5" /> },
              { value: "drama", label: "নাটকীয়", icon: <Drama className="w-3.5 h-3.5" /> },
            ]}
          />
        </div>
      </div>

      {/* 🏫 Grade Selection Tabs & Category Filters (Soft-Solid 2.0 Segmented Controls) */}
      <div className="space-y-3">
        <div className="relative scroll-fade-container">
          <SegmentedControl
            value={selectedClassId}
            onChange={handleClassFilter}
            ariaLabel="শ্রেণি নির্বাচন"
            roleMode="tablist"
            size="sm"
            options={GRADE_OPTIONS.map((grade) => ({
              value: grade.id,
              label: `${grade.icon} ${grade.label}`,
            }))}
          />
          <span className="scroll-fade-edge-r sm:hidden" aria-hidden="true" />
        </div>

        <div className="relative scroll-fade-container">
          <SegmentedControl
            value={selectedCategory}
            onChange={handleCategoryFilter}
            ariaLabel="ছড়া ও গল্প ক্যাটাগরি ফিল্টার"
            roleMode="tablist"
            size="sm"
            options={CATEGORY_OPTIONS.map((cat) => ({
              value: cat.id,
              label: `${cat.icon} ${cat.label}`,
            }))}
          />
          <span className="scroll-fade-edge-r sm:hidden" aria-hidden="true" />
        </div>
      </div>

      {/* 🔍 Search & Quick Navigation Toolbar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 bg-[#F8FAFC] px-3 py-2.5 rounded-2xl border border-slate-200/80">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" aria-hidden="true" />
          <input
            type="text"
            inputMode="search"
            value={searchQuery}
            onChange={(e) => handleSearchChange(e.target.value)}
            placeholder="ছড়া, কবিতা, গল্প বা কবির নাম খুঁজুন..."
            aria-label="ছড়া, কবিতা বা গল্প খুঁজুন"
            className="w-full h-9 pl-9 pr-8 rounded-xl bg-white border border-slate-200 text-xs sm:text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-[#006A4E] focus:ring-2 focus:ring-[#006A4E]/15 transition-all"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => handleSearchChange("")}
              aria-label="খোঁজা মুছে ফেলুন"
              className="absolute right-2 top-1/2 -translate-y-1/2 p-1 rounded-md text-slate-400 hover:text-slate-700 hover:bg-slate-100 cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        <div className="flex items-center justify-between sm:justify-end gap-2">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#EEF8F3] text-[#00563F] border border-[#CBE5D8] text-xs font-bold">
            মোট {filteredItems.length}টি পাঠ
            {filteredItems.length > 0 && currentFilteredIdx >= 0 && (
              <span className="text-slate-500 font-medium">({currentFilteredIdx + 1}/{filteredItems.length})</span>
            )}
          </span>
          {filteredItems.length > 1 && (
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => handleStepItem(-1)}
                aria-label="পূর্ববর্তী পাঠ"
                title="পূর্ববর্তী পাঠ"
                className="h-8 w-8 rounded-lg bg-white border border-slate-200 hover:border-[#006A4E] hover:text-[#006A4E] flex items-center justify-center text-slate-600 transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => handleStepItem(1)}
                aria-label="পরবর্তী পাঠ"
                title="পরবর্তী পাঠ"
                className="h-8 w-8 rounded-lg bg-white border border-slate-200 hover:border-[#006A4E] hover:text-[#006A4E] flex items-center justify-center text-slate-600 transition-colors cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      </div>

      {/* 🎶 Filtered Rhymes / Stories Carousel Bar */}
      {filteredItems.length > 0 ? (
        <div className="scroll-fade-container rounded-2xl">
          <nav ref={carouselNavRef} aria-label="ছড়া ও গল্প তালিকা" className="flex items-center gap-2.5 overflow-x-auto pb-2 pr-8 w-full no-scrollbar relative">
            {filteredItems.map((item) => {
              const isSelected = selectedItem.id === item.id;
              return (
                <button
                  key={item.id}
                  ref={(el) => {
                    carouselItemRefs.current[item.id] = el;
                  }}
                  type="button"
                  onClick={() => handleSelectItem(item)}
                  aria-pressed={isSelected}
                  className={`flex items-center gap-2 px-4 py-2.5 rounded-[14px] border-2 text-xs sm:text-sm font-semibold shrink-0 transition-all cursor-pointer touch-manipulation focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#006A4E] ${
                    isSelected
                      ? "border-[#006A4E] bg-[#EEF8F3] text-[#00563F] shadow-xs"
                      : "border-[#D5DCE4] bg-white hover:border-[#006A4E]/50 hover:bg-[#F8FAFC] text-slate-800"
                  }`}
                >
                  <span aria-hidden="true" className="text-lg">{item.icon}</span>
                  <div className="text-left">
                    <span className="block leading-tight">{item.title}</span>
                    <span className="text-[10px] text-slate-500 font-normal">{item.gradeName}</span>
                  </div>
                </button>
              );
            })}
          </nav>
          <div className="scroll-fade-edge-r" aria-hidden="true" />
        </div>
      ) : (
        <div className="p-6 text-center bg-slate-50 rounded-2xl border border-dashed border-slate-200 space-y-2.5">
          <p className="text-xs sm:text-sm text-slate-500 font-medium">
            নির্বাচিত শ্রেণি ও ক্যাটাগরিতে কোনো ছড়া বা গল্প পাওয়া যায়নি।
          </p>
          <Button
            variant="primary"
            size="sm"
            onClick={() => {
              stopAudio();
              setSearchQuery("");
              setSelectedClassId("all");
              setSelectedCategory("all");
              handleSelectItem(RHYMES_STORIES_DATA[0]);
            }}
          >
            সব ফিল্টার রিসেট করুন
          </Button>
        </div>
      )}

      {/* 🎛️ Interactive Classroom Studio Control Ribbon */}
      <div className="bg-[#F8FAFC] p-3 sm:p-4 rounded-2xl border border-slate-200 space-y-3 w-full max-w-full overflow-hidden">
        {/* Row 1: Persona Dropdown & Playback Speed */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 w-full">
          <div className="flex items-center gap-2 w-full sm:w-auto">
            <label htmlFor="persona-select" className="text-xs font-bold text-slate-700 flex items-center gap-1.5 shrink-0">
              <span>🎤</span>
              <span className="hidden xs:inline">কণ্ঠশিল্পী:</span>
              <span className="xs:hidden">কণ্ঠ:</span>
            </label>
            <div className="relative inline-flex items-center flex-1 sm:flex-initial min-w-0 max-w-[210px] sm:max-w-xs">
              <select
                id="persona-select"
                value={selectedPersona}
                onChange={(e) => {
                  stopAudio();
                  updatePersona(e.target.value);
                }}
                className="w-full bg-white text-slate-800 text-base sm:text-sm font-semibold pl-2.5 pr-3 py-2 rounded-xl border border-[#D5DCE4] hover:border-[#94A3B8] focus:outline-none focus:ring-2 focus:ring-[#006A4E] cursor-pointer min-h-[38px] truncate"
              >
                {VOICE_PERSONAS.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.avatar} {p.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Persona Preview AudioButton */}
            <AudioButton
              isPlaying={previewingPersona !== null}
              onClick={() => handlePreviewPersona(selectedPersona)}
              disabled={previewingPersona !== null}
              size="sm"
              ariaLabel="নির্বাচিত কণ্ঠের নমুনা শুনুন"
              playingAriaLabel="নমুনা বাজছে"
              title="নির্বাচিত কণ্ঠের একটি নমুনা শুনুন"
              className="shrink-0"
            />
          </div>

          {/* ⚡ Playback Speed Selector (০.৭৫x, ১x, ১.২৫x) */}
          <div className="self-start sm:self-auto shrink-0">
            <SegmentedControl
              value={String(playbackSpeed) as "0.75" | "1" | "1.25"}
              onChange={(val) => updatePlaybackSpeed(Number(val))}
              ariaLabel="আবৃত্তির গতি"
              roleMode="radiogroup"
              size="sm"
              options={SPEED_OPTIONS.map((opt) => ({
                value: String(opt.value) as "0.75" | "1" | "1.25",
                label: opt.label,
              }))}
            />
          </div>
        </div>

        {/* Row 2: Studio Audio Effects & Interactive Modes */}
        <div className="flex items-center gap-2 flex-wrap pt-2 border-t border-slate-200/60 w-full">
          {/* 🎙️ Studio Echo & Reverb Button */}
          <Button
            variant={echoPreset !== "off" ? "primary" : "secondary"}
            size="sm"
            leftIcon={<Radio className="w-3.5 h-3.5" />}
            onClick={handleToggleEcho}
            aria-pressed={echoPreset !== "off"}
            title="বাটন চেপে স্টুডিও ইকো এফেক্ট অন বা অফ করুন"
          >
            স্টুডিও ইকো:{" "}
            {echoPreset === "off" ? "বন্ধ" : echoPreset === "studio" ? "মিষ্টি স্টুডিও" : "হলরুম"}
          </Button>

          {/* 🎭 Duet Dialogue Mode Toggle */}
          <Button
            variant={isDuetMode ? "primary" : "secondary"}
            size="sm"
            leftIcon={<Drama className="w-3.5 h-3.5" />}
            onClick={() => {
              const next = !isDuetMode;
              updateDuetMode(next);
              if (next) bgmEngine.playCelebrationChime();
            }}
            aria-pressed={isDuetMode}
            title="দ্বৈত কণ্ঠ মোড: চরিত্র ও সংলাপ অনুযায়ী স্বয়ংক্রিয় কণ্ঠ বদল"
          >
            <span>দ্বৈত কণ্ঠ: {isDuetMode ? "চালু" : "বন্ধ"}</span>
            {currentItemHasDialogue && !isDuetMode && (
              <span className="text-[10px] font-bold text-[#3A2300] bg-[#FFB020]/30 px-1.5 py-0.5 rounded-full ml-0.5">
                সংলাপ আছে
              </span>
            )}
          </Button>

          {/* 🎵 BGM Toggle */}
          <Button
            variant={isBgmEnabled ? "tonal" : "secondary"}
            size="sm"
            leftIcon={<Music className="w-3.5 h-3.5" />}
            onClick={() => updateBgmEnabled(!isBgmEnabled)}
            aria-pressed={isBgmEnabled}
            title="আবহসঙ্গীত চালু বা বন্ধ করুন"
          >
            আবহসঙ্গীত: {isBgmEnabled ? "চালু" : "বন্ধ"}
          </Button>

          {/* ✨ Listen & Repeat Mode Toggle */}
          <Button
            variant={isRepeatMode ? "primary" : "secondary"}
            size="sm"
            leftIcon={<Sparkles className="w-3.5 h-3.5" />}
            onClick={() => {
              stopAudio();
              setIsRepeatMode(!isRepeatMode);
            }}
            aria-pressed={isRepeatMode}
            title="শিশুদের জন্য শোনো এবং বলো অনুশীলন মোড"
          >
            শোনো ও বলো: {isRepeatMode ? "চালু" : "বন্ধ"}
          </Button>

          {/* 🎛️ Pro Studio / Tier-2 Engine Selector Toggle */}
          <Button
            variant={showVoiceEnginePanel || ttsTierMode !== "auto" ? "primary" : "secondary"}
            size="sm"
            leftIcon={<Sliders className="w-3.5 h-3.5" />}
            onClick={() => setShowVoiceEnginePanel(!showVoiceEnginePanel)}
            aria-expanded={showVoiceEnginePanel}
            title="ঐচ্ছিক Pro ভয়েস ইঞ্জিন (Gemini / Azure SSML) ও স্ট্যাটিক ক্যাশ সেটিংস"
          >
            ইঞ্জিন:{" "}
            {ttsTierMode === "gemini"
              ? "Gemini Pro"
              : ttsTierMode === "azure"
              ? "Azure SSML"
              : "ফ্রি স্টুডিও"}
          </Button>
        </div>

        {/* Collapsible Tier-2 Studio Voice Engine (BYOK + Static Cache Info) */}
        {showVoiceEnginePanel && (
          <div className="pt-3 border-t border-slate-200/80 space-y-2.5 text-left">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="text-xs font-bold text-slate-700">
                🎙️ ভয়েস ইঞ্জিন নির্বাচন (Tier-2 স্টুডিও ও স্ট্যাটিক ক্যাশ)
              </div>
              <div className="flex items-center gap-1.5 flex-wrap">
                <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-[#EEF8F3] text-[#00563F] border border-[#CBE5D8]">
                  সক্রিয়:{" "}
                  {activeProviderBadge === "gemini"
                    ? "Gemini Audio"
                    : activeProviderBadge === "azure"
                    ? "Azure SSML"
                    : activeProviderBadge === "static-cache"
                    ? "অফলাইন স্ট্যাটিক ক্যাশ"
                    : activeProviderBadge === "custom-human"
                    ? "মানব কণ্ঠ (Custom)"
                    : activeProviderBadge === "google-fallback"
                    ? "ব্যাকআপ TTS"
                    : "Edge Neural"}
                </span>
                {serverCapabilities.staticCacheCount > 0 && (
                  <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-amber-50 text-amber-800 border border-amber-200">
                    স্ট্যাটিক ক্যাশ: {serverCapabilities.staticCacheCount} ফ্রেজ
                  </span>
                )}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {(
                [
                  { id: "auto", label: "অটো / ফ্রি Edge Neural (ডিফল্ট)" },
                  { id: "gemini", label: "Gemini Audio TTS (BYOK)" },
                  { id: "azure", label: "Azure Speech SSML (BYOK)" },
                ] as const
              ).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => {
                    stopAudio();
                    setTtsTierMode(opt.id);
                    setTtsProviderConfig({
                      tierMode: opt.id,
                      geminiApiKey: geminiTtsKey,
                      azureSpeechKey,
                      azureSpeechRegion,
                    });
                  }}
                  aria-pressed={ttsTierMode === opt.id}
                  className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition-colors cursor-pointer ${
                    ttsTierMode === opt.id
                      ? "bg-[#006A4E] text-white border-[#006A4E]"
                      : "bg-white text-slate-700 border-slate-200 hover:border-[#006A4E]"
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>

            {ttsTierMode === "gemini" && (
              <div className="flex flex-col sm:flex-row sm:items-center gap-2 bg-white p-2.5 rounded-xl border border-slate-200">
                <label htmlFor="gemini-tts-key" className="text-[11px] font-bold text-slate-700 shrink-0">
                  Gemini API Key:
                </label>
                <input
                  id="gemini-tts-key"
                  type="password"
                  value={geminiTtsKey}
                  onChange={(e) => {
                    const val = e.target.value;
                    setGeminiTtsKey(val);
                    setTtsProviderConfig({
                      tierMode: "gemini",
                      geminiApiKey: val,
                      azureSpeechKey,
                      azureSpeechRegion,
                    });
                  }}
                  placeholder={
                    serverCapabilities.hasServerGemini
                      ? "সার্ভার কী সক্রিয় (ঐচ্ছিক নিজস্ব কী লিখুন)"
                      : "AIza... (ব্রাউজারে সংরক্ষিত থাকবে)"
                  }
                  className="flex-1 text-xs px-2.5 py-1.5 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#006A4E]"
                />
              </div>
            )}

            {ttsTierMode === "azure" && (
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 bg-white p-2.5 rounded-xl border border-slate-200">
                <input
                  type="password"
                  value={azureSpeechKey}
                  aria-label="Azure Speech Key"
                  onChange={(e) => {
                    const val = e.target.value;
                    setAzureSpeechKey(val);
                    setTtsProviderConfig({
                      tierMode: "azure",
                      geminiApiKey: geminiTtsKey,
                      azureSpeechKey: val,
                      azureSpeechRegion,
                    });
                  }}
                  placeholder={
                    serverCapabilities.hasServerAzure
                      ? "সার্ভার কী সক্রিয় (ঐচ্ছিক)"
                      : "Azure Speech Key"
                  }
                  className="sm:col-span-2 text-xs px-2.5 py-1.5 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#006A4E]"
                />
                <input
                  type="text"
                  value={azureSpeechRegion}
                  aria-label="Azure Speech Region"
                  onChange={(e) => {
                    const val = e.target.value;
                    setAzureSpeechRegion(val);
                    setTtsProviderConfig({
                      tierMode: "azure",
                      geminiApiKey: geminiTtsKey,
                      azureSpeechKey,
                      azureSpeechRegion: val,
                    });
                  }}
                  placeholder="Region (যেমন eastus)"
                  className="text-xs px-2.5 py-1.5 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#006A4E]"
                />
              </div>
            )}

            <p className="text-[11px] text-slate-500">
              টিপস: Pro কী না থাকলেও অথবা কোটা শেষ হলেও স্বয়ংক্রিয়ভাবে ফ্রি Edge Neural ভয়েস দিয়েই আবৃত্তি চলবে।
            </p>
          </div>
        )}
      </div>

      {/* 🎭 Interactive Karaoke Audio Player Arena */}
      <section 
        aria-label="অডিও প্লেয়ার ও লিরিক্স ডিসপ্লে"
        data-paper-card="true"
        className="max-w-2xl mx-auto p-6 sm:p-10 rounded-3xl bg-[#F8FAFC] text-slate-900 border border-slate-200 shadow-lg space-y-6 text-center relative overflow-hidden transition-colors"
      >
        {/* Story Metadata & Gamified Badge */}
        <div className="space-y-1.5 relative z-10">
          <div className="flex items-center justify-center gap-2 flex-wrap">
            <span className="text-xs font-semibold px-3 py-1 rounded-full bg-[#EEF8F3] text-[#00563F] border border-[#CBE5D8] inline-block">
              {selectedItem.category} • {selectedItem.gradeName}
            </span>
            {isRepeatMode && (
              <span className="text-xs font-bold px-3 py-1 rounded-full bg-[#FFFBEB] text-[#3A2300] border border-[#FFB020] flex items-center gap-1">
                <Star className="w-3.5 h-3.5 fill-[#FFB020] text-[#D98A00]" />
                <span>স্টার: {earnedStars} / {selectedItem.lines.length}</span>
              </span>
            )}
          </div>
          <h3 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
            {selectedItem.title}
          </h3>
          <p className="text-xs text-slate-500 font-semibold">
            রচয়িতা: {selectedItem.author}
          </p>
        </div>

        {/* 🎬 Official YouTube Reference Track (for National Anthem / Original Vocal Tracks) */}
        {selectedItem.youtubeVideoId && (
          <div className="rounded-2xl bg-white border border-[#CBE5D8] p-3 sm:p-4 shadow-xs space-y-2.5 text-left relative z-10">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2 min-w-0">
                <span className="w-7 h-7 rounded-xl bg-[#EEF8F3] text-[#006A4E] border border-[#CBE5D8] flex items-center justify-center shrink-0">
                  <Video className="w-4 h-4" />
                </span>
                <div className="min-w-0">
                  <div className="text-xs sm:text-sm font-bold text-slate-900 truncate">
                    {selectedItem.youtubeTitle || "মূল সুরে গান (YouTube প্লেয়ার)"}
                  </div>
                  {selectedItem.youtubeChannel && (
                    <div className="text-[11px] text-slate-500 truncate">
                      সূত্র: {selectedItem.youtubeChannel}
                    </div>
                  )}
                </div>
              </div>
              <a
                href={`https://youtu.be/${selectedItem.youtubeVideoId}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[11px] font-bold px-2.5 py-1 rounded-lg bg-[#EEF8F3] text-[#00563F] border border-[#CBE5D8] hover:bg-[#006A4E] hover:text-white transition-colors shrink-0"
              >
                <span>YouTube-এ দেখুন</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>

            <div
              onPointerDown={() => {
                if (isPlayingRef.current || isPaused) stopAudio();
              }}
              className="aspect-video w-full rounded-xl overflow-hidden bg-slate-900 border border-slate-200"
            >
              <iframe
                ref={youtubeIframeRef}
                key={selectedItem.youtubeVideoId}
                src={`https://www.youtube-nocookie.com/embed/${selectedItem.youtubeVideoId}?rel=0&modestbranding=1&playsinline=1&enablejsapi=1`}
                title={selectedItem.youtubeTitle || selectedItem.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
                onLoad={() => {
                  try {
                    youtubeIframeRef.current?.contentWindow?.postMessage(
                      JSON.stringify({ event: "listening" }),
                      "*"
                    );
                  } catch {}
                }}
                className="w-full h-full border-0"
              />
            </div>

            <p className="text-[11px] text-slate-500 text-center">
              উপরের প্লেয়ারে শুদ্ধসুরে মূল জাতীয় সংগীত শুনুন অথবা নিচের লাইনে ট্যাপ করে আবৃত্তি ও বাউন্সিং-বল উচ্চারণ অনুশীলন করুন।
            </p>
          </div>
        )}

        {/* 🌟 Feature 1: Bouncing Ball Word-by-Word Karaoke Lines Display */}
        <div 
          role="region" 
          aria-live="polite"
          data-paper-inner="true"
          className="p-6 sm:p-8 rounded-3xl bg-white border border-slate-200 shadow-inner space-y-4 min-h-[200px] flex flex-col justify-center relative z-10 transition-colors"
        >
          {/* 🎭 Live Duet Speaker Indicator */}
          {isDuetMode && currentDuetSpeaker && isPlaying && (
            <div className="flex items-center justify-center mb-1.5">
              <div 
                key={currentDuetSpeaker.name}
                className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs sm:text-sm font-bold border-2 shadow-sm transition-all duration-300 animate-in fade-in zoom-in-90 ${currentDuetSpeaker.colorClass}`}
              >
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#006A4E] opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-[#006A4E]"></span>
                </span>
                <span className="text-base sm:text-lg">
                  {currentDuetSpeaker.avatar}
                </span>
                <span>
                  {currentDuetSpeaker.name} <span className="font-normal opacity-80 text-[11px] sm:text-xs">আবৃত্তি করছেন...</span>
                </span>
              </div>
            </div>
          )}
          {isDuetMode && !isPlaying && (
            <div className="flex items-center justify-center mb-1">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-semibold text-[#00563F] bg-[#EEF8F3] border border-[#CBE5D8]">
                <span>🎭 দ্বৈত কণ্ঠ সক্রিয় (চরিত্র ও সংলাপ অনুযায়ী স্বয়ংক্রিয়ভাবে কণ্ঠ পরিবর্তিত হবে)</span>
              </div>
            </div>
          )}
          {currentItemHasDialogue && !isDuetMode && (
            <div className="flex items-center justify-center mb-1">
              <Button
                variant="tonal"
                size="sm"
                leftIcon={<Sparkles className="w-3.5 h-3.5" />}
                onClick={() => {
                  updateDuetMode(true);
                  bgmEngine.playCelebrationChime();
                }}
                title="দ্বৈত কণ্ঠ মোড চালু করুন"
              >
                এই ছড়ায় একাধিক চরিত্র আছে — দ্বৈত কণ্ঠ চালু করুন
              </Button>
            </div>
          )}
          {selectedItem.lines.map((line, idx) => {
            const isCurrentLine = currentLineIndex === idx;
            const words = line.split(" ").filter(Boolean);

            return (
              <button
                key={idx}
                ref={(el) => {
                  lineButtonRefs.current[idx] = el;
                }}
                type="button"
                onClick={() => {
                  unlockMobileAudio({ primeSilent: true });
                  stopAudio();
                  setIsPlaying(true);
                  setIsPaused(false);
                  startRecitationFromLine(idx);
                }}
                aria-label={`লাইন ${idx + 1}: ${line} - শুনতে বা অনুশীলন করতে ট্যাপ করুন`}
                aria-current={isCurrentLine ? "true" : undefined}
                className={`w-full text-center transition-all duration-200 py-2.5 px-3 rounded-[14px] cursor-pointer hover:bg-[#EEF8F3]/60 select-none touch-manipulation focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#006A4E] min-h-[44px] flex items-center justify-center ${
                  isCurrentLine
                    ? "bg-[#EEF8F3] border-2 border-[#006A4E] shadow-xs"
                    : currentLineIndex > idx
                    ? "text-slate-400"
                    : "text-slate-800 border-2 border-transparent"
                }`}
                title="এই লাইনটি শুনতে বা অনুশীলন করতে ক্লিক করুন"
              >
                {isCurrentLine ? (
                  /* Word-by-word active line with Bouncing Ball 🟡 */
                  <div className="flex flex-wrap items-center justify-center gap-x-2 gap-y-1">
                    {words.map((word, wIdx) => {
                      const isBouncingWord = currentWordIndex === wIdx;
                      return (
                        <span key={wIdx} className="relative inline-block">
                          {isBouncingWord && (
                            <span 
                              className="absolute -top-3.5 left-1/2 -translate-x-1/2 w-2.5 h-2.5 bg-[#FFB020] rounded-full animate-bounce shadow-sm" 
                              aria-hidden="true"
                            />
                          )}
                          <span
                            className={`text-base sm:text-xl transition-all duration-150 px-1.5 py-0.5 rounded-lg ${
                              isBouncingWord
                                ? "text-[#00563F] font-bold bg-[#FFB020]/35"
                                : "text-[#00563F] font-semibold"
                            }`}
                          >
                            {word}
                          </span>
                        </span>
                      );
                    })}
                  </div>
                ) : (
                  <p className="text-base sm:text-xl font-semibold">
                    {line}
                  </p>
                )}
              </button>
            );
          })}
        </div>

        {/* 🌟 Phase 3: 'Listen & Repeat' Real Speech Recognition & Interactive Prompt Banner */}
        {isRepeatMode && isPlaying && repeatPhase === "waiting_user" && (
          <div className="bg-[#0F172A] text-white p-4 rounded-2xl shadow-lg animate-fade-in flex flex-col sm:flex-row items-center justify-between gap-3 relative z-10 border border-slate-700">
            <div className="flex items-center gap-3">
              <div className={`w-11 h-11 rounded-2xl flex items-center justify-center transition-all ${
                isRecognizing ? "bg-[#C0362C] ring-4 ring-rose-400/30" : "bg-white/15"
              }`}>
                <Mic className={`w-6 h-6 ${isRecognizing ? "text-white" : "text-[#FFB020]"}`} />
              </div>
              <div className="text-left space-y-0.5">
                <div className="flex items-center gap-2">
                  <h4 className="font-bold text-sm">এবার তোমার পালা! লাইনটি বলো...</h4>
                  {isRecognizing && (
                    <span className="text-[10px] bg-[#C0362C] text-white font-semibold px-2 py-0.5 rounded-full">
                      মাইক শুনছে 🔴
                    </span>
                  )}
                </div>
                <p className="text-xs text-slate-300">
                  {isRecognizing ? "স্পষ্ট করে লাইনটি আবৃত্তি করো..." : `সময় বাকি: ${countdown} সেকেন্ড`}
                </p>
                {userTranscript && (
                  <p className="text-xs bg-white/10 px-2.5 py-1 rounded-xl text-amber-200 font-semibold border border-white/10 flex items-center gap-1.5 mt-1">
                    <span>তুমি বলেছো:</span>
                    <strong className="text-white">&ldquo;{userTranscript}&rdquo;</strong>
                    {matchScore !== null && (
                      <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded-md ${
                        matchScore >= 50 ? "bg-[#0A8257] text-white" : "bg-[#FFB020] text-[#3A2300]"
                      }`}>
                        {matchScore}% মিল
                      </span>
                    )}
                  </p>
                )}
              </div>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <Button
                variant="play-marigold"
                leftIcon={<CheckCircle2 className="w-4 h-4" />}
                onClick={() => handleUserFinishedLine(currentLineIndex)}
                title="পরবর্তী লাইনে যেতে ক্লিক করুন"
              >
                আমি বলেছি! 👏
              </Button>
            </div>
          </div>
        )}

        {/* Success Feedback Banner */}
        {isRepeatMode && repeatPhase === "user_success" && (
          <div className="bg-[#0A8257] text-white py-2.5 px-4 rounded-2xl font-bold text-sm shadow-sm pp-pop flex items-center justify-center gap-2 relative z-10">
            <span>🎉 দারুণ আবৃত্তি হয়েছে! স্টার যুক্ত হলো! ⭐</span>
          </div>
        )}

        {/* 🏆 Phase 3: Recitation Completion Fanfare Card */}
        {isCompletedPoem && (
          <div className="p-6 sm:p-8 rounded-3xl bg-[#006A4E] text-white shadow-xl space-y-3 pp-pop relative z-10">
            <span className="text-4xl" aria-hidden="true">🏆</span>
            <h3 className="text-xl sm:text-2xl font-bold tracking-tight">
              অভিনন্দন! তুমি সম্পূর্ণ {itemTypeLabel} সফলভাবে শেষ করেছো!
            </h3>
            <p className="text-xs sm:text-sm text-emerald-100 font-medium">
              তুমি অর্জন করেছো মোট <strong className="text-white text-base font-bold px-1.5 py-0.5 rounded-md bg-white/15">{earnedStars}</strong>টি স্টার! ⭐
            </p>
            <div className="pt-2 flex items-center justify-center gap-3">
              <Button
                variant="play-marigold"
                leftIcon={<RotateCcw className="w-4 h-4" />}
                onClick={handleRestart}
              >
                আবার প্রথম থেকে শুরু করো
              </Button>
            </div>
          </div>
        )}

        {/* Playback Controls Bar (Soft-Solid 2.0 Student Play / Pause / Stop) */}
        <div className="space-y-2 pt-2 relative z-10">
          {isBuffering && isPlaying && (
            <div
              role="status"
              aria-live="polite"
              className="flex items-center justify-center gap-2 text-xs font-semibold text-[#00563F]"
            >
              <span className="relative flex h-2 w-2" aria-hidden="true">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#006A4E] opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#006A4E]" />
              </span>
              <span>অডিও প্রস্তুত হচ্ছে...</span>
            </div>
          )}

          <div className="flex items-center justify-center gap-3">
            <IconButton
              icon={<RotateCcw className="w-5 h-5" />}
              ariaLabel="প্রথম থেকে শুরু করুন"
              variant="secondary"
              size="lg"
              onClick={handleRestart}
            />

            <Button
              variant={isPlaying ? "play-marigold" : "play-green"}
              aria-busy={isBuffering || undefined}
              data-buffering={isBuffering ? "true" : undefined}
              leftIcon={
                isBuffering ? (
                  <Loader2 className="w-5 h-5 animate-spin" />
                ) : isPlaying ? (
                  <Pause className="w-5 h-5 fill-current" />
                ) : (
                  <Play className="w-5 h-5 fill-current" />
                )
              }
              onClick={handlePlay}
              className="px-7"
            >
              {playButtonLabel}
            </Button>

            {(isPlaying || isPaused) && (
              <IconButton
                icon={<Square className="w-4 h-4 fill-current" />}
                ariaLabel="আবৃত্তি থামান"
                variant="danger-tonal"
                size="lg"
                onClick={stopAudio}
                title="সম্পূর্ণ থামাও"
              />
            )}
          </div>
        </div>

        {/* 🎙️ Feature 4: My Recitation Audio Recorder Deck */}
        <div className="pt-4 border-t border-slate-200 space-y-3 relative z-10 text-left">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-700 flex items-center gap-1.5">
              <Radio className="w-4 h-4 text-[#006A4E]" />
              <span>আমার কণ্ঠে আবৃত্তি রেকর্ড করো (My Recitation)</span>
            </span>

            {isRecording && (
              <span className="text-xs font-bold text-[#C0362C] flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-[#C0362C] animate-ping" />
                রেকর্ডিং চলছে: {recordingSeconds}s
              </span>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {!isRecording ? (
              <Button
                variant="danger-tonal"
                size="sm"
                leftIcon={<Mic className="w-4 h-4" />}
                onClick={startRecording}
              >
                নিজের কণ্ঠে রেকর্ড শুরু করো
              </Button>
            ) : (
              <Button
                variant="danger"
                size="sm"
                leftIcon={<MicOff className="w-4 h-4" />}
                onClick={stopRecording}
              >
                রেকর্ডিং থামাও ({recordingSeconds}s)
              </Button>
            )}

            {recordedAudioUrl && !isRecording && (
              <div className="flex items-center gap-2 bg-[#EEF8F3] border border-[#CBE5D8] p-1.5 rounded-xl">
                <audio 
                  src={recordedAudioUrl} 
                  controls 
                  className="h-8 max-w-[210px] sm:max-w-[260px]"
                />
                <IconButton
                  icon={<Trash2 className="w-4 h-4" />}
                  ariaLabel="রেকর্ড মুছে ফেলুন"
                  variant="danger-tonal"
                  size="sm"
                  onClick={() => setRecordedAudioUrl(null)}
                />
              </div>
            )}
          </div>

          {recorderError && (
            <p className="text-[11px] text-[#C0362C] font-semibold">{recorderError}</p>
          )}
        </div>

        {/* Moral Theme Note */}
        <div className="pt-2 text-xs text-slate-600 border-t border-slate-200 font-medium relative z-10 text-center">
          💡 <strong className="text-slate-800">শিখন মূল্যবোধ:</strong> {selectedItem.moralOrTheme}
        </div>
      </section>
    </article>
  );
}
