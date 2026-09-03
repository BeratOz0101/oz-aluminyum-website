import Link from "next/link";
import { ProductImage } from "@/components/media/SiteImage";
import { Reveal } from "@/components/motion/Reveal";
import { Section } from "@/components/ui/Section";
import { productCategories } from "@/lib/site";

export function HomeProducts() {
  return (
    <Section
      tone="muted"
      eyebrow="Ürünler"
      title="Ürün ve hizmetlerimiz"
      description="Alüminyum ve PVC doğrama, cephe, bahçe sistemleri ve tamamlayıcı uygulamalar."
    >
      <div className="grid gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3 lg:gap-6">
        {productCategories.map((category, index) => {
          const number = String(index + 1).padStart(2, "0");

          return (
            <Reveal key={category.slug} delayMs={(index % 3) * 60}>
              <Link
                href={`/urunler#${category.slug}`}
                className="card-lift group flex min-w-0 flex-col border border-border bg-surface hover:border-metal-3 hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              >
                <div className="relative aspect-[16/10] overflow-hidden border-b border-border">
                  <ProductImage
                    src={category.image}
                    alt={`${category.title} görseli`}
                    className="absolute inset-0 size-full"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                </div>

                <div className="flex flex-1 flex-col px-4 py-5 sm:px-7 sm:py-7">
                  <div className="flex items-center justify-between gap-3 sm:gap-4">
                    <span className="font-display text-[0.7rem] font-semibold tracking-[0.28em] text-metal-3 uppercase">
                      {number}
                    </span>
                    <span
                      className="h-px min-w-0 flex-1 bg-border transition-colors duration-200 group-hover:bg-metal-2"
                      aria-hidden
                    />
                    <span className="shrink-0 text-[0.65rem] font-semibold tracking-[0.18em] text-muted uppercase">
                      Sistem
                    </span>
                  </div>

                  <h3 className="font-display mt-4 text-[1.25rem] leading-snug tracking-tight text-ink sm:mt-6 sm:text-2xl">
                    {category.title}
                  </h3>

                  <p className="mt-3 flex-1 text-sm leading-relaxed text-muted sm:mt-3.5 sm:text-[0.9375rem] sm:leading-[1.7]">
                    {category.description}
                  </p>

                  <div className="mt-6 flex items-center justify-between border-t border-border pt-4 sm:mt-8">
                    <span className="text-[0.72rem] font-semibold tracking-[0.14em] text-accent uppercase transition-colors duration-200 group-hover:text-accent-strong sm:text-[0.75rem] sm:tracking-[0.16em]">
                      İncele
                    </span>
                    <span
                      className="flex h-9 w-9 items-center justify-center border border-border text-sm text-metal-3 transition-[border-color,color,background-color] duration-200 group-hover:border-accent group-hover:bg-accent group-hover:text-white sm:h-8 sm:w-8"
                      aria-hidden
                    >
                      →
                    </span>
                  </div>
                </div>
              </Link>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}
