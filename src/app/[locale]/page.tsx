import Link from "next/link";
import Image from "next/image";
import { ArrowRight, MapPin } from "lucide-react";
import { JsonLd } from "@/components/seo/JsonLd";
import { organizationLd, websiteLd } from "@/lib/jsonld";
import { buildMetadata } from "@/lib/seo";
import { home as c, homeMeta } from "@/content/fr/home";
import { offers, paths } from "@/content/fr/offers";
import { DocumentSheet, Choices, Method } from "@/components/landing/Editorial";
import s from "@/components/landing/editorial.module.css";
const meta = buildMetadata({ ...homeMeta, path: "/" });
export const metadata = {
  ...meta,
  title: { absolute: homeMeta.title },
  openGraph: { ...meta.openGraph, title: homeMeta.share },
  twitter: { ...meta.twitter, title: homeMeta.share },
};
const examples = [
  { code: "B", question: c.portfolioQuestion },
  { code: "C", question: c.offers[0].problem },
  { code: "S", question: c.offers[1].problem },
] as const;
export default function HomePage() {
  return (
    <div className={s.page}>
      <JsonLd data={organizationLd} />
      <JsonLd data={websiteLd} />
      <section className={s.panorama} data-placement="hero">
        <Image
          src="/brand/tana.webp"
          alt=""
          fill
          sizes="100vw"
          quality={75}
          preload
        />
        <div className={s.wrap}>
          <p className={s.kicker}>{c.eyebrow}</p>
          <h1>
            {c.title} <em>{c.accent}</em>
          </h1>
          <p className={s.lead}>{c.lead}</p>
          <Choices />
          <span className={s.place}>
            <MapPin aria-hidden size={15} />
            {c.location}
          </span>
        </div>
      </section>
      <section className={s.cases} id="produits" data-placement="offers">
        <div className={s.wrap}>
          <p className={s.kicker}>{c.choose}</p>
          <h2>{c.problem}</h2>
          <fieldset className={s.picker}>
            <legend className="sr-only">{c.exampleSelector}</legend>
            {examples.map(({ code }, i) => (
              <label key={code}>
                <input
                  type="radio"
                  className="sr-only"
                  name="case"
                  value={code}
                  defaultChecked={i === 0}
                />
                {c.cases[i]}
              </label>
            ))}
            <div className={s.examples} aria-live="polite">
              {examples.map(({ code, question }) => (
                <article key={code}>
                  <div>
                    <h3>{question}</h3>
                    <p>{offers[code].scope}</p>
                    <p>{offers[code].result}</p>
                    <Link href={paths[code]} className={s.button}>
                      {offers[code].link}
                      <ArrowRight aria-hidden />
                    </Link>
                  </div>
                  <DocumentSheet
                    portfolio={code === "B"}
                    signe={code === "S"}
                  />
                </article>
              ))}
            </div>
          </fieldset>
        </div>
      </section>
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
