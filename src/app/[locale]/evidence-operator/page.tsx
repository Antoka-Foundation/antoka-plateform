import type { Metadata } from "next";
import Link from "next/link";
import {
  Building2,
  FileSearch,
  Archive,
  ShieldCheck,
  Lock,
  Eye,
  Database,
  ArrowRight,
} from "lucide-react";
import { Section } from "@/components/ui/Section";
import { RichTitle } from "@/components/ui/RichTitle";
import { LinkButton } from "@/components/ui/Button";
import { StatusPill, type EvidenceStatus } from "@/components/ui/StatusPill";
import { FaqList } from "@/components/ui/FaqList";
import { DossierCoverMock } from "@/components/sections/evidence/DossierCoverMock";
import { buildMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { serviceLd } from "@/lib/jsonld";
import { claims } from "@/config/claims";
import {
  evidenceMeta,
  eHero,
  eProblem,
  eFamilies,
  eStatuses,
  eMethod,
  eCompare,
  eOffers,
  eLimits,
  eConfidentiality,
  eFaq,
  eCta,
} from "@/content/fr/evidence-operator";

export function generateMetadata(): Metadata {
  return buildMetadata({
    title: evidenceMeta.title,
    description: evidenceMeta.description,
    path: "/evidence-operator",
  });
}

const problemIcons = [Building2, FileSearch, Archive];
const confIcons = [Lock, Database, Eye, ShieldCheck];

export default function EvidenceOperatorPage() {
  return (
    <>
      <JsonLd data={serviceLd} />
      {/* E1 — Hero */}
      <section className="product-hero relative overflow-hidden bg-navy-900 pb-20 pt-16 lg:pb-28 lg:pt-24">
        <div className="mx-auto grid w-full max-w-[1240px] grid-cols-1 items-center gap-14 px-5 md:px-8 lg:grid-cols-12 lg:px-12">
          <div className="lg:col-span-6">
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-mist-500">
              {eHero.eyebrow}
            </p>
            <RichTitle
              as="h1"
              text={eHero.title}
              className="mt-6 text-[length:var(--text-display-lg)] font-medium font-display leading-[1.05] text-mist-100"
            />
            <p className="mt-6 max-w-[52ch] text-lg leading-relaxed text-mist-300">
              {eHero.lead}
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <LinkButton
                href={eHero.secondary.href}
                variant="primary"
                size="lg"
              >
                {eHero.secondary.label}
              </LinkButton>
              <LinkButton
                href={eHero.primary.href}
                variant="secondary"
                size="lg"
              >
                {eHero.primary.label}
              </LinkButton>
            </div>
            <p className="mt-8 flex flex-wrap items-center gap-x-3 gap-y-2 font-mono text-xs text-mist-500">
              {eHero.proof.map((item, i) => (
                <span key={item} className="inline-flex items-center gap-3">
                  {i > 0 && <span className="text-gold-500/60">Λ</span>}
                  {item}
                </span>
              ))}
            </p>
          </div>
          <div className="lg:col-span-6">
            <div className="mx-auto max-w-[500px]">
              <DossierCoverMock />
            </div>
          </div>
        </div>
      </section>

      {/* E2 — Problème */}
      <Section tone="night-deep">
        <RichTitle
          as="h2"
          text={eProblem.title}
          className="max-w-[62ch] text-[length:var(--text-display-md)] font-medium font-display leading-[1.1] text-mist-100"
        />
        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {eProblem.items.map((item, i) => {
            const Icon = problemIcons[i];
            return (
              <div
                key={item.title}
                className="rounded-[var(--radius-lg)] border border-navy-700 bg-navy-850 p-6"
              >
                <Icon aria-hidden className="size-6 text-gold-500" />
                <h3 className="mt-4 font-sans text-lg font-semibold text-mist-100">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-mist-400">
                  {item.body}
                </p>
              </div>
            );
          })}
        </div>
        <p className="mt-12 font-display text-xl italic text-mist-100/90">
          {eProblem.turn}
        </p>
      </Section>

      {/* E3 — Familles */}
      <Section tone="paper">
        <p className="font-mono text-xs uppercase tracking-[0.14em] text-gold-700">
          {eFamilies.eyebrow}
        </p>
        <RichTitle
          as="h2"
          tone="paper"
          text={eFamilies.title}
          className="mt-5 text-[length:var(--text-display-md)] font-medium font-display leading-[1.1] text-ink-900"
        />
        <p className="mt-5 max-w-[64ch] text-lg leading-relaxed text-ink-600">
          {eFamilies.lead}
        </p>
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {eFamilies.items.map((family) => (
            <div
              key={family.n}
              className="rounded-[var(--radius-lg)] border border-ivory-200 bg-ivory-50 p-5"
            >
              <span className="font-display text-2xl text-gold-700">
                {family.n}
              </span>
              <h3 className="mt-2 font-sans text-base font-semibold text-ink-900">
                {family.title}
              </h3>
              <p className="mt-1 text-sm text-ink-600">{family.question}</p>
            </div>
          ))}
        </div>
        <p className="mt-8 text-sm text-ink-600">{eFamilies.total}</p>
      </Section>

      {/* E4 — Statuts */}
      <Section tone="paper">
        <RichTitle
          as="h2"
          tone="paper"
          text={eStatuses.title}
          className="max-w-[62ch] text-[length:var(--text-display-md)] font-medium font-display leading-[1.1] text-ink-900"
        />
        <div className="mt-12 grid gap-4 md:grid-cols-2">
          {eStatuses.items.map((item) => (
            <div
              key={item.label}
              className="rounded-[var(--radius-lg)] border border-ivory-200 bg-ivory-50 p-6"
            >
              <StatusPill status={item.status as EvidenceStatus} tone="paper" />
              <p className="mt-3 text-sm leading-relaxed text-ink-900">
                {item.definition}
              </p>
              <p className="mt-3 border-t border-ivory-200 pt-3 font-mono text-[12px] leading-relaxed text-ink-600">
                {item.example}
              </p>
            </div>
          ))}
        </div>
        <p className="mt-8 max-w-[70ch] text-sm text-ink-600">
          {eStatuses.note}
        </p>
      </Section>

      {/* E5 — Méthode */}
      <Section id="methode" tone="night">
        <p className="font-mono text-xs uppercase tracking-[0.14em] text-mist-500">
          {eMethod.eyebrow}
        </p>
        <RichTitle
          as="h2"
          text={eMethod.title}
          className="mt-5 text-[length:var(--text-display-md)] font-medium font-display leading-[1.1] text-mist-100"
        />
        <ol className="mt-12 flex flex-col gap-6 border-l-2 border-navy-700 pl-8">
          {eMethod.steps.map((step, i) => (
            <li key={step.title} className="relative">
              <span className="absolute -left-[45px] flex size-7 items-center justify-center rounded-full border border-gold-500/50 bg-navy-900 font-mono text-xs text-gold-400">
                {i + 1}
              </span>
              <h3 className="font-sans text-lg font-semibold text-mist-100">
                {step.title}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-mist-400">
                {step.body}
              </p>
            </li>
          ))}
        </ol>
        <div className="mt-10 max-w-[72ch] rounded-[var(--radius-lg)] border border-gold-500/30 bg-navy-850 p-6">
          <p className="text-sm leading-relaxed text-mist-200">{eMethod.ai}</p>
        </div>
      </Section>

      {/* E6 — Comparaison */}
      <Section tone="night">
        <RichTitle
          as="h2"
          text={eCompare.title}
          className="text-[length:var(--text-display-md)] font-medium font-display leading-[1.1] text-mist-100"
        />
        <div className="mt-10 grid gap-6 md:hidden">
          {eCompare.rows.map(([criterion, ...values]) => (
            <div key={criterion}>
              <h3 className="font-semibold text-mist-100">{criterion}</h3>
              <dl>
                {eCompare.columns.map((label, i) => (
                  <div
                    key={label}
                    className="mt-2 border-t border-navy-700 pt-2"
                  >
                    <dt className="text-sm text-mist-400">{label}</dt>
                    <dd>{values[i]}</dd>
                  </div>
                ))}
              </dl>
            </div>
          ))}
        </div>
        <div className="mt-10 hidden md:block">
          <table className="w-full table-fixed border-collapse text-left">
            <thead>
              <tr className="border-b border-navy-700">
                <th className="py-3 pr-4 font-mono text-xs uppercase tracking-wide text-mist-500">
                  Critère
                </th>
                {eCompare.columns.map((col, i) => (
                  <th
                    key={col}
                    className={
                      i === 2
                        ? "px-4 py-3 text-sm font-semibold text-gold-400"
                        : "px-4 py-3 text-sm font-semibold text-mist-300"
                    }
                  >
                    {col}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {eCompare.rows.map((row) => (
                <tr key={row[0]} className="border-b border-navy-800 align-top">
                  <td className="py-3 pr-4 text-sm text-mist-400">{row[0]}</td>
                  <td className="px-4 py-3 text-sm text-mist-400">{row[1]}</td>
                  <td className="px-4 py-3 text-sm text-mist-400">{row[2]}</td>
                  <td className="bg-gold-500/5 px-4 py-3 text-sm font-medium text-mist-100">
                    {row[3]}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      {/* E7 — Formules */}
      <Section tone="paper">
        <RichTitle
          as="h2"
          tone="paper"
          text={eOffers.title}
          className="text-[length:var(--text-display-md)] font-medium font-display leading-[1.1] text-ink-900"
        />
        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {eOffers.cards.map((card) => (
            <div
              key={card.name}
              className={
                card.highlight
                  ? "flex flex-col rounded-[var(--radius-lg)] border-2 border-gold-700/50 bg-ivory-100 p-6 shadow-[var(--shadow-paper)]"
                  : "flex flex-col rounded-[var(--radius-lg)] border border-ivory-200 bg-ivory-50 p-6"
              }
            >
              <h3 className="font-sans text-lg font-semibold text-ink-900">
                {card.name}
              </h3>
              <p className="mt-1 text-sm text-ink-600">{card.for}</p>
              <p className="mt-3 flex-1 text-sm text-ink-900">{card.content}</p>
              <p className="mt-4 border-t border-ivory-200 pt-3 font-mono text-[11px] text-ink-600">
                {claims.showEvidencePrices ? card.price : eOffers.priceFallback}
              </p>
            </div>
          ))}
        </div>
        <p className="mt-8 text-sm text-ink-600">{eOffers.banner}</p>
        <p className="mt-2 text-sm text-ink-600">{eOffers.soon}</p>
        <div className="mt-6">
          <LinkButton
            href={eOffers.cta.href}
            variant="primary"
            size="md"
            tone="paper"
          >
            {eOffers.cta.label}
          </LinkButton>
        </div>
      </Section>

      {/* E8 — Limites */}
      <Section tone="paper">
        <div className="rounded-[var(--radius-lg)] border border-navy-900/15 bg-ivory-50 p-6 md:p-8">
          <h2 className="font-sans text-xl font-semibold text-ink-900">
            {eLimits.title}
          </h2>
          <ul className="mt-4 flex flex-col gap-4">
            {eLimits.items.map((item) => (
              <li key={item.title}>
                <p className="font-sans text-sm font-semibold text-ink-900">
                  {item.title}
                </p>
                <p className="text-sm text-ink-600">{item.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      {/* E9 — Confidentialité */}
      <Section tone="night">
        <RichTitle
          as="h2"
          text={eConfidentiality.title}
          className="text-[length:var(--text-display-md)] font-medium font-display leading-[1.1] text-mist-100"
        />
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {eConfidentiality.items.map((item, i) => {
            const Icon = confIcons[i];
            return (
              <div key={item.title}>
                <Icon aria-hidden className="size-6 text-gold-500" />
                <h3 className="mt-4 font-sans text-base font-semibold text-mist-100">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-mist-400">
                  {item.body}
                </p>
              </div>
            );
          })}
        </div>
        <Link
          href={eConfidentiality.link.href}
          className="mt-10 inline-flex items-center gap-1.5 text-sm font-semibold text-gold-400 hover:text-gold-300"
        >
          {eConfidentiality.link.label}
          <ArrowRight aria-hidden className="size-4" />
        </Link>
      </Section>

      {/* E10 — FAQ */}
      <Section tone="night">
        <h2 className="text-[length:var(--text-display-sm)] font-medium font-display text-mist-100">
          Questions fréquentes
        </h2>
        <FaqList items={eFaq.items} className="mt-8 max-w-[820px]" />
      </Section>

      {/* E11 — CTA final */}
      <Section tone="night-deep" align="center">
        <RichTitle
          as="h2"
          text={eCta.title}
          className="text-[length:var(--text-display-md)] font-medium font-display text-mist-100"
        />
        <p className="mx-auto mt-4 max-w-[52ch] text-lg text-mist-300">
          {eCta.text}
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <LinkButton href={eCta.primary.href} variant="primary" size="lg">
            {eCta.primary.label}
          </LinkButton>
          <LinkButton href={eCta.secondary.href} variant="secondary" size="lg">
            {eCta.secondary.label}
          </LinkButton>
        </div>
      </Section>
    </>
  );
}
