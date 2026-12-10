import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { RichTitle } from "@/components/ui/RichTitle";
import { principles } from "@/content/fr/home";

const roman = ["I", "II", "III", "IV", "V"];

export function Principles() {
  return (
    <Section tone="paper">
      <div className="ant-reveal max-w-[64ch]">
        <p className="font-mono text-xs uppercase tracking-[0.14em] text-gold-700">
          {principles.eyebrow}
        </p>
        <RichTitle
          as="h2"
          tone="paper"
          text={principles.title}
          className="mt-5 text-[length:var(--text-display-md)] font-medium font-display leading-[1.1] text-ink-900"
        />
      </div>

      <ol className="ant-stagger mt-8 grid grid-cols-2 gap-2 md:grid-cols-2 md:gap-4 lg:grid-cols-3">
        {principles.items.map((item, i) => (
          <li
            key={item.title}
            className="rounded-[var(--radius-lg)] border border-ivory-200 bg-ivory-50 p-4"
          >
            <span className="font-display text-xl text-gold-700 md:text-2xl">
              {roman[i]}
            </span>
            <h3 className="mt-2 font-sans text-sm font-semibold text-ink-900 md:mt-3 md:text-base">
              {item.title}
            </h3>
            <p className="mt-1 text-[12px] leading-snug text-ink-600 md:mt-2 md:text-sm md:leading-relaxed">
              {item.body}
            </p>
          </li>
        ))}
      </ol>

      <div className="mt-8 rounded-[var(--radius-lg)] border border-navy-900/15 bg-ivory-50 p-6">
        <p className="text-sm leading-relaxed text-ink-900">
          {principles.isNot}
        </p>
        <Link
          href={principles.link.href}
          className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-gold-700 hover:underline"
        >
          {principles.link.label}
          <ArrowRight aria-hidden className="size-4" />
        </Link>
      </div>
    </Section>
  );
}
