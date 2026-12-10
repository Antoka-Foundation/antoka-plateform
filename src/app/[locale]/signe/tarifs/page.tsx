import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { Section } from "@/components/ui/Section";
import { RichTitle } from "@/components/ui/RichTitle";
import { LinkButton } from "@/components/ui/Button";
import { buildMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { claims } from "@/config/claims";
import { signeTarifs, gCta } from "@/content/fr/signe";

export function generateMetadata(): Metadata {
  return buildMetadata({
    title: "Tarifs Antoka Signe — prix en ariary",
    description:
      "Tarifs Antoka Signe en ariary : Découverte, Essentiel, Pro, Organisation, Vérifier et Sceller. Conditions pilotes pour les premiers membres.",
    path: "/signe/tarifs",
  });
}

export default function SigneTarifsPage() {
  if (!claims.showSignePrices) {
    redirect("/signe#tarifs");
  }

  return (
    <Section tone="night">
      <Breadcrumbs
        items={[
          { label: "Accueil", href: "/" },
          { label: "Antoka Signe", href: "/signe" },
          { label: "Tarifs" },
        ]}
      />
      <RichTitle
        as="h1"
        text="Des prix *en ariary*, sans surprise."
        className="text-[length:var(--text-display-lg)] font-medium font-display leading-[1.05] text-mist-100"
      />
      <p className="mt-5 max-w-[64ch] text-lg leading-relaxed text-mist-300">
        {signeTarifs.intro}
      </p>

      <div className="mt-10 overflow-x-auto">
        <table className="w-full min-w-[720px] border-collapse text-left">
          <thead>
            <tr className="border-b border-navy-700">
              <th className="py-3 pr-4 font-mono text-xs uppercase tracking-wide text-mist-500">
                Formule
              </th>
              <th className="px-4 py-3 font-mono text-xs uppercase tracking-wide text-mist-500">
                Prix
              </th>
              <th className="px-4 py-3 font-mono text-xs uppercase tracking-wide text-mist-500">
                Pour qui
              </th>
              <th className="px-4 py-3 font-mono text-xs uppercase tracking-wide text-mist-500">
                Contenu
              </th>
            </tr>
          </thead>
          <tbody>
            {signeTarifs.rows.map((row) => (
              <tr
                key={row.name}
                className={
                  "highlight" in row && row.highlight
                    ? "border-b border-navy-800 bg-gold-500/5"
                    : "border-b border-navy-800"
                }
              >
                <td className="py-3 pr-4 text-sm font-semibold text-mist-100">
                  {row.name}
                </td>
                <td className="px-4 py-3 text-sm text-gold-400">
                  {row.price}
                </td>
                <td className="px-4 py-3 text-sm text-mist-400">
                  {row.target}
                </td>
                <td className="px-4 py-3 text-sm text-mist-400">
                  {row.content}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-10 flex flex-wrap items-center gap-4">
        <LinkButton href={gCta.primary.href} variant="primary" size="lg">
          {gCta.primary.label}
        </LinkButton>
        <p className="text-sm text-mist-500">
          Conditions pilotes pour les premiers membres. Montants en ariary.
        </p>
      </div>
    </Section>
  );
}
