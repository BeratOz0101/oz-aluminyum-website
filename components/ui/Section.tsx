import type { ReactNode } from "react";
import { Reveal } from "@/components/motion/Reveal";
import { Container } from "./Container";

type SectionProps = {
  children: ReactNode;
  id?: string;
  className?: string;
  containerClassName?: string;
  eyebrow?: string;
  title?: string;
  description?: string;
  tone?: "default" | "muted" | "ink";
};

const toneClasses = {
  default: "bg-background text-foreground",
  muted: "bg-surface-muted/60 text-foreground",
  ink: "bg-ink text-white",
} as const;

export function Section({
  children,
  id,
  className = "",
  containerClassName = "",
  eyebrow,
  title,
  description,
  tone = "default",
}: SectionProps) {
  return (
    <section
      id={id}
      className={`relative overflow-x-clip py-16 sm:py-24 lg:py-28 ${toneClasses[tone]} ${className}`}
    >
      <Container className={containerClassName}>
        {(eyebrow || title || description) && (
          <Reveal className="mb-10 max-w-3xl sm:mb-12 lg:mb-14">
            <header>
              {eyebrow ? (
                <p
                  className={`mb-3 text-[0.65rem] font-semibold tracking-[0.28em] uppercase ${
                    tone === "ink" ? "text-metal-1" : "text-accent"
                  }`}
                >
                  {eyebrow}
                </p>
              ) : null}
              {title ? (
                <h2
                  className={`font-display text-3xl leading-[1.1] tracking-tight sm:text-4xl lg:text-5xl ${
                    tone === "ink" ? "text-white" : "text-ink"
                  }`}
                >
                  {title}
                </h2>
              ) : null}
              {description ? (
                <p
                  className={`mt-4 max-w-2xl text-sm leading-[1.8] sm:text-base sm:leading-[1.85] ${
                    tone === "ink" ? "text-metal-1" : "text-muted"
                  }`}
                >
                  {description}
                </p>
              ) : null}
            </header>
          </Reveal>
        )}
        {children}
      </Container>
    </section>
  );
}
