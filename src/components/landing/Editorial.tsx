import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  FileText,
  CalendarDays,
  Search,
  TriangleAlert,
  MapPin,
  FileCheck2,
  PenLine,
  Files,
  History,
  ScanSearch,
  Layers3,
  FileOutput,
  CircleCheck,
  MessageSquareText,
  ArrowLeftRight,
  CircleHelp,
} from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import {
  home as c,
  report,
  historyExample,
  portfolioExample,
} from "@/content/fr/home";
import s from "./editorial.module.css";

export function Hero({
  children,
  signe = false,
  portfolio = false,
}: {
  children: React.ReactNode;
  signe?: boolean;
  portfolio?: boolean;
}) {
  return (
    <section data-placement="hero" className={s.offerHero}>
      <div className={s.hero}>
        <div>{children}</div>
        <div id="exemple">
          <DocumentSheet signe={signe} portfolio={portfolio} />
        </div>
      </div>
    </section>
  );
}

export function DocumentSheet({
  signe = false,
  portfolio = false,
}: {
  signe?: boolean;
  portfolio?: boolean;
}) {
  const sheet = signe ? historyExample : portfolio ? portfolioExample : report;
  const icons = signe
    ? [FileCheck2, PenLine, Files, History]
    : [FileText, CalendarDays, Search, TriangleAlert];
  return (
    <div className={s.stack}>
      <figure className={s.sheet}>
        <figcaption>
          <Logo variant="marine" className="h-4" />
          <span>{sheet.label}</span>
        </figcaption>
        <p className={s.sheetTitle}>{sheet.title}</p>
        <dl>
          {sheet.rows.map(([label, text], i) => {
            const Icon = icons[i];
            return (
              <div key={label}>
                <dt>
                  <Icon aria-hidden />
                  {label}
                </dt>
                <dd>{text}</dd>
              </div>
            );
          })}
        </dl>
      </figure>
    </div>
  );
}

export function Choices() {
  return (
    <div className={s.choices}>
      {c.offers.map(({ need, href, link }) => (
        <Link href={href} key={href}>
          {need}
          <span className="sr-only"> · {link}</span>
          <ArrowRight aria-hidden size={17} />
        </Link>
      ))}
    </div>
  );
}
const methodIcons = [Layers3, ScanSearch, FileOutput];
const statusIcons = [
  CircleCheck,
  MessageSquareText,
  ArrowLeftRight,
  CircleHelp,
];
export function Method({ full = false }: { full?: boolean }) {
  return (
    <>
      <section id="methode" className={s.wrap}>
        <p className={s.kicker}>{c.method}</p>
        {full ? <h1>{c.trace}</h1> : <h2>{c.trace}</h2>}
        <ol className={s.steps}>
          {c.steps.map(([title, body], i) => {
            const Icon = methodIcons[i];
            return (
              <li key={title}>
                <span>
                  <Icon aria-hidden />
                </span>
                {full ? <h2>{title}</h2> : <h3>{title}</h3>}
                <p>{body}</p>
              </li>
            );
          })}
        </ol>
        {full && <p>{c.review}</p>}
      </section>
      <div className={s.mist}>
        <section id="statuts" className={s.split}>
          <div>
            <h2>{c.statuses}</h2>
            <p>{c.statusIntro}</p>
            {!full && (
              <Link href="/methode">
                {c.more}
                <ArrowRight aria-hidden />
              </Link>
            )}
          </div>
          <div>
            {c.definitions.map(([title, body], i) => {
              const Icon = statusIcons[i];
              return (
                <details key={title}>
                  <summary>
                    <Icon aria-hidden />
                    {title}
                  </summary>
                  <p>{body}</p>
                </details>
              );
            })}
          </div>
        </section>
      </div>
      <section className={s.context}>
        <figure>
          <Image
            src="/brand/tana.webp"
            alt=""
            fill
            sizes="(max-width:800px) 100vw, 50vw"
          />
          <figcaption className={s.place}>
            <MapPin aria-hidden size={14} />
            {c.location}
          </figcaption>
        </figure>
        <div>
          <h2>{c.local}</h2>
          <p>{c.context}</p>
          <h3>{c.limits}</h3>
          <p>{c.responsibility}</p>
        </div>
      </section>
    </>
  );
}
