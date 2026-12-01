"use client";

import { EXPERIENCE_COPY } from "@/lib/experience/config";

type ProductLabEntryProps = {
  onBack: () => void;
  lab3dEnabled: boolean;
};

/**
 * HTML shell around Product Lab — keeps copy accessible even when 3D is off.
 */
export function ProductLabEntry({ onBack, lab3dEnabled }: ProductLabEntryProps) {
  return (
    <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 bg-gradient-to-t from-ink via-ink/70 to-transparent px-5 pb-6 pt-16 sm:px-8">
      <div className="pointer-events-auto max-w-lg border border-white/15 bg-ink/70 p-4 backdrop-blur-sm sm:p-5">
        <p className="text-[0.62rem] font-semibold tracking-[0.24em] text-metal-2 uppercase">
          {EXPERIENCE_COPY.productLabTitle}
        </p>
        <p className="mt-2 text-sm leading-[1.7] text-metal-1">
          {EXPERIENCE_COPY.productLabBody}
          {!lab3dEnabled
            ? " Bu cihazda laboratuvar 3D’si kapalı; geçiş altyapısı yine de hazır."
            : null}
        </p>
        <button
          type="button"
          onClick={onBack}
          className="mt-4 inline-flex min-h-10 items-center border border-white/30 px-4 text-[0.68rem] font-semibold tracking-[0.16em] text-white uppercase transition-colors hover:border-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          {EXPERIENCE_COPY.backToShowroom}
        </button>
      </div>
    </div>
  );
}
