import type { FooterColumn } from "@/content/schema";

/** Colonnes du pied de page (base/02 §2.3). */
export const footerColumns: FooterColumn[] = [
  {
    title: "Produits",
    links: [
      { label: "Evidence Operator", href: "/evidence-operator" },
      {
        label: "Revue de portefeuille",
        href: "/evidence-operator/portefeuille-entreprises",
      },
      {
        label: "Pouvoirs de signature",
        href: "/evidence-operator/pouvoirs-de-signature",
      },
      { label: "Antoka Signe", href: "/signe" },
      {
        label: "Attestations de formation",
        href: "/signe/attestations-de-formation",
      },
    ],
  },
  {
    title: "Confiance",
    links: [
      { label: "Notre méthode", href: "/methode" },
      { label: "Nos principes", href: "/confiance" },
      { label: "Données et sécurité", href: "/confiance#donnees" },
      { label: "Cadre légal", href: "/confiance#cadre-legal" },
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
