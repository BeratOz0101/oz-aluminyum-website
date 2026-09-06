import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { pageHeroImages, type PageHeroKey } from "@/lib/media";

type PageHeroProps = {
  eyebrow: string;
  title: string;
  description: string;
  heroImage?: PageHeroKey;
  /** Optional page index label e.g. 02 / 05 */
  indexLabel?: string;
};

export function PageHero({
  eyebrow,
  title,
  description,
  heroImage = "hakkimizda",
  indexLabel,
}: PageHeroProps) {
  const img = pageHeroImages[heroImage];

  return (
    <section className="page-hero relative isolate overflow-hidden text-white">
      <div className="page-hero__media absolute inset-0" aria-hidden>
        <Image
          src={img.src}
          alt={img.alt}
          fill
          priority
          sizes="100vw"
          className="page-hero__photo object-cover"
          style={{ objectPosition: img.objectPosition }}
        />
      </div>
      <div className="page-hero__overlay" aria-hidden />
      <div className="page-hero__grid" aria-hidden />

      <Container className="relative z-[2] py-20 sm:py-24 lg:py-28">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end lg:gap-12">
          <div className="max-w-3xl lg:col-span-8">
            <div className="mb-6 flex items-center gap-4">
              <span className="h-px w-10 bg-metal-1/60 sm:w-12" aria-hidden />
              <p className="text-[0.65rem] font-semibold tracking-[0.28em] text-metal-1 uppercase">
                {eyebrow}
              </p>
            </div>
            <h1 className="font-display text-[clamp(2.5rem,8vw,5rem)] leading-[0.95] tracking-[-0.035em] text-white">
              {title}
            </h1>
            <p className="mt-5 max-w-xl text-sm leading-[1.8] text-metal-1 sm:mt-6 sm:text-base sm:leading-[1.85]">
              {description}
            </p>
          </div>
          {indexLabel ? (
            <div className="hidden lg:col-span-4 lg:flex lg:justify-end">
              <p className="font-display text-[0.7rem] tracking-[0.28em] text-metal-2 uppercase">
                {indexLabel}
              </p>
            </div>
          ) : null}
        </div>
      </Container>
    </section>
  );
}
