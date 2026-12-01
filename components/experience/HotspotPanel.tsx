"use client";

import {
  useEffect,
  useId,
  useRef,
  type KeyboardEvent as ReactKeyboardEvent,
  type RefObject,
} from "react";
import { SHOWROOM_HOTSPOT } from "@/lib/experience/config";

type HotspotPanelProps = {
  open: boolean;
  onClose: () => void;
  onGoToLab: () => void;
  returnFocusRef: RefObject<HTMLButtonElement | null>;
};

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])';

export function HotspotPanel({
  open,
  onClose,
  onGoToLab,
  returnFocusRef,
}: HotspotPanelProps) {
  const panelRef = useRef<HTMLElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const titleId = useId();
  const onCloseRef = useRef(onClose);

  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  useEffect(() => {
    if (!open) return;

    const previouslyFocused =
      (document.activeElement as HTMLElement | null) ?? null;
    const returnTarget = returnFocusRef.current;

    const focusTimer = window.setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 0);

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onCloseRef.current();
      }
    };

    window.addEventListener("keydown", onKeyDown);

    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener("keydown", onKeyDown);

      const restoreTarget =
        returnTarget && document.contains(returnTarget)
          ? returnTarget
          : previouslyFocused;

      if (restoreTarget && document.contains(restoreTarget)) {
        restoreTarget.focus();
      }
    };
  }, [open, returnFocusRef]);

  if (!open) return null;

  const trapFocus = (event: ReactKeyboardEvent<HTMLElement>) => {
    if (event.key !== "Tab" || !panelRef.current) return;

    const focusable = Array.from(
      panelRef.current.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR),
    ).filter((el) => !el.hasAttribute("disabled") && el.tabIndex !== -1);

    if (focusable.length === 0) {
      event.preventDefault();
      return;
    }

    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    const active = document.activeElement;

    if (event.shiftKey && active === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && active === last) {
      event.preventDefault();
      first.focus();
    }
  };

  return (
    <>
      <div
        className="absolute inset-0 z-20 bg-ink/35"
        role="presentation"
        onClick={onClose}
      />
      <aside
        ref={panelRef}
        id="hotspot-panel"
        className="pointer-events-auto absolute inset-x-4 bottom-4 z-30 max-h-[min(70svh,28rem)] overflow-y-auto border border-white/20 bg-ink/90 p-5 text-white shadow-[0_16px_48px_rgba(8,10,14,0.45)] backdrop-blur-md sm:inset-x-auto sm:right-6 sm:bottom-6 sm:w-[min(100%,24rem)] sm:p-6"
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        tabIndex={-1}
        onKeyDown={trapFocus}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-[0.62rem] font-semibold tracking-[0.24em] text-metal-2 uppercase">
              Keşif noktası
            </p>
            <h3
              id={titleId}
              className="font-display mt-2 text-xl tracking-tight text-white sm:text-2xl"
            >
              {SHOWROOM_HOTSPOT.title}
            </h3>
          </div>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            className="inline-flex size-10 shrink-0 items-center justify-center border border-white/25 text-sm text-white transition-colors hover:border-white/55 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            aria-label="Paneli kapat"
          >
            ✕
          </button>
        </div>
        <p className="mt-4 text-sm leading-[1.75] text-metal-1">
          {SHOWROOM_HOTSPOT.body}
        </p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <button
            type="button"
            onClick={onGoToLab}
            className="inline-flex min-h-11 items-center justify-center bg-[#e8e6e1] px-4 text-[0.7rem] font-semibold tracking-[0.16em] text-ink uppercase transition-colors hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            {SHOWROOM_HOTSPOT.ctaLabel}
          </button>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex min-h-11 items-center justify-center border border-white/30 px-4 text-[0.7rem] font-semibold tracking-[0.16em] text-white uppercase transition-colors hover:border-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            Keşfe dön
          </button>
        </div>
      </aside>
    </>
  );
}
