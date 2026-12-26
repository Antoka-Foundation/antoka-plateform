import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { DocumentSheet } from "./Editorial";
import { ContactForm } from "@/components/contact/ContactForm";
import { JsonLd } from "@/components/seo/JsonLd";
import { serviceLd, softwareAppLd } from "@/lib/jsonld";
import { buildMetadata } from "@/lib/seo";
import { offers, offerCopy as c, paths, type Offer } from "@/content/fr/offers";
import { home, report, portfolioExample } from "@/content/fr/home";
import { cn } from "@/lib/utils";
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
  const steps = signe ? c.signeSteps : c.evidenceSteps;
  const hub = campaigns.length > 0;
  const reading = (
    <>
      <p>
        <strong>{report.note}</strong>
      </p>
      <p>{code === "B" ? c.portfolioReading : c.interpretation}</p>
      <Link className={s.textLink} href="#exemple">
        {code === "B" ? portfolioExample.title : report.title}
        <ArrowRight aria-hidden />
      </Link>
    </>
  );
  return (
    <div className={s.page}>
      <JsonLd data={signe ? softwareAppLd : serviceLd} />
      <section data-placement="hero" className={s.intro}>
        <div className={s.hero}>
          <div>
            <p className={s.kicker}>{offer.label}</p>
            <h1>{offer.title}</h1>
            <p className={s.lead}>{offer.lead}</p>
            <Link className={s.button} href="#demande">
              {offer.cta}
              <ArrowRight aria-hidden />
            </Link>
            <Link
              className={s.secondary}
              href={signe ? "#methode" : "#lecture"}
            >
              {signe ? c.see : c.example}
            </Link>
          </div>
          <div id="exemple">
            <DocumentSheet signe={signe} portfolio={code === "B"} />
          </div>
        </div>
      </section>
      <section className={s.split}>
        <div className={s.sticky}>
          <h2>
            {signe ? c.problem : code === "evidence" ? c.choose : c.scope}
          </h2>
          <p>{signe ? c.correction : c.audiences}</p>
        </div>
        <div className={s.entries}>
          {campaigns.map((key) => {
            const item = offers[key];
            return (
              <Link key={key} href={paths[key]}>
                <h3>{item.label}</h3>
                <p>{item.scope}</p>
                {!signe && <p>{item.result}</p>}
                <span>
                  {item.link}
                  <ArrowRight aria-hidden size={18} />
                </span>
              </Link>
            );
          })}
          {!hub && "scope" in offer && (
            <>
              <div>
                <h3>{home.scopeLabel}</h3>
                <p>{offer.scope}</p>
              </div>
              {!signe && (
                <div>
                  <h3>{c.result}</h3>
                  <p>{offer.result}</p>
                  <p>{c.delivery}</p>
                </div>
              )}
            </>
          )}
          {signe && (
            <div>
              <h3>{c.control}</h3>
              <p>{offers.S.result}</p>
              <p>{c.audienceS}</p>
            </div>
          )}
        </div>
      </section>
      {!signe && (
        <div className={s.mist}>
          <section id="lecture" className={hub ? s.wrap : s.split}>
            {hub ? (
              <div className={s.pair}>
                <div>
                  <h2>{c.result}</h2>
                  <p>{c.delivery}</p>
                  <Link className={s.textLink} href="/methode#statuts">
                    {c.method}
                    <ArrowRight aria-hidden />
                  </Link>
                </div>
                <div>
                  <h2>{c.sample}</h2>
                  {reading}
                </div>
              </div>
            ) : (
              <>
                <h2>{c.sample}</h2>
                <div>{reading}</div>
              </>
            )}
          </section>
        </div>
      )}
      <section className={s.split} id="methode">
        <div className={s.sticky}>
          <h2>{signe ? c.journey : c.steps}</h2>
        </div>
        <ol className={cn(s.thread, s.compact)}>
          {steps.map((step) => (
            <li key={step}>
              <p>{step}</p>
            </li>
          ))}
        </ol>
      </section>
      <section className={s.split}>
        <div className={s.sticky}>
          <h2>{c.faq}</h2>
        </div>
        <div>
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
          <div className={s.sticky}>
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
