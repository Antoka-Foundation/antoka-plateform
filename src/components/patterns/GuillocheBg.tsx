import { cn } from "@/lib/utils";

/**
 * Fond guilloché (rosace de lignes concentriques) — motif de sécurité imprimée.
 * Rotation très lente désactivée si mouvement réduit (voir globals.css).
 */
export function GuillocheBg({
  className,
  spin = true,
}: {
  className?: string;
  spin?: boolean;
}) {
  return (
    <div
      aria-hidden
      className={cn(
        "pointer-events-none absolute inset-0 overflow-hidden",
        className,
      )}
    >
      <svg
        viewBox="0 0 800 800"
        preserveAspectRatio="xMidYMid slice"
        className={cn("h-full w-full opacity-[0.55]", spin && "ant-guilloche-spin")}
        style={{ transformOrigin: "center", transformBox: "fill-box" }}
      >
        <g fill="none" stroke="#E4B351" strokeWidth="0.5">
          {Array.from({ length: 44 }).map((_, i) => (
            <ellipse
              key={i}
              cx="400"
              cy="400"
              rx={388 - i * 7}
              ry={(388 - i * 7) * 0.8}
              transform={`rotate(${i * 4} 400 400)`}
              opacity={0.1 + (i / 44) * 0.18}
            />
          ))}
        </g>
      </svg>
    </div>
  );
}
