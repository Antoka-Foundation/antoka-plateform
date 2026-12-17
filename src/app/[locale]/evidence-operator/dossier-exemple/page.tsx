import type { Metadata } from "next";
import { AlertTriangle } from "lucide-react";
import { StatusPill } from "@/components/ui/StatusPill";
import { SampleDossierExplorer } from "@/components/sections/evidence/SampleDossierExplorer";
import { buildMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import {
  sampleDossier,
  sampleCounts,
  sampleCopy,
  type SampleStatus,
} from "@/content/fr/sample-dossier";

export function generateMetadata(): Metadata {
  return buildMetadata({
    title: "Exemple de dossier de preuve — Antoka Evidence Operator",
    description:
      "Parcourez un dossier de preuve fictif complet : 21 attributs, quatre statuts, pièce, source, date et règle pour chaque ligne.",
    path: "/evidence-operator/dossier-exemple",
  });
}

const validStatuses: (SampleStatus | "all")[] = [
  "all",
  "verified",
  "partial",
  "unverifiable",
  "contradictory",
];

export default async function SampleDossierPage({
  searchParams,
}: {
  searchParams: Promise<{ attr?: string; statut?: string }>;
}) {
  const sp = await searchParams;
  const initialStatus = validStatuses.includes(
    sp.statut as SampleStatus | "all",
  )
    ? (sp.statut as SampleStatus | "all")
    : "all";

  return (
    <section className="bg-navy-900 pb-20 pt-10 lg:pt-14">
      <div className="mx-auto w-full max-w-[1240px] px-5 md:px-8 lg:px-12">
        <Breadcrumbs
          items={[
            { label: "Accueil", href: "/" },
            { label: "Evidence Operator", href: "/evidence-operator" },
            { label: "Dossier exemple" },
          ]}
        />
        {/* Bandeau permanent — données fictives */}
        <div className="flex items-start gap-3 rounded-[var(--radius-md)] border border-partial-dark/40 bg-partial-dark/10 p-3 text-sm text-partial-dark">
          <AlertTriangle aria-hidden className="mt-0.5 size-4 shrink-0" />
          <p>
            <strong>{sampleCopy.fiction}</strong> Cette entreprise n&apos;existe
            pas. Ce dossier illustre la forme et la méthode d&apos;un dossier de
            preuve Antoka.
          </p>
        </div>

        {/* En-tête du dossier */}
        <div className="mt-8 flex flex-col gap-4 border-b border-navy-700 pb-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-mist-500">
              Dossier de preuve · Réf. {sampleDossier.reference} · Formule
              Standard
            </p>
            <h1 className="mt-2 font-display text-3xl text-mist-100">
              {sampleCopy.title}
            </h1>
            <p className="text-xl mt-2">{sampleDossier.entity.name}</p>
            <p className="mt-1 text-sm text-mist-400">
              {sampleDossier.entity.form} · {sampleDossier.entity.city}
            </p>
            <p className="mt-1 font-mono text-[11px] text-mist-500">
              Établi par Analyste {sampleDossier.analyst} · Revu par Réviseur{" "}
              {sampleDossier.reviewer} · Clôturé le {sampleDossier.closedAt}{" "}
              (fictif)
            </p>
          </div>
        </div>

        {/* Synthèse des statuts */}
        <div className="mt-6 flex flex-wrap items-center gap-3">
          <StatusPill status="verified" />
          <span className="font-mono text-xs text-mist-400">
            {sampleCounts.verified}
          </span>
          <StatusPill status="partial" />
          <span className="font-mono text-xs text-mist-400">
            {sampleCounts.partial}
          </span>
          <StatusPill status="unverifiable" />
          <span className="font-mono text-xs text-mist-400">
            {sampleCounts.unverifiable}
          </span>
          <StatusPill status="contradictory" />
          <span className="font-mono text-xs text-mist-400">
            {sampleCounts.contradictory}
          </span>
          <span className="font-mono text-xs text-mist-500">
            = {sampleCounts.total} attributs
          </span>
        </div>

        <div className="mt-8">
          <SampleDossierExplorer
            initialAttr={sp.attr}
            initialStatus={initialStatus}
          />
        </div>
      </div>
    </section>
  );
}
