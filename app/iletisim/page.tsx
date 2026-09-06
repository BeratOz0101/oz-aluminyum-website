import type { Metadata } from "next";
import { Reveal } from "@/components/motion/Reveal";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import {
  contactInfo,
  getMailtoUrl,
  getWhatsAppUrl,
  siteConfig,
} from "@/lib/site";

/** Existing Google Maps business listing search (no API key). */
const mapsBusinessQuery = "Öz Alüminyum, Sırrıpaşa, Derince, Kocaeli";

export const metadata: Metadata = {
  title: "İletişim",
  description: `${siteConfig.name} iletişim: ${contactInfo.phones[0].display}, ${contactInfo.email}. Adres: ${contactInfo.address}`,
  alternates: {
    canonical: "/iletisim",
  },
  openGraph: {
    title: `İletişim | ${siteConfig.name}`,
    description: `Teklif ve bilgi için ${siteConfig.name} ile iletişime geçin. ${contactInfo.address}`,
    url: "/iletisim",
  },
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="İletişim"
        title="Bize ulaşın"
        description="Teklif, teknik bilgi ve ürün danışmanlığı için telefon, WhatsApp veya e-posta."
        heroImage="iletisim"
        indexLabel="05 / 05"
      />

      <Section
        eyebrow="Kanallar"
        title="İletişim bilgileri"
        description={`${contactInfo.district} / ${contactInfo.city} — ${siteConfig.serviceRegion}`}
      >
        <div className="grid gap-12 border-t border-border pt-10 lg:grid-cols-12 lg:gap-16 lg:pt-12">
          <Reveal className="min-w-0 lg:col-span-5">
            <dl>
              {contactInfo.phones.map((phone) => (
                <div
                  key={phone.tel}
                  className="border-b border-border py-6 first:pt-0"
                >
                  <dt className="text-[0.68rem] font-semibold tracking-[0.2em] text-metal-3 uppercase">
                    {phone.label}
                  </dt>
                  <dd className="mt-2">
                    <a
                      href={`tel:${phone.tel}`}
                      aria-label={`${phone.label}: ${phone.display}`}
                      className="break-words text-lg tracking-tight text-ink transition-colors hover:text-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent sm:text-xl"
                    >
                      {phone.display}
                    </a>
                  </dd>
                </div>
              ))}

              <div className="border-b border-border py-6">
                <dt className="text-[0.68rem] font-semibold tracking-[0.2em] text-metal-3 uppercase">
                  WhatsApp
                </dt>
                <dd className="mt-2">
                  <a
                    href={getWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`WhatsApp: ${contactInfo.whatsapp.display}`}
                    className="break-words text-lg tracking-tight text-ink transition-colors hover:text-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent sm:text-xl"
                  >
                    {contactInfo.whatsapp.display}
                  </a>
                </dd>
              </div>

              <div className="border-b border-border py-6">
                <dt className="text-[0.68rem] font-semibold tracking-[0.2em] text-metal-3 uppercase">
                  E-posta
                </dt>
                <dd className="mt-2">
                  <a
                    href={getMailtoUrl()}
                    aria-label={`E-posta: ${contactInfo.email}`}
                    className="break-words text-lg tracking-tight text-ink transition-colors hover:text-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent sm:text-xl"
                  >
                    {contactInfo.email}
                  </a>
                </dd>
              </div>

              <div className="border-b border-border py-6">
                <dt className="text-[0.68rem] font-semibold tracking-[0.2em] text-metal-3 uppercase">
                  Adres
                </dt>
                <dd className="mt-2 break-words text-lg tracking-tight text-ink sm:text-xl">
                  {contactInfo.address}
                </dd>
              </div>

              <div className="py-6 last:pb-0">
                <dt className="text-[0.68rem] font-semibold tracking-[0.2em] text-metal-3 uppercase">
                  Çalışma saatleri
                </dt>
                <dd className="mt-2 space-y-1.5 text-base tracking-tight text-ink sm:text-lg">
                  <p>{contactInfo.workingHours.weekdays}</p>
                  <p>{contactInfo.workingHours.saturday}</p>
                  <p>{contactInfo.workingHours.sunday}</p>
                </dd>
              </div>
            </dl>
          </Reveal>

          <Reveal className="min-w-0 lg:col-span-7" delayMs={80}>
            <p className="text-[0.68rem] font-semibold tracking-[0.2em] text-accent uppercase">
              Teklif
            </p>
            <h2 className="font-display mt-4 text-2xl tracking-tight text-ink sm:text-3xl">
              Hızlı iletişim
            </h2>
            <p className="mt-4 max-w-lg text-sm leading-[1.75] text-muted sm:text-base">
              Projeniz için teklif veya teknik bilgi almak isterseniz WhatsApp
              ya da telefon üzerinden bize ulaşabilirsiniz. E-posta ile de
              yazabilirsiniz.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <a
                href={getWhatsAppUrl(
                  "Merhaba, Öz Alüminyum’dan teklif almak istiyorum.",
                )}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp ile teklif alın"
                className="btn-motion inline-flex min-h-12 touch-manipulation items-center justify-center bg-accent px-5 text-[0.75rem] font-semibold tracking-[0.14em] text-white uppercase hover:bg-accent-strong focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent sm:px-7 sm:text-[0.78rem] sm:tracking-[0.16em]"
              >
                WhatsApp ile teklif alın
              </a>
              <a
                href={`tel:${contactInfo.phones[0].tel}`}
                aria-label={`Telefon: ${contactInfo.phones[0].display}`}
                className="btn-motion inline-flex min-h-12 touch-manipulation items-center justify-center border border-border bg-surface px-5 text-[0.75rem] font-semibold tracking-[0.14em] text-ink uppercase hover:border-metal-3 hover:bg-surface-muted focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink sm:px-7 sm:text-[0.78rem] sm:tracking-[0.16em]"
              >
                {contactInfo.phones[0].display}
              </a>
            </div>
            <div className="mt-8 h-px w-16 bg-metal-2" aria-hidden />
            <p className="mt-8 text-sm leading-relaxed text-muted">
              Ürün gruplarını inceleyerek talebinizi netleştirebilirsiniz.
            </p>
            <div className="mt-6">
              <ButtonLink
                href="/urunler"
                variant="secondary"
                className="w-full sm:w-auto"
              >
                Ürünlere göz atın
              </ButtonLink>
            </div>
          </Reveal>
        </div>
      </Section>

      <Section
        eyebrow="Konum"
        title="Bizi bulun"
        description={contactInfo.address}
        tone="muted"
      >
        <Reveal>
          <div className="overflow-hidden border border-border bg-surface">
            <div className="relative h-[280px] w-full sm:h-[360px] lg:h-[460px]">
              <iframe
                title={`${siteConfig.name} konum haritası`}
                src={`https://maps.google.com/maps?q=${encodeURIComponent(mapsBusinessQuery)}&z=17&hl=tr&output=embed`}
                className="absolute inset-0 h-full w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
            <div className="flex flex-col gap-4 border-t border-border px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-6 sm:py-6">
              <p className="max-w-xl text-sm leading-[1.7] text-muted">
                {contactInfo.address}
              </p>
              <div className="flex shrink-0 flex-col gap-3 sm:flex-row sm:items-center">
                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(mapsBusinessQuery)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Google Haritalar’da Öz Alüminyum işletme kaydını aç"
                  className="btn-motion inline-flex min-h-11 touch-manipulation items-center justify-center border border-border bg-surface px-5 text-[0.72rem] font-semibold tracking-[0.16em] text-ink uppercase hover:border-metal-3 hover:bg-surface-muted focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink sm:px-6"
                >
                  Haritalar’da aç
                </a>
                <a
                  href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(mapsBusinessQuery)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Google Haritalar’da yol tarifi al"
                  className="btn-motion inline-flex min-h-11 touch-manipulation items-center justify-center border border-ink/20 bg-ink px-5 text-[0.72rem] font-semibold tracking-[0.16em] text-white uppercase hover:bg-ink/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink sm:px-6"
                >
                  Yol tarifi al
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </Section>
    </>
  );
}
