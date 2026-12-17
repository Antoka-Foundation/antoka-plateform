"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, ScanLine, Globe2, Menu, X } from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { primaryNav, headerCta, navCopy } from "@/content/fr/navigation";
import { isNavGroup } from "@/content/schema";
import { buttonStyles } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = React.useState(false);
  const [open, setOpen] = React.useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const navRef = React.useRef<HTMLElement>(null);

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  React.useEffect(() => {
    if (!open && !mobileOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        navRef.current
          ?.querySelector<HTMLButtonElement>('button[aria-expanded="true"]')
          ?.focus();
        setOpen(null);
        setMobileOpen(false);
      }
    };
    const onPointer = (event: PointerEvent) => {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setOpen(null);
      }
    };
    const close = () => {
      setMobileOpen(false);
      setOpen(null);
    };
    window.addEventListener("popstate", close);
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      window.removeEventListener("popstate", close);
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [open, mobileOpen]);

  React.useEffect(() => {
    if (!mobileOpen) return;
    const desktop = window.matchMedia("(min-width: 72.5rem)");
    const closeMenu = () => setMobileOpen(false);
    desktop.addEventListener("change", closeMenu);
    document.body.style.overflow = "hidden";
    return () => {
      desktop.removeEventListener("change", closeMenu);
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const solid = scrolled || mobileOpen;

  return (
    <header
      ref={navRef}
      onClick={(e) => {
        if ((e.target as HTMLElement).closest("a")) {
          setMobileOpen(false);
          setOpen(null);
        }
      }}
      onBlur={(e) => {
        if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) {
          setMobileOpen(false);
          setOpen(null);
        }
      }}
      className={cn(
        "sticky top-0 z-50 w-full transition-colors duration-150 ease-[var(--ease-out-quart)]",
        solid
          ? "bg-navy-900 border-b border-gold-500/15 shadow-[0_10px_30px_-16px_rgba(0,0,0,0.7)]"
          : "border-b border-white/10 bg-navy-900",
      )}
    >
      <div className="mx-auto flex h-16 w-full max-w-[1312px] items-center justify-between px-5 md:px-8 min-[72.5rem]:h-[72px] min-[72.5rem]:px-12">
        <Link
          href="/"
          aria-label="Antoka — accueil"
          className="text-gold-400 transition-opacity hover:opacity-80"
        >
          <Logo variant="mark" className="h-8 min-[390px]:hidden" />
          <Logo
            variant="lockup"
            className="hidden h-6 min-[390px]:block sm:h-7"
          />
        </Link>

        {/* Navigation bureau */}
        <nav
          aria-label="Navigation principale"
          className="hidden min-[72.5rem]:block"
        >
          <ul className="flex items-center gap-1">
            {primaryNav.map((item) =>
              isNavGroup(item) ? (
                <li
                  key={item.label}
                  className="relative"
                  onMouseEnter={() => setOpen(item.label)}
                  onMouseLeave={() =>
                    setOpen((o) => (o === item.label ? null : o))
                  }
                >
                  <button
                    type="button"
                    aria-expanded={open === item.label}

                    onClick={() => setOpen(item.label)}
                    className="inline-flex items-center gap-1 rounded-[var(--radius-sm)] px-3 py-2 text-sm font-medium text-mist-300 hover:text-mist-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-400"
                  >
                    {item.label}
                    <ChevronDown
                      aria-hidden
                      className={cn(
                        "size-4 transition-transform",
                        open === item.label && "rotate-180",
                      )}
                    />
                  </button>
                  {open === item.label && (
                    <div className="absolute left-1/2 top-full w-[560px] -translate-x-1/2 pt-3">
                      <div className="grid grid-cols-[1fr_220px] gap-4 rounded-[var(--radius-lg)] border border-navy-700 bg-navy-850 p-4 shadow-[var(--shadow-card)]">
                        <ul className="flex flex-col">
                          {item.items.map((link) => (
                            <li key={link.href}>
                              <Link
                                href={link.href}
                                onClick={() => setOpen(null)}
                                className="flex flex-col rounded-[var(--radius-sm)] px-3 py-2.5 hover:bg-navy-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-400"
                              >
                                <span className="text-sm font-medium text-mist-100">
                                  {link.label}
                                </span>
                                {link.description && (
                                  <span className="text-xs text-mist-400">
                                    {link.description}
                                  </span>
                                )}
                              </Link>
                            </li>
                          ))}
                        </ul>
                        {item.cta && (
                          <div className="flex flex-col justify-between gap-3 rounded-[var(--radius-md)] border border-gold-500/20 bg-navy-900 p-4">
                            <p className="text-xs text-mist-400">
                              {navCopy.prompt}
                            </p>
                            <Link
                              href={item.cta.href}
                              onClick={() => setOpen(null)}
                              className={buttonStyles({
                                variant: "primary",
                                size: "md",
                                tone: "night",
                              })}
                            >
                              {item.cta.label}
                            </Link>
                          </div>
                        )}
                      </div>
                    </div>
                  )}
                </li>
              ) : (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={cn(
                      "rounded-[var(--radius-sm)] px-3 py-2 text-sm font-medium hover:text-mist-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-400",
                      pathname.startsWith(item.href)
                        ? "text-gold-400 underline decoration-gold-500 decoration-2 underline-offset-8"
                        : "text-mist-300",
                    )}
                  >
                    {item.label}
                  </Link>
                </li>
              ),
            )}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <span className="hidden sm:flex items-center gap-2 mr-4 text-sm">
            <Globe2 aria-hidden size={16} />
            {navCopy.locale}
          </span>
          <Link
            aria-label={headerCta.label}
            href={headerCta.href}
            className={cn(
              "inline-flex items-center gap-1.5 min-h-11 rounded-lg border border-gold-500/60 px-2 sm:px-3 text-sm font-medium text-gold-400 hover:bg-gold-500/10",
            )}
          >
            <ScanLine size={18} aria-hidden />
            <span className="hidden sm:inline">{headerCta.label}</span>
            <span className="sm:hidden">{navCopy.short}</span>
            <span className="text-[10px] text-mist-300">{navCopy.demo}</span>
          </Link>
          <button
            type="button"
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
            aria-label={mobileOpen ? "Fermer le menu" : "Ouvrir le menu"}
            onClick={() => setMobileOpen((v) => !v)}
            className="inline-flex size-11 items-center justify-center rounded-[var(--radius-sm)] text-mist-100 hover:bg-navy-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-400 min-[72.5rem]:hidden"
          >
            {mobileOpen ? (
              <X aria-hidden className="size-6" />
            ) : (
              <Menu aria-hidden className="size-6" />
            )}
          </button>
        </div>
      </div>

      {/* Menu mobile plein écran */}
      {mobileOpen && (
        <div
          id="mobile-menu"
          className="absolute inset-x-0 top-full h-[calc(100dvh-65px)] z-40 flex flex-col overflow-y-auto bg-navy-950 min-[72.5rem]:hidden"
        >
          <nav aria-label="Navigation mobile" className="flex-1 px-5 py-6">
            <ul className="flex flex-col gap-1">
              {primaryNav.map((item) =>
                isNavGroup(item) ? (
                  <li key={item.label} className="py-2">
                    <p className="px-2 font-mono text-xs uppercase tracking-[0.14em] text-mist-500">
                      {item.label}
                    </p>
                    <ul className="mt-2 flex flex-col">
                      {item.items.map((link) => (
                        <li key={link.href}>
                          <Link
                            href={link.href}
                            onClick={() => setMobileOpen(false)}
                            className="block rounded-[var(--radius-sm)] px-2 py-3 text-lg text-mist-100 hover:bg-navy-850"
                          >
                            {link.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </li>
                ) : (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className="block rounded-[var(--radius-sm)] px-2 py-3 text-lg text-mist-100 hover:bg-navy-850"
                    >
                      {item.label}
                    </Link>
                  </li>
                ),
              )}
            </ul>
          </nav>
          <div className="sticky bottom-0 border-t border-navy-700 bg-navy-950/95 px-5 py-4 [padding-bottom:calc(1rem+env(safe-area-inset-bottom))]">
            <Link
              href={headerCta.href}
              onClick={() => setMobileOpen(false)}
              className={cn(
                buttonStyles({ variant: "primary", size: "lg", tone: "night" }),
                "w-full",
              )}
            >
              {headerCta.label}
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
