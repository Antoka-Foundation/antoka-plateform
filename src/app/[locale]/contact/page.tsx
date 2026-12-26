import { ContactForm } from "@/components/contact/ContactForm";
import { contactCopy as c, generalNeeds } from "@/content/fr/contact";
import { buildMetadata } from "@/lib/seo";
import { home } from "@/content/fr/home";
import { offerCopy } from "@/content/fr/offers";
import { PageBanner } from "@/components/layout/PageBanner";
import s from "@/components/landing/editorial.module.css";
export const metadata = buildMetadata({
  title: c.heading,
  description: home.next,
  path: "/contact",
});
export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ intent?: string }>;
}) {
  const { intent } = await searchParams;
  const initial =
    intent === "pilote-evidence"
      ? generalNeeds[2]
      : intent === "acces-signe" || intent === "etablissement"
        ? generalNeeds[3]
        : intent === "partenariat"
          ? generalNeeds[4]
          : intent === "autre"
            ? generalNeeds[5]
            : "";
  return (
    <div className={s.page}>
      <PageBanner crumb={c.heading} title={c.heading} lead={home.next} />
      <div className={s.mist}>
        <section className={s.split}>
          <div className={`${s.sticky} ${s.after}`}>
            <h2>{offerCopy.steps}</h2>
            <ol className={`${s.thread} ${s.compact} mt-8`}>
              {offerCopy.evidenceSteps.map((step) => (
                <li key={step}>
                  <p>{step}</p>
                </li>
              ))}
            </ol>
          </div>
          <ContactForm key={initial} code="contact" initial={initial} />
        </section>
      </div>
    </div>
  );
}
