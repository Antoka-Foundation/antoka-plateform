import Link from "next/link";
import { Logo } from "@/components/brand/Logo";
import { footerColumns, footerLegal } from "@/content/fr/footer";
import { navCopy } from "@/content/fr/navigation";
import { companyInfo } from "@/content/fr/about";
import { claims } from "@/config/claims";
import { company } from "@/config/company";
import { site } from "@/config/site";
import s from "./layout.module.css";

export function SiteFooter() {
  return (
    <footer className={s.footer}>
      <div className={s.footerInner}>
        <div className={s.footerGrid}>
          <div>
            <Link href="/" aria-label={navCopy.home} className={s.logo}>
              <Logo />
            </Link>
            <p className={s.tagline}>{company.tagline}</p>
            <address className={`${s.address} not-italic`}>
              {company.location}
              <br />
              <a href={`mailto:${site.contactEmail}`}>{site.contactEmail}</a>
            </address>
          </div>
          {footerColumns.map((col) => (
            <nav key={col.title} aria-label={col.title}>
              <h2>{col.title}</h2>
              <ul>
                {col.links.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href}>{link.label}</Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
        <div className={s.legal}>
          <p>
            © 2026 Antoka.{" "}
            {claims.companyRegistered
              ? companyInfo.registered
              : companyInfo.notRegistered}
          </p>
          <ul>
            {footerLegal.map((link) => (
              <li key={link.href}>
                <Link href={link.href}>{link.label}</Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
