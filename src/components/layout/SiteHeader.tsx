"use client";
import Link from "next/link";
import { useSelectedLayoutSegments } from "next/navigation";
import { useRef, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { paths } from "@/content/fr/offers";
import { Logo } from "@/components/brand/Logo";
import { primaryNav, headerCta, navCopy as c } from "@/content/fr/navigation";
import s from "./layout.module.css";

export function SiteHeader({ lost = false }: { lost?: boolean }) {
  // Le layout se trouve sous [locale], y compris lors du rendu statique.
  // `lost` : page 404 rendue hors de [locale], aucun onglet n’est actif.
  const segments = useSelectedLayoutSegments();
  const path = lost ? "" : "/" + segments.join("/");
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const links = primaryNav.map(({ href, label }) => (
    <Link
      key={href}
      href={href}
      aria-current={path === href ? "page" : undefined}
      data-active={path === href || path.startsWith(href + "/")}
    >
      {label}
    </Link>
  ));
  const contextual = Object.values(paths).some(
    (href) => href === path && href !== paths.contact,
  );
  return (
    <header
      className={s.header}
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
      <div className={s.bar}>
        <Link href="/" aria-label={c.home} className={s.logo}>
          <Logo />
        </Link>
        <nav aria-label={c.main} className={s.nav}>
          {links}
        </nav>
        <div className={s.tools}>
          <Link
            href={contextual ? "#demande" : headerCta.href}
            className={s.cta}
          >
            {headerCta.label}
            <ArrowUpRight size={17} aria-hidden />
          </Link>
          <button
            ref={toggle}
            type="button"
            aria-expanded={open}
            aria-controls={open ? "mobile-menu" : undefined}
            aria-label={open ? c.close : c.open}
            onClick={() => setOpen(!open)}
            className={s.toggle}
          >
            {open ? <X aria-hidden /> : <Menu aria-hidden />}
          </button>
        </div>
      </div>
      {open && (
        <div className={s.menu}>
          <nav aria-label={c.mobile} id="mobile-menu">
            {links}
          </nav>
        </div>
      )}
    </header>
  );
}
