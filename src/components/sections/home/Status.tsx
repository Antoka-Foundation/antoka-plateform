import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { RichTitle } from "@/components/ui/RichTitle";
import { status } from "@/content/fr/home";

export function Status() {
  return (
    <Section tone="paper">
      <div className="ant-reveal max-w-[64ch]">
        <p className="font-mono text-xs uppercase tracking-[0.14em] text-gold-700">
          {status.eyebrow}
        </p>
        <RichTitle
          as="h2"
          tone="paper"
          text={status.title}
          className="mt-5 text-[length:var(--text-display-md)] font-medium font-display leading-[1.1] text-ink-900"
        />
        <p className="mt-5 text-lg leading-relaxed text-ink-600">
          {status.lead}
        </p>
      </div>

      <ol className="ant-stagger mt-8 grid gap-y-5 lg:grid-cols-4 lg:gap-x-6">
        {status.roadmap.map((step, i) => (
          <li
            key={step.title}
            className="relative border-l-2 border-ivory-200 pl-6 lg:border-l-0 lg:border-t-2 lg:pl-0 lg:pt-6"
          >
            <span
              aria-hidden
              className={
                i === 0
                  ? "absolute -left-[7px] top-0 size-3 rounded-full bg-gold-500 shadow-[var(--shadow-seal)] lg:-top-[7px] lg:left-0 motion-safe:animate-pulse"
                  : "absolute -left-[5px] top-1.5 size-2 rounded-full bg-ink-600/40 lg:-top-[5px] lg:left-1"
              }
            />
            <p className="font-mono text-[11px] uppercase tracking-wide text-gold-700">
              {step.period}
            </p>
            <h3 className="mt-2 font-sans text-base font-semibold text-ink-900">
              {step.title}
            </h3>
            <p className="mt-1 text-[13px] leading-snug text-ink-600 sm:mt-1.5 sm:text-sm">
              {step.text}
            </p>
          </li>
        ))}
      </ol>

      <div className="ant-stagger mt-8 grid gap-4 md:grid-cols-2">
        {status.cards.map((card) => (
          <div
            key={card.title}
            className="flex flex-col rounded-[var(--radius-lg)] border border-ivory-200 bg-ivory-50 p-4"
          >
            <h3 className="font-sans text-lg font-semibold text-ink-900">
              {card.title}
            </h3>
            <p className="mt-1.5 flex-1 text-[13px] leading-snug text-ink-600 sm:mt-2 sm:text-sm">
              {card.text}
            </p>
            <Link
              href={card.cta.href}
              className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-gold-700 hover:underline"
            >
              {card.cta.label}
              <ArrowRight aria-hidden className="size-4" />
            </Link>
          </div>
        ))}
      </div>
    </Section>
  );
}
