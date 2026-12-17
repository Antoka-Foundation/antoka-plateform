/**
 * Contenu de la page d'accueil — version condensée (moins de prose, mêmes faits).
 * *mot* = accent italique or (RichTitle).
 */

export const homeMeta = {
  title: "Antoka — La preuve que l'on peut expliquer | Madagascar",
  description:
    "Antoka vérifie qui est derrière les entreprises malgaches et rend vos documents signés vérifiables par tous. Sources citées, aucun score.",
};

export const hero = {
  eyebrow: "NÉE À MADAGASCAR · INFRASTRUCTURE DE PREUVE",
  title: "La preuve que l'on peut *expliquer*.",
  lead: "Antoka prouve qui est derrière une entreprise malgache et rend chaque document signé vérifiable. Chaque information a une source. La décision reste la vôtre.",
  primaryCta: { label: "Demander une démo", href: "/contact?intent=autre" },
  secondaryCta: {
    label: "Découvrir nos deux produits",
    href: "#produits",
  },
  proof: [
    "Sources citées",
    "Revue à quatre yeux",
    "Aucun score",
    "Ancré à Madagascar",
  ],
  preview: {
    title: "Dossier de preuve",
    company: "EXEMPLE SARL",
    location: "Antananarivo",
    rows: [
      { label: "Existence juridique", status: "verified" },
      { label: "Bénéficiaire effectif", status: "partial" },
      { label: "Gérant", status: "contradictory" },
    ] as const,
  },
  visualCaption: "Données fictives — démonstration",
};

export const problem = {
  eyebrow: "LE CONSTAT",
  title: "À Madagascar, faire confiance coûte des *jours*.",
  lead: "Avant de signer, d'auditer ou de recruter, il faut vérifier. Aujourd'hui : guichets, photocopies, appels, incertitude.",
  items: [
    {
      title: "Qui est derrière cette entreprise ?",
      body: "L'information est éclatée entre guichets ; les bases étrangères couvrent mal Madagascar.",
    },
    {
      title: "Ce document est-il authentique ?",
      body: "Un scan ou une signature photographiée ne prouvent ni l'auteur, ni l'intégrité.",
    },
    {
      title: "Qui pourra le démontrer plus tard ?",
      body: "Quand on demande « comment le savez-vous ? », il ne reste souvent qu'un courriel.",
    },
  ],
  transition:
    "Antoka remplace l'incertitude par des preuves à montrer, sourcer et vérifier.",
};

export const products = {
  eyebrow: "DEUX PRODUITS, UNE MÊME EXIGENCE",
  title: "Prouver qui est derrière une entreprise. Prouver qui a *signé*.",
  evidence: {
    eyebrow: "CABINETS D'AUDIT · AVOCATS · FONDS · GROUPES",
    name: "Antoka Evidence Operator",
    promise: "Le dossier de preuve sur les entreprises malgaches.",
    body: "Nous établissons l'existence, les représentants, les bénéficiaires et le criblage. Un réviseur valide chaque élément ; vous recevez un dossier où chaque ligne a un statut et sa source.",
    points: [
      "9 familles d'information, 21 attributs",
      "4 statuts explicites — jamais de score",
      "Pièce, source, date et règle pour chaque ligne",
    ],
    primary: {
      label: "Découvrir Evidence Operator",
      href: "/evidence-operator",
    },
    secondary: {
      label: "Voir un dossier exemple",
      href: "/evidence-operator/dossier-exemple",
    },
  },
  signe: {
    eyebrow: "CABINETS · ONG · ÉTABLISSEMENTS · PME",
    name: "Antoka Signe",
    promise: "La signature malgache que tout le monde peut vérifier.",
    body: "Signez sur téléphone, scellez vos PDF, émettez des diplômes vérifiables par QR code. En malgache et en français, payable en ariary.",
    points: [
      "Signer — code SMS lié au document",
      "Sceller — un reçu d'intégrité pour chaque PDF",
      "Vérifier — un QR code contrôlable sans compte",
    ],
    badge: "Accès anticipé",
    primary: { label: "Découvrir Antoka Signe", href: "/signe" },
    secondary: { label: "Vérifier un document", href: "/verifier" },
  },
};

