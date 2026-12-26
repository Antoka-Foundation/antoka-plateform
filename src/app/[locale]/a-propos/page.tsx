import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import s from "@/components/landing/editorial.module.css";
import { RichTitle } from "@/components/ui/RichTitle";
import { buildMetadata } from "@/lib/seo";
import { claims } from "@/config/claims";
import { status } from "@/content/fr/home";
import {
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
      <div className={s.mist}>
        <section className={s.split}>
          <div>
            <p className={s.kicker}>{aboutHero.eyebrow}</p>
            <RichTitle as="h1" text={aboutHero.title} tone="paper" />
            <p className={s.lead}>{aboutHero.lead}</p>
          </div>
          <div>
            <h2>{history.title}</h2>
            <p>{history.body}</p>
          </div>
        </section>
      </div>
      <section className={s.wrap}>
        <h2>{manner.title}</h2>
        <ul className={s.cards} data-columns="3">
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
          <ul className={s.team}>
            {team.people.map((person) => (
              <li key={person.name}>
                <div className="relative aspect-[4/3]">
                  <Image
                    src={person.photo}
                    alt=""
                    fill
                    sizes="(max-width: 800px) 100vw, 33vw"
                    className="object-cover object-[center_24%]"
                  />
                </div>
                <h3>{person.name}</h3>
                <p>{person.role}</p>
                {person.email && (
                  <a href={`mailto:${person.email}`}>{person.email}</a>
                )}
              </li>
            ))}
          </ul>
        </section>
      </div>
      <section className={s.split}>
        <div>
          <h2>{roadmapTitle}</h2>
          <p>
            {claims.companyRegistered
              ? companyInfo.registered
              : companyInfo.notRegistered}
          </p>
        </div>
        <ol className={s.schedule}>
          {status.roadmap.map((step) => (
            <li key={step.title}>
              <span className={s.kicker}>{step.period}</span>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </li>
          ))}
        </ol>
      </section>
      <div className={s.night}>
        <section className={s.wrap}>
          <h2>{join.title}</h2>
          <p className={s.lead}>{join.text}</p>
          <Link href={join.cta.href} className={s.button}>
            {join.cta.label}
            <ArrowRight aria-hidden />
          </Link>
        </section>
      </div>
    </div>
  );
}
