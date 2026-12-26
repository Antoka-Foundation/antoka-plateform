import { LEGAL_BANNER, LEGAL_SUMMARY, type LegalDoc } from "@/content/fr/legal";
import { PageBanner } from "@/components/layout/PageBanner";
import s from "@/components/landing/editorial.module.css";

function slug(heading: string) {
  return heading
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

/** Gabarit des pages légales : sommaire collant + mention « provisoire ». */
export function LegalPageView({ doc }: { doc: LegalDoc }) {
  return (
    <div className={s.page}>
      <PageBanner crumb={doc.title} title={doc.title} lead={doc.intro} />
      <div className={s.split}>
        <div className={s.sticky}>
          <p className={`${s.note} !mt-0`}>{LEGAL_BANNER}</p>
          <nav aria-label={LEGAL_SUMMARY} className={`${s.index} mt-6`}>
            {doc.sections.map((section) => (
              <a key={section.heading} href={`#${slug(section.heading)}`}>
                {section.heading}
              </a>
            ))}
          </nav>
        </div>
        <article className={s.groups}>
          {doc.sections.map((section) => (
            <section key={section.heading} id={slug(section.heading)}>
              <h2>{section.heading}</h2>
              {section.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </section>
          ))}
        </article>
      </div>
    </div>
  );
}
