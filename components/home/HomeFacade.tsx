"use client";

import Image from "next/image";
import { useEffect, useId, useRef, useState, useSyncExternalStore } from "react";
import { Container } from "@/components/ui/Container";
import {
  cepheFrame,
  cepheImages,
  cepheZones,
  type CepheZone,
} from "@/lib/cephe";

function subscribeReducedMotion(onChange: () => void) {
  const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
  mq.addEventListener("change", onChange);
  return () => mq.removeEventListener("change", onChange);
}

function getReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function pointsOf(zone: CepheZone) {
  const fromRects = zone.rects.map(
    (rect) =>
      `${rect.x},${rect.y} ${rect.x + rect.w},${rect.y} ${rect.x + rect.w},${rect.y + rect.h} ${rect.x},${rect.y + rect.h}`,
  );
  return [...fromRects, ...(zone.polygons ?? [])];
}

export function HomeFacade() {
  const reduced = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotion,
    () => false,
  );
  const [dusk, setDusk] = useState(false);
  const [hoverId, setHoverId] = useState<string | null>(null);
  const [openId, setOpenId] = useState<string | null>(null);
  const [zoomed, setZoomed] = useState(false);
  const [showDetail, setShowDetail] = useState(false);
  const titleId = useId();
  const maskId = useId().replace(/:/g, "");
  const timer = useRef<number | null>(null);

  function later(delay: number, run: () => void) {
    if (timer.current) window.clearTimeout(timer.current);
    timer.current = window.setTimeout(run, delay);
  }

  const openZone = cepheZones.find((zone) => zone.id === openId) ?? null;
  const hoverZone = cepheZones.find((zone) => zone.id === hoverId) ?? null;
  const focus = openZone?.focus ?? hoverZone?.focus ?? { x: 50, y: 45 };

  useEffect(() => {
    const preload = () => {
      for (const zone of cepheZones) {
        const image = new window.Image();
        image.src = zone.detail;
      }
    };
    const idle = window.setTimeout(preload, 1200);
    return () => window.clearTimeout(idle);
  }, []);

  useEffect(() => {
    if (!openId) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      event.preventDefault();
      setShowDetail(false);
      setZoomed(false);
      window.setTimeout(() => setOpenId(null), reduced ? 0 : 700);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [openId, reduced]);

  function openDetail(id: string) {
    setOpenId(id);
    setHoverId(id);
    if (reduced) {
      setZoomed(false);
      setShowDetail(true);
      return;
    }
    setShowDetail(false);
    setZoomed(true);
    later(900, () => setShowDetail(true));
  }

  function closeDetail() {
    setShowDetail(false);
    setZoomed(false);
    later(reduced ? 0 : 700, () => setOpenId(null));
  }

  function step(delta: number) {
    const index = cepheZones.findIndex((zone) => zone.id === openId);
    const next = cepheZones[(index + delta + cepheZones.length) % cepheZones.length];
    if (!next) return;
    if (reduced) {
      setOpenId(next.id);
      setShowDetail(true);
      return;
    }
    setShowDetail(false);
    setOpenId(next.id);
    setZoomed(true);
    later(450, () => setShowDetail(true));
  }

  return (
    <section
      aria-labelledby={titleId}
      className="overflow-x-clip border-t border-white/10 bg-ink text-white"
    >
      <Container className="py-14 sm:py-16 lg:py-20">
        <div className="max-w-2xl">
          <h2
            id={titleId}
            className="font-display text-3xl tracking-tight text-white sm:text-4xl"
          >
            Cephe sistemleri
          </h2>
          <p className="mt-4 max-w-xl text-sm leading-[1.75] text-metal-1 sm:text-base">
            Giydirme cephe, doğrama, sürme, korkuluk ve vitrin. Ölçü, imalat ve
            montaj aynı ekipte.
          </p>
        </div>

        <div className="mt-8 grid min-w-0 items-start gap-4 lg:mt-10 lg:grid-cols-12 lg:gap-8">
          <div className="min-w-0 lg:col-span-8">
            <div className="relative aspect-[4/3] w-full overflow-hidden border border-white/10 bg-[#10141a]">
              <div
                className="absolute inset-0"
                style={{
                  transformOrigin: `${focus.x}% ${focus.y}%`,
                  transform: zoomed && !reduced ? "scale(2.15)" : "scale(1)",
                  transition: reduced ? "none" : "transform 900ms cubic-bezier(0.22, 1, 0.36, 1)",
                }}
              >
                <Image
                  src={cepheImages.day}
                  alt="Gündüz cephe: beş katlı yapı, cam korkuluklu balkon, alüminyum pencere ve zemin kat vitrin"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 66vw"
                  className={`object-cover ${dusk ? "opacity-0" : "opacity-100"}`}
                  style={{
                    transition: reduced ? "none" : "opacity 700ms ease",
                  }}
                />
                <Image
                  src={cepheImages.dusk}
                  alt="Akşam cephe: aynı yapı, iç ışıklar açık"
                  fill
                  sizes="(max-width: 1024px) 100vw, 66vw"
                  className={`object-cover ${dusk ? "opacity-100" : "opacity-0"}`}
                  style={{
                    transition: reduced ? "none" : "opacity 700ms ease",
                  }}
                />
                {openZone ? (
                  <Image
                    src={openZone.detail}
                    alt={openZone.title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 66vw"
                    className={`object-cover ${showDetail ? "opacity-100" : "opacity-0"}`}
                    style={{
                      transition: reduced ? "none" : "opacity 500ms ease",
                    }}
                  />
                ) : null}
              </div>

              {openId ? null : (
                <svg
                  viewBox={`0 0 ${cepheFrame.width} ${cepheFrame.height}`}
                  preserveAspectRatio="none"
                  className="absolute inset-0 h-full w-full"
                  role="group"
                  aria-label="Cephedeki sistemler"
                >
                  <defs>
                    <mask id={maskId}>
                      <rect width={cepheFrame.width} height={cepheFrame.height} fill="white" />
                      {hoverZone
                        ? pointsOf(hoverZone).map((points) => (
                            <polygon key={points} points={points} fill="black" />
                          ))
                        : null}
                    </mask>
                  </defs>
                  <rect
                    width={cepheFrame.width}
                    height={cepheFrame.height}
                    fill="#0e1115"
                    opacity={hoverId ? 0.38 : 0}
                    mask={`url(#${maskId})`}
                    style={{
                      pointerEvents: "none",
                      transition: reduced ? "none" : "opacity 200ms ease",
                    }}
                  />
                  {cepheZones.map((zone) =>
                    pointsOf(zone).map((points, index) => {
                      const on = hoverId === zone.id;
                      const primary = index === 0;
                      return (
                        <polygon
                          key={`${zone.id}-${points}`}
                          points={points}
                          role={primary ? "button" : undefined}
                          tabIndex={primary ? 0 : -1}
                          aria-label={primary ? zone.title : undefined}
                          aria-hidden={primary ? undefined : true}
                          onMouseEnter={() => setHoverId(zone.id)}
                          onMouseLeave={() => setHoverId((current) => (current === zone.id ? null : current))}
                          onFocus={() => setHoverId(zone.id)}
                          onBlur={() => setHoverId((current) => (current === zone.id ? null : current))}
                          onClick={() => openDetail(zone.id)}
                          onKeyDown={(event) => {
                            if (event.key === "Enter" || event.key === " ") {
                              event.preventDefault();
                              openDetail(zone.id);
                            }
                          }}
                          fill={on ? "rgba(255,255,255,0.16)" : "transparent"}
                          stroke={on ? "#f4f1ea" : "transparent"}
                          strokeWidth={on ? 3 : 0}
                          className="cursor-pointer outline-none focus-visible:stroke-[#f4f1ea]"
                        />
                      );
                    }),
                  )}
                </svg>
              )}

              {hoverZone && !openId ? (
                <span
                  className="pointer-events-none absolute z-10 hidden -translate-x-1/2 -translate-y-full border border-white/30 bg-ink/90 px-2 py-1 text-[0.72rem] text-white sm:block"
                  style={{ left: `${hoverZone.focus.x}%`, top: `${hoverZone.focus.y}%` }}
                >
                  {hoverZone.label}
                </span>
              ) : null}

              {openId ? null : (
                <div className="absolute top-3 right-3 z-10 flex border border-white/20 bg-ink/75 text-[0.68rem] font-semibold tracking-[0.12em] uppercase backdrop-blur-sm">
                  <button
                    type="button"
                    aria-pressed={!dusk}
                    onClick={() => setDusk(false)}
                    className={`px-3 py-2 ${dusk ? "text-metal-1" : "bg-white text-ink"}`}
                  >
                    Gündüz
                  </button>
                  <button
                    type="button"
                    aria-pressed={dusk}
                    onClick={() => setDusk(true)}
                    className={`px-3 py-2 ${dusk ? "bg-white text-ink" : "text-metal-1"}`}
                  >
                    Akşam
                  </button>
                </div>
              )}
            </div>
          </div>

          <div className="flex min-w-0 flex-col gap-4 lg:col-span-4">
            {openZone ? (
              <article className="border border-white/15 bg-[#f4f1ea] p-5 text-ink sm:p-6">
                <h3 className="font-display text-2xl tracking-tight">{openZone.title}</h3>
                {openZone.paragraphs.map((paragraph) => (
                  <p key={paragraph} className="mt-3 text-sm leading-[1.7] text-muted">
                    {paragraph}
                  </p>
                ))}
                <div className="mt-5 flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={closeDetail}
                    className="inline-flex min-h-11 items-center border border-ink px-4 text-[0.72rem] font-semibold tracking-[0.14em] uppercase"
                  >
                    Tüm cephe
                  </button>
                  <button
                    type="button"
                    onClick={() => step(-1)}
                    className="inline-flex min-h-11 items-center border border-border px-3 text-[0.72rem] font-semibold tracking-[0.12em] uppercase"
                  >
                    Önceki
                  </button>
                  <button
                    type="button"
                    onClick={() => step(1)}
                    className="inline-flex min-h-11 items-center border border-border px-3 text-[0.72rem] font-semibold tracking-[0.12em] uppercase"
                  >
                    Sonraki
                  </button>
                </div>
              </article>
            ) : null}

            <ul className="flex gap-2 overflow-x-auto pb-1 lg:flex-col lg:overflow-visible">
              {cepheZones.map((zone) => {
                const on = hoverId === zone.id || openId === zone.id;
                return (
                  <li key={zone.id} className="shrink-0 lg:w-full">
                    <button
                      type="button"
                      onMouseEnter={() => setHoverId(zone.id)}
                      onMouseLeave={() =>
                        setHoverId((current) => (current === zone.id ? null : current))
                      }
                      onFocus={() => setHoverId(zone.id)}
                      onClick={() => openDetail(zone.id)}
                      className={`w-full border px-3 py-3 text-left text-sm ${
                        on
                          ? "border-white bg-white text-ink"
                          : "border-white/15 bg-white/5 text-metal-1 hover:border-white/40 hover:text-white"
                      } focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white`}
                    >
                      {zone.title}
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </Container>
    </section>
  );
}
