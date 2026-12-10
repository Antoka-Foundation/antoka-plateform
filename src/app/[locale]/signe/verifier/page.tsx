import type { Metadata } from "next";
import { Check } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { RichTitle } from "@/components/ui/RichTitle";
import { LinkButton } from "@/components/ui/Button";
import { VerificationPreview } from "@/components/sections/signe/VerificationPreview";
import { buildMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { claims } from "@/config/claims";
import { vHero, vSections, vDemo } from "@/content/fr/signe";

export function generateMetadata(): Metadata {
  return buildMetadata({
    title: "Antoka Signe · Vérifier — Diplômes vérifiables par QR code",
    description:
      "Émettez des diplômes et attestations qu'un QR code permet de vérifier, sans compte. Pour les établissements d'enseignement à Madagascar.",
    path: "/signe/verifier",
  });
}

export default function SigneVerifierPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-navy-900 pb-16 pt-16 lg:pb-20 lg:pt-24">
        <div className="mx-auto w-full max-w-[1240px] px-5 md:px-8 lg:px-12">
          <Breadcrumbs
            items={[
              { label: "Accueil", href: "/" },
              { label: "Antoka Signe", href: "/signe" },
              { label: "Pour les établissements" },
            ]}
          />
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-mist-500">
            {vHero.eyebrow}
          </p>
          <RichTitle
            as="h1"
            text={vHero.title}
            className="mt-6 max-w-[22ch] text-[length:var(--text-display-lg)] font-medium font-display leading-[1.05] text-mist-100"
          />
          <p className="mt-6 max-w-[56ch] text-lg leading-relaxed text-mist-300">
            {vHero.lead}
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <LinkButton href={vHero.primary.href} variant="primary" size="lg">
              {vHero.primary.label}
            </LinkButton>
            <LinkButton href={vHero.secondary.href} variant="secondary" size="lg">
              {vHero.secondary.label}
            </LinkButton>
          </div>
        </div>
      </section>

      {/* Coût des faux diplômes */}
      <Section tone="night-deep">
        <RichTitle
          as="h2"
          text={vSections.cost.title}
          className="text-[length:var(--text-display-sm)] font-medium font-display text-mist-100"
        />
        <p className="mt-4 max-w-[68ch] text-lg leading-relaxed text-mist-300">
          {vSections.cost.body}
        </p>
      </Section>

      {/* Comment ça marche */}
      <Section tone="paper">
        <RichTitle
          as="h2"
          tone="paper"
          text={vSections.how.title}
          className="text-[length:var(--text-display-md)] font-medium font-display text-ink-900"
        />
        <ol className="mt-10 grid gap-6 md:grid-cols-3">
          {vSections.how.steps.map((step, i) => (
            <li key={step.title}>
              <span className="flex size-8 items-center justify-center rounded-full border border-gold-700/40 font-mono text-sm text-gold-700">
                {i + 1}
              </span>
              <h3 className="mt-3 font-sans text-base font-semibold text-ink-900">
                {step.title}
              </h3>
              <p className="mt-1 text-sm text-ink-600">{step.body}</p>
            </li>
          ))}
        </ol>
      </Section>

      {/* Démo */}
      <Section id="demo" tone="night">
        <RichTitle
          as="h2"
          text="Voyez la vérification en *direct*."
          className="text-[length:var(--text-display-md)] font-medium font-display text-mist-100"
        />
        <p className="mt-4 max-w-[64ch] text-mist-300">
          À gauche, un diplôme fictif émis par «&nbsp;{vDemo.original.diploma}
          &nbsp;» ; à droite, la page de résultat telle qu&apos;un recruteur la
          voit. Basculez sur «&nbsp;Document modifié&nbsp;» pour voir la
          détection.
        </p>
        <div className="mt-10">
          <VerificationPreview />
        </div>
      </Section>

      {/* Ce que vous gardez */}
      <Section tone="paper">
        <RichTitle
          as="h2"
          tone="paper"
          text={vSections.keep.title}
          className="text-[length:var(--text-display-md)] font-medium font-display text-ink-900"
        />
        <ul className="mt-8 flex flex-col gap-3">
          {vSections.keep.items.map((item) => (
            <li key={item} className="flex items-start gap-2.5 text-ink-900">
              <Check aria-hidden className="mt-0.5 size-5 shrink-0 text-gold-700" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
        <p className="mt-8 max-w-[64ch] text-sm text-ink-600">
          {claims.showSignePrices
            ? vSections.pricingWithDetails
            : vSections.pricing}
        </p>
      </Section>

      {/* CTA */}
      <Section tone="night-deep" align="center">
        <RichTitle
          as="h2"
          text={vSections.cta.title}
          className="mx-auto max-w-[24ch] text-[length:var(--text-display-md)] font-medium font-display text-mist-100"
        />
        <div className="mt-8">
          <LinkButton href={vSections.cta.href} variant="primary" size="lg">
            {vSections.cta.label}
          </LinkButton>
        </div>
      </Section>
    </>
  );
}
