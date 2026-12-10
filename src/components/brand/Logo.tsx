import * as React from "react";
import { cn } from "@/lib/utils";

/**
 * Logo Antoka vectoriel (candidat D1). Utilise `currentColor` pour permettre
 * le recolor (or sur nuit, navy/or sur papier). Mark + wordmark + lockup.
 */
export function Logo({
  variant = "lockup",
  className,
  title = "Antoka",
}: {
  variant?: "lockup" | "mark" | "wordmark";
  className?: string;
  title?: string;
}) {
  const mark = (
    <g>
      <path
        d="M60 10 102 26 V62 C102 90 82 108 60 116 38 108 18 90 18 62 V26 Z"
        strokeWidth={4}
      />
      <path d="M45 62 60 37 75 62" strokeWidth={9} />
      <path d="M43 92 59 108 93 66" strokeWidth={9} />
      <path d="M93 66 78 66" strokeWidth={9} />
      <path d="M93 66 93 81" strokeWidth={9} />
    </g>
  );

  const wordmark = (
    <g strokeWidth={5.5}>
      <path d="M4 60 22 8 40 60" />
      <path d="M54 60 V8 L88 60 V8" />
      <path d="M102 8 H136" />
      <path d="M119 8 V60" />
      <rect x="150" y="8" width="42" height="52" rx="16" />
      <path d="M208 8 V60" />
      <path d="M242 8 208 36" />
      <path d="M216 30 242 60" />
      <path d="M256 60 274 8 292 60" />
    </g>
  );

  const viewBox =
    variant === "lockup" ? "0 0 460 140" : variant === "mark" ? "0 0 120 140" : "0 0 300 72";

  return (
    <svg
      viewBox={viewBox}
      role="img"
      aria-label={title}
      className={cn("h-8 w-auto", className)}
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {variant === "mark" && mark}
      {variant === "wordmark" && wordmark}
      {variant === "lockup" && (
        <>
          {mark}
          <g transform="translate(150 40) scale(0.9)">{wordmark}</g>
        </>
      )}
    </svg>
  );
}
