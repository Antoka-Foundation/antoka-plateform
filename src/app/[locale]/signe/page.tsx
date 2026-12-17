import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Smartphone, ShieldCheck, Lock, Wallet } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { RichTitle } from "@/components/ui/RichTitle";
import { LinkButton } from "@/components/ui/Button";
import { FaqList } from "@/components/ui/FaqList";
import { SignePhoneDemo } from "@/components/sections/signe/SignePhoneDemo";
import { buildMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { softwareAppLd } from "@/lib/jsonld";
import { claims } from "@/config/claims";
import {
  signeMeta,
  gHero,
  gProblem,
  gTriptych,
  gSteps,
  gLegal,
  gWhy,
  gUseCases,
  gPricing,
  gFaq,
  gCta,
} from "@/content/fr/signe";

export function generateMetadata(): Metadata {
  return buildMetadata({
    title: signeMeta.title,
    description: signeMeta.description,
    path: "/signe",
  });
}

const whyIcons = [ShieldCheck, Lock, Smartphone, Wallet, Smartphone, ShieldCheck];

export default function SignePage() {
  return (
    <>
      <JsonLd data={softwareAppLd} />
      {/* G1 — Hero */}
      <section className="relative overflow-hidden bg-navy-900 pb-20 pt-16 lg:pb-28 lg:pt-24">
        <div className="mx-auto grid w-full max-w-[1240px] grid-cols-1 items-center gap-14 px-5 md:px-8 lg:grid-cols-12 lg:px-12">
          <div className="lg:col-span-7">
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-mist-500">
              {gHero.eyebrow}
            </p>
            <RichTitle
              as="h1"
              text={gHero.title}
              className="mt-6 text-[length:var(--text-display-lg)] font-medium font-display leading-[1.05] text-mist-100"
            />
            <p className="mt-6 max-w-[52ch] text-lg leading-relaxed text-mist-300">
              {gHero.lead}
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <LinkButton href={gHero.primary.href} variant="primary" size="lg">
                {gHero.primary.label}
              </LinkButton>
              <LinkButton
                href={gHero.secondary.href}
                variant="secondary"
                size="lg"
              >
                {gHero.secondary.label}
              </LinkButton>
            </div>
            <p className="mt-8 flex flex-wrap items-center gap-x-3 gap-y-2 font-mono text-xs text-mist-500">
              {gHero.proof.map((item, i) => (
                <span key={item} className="inline-flex items-center gap-3">
                  {i > 0 && <span className="text-gold-500/60">Λ</span>}
                  {item}
                </span>
              ))}
            </p>
          </div>
          <div className="lg:col-span-5">
            <SignePhoneDemo />
          </div>
        </div>
      </section>

      {/* G2 — Problème */}
      <Section tone="night-deep">
        <RichTitle
          as="h2"
          text={gProblem.title}
          className="max-w-[62ch] text-[length:var(--text-display-md)] font-medium font-display leading-[1.1] text-mist-100"
        />
        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {gProblem.items.map((item) => (
            <div
              key={item.title}
              className="rounded-[var(--radius-lg)] border border-navy-700 bg-navy-850 p-6"
            >
              <h3 className="font-sans text-lg font-semibold text-mist-100">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-mist-400">
                {item.body}
              </p>
            </div>
          ))}
        </div>
      </Section>

      {/* G3 — Triptyque */}
      <Section tone="paper">
        <p className="font-mono text-xs uppercase tracking-[0.14em] text-gold-700">
          {gTriptych.eyebrow}
        </p>
        <RichTitle
          as="h2"
          tone="paper"
          text={gTriptych.title}
          className="mt-5 text-[length:var(--text-display-md)] font-medium font-display leading-[1.1] text-ink-900"
        />
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {gTriptych.items.map((item) => (
            <div
              key={item.key}
              className="flex flex-col rounded-[var(--radius-lg)] border border-ivory-200 bg-ivory-50 p-6"
            >
              <h3 className="font-display text-2xl text-ink-900">
                {item.title}
              </h3>
              <p className="mt-2 font-sans text-sm font-semibold text-ink-900">
                {item.promise}
              </p>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-600">
                {item.body}
              </p>
              <ul className="mt-4 flex flex-col gap-2">
                {item.points.map((p) => (
                  <li key={p} className="text-sm text-ink-600">
                    • {p}
                  </li>
                ))}
              </ul>
              {"link" in item && item.link && (
                <Link
                  href={item.link.href}
                  className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-gold-700 hover:underline"
                >
                  {item.link.label}
                  <ArrowRight aria-hidden className="size-4" />
                </Link>
              )}
            </div>
          ))}
        </div>
      </Section>

      {/* G4 — Quatre étapes */}
      <Section tone="paper">
        <RichTitle
          as="h2"
          tone="paper"
          text={gSteps.title}
          className="text-[length:var(--text-display-md)] font-medium font-display leading-[1.1] text-ink-900"
        />
        <ol className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {gSteps.steps.map((step, i) => (
            <li key={step.title}>
              <span className="flex size-8 items-center justify-center rounded-full border border-gold-700/40 font-mono text-sm text-gold-700">
                {i + 1}
              </span>
              <h3 className="mt-3 font-sans text-base font-semibold text-ink-900">
                {step.title}
              </h3>
              <p className="mt-1 text-sm leading-relaxed text-ink-600">
                {step.body}
              </p>
            </li>
          ))}
        </ol>
      </Section>

      {/* G5 — Cadre légal */}
      <Section tone="night">
        <p className="font-mono text-xs uppercase tracking-[0.14em] text-mist-500">
          {gLegal.eyebrow}
        </p>
        <RichTitle
          as="h2"
          text={gLegal.title}
          className="mt-5 text-[length:var(--text-display-md)] font-medium font-display leading-[1.1] text-mist-100"
        />
        <p className="mt-6 max-w-[70ch] text-lg leading-relaxed text-mist-300">
          {gLegal.body}
        </p>
        <p className="mt-4 max-w-[70ch] font-mono text-xs text-mist-500">
          {gLegal.disclaimer}
        </p>
        <div className="mt-8 max-w-[70ch] rounded-[var(--radius-lg)] border border-navy-700 bg-navy-850 p-5">
          <p className="text-sm text-mist-300">{gLegal.perspective}</p>
        </div>
      </Section>

      {/* G6 — Pourquoi */}
      <Section tone="night">
        <RichTitle
          as="h2"
          text={gWhy.title}
          className="max-w-[62ch] text-[length:var(--text-display-md)] font-medium font-display leading-[1.1] text-mist-100"
        />
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {gWhy.items.map((item, i) => {
            const Icon = whyIcons[i];
            return (
              <div key={item.title}>
                <Icon aria-hidden className="size-6 text-gold-500" />
                <h3 className="mt-3 font-sans text-base font-semibold text-mist-100">
                  {item.title}
                </h3>
                <p className="mt-1 text-sm text-mist-400">{item.body}</p>
              </div>
            );
          })}
        </div>
      </Section>

      {/* G7 — Cas d'usage */}
      <Section tone="paper">
        <RichTitle
          as="h2"
          tone="paper"
          text={gUseCases.title}
          className="text-[length:var(--text-display-md)] font-medium font-display leading-[1.1] text-ink-900"
        />
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {gUseCases.items.map((item) => (
            <div
              key={item.title}
              className="rounded-[var(--radius-lg)] border border-ivory-200 bg-ivory-50 p-5"
            >
              <h3 className="font-sans text-base font-semibold text-ink-900">
                {item.title}
              </h3>
              <p className="mt-1 text-sm text-ink-600">{item.body}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* G8 — Tarifs */}
      <Section tone="night">
        <RichTitle
          as="h2"
          text={gPricing.title}
          className="text-[length:var(--text-display-md)] font-medium font-display leading-[1.1] text-mist-100"
        />
        {claims.showSignePrices ? (
          <>
            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {gPricing.summary.map((plan) => (
                <div
                  key={plan.name}
                  className={
                    plan.highlight
                      ? "rounded-[var(--radius-lg)] border-2 border-gold-500/40 bg-navy-850 p-5"
                      : "rounded-[var(--radius-lg)] border border-navy-700 bg-navy-850 p-5"
                  }
                >
                  <h3 className="font-sans text-base font-semibold text-mist-100">
                    {plan.name}
                  </h3>
                  <p className="mt-3 font-display text-xl text-gold-400">
                    {plan.price}
                  </p>
                  {plan.suffix && (
                    <p className="font-mono text-[11px] text-mist-500">
                      {plan.suffix}
                    </p>
                  )}
                  <p className="mt-2 text-xs text-mist-400">{plan.desc}</p>
                </div>
              ))}
            </div>
            <div className="mt-6 flex flex-wrap items-center gap-5">
              <LinkButton href={gPricing.cta.href} variant="primary" size="md">
                {gPricing.cta.label}
              </LinkButton>
              <Link
                href={gPricing.link.href}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-gold-400 hover:text-gold-300"
              >
                {gPricing.link.label}
                <ArrowRight aria-hidden className="size-4" />
              </Link>
            </div>
          </>
        ) : (
          <div className="mt-8 max-w-[72ch] rounded-[var(--radius-lg)] border border-gold-500/30 bg-navy-850 p-6">
            <p className="text-sm leading-relaxed text-mist-200">
              {gPricing.fallback}
            </p>
            <LinkButton
              href={gPricing.cta.href}
              variant="primary"
              size="md"
              className="mt-4"
            >
              {gPricing.cta.label}
            </LinkButton>
          </div>
        )}
      </Section>

      {/* G9 — FAQ */}
      <Section tone="night">
        <h2 className="text-[length:var(--text-display-sm)] font-medium font-display text-mist-100">
          Questions fréquentes
        </h2>
        <FaqList items={gFaq.items} className="mt-8 max-w-[820px]" />
      </Section>

      {/* G10 — CTA final */}
      <Section tone="night-deep" align="center">
        <RichTitle
          as="h2"
          text={gCta.title}
          className="text-[length:var(--text-display-md)] font-medium font-display text-mist-100"
        />
        <p className="mx-auto mt-4 max-w-[52ch] text-lg text-mist-300">
          {gCta.text}
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <LinkButton href={gCta.primary.href} variant="primary" size="lg">
            {gCta.primary.label}
          </LinkButton>
          <LinkButton href={gCta.secondary.href} variant="secondary" size="lg">
            {gCta.secondary.label}
          </LinkButton>
        </div>
      </Section>
    </>
  );
}
