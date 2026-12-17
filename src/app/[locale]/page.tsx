import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  FileSearch,
  PenLine,
  Plus,
  ScanLine,
  FileText,
} from "lucide-react";
import { manager } from "@/content/fr/sample-dossier";
import { DossierCoverMock } from "@/components/sections/evidence/DossierCoverMock";
import { JsonLd } from "@/components/seo/JsonLd";
import { organizationLd, websiteLd } from "@/lib/jsonld";
import { buildMetadata } from "@/lib/seo";
import { home as c, homeMeta } from "@/content/fr/home";
import { team } from "@/content/fr/about";
import { commonQuestions, faqHero } from "@/content/fr/faq";
import { eHero } from "@/content/fr/evidence-operator";
import { gHero } from "@/content/fr/signe";
import s from "./home.module.css";

const meta = buildMetadata({ ...homeMeta, path: "/" });
export const metadata = {
  ...meta,
  title: { absolute: homeMeta.title },
  openGraph: { ...meta.openGraph, title: homeMeta.share },
  twitter: { ...meta.twitter, title: homeMeta.share },
};
function Actions({ closing = false }: { closing?: boolean }) {
  return (
    <div className={s.actions}>
      <Link className={s.button} href={eHero.primary.href}>
        {c.pilot}
        <ArrowRight aria-hidden />
      </Link>
      <Link href={closing ? gHero.primary.href : eHero.secondary.href}>
        {closing ? c.access : c.sample}
        <ArrowUpRight aria-hidden />
      </Link>
    </div>
  );
}
export default function HomePage() {
  return (
    <div className={s.home}>
      <JsonLd data={organizationLd} />
      <JsonLd data={websiteLd} />
      <section data-placement="hero" className={s.night}>
        <div className={s.hero}>
          <div>
            <p className={s.eyebrow}>{c.eyebrow}</p>
            <h1>{c.title}</h1>
            <p className={s.lead}>
              {c.lead} {c.roles}
            </p>
            <Actions />
            <div className={s.sign}>
              <span className={s.prompt}>{c.signQuestion}</span>{" "}
              <Link href="/signe">{c.signLink}</Link> <span>{c.early}</span>
            </div>
          </div>
          <DossierCoverMock />
        </div>
      </section>
      <section className={s.split}>
        <figure className={s.case}>
          <figcaption>
            {c.manager}
            <span>{c.fiction}</span>
          </figcaption>
          {manager.piece.split(" ≠ ").map((source, i) => (
            <div key={source}>
              <FileText aria-hidden />
              {source}
              <strong>{i ? c.nameB : c.nameA}</strong>
            </div>
          ))}
          <p>{c.clarify}</p>
        </figure>
        <div>
          <p className={s.eyebrow}>{c.label}</p>
          <h2>{c.method}</h2>
          <h3>{c.question}</h3>
          <p>{c.explain}</p>
          <p>{c.review}</p>
          <Link href="/confiance">
            {c.methodLink}
            <ArrowRight aria-hidden />
          </Link>
        </div>
      </section>
      <section className={s.block} id="produits" data-placement="offers">
        <h2>{c.services}</h2>
        <div className={s.cards}>
          {c.offers.map((offer, i) => {
            const Icon = i ? PenLine : FileSearch;
            return (
              <article key={offer.href}>
                <div>
                  <Icon aria-hidden />
                  {offer.name}
                  <span>{offer.status}</span>
                </div>
                <h3>{offer.title}</h3>
                <p>{offer.body}</p>
                <p>{offer.example}</p>
                <Link href={offer.href}>
                  {offer.link}
                  <ArrowRight aria-hidden />
                </Link>
                {i === 1 && (
                  <Link href={gHero.primary.href}>{gHero.primary.label}</Link>
                )}
              </article>
            );
          })}
        </div>
        <div className={s.strip}>
          <ScanLine aria-hidden />
          {c.received} <span>{c.demo}</span>
          <Link href="/verifier">
            {c.verify}
            <ArrowRight aria-hidden />
          </Link>
        </div>
      </section>
      <section className={s.split}>
        <div>
          <h2>{c.team}</h2>
          <p>{c.origin}</p>
          <div className={s.links}>
            <Link href="/a-propos">{c.meet}</Link>
            <Link href="/confiance#donnees">{c.commitments}</Link>
          </div>
        </div>
        <ul className={s.people}>
          {team.people.map((p) => (
            <li key={p.name}>
              <strong>{p.name}</strong>
              {p.role}
            </li>
          ))}
        </ul>
      </section>
      <section className={s.split}>
        <div>
          <h2>{faqHero.title}</h2>
          <Link href="/faq">
            {c.questions}
            <ArrowRight aria-hidden />
          </Link>
        </div>
        <div className={s.faq}>
          {commonQuestions.map((item) => (
            <details key={item.q}>
              <summary>
                {item.q}
                <Plus aria-hidden />
              </summary>
              <p>{item.a}</p>
            </details>
          ))}
        </div>
      </section>
      <section data-placement="closing" className={s.night}>
        <div className={s.block}>
          <h2>{c.conclusion}</h2>
          <p>{c.closing}</p>
          <Actions closing />
        </div>
      </section>
    </div>
  );
}
