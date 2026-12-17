import Link from "next/link";
import { eHero, eStatuses } from "@/content/fr/evidence-operator";
import type { Metadata } from "next";
import { ShieldCheck, Database, Eye, Lock } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { RichTitle } from "@/components/ui/RichTitle";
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

const engageIcons = [ShieldCheck, Eye, Database, Lock, ShieldCheck];
const dataIcons = [Database, Lock, ShieldCheck, Eye, Eye, Eye];

export default function TrustPage() {
  return (
    <>
      <Section tone="night">
        <p className="font-mono text-xs uppercase tracking-[0.14em] text-mist-500">
          {trustHero.eyebrow}
        </p>
        <RichTitle
          as="h1"
          text={trustHero.title}
          className="mt-5 max-w-[20ch] text-[length:var(--text-display-lg)] font-medium font-display leading-[1.05] text-mist-100"
        />
        <p className="mt-5 max-w-[60ch] text-lg leading-relaxed text-mist-300">
          {trustHero.lead}
        </p>
        <h2 className="text-2xl font-semibold mt-10 text-mist-100">
          {trustHero.statuses}
        </h2>
        <dl className="grid sm:grid-cols-2 gap-6 mt-6">
          {eStatuses.items.map((item) => (
            <div key={item.status}>
              <dt className="font-semibold text-mist-100">{item.label}</dt>
              <dd>{item.definition}</dd>
            </div>
          ))}
        </dl>
        <Link
          className="inline-block mt-8 underline text-gold-400"
          href={eHero.secondary.href}
        >
          {eHero.secondary.label}
        </Link>
      </Section>

      <Section tone="night-deep">
        <h2 className="text-[length:var(--text-display-md)] font-medium font-display text-mist-100">
          {engagements.title}
        </h2>
        <ol className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {engagements.items.map((item, i) => {
            const Icon = engageIcons[i];
            return (
              <li
                key={item.title}
                className="rounded-[var(--radius-lg)] border border-navy-700 bg-navy-850 p-6"
              >
                <Icon aria-hidden className="size-6 text-gold-500" />
                <h3 className="mt-3 font-sans text-base font-semibold text-mist-100">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-mist-400">
                  {item.body}
                </p>
              </li>
            );
          })}
        </ol>
      </Section>

      <Section tone="paper">
        <h2 className="text-[length:var(--text-display-md)] font-medium font-display text-ink-900">
          {notIs.title}
        </h2>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {notIs.items.map((item) => (
            <div
              key={item.title}
              className="rounded-[var(--radius-lg)] border border-ivory-200 bg-ivory-50 p-5"
            >
              <p className="font-sans text-sm font-semibold text-ink-900 line-through decoration-gold-700/50">
                {item.title}
              </p>
              <p className="mt-2 text-sm text-ink-600">{item.body}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section tone="paper">
        <h2
          id="donnees"
          className="text-[length:var(--text-display-md)] font-medium font-display text-ink-900"
        >
          {dataProtection.title}
        </h2>
        <ul className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {dataProtection.items.map((item, i) => {
            const Icon = dataIcons[i];
            return (
              <li key={item.title}>
                <Icon aria-hidden className="size-5 text-gold-700" />
                <h3 className="mt-2 font-sans text-sm font-semibold text-ink-900">
                  {item.title}
                </h3>
                <p className="mt-1 text-sm text-ink-600">
                  {item.body}
                  {item.title === "Données à Madagascar" &&
                    claims.dataHostedInMadagascar &&
                    " Vos données et leurs sauvegardes sont hébergées à Madagascar."}
                </p>
              </li>
            );
          })}
        </ul>
      </Section>

      <Section tone="night">
        <h2
          id="cadre-legal"
          className="text-[length:var(--text-display-md)] font-medium font-display text-mist-100"
        >
          {legalRefs.title}
        </h2>
        <ul className="mt-8 flex flex-col gap-4">
          {legalRefs.items.map((item) => (
            <li key={item.ref} className="flex flex-col gap-1">
              <span className="font-mono text-sm text-gold-400">
                {item.ref}
              </span>
              <span className="text-sm text-mist-300">{item.text}</span>
            </li>
          ))}
        </ul>
        <p className="mt-6 max-w-[68ch] rounded-[var(--radius-md)] border border-navy-700 bg-navy-850 p-4 text-sm text-mist-300">
          {claims.cmilFiled ? legalRefs.cmilFiled : legalRefs.cmilPending}
        </p>
      </Section>

      <Section tone="night-deep">
        <h2 className="text-[length:var(--text-display-sm)] font-medium font-display text-mist-100">
          {security.title}
        </h2>
        <p className="mt-4 max-w-[68ch] text-sm leading-relaxed text-mist-300">
          {security.body}
        </p>
        <p className="mt-4 max-w-[68ch] text-sm leading-relaxed text-mist-300">
          {security.contact}
        </p>
      </Section>
    </>
  );
}
