import { Plus } from "lucide-react";
import { cn } from "@/lib/utils";

/** Liste de questions/réponses en accordéon natif (fonctionne sans JS). */
export function FaqList({
  items,
  className,
}: {
  items: readonly { q: string; a: string }[];
  className?: string;
}) {
  return (
    <div
      className={cn(
        "divide-y divide-navy-700 border-y border-navy-700",
        className,
      )}
    >
      {items.map((item) => (
        <details key={item.q} className="group">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 text-left font-sans text-base font-medium text-mist-100 [&::-webkit-details-marker]:hidden">
            {item.q}
            <Plus
              aria-hidden
              className="size-5 shrink-0 text-gold-500 transition-transform duration-280 group-open:rotate-45"
            />
          </summary>
          <p className="pb-5 pr-8 text-sm leading-relaxed text-mist-400">
            {item.a}
          </p>
        </details>
      ))}
    </div>
  );
}
