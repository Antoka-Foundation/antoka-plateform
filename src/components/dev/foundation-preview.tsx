import { Section } from "@/components/ui/Section";
import { RichTitle } from "@/components/ui/RichTitle";
import { Button, LinkButton } from "@/components/ui/Button";
import { StatusPill } from "@/components/ui/StatusPill";
import { Seal } from "@/components/ui/Seal";
import { Scene3D } from "@/components/three/Scene3D";

const palette = [
  { name: "navy-950", cls: "bg-navy-950" },
  { name: "navy-900", cls: "bg-navy-900" },
  { name: "navy-850", cls: "bg-navy-850" },
  { name: "navy-700", cls: "bg-navy-700" },
  { name: "gold-500", cls: "bg-gold-500" },
  { name: "gold-400", cls: "bg-gold-400" },
  { name: "gold-700", cls: "bg-gold-700" },
  { name: "ivory-100", cls: "bg-ivory-100" },
  { name: "ink-600", cls: "bg-ink-600" },
  { name: "mist-300", cls: "bg-mist-300" },
];

/**
 * Aperçu interne des fondations (Sprint 0) : tokens, typographie, boutons,
 * pastilles de statut, sceau 2D et scène 3D. À remplacer par la vraie accueil
 * au Sprint 2. Non indexé.
 */
export function FoundationPreview() {
  return (
    <>
      <Section
        tone="night"
        eyebrow="SPRINT 0 · FONDATIONS"
        title={
          <RichTitle text="La preuve que l'on peut *expliquer*." as="h1" />
        }
        lead="Aperçu interne du design system Antoka : couleurs nuit & or, papier ivoire, typographie éditoriale, statuts de preuve et sceau 3D."
      >
        <div className="flex flex-wrap items-center gap-3">
          <Button variant="primary" size="lg">
            Demander une démo
          </Button>
          <LinkButton href="#tokens" variant="secondary" size="lg">
            Voir les tokens
          </LinkButton>
        </div>
      </Section>

      <Section
        id="logo"
        tone="night-deep"
        eyebrow="LOGO — CANDIDAT"
        title={<RichTitle text="Le bouclier et le *mot-symbole*." as="h2" />}
        lead="Monogramme, nom et signature horizontale Antoka."
      >
        <div className="grid items-center gap-8 md:grid-cols-3">
          <div className="flex flex-col items-center gap-3 rounded-[var(--radius-lg)] border border-navy-700 bg-navy-850 p-8">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/brand/antoka-mark.svg"
              alt="Mark Antoka"
              className="h-28"
            />
            <span className="font-mono text-xs text-mist-500">mark</span>
          </div>
          <div className="flex flex-col items-center gap-3 rounded-[var(--radius-lg)] border border-navy-700 bg-navy-850 p-8">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/brand/antoka-wordmark.svg"
              alt="Wordmark ANTOKA"
              className="h-10"
            />
            <span className="font-mono text-xs text-mist-500">wordmark</span>
          </div>
          <div className="flex flex-col items-center gap-3 rounded-[var(--radius-lg)] border border-navy-700 bg-navy-850 p-8">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/brand/antoka-lockup-horizontal.svg"
              alt="Lockup horizontal Antoka"
              className="h-14"
            />
            <span className="font-mono text-xs text-mist-500">lockup</span>
          </div>
        </div>
      </Section>

      <Section
        id="tokens"
        tone="paper"
        eyebrow="TOKENS"
        title={<RichTitle text="Couleurs & *surfaces*." as="h2" tone="paper" />}
      >
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-5">
          {palette.map((c) => (
            <div key={c.name} className="flex flex-col gap-2">
              <div
                className={`${c.cls} h-16 rounded-[var(--radius-md)] border border-ink-900/10`}
              />
              <span className="font-mono text-xs text-ink-600">{c.name}</span>
            </div>
          ))}
        </div>
      </Section>

      <Section
        tone="paper"
        eyebrow="TYPOGRAPHIE"
        title={
          <RichTitle
            text="Fraunces, Geist, Geist *Mono*."
            as="h2"
            tone="paper"
          />
        }
      >
        <div className="space-y-6">
          <p className="font-display text-display-lg text-ink-900">
            Titre display — un serif éditorial
          </p>
          <p className="font-sans text-lg text-ink-900">
            Texte courant en Geist Sans, net et contemporain, lisible sur
            mobile.
          </p>
          <p className="font-mono text-sm text-ink-600">
            Réf. DOS-EX-0001 · Vérifié le 14.11.2026 · Règle R-REP-02
          </p>
        </div>
      </Section>

      <Section
        tone="night"
        eyebrow="STATUTS"
        title={<RichTitle text="Quatre statuts, jamais de *score*." as="h2" />}
      >
        <div className="flex flex-wrap gap-3">
          <StatusPill status="verified" />
          <StatusPill status="partial" />
          <StatusPill status="unverifiable" />
          <StatusPill status="contradictory" />
        </div>
      </Section>

      <Section
        tone="night-deep"
        eyebrow="SCEAU"
        title={<RichTitle text="Le sceau *s'imprime*." as="h2" />}
        lead="Version 2D animée (Motion) à gauche, scène 3D paresseuse à droite. La 3D retombe sur la 2D si WebGL indisponible ou si le mouvement est réduit."
      >
        <div className="grid items-center gap-10 md:grid-cols-2">
          <div className="flex justify-center">
            <Seal size={220} animate="stamp" />
          </div>
          <Scene3D className="mx-auto max-w-[360px]" />
        </div>
      </Section>
    </>
  );
}
