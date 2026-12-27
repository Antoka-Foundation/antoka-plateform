import { ArrowLeftRight } from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { anatomy, report } from "@/content/fr/home";
import { manager, sampleDossier } from "@/content/fr/sample-dossier";
import { statusLabel } from "@/content/fr/statuses";
import { formatDate } from "@/lib/date";
import s from "./Dossier.module.css";

// Une valeur par repère, dans l’ordre de `anatomy.marks`.
const values = [
  manager.label,
  <span key="status" className={s.status}>
    <ArrowLeftRight aria-hidden size={20} />
    {statusLabel[manager.status]}
  </span>,
  manager.reason,
  <>
    {manager.piece}
    <small>{manager.source}</small>
  </>,
  <>
    <time dateTime={manager.date}>{formatDate(manager.date)}</time>
    <small>{manager.rule}</small>
  </>,
  `${manager.analyst} → ${manager.reviewer}`,
];

/** Une ligne du dossier exemple, annotée dans la marge par six repères. */
export function Dossier() {
  return (
    <figure className={s.dossier}>
      <figcaption>
        <Logo variant="marine" className="h-4" />
        <span>
          {anatomy.document} · {sampleDossier.reference}
        </span>
        <strong>{sampleDossier.entity.name}</strong>
        <span>{report.label}</span>
      </figcaption>
      <ol>
        {anatomy.marks.map(([label, note], i) => (
          <li key={label}>
            <div className={s.field}>
              <span className={s.label}>{label}</span>
              <span className={s.value}>{values[i]}</span>
            </div>
            <p>{note}</p>
          </li>
        ))}
      </ol>
    </figure>
  );
}
