import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  MapPin,
  ArrowDown,
  FolderSearch,
  FileSignature,
  GraduationCap,
} from "lucide-react";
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
  { code: "B", icon: FolderSearch, question: c.portfolioQuestion },
  { code: "C", icon: FileSignature, question: c.offers[0].problem },
  { code: "S", icon: GraduationCap, question: c.offers[1].problem },
] as const;
export default function HomePage() {
  return (
    <div className={s.page}>
      <JsonLd data={organizationLd} />
      <JsonLd data={websiteLd} />
      <section className={s.panorama} data-placement="hero">
        <Image
          src="/brand/hautes-terres.webp"
          alt=""
          fill
          sizes="(max-width: 700px) 140vw, 100vw"
          quality={75}
          preload
        />
        <div className={s.wrap}>
          <p className={s.kicker}>{c.eyebrow}</p>
          <h1>
            {c.title} <span>{c.accent}</span>
          </h1>
          <p className={s.lead}>{c.lead}</p>
          <Choices />
          <a href="#produits" className={s.explore}>
            <ArrowDown aria-hidden size={16} />
            {c.explore}
          </a>
          <div className={s.frame}>
            <span className={s.place}>
              <MapPin aria-hidden size={14} />
              {c.highlands}
            </span>
          </div>
        </div>
      </section>
      <section className={s.cases} id="produits" data-placement="offers">
        <div className={s.wrap}>
          <h2 className="sr-only">{c.problem}</h2>
          <fieldset className={s.picker}>
            <legend className="sr-only">{c.exampleSelector}</legend>
            <span className={s.kicker}>{c.choose}</span>
            {examples.map(({ code, icon: Icon }, i) => (
              <label key={code}>
                <input
                  type="radio"
                  className="sr-only"
                  name="case"
                  value={code}
                  defaultChecked={i === 0}
                />
                <Icon aria-hidden size={21} />
                <span className="sm:hidden">{c.cases[i]}</span>
                <span className="hidden sm:inline">{offers[code].label}</span>
              </label>
            ))}
            <div className={s.examples} aria-live="polite">
              {examples.map(({ code, question }) => (
                <article key={code} data-case={code}>
                  <div>
                    <p className={s.kicker}>
                      {code === "S"
                        ? offers.signe.label
                        : offers.evidence.label}
                    </p>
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
