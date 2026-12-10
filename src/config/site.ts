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
  emails: {
    contact: "contact@antoka.mg",
    tomefy: "tomefy@antoka.mg",
    fahasoavana: "fahasoavana@antoka.mg",
    finoana: "finoana@antoka.mg",
  },
  hosting: "Vercel Inc. · code source sur GitHub",
  socials: {
    linkedin: null as string | null,
    facebook: null as string | null,
  },
} as const;
