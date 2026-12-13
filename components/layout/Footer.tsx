import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { brand } from "@/lib/media";
import {
  contactInfo,
  getMailtoUrl,
  getWhatsAppUrl,
  navLinks,
  siteConfig,
} from "@/lib/site";

export function Footer() {
  return (
    <footer className="overflow-x-clip border-t border-white/10 bg-ink text-metal-1">
      <Container className="py-14 sm:py-16 lg:py-20">
        <div className="mb-12 h-px w-full bg-gradient-to-r from-white/20 via-white/10 to-transparent" aria-hidden />
        <div className="grid gap-10 sm:grid-cols-2 sm:gap-10 md:grid-cols-12 md:gap-8">
          <div className="sm:col-span-2 md:col-span-5 lg:col-span-6">
            <Image
              src={brand.lockup.src}
              alt={siteConfig.name}
              width={brand.lockup.width}
              height={brand.lockup.height}
              className="h-12 w-auto sm:h-14 lg:h-16"
              sizes="300px"
            />
            <p className="mt-5 max-w-sm text-sm leading-[1.75] text-metal-1">
              {siteConfig.tagline}. {siteConfig.foundedYear}
              ’dan beri {siteConfig.foundedIn} / Derince.
            </p>
          </div>

          <div className="md:col-span-3 lg:col-span-3">
            <p className="text-[0.7rem] font-semibold tracking-[0.22em] text-white uppercase">
              Sayfalar
            </p>
            <ul className="mt-4 space-y-1 sm:mt-5 sm:space-y-2">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="inline-flex min-h-10 touch-manipulation items-center text-sm text-metal-1 transition-colors hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4 lg:col-span-3">
            <p className="text-[0.7rem] font-semibold tracking-[0.22em] text-white uppercase">
              İletişim
            </p>
            <ul className="mt-4 space-y-3 text-sm leading-relaxed break-words text-metal-1 sm:mt-5">
              {contactInfo.phones.map((phone) => (
                <li key={phone.tel}>
                  <span className="text-metal-2">Telefon · </span>
                  <a
                    href={`tel:${phone.tel}`}
                    aria-label={`${phone.label}: ${phone.display}`}
                    className="transition-colors hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  >
                    {phone.display}
                  </a>
                </li>
              ))}
              <li>
                <span className="text-metal-2">WhatsApp · </span>
                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`WhatsApp: ${contactInfo.whatsapp.display}`}
                  className="transition-colors hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  {contactInfo.whatsapp.display}
                </a>
              </li>
              <li>
                <span className="text-metal-2">E-posta · </span>
                <a
                  href={getMailtoUrl()}
                  aria-label={`E-posta: ${contactInfo.email}`}
                  className="transition-colors hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  {contactInfo.email}
                </a>
              </li>
              <li>
                <span className="text-metal-2">Adres · </span>
                {contactInfo.address}
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-white/10 pt-6 text-xs tracking-wide text-metal-2 sm:mt-14 sm:flex-row sm:items-center sm:justify-between sm:gap-3 sm:pt-7">
          <p>
            © {new Date().getFullYear()} {siteConfig.name}. Tüm hakları
            saklıdır.
          </p>
          <p>
            {contactInfo.district} / {contactInfo.city}
          </p>
        </div>
        <div
          className="h-[calc(4.25rem+env(safe-area-inset-bottom))] lg:hidden"
          aria-hidden
        />
      </Container>
    </footer>
  );
}
