import { ArrowRight } from "lucide-react";
import { RichTitle } from "@/components/ui/RichTitle";
import { LinkButton } from "@/components/ui/Button";
import { GuillocheBg } from "@/components/patterns/GuillocheBg";
import { HeroVisual } from "@/components/sections/home/HeroVisual";
import { hero } from "@/content/fr/home";

export function Hero() {
  return (
    <section className="ant-aura relative overflow-hidden bg-navy-900">
      <GuillocheBg className="opacity-60 [mask-image:radial-gradient(120%_90%_at_75%_10%,#000,transparent_70%)]" />

      <div className="relative mx-auto grid min-h-[80svh] w-full max-w-[1240px] grid-cols-1 items-center gap-12 px-5 py-14 md:px-8 lg:grid-cols-12 lg:gap-8 lg:px-12 lg:py-20">
        <div className="ant-in lg:col-span-6">
          <span className="inline-flex items-center gap-2 rounded-full border border-navy-700 bg-navy-850/70 px-3 py-1 font-mono text-[11px] uppercase tracking-[0.14em] text-mist-400">
            <span className="size-1.5 rounded-full bg-gold-500" />
            {hero.eyebrow}
          </span>

          <RichTitle
            as="h1"
            text={hero.title}
            className="mt-6 text-[length:var(--text-display-xl)] font-medium font-display leading-[1.02] tracking-[-0.02em] text-mist-100"
          />

          <p className="mt-6 max-w-[50ch] text-lg leading-relaxed text-mist-300 md:text-xl">
            {hero.lead}
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            <LinkButton
              href={hero.primaryCta.href}
              variant="primary"
              size="lg"
              className="ant-btn-sheen"
            >
              {hero.primaryCta.label}
            </LinkButton>
            <LinkButton
              href={hero.secondaryCta.href}
              variant="secondary"
              size="lg"
            >
              {hero.secondaryCta.label}
              <ArrowRight aria-hidden className="size-4" />
            </LinkButton>
          </div>

          <ul className="mt-9 flex flex-wrap gap-x-5 gap-y-2">
            {hero.proof.map((item) => (
              <li
                key={item}
                className="flex items-center gap-2 font-mono text-xs text-mist-500"
              >
                <span className="text-gold-500/70">Λ</span>
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-6">
          <HeroVisual />
        </div>
      </div>
    </section>
  );
}
