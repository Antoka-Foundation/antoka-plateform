import * as React from "react";
import { cn } from "@/lib/utils";

/**
 * Convertit `*texte*` en accent italique or (Fraunces). Aucune autre syntaxe.
 * Sur fond nuit → gold-500 ; sur papier → gold-700. Voir base/08 §4.6.
 */
export function RichTitle({
  text,
  tone = "night",
  as: Tag = "h2",
  className,
}: {
  text: string;
  tone?: "night" | "paper";
  as?: React.ElementType;
  className?: string;
}) {
  const parts = text.split(/(\*[^*]+\*)/g).filter(Boolean);
  return (
    <Tag className={cn("text-balance", className)}>
      {parts.map((part, i) => {
        if (part.startsWith("*") && part.endsWith("*")) {
          return (
            <em
              key={i}
              className={cn(
                "font-display italic",
                tone === "night" ? "text-gold-500" : "text-gold-700",
              )}
            >
              {part.slice(1, -1)}
            </em>
          );
        }
        return <React.Fragment key={i}>{part}</React.Fragment>;
      })}
    </Tag>
  );
}
