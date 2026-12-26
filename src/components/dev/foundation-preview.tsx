import { PageBanner } from "@/components/layout/PageBanner";
import { Provenance } from "@/components/landing/Provenance";
import { DocumentSheet } from "@/components/landing/Editorial";
import { StatusPill } from "@/components/ui/StatusPill";
import s from "@/components/landing/editorial.module.css";

const palette = [
  ["Nuit", "#0B1627", "La marque : bandeaux, en-tête, pied de page"],
  ["Or", "#DCBA7F", "Action principale sur la nuit, fil et nœuds"],
  ["Brume", "#EEF4F8", "Zones d’explication et de saisie"],
  ["Bronze", "#785721", "Repères et liens sur fond clair"],
];

/** Aperçu interne du système « Le fil de la preuve ». Non indexé. */
export function FoundationPreview() {
  return (
    <div className={s.page}>
      <PageBanner
        crumb="Styleguide"
        title="Le fil de la *preuve*."
        lead="Référence interne : palette du Brand Book V4, typographie, fil, documents et statuts."
      />
      <section className={s.wrap}>
        <h2>Palette</h2>
        <ul
          className={s.columns}
          style={{ "--cols": 4 } as React.CSSProperties}
        >
          {palette.map(([name, hex, use]) => (
            <li key={hex}>
              <div className="mb-4 h-24 border" style={{ background: hex }} />
              <h3>{name}</h3>
              <p className="font-mono text-sm">{hex}</p>
              <p>{use}</p>
            </li>
          ))}
        </ul>
      </section>
      <section className={s.split}>
        <h2>Typographie</h2>
        <div className={s.entries}>
          <div>
            <p className="font-display text-4xl !text-ink-900">
              Source Serif, pour les titres
            </p>
          </div>
          <div>
            <p>Geist Sans, pour le texte courant et l’interface.</p>
          </div>
          <div>
            <p className="font-mono text-sm">
              Geist Mono, pour les références de pièces : Mandat, art. 4
            </p>
          </div>
        </div>
      </section>
      <div className={s.night}>
        <section className={s.wrap}>
          <h2>Le fil et le document</h2>
          <div className="mt-12 grid items-start gap-16 lg:grid-cols-2">
            <Provenance />
            <DocumentSheet />
          </div>
        </section>
      </div>
      <section className={s.split}>
        <h2>Statuts</h2>
        <div className="flex flex-wrap gap-3">
          <StatusPill tone="paper" status="verified" />
          <StatusPill tone="paper" status="partial" />
          <StatusPill tone="paper" status="unverifiable" />
          <StatusPill tone="paper" status="contradictory" />
        </div>
      </section>
    </div>
  );
}
