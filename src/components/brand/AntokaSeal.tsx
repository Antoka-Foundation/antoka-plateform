import { cn } from "@/lib/utils";

/**
 * Sceau Antoka « 2.5D » : anneau guilloché, texte circulaire, bouclier + Λ coche,
 * rendu par dégradés et ombres (profondeur), sans WebGL. Flottement et rotation
 * du guilloché très lents, désactivés si mouvement réduit (voir globals.css).
 */
export function AntokaSeal({
  className,
  float = false,
  spin = true,
  id = "antoka-seal",
}: {
  className?: string;
  float?: boolean;
  spin?: boolean;
  id?: string;
}) {
  const gold = `url(#${id}-gold)`;
  const goldSoft = `url(#${id}-gold-soft)`;
  const disc = `url(#${id}-disc)`;

  return (
    <svg
      viewBox="0 0 200 200"
      role="img"
      aria-label="Sceau Antoka"
      className={cn("h-full w-full", float && "ant-seal-float", className)}
    >
      <defs>
        <linearGradient id={`${id}-gold`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#F8D99A" />
          <stop offset="0.35" stopColor="#E4B351" />
          <stop offset="0.6" stopColor="#D19A35" />
          <stop offset="1" stopColor="#F2CF7A" />
        </linearGradient>
        <linearGradient id={`${id}-gold-soft`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#E4B351" stopOpacity="0.9" />
          <stop offset="1" stopColor="#8A6414" stopOpacity="0.9" />
        </linearGradient>
        <radialGradient id={`${id}-disc`} cx="38%" cy="30%" r="80%">
          <stop offset="0" stopColor="#1C2C4A" />
          <stop offset="0.55" stopColor="#111E38" />
          <stop offset="1" stopColor="#070E1C" />
        </radialGradient>
        <radialGradient id={`${id}-sheen`} cx="35%" cy="22%" r="70%">
          <stop offset="0" stopColor="#ffffff" stopOpacity="0.14" />
          <stop offset="0.5" stopColor="#ffffff" stopOpacity="0.03" />
          <stop offset="1" stopColor="#000000" stopOpacity="0.18" />
        </radialGradient>
        <filter id={`${id}-emboss`} x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow
            dx="0"
            dy="1.4"
            stdDeviation="1.6"
            floodColor="#000000"
            floodOpacity="0.45"
          />
        </filter>
        <path
          id={`${id}-text`}
          d="M100,100 m-87,0 a87,87 0 1,1 174,0 a87,87 0 1,1 -174,0"
        />
      </defs>

      {/* Anneau extérieur */}
      <circle cx="100" cy="100" r="96" fill="none" stroke={gold} strokeWidth="3" />
      <circle
        cx="100"
        cy="100"
        r="91"
        fill="none"
        stroke={goldSoft}
        strokeWidth="0.8"
        opacity="0.7"
      />

      {/* Guilloché (rotation très lente) */}
      <g
        className={cn(spin && "ant-seal-spin")}
        fill="none"
        stroke={gold}
        opacity="0.28"
      >
        {Array.from({ length: 34 }).map((_, i) => (
          <ellipse
            key={i}
            cx="100"
            cy="100"
            rx={84 - i * 1.8}
            ry={(84 - i * 1.8) * 0.82}
            transform={`rotate(${i * 5.2} 100 100)`}
            strokeWidth="0.4"
            opacity={0.35 + i * 0.015}
          />
        ))}
      </g>

      {/* Texte circulaire */}
      <text
        fontFamily="var(--font-ibm-plex-mono), monospace"
        fontSize="6.4"
        letterSpacing="2.2"
        fill={gold}
        opacity="0.9"
      >
        <textPath href={`#${id}-text`} startOffset="0">
          ANTOKA · SCELLÉ · PREUVE · ANTOKA · SCELLÉ · PREUVE ·
        </textPath>
      </text>

      {/* Disque central */}
      <circle cx="100" cy="100" r="70" fill={disc} stroke={goldSoft} strokeWidth="0.9" />
      <circle cx="100" cy="100" r="70" fill={`url(#${id}-sheen)`} />

      {/* Bouclier + Λ coche (emblème) */}
      <g filter={`url(#${id}-emboss)`}>
        <path
          d="M100,58 L136,72 V104 C136,130 120,146 100,154 C80,146 64,130 64,104 V72 Z"
          fill={gold}
          stroke="#8A6414"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
        {/* Λ */}
        <path
          d="M91,104 L100,86 L109,104"
          fill="none"
          stroke="#0A1428"
          strokeWidth="5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Coche / flèche montante */}
        <path
          d="M86,116 L99,129 L122,100"
          fill="none"
          stroke="#0A1428"
          strokeWidth="5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
    </svg>
  );
}
