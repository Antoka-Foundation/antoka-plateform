/**
 * Registre des affirmations (Claims Registry).
 *
 * ⚠️ Seul le CEO modifie ce fichier. Chaque drapeau passé à `true` doit être
 * justifié par une preuve (date + référence du document) en commentaire.
 * Un drapeau `false` = l'affirmation n'est jamais rendue d'une façon qui la
 * présenterait comme acquise. Voir base/09 §7.
 */
export const claims = {
  companyRegistered: false, // Société immatriculée (janv. 2027 visé)
  cmilFiled: false, // Déclaration CMIL déposée
  legalOpinion: false, // Avis écrit d'avocat sans blocage reçu
  dataHostedInMadagascar: false, // Hébergement effectif à Madagascar en production
  signeBeta: false, // Bêta Antoka Signe ouverte (R1, 26.02.2027 visé)
  signePublic: false, // Ouverture publique (porte G-S2)
  showSignePrices: true, // Grille SG-D3 : prix des docs validés par le CEO
  showEvidencePrices: true, // Grille AU-07 : prix des docs validés par le CEO
  founderOffer: false, // Offre fondateurs -30 % non activée (à valider séparément)
  demoVideo: false, // Vidéo de démonstration disponible (31.01.2027 visé)
  sampleDossierPdf: false, // PDF du dossier exemple disponible dans /public/samples
  responseTimeDays: null as number | null, // Délai de réponse engagé (null = formulation neutre)
} as const;

export type Claims = typeof claims;
