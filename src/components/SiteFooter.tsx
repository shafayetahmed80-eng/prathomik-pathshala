"use client";

import { useState, useEffect, useSyncExternalStore } from "react";
import {
  Check,
  X,
  CheckCircle2,
  ChevronDown,
  Sun,
  ScrollText,
  Layers,
  Moon,
} from "lucide-react";
import { playPopSound } from "@/utils/bornomalaAudio";
import BrandHomeLink from "@/components/BrandHomeLink";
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
    description: "পর্দায় স্পষ্ট ও সাবলীল বাংলা বর্ণ",
    badge: "ডিফল্ট",
  },
  {
    id: "kalpurush",
    name: "কালপুরুষ",
    englishName: "Kalpurush",
    cssFamily: "'Kalpurush', 'SolaimanLipi', 'Hind Siliguri', sans-serif",
    description: "এনসিটিবি পাঠ্যবই ও পরীক্ষার প্রশ্নপত্রের রূপ",
    badge: "পাঠ্যবই",
  },
  {
    id: "noto-sans",
    name: "নোটো স্যান্স বাংলা",
    englishName: "Noto Sans Bengali",
    cssFamily: "'Noto Sans Bengali', -apple-system, BlinkMacSystemFont, sans-serif",
    description: "গুগলের সুষম ও পরিচ্ছন্ন বর্ণরূপ",
    badge: "গুগল",
  },
  {
    id: "atma",
    name: "আত্মা",
    englishName: "Atma",
    cssFamily: "'Atma', cursive, sans-serif",
    description: "প্রাক-প্রাথমিক শিশুদের উপযোগী প্লেফুল ফন্ট",
    badge: "শিশুতোষ",
  },
  {
    id: "anek-bangla",
    name: "অনিক বাংলা",
    englishName: "Anek Bangla",
    cssFamily: "'Anek Bangla', sans-serif",
    description: "ঘন ও স্পষ্ট শিরোনামের ফন্ট",
    badge: "শিরোনাম",
  },
  {
    id: "mina",
    name: "মীনা",
    englishName: "Mina",
    cssFamily: "'Mina', sans-serif",
    description: "সহজ পাঠযোগ্য প্রাতিষ্ঠানিক ফন্ট",
    badge: "একাডেমিক",
  },
  {
    id: "noto-serif",
    name: "নোটো সেরিফ বাংলা",
    englishName: "Noto Serif Bengali",
    cssFamily: "'Noto Serif Bengali', serif",
    description: "সাহিত্যিক ও প্রিন্ট-উপযোগী সেরিফ ফন্ট",
    badge: "সেরিফ",
  },
];

export interface FontSizeOption {
  id: string;
  name: string;
  scale: string;
  label: string;
}

export const AVAILABLE_FONT_SIZES: FontSizeOption[] = [
  { id: "normal", name: "স্বাভাবিক", scale: "100%", label: "১০০%" },
  { id: "medium", name: "মাঝারি", scale: "110%", label: "১১০%" },
  { id: "large", name: "বড়", scale: "125%", label: "১২৫%" },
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
  lucideIcon: React.ElementType;
  className: string | null;
  toast: string;
  title: string;
}

