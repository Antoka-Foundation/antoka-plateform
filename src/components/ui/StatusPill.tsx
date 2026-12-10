import * as React from "react";
import { Check, CircleDashed, Contrast, ArrowLeftRight } from "lucide-react";
import { cn } from "@/lib/utils";

export type EvidenceStatus =
  | "verified"
  | "partial"
  | "unverifiable"
  | "contradictory"
  | "revoked"
  | "notfound";

const config: Record<
  EvidenceStatus,
  {
    label: string;
    Icon: React.ElementType;
    dark: string;
    light: string;
  }
> = {
  verified: {
    label: "Vérifié",
    Icon: Check,
    dark: "border-verified-dark/30 bg-verified-dark/12 text-verified-dark",
    light: "border-verified-light/30 bg-verified-light/10 text-verified-light",
  },
  partial: {
    label: "Partiel",
    Icon: Contrast,
    dark: "border-partial-dark/30 bg-partial-dark/12 text-partial-dark",
    light: "border-partial-light/30 bg-partial-light/10 text-partial-light",
  },
  unverifiable: {
    label: "Non vérifiable",
    Icon: CircleDashed,
    dark: "border-unverifiable-dark/30 bg-unverifiable-dark/12 text-unverifiable-dark",
    light:
      "border-unverifiable-light/30 bg-unverifiable-light/10 text-unverifiable-light",
  },
  contradictory: {
    label: "Contradictoire",
    Icon: ArrowLeftRight,
    dark: "border-contradictory-dark/30 bg-contradictory-dark/12 text-contradictory-dark",
    light:
      "border-contradictory-light/30 bg-contradictory-light/10 text-contradictory-light",
  },
  revoked: {
    label: "Révoqué",
    Icon: ArrowLeftRight,
    dark: "border-contradictory-dark/30 bg-contradictory-dark/12 text-contradictory-dark",
    light:
      "border-contradictory-light/30 bg-contradictory-light/10 text-contradictory-light",
  },
  notfound: {
    label: "Introuvable",
    Icon: CircleDashed,
    dark: "border-unverifiable-dark/30 bg-unverifiable-dark/12 text-unverifiable-dark",
    light:
      "border-unverifiable-light/30 bg-unverifiable-light/10 text-unverifiable-light",
  },
};

/**
 * Pastille de statut de preuve : icône + libellé, jamais la couleur seule.
 * Le statut est annoncé intégralement pour les lecteurs d'écran. Voir base/08 §4.8.
 */
export function StatusPill({
  status,
  tone = "night",
  className,
}: {
  status: EvidenceStatus;
  tone?: "night" | "paper";
  className?: string;
}) {
  const c = config[status];
  const Icon = c.Icon;
  return (
    <span
      aria-label={`Statut : ${c.label}`}
      className={cn(
        "inline-flex h-6 items-center gap-1.5 rounded-[var(--radius-sm)] border px-2 font-sans text-[13px] font-medium",
        tone === "night" ? c.dark : c.light,
        className,
      )}
    >
      <Icon aria-hidden className="size-3.5" strokeWidth={2.25} />
      {c.label}
    </span>
  );
}
