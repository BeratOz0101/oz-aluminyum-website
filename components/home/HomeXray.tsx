"use client";

import Image from "next/image";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { Container } from "@/components/ui/Container";
import { xrayStages } from "@/lib/media";

const stages = [
  {
    id: "mimari",
    label: "Mimari",
    hint: "Yapının bütünü",
    caption: "Yaşam alanlarına değer",
    src: xrayStages.architecture.src,
    objectPosition: xrayStages.architecture.objectPosition,
  },
  {
    id: "sistem",
    label: "Sistem",
    hint: "Profiller ve çözümler",
    caption: "Cam ve alüminyum birlikteliği",
    src: xrayStages.system.src,
    objectPosition: xrayStages.system.objectPosition,
  },
  {
    id: "detay",
    label: "Detay",
    hint: "Doğrama odakları",
    caption: "Kalite detayda saklıdır",
    src: xrayStages.detail.src,
    objectPosition: xrayStages.detail.objectPosition,
  },
] as const;

function subscribeReducedMotion(onChange: () => void) {
  const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
  mq.addEventListener("change", onChange);
  return () => mq.removeEventListener("change", onChange);
}

function getReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function clamp01(n: number) {
  return Math.min(1, Math.max(0, n));
}

function lerp(a: number, b: number, t: number) {
  return a + (b - a) * t;
}

/** Soft crossfade: architecture → system → detail */
function stageOpacity(progress: number, index: number) {
  const centers = [0.08, 0.5, 0.92];
  const center = centers[index];
  const dist = Math.abs(progress - center);
  if (dist >= 0.38) return 0;
  return 1 - dist / 0.38;
}

/** Continuous camera zoom through the story */
function cameraTransform(progress: number, index: number) {
  // Shared forward push + per-stage framing
  const push = lerp(1.02, 1.14, progress);
  const lateral = lerp(0, index === 2 ? 1.5 : -1.2, progress);
  const rise = lerp(0, -3.5, progress) - index * 0.8;
  return { scale: push + index * 0.015, x: lateral, y: rise };
}

