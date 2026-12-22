"use client";

import { useState, useEffect, useSyncExternalStore } from "react";
import confetti from "canvas-confetti";
import { 
  Check, 
  X, 
  CheckCircle2, 
  ChevronDown,
  Heart
} from "lucide-react";
import { playSuccessChime, playPopSound } from "@/utils/bornomalaAudio";
import BrandHomeLink from "@/components/BrandHomeLink";
import InstallAppButton from "@/components/InstallAppButton";
import { Button, IconButton, SegmentedControl } from "@/components/ui";

export interface FontOption {
  id: string;
  name: string;
  englishName: string;
  cssFamily: string;
  description: string;
  badge: string;
}

export const AVAILABLE_FONTS: FontOption[] = [
  {
    id: "hind-siliguri",
    name: "হিন্দ শিলিগুড়ি",
    englishName: "Hind Siliguri",
    cssFamily: "'Hind Siliguri', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
    description: "আধুনিক, পরিচ্ছন্ন ও ডিজিটাল স্ক্রিনে সুস্পষ্ট",
    badge: "ডিফল্ট",
  },
  {
    id: "kalpurush",
    name: "কালপুরুষ",
    englishName: "Kalpurush",
    cssFamily: "'Kalpurush', 'SolaimanLipi', 'Hind Siliguri', sans-serif",
    description: "এনসিটিবি পাঠ্যবই ও পরীক্ষার প্রশ্নপত্রের মতো রূপ",
    badge: "পাঠ্যবই",
  },
  {
    id: "noto-sans",
    name: "নোটো স্যান্স বাংলা",
    englishName: "Noto Sans Bengali",
    cssFamily: "'Noto Sans Bengali', -apple-system, BlinkMacSystemFont, sans-serif",
    description: "গুগলের আন্তর্জাতিক মানের নিখুঁত ফন্ট",
    badge: "গুগল",
  },
  {
    id: "atma",
    name: "আত্মা (প্লেফুল)",
    englishName: "Atma",
    cssFamily: "'Atma', cursive, sans-serif",
    description: "প্রাক-প্রাথমিক শিশুদের উপযোগী মজার কার্টুন ফন্ট",
    badge: "বাচ্চাদের প্রিয়",
  },
  {
    id: "anek-bangla",
    name: "অনিক বাংলা",
    englishName: "Anek Bangla",
    cssFamily: "'Anek Bangla', sans-serif",
    description: "বোল্ড ও আধুনিক আকর্ষণীয় ডিসপ্লে ফন্ট",
    badge: "ডিসপ্লে",
  },
  {
    id: "mina",
    name: "মীনা",
    englishName: "Mina",
    cssFamily: "'Mina', sans-serif",
    description: "সহজ পাঠযোগ্য একাডেমিক প্রাতিষ্ঠানিক ফন্ট",
    badge: "একাডেমিক",
  },
  {
    id: "noto-serif",
    name: "নোটো সেরিফ বাংলা",
    englishName: "Noto Serif Bengali",
    cssFamily: "'Noto Serif Bengali', serif",
    description: "ঐতিহ্যবাহী সাহিত্যিক ভাবগাম্ভীর্যপূর্ণ সেরিফ ফন্ট",
    badge: "সাহিত্যিক",
  },
];

export interface FontSizeOption {
  id: string;
  name: string;
  scale: string;
  label: string;
}

export const AVAILABLE_FONT_SIZES: FontSizeOption[] = [
  { id: "normal", name: "স্বাভাবিক", scale: "100%", label: "A (১০০%)" },
  { id: "medium", name: "মাঝারি", scale: "110%", label: "A+ (১১০%)" },
  { id: "large", name: "বড়", scale: "125%", label: "A++ (১২৫%)" },
];

const subscribeFont = (callback: () => void) => {
  if (typeof window === "undefined") return () => {};
  window.addEventListener("font-change", callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener("font-change", callback);
    window.removeEventListener("storage", callback);
  };
};

const getFontSnapshot = () => {
  if (typeof window === "undefined") return "hind-siliguri";
  const saved = localStorage.getItem("pp_active_font_id");
  return saved && AVAILABLE_FONTS.some((f) => f.id === saved) ? saved : "hind-siliguri";
};

const getSizeSnapshot = () => {
  if (typeof window === "undefined") return "normal";
  const saved = localStorage.getItem("pp_active_font_size_id");
  return saved && AVAILABLE_FONT_SIZES.some((s) => s.id === saved) ? saved : "normal";
};

export type ThemeMode = "default" | "paper" | "glass-light" | "glass-dark";

