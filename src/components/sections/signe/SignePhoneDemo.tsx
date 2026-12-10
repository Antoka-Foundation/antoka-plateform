import { QrCode, Check } from "lucide-react";
import { Seal } from "@/components/ui/Seal";

/**
 * Maquette de téléphone « Antoka Signe » (base/06 G1). Rendu statique de
 * l'état final (signé + scellé), avec le sceau 2D animé. Pas de boucle
 * automatique → aucune exigence de pause (WCAG 2.2.2 satisfaite).
 */
export function SignePhoneDemo() {
  return (
    <div className="mx-auto w-[248px] rounded-[38px] border border-navy-600 bg-navy-950 p-3 shadow-[var(--shadow-card)]">
      <div className="rounded-[30px] bg-navy-900 p-4">
        <div className="flex items-center justify-between">
          <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-mist-500">
            Antoka Signe
          </span>
          <span className="size-1.5 rounded-full bg-verified-dark" />
        </div>

        <div className="mt-4 rounded-[var(--radius-sm)] border border-navy-700 bg-navy-850 p-3">
          <p className="text-xs font-semibold text-mist-100">
            Contrat de prestation
          </p>
          <p className="mt-0.5 font-mono text-[10px] text-mist-500">3 pages</p>
        </div>

        <ul className="mt-3 flex flex-col gap-2 text-[11px] text-mist-400">
          <li className="flex items-center gap-2">
            <Check aria-hidden className="size-3.5 text-verified-dark" /> Lu et
            accepté
          </li>
          <li className="flex items-center gap-2">
            <Check aria-hidden className="size-3.5 text-verified-dark" /> Code
            SMS confirmé
          </li>
        </ul>

        <div className="mt-4 flex flex-col items-center rounded-[var(--radius-sm)] bg-navy-850 py-4">
          <Seal size={92} animate="stamp" />
          <p className="mt-2 text-xs font-semibold text-verified-dark">
            Signé et scellé
          </p>
        </div>

        <div className="mt-4 flex items-center justify-center gap-2 rounded-[var(--radius-sm)] border border-navy-700 py-3">
          <QrCode aria-hidden className="size-8 text-mist-300" />
          <span className="font-mono text-[10px] text-mist-500">
            Vérifiable par QR
          </span>
        </div>
      </div>
    </div>
  );
}
