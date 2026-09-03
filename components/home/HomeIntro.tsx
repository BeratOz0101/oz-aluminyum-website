import Link from "next/link";
import { SiteImage } from "@/components/media/SiteImage";
import { Section } from "@/components/ui/Section";
import { homeIntroImage, homeStripImages } from "@/lib/media";
import { companyAbout, siteConfig } from "@/lib/site";

const focusAreas = [
  "Alüminyum pencere ve kapı sistemleri",
  "PVC pencere ve kapı sistemleri",
  "Cephe ve kompozit uygulamalar",
  "Yaz / kış bahçe sistemleri",
] as const;

export function HomeIntro() {
  return (
    <Section
      eyebrow="Kurumsal"
      title={`${siteConfig.name} hakkında`}
      description={`${siteConfig.foundedYear}'dan beri ${siteConfig.foundedIn} merkezli; ${siteConfig.serviceRegion}'nde kurumsal ve bireysel projelere hizmet veriyoruz.`}
    >
      <div className="grid gap-8 md:gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
        <div className="min-w-0 lg:col-span-7">
          <div className="mb-6 h-px w-12 bg-metal-2 sm:mb-8" aria-hidden />
          <div className="space-y-5 text-muted sm:space-y-6">
            <p className="max-w-xl text-[0.975rem] leading-[1.7] sm:text-lg sm:leading-[1.8]">
              {companyAbout.whoWeAre}
            </p>
            <p className="max-w-xl text-[0.975rem] leading-[1.7] sm:text-lg sm:leading-[1.8]">
              Projelerin ihtiyaçlarına göre doğru ürün ve uygulama çözümleri
              sunan; kaliteli, güvenilir ve profesyonel bir iş ortağıyız.
            </p>
          </div>
          <Link
            href="/hakkimizda"
            className="mt-8 inline-flex min-h-11 touch-manipulation items-center gap-3 text-[0.72rem] font-semibold tracking-[0.14em] text-accent uppercase transition-colors hover:text-accent-strong focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent sm:mt-10 sm:text-[0.75rem] sm:tracking-[0.16em]"
          >
            Hakkımızda sayfasına git
            <span
              className="flex h-8 w-8 items-center justify-center border border-border text-sm text-metal-3"
              aria-hidden
            >
              →
            </span>
          </Link>
        </div>

        <aside className="min-w-0 border border-border bg-surface lg:col-span-5">
          <div className="flex items-center justify-between gap-3 border-b border-border px-4 py-4 sm:px-6">
            <p className="text-[0.7rem] font-semibold tracking-[0.22em] text-accent uppercase">
              Odak alanları
            </p>
            <span className="hidden h-px w-10 bg-border sm:block" aria-hidden />
          </div>
          <ul>
            {focusAreas.map((item, index) => (
              <li
                key={item}
                className="flex gap-3 border-b border-border px-4 py-4 last:border-b-0 sm:gap-5 sm:px-6 sm:py-5"
              >
                <span className="font-display shrink-0 text-[0.7rem] font-semibold tracking-[0.2em] text-metal-3 uppercase">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="text-sm leading-relaxed text-ink sm:text-[0.9375rem]">
                  {item}
                </span>
              </li>
            ))}
          </ul>
        </aside>
      </div>

      <div className="relative mt-10 aspect-[16/9] overflow-hidden sm:mt-12 lg:mt-14">
        <SiteImage
          src={homeIntroImage.src}
          alt={homeIntroImage.alt}
          className="absolute inset-0 size-full"
          sizes="(max-width: 1024px) 100vw, 1100px"
        />
      </div>

      <div className="mt-3 grid grid-cols-1 gap-3 sm:mt-4 sm:grid-cols-3 sm:gap-4">
        {homeStripImages.map((image) => (
          <div key={image.src} className="relative aspect-[16/10] overflow-hidden">
            <SiteImage
              src={image.src}
              alt={image.alt}
              className="absolute inset-0 size-full"
              sizes="(max-width: 640px) 100vw, 33vw"
            />
          </div>
        ))}
      </div>
    </Section>
  );
}
