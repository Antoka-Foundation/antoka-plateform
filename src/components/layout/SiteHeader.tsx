"use client";
import Link from "next/link";
import { useSelectedLayoutSegments } from "next/navigation";
import { useRef, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { paths } from "@/content/fr/offers";
import { Logo } from "@/components/brand/Logo";
import { primaryNav, headerCta, navCopy as c } from "@/content/fr/navigation";

export function SiteHeader() {
  // Le layout se trouve sous [locale], y compris lors du rendu statique.
  const path = "/" + useSelectedLayoutSegments().join("/");
  const home = path === "/";
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const links = primaryNav.map(({ href, label }) => (
    <Link
      key={href}
      href={href}
      aria-current={path === href ? "page" : undefined}
      className={`py-3 hover:text-navy-900 hover:underline underline-offset-[8px] ${path === href || path.startsWith(href + "/") ? "text-navy-900 decoration-gold-500 decoration-2 underline underline-offset-[8px]" : "text-slate-600"}`}
    >
      {label}
    </Link>
  ));
  const contextual = Object.values(paths).some(
    (href) => href === path && href !== paths.contact,
  );
  return (
    <header
      className={`sticky top-0 z-50 border-b ${home ? "bg-[#041122] border-white/15 text-white" : "bg-white border-slate-200"}`}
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
          <Logo
            variant={home ? "lockup" : "marine"}
            className="h-[14px] min-[350px]:h-[17px] min-[380px]:h-5 sm:h-[21px] xl:h-[22px]"
          />
        </Link>
        <nav
          aria-label={c.main}
          className={`hidden lg:flex gap-5 xl:gap-9 text-sm font-medium ${home ? "[&>a]:text-white [&>a:hover]:text-gold-400" : ""}`}
        >
          {links}
        </nav>
        <div className="flex items-center gap-1">
          <Link
            href={contextual ? "#demande" : headerCta.href}
            className={`flex whitespace-nowrap items-center gap-1 sm:gap-3 rounded-md font-medium text-[13px] sm:text-sm px-2 min-[350px]:px-3 sm:px-4 min-h-11 ${home ? "bg-[#dcba7f] text-navy-900 hover:bg-[#efd5aa]" : "bg-navy-900 hover:bg-navy-700 text-white"}`}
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
            className="lg:hidden grid place-items-center size-11 -mr-2"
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
            className="flex flex-col px-6 py-4 bg-white max-h-full overflow-auto divide-y divide-slate-200"
          >
            {links}
          </nav>
        </div>
      )}
    </header>
  );
}
