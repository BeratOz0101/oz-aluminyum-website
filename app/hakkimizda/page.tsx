import type { Metadata } from "next";
import { SiteImage } from "@/components/media/SiteImage";
import { Reveal } from "@/components/motion/Reveal";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { aboutDetailImage, aboutSupportImage } from "@/lib/media";
import { buildMetadata } from "@/lib/seo";
import {
  brandSystems,
  companyAbout,
  contactInfo,
  coreValues,
  siteConfig,
} from "@/lib/site";

export const metadata: Metadata = buildMetadata({
  title: "Hakkımızda",
  description: `Öz Alüminyum, ${siteConfig.foundedYear}’da iki kardeş tarafından Kocaeli’de kuruldu. Derince’de alüminyum ve PVC doğrama, cephe ve bahçe sistemleri üretiyoruz.`,
  path: "/hakkimizda",
});

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="Hakkımızda"
        title="Öz Alüminyum"
        description={`${siteConfig.foundedYear}’dan beri Kocaeli Derince’de alüminyum ve PVC doğrama üretiyoruz. Kurumsal ve bireysel işlerde ${siteConfig.serviceRegion}’nde yanınızdayız.`}
        heroImage="hakkimizda"
        indexLabel="02 / 05"
      />

      <Section
        eyebrow="Kimlik"
        title="Biz kimiz?"
        description={`${siteConfig.customerTypes} için alüminyum ve PVC doğrama.`}
      >
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="min-w-0 lg:col-span-7">
            <div className="space-y-5 text-[0.975rem] leading-[1.75] text-muted sm:text-lg sm:leading-[1.85]">
              <div className="h-px w-12 bg-metal-2" aria-hidden />
              <p>{companyAbout.whoWeAre}</p>
              <p>{companyAbout.today}</p>
            </div>
          </Reveal>

          <Reveal className="min-w-0 lg:col-span-5" delayMs={80}>
            <p className="text-[0.68rem] font-semibold tracking-[0.22em] text-accent uppercase">
              Değerlerimiz
            </p>
            <ul className="mt-6">
              {coreValues.map((item, index) => (
                <li
                  key={item}
                  className="border-t border-border py-4 first:border-t-0 first:pt-0 last:pb-0"
                >
                  <div className="flex items-baseline gap-4">
                    <span className="font-display text-[0.7rem] font-semibold tracking-[0.2em] text-metal-3 uppercase">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <strong className="font-display text-base tracking-tight text-ink sm:text-lg">
                      {item}
                    </strong>
                  </div>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </Section>

      <Section
        tone="muted"
        eyebrow="Kuruluş"
        title="1999’dan bugüne"
        description="İki kardeşle başlayan, Kocaeli merkezli hikâyemiz."
      >
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-14 lg:items-center">
          <Reveal className="min-w-0 lg:col-span-6">
            <div className="max-w-3xl space-y-5 text-[0.975rem] leading-[1.75] text-muted sm:text-lg sm:leading-[1.85]">
              <div className="h-px w-12 bg-metal-2" aria-hidden />
              <p>{companyAbout.founding}</p>
              <p>
                Fabrika ve ofis adresimiz: {contactInfo.address}. Hizmet
                bölgemiz {siteConfig.serviceRegion}’dir.
              </p>
            </div>
          </Reveal>
          <Reveal className="min-w-0 lg:col-span-6" delayMs={80}>
            <div className="relative aspect-[16/11] overflow-hidden">
              <SiteImage
                src={aboutSupportImage.src}
                alt={aboutSupportImage.alt}
                className="absolute inset-0 size-full"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
          </Reveal>
        </div>
      </Section>

      <Section
        eyebrow="Yaklaşım"
        title="Nasıl çalışıyoruz?"
        description="İhtiyacı doğru anlayıp ölçüden montaja kadar titiz ilerliyoruz."
      >
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-14 lg:items-center">
          <Reveal className="min-w-0 lg:col-span-6">
            <p className="max-w-3xl text-[0.975rem] leading-[1.75] text-muted sm:text-lg sm:leading-[1.85]">
              {companyAbout.philosophy}
            </p>
          </Reveal>
          <Reveal className="min-w-0 lg:col-span-6" delayMs={80}>
            <div className="relative aspect-[16/11] overflow-hidden">
              <SiteImage
                src={aboutDetailImage.src}
                alt={aboutDetailImage.alt}
                className="absolute inset-0 size-full"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
          </Reveal>
        </div>
      </Section>

      <Section
        tone="muted"
        eyebrow="Sistemler"
        title="Kullandığımız markalar"
        description="Çalışmalarımızda tercih ettiğimiz alüminyum ve PVC sistem markaları."
      >
        <ul className="divide-y divide-border border-y border-border">
          {brandSystems.map((brand, index) => (
            <li key={brand.name}>
              <Reveal delayMs={(index % 3) * 40}>
                <article className="grid gap-3 py-7 sm:grid-cols-12 sm:gap-6 sm:py-8">
                  <p className="font-display text-[0.7rem] font-semibold tracking-[0.22em] text-metal-3 uppercase sm:col-span-2">
                    {String(index + 1).padStart(2, "0")}
                  </p>
                  <div className="sm:col-span-10">
                    <h3 className="font-display text-xl tracking-tight text-ink">
                      {brand.name}
                    </h3>
                    <p className="mt-2 text-sm leading-[1.7] text-muted sm:text-base">
                      {brand.purpose}
                    </p>
                    {brand.dealershipNote ? (
                      <p className="mt-3 text-sm leading-[1.7] text-ink sm:text-base">
                        {brand.dealershipNote}
                      </p>
                    ) : null}
                  </div>
                </article>
              </Reveal>
            </li>
          ))}
        </ul>
      </Section>
    </>
  );
}
