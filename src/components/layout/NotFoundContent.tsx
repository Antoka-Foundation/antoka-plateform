import Link from "next/link";
import { RichTitle } from "@/components/ui/RichTitle";

const links = [
  { label: "Retour à l'accueil", href: "/" },
  { label: "Evidence Operator", href: "/evidence-operator" },
  { label: "Antoka Signe", href: "/signe" },
  { label: "Vérifier un document", href: "/verifier" },
];

export function NotFoundContent() {
  return (
    <section className="bg-navy-900 py-24 lg:py-40">
      <div className="mx-auto flex w-full max-w-[1240px] flex-col items-start gap-6 px-5 md:px-8 lg:px-12">
        <p className="font-display text-[120px] leading-none text-gold-500/20">
          404
        </p>
        <RichTitle
          as="h1"
          text="Cette page est *introuvable*."
          className="text-4xl font-medium font-display text-mist-100 md:text-5xl"
        />
        <p className="max-w-[56ch] text-lg text-mist-300">
          Nous n&apos;avons trouvé aucune preuve de son existence. Elle a
          peut-être été déplacée lors de la refonte du site.
        </p>
        <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-3">
          {links.map((link) => (
            <li key={link.href}>
              <Link href={link.href} className="text-gold-400 hover:underline">
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
