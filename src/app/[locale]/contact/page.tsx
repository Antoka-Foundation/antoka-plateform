import { ContactForm } from "@/components/contact/ContactForm";
import { contactCopy as c, generalNeeds } from "@/content/fr/contact";
import { buildMetadata } from "@/lib/seo";
import { home } from "@/content/fr/home";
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
      <div className={s.mist}>
        <section className={s.split}>
          <div>
            <p className={s.kicker}>{c.heading}</p>
            <h1>{c.title}</h1>
            <p>{home.next}</p>
          </div>
          <ContactForm key={initial} code="contact" initial={initial} />
        </section>
      </div>
    </div>
  );
}
