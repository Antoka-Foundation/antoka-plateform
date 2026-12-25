import { Method, Choices } from "@/components/landing/Editorial";
import { offerCopy } from "@/content/fr/offers";
import { home } from "@/content/fr/home";
import { buildMetadata } from "@/lib/seo";
import s from "@/components/landing/editorial.module.css";
export const metadata = buildMetadata({
  title: home.method,
  description: home.context,
  path: "/methode",
});
export default function Page() {
  return (
    <div className={s.page}>
      <Method full />
      <div className={s.night}>
        <section className={s.split}>
          <div>
            <h2>{offerCopy.journey}</h2>
            <p className={s.lead}>{offerCopy.signeSteps.join(" ")}</p>
          </div>
          <Choices />
        </section>
      </div>
    </div>
  );
}
