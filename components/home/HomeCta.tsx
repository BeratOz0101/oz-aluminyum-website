import { ButtonLink } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Container";
import { contactInfo, getWhatsAppUrl } from "@/lib/site";

export function HomeCta() {
  return (
    <section className="relative overflow-x-clip border-t border-border bg-background">
      <Container className="py-14 sm:py-20 lg:py-24">
        <div className="grid gap-8 sm:gap-10 lg:grid-cols-12 lg:items-end lg:gap-12">
          <div className="min-w-0 lg:col-span-7">
            <div className="mb-5 flex items-center gap-3 sm:mb-8 sm:gap-4">
              <span className="h-px w-10 shrink-0 bg-metal-2 sm:w-12" aria-hidden />
              <p className="text-[0.68rem] font-semibold tracking-[0.2em] text-accent uppercase sm:text-[0.7rem] sm:tracking-[0.22em] sm:text-xs">
                Teklif
              </p>
            </div>
            <h2 className="font-display max-w-xl text-[1.625rem] leading-[1.2] tracking-tight text-ink sm:text-3xl lg:text-4xl">
              Projeniz için görüşelim
            </h2>
            <p className="mt-4 max-w-lg text-[0.975rem] leading-[1.7] text-muted sm:mt-5 sm:text-lg sm:leading-[1.8]">
              Teklif, teknik bilgi veya ürün danışmanlığı için WhatsApp,
              telefon veya iletişim sayfamız üzerinden bize ulaşabilirsiniz.
            </p>
          </div>

          <div className="flex w-full min-w-0 flex-col gap-3 sm:flex-row lg:col-span-5 lg:flex-col">
            <a
              href={getWhatsAppUrl(
                "Merhaba, Öz Alüminyum’dan teklif almak istiyorum.",
              )}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`WhatsApp ile teklif alın: ${contactInfo.whatsapp.display}`}
              className="btn-motion inline-flex min-h-12 w-full touch-manipulation items-center justify-center bg-accent px-5 text-[0.75rem] font-semibold tracking-[0.14em] text-white uppercase hover:bg-accent-strong focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent sm:px-7 sm:text-[0.78rem] sm:tracking-[0.16em]"
            >
              WhatsApp ile teklif alın
            </a>
            <a
              href={`tel:${contactInfo.phones[0].tel}`}
              aria-label={`Telefon: ${contactInfo.phones[0].display}`}
              className="btn-motion inline-flex min-h-12 w-full touch-manipulation items-center justify-center border border-border bg-surface px-5 text-[0.75rem] font-semibold tracking-[0.14em] text-ink uppercase hover:border-metal-3 hover:bg-surface-muted focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink sm:px-7 sm:text-[0.78rem] sm:tracking-[0.16em]"
            >
              {contactInfo.phones[0].display}
            </a>
            <ButtonLink
              href="/iletisim"
              variant="secondary"
              className="w-full"
            >
              İletişim sayfası
            </ButtonLink>
          </div>
        </div>
      </Container>
    </section>
  );
}
