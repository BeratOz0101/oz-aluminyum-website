import { Section } from "@/components/ui/Section";
import { whyChooseUs } from "@/lib/site";

export function HomeWhyUs() {
  return (
    <Section
      tone="ink"
      eyebrow="Neden biz"
      title="İş ortaklığı için nedenler"
      description="Çalışma anlayışımızı ve iş birliği yaklaşımımızı özetleyen temel başlıklar."
      className="relative overflow-hidden"
    >
      <div
        className="pointer-events-none absolute inset-y-0 right-0 hidden w-1/3 opacity-[0.07] lg:block"
        aria-hidden
      >
        <div
          className="h-full w-full"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(255,255,255,0.5) 1px, transparent 1px)",
            backgroundSize: "48px 100%",
          }}
        />
      </div>

      <div className="relative grid border border-white/12 sm:grid-cols-2">
        {whyChooseUs.map((item, index) => (
          <div
            key={item.title}
            className="min-w-0 border-b border-white/12 p-5 last:border-b-0 sm:border-b sm:p-8 sm:odd:border-r sm:[&:nth-child(n+3)]:border-b-0 lg:p-10"
          >
            <div className="mb-5 flex items-center gap-3 sm:mb-6 sm:gap-4">
              <span className="font-display text-[0.7rem] font-semibold tracking-[0.28em] text-metal-3 uppercase">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span className="h-px min-w-0 flex-1 bg-white/12" aria-hidden />
            </div>
            <h3 className="font-display text-lg tracking-tight text-white sm:text-xl md:text-[1.35rem]">
              {item.title}
            </h3>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-metal-1 sm:mt-4 sm:leading-[1.7]">
              {item.description}
            </p>
          </div>
        ))}
      </div>
    </Section>
  );
}
