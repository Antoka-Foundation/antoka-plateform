import { Scale, Database, Languages, Wallet } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { RichTitle } from "@/components/ui/RichTitle";
import { local } from "@/content/fr/home";

const icons = [Scale, Database, Languages, Wallet];

export function LocalFacts() {
  return (
    <Section tone="night-deep">
      <div className="ant-reveal max-w-[64ch]">
        <p className="font-mono text-xs uppercase tracking-[0.14em] text-mist-500">
          {local.eyebrow}
        </p>
        <RichTitle
          as="h2"
          text={local.title}
          className="mt-5 text-[length:var(--text-display-md)] font-medium font-display leading-[1.1] text-mist-100"
        />
      </div>

      <div className="ant-stagger mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {local.facts.map((fact, i) => {
          const Icon = icons[i];
          return (
            <div key={fact.title}>
              <Icon aria-hidden className="size-6 text-gold-500" />
              <h3 className="mt-4 font-sans text-base font-semibold text-mist-100">
                {fact.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-mist-400">
                {fact.body}
              </p>
            </div>
          );
        })}
      </div>
    </Section>
  );
}
