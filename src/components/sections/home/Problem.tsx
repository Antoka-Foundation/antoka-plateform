import { Building2, FileSearch, Archive } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { RichTitle } from "@/components/ui/RichTitle";
import { problem } from "@/content/fr/home";

const icons = [Building2, FileSearch, Archive];

export function Problem() {
  return (
    <Section tone="night-deep">
      <div className="ant-reveal grid gap-x-12 lg:grid-cols-2 lg:items-end">
        <p className="font-mono text-xs uppercase tracking-[0.14em] text-gold-400 lg:col-span-2">
          {problem.eyebrow}
        </p>
        <RichTitle
          as="h2"
          text={problem.title}
          className="mt-5 text-[length:var(--text-display-md)] font-medium font-display leading-[1.1] text-mist-100"
        />
        <p className="mt-4 leading-relaxed text-mist-400">{problem.lead}</p>
      </div>

      <div className="ant-stagger mt-8 grid gap-3 md:gap-4 md:grid-cols-3">
        {problem.items.map((item, i) => {
          const Icon = icons[i];
          return (
            <div
              key={item.title}
              className="border-t border-white/15 py-4 sm:py-6"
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

      <p className="mx-auto mt-6 max-w-[60ch] text-center font-display text-xl text-mist-100/90">
        {problem.transition}
      </p>
    </Section>
  );
}
