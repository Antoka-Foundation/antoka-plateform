import Link from "next/link";

/** Fil d'Ariane — clarifie la position dans l'arborescence. */
export function Breadcrumbs({
  items,
}: {
  items: { label: string; href?: string }[];
}) {
  return (
    <nav aria-label="Fil d'Ariane" className="mb-6 font-mono text-[11px]">
      <ol className="flex flex-wrap items-center gap-2 text-mist-500">
        {items.map((item, i) => (
          <li key={i} className="flex items-center gap-2">
            {i > 0 && <span className="text-gold-500/50">Λ</span>}
            {item.href ? (
              <Link href={item.href} className="hover:text-gold-400">
                {item.label}
              </Link>
            ) : (
              <span aria-current="page" className="text-mist-300">
                {item.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
