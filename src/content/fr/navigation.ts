import type { NavItem, Cta } from "@/content/schema";

/** Navigation principale (base/02 §2.1). */
export const primaryNav: NavItem[] = [
  {
    label: "Vérifier une entreprise",
    items: [
      {
        label: "Vérifier une entreprise",
        href: "/evidence-operator",
        description: "Le dossier de preuve sur les entreprises",
      },
      {
        label: "Dossier exemple",
        href: "/evidence-operator/dossier-exemple",
        description: "Parcourir un dossier fictif complet",
      },
      {
        label: "Méthode",
        href: "/evidence-operator#methode",
        description: "De votre demande au dossier validé",
      },
    ],
    cta: {
      label: "Demander un dossier pilote",
      href: "/contact?intent=pilote-evidence",
      intent: "pilote-evidence",
      variant: "primary",
    },
  },
  {
    label: "Signer un document",
    items: [
      {
        label: "Signer un document",
        href: "/signe",
        description: "Signer, sceller, vérifier",
      },
      {
        label: "Pour les établissements",
        href: "/signe/verifier",
        description: "Diplômes et attestations à QR code",
      },
      {
        label: "Tarifs",
        href: "/signe/tarifs",
        description: "Grille tarifaire en ariary",
      },
      {
        label: "Accès anticipé",
        href: "/contact?intent=acces-signe",
        description: "Rejoindre les premiers membres",
      },
    ],
    cta: {
      label: "Rejoindre l'accès anticipé",
      href: "/contact?intent=acces-signe",
      intent: "acces-signe",
      variant: "primary",
    },
  },
  { label: "Notre méthode", href: "/confiance" },
];

/** CTA principal par défaut de l'en-tête. */
export const headerCta: Cta = {
  label: "Vérifier un document",
  href: "/verifier",
  variant: "primary",
};

export const navCopy = {
  demo: "Démo",
  short: "Vérifier",
  locale: "FR",
  prompt: "Contacter l’équipe",
};
