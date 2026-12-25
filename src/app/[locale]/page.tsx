import Link from "next/link";
import { ArrowRight, Building2, ScrollText } from "lucide-react";
import { JsonLd } from "@/components/seo/JsonLd";
import { organizationLd, websiteLd } from "@/lib/jsonld";
import { buildMetadata } from "@/lib/seo";
import { home as c, homeMeta } from "@/content/fr/home";
import { Hero, Choices, Method } from "@/components/landing/Editorial";
import s from "@/components/landing/editorial.module.css";
const meta = buildMetadata({ ...homeMeta, path: "/" });
export const metadata = {
  ...meta,
  title: { absolute: homeMeta.title },
  openGraph: { ...meta.openGraph, title: homeMeta.share },
  twitter: { ...meta.twitter, title: homeMeta.share },
};
export default function HomePage() {
  return (
    <div className={s.page}>
      <JsonLd data={organizationLd} />
      <JsonLd data={websiteLd} />
      <Hero>
        <p className={s.kicker}>{c.eyebrow}</p>
        <h1>
          {c.title} <em>{c.accent}</em>
        </h1>
        <p className={s.lead}>{c.lead}</p>
        <Choices />
      </Hero>
      <div className={s.mist}>
        <section className={s.wrap} id="produits" data-placement="offers">
          <p className={s.kicker}>{c.choose}</p>
          <h2>{c.problem}</h2>
          <div className={s.cards}>
            {c.offers.map((offer, i) => {
              const Icon = i ? ScrollText : Building2;
              return (
                <Link href={offer.href} key={offer.href}>
                  <strong>
                    <Icon aria-hidden />
                    {offer.name}
                  </strong>
                  <h3>{offer.problem}</h3>
                  <p>{offer.result}</p>
                  <p>{offer.body}</p>
                  <span>
                    {offer.link}
                    <ArrowRight aria-hidden />
                  </span>
                </Link>
              );
            })}
          </div>
        </section>
      </div>
      <Method />
      <div className={s.night}>
        <section className={s.wrap} data-placement="closing">
          <h2>{c.closing}</h2>
          <p className={s.lead}>{c.next}</p>
          <Link className={s.button} href="/contact">
            {c.cta}
            <ArrowRight aria-hidden />
          </Link>
        </section>
      </div>
    </div>
  );
}
