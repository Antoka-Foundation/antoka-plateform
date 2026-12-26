export const homeMeta = {
  title: "Antoka | Entreprises et attestations à Madagascar",
  description:
    "Examinez les pièces d’une entreprise malgache avec Evidence Operator ou préparez et suivez vos attestations de formation avec Antoka Signe.",
  share: "Antoka — Des preuves que l’on peut expliquer.",
};
export const home = {
  eyebrow: "Confiance documentaire à Madagascar",
  title: "Des preuves que",
  accent: "l’on peut expliquer.",
  lead: "Antoka aide les organisations à examiner les documents liés à leurs partenaires et à gérer les attestations qu’elles émettent. Nous rendons visibles les sources, les dates, les écarts et les limites de chaque vérification.",
  extract: "Extrait de dossier · Exemple fictif",
  offers: [
    {
      need: "Je dois vérifier une entreprise",
      link: "Découvrir Evidence Operator",
      name: "Evidence Operator",
      href: "/evidence-operator",
      body: "Pour les cabinets, juristes et organisations qui examinent des entreprises malgaches.",
      problem:
        "Une société est immatriculée. Son gérant peut-il signer seul cette opération ?",
      result:
        "Repérez les écarts entre les pièces et les points qui restent à confirmer.",
    },
    {
      need: "Je dois gérer des attestations",
      link: "Découvrir Antoka Signe",
      name: "Antoka Signe",
      href: "/signe",
      body: "Pour les centres de formation et organismes émetteurs.",
      problem:
        "Une attestation a été corrigée. Comment savoir quelle version fait foi ?",
      result:
        "Préparez une série et suivez les versions remplacées ou retirées par votre centre.",
    },
  ],
  choose: "Cas pratiques",
  exampleSelector: "Choisir un exemple",
  cases: ["Portefeuille", "Mandat", "Attestation"],
  portfolioQuestion: "Cinq dossiers à examiner. Par quelle pièce commencer ?",
  location: "Antananarivo, Madagascar",
  highlands: "Hautes Terres, Madagascar",
  explore: "Explorer les cas pratiques",
  problem: "Un document ne répond pas toujours à toute la question.",
  method: "Notre méthode",
  trace: "Une conclusion doit pouvoir être retracée.",
  steps: [
    [
      "Définir le périmètre",
      "Quelle organisation, quelle opération, quelle date et quelles pièces peuvent être examinées ?",
    ],
    [
      "Examiner et comparer",
      "Distinguer les déclarations, les sources indépendantes, les contradictions et les éléments manquants.",
    ],
    [
      "Restituer clairement",
      "Présenter les constats, leurs références, leurs dates, leurs limites et les suites possibles.",
    ],
  ],
  statusIntro:
    "Une pièce remise par un client ne suffit pas à confirmer une information. Chaque constat précise la source, la date de référence et les limites de la vérification.",
  statuses: "Les quatre statuts d’un constat",
  definitions: [
    [
      "Confirmé à date",
      "Une source indépendante accessible confirme le fait à la date indiquée.",
    ],
    [
      "Déclaré",
      "L’information provient d’une déclaration ou d’une pièce remise, sans confirmation indépendante.",
    ],
    [
      "Contradictoire",
      "Des pièces ou des sources divergent. Le dossier précise sur quel point.",
    ],
    ["Indéterminé", "Les éléments accessibles ne permettent pas de conclure."],
  ],
  local: "Une connaissance documentaire ancrée à Madagascar.",
  context:
    "Antoka travaille sur des dossiers relatifs à des organisations malgaches et tient compte des sources, procédures, conditions d’accès et limites propres à chaque recherche.",
  limits: "La transparence fait partie du résultat.",
  responsibility:
    "Une concordance de nom ne suffit pas toujours à identifier une personne. Votre équipe conserve la décision professionnelle. Le centre reste responsable des attestations qu’il émet.",
  review:
    "La méthode prévoit deux lectures. Un analyste prépare les constats et une autre personne les relit avant restitution.",
  more: "Explorer notre méthode",
  closing: "Quel document ou quelle décision voulez-vous pouvoir expliquer ?",
  next: "Décrivez votre besoin, le volume approximatif et votre échéance. Nous vérifierons si le périmètre peut être pris en charge avant tout partage de documents.",
  cta: "Décrire mon besoin",
};
export const report = {
  label: "Exemple fictif",
  caption: "Fiche documentaire",
  title: "Pouvoir de signature",
  rows: [
    ["Pièce source", "Mandat de représentation, art. 4"],
    ["Date de référence", "12 janvier 2026"],
    ["Constat", "Signature individuelle jusqu’à 5 000 000 MGA."],
    ["Réserve", "Au-delà, une seconde signature est requise."],
  ],
  note: "Exemple entièrement fictif — aucune entreprise ni personne réelle.",
};
export const portfolioExample = {
  ...report,
  title: "Synthèse des écarts",
  rows: [
    ["Pièces comparées", "Statuts et procès-verbal d’assemblée"],
    ["Date de référence", "12 janvier 2026"],
    ["Constat", "Deux gérants différents sont cités pour la même société."],
    ["Suite proposée", "Demander l’acte de nomination à jour."],
  ],
};
export const historyExample = {
  ...report,
  title: "Suivi d’une attestation",
  rows: [
    ["Émission · 12 janvier", "Le centre remet la version initiale."],
    ["Correction · 14 janvier", "Le centre approuve une correction du nom."],
    [
      "Remplacement · 15 janvier",
      "La nouvelle attestation remplace la première.",
    ],
    ["Statut déclaré", "La version initiale est signalée comme remplacée."],
  ],
};
export const status = {
  eyebrow: "TRANSPARENCE",
  title: "Nous construisons Antoka avec nos *premiers partenaires*.",
  lead: "Plutôt que de prétendre être installés, nous avançons avec nos premiers partenaires.",
  roadmap: [
    {
      period: "Décembre 2026 – mars 2027",
      title: "Entretiens et dossiers pilotes",
      text: "Premiers dossiers de preuve sur données d'exemple.",
    },
    {
      period: "Février 2027",
      title: "Bêta d'Antoka Signe",
      text: "Les premiers inscrits signent et scellent.",
    },
    {
      period: "Printemps 2027",
      title: "Ouverture d'Antoka Signe",
      text: "Ouverture progressive, selon les retours.",
    },
    {
      period: "2027 – 2028",
      title: "Dossiers récurrents et vigilance",
      text: "Suivi continu des entreprises vérifiées.",
    },
  ],
  cards: [
    {
      title: "Programme pilote Evidence",
      text: "Faites réaliser un dossier pilote sur une contrepartie.",
      cta: {
        label: "Demander un dossier pilote",
        href: "/contact?intent=pilote-evidence",
      },
    },
    {
      title: "Accès anticipé Signe",
      text: "Testez Antoka Signe avant tout le monde.",
      cta: {
        label: "Rejoindre l'accès anticipé",
        href: "/contact?intent=acces-signe",
      },
    },
  ],
};
