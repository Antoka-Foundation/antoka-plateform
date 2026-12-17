import {
  ArrowUpRight,
  Building2,
  Landmark,
  UserRound,
  UsersRound,
} from "lucide-react";
import { StatusPill } from "@/components/ui/StatusPill";
import { AntokaSeal } from "@/components/brand/AntokaSeal";
import { hero, products } from "@/content/fr/home";
import styles from "./Hero.module.css";

const icons = [Landmark, UsersRound, UserRound];

export function HeroVisual() {
  const { preview } = hero;
  const example = products.evidence.secondary;
  return (
    <div className={styles.scene}>
      <svg
        aria-hidden
        className={styles.engraving}
        viewBox="0 0 880 540"
        fill="none"
      >
        <defs>
          <linearGradient id="threads">
            <stop offset=".105" stopColor="#e7b650" stopOpacity="0" />
            <stop offset=".36" stopColor="#ffe1a0" />
            <stop offset=".8" stopColor="#d7a752" />
            <stop offset="1" stopColor="#e7b650" stopOpacity="0" />
          </linearGradient>
        </defs>
        <g stroke="url(#threads)" strokeWidth=".7">
          {Array.from({ length: 42 }, (_, i) => (
            <path
              key={i}
              d={`M0 ${350 - i * 4} C220 ${510 - i * 8} 270 ${-90 + i * 4} 470 ${96 + i * 6} S700 ${530 - i * 11} 880 ${122 + i * 6}`}
            />
          ))}
        </g>
      </svg>
      <div className={styles.stack}>
        <div className={styles.document}>
          <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[.15em] text-gold-300">
            <Building2 aria-hidden className="size-4" />
            {preview.title}
          </div>
          <p className="mt-4 font-display text-xl font-semibold text-white sm:text-2xl">
            {preview.company}
          </p>
          <p className="mt-1 text-xs text-mist-400">{preview.location}</p>
          <ul className="ant-rows mt-5 divide-y divide-white/10 border-y border-white/10">
            {preview.rows.map((row, i) => {
              const Icon = icons[i];
              return (
                <li
                  key={row.label}
                  className="flex items-center gap-2 py-3 text-xs text-mist-100 sm:gap-3 sm:text-sm"
                >
                  <Icon
                    aria-hidden
                    className="hidden size-4 shrink-0 text-mist-400 min-[370px]:block"
                  />
                  {row.label}
                  <StatusPill
                    className="ml-auto shrink-0 text-[11px] sm:text-xs [&.text-contradictory-dark]:text-[#ff9586]"
                    status={row.status}
                  />
                </li>
              );
            })}
          </ul>
          <a
            href={example.href}
            className="group -mb-2 mt-2 inline-flex min-h-11 items-center gap-2 text-sm font-medium text-gold-300 hover:underline"
          >
            {example.label}
            <ArrowUpRight
              aria-hidden
              className="size-4 motion-safe:transition-transform motion-safe:group-hover:translate-x-0.5"
            />
          </a>
          <div className={styles.seal} aria-hidden>
            <AntokaSeal id="hero-seal" spin={false} />
          </div>
        </div>
      </div>
    </div>
  );
}
