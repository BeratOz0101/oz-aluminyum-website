"use client";

import { usePathname } from "next/navigation";
import { useEffect, useSyncExternalStore } from "react";

const SHOW_AFTER_PX = 500;

function prefersReducedMotion() {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function subscribeReducedMotion(onChange: () => void) {
  const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
  mq.addEventListener("change", onChange);
  return () => mq.removeEventListener("change", onChange);
}

function getReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function subscribeScroll(onChange: () => void) {
  window.addEventListener("scroll", onChange, { passive: true });
  window.addEventListener("resize", onChange);
  return () => {
    window.removeEventListener("scroll", onChange);
    window.removeEventListener("resize", onChange);
  };
}

function getScrollPastThreshold() {
  return window.scrollY > SHOW_AFTER_PX;
}

/** Smooth scroll when already on home; instant otherwise. */
export function scrollHomeToTop(smooth = true) {
  const behavior =
    smooth && !prefersReducedMotion() ? "smooth" : "auto";
  window.scrollTo({ top: 0, left: 0, behavior });
}

/** Ensure route changes land at the top; floating control on homepage. */
export function ScrollToTop() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const pastThreshold = useSyncExternalStore(
    subscribeScroll,
    getScrollPastThreshold,
    () => false,
  );
  const reduced = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotion,
    () => false,
  );

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
  }, [pathname]);

  if (!isHome) return null;

  const visible = pastThreshold;

  return (
    <button
      type="button"
      aria-label="Yukarı çık"
      onClick={() => scrollHomeToTop(true)}
      className={`fixed right-4 bottom-[calc(4.75rem+env(safe-area-inset-bottom))] z-40 inline-flex size-11 items-center justify-center border border-white/25 bg-ink/80 text-sm text-white shadow-[0_8px_24px_rgba(8,10,14,0.28)] backdrop-blur-[2px] transition-[opacity,transform,border-color,background-color] duration-200 hover:border-white/50 hover:bg-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink lg:right-6 lg:bottom-6 lg:size-12 sm:size-12 ${
        visible
          ? "pointer-events-auto translate-y-0 opacity-100"
          : "pointer-events-none translate-y-2 opacity-0"
      } ${reduced ? "transition-none" : ""}`}
    >
      <span aria-hidden className="text-base leading-none sm:text-lg">
        ↑
      </span>
    </button>
  );
}
