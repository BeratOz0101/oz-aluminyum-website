import { contactInfo, getWhatsAppUrl } from "@/lib/site";

const whatsappHref = getWhatsAppUrl(
  "Merhaba, Öz Alüminyum’dan teklif almak istiyorum.",
);
const callHref = `tel:${contactInfo.phones[0].tel}`;

export function QuickContact() {
  return (
    <nav
      aria-label="Hızlı iletişim"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-white/12 bg-ink/95 backdrop-blur-md lg:hidden"
      style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
    >
      <div className="grid grid-cols-2 divide-x divide-white/12">
        <a
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`WhatsApp: ${contactInfo.whatsapp.display}`}
          className="inline-flex min-h-14 touch-manipulation items-center justify-center gap-2 text-[0.72rem] font-semibold tracking-[0.16em] text-white uppercase focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-white"
        >
          <WhatsAppIcon />
          WhatsApp
        </a>
        <a
          href={callHref}
          aria-label={`Ara: ${contactInfo.phones[0].display}`}
          className="inline-flex min-h-14 touch-manipulation items-center justify-center gap-2 text-[0.72rem] font-semibold tracking-[0.16em] text-white uppercase focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-white"
        >
          <PhoneIcon />
          Ara
        </a>
      </div>
    </nav>
  );
}

function WhatsAppIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden fill="currentColor">
      <path d="M12.04 2C6.58 2 2.15 6.4 2.15 11.83c0 1.74.46 3.44 1.34 4.94L2 22l5.39-1.41a10 10 0 0 0 4.65 1.18h.01c5.46 0 9.89-4.4 9.89-9.83C21.94 6.4 17.5 2 12.04 2Zm5.76 14.18c-.24.68-1.4 1.3-1.94 1.38-.5.08-1.12.11-1.81-.11-.41-.14-.95-.31-1.64-.61-2.88-1.25-4.76-4.15-4.9-4.34-.14-.19-1.16-1.54-1.16-2.94 0-1.4.73-2.09 1-2.37.26-.28.57-.35.76-.35h.55c.17 0 .4-.07.63.48.24.57.82 1.98.89 2.12.07.14.12.31.02.5-.09.19-.14.31-.28.48-.14.17-.29.37-.42.5-.14.14-.28.28-.12.55.16.26.7 1.16 1.51 1.88 1.04.92 1.91 1.21 2.18 1.35.26.14.42.12.58-.07.16-.19.67-.78.85-1.05.17-.26.35-.22.58-.13.24.09 1.51.71 1.77.84.26.13.43.19.5.3.06.1.06.61-.18 1.29Z" />
    </svg>
  );
}

function PhoneIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" aria-hidden fill="none" stroke="currentColor" strokeWidth="1.8">
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M7.2 3.8h2.1l1.2 3-1.5 1a12.5 12.5 0 0 0 5.2 5.2l1-1.5 3 1.2v2.1c0 .7-.5 1.3-1.2 1.4A16.2 16.2 0 0 1 3.8 6c.1-.7.7-1.2 1.4-1.2Z"
      />
    </svg>
  );
}
