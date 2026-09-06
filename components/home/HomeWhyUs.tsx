import { Reveal } from "@/components/motion/Reveal";
import { Container } from "@/components/ui/Container";
import { coreValues, whyChooseUs } from "@/lib/site";

export function HomeWhyUs() {
  return (
    <section className="relative overflow-hidden border-t border-border bg-background">
      <div className="arch-grid pointer-events-none absolute inset-0 opacity-50" aria-hidden />
      <Container className="relative py-16 sm:py-24 lg:py-28">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-5">
            <p className="text-[0.65rem] font-semibold tracking-[0.28em] text-accent uppercase">
              Neden Öz Alüminyum
            </p>
            <h2 className="font-display mt-4 text-3xl tracking-tight text-ink sm:text-4xl lg:text-5xl">
              İş ortaklığı için nedenler
            </h2>
            <div className="arch-rule mt-8 w-20" aria-hidden />
            <p className="mt-6 max-w-md text-sm leading-[1.8] text-muted sm:text-base">
              Çalışma anlayışımızı ve iş birliği yaklaşımımızı özetleyen temel
              başlıklar.
            </p>

            <ul className="mt-10 space-y-5">
              {whyChooseUs.map((item) => (
                <li key={item.title}>
                  <h3 className="font-display text-lg tracking-tight text-ink">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-[1.7] text-muted">
                    {item.description}
                  </p>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal className="lg:col-span-7" delayMs={80}>
            <ol className="border-y border-border">
              {coreValues.map((value, index) => (
                <li
                  key={value}
                  className="group flex items-baseline gap-5 border-b border-border py-5 last:border-b-0 sm:gap-8 sm:py-6"
                >
                  <span className="font-display w-10 shrink-0 text-[0.7rem] font-semibold tracking-[0.24em] text-metal-3 uppercase">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="font-display text-xl tracking-tight text-ink transition-colors group-hover:text-accent-strong sm:text-2xl lg:text-3xl">
                    {value}
                  </span>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
