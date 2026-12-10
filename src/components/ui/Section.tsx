import * as React from "react";
import { cn } from "@/lib/utils";

const toneMap = {
  night: {
    eyebrow: "text-mist-500",
    title: "text-mist-100",
    lead: "text-mist-300",
    bg: "bg-navy-900",
  },
  "night-deep": {
    eyebrow: "text-mist-500",
    title: "text-mist-100",
    lead: "text-mist-300",
    bg: "bg-navy-950",
  },
  paper: {
    eyebrow: "text-gold-700",
    title: "text-ink-900",
    lead: "text-ink-600",
    bg: "bg-ivory-100",
  },
} as const;

export type SectionTone = keyof typeof toneMap;

/**
 * Coquille de section : gère le fond (nuit / nuit-profonde / papier), les
 * espacements verticaux et les couleurs de texte selon le ton. Voir base/08 §4.5.
 */
export function Section({
  id,
  tone = "night",
  eyebrow,
  title,
  lead,
  align = "left",
  className,
  children,
}: {
  id?: string;
  tone?: SectionTone;
  eyebrow?: string;
  title?: React.ReactNode;
  lead?: string;
  align?: "left" | "center";
  className?: string;
  children?: React.ReactNode;
}) {
  const t = toneMap[tone];
  return (
    <section
      id={id}
      className={cn(
        t.bg,
        "py-10 lg:py-20",
        "[&_a]:transition-colors",
        className,
      )}
    >
      <div className="mx-auto w-full max-w-[1240px] px-5 md:px-8 lg:px-12">
        {(eyebrow || title || lead) && (
          <div
            className={cn(
              "mb-6 flex flex-col gap-4 lg:mb-12",
              align === "center" && "items-center text-center",
            )}
          >
            {eyebrow && (
              <p
                className={cn(
                  "font-mono text-xs uppercase tracking-[0.14em]",
                  t.eyebrow,
                )}
              >
                {eyebrow}
              </p>
            )}
            {title && (
              <div className={cn("text-4xl font-medium font-display", t.title)}>
                {title}
              </div>
            )}
            {lead && (
              <p
                className={cn(
                  "max-w-[64ch] text-lg leading-relaxed",
                  t.lead,
                  align === "center" && "mx-auto",
                )}
              >
                {lead}
              </p>
            )}
          </div>
        )}
        {children}
      </div>
    </section>
  );
}
