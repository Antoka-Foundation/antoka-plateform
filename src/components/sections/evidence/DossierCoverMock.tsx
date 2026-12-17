import { ChevronDown, FileText } from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { StatusPill } from "@/components/ui/StatusPill";
import {
  sampleDossier as dossier,
  excerptRows as rows,
} from "@/content/fr/sample-dossier";
import { home as copy } from "@/content/fr/home";
import styles from "./Excerpt.module.css";

export function DossierCoverMock() {
  return (
    <article className={styles.sheet}>
      <div className={styles.caption}>
        <FileText aria-hidden size={18} />
        {copy.extract}
      </div>
      <p className={styles.name}>{dossier.entity.name}</p>
      <p className={styles.place}>{dossier.entity.city}</p>
      {rows.map((row, i) => (
        <details key={row.id} open={i === 0}>
          <summary>
            <strong>{row.label}</strong>
            <StatusPill status={row.status} tone="paper" />
            <ChevronDown aria-hidden size={17} />
          </summary>
          <p>{row.reason}.</p>
          <small>
            {row.piece} ·{" "}
            <time dateTime={row.date}>
              {row.date.split("-").reverse().join("/")}
            </time>
          </small>
        </details>
      ))}
      <div className={styles.foot}>
        <Logo variant="marine" className="h-6" />
        <span>{dossier.reference}</span>
      </div>
    </article>
  );
}
