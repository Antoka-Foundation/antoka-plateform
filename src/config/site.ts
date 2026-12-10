/**
 * Configuration globale du site. Les e-mails marqués `null` restent à créer /
 * confirmer par le CTO (décision D8). Ne jamais afficher une adresse non validée.
 */
export const site = {
  url: "https://www.antoka.mg",
  name: "Antoka",
  locale: "fr_MG",
  contactEmail: "contact@antoka.mg",
  securityEmail: null as string | null, // securite@antoka.mg à créer (D8)
  socials: {
    linkedin: null as string | null,
    facebook: null as string | null,
  },
} as const;
