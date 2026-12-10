import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { RichTitle } from "@/components/ui/RichTitle";
import { StatusPill } from "@/components/ui/StatusPill";
import { products } from "@/content/fr/home";

function ProductCard({
  data,
  badge,
}: {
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
    <div className="group relative flex h-full flex-col overflow-hidden rounded-[var(--radius-xl)] border border-navy-700 bg-navy-850 p-5 transition-[transform,border-color,box-shadow] duration-300 ease-[var(--ease-out-quart)] will-change-transform hover:-translate-y-1.5 hover:rotate-[-0.5deg] hover:border-gold-500/40 hover:shadow-[var(--shadow-card)]">
      <span
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-px translate-x-[-120%] bg-gradient-to-r from-transparent via-gold-400/60 to-transparent transition-transform duration-700 ease-[var(--ease-out-quart)] group-hover:translate-x-[120%]"
      />
      <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-mist-500">
        {data.eyebrow}
      </p>
      <div className="mt-3 flex items-center gap-3">
        <h3 className="font-sans text-xl font-semibold text-mist-100">
          {data.name}
        </h3>
        {badge && (
          <span className="rounded-full border border-gold-500/50 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wide text-gold-400">
            {badge}
          </span>
        )}
      </div>
      <p className="mt-3 font-display text-xl leading-snug text-mist-100 lg:text-2xl">
        {data.promise}
      </p>
      <p className="mt-3 text-[13px] leading-relaxed text-mist-400 sm:mt-4 sm:text-sm">{data.body}</p>

      <ul className="mt-4 flex flex-col gap-2">
        {data.points.map((point) => (
          <li key={point} className="flex items-start gap-2 text-[13px] text-mist-300 sm:gap-2.5 sm:text-sm">
            <Check aria-hidden className="mt-0.5 size-4 shrink-0 text-gold-500" />
            <span>{point}</span>
          </li>
        ))}
      </ul>

      <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-navy-700 pt-4">
        <Link
          href={data.primary.href}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-gold-400 hover:text-gold-300"
        >
          {data.primary.label}
          <ArrowRight aria-hidden className="size-4" />
        </Link>
        <Link
          href={data.secondary.href}
          className="text-sm text-mist-400 hover:text-mist-200"
        >
          {data.secondary.label}
        </Link>
      </div>
    </div>
  );
}

export function Products() {
  return (
    <Section id="produits" tone="night">
      <div className="ant-reveal max-w-[64ch]">
        <p className="font-mono text-xs uppercase tracking-[0.14em] text-mist-500">
          {products.eyebrow}
        </p>
        <RichTitle
          as="h2"
          text={products.title}
          className="mt-5 text-[length:var(--text-display-md)] font-medium font-display leading-[1.1] text-mist-100"
        />
      </div>

      <div className="ant-stagger mt-8 grid items-stretch gap-5 lg:grid-cols-2">
        <ProductCard data={products.evidence} />
        <ProductCard data={products.signe} badge={products.signe.badge} />
      </div>

      <div className="mt-8 hidden flex-wrap items-center gap-3 sm:flex">
        <span className="font-mono text-[11px] uppercase tracking-wide text-mist-500">
          Forme d&apos;une ligne de dossier
        </span>
        <StatusPill status="verified" />
        <StatusPill status="partial" />
        <StatusPill status="contradictory" />
      </div>
    </Section>
  );
}
