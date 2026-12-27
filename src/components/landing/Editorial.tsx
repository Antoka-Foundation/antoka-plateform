import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import { StatusList } from "@/components/ui/StatusList";
import { Film } from "./Film";
import { Logo } from "@/components/brand/Logo";
import {
  home as c,
  report,
  historyExample,
  portfolioExample,
  skyline,
} from "@/content/fr/home";
import { team } from "@/content/fr/about";
import { offerCopy } from "@/content/fr/offers";
import { cn } from "@/lib/utils";
import s from "./editorial.module.css";

/** Fiche fictive : chaque ligne est un point du fil, de la pièce à la réserve. */
export function DocumentSheet({
  signe = false,
  portfolio = false,
}: {
  signe?: boolean;
  portfolio?: boolean;
}) {
  const sheet = signe ? historyExample : portfolio ? portfolioExample : report;
  return (
    <figure className={s.sheet}>
      <figcaption>
        <Logo variant="marine" className="h-4" />
        <span>{sheet.label}</span>
      </figcaption>
      <p className={s.sheetTitle}>{sheet.title}</p>
      <dl>
        {sheet.rows.map(([label, text]) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{text}</dd>
          </div>
        ))}
      </dl>
    </figure>
  );
}

/** Accueil : le film, puis le déroulement d’une mission. */
export function Mission() {
  return (
    <section
      id="methode"
      className={cn(s.wrap, s.ruled)}
      data-placement="method"
    >
      <div className={s.caseHeading}>
        <div>
          <p className={s.kicker}>{c.method}</p>
          <h2>{c.trace}</h2>
        </div>
        <Link href="/methode" className={s.textLink}>
          {c.more}
          <ArrowRight aria-hidden />
        </Link>
      </div>
      <div className={s.reel}>
        <Film />
        <ol className={cn(s.thread, s.compact)}>
          {offerCopy.evidenceSteps.map((step) => (
            <li key={step}>
              <p>{step}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/** Page /methode : les trois temps de l’examen. */
export function Steps() {
  return (
    <section className={s.split}>
      <div className={s.sticky}>
        <p className={s.lead}>{c.review}</p>
        <Film />
      </div>
      <ol className={s.thread}>
        {c.steps.map(([title, body]) => (
          <li key={title}>
            <h2>{title}</h2>
            <p>{body}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

/** Vue réelle d’Antananarivo. La licence impose de citer l’auteur et les retouches. */
export function Skyline({ eager = false }: { eager?: boolean }) {
  return (
    <figure className={s.skyline}>
      <Photo
        src={skyline.src}
        alt={skyline.alt}
        sizes="(max-width: 860px) 130vw, 100vw"
        eager={eager}
      />
      <figcaption>
        {skyline.place}. {skyline.by}{" "}
        <a href={skyline.source} rel="noopener">
          {skyline.author}
        </a>
        , {skyline.date},{" "}
        <a href={skyline.licenceHref} rel="license noopener">
          {skyline.licence}
        </a>
        , {skyline.edits}
      </figcaption>
    </figure>
  );
}

/** Statuts et ancrage local de la page /methode. */
export function Grounding() {
  return (
    <>
      <div className={s.mist}>
        <section id="statuts" className={s.wrap}>
          <div className={s.statusHead}>
            <h2>{c.statuses}</h2>
            <p>{c.statusIntro}</p>
          </div>
          <StatusList />
        </section>
      </div>
      <section className={cn(s.night, s.context)}>
        <Skyline />
        <div className={s.wrap}>
          <div>
            <h2>{c.local}</h2>
            <p>{c.context}</p>
            <h3>{c.limits}</h3>
            <p>{c.responsibility}</p>
          </div>
        </div>
      </section>
    </>
  );
}

/** `large` : page À propos. Sinon, trois signatures compactes sur fond nuit. */
export function Team({ large = false }: { large?: boolean }) {
  return (
    <ul
      className={large ? s.team : s.signatories}
      aria-label={large ? undefined : team.title}
    >
      {team.people.map((person) => (
        <li key={person.name}>
          <div className={s.portrait}>
            <Photo
              src={person.photo}
              alt=""
              sizes={large ? "(max-width: 620px) 100vw, 580px" : "150px"}
              style={{ scale: person.zoom, transformOrigin: person.origin }}
            />
          </div>
          <div>
            <h3>{person.name}</h3>
            <p>{person.role}</p>
            {person.email && (
              <a href={`mailto:${person.email}`}>{person.email}</a>
            )}
          </div>
        </li>
      ))}
    </ul>
  );
}
