import { RichTitle } from "@/components/ui/RichTitle";
import { LinkButton } from "@/components/ui/Button";
import { AntokaSeal } from "@/components/brand/AntokaSeal";
import { GuillocheBg } from "@/components/patterns/GuillocheBg";
import { ctaFinal } from "@/content/fr/home";

export function CtaFinal() {
  return (
    <section className="relative overflow-hidden bg-navy-950 py-16 lg:py-24">
      <GuillocheBg
        spin={false}
        className="opacity-50 [mask-image:radial-gradient(70%_70%_at_50%_50%,#000,transparent_72%)]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/2 z-0 h-[520px] w-[520px] -translate-x-1/2 -translate-y-1/2 opacity-[0.08]"
      >
        <AntokaSeal id="cta-seal" spin={false} />
      </div>

      <div className="relative z-10 mx-auto flex max-w-[860px] flex-col items-center px-5 text-center md:px-8">
        <RichTitle
          as="h2"
          text={ctaFinal.title}
          className="ant-reveal text-[length:var(--text-display-lg)] font-medium font-display leading-[1.05] text-mist-100"
        />
        <p className="ant-reveal mt-6 max-w-[52ch] text-lg leading-relaxed text-mist-300">
          {ctaFinal.text}
        </p>
        <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
          <LinkButton
            href={ctaFinal.primary.href}
            variant="primary"
            size="lg"
            className="ant-btn-sheen"
          >
            {ctaFinal.primary.label}
          </LinkButton>
          <LinkButton
            href={ctaFinal.secondary.href}
            variant="secondary"
            size="lg"
          >
            {ctaFinal.secondary.label}
          </LinkButton>
        </div>
      </div>
    </section>
  );
}