export interface ThemeOption {
  id: ThemeMode;
  name: string;
  shortName: string;
  icon: string;
  className: string | null;
  toast: string;
  confettiColors: string[];
  title: string;
}

export const AVAILABLE_THEMES: ThemeOption[] = [
  {
    id: "default",
    name: "শুভ্র",
    shortName: "শুভ্র",
    icon: "☀️",
    className: null,
    toast: "☀️ ডিফল্ট শুভ্র থিম চালু হয়েছে!",
    confettiColors: ["#059669", "#0284c7", "#f59e0b", "#ffffff"],
    title: "ডিফল্ট উজ্জ্বল থিম",
  },
  {
    id: "paper",
    name: "কাগজ",
    shortName: "কাগজ",
    icon: "📜",
    className: "paper-mode",
    toast: "📜 ক্লাসিক কাগজের থিম চালু হয়েছে! (চোখের জন্য আরামদায়ক)",
    confettiColors: ["#905A04", "#ECE1CE", "#2F240E", "#D4AF37"],
    title: "চোখের আরামদায়ক ক্লাসিক কাগজের থিম",
  },
  {
    id: "glass-light",
    name: "শাপলা শুভ্র",
    shortName: "শাপলা",
    icon: "🪷",
    className: "glass-light-mode",
    toast: "🪷 শাপলা শুভ্র ডিজাইন থিম চালু হয়েছে!",
    confettiColors: ["#006A4E", "#FAFCFB", "#F59E0B", "#DCE6E0"],
    title: "শাপলা শুভ্র ও বটতলা সবুজ (Shapla Paper) থিম",
  },
  {
    id: "glass-dark",
    name: "ডার্ক গ্লাস",
    shortName: "ডার্ক",
    icon: "🌌",
    className: "glass-dark-mode",
    toast: "🌌 মিডনাইট ডার্ক গ্লাস থিম চালু হয়েছে!",
    confettiColors: ["#24363C", "#63B3ED", "#D0B679", "#F1F5F9"],
    title: "মিডনাইট ফ্রস্টেড ডার্ক গ্লাস থিম",
  },
];

const ALL_THEME_CLASSES = ["paper-mode", "glass-light-mode", "glass-dark-mode"] as const;

const subscribeThemeMode = (callback: () => void) => {
  if (typeof window === "undefined") return () => {};
  window.addEventListener("theme-mode-change", callback);
  window.addEventListener("paper-mode-change", callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener("theme-mode-change", callback);
    window.removeEventListener("paper-mode-change", callback);
    window.removeEventListener("storage", callback);
  };
};

const getThemeModeSnapshot = (): ThemeMode => {
  if (typeof window === "undefined") return "glass-light";
  const saved = localStorage.getItem("pp_theme_mode") as ThemeMode | null;
  if (saved && AVAILABLE_THEMES.some((t) => t.id === saved)) {
    return saved;
  }
  return localStorage.getItem("pp_paper_mode") === "true" ? "paper" : "glass-light";
};

const getThemeModeServerSnapshot = (): ThemeMode => "glass-light";

