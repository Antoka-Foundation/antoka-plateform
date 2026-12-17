import Image from "next/image";
import { cn } from "@/lib/utils";

export function Logo({
  variant = "lockup",
  className,
}: {
  variant?: "lockup" | "mark" | "marine";
  className?: string;
}) {
  const mark = variant === "mark";
  return (
    <Image
      src={`/brand/antoka-${variant === "lockup" ? "lockup-horizontal" : variant}.svg`}
      alt="Antoka"
      width={mark ? 160 : 840}
      height={mark ? 147 : 120}
      unoptimized
      className={cn("w-auto", className)}
    />
  );
}
