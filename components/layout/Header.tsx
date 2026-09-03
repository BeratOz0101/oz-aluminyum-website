"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState, type MouseEvent } from "react";
import { scrollHomeToTop } from "@/components/navigation/ScrollToTop";
import { brand } from "@/lib/media";
import { navLinks, siteConfig } from "@/lib/site";

const LOGO_SRC = brand.lockupHeader.src;
const LOGO_WIDTH = brand.lockupHeader.width;
const LOGO_HEIGHT = brand.lockupHeader.height;

function isActivePath(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href;
}

const focusRing =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink";

type MobileNavProps = {
  open: boolean;
  onClose: () => void;
  pathname: string;
  onHomeNav: (event: MouseEvent<HTMLAnchorElement>) => void;
};

export function MobileNav({
  open,
  onClose,
  pathname,
  onHomeNav,
}: MobileNavProps) {
  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  return (
    <div
      className={`fixed inset-0 z-50 lg:hidden ${open ? "pointer-events-auto" : "pointer-events-none"}`}
      aria-hidden={!open}
    >
      <button
        type="button"
        className={`absolute inset-0 bg-ink/45 transition-opacity duration-300 ${
          open ? "opacity-100" : "opacity-0"
        }`}
        aria-label="Menüyü kapat"
        onClick={onClose}
      />
      <nav
        className={`absolute top-0 right-0 flex h-full w-[min(100%,22rem)] max-w-[100vw] flex-col border-l border-border bg-surface pt-[env(safe-area-inset-top)] pb-[env(safe-area-inset-bottom)] transition-transform duration-300 ease-out ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
        aria-label="Mobil menü"
      >
        <div className="flex items-center justify-between gap-3 border-b border-border px-4 py-3.5 sm:px-5 sm:py-4">
          <Link
            href="/"
            onClick={(event) => {
              onHomeNav(event);
              onClose();
            }}
            className={`inline-flex min-w-0 items-center ${focusRing}`}
            aria-label={`${siteConfig.name} ana sayfa`}
          >
            <Image
              src={LOGO_SRC}
              alt=""
              width={LOGO_WIDTH}
              height={LOGO_HEIGHT}
              className="h-9 w-auto max-w-[min(100%,16rem)] object-contain object-left sm:h-10"
              sizes="256px"
            />
          </Link>
          <button
            type="button"
            onClick={onClose}
            className={`flex h-11 w-11 shrink-0 touch-manipulation items-center justify-center border border-border text-ink transition-colors hover:bg-surface-muted ${focusRing}`}
            aria-label="Menüyü kapat"
          >
            <span aria-hidden className="text-xl leading-none">
              ×
            </span>
          </button>
        </div>
        <ul className="flex flex-1 flex-col gap-1 overflow-y-auto overscroll-contain px-3 py-3 sm:py-4">
          {navLinks.map((link) => {
            const active = isActivePath(pathname, link.href);
            const isHome = link.href === "/";
            return (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={(event) => {
                    if (isHome) onHomeNav(event);
                    onClose();
                  }}
                  aria-current={active ? "page" : undefined}
                  className={`block min-h-12 touch-manipulation px-3 py-3.5 text-base font-medium transition-colors hover:bg-surface-muted ${focusRing} ${
                    active ? "bg-surface-muted text-ink" : "text-ink"
                  }`}
                >
                  {link.label}
                </Link>
              </li>
            );
          })}
        </ul>
        <div className="border-t border-border px-4 py-4 sm:px-5">
          <Link
            href="/iletisim"
            onClick={onClose}
            className="btn-motion flex min-h-12 w-full touch-manipulation items-center justify-center bg-accent px-4 text-[0.75rem] font-semibold tracking-[0.14em] text-white uppercase hover:bg-accent-strong focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent sm:text-[0.78rem] sm:tracking-[0.16em]"
          >
            İletişime geçin
          </Link>
        </div>
      </nav>
    </div>
  );
}

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [navPath, setNavPath] = useState(pathname);

  if (pathname !== navPath) {
    setNavPath(pathname);
    setOpen(false);
  }

  const onHomeNav = (event: MouseEvent<HTMLAnchorElement>) => {
    if (pathname !== "/") return;
    event.preventDefault();
    scrollHomeToTop(true);
  };

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-border/80 bg-surface/95 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:h-[4.5rem] sm:gap-4 sm:px-6 lg:px-8">
          <Link
            href="/"
            onClick={onHomeNav}
            className={`inline-flex shrink-0 items-center ${focusRing}`}
            aria-label={`${siteConfig.name} ana sayfa`}
          >
            <Image
              src={LOGO_SRC}
              alt={siteConfig.name}
              width={LOGO_WIDTH}
              height={LOGO_HEIGHT}
              priority
              className="h-10 w-auto max-w-[min(100%,17rem)] object-contain object-left sm:h-11 sm:max-w-[19rem] lg:h-12 lg:max-w-[21rem]"
              sizes="(max-width: 640px) 272px, (max-width: 1024px) 304px, 336px"
            />
          </Link>

          <nav
            className="hidden items-center gap-0.5 xl:gap-1 lg:flex"
            aria-label="Ana menü"
          >
            {navLinks.map((link) => {
              const active = isActivePath(pathname, link.href);
              const isContactCta = link.href === "/iletisim";
              const isHome = link.href === "/";

              if (isContactCta) {
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    aria-current={active ? "page" : undefined}
                    className={`btn-motion ml-2 touch-manipulation px-3.5 py-2.5 text-sm font-semibold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 xl:ml-3 xl:px-4 ${
                      active
                        ? "bg-accent text-white hover:bg-accent-strong focus-visible:outline-accent"
                        : "border border-border bg-surface text-ink hover:bg-surface-muted focus-visible:outline-ink"
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              }

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={isHome ? onHomeNav : undefined}
                  aria-current={active ? "page" : undefined}
                  className={`touch-manipulation px-2.5 py-2 text-sm font-medium transition-colors hover:text-ink xl:px-3 ${focusRing} ${
                    active ? "text-ink" : "text-muted"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          <button
            type="button"
            className={`flex h-11 w-11 shrink-0 touch-manipulation items-center justify-center border border-border text-ink transition-colors hover:bg-surface-muted lg:hidden ${focusRing}`}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label="Menüyü aç"
            onClick={() => setOpen(true)}
          >
            <span className="flex flex-col gap-1.5" aria-hidden>
              <span className="block h-px w-5 bg-current" />
              <span className="block h-px w-5 bg-current" />
              <span className="block h-px w-3.5 bg-current" />
            </span>
          </button>
        </div>
      </header>
      <div id="mobile-nav">
        <MobileNav
          open={open}
          onClose={() => setOpen(false)}
          pathname={pathname}
          onHomeNav={onHomeNav}
        />
      </div>
    </>
  );
}
