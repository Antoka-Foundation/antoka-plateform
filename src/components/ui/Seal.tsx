"use client";

import * as React from "react";
import { motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

/**
 * Sceau Antoka (2D, SVG). Cercle guilloché + anneau de texte + bouclier coché.
 * `animate="stamp"` : impression du sceau (échelle 1.12 → 1, `ease-seal`),
 * afin de rester fluide sur tout appareil ; la version 3D viendra s'y substituer
 * quand elle est disponible. Voir base/08 §4.10 et docs/02.
 */
export function Seal({
  size = 160,
  animate = "none",
  tone = "night",
  className,
}: {
  size?: number;
  animate?: "none" | "stamp";
  tone?: "night" | "paper";
  className?: string;
}) {
  const reduce = useReducedMotion();
  const doStamp = animate === "stamp" && !reduce;
  const gold = tone === "night" ? "#E4B351" : "#8A6414";

  return (
    <motion.svg
      width={size}
      height={size}
      viewBox="0 0 200 200"
      role="img"
      aria-label="Sceau Antoka"
      className={cn(className)}
      initial={doStamp ? { scale: 1.12, opacity: 0, rotate: -4 } : false}
      whileInView={doStamp ? { scale: 1, opacity: 1, rotate: 0 } : undefined}
      viewport={{ once: true, amount: 0.4 }}
      transition={
        doStamp
          ? { duration: 1.2, ease: [0.34, 1.56, 0.64, 1] }
          : { duration: 0 }
      }
    >
      <defs>
        <path
          id="seal-ring"
          d="M100,100 m-74,0 a74,74 0 1,1 148,0 a74,74 0 1,1 -148,0"
        />
      </defs>

      {/* Guillochis : cercles concentriques fins */}
      <g stroke={gold} fill="none" opacity={0.5}>
        {Array.from({ length: 14 }).map((_, i) => (
          <circle
            key={i}
            cx={100}
            cy={100}
            r={88 - i * 2.4}
            strokeWidth={0.4}
            opacity={0.35 + i * 0.02}
          />
        ))}
      </g>

      {/* Anneau extérieur */}
      <circle
        cx={100}
        cy={100}
        r={92}
        fill="none"
        stroke={gold}
        strokeWidth={1.5}
      />

      {/* Texte circulaire */}
      <text
        fontFamily="var(--font-geist-mono), monospace"
        fontSize="10"
        letterSpacing="3"
        fill={gold}
      >
        <textPath href="#seal-ring" startOffset="0">
          ANTOKA · SCELLÉ · ANTOKA · SCELLÉ · ANTOKA · SCELLÉ ·
        </textPath>
      </text>

      {/* Bouclier + coche */}
      <g transform="translate(100 100)">
        <path
          d="M0,-34 L28,-22 V6 C28,26 14,38 0,44 C-14,38 -28,26 -28,6 V-22 Z"
          fill="none"
          stroke={gold}
          strokeWidth={2.5}
          strokeLinejoin="round"
        />
        <path
          d="M-12,2 L-3,12 L14,-8"
          fill="none"
          stroke={gold}
          strokeWidth={3}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
    </motion.svg>
  );
}
