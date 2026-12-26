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
  lead: "Repérez les écarts dans les pièces d’une entreprise malgache ou suivez les versions des attestations de votre centre de formation.",
  guide: "Sans inscription ni dépôt de document",
  scopeLabel: "Périmètre et livrable",
  extract: "Extrait de dossier · Exemple fictif",
  offers: [
    {
      need: "Je dois vérifier une entreprise",
      link: "Découvrir Evidence Operator",
      name: "Evidence Operator",
      href: "/evidence-operator",
      body: "Pour les cabinets, juristes et organisations qui examinent des entreprises malgaches.",
      problem: "Le mandat permet-il de signer seul pour ce montant ?",
      result:
        "Repérez les écarts entre les pièces et les points qui restent à confirmer.",
    },
    {
      need: "Je dois gérer des attestations",
      link: "Découvrir Antoka Signe",
      name: "Antoka Signe",
      href: "/signe",
      body: "Pour les centres de formation et organismes émetteurs.",
      problem: "Après une correction, quelle attestation présenter ?",
      result:
        "Préparez une série et suivez les versions remplacées ou retirées par votre centre.",
    },
  ],
  choose: "Cas pratiques",
  exampleSelector: "Choisir un exemple",
  cases: ["Portefeuille", "Mandat", "Attestation"],
  portfolioQuestion:
    "Qui dirige la société selon les pièces du dossier ?",
  location: "Antananarivo, Madagascar",
  highlands: "Hautes Terres, Madagascar",
  explore: "Explorer les cas pratiques",
  problem: "Que peut-on conclure des pièces disponibles ?",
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
  closing: "Quel dossier souhaitez-vous examiner ?",
  next: "Décrivez votre besoin, le volume approximatif et votre échéance. Gardez vos pièces confidentielles jusqu’à la confirmation du périmètre.",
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
export const simulations = {
  B: {
    title: portfolioExample.title,
    source: "Statuts · Gérant A · 12 janvier 2026",
    question: "Quelle pièce comparer aux statuts ?",
    options: [
      [
        "Procès-verbal",
        "Gérants différents",
        "Les statuts citent A et le procès-verbal cite B. Demandez l’acte de nomination applicable à la date de l’opération.",
      ],
      [
        "Fiche interne",
        "Même nom sur les deux pièces",
        "Les deux pièces citent A. Cette concordance ne confirme pas à elle seule qui dirige la société. Recherchez une source indépendante à jour.",
      ],
    ],
  },
  C: {
    title: report.title,
    source: "Mandat, art. 4 · Plafond de 5 000 000 MGA",
    question: "Quel montant figure sur le contrat ?",
    options: [
      [
        "7 000 000 MGA",
        "Deux signatures requises",
        "Le montant dépasse le plafond du mandat fictif. Demandez la cosignature prévue à l’article 4.",
      ],
      [
        "3 000 000 MGA",
        "Montant sous le plafond",
        "La limite de montant est respectée. La date, le signataire et la nature de l’acte restent à contrôler.",
      ],
    ],
  },
  S: {
    title: historyExample.title,
    source: "Registre du centre · Correction du nom le 14 janvier",
    question: "Quelle copie consultez-vous le 15 janvier ?",
    options: [
      [
        "Du 12 janvier",
        "Copie remplacée",
        "Le centre a remplacé la première version. Demandez la copie corrigée du 15 janvier.",
      ],
      [
        "Du 15 janvier",
        "Version en cours",
        "Le centre indique que cette version remplace celle du 12 janvier. Ce statut décrit la copie, pas le niveau de compétence du titulaire.",
      ],
    ],
  },
} as const;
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
