import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/motion/Reveal";
import { homeIntroImage } from "@/lib/media";
import { contactInfo, getWhatsAppUrl } from "@/lib/site";

export function HomeCta() {
  return (
    <section className="relative isolate overflow-hidden border-t border-border bg-ink text-white">
      <div className="absolute inset-0" aria-hidden>
        <Image
          src={homeIntroImage.src}
          alt=""
          fill
          sizes="100vw"
          className="object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/88 to-ink/55" />
        <div className="arch-grid--light absolute inset-0 opacity-40" />
      </div>

      <Container className="relative z-[1] py-20 sm:py-28 lg:py-32">
        <Reveal>
          <div className="max-w-3xl">
            <p className="text-[0.65rem] font-semibold tracking-[0.28em] text-metal-1 uppercase">
              Teklif
            </p>
            <h2 className="font-display mt-5 text-[clamp(2.25rem,7vw,4.75rem)] leading-[0.95] tracking-[-0.03em] text-white">
              Teklif alın
            </h2>
            <p className="mt-6 max-w-lg text-sm leading-[1.8] text-metal-1 sm:text-base">
              Projeniz için ölçülendirme, ürün ve uygulama hakkında bilgi almak
              isterseniz bizimle iletişime geçin.
            </p>

            <div className="mt-10 flex flex-col gap-3 sm:mt-12 sm:flex-row">
              <a
                href={getWhatsAppUrl(
                  "Merhaba, Öz Alüminyum’dan teklif almak istiyorum.",
                )}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`WhatsApp ile teklif alın: ${contactInfo.whatsapp.display}`}
                className="btn-motion inline-flex min-h-12 touch-manipulation items-center justify-center bg-[#e8e6e1] px-7 text-[0.72rem] font-semibold tracking-[0.18em] text-ink uppercase hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                WhatsApp
              </a>
              <a
                href={`tel:${contactInfo.phones[0].tel}`}
                aria-label={`Telefon: ${contactInfo.phones[0].display}`}
                className="btn-motion inline-flex min-h-12 touch-manipulation items-center justify-center border border-white/35 px-7 text-[0.72rem] font-semibold tracking-[0.18em] text-white uppercase hover:border-white hover:bg-white/8 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                {contactInfo.phones[0].display}
              </a>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
