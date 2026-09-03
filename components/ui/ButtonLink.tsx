import Link from "next/link";
import type { ReactNode } from "react";

type ButtonLinkProps = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary" | "ghost";
  className?: string;
};

const base =
  "btn-motion inline-flex min-h-12 touch-manipulation items-center justify-center px-5 text-[0.75rem] font-semibold tracking-[0.14em] uppercase focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 sm:min-h-12 sm:px-7 sm:text-[0.78rem] sm:tracking-[0.16em]";

const variants = {
  primary:
    "bg-accent text-white hover:bg-accent-strong focus-visible:outline-accent",
  secondary:
    "border border-border bg-surface text-ink hover:border-metal-3 hover:bg-surface-muted focus-visible:outline-ink",
  ghost:
    "border border-white/40 bg-transparent text-white hover:border-white hover:bg-white/10 focus-visible:outline-white",
} as const;

export function ButtonLink({
  href,
  children,
  variant = "primary",
  className = "",
}: ButtonLinkProps) {
  return (
    <Link
      href={href}
      className={`${base} ${variants[variant]} ${className}`.trim()}
    >
      {children}
    </Link>
  );
}
