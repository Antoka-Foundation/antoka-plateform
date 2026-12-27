import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Grounding, Steps } from "@/components/landing/Editorial";
import { PageBanner } from "@/components/layout/PageBanner";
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
      <PageBanner crumb={home.method} title={home.trace} lead={home.context} />
      <Steps />
      <Grounding />
      <section className={s.split}>
        <div className={s.sticky}>
          <h2>{offerCopy.journey}</h2>
        </div>
        <ol className={`${s.thread} ${s.compact}`}>
          {offerCopy.signeSteps.map((step) => (
            <li key={step}>
              <p>{step}</p>
            </li>
          ))}
        </ol>
      </section>
      <div className={s.mist}>
        <section className={s.split}>
          <h2>{home.closing}</h2>
          <div className={s.entries}>
            {home.offers.map(({ need, href, body, link }) => (
              <Link key={href} href={href}>
                <h3>{need}</h3>
                <p>{body}</p>
                <span>
                  {link}
                  <ArrowRight aria-hidden size={18} />
                </span>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