export const AVAILABLE_THEMES: ThemeOption[] = [
  {
    id: "default",
    name: "উষ্ণ কাগজ",
    shortName: "উষ্ণ",
    lucideIcon: Sun,
    className: null,
    toast: "উষ্ণ কাগজের পটভূমি চালু হয়েছে",
    title: "ডিফল্ট উষ্ণ কাগজের পটভূমি",
  },
  {
    id: "paper",
    name: "পাণ্ডুলিপি",
    shortName: "পাণ্ডুলিপি",
    lucideIcon: ScrollText,
    className: "paper-mode",
    toast: "পাণ্ডুলিপি কাগজ থিম চালু হয়েছে",
    title: "চোখের আরামদায়ক ক্লাসিক কাগজের থিম",
  },
  {
    id: "glass-light",
    name: "শুভ্র",
    shortName: "শুভ্র",
    lucideIcon: Layers,
    className: "glass-light-mode",
    toast: "শুভ্র নিরপেক্ষ থিম চালু হয়েছে",
    title: "শুভ্র ও নিরপেক্ষ পটভূমি",
  },
  {
    id: "glass-dark",
    name: "ডার্ক",
    shortName: "ডার্ক",
    lucideIcon: Moon,
    className: "glass-dark-mode",
    toast: "ডার্ক থিম চালু হয়েছে",
    title: "রাতের পড়া ও কাজের জন্য ডার্ক থিম",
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
  if (typeof window === "undefined") return "default";
  const saved = localStorage.getItem("pp_theme_mode") as ThemeMode | null;
  if (saved && AVAILABLE_THEMES.some((t) => t.id === saved)) {
    return saved;
  }
  return localStorage.getItem("pp_paper_mode") === "true" ? "paper" : "default";
};

const getThemeModeServerSnapshot = (): ThemeMode => "default";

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

  // Toast notification
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Ensure root CSS variables match saved preferences on client mount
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

  // Switch between themes cleanly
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

    setToastMessage(themeObj.toast);

    if (typeof window !== "undefined") {
      window.dispatchEvent(new Event("theme-mode-change"));
      window.dispatchEvent(new Event("paper-mode-change"));
    }

    setTimeout(() => {
      setToastMessage(null);
    }, 3000);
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

    document.documentElement.style.setProperty("--font-active", fontObj.cssFamily);
    document.documentElement.style.setProperty("--font-scale", sizeObj.scale);

    try {
      localStorage.setItem("pp_active_font_id", fontObj.id);
      localStorage.setItem("pp_active_font_size_id", sizeObj.id);
    } catch {}

    if (typeof window !== "undefined") {
      window.dispatchEvent(new Event("font-change"));
    }

    playPopSound();
    setIsModalOpen(false);
    setToastMessage(`ফন্ট '${fontObj.name}' (${sizeObj.label})-এ সংরক্ষিত হয়েছে`);

    setTimeout(() => {
      setToastMessage(null);
    }, 3000);
  };

  const activeFont = AVAILABLE_FONTS.find((f) => f.id === activeFontId) || AVAILABLE_FONTS[0];
  const modalFont = AVAILABLE_FONTS.find((f) => f.id === modalFontId) || AVAILABLE_FONTS[0];
  const modalSize = AVAILABLE_FONT_SIZES.find((s) => s.id === modalSizeId) || AVAILABLE_FONT_SIZES[0];

  return (
    <>
      <footer data-site-footer="true" className="mt-auto border-t border-[var(--pp-border)] bg-[var(--pp-surface)] py-6 px-4 sm:px-6 lg:px-8 w-full print:hidden">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          {/* Left: Clickable Brand Link */}
          <BrandHomeLink variant="footer" />

          {/* Center: Font & Surface Theme Switch Controls */}
          <div className="flex flex-wrap items-center justify-center gap-2">
            <Button
              variant="secondary"
              size="sm"
              onClick={handleOpenModal}
              leftIcon={
                <span className="text-xs font-semibold text-[#006A4E]">
                  কখ
                </span>
              }
              rightIcon={<ChevronDown className="w-3.5 h-3.5 stroke-[1.5] text-[var(--pp-subtle)]" />}
              title="ফন্ট বা আকার পরিবর্তন করতে ক্লিক করুন"
            >
              <span>
                ফন্ট: <strong className="font-semibold text-[var(--pp-text)]">{activeFont.name}</strong>
              </span>
            </Button>

            {/* 4-Theme Surface Switcher */}
            <div
              role="radiogroup"
              aria-label="ব্যাকগ্রাউন্ড থিম নির্বাচন"
              data-theme-switcher="true"
              className="inline-flex flex-wrap items-center justify-center gap-1 p-1 rounded-xl bg-[var(--pp-surface-pressed)] border border-[var(--pp-border)]"
            >
              {AVAILABLE_THEMES.map((theme) => {
                const isActive = activeTheme === theme.id;
                const Icon = theme.lucideIcon;
                const activeClass =
                  theme.id === "paper"
                    ? "bg-[#2F240E] text-[#F8F6F0] border-[#2F240E]"
                    : "bg-[#006A4E] text-white border-[#006A4E]";

                return (
                  <button
                    key={theme.id}
                    type="button"
                    role="radio"
                    aria-checked={isActive}
                    data-theme-option={theme.id}
                    onClick={() => selectTheme(theme.id)}
                    title={theme.title}
                    className={`inline-flex items-center gap-1.5 px-2.5 h-8 rounded-lg text-xs font-medium border transition-colors duration-150 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#006A4E] ${
                      isActive
                        ? activeClass
                        : "bg-transparent border-transparent text-[var(--pp-muted)] hover:bg-black/5 hover:text-[var(--pp-text)]"
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5 stroke-[1.5]" aria-hidden="true" />
                    <span className="hidden sm:inline">{theme.name}</span>
                    <span className="sm:hidden">{theme.shortName}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right: Attribution & Copyright */}
          <div className="text-center md:text-right text-xs text-[var(--pp-muted)] space-y-0.5">
            <p className="font-medium text-[var(--pp-text)]">
              প্রাথমিক বিদ্যালয় শিক্ষাক্রম ও পাঠ্যবই সহায়িকা
            </p>
            <p className="text-xs text-[var(--pp-muted)]">
              © ২০২৬ প্রাথমিক পাঠশালা · এনসিটিবি ২০২৬
            </p>
          </div>
        </div>
      </footer>

      {/* Toast Notification (docked cleanly below sticky header to avoid overlapping footer copyright) */}
      {toastMessage && (
        <div className="fixed top-20 right-4 sm:right-6 z-50 flex items-center gap-2.5 px-4 py-2.5 rounded-xl bg-[var(--pp-ink)] text-white text-xs sm:text-sm font-medium shadow-md border border-white/10 animate-in fade-in slide-in-from-top-2 duration-150">
          <CheckCircle2 className="w-4 h-4 text-[#4CC38A] shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Font & Size Customization Modal */}
      {isModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/45 overflow-y-auto animate-in fade-in duration-150"
          role="dialog"
          aria-modal="true"
          aria-labelledby="font-modal-title"
          onClick={handleCloseModal}
        >
          <div
            className="bg-[var(--pp-surface)] rounded-2xl max-w-xl w-full shadow-lg border border-[var(--pp-border)] overflow-hidden flex flex-col my-auto animate-in zoom-in-95 duration-150"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-[var(--pp-border)] bg-[var(--background)]">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-[#006A4E] text-white flex items-center justify-center text-sm font-semibold">
                  কখ
                </div>
                <div>
                  <h3 id="font-modal-title" className="text-base font-semibold text-[var(--pp-text)]">
                    বাংলা ফন্ট ও হরফের আকার
                  </h3>
                  <p className="text-xs text-[var(--pp-muted)]">
                    পছন্দের ফন্ট বাছাই করে লাইভ নমুনা দেখে নিশ্চিত করুন
                  </p>
                </div>
              </div>

              <IconButton
                icon={<X className="w-5 h-5 stroke-[1.5]" />}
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
                <label className="text-xs font-semibold text-[var(--pp-text)] block">
                  ১. বাংলা ফন্ট বাছাই করুন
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
                        className={`p-3 rounded-xl border text-left transition-colors duration-150 flex flex-col justify-between gap-1.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#006A4E] ${
                          isSelected
                            ? "border-[#006A4E] bg-[var(--pp-tint-50)]"
                            : "border-[var(--pp-border)] bg-[var(--pp-surface)] hover:bg-[var(--pp-surface-hover)]"
                        }`}
                      >
                        <div className="flex items-center justify-between gap-1">
                          <span className="text-[11px] font-medium px-1.5 py-0.5 rounded bg-[var(--pp-surface-pressed)] text-[var(--pp-muted)]">
                            {font.badge}
                          </span>
                          {isSelected && (
                            <Check className="w-3.5 h-3.5 text-[#006A4E] stroke-[2]" />
                          )}
                        </div>

                        <div>
                          <span
                            className="text-base font-semibold text-[var(--pp-text)] block leading-tight truncate"
                            style={{ fontFamily: font.cssFamily }}
                          >
                            {font.name}
                          </span>
                          <span className="text-[11px] text-[var(--pp-muted)] block truncate">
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
                <label className="text-xs font-semibold text-[var(--pp-text)] block">
                  ২. হরফের আকার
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
                    label: `${size.name} (${size.label})`,
                    shortLabel: size.label,
                  }))}
                />
              </div>

              {/* 3. Live Sample Card */}
              <div className="space-y-2">
                <div className="text-xs font-medium text-[var(--pp-muted)] flex items-center justify-between">
                  <span>নমুনা পাঠ</span>
                  <span className="text-[var(--pp-on-tint)] font-semibold">
                    {modalFont.name} · {modalSize.name}
                  </span>
                </div>

                <div
                  className="p-4 rounded-xl bg-[var(--background)] border border-[var(--pp-border)] text-[var(--pp-text)] space-y-2 transition-colors duration-150"
                  style={{
                    fontFamily: modalFont.cssFamily,
                    fontSize: modalSize.scale,
                  }}
                >
                  <p className="font-semibold leading-relaxed text-[var(--pp-text)]">
                    &ldquo;আমার সোনার বাংলা, আমি তোমায় ভালোবাসি। চিরদিন তোমার আকাশ, তোমার বাতাস, আমার প্রাণে বাজায় বাঁশি।&rdquo;
                  </p>
                  <p className="text-xs text-[var(--pp-muted)] font-medium">
                    অ আ ই ঈ উ ঊ · ক খ গ ঘ ঙ · ১ ২ ৩ ৪ ৫ ৬ ৭ ৮ ৯ ০
                  </p>
                </div>
              </div>
            </div>

            {/* Modal Actions Footer */}
            <div className="flex items-center justify-end gap-2 px-6 py-4 border-t border-[var(--pp-border)] bg-[var(--background)]">
              <Button variant="ghost" size="md" onClick={handleCloseModal}>
                <span>বাতিল</span>
              </Button>

              <Button
                variant="primary"
                size="md"
                leftIcon={<Check className="w-4 h-4 stroke-[1.5]" />}
                onClick={handleConfirmChanges}
              >
                <span>সংরক্ষণ করুন</span>
              </Button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
