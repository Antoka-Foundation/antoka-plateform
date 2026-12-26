import Link from "next/link";
import Image from "next/image";
import { ArrowRight, MapPin } from "lucide-react";
import { StatusList } from "@/components/ui/StatusList";
import { Logo } from "@/components/brand/Logo";
import {
  home as c,
  report,
  historyExample,
  portfolioExample,
} from "@/content/fr/home";
import { team } from "@/content/fr/about";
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

/** Étapes, statuts et ancrage local. `full` : page /methode, titre déjà en bandeau. */
export function Method({ full = false }: { full?: boolean }) {
  return (
    <>
      <section id="methode" className={cn(s.split, !full && s.ruled)}>
        <div className={s.sticky}>
          {full ? (
            <p className={s.lead}>{c.review}</p>
          ) : (
            <>
              <p className={s.kicker}>{c.method}</p>
              <h2>{c.trace}</h2>
              <Link href="/methode" className={s.textLink}>
                {c.more}
                <ArrowRight aria-hidden />
              </Link>
            </>
          )}
        </div>
        <ol className={s.thread}>
          {c.steps.map(([title, body]) => (
            <li key={title}>
              {full ? <h2>{title}</h2> : <h3>{title}</h3>}
              <p>{body}</p>
            </li>
          ))}
        </ol>
      </section>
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
        <figure>
          <Image
            src="/brand/tana.webp"
            alt=""
            fill
            sizes="(max-width: 860px) 100vw, 74vw"
          />
          <figcaption className={s.place}>
            <MapPin aria-hidden size={16} />
            {c.location}
          </figcaption>
        </figure>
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

export function Team({ large = false }: { large?: boolean }) {
  return (
    <ul
      className={cn(s.team, large && s.teamLarge)}
      aria-label={large ? undefined : team.title}
    >
      {team.people.map((person) => (
        <li key={person.name}>
          <div className={s.portrait}>
            <Image
              src={person.photo}
              alt=""
              fill
              sizes={
                large
                  ? "(max-width: 620px) 100vw, 380px"
                  : "(max-width: 1080px) 33vw, 190px"
              }
            />
          </div>
          <h3>{person.name}</h3>
          <p>{person.role}</p>
          {large && person.email && (
            <a href={`mailto:${person.email}`}>{person.email}</a>
          )}
        </li>
      ))}
    </ul>
  );
}
