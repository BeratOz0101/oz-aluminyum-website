import { Reveal } from "@/components/motion/Reveal";
import { Container } from "@/components/ui/Container";

const steps = [
  {
    n: "01",
    title: "Alüminyum",
    text: "Dayanıklı profil ve sistem çözümlerinin temel malzemesi.",
  },
  {
    n: "02",
    title: "Doğrama",
    text: "Pencere ve kapı uygulamalarında ölçüye göre üretilen çözümler.",
  },
  {
    n: "03",
    title: "Cephe",
    text: "Yapının dış görünümünü tanımlayan alüminyum cephe uygulamaları.",
  },
  {
    n: "04",
    title: "Mimari",
    text: "Malzeme, işçilik ve doğru uygulamanın bir araya geldiği bütün.",
  },
] as const;

export function HomeMaterial() {
  return (
    <section className="relative overflow-hidden border-t border-border bg-background">
      <div className="arch-grid pointer-events-none absolute inset-0 opacity-60" aria-hidden />
      <Container className="relative py-16 sm:py-24 lg:py-28">
        <Reveal>
          <div className="grid gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-5">
              <p className="text-[0.65rem] font-semibold tracking-[0.28em] text-accent uppercase">
                Malzemeden mimariye
              </p>
              <h2 className="font-display mt-4 text-3xl tracking-tight text-ink sm:text-4xl lg:text-5xl">
                Alüminyum sistemler mimariye dönüşür
              </h2>
              <div className="arch-rule mt-8 w-24" aria-hidden />
              <p className="mt-6 max-w-md text-sm leading-[1.8] text-muted sm:text-base">
                Profil, doğrama ve cephe uygulamaları; kullanım alanına uygun
                planlama ve özenli işçilikle yapıya entegre edilir.
              </p>
            </div>

            <div className="lg:col-span-7">
              <ul className="divide-y divide-border border-y border-border">
                {steps.map((step, index) => (
                  <Reveal key={step.n} delayMs={index * 70}>
                    <li className="grid gap-3 py-7 sm:grid-cols-12 sm:items-baseline sm:gap-6 sm:py-8">
                      <p className="font-display text-[0.7rem] font-semibold tracking-[0.24em] text-metal-3 uppercase sm:col-span-2">
                        {step.n}
                      </p>
                      <div className="sm:col-span-10">
                        <h3 className="font-display text-2xl tracking-tight text-ink sm:text-3xl">
                          {step.title}
                        </h3>
                        <p className="mt-2 max-w-xl text-sm leading-[1.75] text-muted sm:text-[0.975rem]">
                          {step.text}
                        </p>
                      </div>
                    </li>
                  </Reveal>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
