"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

function prefersReducedMotion() {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/** Smooth scroll when already on home; instant otherwise. */
export function scrollHomeToTop(smooth = true) {
  const behavior =
    smooth && !prefersReducedMotion() ? "smooth" : "auto";
  window.scrollTo({ top: 0, left: 0, behavior });
}

/** Ensure route changes land at the top (esp. arriving on homepage). */
export function ScrollToTop() {
  const pathname = usePathname();

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
  }, [pathname]);

  return null;
}
