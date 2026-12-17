import Link from "next/link";
import { Plus } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { faq } from "@/content/fr/home";

export function FaqShort() {
  return (
    <Section tone="night" className="border-t border-white/10">
      <div className="grid gap-x-10 lg:grid-cols-[1fr_2fr]">
        <h2 className="text-[length:var(--text-display-md)] font-medium font-display text-mist-100">
          {faq.title}
        </h2>

        <div className="mt-7 lg:mt-0 divide-y divide-navy-700 border-y border-navy-700">
          {faq.items.map((item) => (
            <details key={item.q} className="group">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 text-left font-sans text-base font-medium text-mist-100 [&::-webkit-details-marker]:hidden">
                {item.q}
                <Plus
                  aria-hidden
                  className="size-5 shrink-0 text-gold-500 motion-safe:transition-transform duration-200 group-open:rotate-45"
                />
              </summary>
              <p className="pb-5 pr-8 text-sm leading-relaxed text-mist-400">
                {item.a}
              </p>
            </details>
          ))}
        </div>

        <Link
          href={faq.link.href}
          className="mt-8 inline-flex lg:col-start-2 text-sm font-semibold text-gold-400 hover:text-gold-300"
        >
          {faq.link.label} →
        </Link>
      </div>
    </Section>
  );
}
