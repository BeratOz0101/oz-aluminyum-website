"use client";

import Image from "next/image";
import Link from "next/link";
import {
  useEffect,
  useId,
  useRef,
  useState,
  useSyncExternalStore,
  type KeyboardEvent,
} from "react";
import { Container } from "@/components/ui/Container";
import { facadeZones, type FacadeZone } from "@/lib/facade";
import { interactiveFacade } from "@/lib/media";
import { getWhatsAppUrl } from "@/lib/site";

function subscribeReducedMotion(onChange: () => void) {
  const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
  mq.addEventListener("change", onChange);
  return () => mq.removeEventListener("change", onChange);
}

function getReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function HomeFacade() {
  const [activeId, setActiveId] = useState(facadeZones[0].id);
  const reduced = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotion,
    () => false,
  );
  const baseId = useId();
  const active = facadeZones.find((zone) => zone.id === activeId) ?? facadeZones[0];
  const detailId = `${baseId}-detay`;
  const skipScroll = useRef(true);

  useEffect(() => {
    if (skipScroll.current) {
      skipScroll.current = false;
      return;
    }
    const card = document.getElementById(detailId);
    if (!card || window.matchMedia("(min-width: 1024px)").matches) return;
    const headerOffset = 88;
    const top = card.getBoundingClientRect().top + window.scrollY - headerOffset;
    window.scrollTo({
      top,
      behavior: reduced ? "auto" : "smooth",
    });
  }, [activeId, detailId, reduced]);

  const move = (delta: number) => {
    const index = facadeZones.findIndex((zone) => zone.id === activeId);
    const next = (index + delta + facadeZones.length) % facadeZones.length;
    const zone = facadeZones[next];
    setActiveId(zone.id);
    document.getElementById(`${baseId}-sistem-${zone.id}`)?.focus();
  };

  const onSystemKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowRight" || event.key === "ArrowDown") {
      event.preventDefault();
      move(1);
    } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
      event.preventDefault();
      move(-1);
    } else if (event.key === "Home") {
      event.preventDefault();
      setActiveId(facadeZones[0].id);
      document.getElementById(`${baseId}-sistem-${facadeZones[0].id}`)?.focus();
    } else if (event.key === "End") {
      event.preventDefault();
      const last = facadeZones[facadeZones.length - 1];
      setActiveId(last.id);
      document.getElementById(`${baseId}-sistem-${last.id}`)?.focus();
    }
  };

  return (
    <section
      aria-labelledby={`${baseId}-baslik`}
      className="overflow-x-clip border-t border-white/10 bg-ink text-white"
    >
      <Container className="py-14 sm:py-16 lg:py-20">
        <div className="max-w-2xl">
          <p className="text-[0.65rem] font-semibold tracking-[0.28em] text-metal-1 uppercase">
            Dış cephe
          </p>
          <h2
            id={`${baseId}-baslik`}
            className="font-display mt-4 text-3xl tracking-tight text-white sm:text-4xl"
          >
            İnteraktif dış cephe
          </h2>
          <p className="mt-4 max-w-xl text-sm leading-[1.75] text-metal-1 sm:text-base">
            Giydirme cephe, kompozit, pencere, sürme, korkuluk ve vitrin.
            Noktaya veya listedeki ada basınca o sistem açılır.
          </p>
        </div>

        <div className="mt-8 grid min-w-0 items-start gap-4 lg:mt-10 lg:grid-cols-12 lg:gap-8">
          <div className="relative min-w-0 border border-white/10 bg-black/40 shadow-[0_24px_60px_rgba(0,0,0,0.35)] lg:col-span-8">
            <Image
              src={interactiveFacade.src}
              alt={interactiveFacade.alt}
              width={interactiveFacade.width}
              height={interactiveFacade.height}
              className="pointer-events-none h-auto w-full"
              sizes="(max-width: 1024px) 100vw, 66vw"
            />
            {facadeZones.map((zone) => {
              const selected = zone.id === active.id;
              return (
                <div
                  key={`${zone.id}-area`}
                  aria-hidden
                  className={`pointer-events-none absolute border border-white/90 bg-white/15 ${
                    reduced ? "" : "transition-opacity duration-200"
                  } ${selected ? "opacity-100" : "opacity-0"}`}
                  style={{
                    left: `${zone.area.x}%`,
                    top: `${zone.area.y}%`,
                    width: `${zone.area.w}%`,
                    height: `${zone.area.h}%`,
                  }}
                />
              );
            })}
            {facadeZones.map((zone, index) => (
              <FacadePin
                key={zone.id}
                zone={zone}
                index={index}
                selected={zone.id === active.id}
                reduced={reduced}
                detailId={detailId}
                onSelect={() => setActiveId(zone.id)}
              />
            ))}
          </div>

          <div className="flex min-w-0 flex-col gap-4 lg:col-span-4">
          <FacadeDetail
            id={detailId}
            zone={active}
            reduced={reduced}
            className="scroll-mt-24 scroll-mb-28"
          />
          <div
            role="radiogroup"
            aria-label="Cephe sistemleri"
            onKeyDown={onSystemKeyDown}
            className="flex w-full min-w-0 gap-2 overflow-x-auto overscroll-x-contain pb-1 lg:flex-col lg:overflow-visible lg:pb-0"
          >
            {facadeZones.map((zone, index) => {
              const selected = zone.id === active.id;
              return (
                <button
                  key={zone.id}
                  id={`${baseId}-sistem-${zone.id}`}
                  type="button"
                  role="radio"
                  aria-checked={selected}
                  tabIndex={selected ? 0 : -1}
                  onClick={() => setActiveId(zone.id)}
                  className={`shrink-0 border px-3 py-2.5 text-left transition-colors motion-reduce:transition-none lg:w-full ${
                    selected
                      ? "border-white bg-white text-ink"
                      : "border-white/15 bg-white/5 text-metal-1 hover:border-white/40 hover:text-white"
                  } focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white`}
                >
                  <span className="font-display text-[0.62rem] tracking-[0.18em] uppercase opacity-60">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="mt-1 block text-sm font-medium tracking-tight">
                    {zone.title}
                  </span>
                </button>
              );
            })}
          </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

function FacadePin({
  zone,
  index,
  selected,
  reduced,
  detailId,
  onSelect,
}: {
  zone: FacadeZone;
  index: number;
  selected: boolean;
  reduced: boolean;
  detailId: string;
  onSelect: () => void;
}) {
  const labelLeft = zone.pin.x > 72;
  return (
    <button
      type="button"
      aria-pressed={selected}
      aria-controls={detailId}
      aria-label={zone.title}
      onClick={onSelect}
      className="absolute z-10 flex size-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
      style={{ left: `${zone.pin.x}%`, top: `${zone.pin.y}%` }}
    >
      <span
        className={`relative flex size-3.5 items-center justify-center border-2 border-white bg-ink shadow-[0_6px_16px_rgba(0,0,0,0.45)] ${
          selected ? "scale-125 bg-white" : ""
        } ${reduced ? "" : "transition-transform duration-200"}`}
      >
        <span className="sr-only">{String(index + 1).padStart(2, "0")}</span>
      </span>
      <span
        className={`pointer-events-none absolute top-1/2 hidden -translate-y-1/2 whitespace-nowrap border border-white/20 bg-ink/90 px-2 py-1 text-[0.68rem] font-medium text-white sm:block ${
          labelLeft ? "right-full mr-3" : "left-full ml-3"
        } ${selected ? "opacity-100" : "opacity-0"} ${
          reduced ? "" : "transition-opacity duration-200"
        }`}
      >
        {zone.title}
      </span>
    </button>
  );
}

function FacadeDetail({
  id,
  zone,
  reduced,
  className,
}: {
  id: string;
  zone: FacadeZone;
  reduced: boolean;
  className?: string;
}) {
  return (
    <article
      id={id}
      aria-live="polite"
      className={`border border-white/15 bg-[#f4f1ea] p-5 text-ink shadow-[0_18px_40px_rgba(0,0,0,0.28)] sm:p-6 ${
        reduced ? "" : "transition-shadow duration-200"
      } ${className ?? ""}`}
    >
      <p className="text-[0.62rem] font-semibold tracking-[0.2em] text-accent uppercase">
        Sistem
      </p>
      <h3 className="font-display mt-2 text-2xl tracking-tight">{zone.title}</h3>
      <p className="mt-3 text-sm leading-[1.7] text-muted">{zone.summary}</p>
      <p className="mt-4 text-[0.68rem] font-semibold tracking-[0.16em] text-metal-3 uppercase">
        Kullanım
      </p>
      <p className="mt-1.5 text-sm leading-[1.65] text-ink">{zone.application}</p>
      <ul className="mt-4 space-y-1.5 border-t border-border pt-4">
        {zone.specs.map((spec) => (
          <li key={spec} className="text-sm leading-snug text-ink">
            {spec}
          </li>
        ))}
      </ul>
        <div className="mt-5 grid grid-cols-1 gap-2">
        <Link
          href={zone.productHref}
          className="inline-flex min-h-11 w-full items-center justify-center border border-ink px-4 text-center text-[0.72rem] font-semibold tracking-[0.14em] text-ink uppercase hover:bg-ink hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
        >
          {zone.productLabel}
        </Link>
        <a
          href={getWhatsAppUrl(
            `Merhaba, ${zone.title} hakkında bilgi almak istiyorum.`,
          )}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-11 w-full items-center justify-center bg-ink px-4 text-[0.72rem] font-semibold tracking-[0.14em] text-white uppercase hover:bg-ink/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
        >
          WhatsApp
        </a>
      </div>
    </article>
  );
}
