import { ArrowLeftRight } from "lucide-react";
import { home as c, portfolioExample } from "@/content/fr/home";
import { statusLabel } from "@/content/fr/statuses";
import s from "./Provenance.module.css";

/** Extrait fictif : deux pièces divergent, le fil mène au constat daté. */
export function Provenance() {
  return (
    <figure className={s.trace}>
      <figcaption>{c.extract}</figcaption>
      <div className={s.pieces}>
        {c.pieces.map(([title, mention]) => (
          <div key={title} className={s.piece}>
            <strong>{title}</strong>
            <i aria-hidden />
            <span>{mention}</span>
          </div>
        ))}
      </div>
      <svg
        aria-hidden
        className={s.wires}
        viewBox="0 0 100 40"
        preserveAspectRatio="none"
      >
        <path d="M12 0V20H50V40" />
        <path d="M64 0V20H50V40" />
      </svg>
      <div className={s.finding}>
        <p className={s.status}>
          <ArrowLeftRight aria-hidden size={20} />
          {statusLabel.contradictory}
        </p>
        <dl>
          {portfolioExample.rows.slice(1).map(([label, text], i) => (
            <div key={label} style={{ "--i": i } as React.CSSProperties}>
              <dt>{label}</dt>
              <dd>{text}</dd>
            </div>
          ))}
        </dl>
      </div>
    </figure>
  );
}
