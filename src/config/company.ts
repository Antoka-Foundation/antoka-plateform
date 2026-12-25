/**
 * Identité légale de l'entreprise. Les champs restent vides tant que la
 * société n'est pas immatriculée (drapeau `claims.companyRegistered`).
 */
export const company = {
  legalName: "Antoka",
  tagline: "Des preuves que l’on peut expliquer.",
  location: "Antananarivo, Madagascar",
  founded: "Madagascar",
  // Renseignés après immatriculation (janv. 2027) :
  legalForm: null as string | null,
  nif: null as string | null,
  stat: null as string | null,
  registeredAddress: null as string | null,
} as const;
