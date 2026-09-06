"use client";

import Link from "next/link";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
} from "react";
import { ProjectImage } from "@/components/media/SiteImage";
import { Reveal } from "@/components/motion/Reveal";
import { Container } from "@/components/ui/Container";
import { projects } from "@/lib/site";

function GalleryArrow({
  direction,
  onClick,
  disabled,
}: {
  direction: "prev" | "next";
  onClick: () => void;
  disabled: boolean;
}) {
  const isPrev = direction === "prev";
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={isPrev ? "Önceki proje" : "Sonraki proje"}
      className="gallery-arrow inline-flex size-11 items-center justify-center border border-white/30 bg-ink/35 text-white backdrop-blur-[2px] transition-colors hover:border-white/70 hover:bg-ink/55 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white disabled:pointer-events-none disabled:opacity-25 sm:size-12"
    >
      <svg
        width="18"
        height="18"
        viewBox="0 0 18 18"
        fill="none"
        aria-hidden
        className="stroke-current"
      >
        {isPrev ? (
          <path d="M11.5 3.5 6 9l5.5 5.5" strokeWidth="1.25" />
        ) : (
          <path d="M6.5 3.5 12 9l-5.5 5.5" strokeWidth="1.25" />
        )}
      </svg>
    </button>
  );
}

export function HomeProjects() {
  const hasProjects = projects.length > 0;
  const scrollerRef = useRef<HTMLDivElement>(null);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);

  const updateEdges = useCallback(() => {
    const node = scrollerRef.current;
    if (!node) return;
    const max = node.scrollWidth - node.clientWidth;
    setCanPrev(node.scrollLeft > 4);
    setCanNext(node.scrollLeft < max - 4);
  }, []);

  useEffect(() => {
    if (!hasProjects) return;
    const node = scrollerRef.current;
    if (!node) return;

    updateEdges();
    node.addEventListener("scroll", updateEdges, { passive: true });
    window.addEventListener("resize", updateEdges);
    return () => {
      node.removeEventListener("scroll", updateEdges);
      window.removeEventListener("resize", updateEdges);
    };
  }, [hasProjects, updateEdges]);

  const scrollByItem = useCallback((direction: -1 | 1) => {
    const node = scrollerRef.current;
    if (!node) return;
    const first = node.querySelector<HTMLElement>("[data-gallery-item]");
    const gap = 16;
    const amount = (first?.offsetWidth ?? node.clientWidth * 0.8) + gap;
    node.scrollBy({ left: direction * amount, behavior: "smooth" });
  }, []);

  const onKeyDown = useCallback(
    (event: KeyboardEvent<HTMLDivElement>) => {
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        scrollByItem(-1);
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        scrollByItem(1);
      }
    },
    [scrollByItem],
  );

  return (
    <section className="border-t border-border bg-ink text-white">
      <Container className="py-16 sm:py-24 lg:py-28">
        <Reveal>
          <div className="mb-10 flex flex-col gap-6 sm:mb-12 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <p className="text-[0.65rem] font-semibold tracking-[0.28em] text-metal-1 uppercase">
                Referanslar
              </p>
              <h2 className="font-display mt-4 text-3xl tracking-tight text-white sm:text-4xl lg:text-5xl">
                Projeler
              </h2>
              <p className="mt-4 max-w-xl text-sm leading-[1.75] text-metal-1 sm:text-base">
                {hasProjects
                  ? "Uygulama referanslarımızdan seçili örnekler."
                  : "Referans proje görselleri hazırlandıkça bu bölümde paylaşılacaktır."}
              </p>
            </div>
            <Link
              href="/projeler"
              className="inline-flex min-h-11 items-center gap-3 text-[0.72rem] font-semibold tracking-[0.16em] text-white uppercase transition-opacity hover:opacity-70"
            >
              Projeler sayfası
              <span
                className="flex h-8 w-8 items-center justify-center border border-white/25 text-sm"
                aria-hidden
              >
                →
              </span>
            </Link>
          </div>
        </Reveal>

        {hasProjects ? (
          <div className="relative">
            <div
              ref={scrollerRef}
              className="h-gallery h-gallery--arrows -mx-4 px-4 sm:-mx-6 sm:px-6 lg:-mx-8 lg:px-8"
              tabIndex={0}
              role="region"
              aria-label="Proje galerisi"
              onKeyDown={onKeyDown}
            >
              {projects.map((project, index) => (
                <Reveal
                  key={project.id}
                  delayMs={(index % 4) * 60}
                  className="min-w-0"
                >
                  <Link
                    href="/projeler"
                    data-gallery-item
                    className="portfolio-item group block"
                  >
                    <div className="relative aspect-[4/5] overflow-hidden sm:aspect-[3/4]">
                      <ProjectImage
                        src={project.image}
                        alt={`${project.title} görseli`}
                        className="portfolio-item__media absolute inset-0 size-full"
                        sizes="(max-width: 768px) 84vw, 34vw"
                      />
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/10 to-transparent" />
                      <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                        <p className="text-[0.62rem] font-semibold tracking-[0.2em] text-metal-1 uppercase">
                          {project.category}
                        </p>
                        <h3 className="font-display mt-2 text-xl tracking-tight text-white sm:text-2xl">
                          {project.title}
                        </h3>
                      </div>
                    </div>
                  </Link>
                </Reveal>
              ))}
            </div>

            <div className="pointer-events-none absolute inset-y-0 left-0 right-0 z-10 flex items-center justify-between px-1 sm:px-2 lg:px-0">
              <div className="pointer-events-auto">
                <GalleryArrow
                  direction="prev"
                  disabled={!canPrev}
                  onClick={() => scrollByItem(-1)}
                />
              </div>
              <div className="pointer-events-auto">
                <GalleryArrow
                  direction="next"
                  disabled={!canNext}
                  onClick={() => scrollByItem(1)}
                />
              </div>
            </div>
          </div>
        ) : (
          <Reveal>
            <div className="border border-white/12 px-5 py-12 sm:px-8">
              <p className="font-display text-[0.7rem] tracking-[0.22em] text-metal-2 uppercase">
                Portföy
              </p>
              <h3 className="font-display mt-4 text-2xl tracking-tight text-white">
                Referanslar yakında
              </h3>
              <p className="mt-4 max-w-xl text-sm leading-[1.75] text-metal-1">
                Tamamlanan uygulama fotoğrafları eklendiğinde bu alanda yer
                alacaktır.
              </p>
            </div>
          </Reveal>
        )}
      </Container>
    </section>
  );
}
