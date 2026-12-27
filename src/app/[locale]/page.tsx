import Link from "next/link";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  FolderSearch,
  FileSignature,
  GraduationCap,
} from "lucide-react";
import { JsonLd } from "@/components/seo/JsonLd";
import { organizationLd, websiteLd } from "@/lib/jsonld";
import { buildMetadata } from "@/lib/seo";
import {
  anatomy,
  home as c,
  homeMeta,
  simulations,
  report,
} from "@/content/fr/home";
import { offers, paths } from "@/content/fr/offers";
import { engagements } from "@/content/fr/trust";
import { site } from "@/config/site";
import { StatusList } from "@/components/ui/StatusList";
import { Dossier } from "@/components/landing/Dossier";
import { Mission, Skyline, Team } from "@/components/landing/Editorial";
import { Provenance } from "@/components/landing/Provenance";
import { Scrutiny } from "@/components/landing/Scrutiny";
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
// Quatre règles communes aux deux offres (la vérification publique est propre à Signe).
const principles = [0, 1, 2, 4].map((i) => engagements.items[i]);
export default function HomePage() {
  return (
    <div className={s.page}>
      <JsonLd data={organizationLd} />
      <JsonLd data={websiteLd} />
      <section className={s.intro} data-placement="hero">
        <div className={s.stage}>
          <div>
            <p className={s.kicker}>{c.eyebrow}</p>
            <h1>
              {c.title} <span>{c.accent}</span>
            </h1>
            <p className={s.lead}>{c.lead}</p>
            <div className={s.routes}>
              {c.offers.map(({ href, need, name }) => (
                <Link key={href} href={href} prefetch={false}>
                  <span>{name}</span>
                  {need}
                  <ArrowUpRight aria-hidden size={18} />
                </Link>
              ))}
            </div>
            <p className={s.reassurance}>{c.reassurance}</p>
          </div>
          <Provenance />
        </div>
        <Skyline eager />
        <ul className={s.principles} aria-label={engagements.title}>
          {principles.map(({ title }, i) => (
            <li key={title}>
              <a href={c.proofs[i]}>
                {title}
                <ArrowDown aria-hidden size={18} />
              </a>
            </li>
          ))}
        </ul>
      </section>
      <div className={s.mist}>
        <section className={s.wrap} id="livrable" data-placement="dossier">
          <div className={s.statusHead}>
            <h2>{anatomy.title}</h2>
            <p>{anatomy.lead}</p>
          </div>
          <Dossier />
          <div className={s.dossierFoot}>
            <p>{anatomy.note}</p>
            <Link
              className={s.button}
              href="/evidence-operator/dossier-exemple"
              prefetch={false}
            >
              {anatomy.link}
              <ArrowRight aria-hidden />
            </Link>
          </div>
          <div id="statuts" className={s.legend}>
            <h3>{c.statuses}</h3>
            <StatusList />
          </div>
        </section>
      </div>
      <section className={s.wrap} id="produits" data-placement="offers">
        <div className={s.caseHeading}>
          <h2>{c.problem}</h2>
          <span>{c.guide}</span>
        </div>
        <fieldset className={s.picker}>
          <legend className="sr-only">{c.exampleSelector}</legend>
          {examples.map(({ code, icon: Icon }, i) => (
            <label key={code}>
              <input
                type="radio"
                className="sr-only"
                name="case"
                value={code}
                defaultChecked={i === 0}
              />
              <Icon aria-hidden size={22} />
              <span className="sm:hidden">{c.cases[i]}</span>
              <span className="hidden sm:inline">{offers[code].label}</span>
            </label>
          ))}
          <div className={s.examples} aria-live="polite">
            {examples.map(({ code, question }) => (
              <article key={code} data-case={code}>
                <div>
                  <p className={s.kicker}>
                    {code === "S" ? offers.signe.label : offers.evidence.label}
                  </p>
                  <h3>{question}</h3>
                  <p>{offers[code].lead}</p>
                  <details className={s.scope}>
                    <summary>{c.scopeLabel}</summary>
                    <p>{offers[code].scope}</p>
                    <p>{offers[code].result}</p>
                  </details>
                  <Link href={paths[code]} className={s.button}>
                    {offers[code].link}
                    <ArrowRight aria-hidden />
                  </Link>
                </div>
                <Simulation code={code} />
              </article>
            ))}
          </div>
        </fieldset>
      </section>
      <Mission />
      <Scrutiny />
      <div className={s.night}>
        <section className={`${s.wrap} ${s.closing}`} data-placement="closing">
          <div>
            <h2>{c.closing}</h2>
            <p className={s.lead}>{c.next}</p>
            <Link className={s.button} href="/contact">
              {c.cta}
              <ArrowRight aria-hidden />
            </Link>
            <p>
              {c.direct}{" "}
              <a className={s.mail} href={`mailto:${site.contactEmail}`}>
                {site.contactEmail}
              </a>
            </p>
          </div>
          <Team />
        </section>
      </div>
    </div>
  );
}

function Simulation({ code }: { code: keyof typeof simulations }) {
  const example = simulations[code];
  return (
    <div className={s.desk}>
      <div className={s.panel}>
        <div className={s.caption}>
          <span>{example.title}</span>
          <span>{report.label}</span>
        </div>
        <p className={s.source}>{example.source}</p>
        <fieldset>
          <legend>{example.question}</legend>
          {example.options.map(([label], i) => (
            <label key={label}>
              <input
                type="radio"
                className="sr-only"
                name={`option-${code}`}
                value={i}
                defaultChecked={i === 0}
              />
              {label}
            </label>
          ))}
          <div aria-live="polite" aria-atomic="true" className={s.reading}>
            {example.options.map(([label, title, body, tone]) => (
              <div key={label} data-tone={tone}>
                <strong>{title}</strong>
                <p>{body}</p>
              </div>
            ))}
          </div>
        </fieldset>
      </div>
    </div>
  );
}
