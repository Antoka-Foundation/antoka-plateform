import type { Metadata } from "next";
import { AlertTriangle } from "lucide-react";
import { StatusPill } from "@/components/ui/StatusPill";
import { SampleDossierExplorer } from "@/components/sections/evidence/SampleDossierExplorer";
import { buildMetadata } from "@/lib/seo";
import { PageBanner } from "@/components/layout/PageBanner";
import s from "@/components/landing/editorial.module.css";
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
    <div className={s.page}>
      <PageBanner
        crumb={sampleCopy.crumb}
        parent={{ label: "Evidence Operator", href: "/evidence-operator" }}
        title={sampleCopy.title}
        lead={`${sampleDossier.entity.name} · ${sampleDossier.entity.form} · ${sampleDossier.entity.city}`}
      >
        <dl className="mt-8 flex flex-wrap gap-x-12 gap-y-4 font-mono text-[0.86rem] text-mist-300">
          {[
            [sampleCopy.reference, sampleDossier.reference],
            [sampleCopy.analyst, sampleDossier.analyst],
            [sampleCopy.reviewer, sampleDossier.reviewer],
            [sampleCopy.closed, sampleDossier.closedAt],
          ].map(([label, value]) => (
            <div key={label}>
              <dt className="text-mist-400">{label}</dt>
              <dd className="text-white">{value}</dd>
            </div>
          ))}
        </dl>
      </PageBanner>
      <section className={s.wrap}>
        {/* Bandeau permanent — données fictives */}
        <div className={`${s.note} flex items-start gap-3`}>
          <AlertTriangle
            aria-hidden
            className="mt-1 size-4 shrink-0 text-partial-light"
          />
          <div>
            <strong>{sampleCopy.fiction}</strong> {sampleCopy.notice}
          </div>
        </div>
        <dl className="my-10 grid grid-cols-2 gap-y-6 border-y border-line py-6 md:grid-cols-4">
          {(
            ["verified", "partial", "unverifiable", "contradictory"] as const
          ).map((status) => (
            <div
              key={status}
              className="flex flex-col-reverse items-start gap-2"
            >
              <dt>
                <StatusPill status={status} tone="paper" />
              </dt>
              <dd className="font-display text-4xl text-ink-900">
                {sampleCounts[status]}
              </dd>
            </div>
          ))}
        </dl>
        <SampleDossierExplorer
          initialAttr={sp.attr}
          initialStatus={initialStatus}
        />
      </section>
    </div>
  );
}
