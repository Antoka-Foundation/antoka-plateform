import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Hero } from "./Editorial";
import { ContactForm } from "@/components/contact/ContactForm";
import { JsonLd } from "@/components/seo/JsonLd";
import { serviceLd, softwareAppLd } from "@/lib/jsonld";
import { buildMetadata } from "@/lib/seo";
import { offers, offerCopy as c, paths, type Offer } from "@/content/fr/offers";
import { report, portfolioExample } from "@/content/fr/home";
import s from "./editorial.module.css";

export function offerMetadata(code: Offer) {
  const offer = offers[code];
  return buildMetadata({
    title: offer.meta,
    description: offer.lead,
    path: paths[code],
  });
}
export default function OfferPage({ code }: { code: Offer }) {
  const offer = offers[code],
    signe = code === "S" || code === "signe";
  const campaigns: ("B" | "C" | "S")[] =
    code === "evidence" ? ["B", "C"] : code === "signe" ? ["S"] : [];
  return (
    <div className={s.page}>
      <JsonLd data={signe ? softwareAppLd : serviceLd} />
      <Hero signe={signe} portfolio={code === "B"}>
        <p className={s.kicker}>{offer.label}</p>
        <h1>{offer.title}</h1>
        <p className={s.lead}>{offer.lead}</p>
        <Link className={s.button} href="#demande">
          {offer.cta}
          <ArrowRight aria-hidden />
        </Link>
        <Link className={s.secondary} href={signe ? "#methode" : "#lecture"}>
          {signe ? c.see : c.example}
        </Link>
      </Hero>
      <div className={s.mist}>
        <section className={s.wrap}>
          <p className={s.kicker}>
            {signe ? offers.signe.label : offers.evidence.label}
          </p>
          <h2>
            {signe ? c.problem : code === "evidence" ? c.choose : c.scope}
          </h2>
          <p>{signe ? c.correction : c.audiences}</p>
          {campaigns.length > 0 ? (
            <div className={s.cards}>
              {campaigns.map((key) => {
                const item = offers[key];
                return (
                  <Link key={key} href={paths[key]}>
                    <h3>{item.label}</h3>
                    <p>{item.scope}</p>
                    {!signe && <p>{item.result}</p>}
                    <span>
                      {item.link}
                      <ArrowRight aria-hidden />
                    </span>
                  </Link>
                );
              })}
              {signe && (
                <div>
                  <h3>{c.control}</h3>
                  <p>{offers.S.result}</p>
                  <p>{c.audienceS}</p>
                </div>
              )}
            </div>
          ) : (
            "scope" in offer && (
              <>
                <p>{offer.scope}</p>
                <p>{offer.result}</p>
              </>
            )
          )}
        </section>
      </div>
      {!signe && (
        <section id="lecture" className={s.split}>
          <div>
            <h2>{c.result}</h2>
            <p>{c.delivery}</p>
            <Link href="/methode#statuts">
              {c.method}
              <ArrowRight aria-hidden />
            </Link>
          </div>
          <div>
            <h2>{c.sample}</h2>
            <p>
              <strong>{report.note}</strong>
            </p>
            <p>{code === "B" ? c.portfolioReading : c.interpretation}</p>
            <Link href="#exemple">
              {code === "B" ? portfolioExample.title : report.title}
              <ArrowRight aria-hidden />
            </Link>
          </div>
        </section>
      )}
      <section className={s.split} id="methode">
        <div>
          <h2>{signe ? c.journey : c.steps}</h2>
          <ol className={s.flow}>
            {(signe ? c.signeSteps : c.evidenceSteps).map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
        </div>
        <div>
          <h2>{c.faq}</h2>
          {(signe ? c.signeFaq : c.evidenceFaq).map(([q, a]) => (
            <details key={q}>
              <summary>{q}</summary>
              <p>{a}</p>
            </details>
          ))}
        </div>
      </section>
      <div className={s.mist}>
        <section className={s.split} id="demande">
          <div>
            <p className={s.kicker}>{offer.label}</p>
            <h2>{offer.cta}</h2>
            <p>{signe ? c.limits : c.timing}</p>
            <p>{signe ? c.conditions : c.decision}</p>
          </div>
          <ContactForm code={code} />
        </section>
      </div>
    </div>
  );
}
