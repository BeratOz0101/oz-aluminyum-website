import Link from "next/link";
import { ProductImage } from "@/components/media/SiteImage";
import { Reveal } from "@/components/motion/Reveal";
import { Container } from "@/components/ui/Container";
import { productCategories } from "@/lib/site";

export function HomeProducts() {
  return (
    <section className="border-t border-border bg-surface-muted/40">
      <Container className="py-14 sm:py-16 lg:py-20">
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

        <ul className="grid gap-px border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
          {productCategories.map((category, index) => {
            const number = String(index + 1).padStart(2, "0");
            const fillsRow =
              productCategories.length % 3 === 1 &&
              index === productCategories.length - 1;

            return (
              <li
                key={category.slug}
                className={`min-w-0 bg-background ${fillsRow ? "lg:col-span-3" : ""}`}
              >
                <Reveal delayMs={(index % 3) * 40}>
                  <Link
                    href={`/urunler#${category.slug}`}
                    className={`group block ${fillsRow ? "lg:grid lg:grid-cols-12" : ""}`}
                  >
                    <div
                      className={`relative aspect-[16/10] overflow-hidden ${
                        fillsRow ? "lg:col-span-7 lg:aspect-auto lg:min-h-72" : ""
                      }`}
                    >
                      <ProductImage
                        src={category.image}
                        alt={`${category.title} görseli`}
                        className="media-zoom absolute inset-0 size-full"
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 58vw"
                      />
                    </div>
                    <div
                      className={`px-4 py-5 sm:px-5 sm:py-6 ${
                        fillsRow
                          ? "lg:col-span-5 lg:flex lg:flex-col lg:justify-center lg:px-10 lg:py-10"
                          : ""
                      }`}
                    >
                      <p className="font-display text-[0.65rem] font-semibold tracking-[0.22em] text-metal-3 uppercase">
                        {number}
                      </p>
                      <h3 className="font-display mt-2 text-xl tracking-tight text-ink transition-colors group-hover:text-accent-strong sm:text-2xl">
                        {category.title}
                      </h3>
                      <p className="mt-2 text-sm leading-[1.65] text-muted">
                        {category.description}
                      </p>
                    </div>
                  </Link>
                </Reveal>
              </li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}
