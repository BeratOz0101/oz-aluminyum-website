import type { Metadata } from "next";
import { ProductImage } from "@/components/media/SiteImage";
import { Reveal } from "@/components/motion/Reveal";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { getWhatsAppUrl, productCategories, siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Ürünler",
  description: `${siteConfig.name} ürün ve hizmetleri: alüminyum pencere ve kapı, PVC doğrama, cephe sistemleri, yaz/kış bahçe, sineklik, duşakabin ve kompozit kaplama.`,
  alternates: {
    canonical: "/urunler",
  },
  openGraph: {
    title: `Ürünler | ${siteConfig.name}`,
    description: `${siteConfig.name} alüminyum ve PVC pencere, kapı, cephe ve bahçe sistemleri.`,
    url: "/urunler",
  },
};

export default function ProductsPage() {
  return (
    <>
      <PageHero
        eyebrow="Katalog"
        title="Ürünler"
        description="Alüminyum ve PVC doğrama, cephe, bahçe sistemleri ve tamamlayıcı uygulamalar."
        heroImage="urunler"
        indexLabel="03 / 05"
      />

      <Section
        eyebrow="Kategoriler"
        title="Ürün ve hizmet gruplarımız"
        description="Alüminyum ve PVC doğrama ile cephe, bahçe ve tamamlayıcı uygulamalar."
      >
        <div className="divide-y divide-border border-y border-border">
          {productCategories.map((category, index) => (
            <Reveal key={category.slug} delayMs={index * 40}>
              <article
                id={category.slug}
                className="catalog-row group grid min-w-0 gap-0 lg:grid-cols-12"
              >
                <div className="flex items-start gap-5 py-8 sm:py-10 lg:col-span-7 lg:gap-8 lg:pr-10">
                  <p className="font-display shrink-0 text-2xl tracking-tight text-metal-3 sm:text-3xl lg:w-16 lg:text-4xl">
                    {String(index + 1).padStart(2, "0")}
                  </p>
                  <div className="min-w-0">
                    <h2 className="font-display text-xl tracking-tight text-ink transition-colors duration-200 group-hover:text-accent-strong sm:text-2xl lg:text-[1.75rem]">
                      {category.title}
                    </h2>
                    <p className="mt-3 max-w-xl text-sm leading-[1.7] text-muted sm:text-base sm:leading-[1.75]">
                      {category.description}
                    </p>
                    <p className="mt-5 text-[0.7rem] font-semibold tracking-[0.18em] text-accent uppercase">
                      Kullanım alanları
                    </p>
                    <p className="mt-2 text-sm leading-[1.7] text-muted">
                      {category.usage}
                    </p>
                  </div>
                </div>

                <ProductImage
                  src={category.image}
                  alt={`${category.title} görseli`}
                  className="catalog-row__media min-h-44 sm:min-h-52 lg:col-span-5 lg:min-h-[17.5rem]"
                />
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-12 border-t border-border pt-8 sm:mt-16 sm:pt-10">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between sm:gap-8">
            <p className="max-w-xl text-sm leading-relaxed text-muted sm:text-base">
              Detaylı teknik bilgi veya teklif için WhatsApp ya da iletişim
              sayfamız üzerinden bize ulaşabilirsiniz.
            </p>
            <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
              <a
                href={getWhatsAppUrl(
                  "Merhaba, ürünler hakkında bilgi ve teklif almak istiyorum.",
                )}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp ile teklif alın"
                className="btn-motion inline-flex min-h-12 touch-manipulation items-center justify-center bg-accent px-5 text-[0.75rem] font-semibold tracking-[0.14em] text-white uppercase hover:bg-accent-strong focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent sm:px-7 sm:text-[0.78rem] sm:tracking-[0.16em]"
              >
                Teklif alın
              </a>
              <ButtonLink
                href="/iletisim"
                variant="secondary"
                className="w-full sm:w-auto"
              >
                İletişim
              </ButtonLink>
            </div>
          </div>
        </Reveal>
      </Section>
    </>
  );
}
