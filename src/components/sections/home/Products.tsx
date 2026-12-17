import Link from "next/link";
import { ArrowRight, Check, FolderSearch, FileSignature } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { RichTitle } from "@/components/ui/RichTitle";
import { products } from "@/content/fr/home";

function ProductCard({
  Icon,
  data,
  badge,
}: {
  Icon: typeof FolderSearch;
  data: {
    eyebrow: string;
    name: string;
    promise: string;
    body: string;
    points: readonly string[];
    primary: { label: string; href: string };
    secondary: { label: string; href: string };
  };
  badge?: string;
}) {
  return (
    <div className="flex h-full flex-col rounded-[var(--radius-lg)] border border-white/15 bg-linear-to-br from-navy-800 to-navy-950 p-5 transition-colors hover:border-gold-400/50 focus-within:border-gold-400 sm:p-8">
      <Icon
        aria-hidden
        className="mb-5 size-8 text-gold-400"
        strokeWidth={1.5}
      />
      <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-mist-500">
        {data.eyebrow}
      </p>
      <div className="mt-3 flex flex-wrap items-center gap-3">
        <h3 className="font-display text-2xl font-semibold text-white lg:text-3xl">
          {data.name}
        </h3>
        {badge && (
          <span className="rounded-full border border-gold-500/50 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wide text-gold-400">
            {badge}
          </span>
        )}
      </div>
      <p className="mt-3 text-base leading-snug text-gold-300">
        {data.promise}
      </p>
      <p className="mt-3 text-[13px] leading-relaxed text-mist-400 sm:mt-4 sm:text-sm">
        {data.body}
      </p>

      <ul className="mt-4 mb-6 flex flex-col gap-2">
        {data.points.map((point) => (
          <li
            key={point}
            className="flex items-start gap-2 text-[13px] text-mist-300 sm:gap-2.5 sm:text-sm"
          >
            <Check
              aria-hidden
              className="mt-0.5 size-4 shrink-0 text-gold-500"
            />
            <span>{point}</span>
          </li>
        ))}
      </ul>

      <div className="mt-auto flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-navy-700 pt-4">
        <Link
          href={data.primary.href}
          className="inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-gold-400 hover:text-gold-300"
        >
          {data.primary.label}
          <ArrowRight aria-hidden className="size-4" />
        </Link>
        <Link
          href={data.secondary.href}
          className="inline-flex min-h-11 items-center text-sm text-mist-300 hover:text-white"
        >
          {data.secondary.label}
        </Link>
      </div>
    </div>
  );
}

export function Products() {
  return (
    <Section id="produits" className="scroll-mt-16" tone="night">
      <div className="ant-reveal max-w-[64ch]">
        <p className="font-mono text-xs uppercase tracking-[0.14em] text-gold-400">
          {products.eyebrow}
        </p>
        <RichTitle
          as="h2"
          text={products.title}
          className="mt-5 text-[length:var(--text-display-md)] font-medium font-display leading-[1.1] text-mist-100"
        />
      </div>

      <div className="ant-stagger mt-8 grid items-stretch gap-5 lg:grid-cols-2">
        <ProductCard Icon={FolderSearch} data={products.evidence} />
        <ProductCard
          Icon={FileSignature}
          data={products.signe}
          badge={products.signe.badge}
        />
      </div>
    </Section>
  );
}
