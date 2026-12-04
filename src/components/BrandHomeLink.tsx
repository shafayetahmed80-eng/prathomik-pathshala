"use client";

import Link from "next/link";
import type { MouseEvent } from "react";

interface BrandHomeLinkProps {
  /** Visual layout variant for primary header, compact subpage header, or footer. */
  variant?: "header" | "compact" | "footer";
  /** Optional extra utility classes merged onto the link element. */
  className?: string;
}

const VARIANT_CLASSES: Record<NonNullable<BrandHomeLinkProps["variant"]>, string> = {
  header:
    "group flex items-center gap-2.5 min-w-0 rounded-lg py-1 pr-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#006A4E] transition-opacity duration-150 hover:opacity-90 cursor-pointer",
  compact:
    "group inline-flex items-center gap-2 px-2 py-1 rounded-lg hover:bg-black/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#006A4E] transition-colors duration-150 shrink-0 cursor-pointer",
  footer:
    "group inline-flex items-center gap-2.5 rounded-lg py-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#006A4E] transition-opacity duration-150 hover:opacity-90 cursor-pointer",
};

/** Flat single-ink open book seal in primary school green (#006A4E). */
function BrandMark({ size = 32 }: { size?: number }) {
  return (
    <span
      aria-hidden="true"
      style={{ width: size, height: size }}
      className="rounded-lg bg-[#006A4E] text-white inline-flex items-center justify-center shrink-0"
    >
      <svg
        width={Math.round(size * 0.56)}
        height={Math.round(size * 0.56)}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M2 5.5A2.5 2.5 0 0 1 4.5 3H11v16H4.5A2.5 2.5 0 0 0 2 21V5.5Z" />
        <path d="M22 5.5A2.5 2.5 0 0 0 19.5 3H13v16h6.5a2.5 2.5 0 0 1 2.5 2V5.5Z" />
      </svg>
    </span>
  );
}

/**
 * Clickable brand emblem that navigates to `/` with a clean full page refresh,
 * resetting any active studio tabs, modals, or scroll state even from the homepage.
 */
export default function BrandHomeLink({
  variant = "header",
  className = "",
}: BrandHomeLinkProps) {
  const handleHomeRefresh = (event: MouseEvent<HTMLAnchorElement>) => {
    // Preserve native new-tab/window gestures (Ctrl/Cmd/Shift/Alt/middle-click).
    if (
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey ||
      event.button !== 0
    ) {
      return;
    }

    event.preventDefault();
    if (
      window.location.pathname === "/" &&
      !window.location.search &&
      !window.location.hash
    ) {
      window.location.reload();
      return;
    }

    const homeUrl = new URL("/", window.location.origin);
    window.location.assign(homeUrl.toString());
  };

  return (
    <Link
      href="/"
      onClick={handleHomeRefresh}
      aria-label="প্রাথমিক পাঠশালা — হোম পেজ রিফ্রেশ করুন"
      title="হোম পেজে ফিরে যান"
      className={`${VARIANT_CLASSES[variant]} ${className}`.trim()}
    >
      {variant === "footer" && (
        <>
          <BrandMark size={30} />
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <span className="font-semibold text-[var(--pp-text)] text-sm leading-none">
                প্রাথমিক পাঠশালা
              </span>
              <span className="text-xs font-medium text-[var(--pp-muted)] leading-none">
                · এনসিটিবি ২০২৬
              </span>
            </div>
            <p className="text-xs text-[var(--pp-muted)] mt-1">
              প্রাক-প্রাথমিক থেকে ৫ম শ্রেণির পাঠ্যবই ও শ্রেণিকক্ষ সহায়িকা
            </p>
          </div>
        </>
      )}

      {variant === "compact" && (
        <>
          <BrandMark size={28} />
          <span data-brand-title="true" className="text-sm font-semibold text-[var(--pp-text)] whitespace-nowrap">
            প্রাথমিক পাঠশালা
          </span>
        </>
      )}

      {variant === "header" && (
        <>
          <BrandMark size={34} />
          <div className="min-w-0">
            <span data-brand-title="true" className="text-base sm:text-[18px] font-semibold text-[var(--pp-text)] whitespace-nowrap block leading-none">
              প্রাথমিক পাঠশালা
            </span>
            <span className="hidden sm:block text-[11px] font-normal text-[var(--pp-muted)] mt-1 leading-none">
              প্রাক-প্রাথমিক–৫ম শ্রেণি · এনসিটিবি ২০২৬
            </span>
          </div>
        </>
      )}
    </Link>
  );
}