export default function SiteFooter() {
  // Current active preferences via useSyncExternalStore
  const activeFontId = useSyncExternalStore(subscribeFont, getFontSnapshot, () => "hind-siliguri");
  const activeSizeId = useSyncExternalStore(subscribeFont, getSizeSnapshot, () => "normal");

  // Modal Open & Selection inside modal
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const [modalFontId, setModalFontId] = useState<string>("hind-siliguri");
  const [modalSizeId, setModalSizeId] = useState<string>("normal");

  // Active site color theme ("default" | "paper" | "glass-light" | "glass-dark")
  const activeTheme = useSyncExternalStore(
    subscribeThemeMode,
    getThemeModeSnapshot,
    getThemeModeServerSnapshot
  );

  // Success Toast Notification
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Ensure root CSS variables match saved preferences on client mount (pure DOM effect, no setState)
  useEffect(() => {
    try {
      const savedFont = localStorage.getItem("pp_active_font_id");
      const savedSize = localStorage.getItem("pp_active_font_size_id");

      const targetFontId = savedFont && AVAILABLE_FONTS.some((f) => f.id === savedFont) ? savedFont : "hind-siliguri";
      const fontObj = AVAILABLE_FONTS.find((f) => f.id === targetFontId);
      if (fontObj) {
        document.documentElement.style.setProperty("--font-active", fontObj.cssFamily);
      }

      if (savedSize && AVAILABLE_FONT_SIZES.some((s) => s.id === savedSize)) {
        const sizeObj = AVAILABLE_FONT_SIZES.find((s) => s.id === savedSize)!;
        document.documentElement.style.setProperty("--font-scale", sizeObj.scale);
      }
    } catch {}
  }, []);

  // Switch between Default, Warm Paper, Frosted Light Glass & Midnight Dark Glass themes
  const selectTheme = (nextTheme: ThemeMode) => {
    if (nextTheme === activeTheme) return;
    playPopSound();

    const root = document.documentElement;
    root.classList.remove(...ALL_THEME_CLASSES);
    const themeObj = AVAILABLE_THEMES.find((t) => t.id === nextTheme) || AVAILABLE_THEMES[0];
    if (themeObj.className) {
      root.classList.add(themeObj.className);
    }

    try {
      localStorage.setItem("pp_theme_mode", nextTheme);
      localStorage.setItem("pp_paper_mode", nextTheme === "paper" ? "true" : "false");
    } catch {}

    if (nextTheme !== "default") {
      confetti({
        particleCount: 45,
        spread: 60,
        origin: { y: 0.86 },
        colors: themeObj.confettiColors,
      });
    }

    setToastMessage(themeObj.toast);

    if (typeof window !== "undefined") {
      window.dispatchEvent(new Event("theme-mode-change"));
      window.dispatchEvent(new Event("paper-mode-change"));
    }

    setTimeout(() => {
      setToastMessage(null);
    }, 3500);
  };

  // Open customization modal
  const handleOpenModal = () => {
    playPopSound();
    setModalFontId(activeFontId);
    setModalSizeId(activeSizeId);
    setIsModalOpen(true);
  };

  // Close modal without saving
  const handleCloseModal = () => {
    playPopSound();
    setIsModalOpen(false);
  };

  // Confirm and Apply Changes
  const handleConfirmChanges = () => {
    const fontObj = AVAILABLE_FONTS.find((f) => f.id === modalFontId) || AVAILABLE_FONTS[0];
    const sizeObj = AVAILABLE_FONT_SIZES.find((s) => s.id === modalSizeId) || AVAILABLE_FONT_SIZES[0];

    // Apply to CSS variables on root
    document.documentElement.style.setProperty("--font-active", fontObj.cssFamily);
    document.documentElement.style.setProperty("--font-scale", sizeObj.scale);

    try {
      localStorage.setItem("pp_active_font_id", fontObj.id);
      localStorage.setItem("pp_active_font_size_id", sizeObj.id);
    } catch {}

    if (typeof window !== "undefined") {
      window.dispatchEvent(new Event("font-change"));
    }

    playSuccessChime();
    confetti({
      particleCount: 70,
      spread: 60,
      origin: { y: 0.8 },
      colors: ["#ec4899", "#3b82f6", "#10b981", "#f59e0b"]
    });

    setIsModalOpen(false);
    setToastMessage(`ফন্ট সফলভাবে '${fontObj.name}' (${sizeObj.label})-এ পরিবর্তিত হয়েছে!`);

    setTimeout(() => {
      setToastMessage(null);
    }, 3500);
  };

  const activeFont = AVAILABLE_FONTS.find((f) => f.id === activeFontId) || AVAILABLE_FONTS[0];
  const modalFont = AVAILABLE_FONTS.find((f) => f.id === modalFontId) || AVAILABLE_FONTS[0];
  const modalSize = AVAILABLE_FONT_SIZES.find((s) => s.id === modalSizeId) || AVAILABLE_FONT_SIZES[0];

  return (
    <>
      {/* 🦶 Minimalist, Elegant, Compact Footer */}
      <footer data-site-footer="true" className="mt-auto border-t border-slate-200/90 bg-white/95 py-5 px-4 sm:px-6 lg:px-8 w-full print:hidden">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          
          {/* Left: Clickable Brand Branding */}
          <BrandHomeLink variant="footer" />

          {/* Center: Sleek Font & Paper Mode Switch Controls */}
          <div className="flex flex-wrap items-center justify-center gap-2 bg-slate-100/90 p-1.5 rounded-2xl border border-slate-200 transition-all">
            <Button
              variant="secondary"
              size="sm"
              onClick={handleOpenModal}
              leftIcon={
                <span className="w-5 h-5 rounded-md bg-[#EEF8F3] text-[#00563F] flex items-center justify-center text-[11px] font-bold">
                  Aa
                </span>
              }
              rightIcon={<ChevronDown className="w-3.5 h-3.5 text-slate-400" />}
              title="ফন্ট বা সাইজ পরিবর্তন করতে ক্লিক করুন"
            >
              <span>
                ফন্ট: <strong className="text-[#006A4E] font-semibold">{activeFont.name}</strong>
              </span>
            </Button>

            {/* 🎨 4-Theme Background Switcher (শুভ্র • কাগজ • হালকা গ্লাস • ডার্ক গ্লাস) */}
            <div
              role="radiogroup"
              aria-label="ব্যাকগ্রাউন্ড থিম নির্বাচন"
              data-theme-switcher="true"
              className="inline-flex flex-wrap items-center justify-center gap-1 p-1 rounded-xl bg-white/85 border border-slate-200/80 shadow-xs"
            >
              <span className="hidden lg:inline-flex items-center px-1.5 text-[11px] font-semibold text-slate-500">
                থিম:
              </span>
              {AVAILABLE_THEMES.map((theme) => {
                const isActive = activeTheme === theme.id;
                const activeClass =
                  theme.id === "paper"
                    ? "bg-[#ECE1CE] text-[#2F240E] border-[#905A04]/45 shadow-xs"
                    : theme.id === "glass-light"
                    ? "bg-[#D5E1E4] text-[#0F172A] border-[#53A2C9]/60 shadow-xs"
                    : theme.id === "glass-dark"
                    ? "bg-[#24363C] text-[#D0B679] border-[#63B3ED]/60 shadow-xs"
                    : "bg-[#006A4E] text-white border-[#006A4E] shadow-xs";

                return (
                  <button
                    key={theme.id}
                    type="button"
                    role="radio"
                    aria-checked={isActive}
                    data-theme-option={theme.id}
                    onClick={() => selectTheme(theme.id)}
                    title={theme.title}
                    className={`inline-flex items-center gap-1 px-2.5 py-1.5 min-h-[34px] rounded-[10px] text-[11px] font-semibold border transition-colors active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#006A4E] ${
                      isActive
                        ? `${activeClass} ring-1 ring-black/5`
                        : "bg-transparent border-transparent text-slate-600 hover:bg-slate-200/60 hover:text-slate-900"
                    }`}
                  >
                    <span aria-hidden="true" className="text-xs leading-none">
                      {theme.icon}
                    </span>
                    <span className="hidden sm:inline pt-[1px]">{theme.name}</span>
                    <span className="sm:hidden pt-[1px]">{theme.shortName}</span>
                  </button>
                );
              })}
            </div>

            <InstallAppButton variant="footer" />
          </div>

          {/* Right: Copyright */}
          <div className="text-center md:text-right text-xs text-slate-500">
            <p className="flex items-center justify-center md:justify-end gap-1">
              <span>তৈরি করা হয়েছে</span>
              <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500 inline" aria-hidden="true" />
              <span>শিশুদের হাসিমুখের জন্য</span>
            </p>
            <p className="text-[11px] text-slate-400 mt-0.5">
              © ২০২৬ প্রাথমিক পাঠশালা • সর্বস্বত্ব সংরক্ষিত
            </p>
          </div>

        </div>
      </footer>

      {/* 🔔 Toast Notification on Save */}
      {toastMessage && (
        <div className="fixed bottom-6 left-4 right-4 sm:left-auto sm:right-6 z-50 max-w-[calc(100vw-2rem)] sm:max-w-md flex items-center gap-2.5 px-4 py-2.5 rounded-2xl bg-slate-900 text-white text-xs sm:text-sm font-bold shadow-2xl border border-slate-700 animate-in fade-in slide-in-from-bottom-3 duration-200">
          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
          <span className="min-w-0 break-words">{toastMessage}</span>
        </div>
      )}

      {/* 🎨 POPUP WINDOW (MODAL): Font & Size Customization with Live Preview */}
      {isModalOpen && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-slate-950/70 backdrop-blur-sm overflow-y-auto animate-in fade-in duration-200"
          role="dialog"
          aria-modal="true"
          aria-labelledby="font-modal-title"
        >
          <div className="bg-white rounded-3xl max-w-xl w-full shadow-2xl border border-slate-200 overflow-hidden flex flex-col my-auto animate-in zoom-in-95 duration-200">
            
            {/* Modal Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200 bg-[#EEF8F3]/60">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-[12px] bg-[#006A4E] text-white flex items-center justify-center text-base font-bold shadow-xs">
                  Aa
                </div>
                <div>
                  <h3 id="font-modal-title" className="text-base font-bold text-slate-900">
                    বাংলা ফন্ট ও হরফের আকার নির্বাচন
                  </h3>
                  <p className="text-xs text-slate-500">
                    পছন্দমতো ফন্ট বেছে লাইভ প্রিভিউ দেখে কনফার্ম করুন
                  </p>
                </div>
              </div>

              <IconButton
                icon={<X className="w-5 h-5" />}
                ariaLabel="বন্ধ করুন"
                showTooltip={false}
                variant="ghost"
                size="md"
                onClick={handleCloseModal}
              />
            </div>

            {/* Modal Content */}
            <div className="p-6 space-y-5 max-h-[75vh] overflow-y-auto">
              
              {/* 1. Font Selection Grid */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-700 block">
                  ১. বাংলা ফন্ট বেছে নিন:
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {AVAILABLE_FONTS.map((font) => {
                    const isSelected = font.id === modalFontId;
                    return (
                      <button
                        key={font.id}
                        type="button"
                        onClick={() => {
                          playPopSound();
                          setModalFontId(font.id);
                        }}
                        className={`p-2.5 rounded-2xl border-2 text-left transition-all flex flex-col justify-between gap-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#006A4E] ${
                          isSelected
                            ? "border-[#006A4E] bg-[#EEF8F3]/70 shadow-xs"
                            : "border-slate-200 bg-white hover:border-slate-300"
                        }`}
                      >
                        <div className="flex items-center justify-between gap-1">
                          <span className="text-[10px] font-semibold px-1.5 py-0.5 rounded-md bg-slate-100 text-slate-600">
                            {font.badge}
                          </span>
                          {isSelected && (
                            <Check className="w-3.5 h-3.5 text-[#006A4E] stroke-[2.5]" />
                          )}
                        </div>

                        <div>
                          <span 
                            className="text-base font-bold text-slate-900 block leading-tight truncate"
                            style={{ fontFamily: font.cssFamily }}
                          >
                            {font.name}
                          </span>
                          <span className="text-[10px] text-slate-400 block truncate">
                            {font.englishName}
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 2. Font Size Selection */}
              <div className="space-y-2">
                <label className="text-xs font-semibold text-slate-700 block">
                  ২. হরফের আকার নির্ধারণ করুন:
                </label>
                <SegmentedControl
                  ariaLabel="হরফের আকার নির্বাচন"
                  roleMode="radiogroup"
                  size="md"
                  fullWidth
                  value={modalSizeId}
                  onChange={(nextId) => {
                    playPopSound();
                    setModalSizeId(nextId);
                  }}
                  options={AVAILABLE_FONT_SIZES.map((size) => ({
                    value: size.id,
                    label: `${size.label} (${size.name})`,
                    shortLabel: size.label,
                  }))}
                />
              </div>

              {/* 3. Live Preview Card */}
              <div className="space-y-1.5">
                <span className="text-xs font-semibold text-slate-600 flex items-center justify-between">
                  <span>লাইভ প্রিভিউ (Live Preview):</span>
                  <span className="text-[11px] text-[#00563F] font-semibold">
                    {modalFont.name} • {modalSize.name}
                  </span>
                </span>
                
                <div 
                  className="p-4 rounded-2xl bg-[#EEF8F3]/40 border border-[#CBEADB] text-slate-900 space-y-2 transition-all"
                  style={{ 
                    fontFamily: modalFont.cssFamily,
                    fontSize: modalSize.scale
                  }}
                >
                  <p className="font-bold leading-relaxed text-slate-900">
                    &ldquo;আমার সোনার বাংলা, আমি তোমায় ভালোবাসি। চিরদিন তোমার আকাশ, তোমার বাতাস, আমার প্রাণে বাজায় বাঁশি।&rdquo;
                  </p>
                  <p className="text-xs text-slate-500 font-medium">
                    অ আ ই ঈ উ ঊ • ক খ গ ঘ ঙ • ১ ২ ৩ ৪ ৫ ৬ ৭ ৮ ৯ ০
                  </p>
                </div>
              </div>

            </div>

            {/* Modal Actions Footer */}
            <div className="flex items-center justify-end gap-2.5 px-6 py-4 border-t border-slate-200 bg-slate-50">
              <Button variant="ghost" size="md" onClick={handleCloseModal}>
                <span>বাতিল</span>
              </Button>

              <Button
                variant="primary"
                size="md"
                leftIcon={<Check className="w-4 h-4" />}
                onClick={handleConfirmChanges}
              >
                <span>নিশ্চিত করুন ও সেভ করুন</span>
              </Button>
            </div>

          </div>
        </div>
      )}
    </>
  );
}
