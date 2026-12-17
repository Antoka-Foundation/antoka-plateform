import { LEGAL_BANNER, type LegalDoc } from "@/content/fr/legal";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";

function slug(heading: string) {
  return heading
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

/** Gabarit des pages légales : sommaire collant + bandeau « provisoire ». */
export function LegalPageView({ doc }: { doc: LegalDoc }) {
  return (
    <section className="bg-navy-900 pb-24 pt-16 lg:pt-24">
      <div className="mx-auto w-full max-w-[1240px] px-5 md:px-8 lg:px-12">
        <div className="grid gap-10 lg:grid-cols-[220px_1fr]">
          <aside className="hidden lg:block">
            <nav aria-label="Sommaire" className="sticky top-24">
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-mist-500">
                Sommaire
              </p>
              <ul className="mt-4 flex flex-col gap-2">
                {doc.sections.map((section) => (
                  <li key={section.heading}>
                    <a
                      href={`#${slug(section.heading)}`}
                      className="text-sm text-mist-400 hover:text-gold-400"
                    >
                      {section.heading}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </aside>

          <article className="max-w-[68ch]">
            <Breadcrumbs items={[{ label: "Accueil", href: "/" }, { label: doc.title }]} />
            <h1 className="text-[length:var(--text-display-md)] font-medium font-display text-mist-100">
              {doc.title}
            </h1>
            <p className="mt-3 rounded-[var(--radius-sm)] border border-partial-dark/40 bg-partial-dark/10 px-3 py-2 font-mono text-xs text-partial-dark">
              {LEGAL_BANNER}
            </p>
            <p className="mt-6 text-lg leading-relaxed text-mist-300">
              {doc.intro}
            </p>

            <div className="mt-10 flex flex-col gap-10">
              {doc.sections.map((section) => (
                <section key={section.heading} id={slug(section.heading)}>
                  <h2 className="font-sans text-xl font-semibold text-mist-100">
                    {section.heading}
                  </h2>
                  <div className="mt-3 flex flex-col gap-3">
                    {section.paragraphs.map((paragraph, i) => (
                      <p key={i} className="leading-relaxed text-mist-400">
                        {paragraph}
                      </p>
                    ))}
                  </div>
                </section>
              ))}
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
