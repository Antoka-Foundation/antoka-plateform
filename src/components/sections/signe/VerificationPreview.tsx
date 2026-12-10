"use client";

import * as React from "react";
import { Check, X } from "lucide-react";
import { PaperCard } from "@/components/ui/PaperCard";
import { vDemo } from "@/content/fr/signe";
import { cn } from "@/lib/utils";

/** Démo de vérification d'un diplôme : bascule « original / modifié ». */
export function VerificationPreview() {
  const [modified, setModified] = React.useState(false);
  const data = modified ? vDemo.modified : vDemo.original;

  return (
    <div>
      <div className="mb-6 inline-flex items-center gap-3 rounded-full border border-navy-700 bg-navy-850 p-1">
        <span
          className={cn(
            "px-3 py-1.5 text-sm",
            !modified ? "text-mist-100" : "text-mist-500",
          )}
        >
          Document original
        </span>
        <button
          type="button"
          role="switch"
          aria-checked={modified}
          aria-label="Voir un document modifié"
          onClick={() => setModified((v) => !v)}
          className={cn(
            "relative h-6 w-11 rounded-full transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-400",
            modified ? "bg-contradictory-dark" : "bg-navy-600",
          )}
        >
          <span
            aria-hidden
            className={cn(
              "absolute top-0.5 size-5 rounded-full bg-ivory-50 transition-[left] duration-280",
              modified ? "left-[22px]" : "left-0.5",
            )}
          />
        </button>
        <span
          className={cn(
            "px-3 py-1.5 text-sm",
            modified ? "text-mist-100" : "text-mist-500",
          )}
        >
          Document modifié
        </span>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <PaperCard reference="DIPLÔME" watermark="EXEMPLE" className="p-6">
          <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-ink-600">
            {data.diploma}
          </p>
          <p className="mt-2 font-display text-xl text-ink-900">{data.line}</p>
          <p className="mt-1 text-sm text-ink-600">{data.name}</p>
          <p
            className={cn(
              "mt-4 inline-block rounded-[var(--radius-sm)] px-2 py-1 font-mono text-xs",
              modified
                ? "bg-contradictory-light/15 text-contradictory-light"
                : "bg-verified-light/10 text-verified-light",
            )}
          >
            {modified ? "Mention modifiée" : "Document scellé"}
          </p>
        </PaperCard>

        <div
          aria-live="polite"
          className={cn(
            "flex flex-col justify-center rounded-[var(--radius-lg)] border p-6",
            modified
              ? "border-contradictory-dark/40 bg-contradictory-dark/10"
              : "border-verified-dark/40 bg-verified-dark/10",
          )}
        >
          <span
            className={cn(
              "flex size-12 items-center justify-center rounded-full",
              modified
                ? "bg-contradictory-dark/20 text-contradictory-dark"
                : "bg-verified-dark/20 text-verified-dark",
            )}
          >
            {modified ? (
              <X aria-hidden className="size-6" />
            ) : (
              <Check aria-hidden className="size-6" />
            )}
          </span>
          <p className="mt-4 text-lg font-semibold text-mist-100">
            {data.result}
          </p>
          <p className="mt-1 text-sm text-mist-300">{data.details}</p>
        </div>
      </div>
    </div>
  );
}
