import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import s from "@/components/landing/editorial.module.css";
import { PageBanner } from "@/components/layout/PageBanner";
import { Team } from "@/components/landing/Editorial";
import { cn } from "@/lib/utils";
import { buildMetadata } from "@/lib/seo";
import { claims } from "@/config/claims";
import { status } from "@/content/fr/home";
import {
  aboutCrumb,
  aboutMeta,
  aboutHero,
  history,
  manner,
  team,
  join,
  companyInfo,
  roadmapTitle,
} from "@/content/fr/about";

export function generateMetadata(): Metadata {
  return buildMetadata({
    title: aboutMeta.title,
    description: aboutMeta.description,
    path: "/a-propos",
  });
}

export default function AboutPage() {
  return (
    <div className={s.page}>
      <PageBanner
        crumb={aboutCrumb}
        title={aboutHero.title}
        lead={aboutHero.lead}
      />
      <section className={s.split}>
        <h2>{history.title}</h2>
        <p className={s.lead}>{history.body}</p>
      </section>
      <section className={cn(s.wrap, s.ruled)}>
        <h2>{manner.title}</h2>
        <ul className={s.columns}>
          {manner.items.map((item) => (
            <li key={item.title}>
              <h3>{item.title}</h3>
              <p>{item.body}</p>
            </li>
          ))}
        </ul>
      </section>
      <div className={s.mist}>
        <section className={s.wrap}>
          <h2>{team.title}</h2>
          <Team large />
        </section>
      </div>
      <section className={s.split} id="feuille-de-route">
        <div className={s.sticky}>
          <h2>{roadmapTitle}</h2>
          <p>
            {claims.companyRegistered
              ? companyInfo.registered
              : companyInfo.notRegistered}
          </p>
        </div>
        <ol className={s.thread}>
          {status.roadmap.map((step) => (
            <li key={step.title}>
              <span className={s.when}>{step.period}</span>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </li>
          ))}
        </ol>
      </section>
      <div className={s.night}>
        <section className={s.split}>
          <h2>{join.title}</h2>
          <div>
            <p className={s.lead}>{join.text}</p>
            <Link href={join.cta.href} className={s.button}>
              {join.cta.label}
              <ArrowRight aria-hidden />
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
