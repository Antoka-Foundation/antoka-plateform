import type { NavItem, Cta } from "@/content/schema";

/** Navigation principale (base/02 §2.1). */
export const primaryNav: NavItem[] = [
  {
    label: "Evidence Operator",
    items: [
      {
        label: "Présentation",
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
    label: "Signe",
    items: [
      {
        label: "Présentation",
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
  { label: "Vérifier un document", href: "/verifier" },
  { label: "Confiance", href: "/confiance" },
  { label: "À propos", href: "/a-propos" },
];

/** CTA principal par défaut de l'en-tête. */
export const headerCta: Cta = {
  label: "Demander une démo",
  href: "/contact?intent=autre",
  intent: "autre",
  variant: "primary",
};
