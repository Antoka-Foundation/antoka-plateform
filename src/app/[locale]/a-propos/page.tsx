import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { RichTitle } from "@/components/ui/RichTitle";
import { buildMetadata } from "@/lib/seo";
import { claims } from "@/config/claims";
import { status } from "@/content/fr/home";
import {
  aboutMeta,
  aboutHero,
  history,
  manner,
  team,
  join,
  companyInfo,
} from "@/content/fr/about";

export function generateMetadata(): Metadata {
  return buildMetadata({
    title: aboutMeta.title,
    description: aboutMeta.description,
    path: "/a-propos",
  });
}

export default function AboutPage() {
  return (
    <>
      <Section tone="night">
        <p className="font-mono text-xs uppercase tracking-[0.14em] text-mist-500">
          {aboutHero.eyebrow}
        </p>
        <RichTitle
          as="h1"
          text={aboutHero.title}
          className="mt-5 max-w-[20ch] text-[length:var(--text-display-lg)] font-medium font-display leading-[1.05] text-mist-100"
        />
        <p className="mt-5 max-w-[58ch] text-lg leading-relaxed text-mist-300">
          {aboutHero.lead}
        </p>
      </Section>

      <Section tone="paper">
        <h2 className="text-[length:var(--text-display-md)] font-medium font-display text-ink-900">
          {history.title}
        </h2>
        <p className="mt-5 max-w-[68ch] text-lg leading-relaxed text-ink-600">
          {history.body}
        </p>
      </Section>

      <Section tone="paper">
        <h2 className="text-[length:var(--text-display-md)] font-medium font-display text-ink-900">
          {manner.title}
        </h2>
        <ul className="mt-8 grid gap-6 md:grid-cols-3">
          {manner.items.map((item) => (
            <li key={item.title}>
              <h3 className="font-sans text-base font-semibold text-ink-900">
                {item.title}
              </h3>
              <p className="mt-1 text-sm text-ink-600">{item.body}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section tone="night">
        <h2 className="text-[length:var(--text-display-md)] font-medium font-display text-mist-100">
          {team.title}
        </h2>
        <ul className="mt-10 grid gap-6 sm:grid-cols-3">
          {team.people.map((person) => (
            <li
              key={person.name}
              className="overflow-hidden rounded-[var(--radius-lg)] border border-navy-700 bg-navy-850"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-navy-950">
                <Image src={person.photo} alt="" fill sizes="(max-width: 640px) 100vw, 33vw" className="object-cover object-[center_24%]" />
              </div>
              <div className="p-6">
              <p className="font-sans text-base font-semibold leading-snug text-mist-100">
                {person.name}
              </p>
              <p className="mt-1 text-sm text-mist-400">{person.role}</p>
              {person.email && (
                <a
                  href={`mailto:${person.email}`}
                  className="mt-2 text-xs text-gold-400 hover:underline"
                >
                  {person.email}
                </a>
              )}
              </div>
            </li>
          ))}
        </ul>
      </Section>

      <Section tone="paper">
        <h2 className="text-[length:var(--text-display-md)] font-medium font-display text-ink-900">
          Feuille de route publique
        </h2>
        <ol className="mt-10 grid gap-y-8 lg:grid-cols-4 lg:gap-x-6">
          {status.roadmap.map((step, i) => (
            <li
              key={step.title}
              className="relative border-l-2 border-ivory-200 pl-6 lg:border-l-0 lg:border-t-2 lg:pl-0 lg:pt-6"
            >
              <span
                aria-hidden
                className={
                  i === 0
                    ? "absolute -left-[7px] top-0 size-3 rounded-full bg-gold-500 shadow-[var(--shadow-seal)] lg:-top-[7px] lg:left-0"
                    : "absolute -left-[5px] top-1.5 size-2 rounded-full bg-ink-600/40 lg:-top-[5px] lg:left-1"
                }
              />
              <p className="font-mono text-[11px] uppercase tracking-wide text-gold-700">
                {step.period}
              </p>
              <h3 className="mt-2 font-sans text-base font-semibold text-ink-900">
                {step.title}
              </h3>
              <p className="mt-1.5 text-sm text-ink-600">{step.text}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section tone="night-deep">
        <h2 className="text-[length:var(--text-display-sm)] font-medium font-display text-mist-100">
          {join.title}
        </h2>
        <p className="mt-4 max-w-[60ch] text-mist-300">{join.text}</p>
        <Link
          href={join.cta.href}
          className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-gold-400 hover:text-gold-300"
        >
          {join.cta.label}
          <ArrowRight aria-hidden className="size-4" />
        </Link>
        <p className="mt-10 border-t border-navy-700 pt-6 font-mono text-xs text-mist-500">
          {claims.companyRegistered ? "Antoka — société immatriculée." : companyInfo.notRegistered}
        </p>
      </Section>
    </>
  );
}
