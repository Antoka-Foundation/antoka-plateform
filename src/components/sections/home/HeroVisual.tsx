"use client";

import * as React from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import { StatusPill, type EvidenceStatus } from "@/components/ui/StatusPill";
import { PaperCard } from "@/components/ui/PaperCard";
import { AntokaSeal } from "@/components/brand/AntokaSeal";

const rows: { label: string; status: EvidenceStatus; meta: string }[] = [
  {
    label: "Existence juridique",
    status: "verified",
    meta: "Source : statuts + registre",
  },
  { label: "Bénéficiaire effectif", status: "partial", meta: "Pièce en attente" },
  { label: "Gérant", status: "contradictory", meta: "2 sources divergentes" },
];

function usePrefersFinePointer(): boolean {
  return React.useSyncExternalStore(
    (onChange) => {
      const mq = window.matchMedia("(pointer: fine)");
      mq.addEventListener("change", onChange);
      return () => mq.removeEventListener("change", onChange);
    },
    () => window.matchMedia("(pointer: fine)").matches,
    () => false,
  );
}

/**
 * Scène produit du hero : parallaxe (scroll) + inclinaison (pointeur) animées
 * au ressort. La scène est visible sans JS ni WebGL (l'animation n'ajoute que
 * du mouvement, jamais de masquage). Repli statique si mouvement réduit.
 */
export function HeroVisual() {
  const ref = React.useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const fine = usePrefersFinePointer();
  const interactive = !reduce && fine;
  const p = reduce ? 0 : 1;

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const cardY = useTransform(scrollYProgress, (v) => (v * 80 - 40) * p);
  const cardTilt = useTransform(scrollYProgress, (v) => (v * 12 - 6) * p);
  const sealY = useTransform(scrollYProgress, (v) => (30 - v * 100) * p);

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 140, damping: 16 });
  const sy = useSpring(my, { stiffness: 140, damping: 16 });
  const rotateY = useTransform([cardTilt, sx], ([t, x]) => (t as number) + (x as number) * 9);
  const rotateX = useTransform(sy, (y) => (y as number) * -7);

  function onMove(event: React.PointerEvent) {
    if (!interactive || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    mx.set((event.clientX - rect.left) / rect.width - 0.5);
    my.set((event.clientY - rect.top) / rect.height - 0.5);
  }
  function onLeave() {
    mx.set(0);
    my.set(0);
  }

  return (
    <div
      ref={ref}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      className="ant-in ant-perspective relative mx-auto w-full max-w-[440px]"
      aria-hidden
    >
      <div className="ant-preserve-3d relative">
        {/* Carte dossier inclinée */}
        <motion.div
          className="ant-preserve-3d relative z-10 will-change-transform"
          style={{ rotateX, rotateY, y: cardY, transformPerspective: 1000 }}
        >
          <PaperCard watermark="EXEMPLE" className="p-5">
            <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-ink-600">
              Dossier de preuve
            </p>
            <p className="mt-1 font-display text-2xl text-ink-900">
              EXEMPLE SARL
            </p>
            <p className="mt-1 text-xs text-ink-600">
              Société à responsabilité limitée · Antananarivo
            </p>
            <ul className="ant-rows mt-5 flex flex-col gap-2.5">
              {rows.map((row) => (
                <li
                  key={row.label}
                  className="flex items-center justify-between gap-2 rounded-[var(--radius-sm)] bg-ivory-100 px-3 py-2"
                >
                  <span className="text-sm font-medium text-ink-900">
                    {row.label}
                  </span>
                  <StatusPill status={row.status} tone="paper" />
                </li>
              ))}
            </ul>
          </PaperCard>
        </motion.div>

        {/* Sceau 3D flottant */}
        <motion.div
          className="absolute -right-10 -top-16 z-20 h-32 w-32 md:h-36 md:w-36"
          style={{ y: sealY }}
        >
          <AntokaSeal
            id="hero-seal"
            float
            className="drop-shadow-[0_16px_36px_rgba(0,0,0,0.45)]"
          />
        </motion.div>

      </div>

      <p className="sr-only">
        Aperçu d&apos;un dossier de preuve fictif : trois lignes portant un statut
        (Vérifié, Partiel, Contradictoire), un sceau doré et la mention de revue
        par un second réviseur. Données fictives.
      </p>
    </div>
  );
}
