import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { heroBackground } from "@/lib/media";
import { getWhatsAppUrl, siteConfig } from "@/lib/site";

export function HomeHero() {
  return (
    <section className="home-hero relative isolate overflow-hidden text-white">
      <div className="home-hero__media absolute inset-0" aria-hidden>
        <Image
          src={heroBackground.src}
          alt={heroBackground.alt}
          fill
          priority
          sizes="100vw"
          className="home-hero__photo object-cover"
          style={{ objectPosition: heroBackground.objectPosition }}
        />
      </div>

      <div className="home-hero__overlay" aria-hidden />
      <div className="home-hero__wash" aria-hidden />
      <div className="home-hero__vignette" aria-hidden />
      <div className="home-hero__fine-grid" aria-hidden />

      <svg
        className="pointer-events-none absolute inset-0 z-[1] hidden h-full w-full opacity-[0.08] md:block"
        aria-hidden
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="xMaxYMid slice"
      >
        <defs>
          <linearGradient id="hero-line" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0" />
            <stop offset="18%" stopColor="#ffffff" stopOpacity="0.55" />
            <stop offset="82%" stopColor="#ffffff" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
          </linearGradient>
        </defs>
        <g>
          <line
            x1="68%"
            y1="8%"
            x2="68%"
            y2="92%"
            stroke="url(#hero-line)"
            strokeWidth="1"
          />
          <line
            x1="74%"
            y1="12%"
            x2="74%"
            y2="88%"
            stroke="url(#hero-line)"
            strokeWidth="1"
          />
          <line
            x1="79.5%"
            y1="6%"
            x2="79.5%"
            y2="94%"
            stroke="url(#hero-line)"
            strokeWidth="1.25"
          />
          <line
            x1="86%"
            y1="16%"
            x2="86%"
            y2="84%"
            stroke="url(#hero-line)"
            strokeWidth="1"
          />
          <line
            x1="91%"
            y1="22%"
            x2="91%"
            y2="78%"
            stroke="url(#hero-line)"
            strokeWidth="1"
          />
        </g>
      </svg>

      <Container className="relative z-[2] flex min-h-[72svh] flex-col justify-center py-16 sm:min-h-[82svh] sm:py-24 md:min-h-[88vh] md:py-28 lg:py-32">
        <div className="home-hero__content w-full max-w-[38rem] lg:max-w-[42rem]">
          <div className="animate-fade-up mb-6 h-px w-12 bg-gradient-to-r from-metal-1 to-transparent sm:mb-8 sm:w-14 md:mb-10" />

          <p className="animate-fade-up animate-delay-1 text-[0.65rem] font-semibold tracking-[0.22em] text-metal-1/90 uppercase sm:text-[0.7rem] sm:tracking-[0.28em] md:text-xs md:tracking-[0.32em]">
            Alüminyum ve PVC sistem çözümleri
          </p>

          <h1 className="animate-fade-up animate-delay-2 font-display mt-4 text-[clamp(2.35rem,9.5vw,5.75rem)] leading-[1.02] tracking-[-0.03em] text-white sm:mt-5 sm:leading-[0.98] md:mt-6">
            <span className="block break-words">{siteConfig.name}</span>
          </h1>

          <p className="animate-fade-up animate-delay-3 mt-5 max-w-md text-[0.9375rem] leading-[1.7] text-metal-1 sm:mt-7 sm:text-[0.95rem] sm:leading-[1.75] md:mt-8 md:max-w-lg md:text-lg md:leading-[1.8]">
            Alüminyum ve PVC pencere, kapı, cephe ve bahçe sistemlerinde kaliteli
            malzeme ve özenli işçilikle profesyonel çözümler sunuyoruz.
          </p>

          <div className="animate-fade-up animate-delay-4 mt-8 flex w-full flex-col gap-3 sm:mt-10 sm:max-w-md sm:flex-row sm:items-stretch md:mt-12 md:max-w-none md:items-center md:gap-4">
            <Link
              href="/urunler"
              className="btn-motion inline-flex min-h-12 w-full touch-manipulation items-center justify-center bg-[#d7dee6] px-5 text-[0.75rem] font-semibold tracking-[0.14em] text-ink uppercase hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:w-auto sm:px-7 sm:text-[0.78rem] sm:tracking-[0.16em]"
            >
              Ürünleri inceleyin
            </Link>
            <a
              href={getWhatsAppUrl(
                "Merhaba, Öz Alüminyum’dan teklif almak istiyorum.",
              )}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp ile teklif alın"
              className="btn-motion inline-flex min-h-12 w-full touch-manipulation items-center justify-center border border-white/45 bg-transparent px-5 text-[0.75rem] font-semibold tracking-[0.14em] text-white uppercase hover:border-white hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:w-auto sm:px-7 sm:text-[0.78rem] sm:tracking-[0.16em]"
            >
              Teklif alın
            </a>
          </div>
        </div>
      </Container>
    </section>
  );
}
