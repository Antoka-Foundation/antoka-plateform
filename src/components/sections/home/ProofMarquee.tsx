const items = [
  "Chaque information a une source",
  "Revue à quatre yeux",
  "Aucun score",
  "Vérifiable sans nous croire",
  "Données à Madagascar",
  "Statuts explicites",
  "Madagascar d'abord",
];

/**
 * Bandeau de preuves défilant (marquee CSS). Décoratif : doublé et masqué aux
 * lecteurs d'écran. S'arrête au survol et si `prefers-reduced-motion`.
 */
export function ProofMarquee() {
  return (
    <div
      aria-hidden
      className="ant-marquee relative overflow-hidden border-y border-gold-500/10 bg-navy-950 py-3"
    >
      <div className="ant-marquee-track items-center gap-8 whitespace-nowrap font-mono text-[11px] uppercase tracking-[0.2em] text-mist-500">
        {[...items, ...items].map((item, i) => (
          <span key={i} className="flex items-center gap-8">
            <span className="text-gold-500/60">Λ</span>
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}
