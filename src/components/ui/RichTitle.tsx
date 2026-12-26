import * as React from "react";

/** Convertit `*texte*` en accent italique. La couleur suit le ton de la section. */
export function RichTitle({
  text,
  as: Tag = "h2",
  className,
}: {
  text: string;
  as?: React.ElementType;
  className?: string;
}) {
  const parts = text.split(/(\*[^*]+\*)/g).filter(Boolean);
  return (
    <Tag className={className}>
      {parts.map((part, i) =>
        part.startsWith("*") && part.endsWith("*") ? (
          <em key={i}>{part.slice(1, -1)}</em>
        ) : (
          <React.Fragment key={i}>{part}</React.Fragment>
        ),
      )}
    </Tag>
  );
}
