"use client";

import Image from "next/image";
import {
  useEffect,
  useState,
  useSyncExternalStore,
  type ComponentType,
} from "react";
import { ExperienceFallback } from "@/components/experience/ExperienceFallback";
import {
  EXPERIENCE_COPY,
  EXPERIENCE_LOAD_GATE,
} from "@/lib/experience/config";
import { detectWebGlSupport } from "@/lib/experience/webgl";
import { heroBackground } from "@/lib/media";

type ExperienceRuntimeProps = {
  reducedMotion: boolean;
};

function subscribeReducedMotion(onChange: () => void) {
  const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
  mq.addEventListener("change", onChange);
  return () => mq.removeEventListener("change", onChange);
}

function getReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function subscribeMedia(onChange: () => void) {
  const queries = [
    window.matchMedia("(pointer: coarse)"),
    window.matchMedia("(max-width: 900px)"),
    window.matchMedia("(prefers-reduced-motion: reduce)"),
  ];
  queries.forEach((q) => q.addEventListener("change", onChange));
  return () => queries.forEach((q) => q.removeEventListener("change", onChange));
}

function getWebGlSnapshot() {
  return detectWebGlSupport({ allowMobile3d: false });
}

function ExperiencePoster({ showLoadingHint }: { showLoadingHint?: boolean }) {
  return (
    <section
      className="relative min-h-[100svh] overflow-hidden bg-ink"
      aria-label="Mimari deneyim"
    >
      <Image
        src={heroBackground.src}
        alt=""
        fill
        priority
        sizes="100vw"
        quality={85}
        className="object-cover"
        style={{ objectPosition: heroBackground.objectPosition }}
      />
      <div
        className="absolute inset-0 bg-gradient-to-r from-ink/70 via-ink/35 to-transparent"
        aria-hidden
      />
      {showLoadingHint ? (
        <div className="absolute inset-x-0 bottom-24 z-10 flex justify-center px-4">
          <p className="border border-white/20 bg-ink/60 px-4 py-2 text-[0.65rem] tracking-[0.22em] text-metal-1 uppercase backdrop-blur-sm">
            {EXPERIENCE_COPY.loading}
          </p>
        </div>
      ) : null}
    </section>
  );
}

/**
 * Lightweight client shell: capability policy + idle gate before any R3F import.
 * Homepage stays mostly server-rendered; Three.js is requested only for eligible devices.
 */
export function HomeExperience() {
  const reducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotion,
    () => false,
  );

  const webglSupport = useSyncExternalStore(
    subscribeMedia,
    getWebGlSnapshot,
    () => ({ supported: false as const, reason: "no-webgl" as const }),
  );

  const webglOk = webglSupport.supported;
  const supportReason = webglSupport.reason;

  const [gateOpen, setGateOpen] = useState(false);
  const [Runtime, setRuntime] = useState<ComponentType<ExperienceRuntimeProps> | null>(
    null,
  );
  const [chunkError, setChunkError] = useState<string | null>(null);

  // Progressive gate — scheduled only while capability policy passes.
  useEffect(() => {
    if (!webglOk) return;

    let cancelled = false;
    let idleId = 0;
    let timeoutId = 0;

    const openGate = () => {
      if (!cancelled) setGateOpen(true);
    };

    const ric = (
      window as Window & {
        requestIdleCallback?: (
          cb: () => void,
          opts?: { timeout: number },
        ) => number;
      }
    ).requestIdleCallback;

    if (typeof ric === "function") {
      idleId = ric(openGate, { timeout: EXPERIENCE_LOAD_GATE.idleTimeoutMs });
    } else {
      timeoutId = window.setTimeout(
        openGate,
        EXPERIENCE_LOAD_GATE.fallbackDelayMs,
      );
    }

    return () => {
      cancelled = true;
      if (idleId && "cancelIdleCallback" in window) {
        (
          window as Window & { cancelIdleCallback: (id: number) => void }
        ).cancelIdleCallback(idleId);
      }
      if (timeoutId) window.clearTimeout(timeoutId);
    };
  }, [webglOk]);

  // Invoke dynamic import only after the gate — not at module evaluation time.
  useEffect(() => {
    if (!webglOk || !gateOpen || Runtime) return;

    let cancelled = false;

    void import("@/components/experience/ExperienceRoot")
      .then((mod) => {
        if (cancelled) return;
        setRuntime(() => mod.ExperienceRoot);
        setChunkError(null);
      })
      .catch(() => {
        if (cancelled) return;
        setChunkError(EXPERIENCE_COPY.loadError);
      });

    return () => {
      cancelled = true;
    };
  }, [gateOpen, webglOk, Runtime]);

  if (!webglOk) {
    return (
      <section className="relative min-h-[100svh] bg-ink" aria-label="Mimari deneyim">
        <ExperienceFallback
          variant={supportReason === "mobile-policy" ? "mobile" : "unsupported"}
        />
      </section>
    );
  }

  if (chunkError) {
    return (
      <section className="relative min-h-[100svh] bg-ink" aria-label="Mimari deneyim">
        <ExperienceFallback variant="error" message={chunkError} />
      </section>
    );
  }

  if (!Runtime) {
    return <ExperiencePoster showLoadingHint={gateOpen} />;
  }

  return <Runtime reducedMotion={reducedMotion} />;
}
