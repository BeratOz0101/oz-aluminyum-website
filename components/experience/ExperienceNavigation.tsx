"use client";

import type { ExperienceMode } from "@/lib/experience/config";
import { EXPERIENCE_COPY } from "@/lib/experience/config";

type ExperienceNavigationProps = {
  mode: ExperienceMode;
  onShowroom: () => void;
  onProductLab: () => void;
};

export function ExperienceNavigation({
  mode,
  onShowroom,
  onProductLab,
}: ExperienceNavigationProps) {
  return (
    <nav
      className="pointer-events-auto absolute top-4 left-4 z-30 flex max-w-[calc(100%-2rem)] flex-wrap gap-2 sm:top-6 sm:left-6"
      aria-label="3D deneyim navigasyonu"
    >
      <button
        type="button"
        onClick={onShowroom}
        aria-current={mode === "showroom" ? "page" : undefined}
        className={`inline-flex min-h-10 items-center border px-3 text-[0.62rem] font-semibold tracking-[0.18em] uppercase transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${
          mode === "showroom"
            ? "border-white/55 bg-white/12 text-white"
            : "border-white/20 bg-ink/45 text-metal-1 hover:border-white/40"
        }`}
      >
        Pavyon
      </button>
      <button
        type="button"
        onClick={onProductLab}
        aria-current={mode === "product-lab" ? "page" : undefined}
        className={`inline-flex min-h-10 items-center border px-3 text-[0.62rem] font-semibold tracking-[0.18em] uppercase transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${
          mode === "product-lab"
            ? "border-white/55 bg-white/12 text-white"
            : "border-white/20 bg-ink/45 text-metal-1 hover:border-white/40"
        }`}
      >
        {EXPERIENCE_COPY.productLabTitle}
      </button>
    </nav>
  );
}
