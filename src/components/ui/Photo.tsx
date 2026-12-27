import type { CSSProperties } from "react";
import media from "@/config/media.json";

type Entry = { id: string; width: number; height: number; widths: number[] };

/**
 * Photo servie en fichiers déjà préparés par scripts/images.mjs : aucune
 * conversion pendant la visite, donc aucune attente pour le premier lecteur.
 */
export function Photo({
  src,
  alt,
  sizes,
  eager = false,
  style,
}: {
  /** Original, tel que cité dans le contenu. */
  src: string;
  alt: string;
  sizes: string;
  eager?: boolean;
  style?: CSSProperties;
}) {
  const entry = (media as Record<string, Entry>)[src];
  if (!entry)
    throw new Error(`${src} : ajouter la photo à scripts/images.mjs.`);
  const { id, width, height, widths } = entry;
  const set = (type: string) =>
    widths.map((w) => `/media/${id}-${w}.${type} ${w}w`).join(", ");
  return (
    <picture>
      <source type="image/avif" srcSet={set("avif")} sizes={sizes} />
      <img
        src={`/media/${id}-${widths[1]}.webp`}
        srcSet={set("webp")}
        sizes={sizes}
        alt={alt}
        width={width}
        height={height}
        loading={eager ? "eager" : "lazy"}
        decoding="async"
        style={style}
      />
    </picture>
  );
}
