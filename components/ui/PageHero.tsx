import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { pageHeroImages, type PageHeroKey } from "@/lib/media";

type PageHeroProps = {
  eyebrow: string;
  title: string;
  description: string;
  /** Which page hero image to use */
  heroImage?: PageHeroKey;
};

export function PageHero({
  eyebrow,
  title,
  description,
  heroImage = "hakkimizda",
}: PageHeroProps) {
  const img = pageHeroImages[heroImage];

  return (
    <section className="page-hero relative isolate overflow-hidden text-white">
      <div className="page-hero__media absolute inset-0" aria-hidden>
        <Image
          src={img.src}
          alt={img.alt}
          fill
          priority
          sizes="100vw"
          className="page-hero__photo object-cover"
          style={{ objectPosition: img.objectPosition }}
        />
      </div>
      <div className="page-hero__overlay" aria-hidden />
      <div className="page-hero__grid" aria-hidden />

      <svg
        className="pointer-events-none absolute inset-0 z-[1] hidden h-full w-full opacity-[0.1] md:block"
        aria-hidden
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="xMaxYMid slice"
      >
        <defs>
          <linearGradient id="page-hero-line" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0" />
            <stop offset="20%" stopColor="#ffffff" stopOpacity="0.5" />
            <stop offset="80%" stopColor="#ffffff" stopOpacity="0.5" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
          </linearGradient>
        </defs>
        <line
          x1="76%"
          y1="10%"
          x2="76%"
          y2="90%"
          stroke="url(#page-hero-line)"
          strokeWidth="1"
        />
        <line
          x1="84%"
          y1="18%"
          x2="84%"
          y2="82%"
          stroke="url(#page-hero-line)"
          strokeWidth="1"
        />
        <line
          x1="91%"
          y1="26%"
          x2="91%"
          y2="74%"
          stroke="url(#page-hero-line)"
          strokeWidth="1"
        />
      </svg>

      <Container className="relative z-[2] py-16 sm:py-20 lg:py-24">
        <div className="max-w-3xl">
          <div
            className="animate-fade-up mb-6 h-px w-12 bg-gradient-to-r from-metal-1 to-transparent sm:mb-8 sm:w-14"
            aria-hidden
          />
          <p className="animate-fade-up animate-delay-1 text-[0.65rem] font-semibold tracking-[0.22em] text-metal-1/90 uppercase sm:text-[0.7rem] sm:tracking-[0.28em] md:text-xs md:tracking-[0.32em]">
            {eyebrow}
          </p>
          <h1 className="animate-fade-up animate-delay-2 font-display mt-3 text-[clamp(2.1rem,6.5vw,3.75rem)] leading-[1.08] tracking-[-0.03em] break-words text-white sm:mt-4">
            {title}
          </h1>
          <p className="animate-fade-up animate-delay-3 mt-4 max-w-2xl text-[0.975rem] leading-[1.7] text-metal-1 sm:mt-5 sm:text-lg sm:leading-[1.8]">
            {description}
          </p>
        </div>
      </Container>
    </section>
  );
}
