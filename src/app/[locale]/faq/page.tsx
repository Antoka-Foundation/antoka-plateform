import type { Metadata } from "next";
import { Section } from "@/components/ui/Section";
import { FaqList } from "@/components/ui/FaqList";
import { buildMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { faqLd } from "@/lib/jsonld";
import Link from "next/link";
import { contactTeam, faqMeta, faqHero, faqGroups } from "@/content/fr/faq";

export function generateMetadata(): Metadata {
  return buildMetadata({
    title: faqMeta.title,
    description: faqMeta.description,
    path: "/faq",
  });
}

export default function FaqPage() {
  return (
    <>
      <JsonLd data={faqLd(faqGroups)} />
      <Section tone="night">
        <h1 className="text-[length:var(--text-display-lg)] font-medium font-display leading-[1.05] text-mist-100">
          {faqHero.title}
        </h1>
        <p className="mt-4 max-w-[56ch] text-lg text-mist-300">
          {faqHero.lead}
        </p>
      </Section>

      <Section tone="night" className="pt-0">
        <div className="flex flex-col gap-14">
          {faqGroups.map((group) => (
            <div key={group.id} id={group.id}>
              <h2 className="font-mono text-xs uppercase tracking-[0.14em] text-gold-500">
                {group.title}
              </h2>
              <FaqList items={group.items} className="mt-6 max-w-[820px]" />
            </div>
          ))}
        </div>
        <Link
          className="inline-block mt-8 underline text-gold-400"
          href="/contact?intent=autre"
        >
          {contactTeam}
        </Link>
      </Section>
    </>
  );
}