export const anatomy = {
  eyebrow: "NOTRE MÉTHODE",
  title: "Une preuve Antoka se *lit*, ligne par ligne.",
  lead: "Chaque information indique ce qui est constaté, la pièce, la source, la date et qui l'a validé.",
  annotations: [
    { label: "L'attribut", text: "Ce que l'on cherche à établir — ici, le représentant légal." },
    { label: "Le statut", text: "Vérifié, Partiel, Non vérifiable ou Contradictoire. Pas une note." },
    { label: "Le motif", text: "Pourquoi ce statut, dans une liste fermée de motifs." },
    { label: "La pièce et la source", text: "Le document consulté et où il a été obtenu." },
    { label: "La date et la règle", text: "Quand la vérification a été faite, et quelle règle s'applique." },
    { label: "Analyste et réviseur", text: "L'un établit, l'autre valide. L'IA aide à lire, jamais à décider." },
  ],
  example: {
    attribute: "Représentant légal",
    status: "Vérifié",
    reason: "Concordance entre deux sources officielles",
    piece: "Statuts mis à jour + extrait de registre",
    source: "dossier remis par l'entité + guichet compétent",
    date: "14.11.2026",
    rule: "R-REP-02",
    analyst: "A-07",
    reviewer: "R-02",
  },
  caption: "Exemple fictif. Les références de règles sont illustratives.",
  link: {
    label: "Parcourir un dossier exemple complet",
    href: "/evidence-operator/dossier-exemple",
  },
};

export const principles = {
  eyebrow: "CE QUI NE CHANGE JAMAIS",
  title: "Cinq engagements, pour les deux produits.",
  items: [
    { title: "Chaque information a une source.", body: "Rien sans la pièce, la source et la date." },
    { title: "Une personne prouve, une autre valide.", body: "Quatre yeux sur chaque dossier. L'IA assiste, ne décide pas." },
    { title: "Des statuts, jamais de score.", body: "Quatre statuts explicites et un motif — jamais un chiffre." },
    { title: "Vérifiable sans nous croire.", body: "Un document scellé se vérifie par n'importe qui." },
    { title: "La décision vous appartient.", body: "La preuve est à nous ; la décision est à vous." },
  ],
  isNot: "Antoka n'est ni un registre officiel, ni une autorité, ni une note de confiance, ni une chaîne de blocs. Un prestataire de preuve, au service de vos décisions.",
  link: { label: "Lire nos principes", href: "/confiance" },
};

export const audiences = {
  eyebrow: "POUR QUI",
  title: "Pour celles et ceux qui doivent *pouvoir le démontrer*.",
  tabs: [
    { label: "Cabinets d'audit", text: "Un dossier sourcé à joindre à vos papiers de travail.", product: "Evidence Operator", cta: { label: "Demander un dossier pilote", href: "/contact?intent=pilote-evidence" } },
    { label: "Avocats et fonds", text: "Sachez qui détient et dirige la contrepartie.", product: "Evidence Operator", cta: { label: "Voir un dossier exemple", href: "/evidence-operator/dossier-exemple" } },
    { label: "Filiales de groupes", text: "Répondez aux exigences de conformité sur vos fournisseurs malgaches.", product: "Evidence Operator", cta: { label: "Nous contacter", href: "/contact?intent=autre" } },
    { label: "ONG et associations", text: "Faites signer conventions et PV à distance, sur un téléphone.", product: "Signe", cta: { label: "Rejoindre l'accès anticipé", href: "/contact?intent=acces-signe" } },
    { label: "Établissements", text: "Des diplômes qu'un recruteur vérifie par QR code.", product: "Signe · Vérifier", cta: { label: "Devenir établissement pilote", href: "/contact?intent=etablissement" } },
    { label: "PME et indépendants", text: "Signez devis et contrats sans imprimer, payez en ariary.", product: "Signe", cta: { label: "Rejoindre l'accès anticipé", href: "/contact?intent=acces-signe" } },
  ],
};

