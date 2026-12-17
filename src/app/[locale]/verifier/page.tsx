import type { Metadata } from "next";
import { RichTitle } from "@/components/ui/RichTitle";
import { VerifyPortal } from "@/components/sections/signe/VerifyPortal";
import { buildMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";

export function generateMetadata(): Metadata {
  return buildMetadata({
    title: "Vérifier un document Antoka",
    description:
      "Vérifiez qu'un document signé ou scellé avec Antoka Signe est authentique et n'a pas été modifié. Saisissez un code ou déposez un PDF.",
    path: "/verifier",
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
          text="Vérifier un *document* Antoka."
          className="mt-5 text-[length:var(--text-display-lg)] font-medium font-display leading-[1.05] text-mist-100"
        />
        <p className="mt-5 text-lg leading-relaxed text-mist-300">
          Vous avez reçu un document signé ou scellé avec Antoka Signe ?
          Vérifiez qu&apos;il est authentique et qu&apos;il n&apos;a pas été
          modifié.
        </p>

        <div className="mt-6 rounded-[var(--radius-md)] border border-navy-700 bg-navy-850 p-4 text-sm text-mist-400">
          <strong className="text-mist-200">Mode démonstration.</strong> Le
          service de vérification ouvrira avec la bêta d&apos;Antoka Signe.
          Codes d&apos;exemple :{" "}
          <span className="font-mono text-mist-200">DEMO-0001</span> (authentique),{" "}
          <span className="font-mono text-mist-200">DEMO-0002</span> (révoqué),{" "}
          <span className="font-mono text-mist-200">DEMO-0003</span> (introuvable).
        </div>

        <div className="mt-10 rounded-[var(--radius-xl)] border border-navy-700 bg-navy-900 p-6 md:p-8">
          <VerifyPortal />
        </div>
      </div>
    </section>
  );
}
