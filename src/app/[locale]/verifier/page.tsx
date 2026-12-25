import { verification } from "@/content/fr/signe";
import type { Metadata } from "next";
import { RichTitle } from "@/components/ui/RichTitle";
import { VerifyPortal } from "@/components/sections/signe/VerifyPortal";
import { buildMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";

export function generateMetadata(): Metadata {
  return buildMetadata({
    title: verification.title,
    description: verification.intro,
    path: "/verifier",
    noindex: true,
  });
}

export default function VerifierPage() {
  return (
    <section className="bg-navy-900 pb-24 pt-16 lg:pt-24">
      <div className="mx-auto w-full max-w-[820px] px-5 md:px-8">
        <Breadcrumbs
          items={[
            { label: "Accueil", href: "/" },
            { label: "Vérifier un document" },
          ]}
        />
        <p className="font-mono text-xs uppercase tracking-[0.14em] text-mist-500">
          ANTOKA SIGNE · VÉRIFIER
        </p>
        <RichTitle
          as="h1"
          text={verification.title}
          className="mt-5 text-[length:var(--text-display-lg)] font-medium font-display leading-[1.05] text-mist-100"
        />
        <p className="mt-5 text-lg leading-relaxed text-mist-300">
          {verification.intro}
        </p>

        <div className="mt-6 rounded-[var(--radius-md)] border border-navy-700 bg-navy-850 p-4 text-sm text-mist-400">
          <strong className="text-mist-200">Mode démonstration.</strong>
          Codes d&apos;exemple :{" "}
          <span className="font-mono text-mist-200">DEMO-0001</span>{" "}
          (authentique),{" "}
          <span className="font-mono text-mist-200">DEMO-0002</span> (révoqué),{" "}
          <span className="font-mono text-mist-200">DEMO-0003</span>{" "}
          (introuvable).
        </div>

        <div className="mt-10 rounded-[var(--radius-xl)] border border-navy-700 bg-navy-900 p-6 md:p-8">
          <VerifyPortal />
        </div>
      </div>
    </section>
  );
}
