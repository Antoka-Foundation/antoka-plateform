import { RichTitle } from "@/components/ui/RichTitle";
import { LinkButton } from "@/components/ui/Button";
import { Seal } from "@/components/ui/Seal";
import { ctaFinal } from "@/content/fr/home";

export function CtaFinal() {
  return (
    <section className="relative overflow-hidden bg-navy-950 py-24 lg:py-36">
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 opacity-[0.06]"
      >
        <Seal size={520} />
      </div>

      <div className="relative mx-auto flex max-w-[820px] flex-col items-center px-5 text-center md:px-8">
        <RichTitle
          as="h2"
          text={ctaFinal.title}
          className="text-[length:var(--text-display-lg)] font-medium font-display leading-[1.05] text-mist-100"
        />
        <p className="mt-6 max-w-[52ch] text-lg leading-relaxed text-mist-300">
          {ctaFinal.text}
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <LinkButton
            href={ctaFinal.primary.href}
            variant="primary"
            size="lg"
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
