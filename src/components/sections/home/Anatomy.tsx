import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { RichTitle } from "@/components/ui/RichTitle";
import { PaperCard } from "@/components/ui/PaperCard";
import { StatusPill } from "@/components/ui/StatusPill";
import { anatomy } from "@/content/fr/home";

export function Anatomy() {
  const e = anatomy.example;
  return (
    <Section tone="paper">
      <div className="ant-reveal max-w-[64ch]">
        <p className="font-mono text-xs uppercase tracking-[0.14em] text-gold-700">
          {anatomy.eyebrow}
        </p>
        <RichTitle
          as="h2"
          tone="paper"
          text={anatomy.title}
          className="mt-5 text-[length:var(--text-display-md)] font-medium font-display leading-[1.1] text-ink-900"
        />
        <p className="mt-5 text-lg leading-relaxed text-ink-600">
          {anatomy.lead}
        </p>
      </div>

      <div className="mt-8 grid gap-8 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <PaperCard ledger reference="LIGNE · 02" className="p-5">
            <div className="flex flex-wrap items-center gap-3">
              <span className="text-lg font-semibold text-ink-900">
                {e.attribute}
              </span>
              <StatusPill status="verified" tone="paper" />
              <span className="text-sm text-ink-600">{e.reason}</span>
            </div>
            <dl className="mt-5 grid gap-3 border-t border-ivory-200 pt-5 font-mono text-[12px] leading-relaxed text-ink-600 sm:grid-cols-2">
              <div>
                <dt className="uppercase tracking-wide">Pièce</dt>
                <dd className="text-ink-900">{e.piece}</dd>
              </div>
              <div>
                <dt className="uppercase tracking-wide">Source</dt>
                <dd className="text-ink-900">{e.source}</dd>
              </div>
              <div>
                <dt className="uppercase tracking-wide">Date</dt>
                <dd className="text-ink-900">{e.date}</dd>
              </div>
              <div>
                <dt className="uppercase tracking-wide">Règle</dt>
                <dd className="text-ink-900">{e.rule}</dd>
              </div>
              <div className="sm:col-span-2">
                <dt className="uppercase tracking-wide">Analyste → Réviseur</dt>
                <dd className="text-ink-900">
                  {e.analyst} → {e.reviewer}
                </dd>
              </div>
            </dl>
          </PaperCard>
          <p className="mt-3 font-mono text-[11px] text-ink-600">
            {anatomy.caption}
          </p>
        </div>

        <ol className="grid grid-cols-2 gap-3 md:grid-cols-1 lg:col-span-5">
          {anatomy.annotations.map((a, i) => (
            <li key={a.label} className="flex gap-3">
              <span className="flex size-7 shrink-0 items-center justify-center rounded-full border border-gold-700/40 font-mono text-xs text-gold-700">
                {i + 1}
              </span>
              <div>
                <p className="font-sans text-sm font-semibold text-ink-900">
                  {a.label}
                </p>
                <p className="text-[12px] leading-snug text-ink-600 sm:text-sm">{a.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>

      <Link
        href={anatomy.link.href}
        className="mt-10 inline-flex items-center gap-1.5 text-sm font-semibold text-gold-700 hover:underline"
      >
        {anatomy.link.label}
        <ArrowRight aria-hidden className="size-4" />
      </Link>
    </Section>
  );
}
