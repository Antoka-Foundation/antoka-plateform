import Link from "next/link";
import { Logo } from "@/components/brand/Logo";
import { footerColumns, footerLegal } from "@/content/fr/footer";
import { company } from "@/config/company";
import { site } from "@/config/site";

export function SiteFooter() {
  return (
    <footer className="border-t border-navy-700 bg-navy-950">
      <div className="mx-auto w-full max-w-[1240px] px-5 py-16 md:px-8 lg:px-12">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1fr]">
          <div className="flex flex-col gap-4">
            <Link
              href="/"
              aria-label="Antoka — accueil"
              className="text-gold-500"
            >
              <Logo variant="lockup" className="h-8" />
            </Link>
            <p className="max-w-[30ch] text-sm text-mist-400">
              {company.tagline}
            </p>
            <p className="font-mono text-xs text-mist-500">
              Née à Madagascar · {company.location}
            </p>
            <a
              href={`mailto:${site.contactEmail}`}
              className="text-sm text-gold-400 hover:underline"
            >
              {site.contactEmail}
            </a>
          </div>

          {footerColumns.map((col) => (
            <nav key={col.title} aria-label={col.title}>
              <h2 className="font-mono text-xs uppercase tracking-[0.14em] text-mist-500">
                {col.title}
              </h2>
              <ul className="mt-4 flex flex-col gap-3">
                {col.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-mist-300 hover:text-gold-400"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-navy-700 pt-6 text-xs text-mist-500 md:flex-row md:items-center md:justify-between">
          <p>© 2026 Antoka. Tous droits réservés.</p>
          <ul className="flex flex-wrap items-center gap-x-5 gap-y-2">
            {footerLegal.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="hover:text-mist-300">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="flex items-center gap-2 font-mono">
            <span className="text-gold-400">FR</span>
            <span aria-disabled className="cursor-not-allowed opacity-50">
              MG
            </span>
            <span aria-disabled className="cursor-not-allowed opacity-50">
              EN
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
