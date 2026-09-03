import type { Metadata } from "next";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Container";

export const metadata: Metadata = {
  title: "Sayfa bulunamadı",
  robots: {
    index: false,
    follow: true,
  },
};

export default function NotFound() {
  return (
    <section className="flex flex-1 items-center py-20 sm:py-24">
      <Container className="text-center">
        <p className="text-[0.7rem] font-semibold tracking-[0.22em] text-accent uppercase">
          404
        </p>
        <h1 className="font-display mt-3 text-3xl tracking-tight text-ink sm:text-4xl">
          Sayfa bulunamadı
        </h1>
        <p className="mx-auto mt-4 max-w-md text-base leading-[1.75] text-muted">
          Aradığınız sayfa mevcut değil veya taşınmış olabilir.
        </p>
        <div className="mt-8 flex justify-center">
          <ButtonLink href="/" variant="primary">
            Ana sayfaya dön
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}
