'use client';

import Link from 'next/link';
import { faqContent } from '@/models/content/faq';
import { ScrollReveal } from '@/components/ui/ScrollReveal';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

export function FAQSection() {
  const { sectionLabel, title, subtitle, items } = faqContent;

  return (
    <section id="faq" className="min-h-screen py-20 flex flex-col justify-center bg-[#F7F4EF]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.5fr] gap-12 lg:gap-20">
          {/* ── Left column: heading ── */}
          <ScrollReveal className="lg:sticky lg:top-24 lg:self-start">
            <div className="flex items-center gap-4 mb-6">
              <span className="h-10 w-px bg-[#C9A227]" aria-hidden="true" />
              <p className="text-xs font-semibold tracking-[0.25em] uppercase text-[#C9A227]">
                {sectionLabel}
              </p>
            </div>
            <h2
              className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#171717] mb-6 text-balance tracking-tight"
              style={{ fontFamily: 'Outfit, sans-serif' }}
            >
              {title}
            </h2>
            <p className="text-[#5C5C5C] text-lg leading-relaxed max-w-md">{subtitle}</p>

            {/* Contact card */}
            <div className="mt-10 max-w-md rounded-xl border border-[#171717]/10 bg-white p-6">
              <div className="text-[#171717] font-semibold text-base mb-1.5">
                Une question spécifique ?
              </div>
              <p className="text-[#5C5C5C] text-sm leading-relaxed mb-5">
                Notre équipe vous répond sous 24h ouvrées avec une réponse adaptée à votre
                institution.
              </p>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold bg-[#171717] text-white hover:bg-[#C9A227] hover:text-[#0A1128] transition-colors duration-200"
              >
                Nous contacter
                <span aria-hidden="true">→</span>
              </Link>
            </div>
          </ScrollReveal>

          {/* ── Right column: classic accordion list ── */}
          <ScrollReveal delay={1}>
            <Accordion className="border-t border-[#171717]/10">
              {items.map((item, i) => (
                <AccordionItem
                  key={item.id}
                  value={item.id}
                  className="border-b border-[#171717]/10"
                >
                  <AccordionTrigger className="group flex w-full items-baseline gap-4 py-5 text-left [&>svg]:mt-1 [&>svg]:text-[#C9A227] [&>svg]:transition-transform [&>svg]:duration-200">
                    <span
                      className="text-xs font-bold tabular-nums text-[#C9A227] select-none pt-1"
                      aria-hidden="true"
                    >
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <span className="flex-1 text-[#171717] font-semibold text-base sm:text-lg leading-snug transition-colors duration-200 group-hover:text-[#C9A227] group-aria-expanded/accordion-trigger:text-[#171717]">
                      {item.question}
                    </span>
                  </AccordionTrigger>
                  <AccordionContent className="text-[#5C5C5C] text-sm sm:text-base leading-relaxed">
                    <div className="pb-5 pl-0 sm:pl-8">
                      <span className="block w-8 h-px bg-[#C9A227] mb-4" aria-hidden="true" />
                      {item.answer}
                    </div>
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
