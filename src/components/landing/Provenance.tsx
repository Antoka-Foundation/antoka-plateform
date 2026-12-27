import Link from "next/link";
import { ArrowLeftRight, ArrowRight } from "lucide-react";
import { anatomy, home as c, portfolioExample } from "@/content/fr/home";
import { manager, sampleDossier } from "@/content/fr/sample-dossier";
import { statusLabel } from "@/content/fr/statuses";
import { formatDate } from "@/lib/date";
import s from "./Provenance.module.css";

const [, , finding, next] = portfolioExample.rows;

/** Extrait fictif : deux pièces divergent, le fil mène au constat du dossier exemple. */
export function Provenance() {
  return (
    <figure className={s.trace}>
      <figcaption>
        <span>{c.extract}</span>
        <span className={s.ref}>{sampleDossier.reference}</span>
      </figcaption>
      <div className={s.pieces}>
        {c.pieces.map(({ title, ref, before, mention, after }) => (
          <div key={title} className={s.piece}>
            <strong>{title}</strong>
            <p>
              {before} <mark>{mention}</mark>
              {after}
            </p>
            <span className={s.ref}>{ref}</span>
          </div>
        ))}
      </div>
      <svg
        aria-hidden
        className={s.wires}
        viewBox="0 0 100 40"
        preserveAspectRatio="none"
      >
        <path d="M24 0V20H50V40" />
        <path d="M76 0V20H50V40" />
      </svg>
      <div className={s.finding}>
        <p className={s.status}>
          <ArrowLeftRight aria-hidden size={20} />
          {statusLabel[manager.status]}
          <span>{manager.label}</span>
        </p>
        <dl>
          {[
            [c.finding.status, finding[1]],
            [c.finding.next, next[1]],
          ].map(([label, text], i) => (
            <div key={label} style={{ "--i": i } as React.CSSProperties}>
              <dt>{label}</dt>
              <dd>{text}</dd>
            </div>
          ))}
        </dl>
        <div className={s.signed}>
          <span className={s.ref}>
            {c.signedBy[0]} {manager.analyst}, {c.signedBy[1]}{" "}
            {manager.reviewer}
            <br />
            <time dateTime={manager.date}>{formatDate(manager.date)}</time>
          </span>
          <Link
            href={`/evidence-operator/dossier-exemple?attr=${manager.id}`}
            prefetch={false}
          >
            {anatomy.open}
            <ArrowRight aria-hidden size={18} />
          </Link>
        </div>
      </div>
    </figure>
  );
}
