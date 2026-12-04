"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { CheckCircle2, Download, PlusSquare, Share, Smartphone, X } from "lucide-react";
import { playPopSound, playSuccessChime } from "@/utils/bornomalaAudio";
import { promptNativePwaInstall, usePwaInstall } from "@/utils/pwaInstall";
import { Button, IconButton } from "@/components/ui";

interface InstallAppButtonProps {
  /** Visual placement style for header, hero pill, footer link, or subpage header. */
  variant?: "header" | "hero" | "footer" | "compact";
  /** Optional extra classes merged onto the button element. */
  className?: string;
}

/**
 * Cross-platform PWA App Install button modeled after Connect Tutors BD,
 * triggering native browser install prompts on Chromium/Android and displaying
 * clear Safari Share-sheet instructions on iPhone/iPad.
 */
export default function InstallAppButton({
  variant = "header",
  className = "",
}: InstallAppButtonProps) {
  const { isHydrated, isStandalone, canNativePrompt, isIOS } = usePwaInstall();
  const [guideOpen, setGuideOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    if (!guideOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setGuideOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [guideOpen]);

  // Do not show install triggers before hydration or when already running inside installed PWA.
  if (!isHydrated || isStandalone) {
    return null;
  }

  const showToast = (msg: string) => {
    setToastMessage(msg);
    window.setTimeout(() => setToastMessage(null), 4000);
  };

  const handleInstallClick = async () => {
    playPopSound();

    if (canNativePrompt) {
      const outcome = await promptNativePwaInstall();
      if (outcome === "accepted") {
        playSuccessChime();
        showToast("প্রাথমিক পাঠশালা অ্যাপটি সফলভাবে ইনস্টল হয়েছে");
      }
      return;
    }

    // Show tailored guide for iPhone/iPad Safari or browsers without beforeinstallprompt.
    setGuideOpen(true);
  };

  const buttonNode = (() => {
    if (variant === "footer") {
      return (
        <Button
          variant="secondary"
          size="sm"
          onClick={handleInstallClick}
          leftIcon={<Download className="w-3.5 h-3.5 stroke-[1.5]" />}
          className={className}
          title="মোবাইল বা ডেস্কটপে অ্যাপ হিসেবে ইনস্টল করুন"
        >
          <span>অ্যাপ ইনস্টল</span>
        </Button>
      );
    }

    if (variant === "hero") {
      return (
        <Button
          variant="secondary"
          size="sm"
          onClick={handleInstallClick}
          leftIcon={<Download className="w-3.5 h-3.5 stroke-[1.5]" />}
          className={className}
          title="মোবাইল বা কম্পিউটারে অ্যাপ হিসেবে ইনস্টল করুন"
        >
          <span>অ্যাপ ইনস্টল করুন</span>
        </Button>
      );
    }

    if (variant === "compact") {
      return (
        <Button
          variant="secondary"
          size="sm"
          onClick={handleInstallClick}
          leftIcon={<Download className="w-4 h-4 sm:w-3.5 sm:h-3.5 stroke-[1.5]" />}
          aria-label="অ্যাপ ইনস্টল করুন"
          title="অ্যাপ হিসেবে ইনস্টল করুন"
          className={`!w-11 !h-11 sm:!w-auto sm:!h-9 px-0 sm:px-3 shrink-0 ${className}`.trim()}
        >
          <span className="hidden sm:inline">অ্যাপ</span>
        </Button>
      );
    }

    return (
      <Button
        variant="secondary"
        size="sm"
        onClick={handleInstallClick}
        leftIcon={<Download className="w-4 h-4 sm:w-3.5 sm:h-3.5 stroke-[1.5]" />}
        aria-label="অ্যাপ ইনস্টল করুন"
        title="অ্যাপ হিসেবে ইনস্টল করুন"
        className={`w-10 h-10 sm:w-auto sm:h-9 px-0 sm:px-3 shrink-0 ${className}`.trim()}
      >
        <span className="hidden sm:inline">অ্যাপ</span>
      </Button>
    );
  })();

  return (
    <>
      {buttonNode}

      {toastMessage &&
        typeof document !== "undefined" &&
        createPortal(
          <div className="fixed bottom-6 right-6 z-50 flex items-center gap-2.5 px-4 py-2.5 rounded-xl bg-[#1F1B16] text-white text-xs sm:text-sm font-medium shadow-md border border-white/10 animate-in fade-in slide-in-from-bottom-2 duration-150">
            <CheckCircle2 className="w-4 h-4 text-[#4CC38A] shrink-0" aria-hidden="true" />
            <span>{toastMessage}</span>
          </div>,
          document.body
        )}

      {guideOpen &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/45 animate-in fade-in duration-150"
            role="dialog"
            aria-modal="true"
            aria-labelledby="pwa-install-guide-title"
            onClick={() => setGuideOpen(false)}
          >
            <div
              className="bg-[var(--pp-surface)] rounded-2xl max-w-md w-full shadow-lg border border-[var(--pp-border)] overflow-hidden animate-in zoom-in-95 duration-150"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Modal Header */}
              <div className="flex items-center justify-between px-5 py-4 border-b border-[var(--pp-border)] bg-[var(--background)]">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-[#006A4E] flex items-center justify-center text-white shrink-0">
                    <Smartphone className="w-4 h-4 stroke-[1.5]" aria-hidden="true" />
                  </div>
                  <div>
                    <h3
                      id="pwa-install-guide-title"
                      className="text-base font-semibold text-[var(--pp-text)]"
                    >
                      প্রাথমিক পাঠশালা অ্যাপ ইনস্টল
                    </h3>
                    <p className="text-xs text-[var(--pp-muted)]">
                      {isIOS
                        ? "আইফোন বা আইপ্যাডে (Safari) হোমস্ক্রিনে যুক্ত করুন"
                        : "আপনার ডিভাইসে ওয়েব অ্যাপ হিসেবে সংরক্ষণ করুন"}
                    </p>
                  </div>
                </div>
                <IconButton
                  icon={<X className="w-5 h-5 stroke-[1.5]" />}
                  ariaLabel="নির্দেশনা বন্ধ করুন"
                  showTooltip={false}
                  variant="ghost"
                  size="md"
                  onClick={() => setGuideOpen(false)}
                />
              </div>

              {/* Modal Body */}
              <div className="p-5 space-y-4 text-sm text-[var(--pp-text)]">
                {isIOS ? (
                  <ol className="space-y-3">
                    <li className="flex items-start gap-3 p-3 rounded-xl bg-[var(--background)] border border-[var(--pp-border)]">
                      <span className="w-6 h-6 rounded-md bg-[#006A4E] text-white text-xs font-semibold flex items-center justify-center shrink-0 mt-0.5 tabular-nums">
                        ১
                      </span>
                      <div>
                        <p className="font-medium text-[var(--pp-text)] flex items-center gap-1.5 flex-wrap">
                          <span>Safari ব্রাউজারের</span>
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-[var(--pp-surface)] border border-[var(--pp-border)] text-[var(--pp-text)] text-xs">
                            <Share className="w-3.5 h-3.5 stroke-[1.5]" aria-hidden="true" />
                            <span>Share</span>
                          </span>
                          <span>বোতামে ট্যাপ করুন</span>
                        </p>
                        <p className="text-xs text-[var(--pp-muted)] mt-0.5">
                          পর্দার নিচে মাঝখানে অথবা ওপরে ডানদিকে পাবেন
                        </p>
                      </div>
                    </li>

                    <li className="flex items-start gap-3 p-3 rounded-xl bg-[var(--background)] border border-[var(--pp-border)]">
                      <span className="w-6 h-6 rounded-md bg-[#006A4E] text-white text-xs font-semibold flex items-center justify-center shrink-0 mt-0.5 tabular-nums">
                        ২
                      </span>
                      <div>
                        <p className="font-medium text-[var(--pp-text)] flex items-center gap-1.5 flex-wrap">
                          <span>তালিকা থেকে</span>
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-[var(--pp-surface)] border border-[var(--pp-border)] text-[var(--pp-text)] text-xs">
                            <PlusSquare className="w-3.5 h-3.5 stroke-[1.5]" aria-hidden="true" />
                            <span>Add to Home Screen</span>
                          </span>
                          <span>বাছাই করুন</span>
                        </p>
                      </div>
                    </li>

                    <li className="flex items-start gap-3 p-3 rounded-xl bg-[var(--background)] border border-[var(--pp-border)]">
                      <span className="w-6 h-6 rounded-md bg-[#006A4E] text-white text-xs font-semibold flex items-center justify-center shrink-0 mt-0.5 tabular-nums">
                        ৩
                      </span>
                      <div>
                        <p className="font-medium text-[var(--pp-text)]">
                          ওপরে ডানে <span className="text-[var(--pp-on-tint)] font-semibold">Add</span> চাপুন
                        </p>
                        <p className="text-xs text-[var(--pp-muted)] mt-0.5">
                          হোমস্ক্রিনে প্রাথমিক পাঠশালা শর্টকাট যুক্ত হবে
                        </p>
                      </div>
                    </li>
                  </ol>
                ) : (
                  <div className="space-y-3">
                    <div className="flex items-start gap-3 p-3.5 rounded-xl bg-[var(--background)] border border-[var(--pp-border)]">
                      <Smartphone
                        className="w-5 h-5 text-[var(--pp-on-tint)] stroke-[1.5] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <div className="space-y-1.5 text-xs sm:text-sm">
                        <p className="font-semibold text-[var(--pp-text)]">
                          অ্যাপ হিসেবে ইনস্টল করার নিয়ম:
                        </p>
                        <ul className="list-disc pl-4 space-y-1 text-[var(--pp-muted)] text-xs leading-relaxed">
                          <li>
                            <strong>Android (Chrome):</strong> ওপরের ডানদিকে মেনু থেকে Install app বা Add to Home screen ট্যাপ করুন
                          </li>
                          <li>
                            <strong>iPhone বা iPad (Safari):</strong> Share বোতাম থেকে Add to Home Screen চাপুন
                          </li>
                          <li>
                            <strong>কম্পিউটার (Chrome বা Edge):</strong> অ্যাড্রেস বারের ডানদিকের Install আইকনে ক্লিক করুন
                          </li>
                        </ul>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Modal Footer */}
              <div className="px-5 py-3.5 border-t border-[var(--pp-border)] bg-[var(--background)] flex justify-end">
                <Button
                  variant="primary"
                  size="sm"
                  onClick={() => setGuideOpen(false)}
                >
                  <span>বুঝেছি</span>
                </Button>
              </div>
            </div>
          </div>,
          document.body
        )}
    </>
  );
}
