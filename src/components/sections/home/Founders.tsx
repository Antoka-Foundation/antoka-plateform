import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { founders } from "@/content/fr/home";

export function Founders() {
  return (
    <Section tone="night" align="center">
      <p className="font-mono text-xs uppercase tracking-[0.14em] text-mist-500">
        {founders.eyebrow}
      </p>
      <h2 className="mx-auto mt-5 max-w-[20ch] text-[length:var(--text-display-md)] font-medium font-display text-mist-100">
        {founders.title}
      </h2>

      <blockquote className="ant-reveal mx-auto mt-10 max-w-[46ch] font-display text-2xl leading-snug text-mist-100/90">
        {founders.quote}
        <footer className="mt-4 font-sans text-sm not-italic text-mist-500">
          — {founders.quoteAuthor}
        </footer>
      </blockquote>

      <ul className="mx-auto mt-14 grid max-w-[900px] gap-6 sm:grid-cols-3">
        {founders.people.map((person) => (
          <li
            key={person.name}
            className="flex flex-col items-center rounded-[var(--radius-lg)] border border-navy-700 bg-navy-850 p-6"
          >
            <span className="flex size-16 items-center justify-center rounded-full border border-gold-500/50 bg-navy-800 font-display text-xl text-gold-400">
              {person.initials}
            </span>
            <p className="mt-4 font-sans text-base font-semibold text-mist-100">
              {person.name}
            </p>
            <p className="mt-1 text-sm text-mist-400">{person.role}</p>
          </li>
        ))}
      </ul>

      <Link
        href={founders.link.href}
        className="mt-10 inline-flex items-center gap-1.5 text-sm font-semibold text-gold-400 hover:text-gold-300"
      >
        {founders.link.label}
        <ArrowRight aria-hidden className="size-4" />
      </Link>
    </Section>
  );
}
