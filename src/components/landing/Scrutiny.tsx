import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { claims } from "@/config/claims";
import { companyInfo } from "@/content/fr/about";
import { scrutiny as c } from "@/content/fr/home";
import { formatDate } from "@/lib/date";
import { cn } from "@/lib/utils";
import page from "./editorial.module.css";
import s from "./Scrutiny.module.css";

/** À la place de références clients : ce que chacun peut contrôler sur Antoka. */
export function Scrutiny() {
  return (
    <div className={cn(page.mist, s.scrutiny)}>
      <section
        className={page.wrap}
        id="nous-verifier"
        data-placement="scrutiny"
      >
        <div className={page.statusHead}>
          <h2>{c.title}</h2>
          <div>
            <p className={page.lead}>{c.lead}</p>
            <p className={s.asOf}>
              {c.asOf}{" "}
              <time dateTime={c.reviewed}>{formatDate(c.reviewed)}</time>
            </p>
          </div>
        </div>
        <dl className={s.register}>
          {c.items.map(({ question, answer, link }) => (
            <div key={question}>
              <dt>{question}</dt>
              <dd>
                <span>
                  {answer ??
                    (claims.companyRegistered
                      ? companyInfo.registered
                      : companyInfo.notRegistered)}
                </span>{" "}
                <Link href={link.href}>
                  {link.label}
                  <ArrowRight aria-hidden size={18} />
                </Link>
              </dd>
            </div>
          ))}
        </dl>
      </section>
    </div>
  );
}
