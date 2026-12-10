import { Building2, FileSearch, Archive } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { RichTitle } from "@/components/ui/RichTitle";
import { problem } from "@/content/fr/home";

const icons = [Building2, FileSearch, Archive];

export function Problem() {
  return (
    <Section tone="night-deep">
      <div className="ant-reveal max-w-[64ch]">
        <p className="font-mono text-xs uppercase tracking-[0.14em] text-mist-500">
          {problem.eyebrow}
        </p>
        <RichTitle
          as="h2"
          text={problem.title}
          className="mt-5 text-[length:var(--text-display-md)] font-medium font-display leading-[1.1] text-mist-100"
        />
        <p className="mt-5 text-lg leading-relaxed text-mist-300">
          {problem.lead}
        </p>
      </div>

      <div className="ant-stagger mt-8 grid gap-3 md:gap-4 md:grid-cols-3">
        {problem.items.map((item, i) => {
          const Icon = icons[i];
          return (
            <div
              key={item.title}
              className="rounded-[var(--radius-lg)] border border-navy-700 bg-navy-850 p-5 shadow-[var(--shadow-card)]"
            >
              <Icon aria-hidden className="size-6 text-gold-500" />
              <h3 className="mt-3 font-sans text-base font-semibold text-mist-100 sm:mt-4 sm:text-lg">
                {item.title}
              </h3>
              <p className="mt-1.5 text-[13px] leading-snug text-mist-400 sm:mt-2 sm:text-sm">
                {item.body}
              </p>
            </div>
          );
        })}
      </div>

      <p className="mx-auto mt-10 max-w-[60ch] text-center font-display text-xl italic text-mist-100/90">
        {problem.transition}
      </p>
    </Section>
  );
}
