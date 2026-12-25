"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { primaryNav, headerCta, navCopy as c } from "@/content/fr/navigation";

export function SiteHeader() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const links = primaryNav.map(({ href, label }) => (
    <Link
      key={href}
      href={href}
      aria-current={path === href ? "page" : undefined}
      className={`py-3 hover:text-gold-400 ${path === href || path.startsWith(href + "/") ? "text-gold-400 decoration-2 underline underline-offset-[10px]" : "text-mist-100"}`}
    >
      {label}
    </Link>
  ));
  const contextual =
    /^\/(evidence-operator|signe)(\/|$)/.test(path) &&
    !/(dossier-exemple|tarifs|verifier)$/.test(path);
  return (
    <header
      className="sticky top-0 z-50 bg-navy-900/95 backdrop-blur-xl border-b border-white/10"
      onClick={(e) => {
        if ((e.target as Element).closest("a")) setOpen(false);
      }}
      onBlur={(e) => {
        if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget))
          setOpen(false);
      }}
      onKeyDown={(e) => {
        if (open && e.key === "Escape") {
          setOpen(false);
          toggle.current?.focus();
        }
      }}
    >
      <div className="mx-auto flex max-w-[1312px] items-center justify-between px-5 md:px-8 lg:px-12 h-16 lg:h-[76px]">
        <Link href="/" aria-label={c.home}>
          <Logo className="h-[14px] min-[350px]:h-[17px] min-[380px]:h-5 sm:h-6 xl:h-6" />
        </Link>
        <nav
          aria-label={c.main}
          className="hidden lg:flex gap-5 xl:gap-9 text-sm font-medium"
        >
          {links}
        </nav>
        <div className="flex items-center gap-1">
          <Link
            href={contextual ? "#demande" : headerCta.href}
            className="flex whitespace-nowrap items-center gap-1 sm:gap-3 rounded-full bg-gold-400 hover:bg-gold-300 text-navy-900 font-semibold text-[13px] sm:text-sm px-2 min-[350px]:px-3 sm:px-5 min-h-11"
          >
            {headerCta.label}
            <ArrowUpRight
              className="hidden min-[350px]:block"
              size={17}
              aria-hidden
            />
          </Link>
          <button
            ref={toggle}
            type="button"
            aria-expanded={open}
            aria-controls={open ? "mobile-menu" : undefined}
            aria-label={open ? c.close : c.open}
            onClick={() => setOpen(!open)}
            className="lg:hidden grid place-items-center size-11 -mr-2 text-white"
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>
      {open && (
        <div
          className="absolute inset-x-0 top-full h-[calc(100dvh-65px)] lg:hidden bg-black/40"
          onClick={() => setOpen(false)}
        >
          <nav
            aria-label={c.mobile}
            id="mobile-menu"
            className="flex flex-col px-6 py-4 bg-navy-900 max-h-full overflow-auto divide-y divide-white/15"
          >
            {links}
          </nav>
        </div>
      )}
    </header>
  );
}
