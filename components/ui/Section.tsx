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
  muted: "bg-surface-muted/70 text-foreground",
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
      className={`relative overflow-x-clip py-14 sm:py-20 lg:py-24 ${toneClasses[tone]} ${className}`}
    >
      <Container className={containerClassName}>
        {(eyebrow || title || description) && (
          <Reveal className="mb-8 max-w-2xl sm:mb-10 lg:mb-12">
            <header>
              {eyebrow ? (
                <p
                  className={`mb-3 text-[0.68rem] font-semibold tracking-[0.2em] uppercase sm:text-[0.7rem] sm:tracking-[0.22em] ${
                    tone === "ink" ? "text-metal-1" : "text-accent"
                  }`}
                >
                  {eyebrow}
                </p>
              ) : null}
              {title ? (
                <h2
                  className={`font-display text-[1.625rem] leading-[1.2] tracking-tight sm:text-3xl lg:text-4xl ${
                    tone === "ink" ? "text-white" : "text-ink"
                  }`}
                >
                  {title}
                </h2>
              ) : null}
              {description ? (
                <p
                  className={`mt-3 text-[0.975rem] leading-[1.7] sm:mt-4 sm:text-lg sm:leading-[1.8] ${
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
