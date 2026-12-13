"use client";

import dynamic from "next/dynamic";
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
import { getWhatsAppUrl } from "@/lib/site";

const FacadeCanvas = dynamic(() => import("@/components/home/facade/FacadeCanvas"), {
  ssr: false,
});

function subscribeNoop() {
  return () => {};
}

function readWebgl() {
  try {
    const canvas = document.createElement("canvas");
    return Boolean(canvas.getContext("webgl2") || canvas.getContext("webgl"));
  } catch {
    return false;
  }
}

function subscribeReducedMotion(onChange: () => void) {
  const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
  mq.addEventListener("change", onChange);
  return () => mq.removeEventListener("change", onChange);
}

function getReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function HomeFacade() {
  const [activeId, setActiveId] = useState<string | null>(null);
  const [visible, setVisible] = useState(false);
  const webgl = useSyncExternalStore(subscribeNoop, readWebgl, () => false);
  const stageRef = useRef<HTMLDivElement>(null);
  const reduced = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotion,
    () => false,
  );
  const baseId = useId();
  const active = facadeZones.find((zone) => zone.id === activeId) ?? null;
  const simple = useSyncExternalStore(
    (onChange) => {
      const mq = window.matchMedia("(max-width: 900px), (pointer: coarse)");
      mq.addEventListener("change", onChange);
      return () => mq.removeEventListener("change", onChange);
    },
    () => window.matchMedia("(max-width: 900px), (pointer: coarse)").matches,
    () => true,
  );
  const detailId = `${baseId}-detay`;
  const skipScroll = useRef(true);

  useEffect(() => {
    const node = stageRef.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) setVisible(true);
      },
      { rootMargin: "240px" },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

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

  const order = [null, ...facadeZones.map((zone) => zone.id)] as const;

  const move = (delta: number) => {
    const index = Math.max(0, order.indexOf(activeId));
    const next = order[(index + delta + order.length) % order.length];
    setActiveId(next);
    const focusId = next ?? "overview";
    document.getElementById(`${baseId}-sistem-${focusId}`)?.focus();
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
      setActiveId(null);
      document.getElementById(`${baseId}-sistem-overview`)?.focus();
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
          <h2
            id={`${baseId}-baslik`}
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
          <div
            ref={stageRef}
            className="relative min-w-0 overflow-hidden border border-white/10 bg-[#14181d] shadow-[0_24px_60px_rgba(0,0,0,0.35)] lg:col-span-8"
          >
            <div className="relative aspect-[16/10] w-full">
              {visible && webgl ? (
                <FacadeCanvas
                  activeId={activeId}
                  reduced={reduced}
                  simple={simple}
                  onSelect={setActiveId}
                />
              ) : (
                <FacadePoster />
              )}
              <button
                type="button"
                onClick={() => setActiveId(null)}
                className="absolute top-3 left-3 z-10 border border-white/25 bg-ink/80 px-3 py-2 text-[0.68rem] font-semibold tracking-[0.14em] text-white uppercase backdrop-blur-sm hover:bg-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                Tüm cephe
              </button>
            </div>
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
            <button
              id={`${baseId}-sistem-overview`}
              type="button"
              role="radio"
              aria-checked={activeId === null}
              tabIndex={activeId === null ? 0 : -1}
              onClick={() => setActiveId(null)}
              className={`shrink-0 border px-3 py-2.5 text-left lg:w-full ${
                activeId === null
                  ? "border-white bg-white text-ink"
                  : "border-white/15 bg-white/5 text-metal-1 hover:border-white/40 hover:text-white"
              } focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white`}
            >
              <span className="block text-sm font-medium tracking-tight">Tüm cephe</span>
            </button>
            {facadeZones.map((zone, index) => {
              const selected = zone.id === activeId;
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

function FacadePoster() {
  return (
    <div className="absolute inset-0 bg-[#14181d]">
      {/* Poster is a still of the same scene for devices without WebGL. */}
      <Image
        src="/images/facade-poster.jpg"
        alt="Üç katlı cephe: giydirme cam, kompozit, sürme, korkuluk ve vitrin"
        fill
        className="object-cover"
        sizes="(max-width: 1024px) 100vw, 66vw"
      />
    </div>
  );
}

const overviewZone: FacadeZone = {
  id: "overview",
  title: "Cephe sistemleri",
  summary:
    "Üç katlı yapı. Giydirme cephe, kompozit, pencere, sürme, korkuluk, cam balkon ve vitrin aynı cephede.",
  application: "Ticari yapı ve konut.",
  specs: ["Kendi ölçü ekibi", "Kendi imalat", "Kendi montaj"],
  productHref: "/urunler#aluminyum-cephe-sistemleri",
  productLabel: "Cephe sistemleri",
};

function FacadeDetail({
  id,
  zone,
  reduced,
  className,
}: {
  id: string;
  zone: FacadeZone | null;
  reduced: boolean;
  className?: string;
}) {
  const shown = zone ?? overviewZone;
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
      <h3 className="font-display mt-2 text-2xl tracking-tight">{shown.title}</h3>
      <p className="mt-3 text-sm leading-[1.7] text-muted">{shown.summary}</p>
      <p className="mt-4 text-[0.68rem] font-semibold tracking-[0.16em] text-metal-3 uppercase">
        Kullanım
      </p>
      <p className="mt-1.5 text-sm leading-[1.65] text-ink">{shown.application}</p>
      <ul className="mt-4 space-y-1.5 border-t border-border pt-4">
        {shown.specs.map((spec) => (
          <li key={spec} className="text-sm leading-snug text-ink">
            {spec}
          </li>
        ))}
      </ul>
        <div className="mt-5 grid grid-cols-1 gap-2">
        <Link
          href={shown.productHref}
          className="inline-flex min-h-11 w-full items-center justify-center border border-ink px-4 text-center text-[0.72rem] font-semibold tracking-[0.14em] text-ink uppercase hover:bg-ink hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
        >
          {shown.productLabel}
        </Link>
        <a
          href={getWhatsAppUrl(
            `Merhaba, ${shown.title} hakkında bilgi almak istiyorum.`,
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