export function HomeXray() {
  const ref = useRef<HTMLElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const reduced = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotion,
    () => false,
  );

  useEffect(() => {
    if (reduced) return;

    const node = ref.current;
    if (!node) return;

    let frame = 0;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const rect = node.getBoundingClientRect();
        const total = Math.max(1, rect.height - window.innerHeight);
        const raw = -rect.top / total;
        setScrollProgress(clamp01(raw));
      });
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [reduced]);

  const progress = reduced ? 0 : scrollProgress;
  const stageIndex = progress < 0.34 ? 0 : progress < 0.67 ? 1 : 2;
  const active = stages[stageIndex];

  return (
    <section ref={ref} className="relative bg-ink text-white">
      <div className="sticky top-0 z-0 h-[74svh] overflow-hidden sm:h-[80svh] lg:h-[84svh]">
        {/* Photographic stage */}
        <div className="absolute inset-0">
          {stages.map((stage, index) => {
            const opacity = reduced
              ? index === 0
                ? 1
                : 0
              : stageOpacity(progress, index);
            const cam = reduced
              ? { scale: 1.04, x: 0, y: 0 }
              : cameraTransform(progress, index);

            return (
              <div
                key={stage.id}
                className="absolute inset-0 will-change-[opacity,transform]"
                style={{
                  opacity,
                  zIndex: Math.round(opacity * 10),
                }}
                aria-hidden={opacity < 0.04}
              >
                <Image
                  src={stage.src}
                  alt=""
                  fill
                  sizes="100vw"
                  priority={index === 0}
                  quality={90}
                  className="object-cover"
                  style={{
                    objectPosition: stage.objectPosition,
                    transform: `scale(${cam.scale}) translate3d(${cam.x}%, ${cam.y}%, 0)`,
                    transition: reduced ? undefined : "transform 80ms linear",
                  }}
                />
              </div>
            );
          })}

          {/* Soft editorial wash — keep photography visible */}
          <div
            className="pointer-events-none absolute inset-0 z-20"
            style={{
              background:
                "linear-gradient(105deg, rgba(8,10,14,0.62) 0%, rgba(8,10,14,0.22) 36%, rgba(8,10,14,0.06) 58%, rgba(8,10,14,0.28) 100%), linear-gradient(180deg, rgba(8,10,14,0.28) 0%, transparent 24%, transparent 68%, rgba(8,10,14,0.48) 100%)",
            }}
            aria-hidden
          />

          {/* Construction lines + faint grid */}
          <div
            className="pointer-events-none absolute inset-0 z-20 hidden opacity-[0.14] md:block"
            style={{
              backgroundImage:
                "linear-gradient(to right, rgba(255,255,255,0.35) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.28) 1px, transparent 1px)",
              backgroundSize: "80px 80px",
              maskImage:
                "linear-gradient(90deg, transparent 0%, black 18%, black 82%, transparent 100%)",
            }}
            aria-hidden
          />

          <svg
            className="pointer-events-none absolute inset-0 z-20 hidden h-full w-full opacity-30 md:block"
            aria-hidden
            xmlns="http://www.w3.org/2000/svg"
            preserveAspectRatio="none"
          >
            <line
              x1="12%"
              y1="0"
              x2="12%"
              y2="100%"
              stroke="rgba(255,255,255,0.35)"
              strokeWidth="1"
            />
            <line
              x1="88%"
              y1="0"
              x2="88%"
              y2="100%"
              stroke="rgba(255,255,255,0.28)"
              strokeWidth="1"
            />
            <line
              x1="0"
              y1="18%"
              x2="100%"
              y2="18%"
              stroke="rgba(255,255,255,0.2)"
              strokeWidth="1"
            />
            <line
              x1="0"
              y1="82%"
              x2="100%"
              y2="82%"
              stroke="rgba(255,255,255,0.16)"
              strokeWidth="1"
            />
            {/* Measurement-like markers (decorative only) */}
            <line
              x1="12%"
              y1="18%"
              x2="14%"
              y2="18%"
              stroke="rgba(255,255,255,0.55)"
              strokeWidth="1"
            />
            <line
              x1="86%"
              y1="82%"
              x2="88%"
              y2="82%"
              stroke="rgba(255,255,255,0.45)"
              strokeWidth="1"
            />
          </svg>
        </div>

        <Container className="relative z-30 flex h-full flex-col justify-between py-8 sm:py-11 lg:py-14">
          <div className="flex items-start justify-between gap-6">
            <div className="max-w-xl">
              <p className="text-[0.62rem] font-semibold tracking-[0.3em] text-metal-1 uppercase">
                Mimari deneyim
              </p>
              <h2 className="font-display mt-3 text-[1.85rem] leading-[1.05] tracking-tight text-white sm:mt-4 sm:text-4xl lg:text-[2.85rem]">
                Mimari
                <span className="mx-2 inline-block text-metal-2" aria-hidden>
                  →
                </span>
                Sistem
                <span className="mx-2 inline-block text-metal-2" aria-hidden>
                  →
                </span>
                Detay
              </h2>
              <p className="mt-3 max-w-md text-sm leading-[1.7] text-metal-1 sm:mt-4 sm:text-[0.975rem]">
                Yapıdan doğrama sistemine, sistemden uygulama detayına uzanan
                görsel okuma.
              </p>
            </div>

            {/* Progress rail */}
            <div
              className="hidden shrink-0 flex-col items-end gap-4 pt-1 sm:flex"
              aria-hidden
            >
              <p className="font-display text-[0.7rem] tracking-[0.22em] text-white/55">
                {String(stageIndex + 1).padStart(2, "0")} / 03
              </p>
              <div className="relative h-28 w-px bg-white/15">
                <span
                  className="absolute top-0 left-0 w-px bg-white transition-[height] duration-150 ease-out"
                  style={{ height: `${Math.max(8, progress * 100)}%` }}
                />
              </div>
              <p className="max-w-[7rem] text-right text-[0.58rem] tracking-[0.22em] text-metal-2 uppercase">
                {active.label}
              </p>
            </div>
          </div>

          <div>
            <ol className="grid max-w-4xl grid-cols-3 gap-0 border-t border-white/20">
              {stages.map((stage, index) => {
                const isActive = stageIndex === index;
                return (
                  <li
                    key={stage.id}
                    className={`border-r border-white/15 px-3 py-4 last:border-r-0 sm:px-5 sm:py-5 ${
                      isActive ? "bg-white/[0.06]" : "bg-transparent"
                    }`}
                  >
                    <div className="flex items-baseline justify-between gap-2">
                      <p
                        className={`font-display text-[1.35rem] leading-none tracking-tight sm:text-[1.75rem] ${
                          isActive ? "text-white" : "text-white/25"
                        }`}
                      >
                        {String(index + 1).padStart(2, "0")}
                      </p>
                      <span
                        className={`hidden h-px flex-1 sm:block ${
                          isActive ? "bg-white/45" : "bg-white/15"
                        }`}
                        aria-hidden
                      />
                    </div>
                    <p
                      className={`font-display mt-3 text-sm tracking-tight sm:text-base ${
                        isActive ? "text-white" : "text-metal-2"
                      }`}
                    >
                      {stage.label}
                    </p>
                    <p className="mt-1 text-[0.68rem] tracking-[0.04em] text-white/75 sm:text-[0.72rem]">
                      {stage.hint}
                    </p>
                  </li>
                );
              })}
            </ol>

            <div className="mt-4 hidden items-center justify-between border-t border-white/10 pt-4 sm:flex">
              <p className="text-[0.58rem] tracking-[0.26em] text-white/70 uppercase">
                {active.caption}
              </p>
              <p className="text-[0.58rem] tracking-[0.22em] text-white/60 uppercase">
                Architecture · System · Detail
              </p>
            </div>
          </div>
        </Container>
      </div>

      <div
        className={
          reduced
            ? "h-0"
            : "pointer-events-none h-[32vh] sm:h-[42vh] lg:h-[48vh]"
        }
        aria-hidden
      />
    </section>
  );
}
