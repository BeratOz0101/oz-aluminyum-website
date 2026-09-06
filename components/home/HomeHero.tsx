import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { heroBackground } from "@/lib/media";
import { getWhatsAppUrl, siteConfig } from "@/lib/site";

const journeyLabels = [
  { label: "Mimari", active: true },
  { label: "Sistem", active: false },
  { label: "Detay", active: false },
] as const;

export function HomeHero() {
  return (
    <section className="home-hero relative isolate min-h-[100svh] overflow-hidden text-white">
      <div className="absolute inset-0" aria-hidden>
        <Image
          src={heroBackground.src}
          alt={heroBackground.alt}
          fill
          priority
          sizes="100vw"
          className="home-hero__photo object-cover"
          style={{ objectPosition: heroBackground.objectPosition }}
          quality={92}
        />
      </div>

      <div className="home-hero__overlay" aria-hidden />
      <div className="home-hero__wash" aria-hidden />
      <div className="home-hero__vignette" aria-hidden />
      <div className="home-hero__fine-grid" aria-hidden />

      {/* Construction lines — same language as HomeXray, quieter */}
      <svg
        className="pointer-events-none absolute inset-0 z-[1] hidden h-full w-full opacity-[0.22] md:block"
        aria-hidden
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="none"
      >
        <defs>
          <linearGradient id="hero-vline" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0" />
            <stop offset="14%" stopColor="#ffffff" stopOpacity="0.45" />
            <stop offset="86%" stopColor="#ffffff" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
          </linearGradient>
        </defs>
        <line x1="12%" y1="0" x2="12%" y2="100%" stroke="url(#hero-vline)" strokeWidth="1" />
        <line x1="88%" y1="0" x2="88%" y2="100%" stroke="url(#hero-vline)" strokeWidth="1" />
        <line
          x1="0"
          y1="18%"
          x2="100%"
          y2="18%"
          stroke="rgba(255,255,255,0.14)"
          strokeWidth="1"
        />
        <line
          x1="12%"
          y1="18%"
          x2="14.5%"
          y2="18%"
          stroke="rgba(255,255,255,0.5)"
          strokeWidth="1"
        />
        <line
          x1="85.5%"
          y1="18%"
          x2="88%"
          y2="18%"
          stroke="rgba(255,255,255,0.4)"
          strokeWidth="1"
        />
      </svg>

      <Container className="home-hero__content relative z-[2] flex min-h-[100svh] flex-col justify-end pb-28 pt-28 sm:justify-center sm:pb-24 sm:pt-24 lg:pb-28">
        <div className="w-full max-w-[40rem] lg:max-w-[46rem]">
          <div className="animate-fade-up mb-7 flex items-center gap-4 sm:mb-9">
            <span className="h-px w-10 bg-metal-1/70 sm:w-14" aria-hidden />
            <p className="text-[0.65rem] font-semibold tracking-[0.28em] text-metal-1 uppercase sm:text-[0.7rem] sm:tracking-[0.32em]">
              <span className="text-white/90">01 · Mimari</span>
              <span className="mx-2 text-white/25" aria-hidden>
                ·
              </span>
              Alüminyum ve PVC sistem çözümleri
            </p>
          </div>

          <h1 className="animate-fade-up animate-delay-1 font-display text-[clamp(2.75rem,10vw,6.5rem)] leading-[0.92] tracking-[-0.04em] text-white">
            <span className="block">{siteConfig.name}</span>
          </h1>

          <p className="home-hero__lede animate-fade-up animate-delay-2 mt-6 max-w-md text-[0.95rem] leading-[1.75] text-white/92 sm:mt-8 sm:max-w-lg sm:text-lg sm:leading-[1.8]">
            Alüminyum ve PVC pencere, kapı, cephe ve bahçe sistemlerinde kaliteli
            malzeme ve özenli işçilikle profesyonel çözümler sunuyoruz.
          </p>

          <div className="animate-fade-up animate-delay-3 mt-9 flex w-full flex-col gap-3 sm:mt-12 sm:max-w-md sm:flex-row sm:items-center md:max-w-none">
            <a
              href={getWhatsAppUrl(
                "Merhaba, Öz Alüminyum’dan teklif almak istiyorum.",
              )}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp ile teklif alın"
              className="btn-motion inline-flex min-h-12 w-full touch-manipulation items-center justify-center bg-[#e8e6e1] px-6 text-[0.72rem] font-semibold tracking-[0.18em] text-ink uppercase hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:w-auto sm:px-8 sm:text-[0.75rem]"
            >
              Teklif alın
            </a>
            <Link
              href="/projeler"
              className="btn-motion inline-flex min-h-12 w-full touch-manipulation items-center justify-center border border-white/35 bg-transparent px-6 text-[0.72rem] font-semibold tracking-[0.18em] text-white uppercase hover:border-white hover:bg-white/8 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:w-auto sm:px-8 sm:text-[0.75rem]"
            >
              Projeleri incele
            </Link>
          </div>
        </div>
      </Container>

      {/* Journey rail — chapter opener into HomeXray */}
      <aside
        className="pointer-events-none absolute top-1/2 right-[max(1.25rem,calc((100vw-80rem)/2+1.25rem))] z-[2] hidden -translate-y-1/2 lg:block"
        aria-hidden
      >
        <div className="flex flex-col items-end gap-5">
          <div className="flex flex-col items-end gap-3">
            {journeyLabels.map((item) => (
              <p
                key={item.label}
                className={`text-[0.58rem] tracking-[0.28em] uppercase ${
                  item.active ? "text-white" : "text-white/32"
                }`}
              >
                {item.label}
              </p>
            ))}
          </div>
          <span className="relative h-20 w-px bg-white/15">
            <span className="absolute top-0 left-0 h-[28%] w-px bg-white" />
          </span>
          <p className="font-display text-[0.65rem] tracking-[0.2em] text-white/50">
            01 / 03
          </p>
        </div>
      </aside>

      <div className="home-hero__scroll" aria-hidden>
        <span className="home-hero__scroll-line" />
        <span>Keşfetmeye devam edin</span>
      </div>

      {/* Soft bridge into HomeXray ink stage */}
      <div className="home-hero__bridge" aria-hidden />
    </section>
  );
}
