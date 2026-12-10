"use client";

import * as React from "react";
import dynamic from "next/dynamic";
import { Seal } from "@/components/ui/Seal";
import { cn } from "@/lib/utils";

const Seal3D = dynamic(() => import("./Seal3D"), {
  ssr: false,
  loading: () => <Seal size={220} className="mx-auto" />,
});

function supportsWebGL(): boolean {
  try {
    const canvas = document.createElement("canvas");
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext("webgl") || canvas.getContext("experimental-webgl")),
    );
  } catch {
    return false;
  }
}

/**
 * Conteneur 3D paresseux et « progressive enhancement » :
 * - ne monte la scène WebGL qu'après le premier rendu, si WebGL est disponible
 *   et si `prefers-reduced-motion` n'est pas actif ;
 * - sinon affiche le sceau 2D (identique visuellement en taille).
 * Voir docs/02_DIRECTION_CREATIVE_3D_ANIMATION.md §1.4.
 */
export function Scene3D({ className }: { className?: string }) {
  const [mode, setMode] = React.useState<"fallback" | "3d">("fallback");

  React.useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce || !supportsWebGL()) return;
    const id = requestAnimationFrame(() => setMode("3d"));
    return () => cancelAnimationFrame(id);
  }, []);

  return (
    <div
      className={cn(
        "relative aspect-square w-full overflow-hidden rounded-[var(--radius-xl)]",
        className,
      )}
    >
      {mode === "3d" ? (
        <div aria-hidden className="h-full w-full">
          <Seal3D />
        </div>
      ) : (
        <div className="flex h-full w-full items-center justify-center">
          <Seal size={220} />
        </div>
      )}
    </div>
  );
}
