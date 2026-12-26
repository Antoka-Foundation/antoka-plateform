import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { notFoundCopy as c } from "@/content/fr/navigation";
import { PageBanner } from "./PageBanner";
import s from "@/components/landing/editorial.module.css";

export function NotFoundContent() {
  return (
    <div className={s.page}>
      <PageBanner crumb={c.crumb} title={c.title} lead={c.lead}>
        <ul className="mt-6 flex flex-wrap gap-x-10">
          {c.links.map((link) => (
            <li key={link.href}>
              <Link href={link.href} className={s.textLink}>
                {link.label}
                <ArrowRight aria-hidden />
              </Link>
            </li>
          ))}
        </ul>
      </PageBanner>
    </div>
  );
}
