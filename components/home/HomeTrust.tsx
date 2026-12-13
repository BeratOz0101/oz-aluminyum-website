import { Reveal } from "@/components/motion/Reveal";
import { Container } from "@/components/ui/Container";
import {
  brandSystems,
  siteConfig,
  workSteps,
  yearsSinceFounding,
} from "@/lib/site";

export function HomeTrust() {
  const years = yearsSinceFounding();
  const stats = [
    { value: String(siteConfig.foundedYear), label: "Kuruluş yılı" },
    { value: String(years), label: "Yıldır bu işteyiz" },
    { value: "Marmara", label: "Hizmet bölgesi" },
  ] as const;

  return (
    <section className="border-t border-border bg-background">
      <Container className="py-14 sm:py-16 lg:py-20">
        <Reveal>
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-5">
              <p className="text-[0.65rem] font-semibold tracking-[0.28em] text-accent uppercase">
                Öz Alüminyum
              </p>
              <h2 className="font-display mt-4 text-3xl tracking-tight text-ink sm:text-4xl">
                {siteConfig.foundedYear}’dan beri aynı iş
              </h2>
              <div className="arch-rule mt-6 w-20" aria-hidden />
              <p className="mt-5 max-w-md text-sm leading-[1.8] text-muted sm:text-base">
                Kocaeli Derince’de alüminyum ve PVC doğrama üretiyoruz. Ölçüyü
                yerinde alır, sistemi netleştirir, üretim ve montajı biz
                tamamlarız. Kömmerling bayisiyiz ve 1. sınıf malzeme kullanırız.
              </p>
            </div>

            <dl className="grid grid-cols-3 gap-3 sm:gap-4 lg:col-span-7 lg:items-end">
              {stats.map((stat) => (
                <div key={stat.label} className="border-t border-border pt-4">
                  <dt className="text-[0.62rem] font-semibold tracking-[0.16em] text-metal-3 uppercase">
                    {stat.label}
                  </dt>
                  <dd className="font-display mt-2 text-2xl tracking-tight text-ink sm:text-3xl lg:text-4xl">
                    {stat.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </Reveal>

        <Reveal className="mt-12 sm:mt-14">
          <h3 className="text-[0.65rem] font-semibold tracking-[0.28em] text-accent uppercase">
            Nasıl ilerleriz
          </h3>
          <ol className="mt-5 grid gap-px bg-border sm:grid-cols-2 lg:grid-cols-4">
            {workSteps.map((step, index) => (
              <li key={step.title} className="bg-background px-4 py-5 sm:px-5 sm:py-6">
                <p className="font-display text-[0.68rem] font-semibold tracking-[0.2em] text-metal-3 uppercase">
                  {String(index + 1).padStart(2, "0")}
                </p>
                <p className="font-display mt-3 text-lg tracking-tight text-ink sm:text-xl">
                  {step.title}
                </p>
                <p className="mt-2 text-sm leading-[1.7] text-muted">{step.description}</p>
              </li>
            ))}
          </ol>
        </Reveal>

        <Reveal className="mt-12 sm:mt-14">
          <h3 className="text-[0.65rem] font-semibold tracking-[0.28em] text-accent uppercase">
            Kullandığımız markalar
          </h3>
          <ul className="mt-5 flex flex-wrap gap-2">
            {brandSystems.map((item) => (
              <li
                key={item.name}
                className="inline-flex items-center gap-2 border border-border bg-surface px-3 py-2 text-sm text-ink"
              >
                <span className="font-medium">{item.name}</span>
                {item.dealershipNote ? (
                  <span className="text-[0.62rem] font-semibold tracking-[0.14em] text-accent uppercase">
                    Bayi
                  </span>
                ) : null}
              </li>
            ))}
          </ul>
        </Reveal>
      </Container>
    </section>
  );
}
