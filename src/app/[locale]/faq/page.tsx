import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import { PageBanner } from "@/components/layout/PageBanner";
import s from "@/components/landing/editorial.module.css";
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
    <div className={s.page}>
      <JsonLd data={faqLd(faqGroups)} />
      <PageBanner
        crumb={faqHero.crumb}
        title={faqHero.title}
        lead={faqHero.lead}
      />
      <section className={s.split}>
        <div className={s.sticky}>
          <nav aria-label={faqHero.title} className={s.index}>
            {faqGroups.map((group) => (
              <a key={group.id} href={`#${group.id}`}>
                {group.title}
              </a>
            ))}
          </nav>
          <Link className={s.textLink} href="/contact?intent=autre">
            {contactTeam}
            <ArrowRight aria-hidden />
          </Link>
        </div>
        <div className={s.groups}>
          {faqGroups.map((group) => (
            <div key={group.id} id={group.id}>
              <h2>{group.title}</h2>
              {group.items.map((item) => (
                <details key={item.q}>
                  <summary>{item.q}</summary>
                  <p>{item.a}</p>
                </details>
              ))}
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
