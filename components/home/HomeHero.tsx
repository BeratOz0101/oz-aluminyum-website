import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { heroBackground } from "@/lib/media";
import {
  contactInfo,
  getWhatsAppUrl,
  siteConfig,
  yearsSinceFounding,
} from "@/lib/site";

const journeyLabels = [
  { label: "Mimari", active: true },
  { label: "Sistem", active: false },
  { label: "Detay", active: false },
] as const;

export function HomeHero() {
  return (
    <section className="home-hero relative isolate min-h-[calc(100svh-4rem)] overflow-hidden text-white sm:min-h-[calc(100svh-4.5rem)]">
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

      <Container className="home-hero__content relative z-[2] flex min-h-[calc(100svh-4rem)] flex-col justify-end pt-16 pb-36 sm:min-h-[calc(100svh-4.5rem)] sm:justify-center sm:pt-20 sm:pb-24">
        <div className="w-full max-w-[40rem] lg:max-w-[46rem]">
          <div className="animate-fade-up mb-6 flex items-center gap-4 sm:mb-8">
            <span className="h-px w-10 bg-metal-1/70 sm:w-14" aria-hidden />
            <p className="text-[0.65rem] font-semibold tracking-[0.22em] text-metal-1 uppercase sm:text-[0.7rem] sm:tracking-[0.28em]">
              Kocaeli · Derince · {siteConfig.foundedYear}’dan beri
            </p>
          </div>

          <h1 className="animate-fade-up animate-delay-1 font-display text-[clamp(2.35rem,9vw,6.25rem)] leading-[0.92] tracking-[-0.04em] text-white">
            <span className="block">{siteConfig.name}</span>
          </h1>

          <p className="home-hero__lede animate-fade-up animate-delay-2 mt-5 max-w-md text-[0.95rem] leading-[1.7] text-white/92 sm:mt-7 sm:max-w-lg sm:text-lg sm:leading-[1.75]">
            {siteConfig.foundedYear}’dan beri Kocaeli Derince’de alüminyum doğrama
            ve cephe üretiyoruz. Pencere, kapı, giydirme cephe ve kış bahçesini
            ölçüye göre imal edip montajını yapıyoruz.
          </p>

          <p className="animate-fade-up animate-delay-2 mt-5 flex flex-wrap gap-x-3 gap-y-1 text-[0.68rem] font-semibold tracking-[0.14em] text-white/75 uppercase sm:mt-6">
            <span>{yearsSinceFounding()} yıl</span>
            <span aria-hidden className="text-white/30">
              ·
            </span>
            <span>Cephe ve doğrama</span>
            <span aria-hidden className="text-white/30">
              ·
            </span>
            <span>{siteConfig.serviceRegion}</span>
          </p>

          <div className="animate-fade-up animate-delay-3 mt-7 flex w-full flex-col gap-3 sm:mt-9 sm:max-w-xl sm:flex-row sm:items-center">
            <a
              href={getWhatsAppUrl(
                "Merhaba, Öz Alüminyum’dan teklif almak istiyorum.",
              )}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp ile teklif alın"
              className="btn-motion inline-flex min-h-12 w-full touch-manipulation items-center justify-center bg-[#e8e6e1] px-6 text-[0.72rem] font-semibold tracking-[0.18em] text-ink uppercase hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:w-auto sm:px-8 sm:text-[0.75rem]"
            >
              WhatsApp
            </a>
            <a
              href={`tel:${contactInfo.phones[0].tel}`}
              aria-label={`Ara: ${contactInfo.phones[0].display}`}
              className="btn-motion inline-flex min-h-12 w-full touch-manipulation items-center justify-center border border-white/35 bg-transparent px-6 text-[0.72rem] font-semibold tracking-[0.18em] text-white uppercase hover:border-white hover:bg-white/8 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:w-auto sm:px-8 sm:text-[0.75rem]"
            >
              Ara · {contactInfo.phones[0].display}
            </a>
          </div>
          <Link
            href="/projeler"
            className="animate-fade-up animate-delay-3 mt-4 inline-flex min-h-11 items-center text-[0.72rem] font-semibold tracking-[0.16em] text-white/80 uppercase hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            Projeleri incele
          </Link>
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

      {/* Soft bridge into the light section below */}
      <div className="home-hero__bridge" aria-hidden />
    </section>
  );
}