export const local = {
  eyebrow: "ANCRÉ ICI",
  title: "Conçu à Madagascar, pour la réalité *d'ici*.",
  facts: [
    { title: "Cadre malgache", body: "Loi 2014-038 (données) et 2014-025 (signature électronique)." },
    { title: "Données à Madagascar", body: "Conçu pour garder données et sauvegardes sur le territoire." },
    { title: "Malgache et français", body: "Pensé pour les deux langues, sur un téléphone simple." },
    { title: "Ariary et Mobile Money", body: "Prix en ariary, paiement par Mobile Money." },
  ],
};

export const status = {
  eyebrow: "TRANSPARENCE",
  title: "Nous construisons Antoka avec nos *premiers partenaires*.",
  lead: "Plutôt que de prétendre être installés, nous avançons avec nos premiers partenaires.",
  roadmap: [
    { period: "Décembre 2026 – mars 2027", title: "Entretiens et dossiers pilotes", text: "Premiers dossiers de preuve sur données d'exemple." },
    { period: "Février 2027", title: "Bêta d'Antoka Signe", text: "Les premiers inscrits signent et scellent." },
    { period: "Printemps 2027", title: "Ouverture d'Antoka Signe", text: "Ouverture progressive, selon les retours." },
    { period: "2027 – 2028", title: "Dossiers récurrents et vigilance", text: "Suivi continu des entreprises vérifiées." },
  ],
  cards: [
    { title: "Programme pilote Evidence", text: "Faites réaliser un dossier pilote sur une contrepartie.", cta: { label: "Demander un dossier pilote", href: "/contact?intent=pilote-evidence" } },
    { title: "Accès anticipé Signe", text: "Testez Antoka Signe avant tout le monde.", cta: { label: "Rejoindre l'accès anticipé", href: "/contact?intent=acces-signe" } },
  ],
};

export const founders = {
  eyebrow: "L'ÉQUIPE",
  title: "Trois associés, une conviction.",
  quote:
    "« On nous demande trop souvent de croire sur parole. Nous voulons que chacun puisse montrer ce qu'il avance — et vérifier ce qu'on lui montre. »",
  quoteAuthor: "Les fondateurs d'Antoka",
  people: [
    { name: "Andry Tsiresy Andriambonihaja Tomefy Ny Soa", role: "Fondateur & CEO", initials: "AT" },
    { name: "Fahasoavana Zo Anjara", role: "Co-fondateur & CTO", initials: "FA" },
    { name: "Rafidimanatsoa Finoana", role: "Co-fondateur & CBO", initials: "RF" },
  ],
  link: { label: "Notre histoire", href: "/a-propos" },
};

export const faq = {
  title: "Questions fréquentes",
  items: [
    { q: "Qu'est-ce qu'un dossier de preuve, concrètement ?", a: "Un document couvrant neuf familles d'information, où chaque ligne a un statut, un motif, une pièce, une source et une date, validée par un réviseur." },
    { q: "Pourquoi ne donnez-vous pas de score ?", a: "Un chiffre cache ses raisons. Quatre statuts et un motif montrent ce qui est établi, ce qui manque, ce qui se contredit." },
    { q: "Une signature Antoka Signe a-t-elle une valeur juridique ?", a: "La loi 2014-025 reconnaît la signature électronique et n'exige pas de certificat. Pour un usage sensible, consultez votre conseil." },
    { q: "Où sont stockées mes données ?", a: "Conçues pour héberger données et sauvegardes à Madagascar." },
    { q: "Et si une information est introuvable ?", a: "Elle reçoit le statut « Non vérifiable », avec son motif. Nous ne comblons pas un vide par une supposition." },
    { q: "Combien cela coûte-t-il ?", a: "Evidence au dossier ; Signe à l'abonnement ou à l'unité, en ariary. Contactez-nous pour les conditions pilotes." },
  ],
  link: { label: "Toutes les questions", href: "/faq" },
};

export const ctaFinal = {
  title: "Montrez ce que vous *avancez*.",
  text: "Décrivez une entreprise à vérifier ou un document à signer. Nous répondons rapidement.",
  primary: { label: "Demander un dossier pilote", href: "/contact?intent=pilote-evidence" },
  secondary: {
    label: "Rejoindre l'accès anticipé",
    href: "/contact?intent=acces-signe",
  },
};
