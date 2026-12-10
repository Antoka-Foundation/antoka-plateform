import { ArrowRight } from "lucide-react";
import { RichTitle } from "@/components/ui/RichTitle";
import { LinkButton } from "@/components/ui/Button";
import { StatusPill, type EvidenceStatus } from "@/components/ui/StatusPill";
import { PaperCard } from "@/components/ui/PaperCard";
import { Scene3D } from "@/components/three/Scene3D";
import { hero } from "@/content/fr/home";

const rows: { label: string; status: EvidenceStatus; meta: string }[] = [
  {
    label: "Existence juridique",
    status: "verified",
    meta: "Source : statuts + registre · 14.11.2026",
  },
  {
    label: "Bénéficiaire effectif",
    status: "partial",
    meta: "Pièce officielle en attente",
  },
  {
    label: "Gérant",
    status: "contradictory",
    meta: "2 sources divergentes",
  },
];

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-navy-900 pb-20 pt-16 lg:pb-28 lg:pt-24">
      <div className="mx-auto grid w-full max-w-[1240px] grid-cols-1 items-center gap-14 px-5 md:px-8 lg:grid-cols-12 lg:gap-10 lg:px-12">
        <div className="lg:col-span-6">
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-mist-500">
            {hero.eyebrow}
          </p>
          <RichTitle
            as="h1"
            text={hero.title}
            className="mt-6 text-[length:var(--text-display-xl)] font-medium font-display leading-[1.02] tracking-[-0.02em] text-mist-100"
          />
          <p className="mt-6 max-w-[52ch] text-lg leading-relaxed text-mist-300">
            {hero.lead}
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <LinkButton href={hero.primaryCta.href} variant="primary" size="lg">
              {hero.primaryCta.label}
            </LinkButton>
            <LinkButton
              href={hero.secondaryCta.href}
              variant="secondary"
              size="lg"
            >
              {hero.secondaryCta.label}
              <ArrowRight aria-hidden className="size-4" />
            </LinkButton>
          </div>
          <p className="mt-8 flex flex-wrap items-center gap-x-3 gap-y-2 font-mono text-xs text-mist-500">
            {hero.proof.map((item, i) => (
              <span key={item} className="inline-flex items-center gap-3">
                {i > 0 && <span className="text-gold-500/60">Λ</span>}
                {item}
              </span>
            ))}
          </p>
        </div>

        <div className="lg:col-span-6">
          <div className="relative mx-auto max-w-[520px]">
            <PaperCard reference="DOS-EX-0001" watermark="EXEMPLE" className="p-5">
              <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-ink-600">
                Dossier de preuve
              </p>
              <p className="mt-1 font-display text-xl text-ink-900">
                EXEMPLE SARL
              </p>
              <ul className="mt-5 divide-y divide-ivory-200">
                {rows.map((row) => (
                  <li
                    key={row.label}
                    className="flex flex-col gap-2 py-3 sm:flex-row sm:items-center sm:justify-between"
                  >
                    <span className="text-sm font-medium text-ink-900">
                      {row.label}
                    </span>
                    <div className="flex flex-wrap items-center gap-2">
                      <StatusPill status={row.status} tone="paper" />
                      <span className="font-mono text-[11px] text-ink-600">
                        {row.meta}
                      </span>
                    </div>
                  </li>
                ))}
              </ul>
            </PaperCard>
            <div className="absolute -bottom-10 -left-8 hidden w-40 lg:block">
              <Scene3D />
            </div>
          </div>
          <p className="mt-6 text-center font-mono text-[11px] text-mist-500 lg:text-left">
            {hero.visualCaption}
          </p>
        </div>
      </div>
    </section>
  );
}
