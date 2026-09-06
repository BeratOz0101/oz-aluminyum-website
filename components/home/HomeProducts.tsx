import Link from "next/link";
import { ProductImage } from "@/components/media/SiteImage";
import { Reveal } from "@/components/motion/Reveal";
import { Container } from "@/components/ui/Container";
import { productCategories } from "@/lib/site";

export function HomeProducts() {
  return (
    <section className="border-t border-border bg-surface-muted/40">
      <Container className="py-16 sm:py-24 lg:py-28">
        <Reveal>
          <div className="mb-12 flex flex-col gap-6 border-b border-border pb-10 sm:mb-14 sm:flex-row sm:items-end sm:justify-between lg:mb-16">
            <div className="max-w-2xl">
              <p className="text-[0.65rem] font-semibold tracking-[0.28em] text-accent uppercase">
                Sistem kataloğu
              </p>
              <h2 className="font-display mt-4 text-3xl tracking-tight text-ink sm:text-4xl lg:text-5xl">
                Ürün ve hizmetlerimiz
              </h2>
              <p className="mt-4 max-w-xl text-sm leading-[1.75] text-muted sm:text-base">
                Alüminyum ve PVC doğrama, cephe, bahçe sistemleri ve tamamlayıcı
                uygulamalar.
              </p>
            </div>
            <Link
              href="/urunler"
              className="inline-flex min-h-11 items-center gap-3 text-[0.72rem] font-semibold tracking-[0.16em] text-accent uppercase transition-colors hover:text-accent-strong"
            >
              Tüm katalog
              <span className="flex h-8 w-8 items-center justify-center border border-border text-sm" aria-hidden>
                →
              </span>
            </Link>
          </div>
        </Reveal>

        <div className="space-y-0 divide-y divide-border border-y border-border">
          {productCategories.map((category, index) => {
            const number = String(index + 1).padStart(2, "0");
            const reverse = index % 2 === 1;

            return (
              <Reveal key={category.slug} delayMs={(index % 3) * 40}>
                <Link
                  href={`/urunler#${category.slug}`}
                  className={`group grid min-w-0 gap-0 lg:grid-cols-12 ${
                    reverse ? "lg:[&>*:first-child]:order-2" : ""
                  }`}
                >
                  <div
                    className={`flex flex-col justify-center px-0 py-8 sm:py-10 lg:col-span-5 lg:py-12 ${
                      reverse ? "lg:pl-10" : "lg:pr-10"
                    }`}
                  >
                    <div className="flex items-center gap-4">
                      <span className="font-display text-[0.7rem] font-semibold tracking-[0.28em] text-metal-3 uppercase">
                        {number}
                      </span>
                      <span className="h-px min-w-0 flex-1 bg-border" aria-hidden />
                    </div>
                    <h3 className="font-display mt-5 text-2xl tracking-tight text-ink transition-colors group-hover:text-accent-strong sm:text-3xl">
                      {category.title}
                    </h3>
                    <p className="mt-3 max-w-md text-sm leading-[1.75] text-muted sm:text-[0.975rem]">
                      {category.description}
                    </p>
                    <p className="mt-6 text-[0.68rem] font-semibold tracking-[0.18em] text-accent uppercase">
                      İncele
                    </p>
                  </div>

                  <div className="relative aspect-[16/10] overflow-hidden lg:col-span-7 lg:aspect-auto lg:min-h-[18rem]">
                    <ProductImage
                      src={category.image}
                      alt={`${category.title} görseli`}
                      className="media-zoom absolute inset-0 size-full"
                      sizes="(max-width: 1024px) 100vw, 58vw"
                    />
                  </div>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
