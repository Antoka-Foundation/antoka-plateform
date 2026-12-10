import * as React from "react";
import { cn } from "@/lib/utils";

/**
 * Surface « document » ivoire posée sur la nuit (base/03 §8). Rayon 4 px,
 * shadow-paper, référence en mono, filigrane EXEMPLE optionnel.
 */
export function PaperCard({
  reference,
  watermark,
  ledger = false,
  className,
  children,
}: {
  reference?: string;
  watermark?: string;
  ledger?: boolean;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-[var(--radius-paper)] bg-ivory-50 text-ink-900 shadow-[var(--shadow-paper)]",
        ledger && "bg-ivory-100",
        className,
      )}
    >
      {reference && (
        <div className="absolute right-4 top-3 font-mono text-[11px] tracking-wide text-ink-600">
          {reference}
        </div>
      )}
      {watermark && (
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 flex items-center justify-center"
        >
          <span className="-rotate-[24deg] font-mono text-2xl font-semibold uppercase tracking-[0.2em] text-navy-900/5">
            {watermark}
          </span>
        </div>
      )}
      {children}
    </div>
  );
}
