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
      problem: "Le mandat permet-il de signer seul pour ce montant ?",
      result:
        "Repérez les écarts entre les pièces et les points qui restent à confirmer.",
    },
    {
      need: "Je dois gérer des attestations",
      link: "Découvrir Antoka Signe",
      name: "Antoka Signe",
      href: "/signe",
      body: "Pour les centres de formation et organismes émetteurs.",
      problem: "Après une correction, quelle attestation présenter ?",
      result:
        "Préparez une série et suivez les versions remplacées ou retirées par votre centre.",
    },
  ],
  choose: "Cas pratiques",
  exampleSelector: "Choisir un exemple",
  cases: ["Portefeuille", "Mandat", "Attestation"],
  portfolioQuestion: "Qui dirige la société selon les pièces du dossier ?",
  // Pièces de l’extrait fictif du premier écran : constat « Gérant » du dossier exemple.
  pieces: [
    {
      title: "Statuts",
      ref: "Pièce 1 · art. 14",
      before: "La société est gérée par",
      mention: "M. EXEMPLE Rakoto",
      after: ", nommé sans limitation de durée.",
    },
    {
      title: "Procès-verbal d’assemblée",
      ref: "Pièce 2 · 2e résolution",
      before: "L’assemblée nomme",
      mention: "Mme EXEMPLE Rasoa",
      after: " en qualité de gérante de la société.",
    },
  ],
  finding: { status: "Constat", next: "Suite proposée" },
  signedBy: ["Établi par", "relu par"],
  reassurance: "Aucun document confidentiel demandé au premier contact.",
  // Chaque principe du premier écran mène à l’endroit où il se vérifie.
  proofs: ["#livrable", "#methode", "#statuts", "#nous-verifier"],
  problem: "Que peut-on conclure des pièces disponibles ?",
  method: "Notre méthode",
  trace: "Une conclusion doit pouvoir être retracée.",
  steps: [
    [
      "Définir le périmètre",
      "Quelle organisation, quelle opération, quelle date et quelles pièces peuvent être examinées ?",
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
  local: "Une connaissance documentaire ancrée à Madagascar.",
  context:
    "Antoka travaille sur des dossiers relatifs à des organisations malgaches et tient compte des sources, procédures, conditions d’accès et limites propres à chaque recherche.",
  limits: "La transparence fait partie du résultat.",
  responsibility:
    "Une concordance de nom ne suffit pas toujours à identifier une personne. Votre équipe conserve la décision professionnelle. Le centre reste responsable des attestations qu’il émet.",
  review:
    "La méthode prévoit deux lectures. Un analyste prépare les constats et une autre personne les relit avant restitution.",
  more: "Explorer notre méthode",
  closing: "Quel dossier souhaitez‑vous examiner ?",
  next: "Décrivez votre besoin, le volume approximatif et votre échéance. Gardez vos pièces confidentielles jusqu’à la confirmation du périmètre.",
  cta: "Décrire mon besoin",
  direct: "Ou écrivez-nous :",
};
/** Vue réelle de la capitale. L’attribution est exigée par la licence. */
export const skyline = {
  src: "/photos/antananarivo-lac-anosy.webp",
  alt: "Antananarivo en fin de journée : le lac Anosy et, sur la colline éclairée, le palais du Rova.",
  place: "Lac Anosy, Antananarivo",
  by: "Photo",
  author: "Chad Teer",
  date: "27 mai 2008",
  source:
    "https://commons.wikimedia.org/wiki/File:Antananarivo01_(Chad_Teer).jpg",
  licence: "CC BY 2.0",
  licenceHref: "https://creativecommons.org/licenses/by/2.0/deed.fr",
  edits: "recadrée et assombrie",
};
/** Ligne de dossier annotée (base/04 S4). Les valeurs viennent du dossier exemple. */
export const anatomy = {
  title: "Une preuve Antoka se lit, ligne par ligne.",
  lead: "Un « oui » ou un « non » ne suffit pas. Pour chaque information, nous indiquons ce que nous avons constaté, comment, d’après quelle pièce, à quelle date, et qui l’a validé.",
  document: "Dossier de preuve",
  note: "Exemple fictif. Les références de règles sont illustratives.",
  open: "Ouvrir ce constat",
  link: "Lire le dossier exemple complet",
  marks: [
    ["L’attribut", "Ce que l’on cherche à établir."],
    ["Le statut", "Un statut, pas une note."],
    ["Le motif", "Pourquoi ce statut, choisi dans une liste fermée."],
    [
      "La pièce et la source",
      "Le document consulté et l’endroit où il a été obtenu. Vous pouvez le citer.",
    ],
    [
      "La date et la règle",
      "Quand la vérification a été faite, et selon quelle règle de notre méthode.",
    ],
    [
      "L’analyste et le réviseur",
      "Une personne établit la preuve, une autre la valide. L’IA peut aider à lire, jamais à décider.",
    ],
  ],
} as const;
/** Ce qu’un acheteur prudent vérifie sur nous avant de confier un dossier. */
export const scrutiny = {
  title: "Commencez par nous vérifier.",
  lead: "Vendre de la preuve oblige à une exigence particulière : être soi-même vérifiable.",
  // À mettre à jour à chaque relecture des réponses ci-dessous.
  reviewed: "2026-12-27",
  asOf: "Réponses relues le",
  items: [
    {
      question: "Où en est la société ?",
      // La réponse suit le drapeau `claims.companyRegistered`.
      answer: null,
      link: {
        label: "Voir la feuille de route",
        href: "/a-propos#feuille-de-route",
      },
    },
    {
      question: "Sur quoi vous juger ?",
      answer:
        "Antoka est une jeune entreprise et ne prétend pas le contraire. Un dossier exemple complet est ouvert à la lecture, sans inscription.",
      link: {
        label: "Voir un dossier exemple",
        href: "/evidence-operator/dossier-exemple",
      },
    },
    {
      question: "Que n’êtes-vous pas ?",
      answer:
        "Ni un registre officiel, ni une autorité, ni une note de confiance. Nous sommes un prestataire de preuve, au service de vos décisions.",
      link: { label: "Lire nos principes", href: "/confiance" },
    },
    {
      question: "Que deviennent mes pièces ?",
      answer:
        "Seules les personnes affectées à votre mission y accèdent. Vous ne les transmettez qu’après accord, par le canal convenu.",
      link: { label: "Données et sécurité", href: "/confiance#donnees" },
    },
  ],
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
    question: "Quelle pièce comparer aux statuts ?",
    options: [
      [
        "Procès-verbal",
        "Gérants différents",
        "Les statuts citent A et le procès-verbal cite B. Demandez l’acte de nomination applicable à la date de l’opération.",
        "alert",
      ],
      [
        "Fiche interne",
        "Même nom sur les deux pièces",
        "Les deux pièces citent A. Cette concordance ne confirme pas à elle seule qui dirige la société. Recherchez une source indépendante à jour.",
        "open",
      ],
    ],
  },
  C: {
    title: report.title,
    source: "Mandat, art. 4 · Plafond de 5 000 000 MGA",
    question: "Quel montant figure sur le contrat ?",
    options: [
      [
        "7 000 000 MGA",
        "Deux signatures requises",
        "Le montant dépasse le plafond du mandat fictif. Demandez la cosignature prévue à l’article 4.",
        "alert",
      ],
      [
        "3 000 000 MGA",
        "Montant sous le plafond",
        "La limite de montant est respectée. La date, le signataire et la nature de l’acte restent à contrôler.",
        "open",
      ],
    ],
  },
  S: {
    title: historyExample.title,
    source: "Registre du centre · Correction du nom le 14 janvier",
    question: "Quelle copie consultez-vous le 15 janvier ?",
    options: [
      [
        "Du 12 janvier",
        "Copie remplacée",
        "Le centre a remplacé la première version. Demandez la copie corrigée du 15 janvier.",
        "alert",
      ],
      [
        "Du 15 janvier",
        "Version en cours",
        "Le centre indique que cette version remplace celle du 12 janvier. Ce statut décrit la copie, pas le niveau de compétence du titulaire.",
        "ok",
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
