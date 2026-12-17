import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { founders } from "@/content/fr/home";

export function Founders() {
  return (
    <Section tone="night" align="center">
      <p className="font-mono text-xs uppercase tracking-[0.14em] text-gold-400 text-center">
        {founders.eyebrow}
      </p>
      <h2 className="mx-auto mt-5 max-w-[24ch] text-center text-[length:var(--text-display-md)] font-medium font-display text-mist-100">
        {founders.title}
      </h2>

      <blockquote className="ant-reveal mx-auto mt-8 max-w-[46ch] text-center font-display text-xl leading-snug text-mist-100/90 sm:mt-10 sm:text-2xl">
        {founders.quote}
        <footer className="mt-4 font-sans text-sm not-italic text-mist-500">
          — {founders.quoteAuthor}
        </footer>
      </blockquote>

      <ul className="mx-auto mt-8 grid max-w-[900px] gap-3 sm:grid-cols-3 sm:gap-6">
        {founders.people.map((person) => (
          <li
            key={person.name}
            className="flex flex-row items-center gap-4 border-t border-white/15 p-4 text-left sm:flex-col sm:items-center sm:p-6 sm:text-center"
          >
            <span className="flex size-12 shrink-0 items-center justify-center rounded-full border border-gold-500/50 bg-navy-800 font-display text-lg text-gold-400 sm:size-16 sm:text-xl">
              {person.initials}
            </span>
            <div className="min-w-0">
              <p className="font-sans text-base font-semibold text-mist-100 sm:mt-4">
                {person.name}
              </p>
              <p className="mt-0.5 text-sm text-mist-400 sm:mt-1">
                {person.role}
              </p>
            </div>
          </li>
        ))}
      </ul>

      <Link
        href={founders.link.href}
        className="mx-auto mt-8 flex w-fit items-center gap-1.5 text-sm font-semibold text-gold-400 hover:text-gold-300"
      >
        {founders.link.label}
        <ArrowRight aria-hidden className="size-4" />
      </Link>
    </Section>
  );
}
