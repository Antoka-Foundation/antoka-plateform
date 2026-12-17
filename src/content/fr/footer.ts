import type { FooterColumn } from "@/content/schema";

/** Colonnes du pied de page (base/02 §2.3). */
export const footerColumns: FooterColumn[] = [
  {
    title: "Produits",
    links: [
      { label: "Evidence Operator", href: "/evidence-operator" },
      { label: "Dossier exemple", href: "/evidence-operator/dossier-exemple" },
      { label: "Antoka Signe", href: "/signe" },
      { label: "Signe pour les établissements", href: "/signe/verifier" },
    ],
  },
  {
    title: "Confiance",
    links: [
      { label: "Nos principes", href: "/confiance" },
      { label: "Données et sécurité", href: "/confiance#donnees" },
      { label: "Cadre légal", href: "/confiance#cadre-legal" },
      { label: "Vérifier un document · Démo", href: "/verifier" },
    ],
  },
  {
    title: "Entreprise",
    links: [
      { label: "À propos", href: "/a-propos" },
      { label: "Contacter l’équipe", href: "/contact?intent=autre" },
      { label: "FAQ", href: "/faq" },
    ],
  },
];

export const footerLegal = [
  { label: "Mentions légales", href: "/mentions-legales" },
  { label: "Confidentialité", href: "/confidentialite" },
  { label: "CGU", href: "/cgu" },
];
