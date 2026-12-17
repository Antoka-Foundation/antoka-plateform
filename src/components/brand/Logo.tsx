import { cn } from "@/lib/utils";
import { markPath, wordPath } from "./paths";

export function Logo({
  variant = "lockup",
  className,
  title = "Antoka",
}: {
  variant?: "lockup" | "mark" | "wordmark";
  className?: string;
  title?: string;
}) {
  const lockup = variant === "lockup";
  return (
    <svg
      viewBox={
        lockup ? "0 0 206 40" : variant === "mark" ? "0 0 40 40" : "0 0 154 26"
      }
      role="img"
      aria-label={title}
      className={cn("h-8 w-auto", className)}
      fill="currentColor"
      fillRule="evenodd"
    >
      {variant !== "wordmark" && <path d={markPath} />}
      {variant !== "mark" && (
        <path d={wordPath} transform={lockup ? "translate(52 7)" : undefined} />
      )}
    </svg>
  );
}
