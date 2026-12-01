"use client";

import Image from "next/image";
import Link from "next/link";
import { EXPERIENCE_COPY } from "@/lib/experience/config";
import { heroBackground } from "@/lib/media";
import { getWhatsAppUrl, siteConfig } from "@/lib/site";

type ExperienceFallbackProps = {
  variant: "unsupported" | "error" | "mobile";
  message?: string;
  onRetry?: () => void;
  retryLabel?: string;
};

export function ExperienceFallback({
  variant,
  message,
  onRetry,
  retryLabel,
}: ExperienceFallbackProps) {
  const isError = variant === "error";
  const eyebrow =
    variant === "mobile"
      ? EXPERIENCE_COPY.mobileFallbackTitle
      : isError
        ? "Mimari deneyim"
        : EXPERIENCE_COPY.mobileFallbackTitle;

  const body =
    message ||
    (isError
      ? EXPERIENCE_COPY.loadError
      : variant === "mobile"
        ? EXPERIENCE_COPY.mobileFallbackBody
        : EXPERIENCE_COPY.unsupported);

  return (
    <div className="relative flex h-full min-h-[100svh] w-full items-end overflow-hidden bg-ink text-white">
      <Image
        src={heroBackground.src}
        alt=""
        fill
        priority
        sizes="100vw"
        quality={85}
        className="object-cover"
        style={{ objectPosition: heroBackground.objectPosition }}
      />
      <div
        className="absolute inset-0 bg-gradient-to-r from-ink/75 via-ink/45 to-ink/20"
        aria-hidden
      />
      <div className="relative z-10 w-full max-w-xl px-5 pb-16 pt-28 sm:px-8 lg:px-12">
        <p className="text-[0.65rem] font-semibold tracking-[0.28em] text-metal-1 uppercase">
          {eyebrow}
        </p>
        <h1 className="font-display mt-3 text-[clamp(2.2rem,7vw,4.5rem)] leading-[0.95] tracking-[-0.03em] text-white">
          {siteConfig.name}
        </h1>
        <p className="mt-4 text-sm leading-[1.75] text-metal-1 sm:text-[0.975rem]">
          {EXPERIENCE_COPY.showroomIntro}
        </p>
        <p className="mt-3 text-sm leading-[1.75] text-metal-2 sm:text-[0.95rem]">
          {body}
        </p>
        <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
          <a
            href={getWhatsAppUrl(
              "Merhaba, Öz Alüminyum’dan teklif almak istiyorum.",
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center justify-center bg-[#e8e6e1] px-5 text-[0.7rem] font-semibold tracking-[0.16em] text-ink uppercase hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            Teklif alın
          </a>
          <Link
            href="/projeler"
            className="inline-flex min-h-11 items-center justify-center border border-white/35 px-5 text-[0.7rem] font-semibold tracking-[0.16em] text-white uppercase hover:border-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            Gerçek projeler
          </Link>
          {onRetry ? (
            <button
              type="button"
              onClick={onRetry}
              className="inline-flex min-h-11 items-center justify-center border border-white/35 px-5 text-[0.7rem] font-semibold tracking-[0.16em] text-white uppercase hover:border-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              {retryLabel || EXPERIENCE_COPY.retry3d}
            </button>
          ) : null}
        </div>
      </div>
    </div>
  );
}
