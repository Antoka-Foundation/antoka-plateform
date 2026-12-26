import { Breadcrumbs } from "./Breadcrumbs";
import { RichTitle } from "@/components/ui/RichTitle";
import { primaryNav } from "@/content/fr/navigation";
import { cn } from "@/lib/utils";
import s from "@/components/landing/editorial.module.css";

/** Bandeau nuit commun à toutes les pages intérieures. */
export function PageBanner({
  crumb,
  parent,
  title,
  lead,
  children,
}: {
  crumb: string;
  parent?: { label: string; href: string };
  title: string;
  lead?: string;
  children?: React.ReactNode;
}) {
  return (
    <header className={cn(s.night, s.banner)}>
      <div>
        <Breadcrumbs
          items={[primaryNav[0], ...(parent ? [parent] : []), { label: crumb }]}
        />
        <RichTitle as="h1" text={title} />
        {lead && <p className={s.lead}>{lead}</p>}
        {children}
      </div>
    </header>
  );
}
