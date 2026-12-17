import {
  ArrowRight,
  ArrowDown,
  Files,
  Users,
  ListChecks,
  MapPin,
} from "lucide-react";
import { RichTitle } from "@/components/ui/RichTitle";
import { LinkButton } from "@/components/ui/Button";
import { HeroVisual } from "./HeroVisual";
import { hero } from "@/content/fr/home";
import styles from "./Hero.module.css";

const proofIcons = [Files, Users, ListChecks, MapPin];

export function Hero() {
  return (
    <section className={styles.hero}>
      <div className="relative mx-auto max-w-[1240px] px-5 md:px-8 lg:px-12">
        <div className={styles.layout}>
          <div className="ant-in relative z-10 max-w-[560px]">
            <p className={styles.eyebrow}>{hero.eyebrow}</p>
            <RichTitle
              as="h1"
              text={hero.title}
              className="mt-5 font-display text-[clamp(2.25rem,5vw,3.25rem)] font-semibold leading-[1.04] tracking-[-0.02em] text-white sm:mt-7"
            />
            <p className="mt-5 max-w-[47ch] text-base leading-[1.7] text-mist-300 lg:mt-6 lg:text-lg">
              {hero.lead}
            </p>
            <div className="mt-7 flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:gap-4 lg:max-[1140px]:flex-col lg:mt-9">
              <LinkButton
                href={hero.primaryCta.href}
                size="lg"
                className="ant-btn-sheen gap-4 bg-gold-400 text-sm"
              >
                {hero.primaryCta.label}
                <ArrowRight aria-hidden className="size-4" />
              </LinkButton>
              <LinkButton
                href={hero.secondaryCta.href}
                variant="secondary"
                size="lg"
                className="group border-white/20 px-4 text-sm text-mist-100 hover:bg-white/5"
              >
                {hero.secondaryCta.label}
                <ArrowDown
                  aria-hidden
                  className="size-4 text-gold-400 motion-safe:transition-transform motion-safe:group-hover:translate-y-0.5"
                />
              </LinkButton>
            </div>
          </div>
          <HeroVisual />
        </div>
        <ul className={styles.proof}>
          {hero.proof.map((item, i) => {
            const Icon = proofIcons[i];
            return (
              <li key={item}>
                <Icon
                  aria-hidden
                  className="size-5 shrink-0 text-gold-400 sm:size-6"
                  strokeWidth={1.5}
                />
                {item}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
