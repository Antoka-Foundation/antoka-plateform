import Link from "next/link";
import { eHero } from "@/content/fr/evidence-operator";
import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import { StatusList } from "@/components/ui/StatusList";
import { PageBanner } from "@/components/layout/PageBanner";
import s from "@/components/landing/editorial.module.css";
import { buildMetadata } from "@/lib/seo";
import { claims } from "@/config/claims";
import {
  trustMeta,
  trustHero,
  engagements,
  notIs,
  dataProtection,
  legalRefs,
  security,
} from "@/content/fr/trust";

export function generateMetadata(): Metadata {
  return buildMetadata({
    title: trustMeta.title,
    description: trustMeta.description,
    path: "/confiance",
  });
}

export default function TrustPage() {
  return (
    <div className={s.page}>
      <PageBanner
        crumb={trustHero.crumb}
        title={trustHero.title}
        lead={trustHero.lead}
      />
      <section className={s.split}>
        <div className={s.sticky}>
          <h2>{engagements.title}</h2>
        </div>
        <ol className={s.thread}>
          {engagements.items.map((item) => (
            <li key={item.title}>
              <h3>{item.title}</h3>
              <p>{item.body}</p>
            </li>
          ))}
        </ol>
      </section>
      <div className={s.mist}>
        <section className={s.wrap}>
          <h2>{trustHero.statuses}</h2>
          <StatusList />
          <Link className={s.textLink} href={eHero.secondary.href}>
            {eHero.secondary.label}
            <ArrowRight aria-hidden />
          </Link>
        </section>
      </div>
      <section className={s.wrap}>
        <h2>{notIs.title}</h2>
        <ul
          className={s.columns}
          style={{ "--cols": 4 } as React.CSSProperties}
        >
          {notIs.items.map((item) => (
            <li key={item.title}>
              <h3>{item.title}</h3>
              <p>{item.body}</p>
            </li>
          ))}
        </ul>
      </section>
      <div className={s.night}>
        <section className={s.wrap} id="donnees">
          <h2>{dataProtection.title}</h2>
          <ul className={s.columns}>
            {dataProtection.items.map((item) => (
              <li key={item.title}>
                <h3>{item.title}</h3>
                <p>
                  {item.body}
                  {item.title === "Données à Madagascar." &&
                    claims.dataHostedInMadagascar &&
                    " Vos données et leurs sauvegardes sont hébergées à Madagascar."}
                </p>
              </li>
            ))}
          </ul>
        </section>
      </div>
      <section className={s.split} id="cadre-legal">
        <div className={s.sticky}>
          <h2>{legalRefs.title}</h2>
          <p>
            {claims.cmilFiled ? legalRefs.cmilFiled : legalRefs.cmilPending}
          </p>
        </div>
        <ul className={s.entries}>
          {legalRefs.items.map((item) => (
            <li key={item.ref}>
              <h3>{item.ref}</h3>
              <p>{item.text}</p>
            </li>
          ))}
        </ul>
      </section>
      <div className={s.mist}>
        <section className={s.split}>
          <h2>{security.title}</h2>
          <div>
            <p>{security.body}</p>
            <p>{security.contact}</p>
          </div>
        </section>
      </div>
    </div>
  );
}
