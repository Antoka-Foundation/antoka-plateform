import { PaperCard } from "@/components/ui/PaperCard";
import { StatusPill, type EvidenceStatus } from "@/components/ui/StatusPill";
import { eFamilies } from "@/content/fr/evidence-operator";

const statuses: EvidenceStatus[] = [
  "verified",
  "verified",
  "verified",
  "verified",
  "partial",
  "partial",
  "verified",
  "contradictory",
];

/** Couverture de dossier de preuve (aperçu du livrable). Voir base/05 E1. */
export function DossierCoverMock() {
  return (
    <PaperCard reference="DOS-EX-0001" watermark="EXEMPLE" className="p-5">
      <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-ink-600">
        Dossier de preuve · Formule Standard
      </p>
      <p className="mt-1 font-display text-2xl text-ink-900">EXEMPLE SARL</p>
      <p className="mt-1 text-xs text-ink-600">
        Société à responsabilité limitée · Antananarivo
      </p>

      <ul className="mt-5 divide-y divide-ivory-200">
        {eFamilies.items.map((family, i) => (
          <li
            key={family.n}
            className="flex items-center justify-between gap-3 py-2.5"
          >
            <span className="flex items-center gap-2.5 text-sm text-ink-900">
              <span className="font-mono text-[11px] text-ink-600">
                {family.n}
              </span>
              {family.title}
            </span>
            <StatusPill status={statuses[i]} tone="paper" />
          </li>
        ))}
      </ul>

      <p className="mt-4 border-t border-ivory-200 pt-3 font-mono text-[11px] text-ink-600">
        Établi par A-07 · Revu par R-02 · Données fictives
      </p>
    </PaperCard>
  );
}
