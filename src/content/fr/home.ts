/**
 * Contenu de la page d'accueil — textes exacts de base/04 (§S1–S11).
 * Ne pas réécrire « pour faire mieux » ; *mot* = accent italique or (RichTitle).
 */

export const homeMeta = {
  title: "Antoka — La preuve que l'on peut expliquer | Madagascar",
  description:
    "Antoka vérifie qui est derrière les entreprises malgaches et rend vos documents signés vérifiables par tous. Sources citées, aucun score.",
};

export const hero = {
  eyebrow: "NÉE À MADAGASCAR · INFRASTRUCTURE DE PREUVE",
  title: "La preuve que l'on peut *expliquer*.",
  lead: "Antoka établit qui est derrière une entreprise malgache et rend chaque document signé vérifiable par tous. Chaque information a une source. Chaque décision reste la vôtre.",
  primaryCta: { label: "Demander une démo", href: "/contact?intent=autre" },
  secondaryCta: {
    label: "Découvrir nos deux produits",
    href: "#produits",
  },
  proof: [
    "Sources citées",
    "Revue humaine à quatre yeux",
    "Aucun score",
    "Conçu pour un hébergement à Madagascar",
  ],
  visualCaption: "Données fictives — démonstration",
};

export const problem = {
  eyebrow: "LE CONSTAT",
  title: "À Madagascar, faire confiance coûte des *jours*.",
  lead: "Avant de signer avec un fournisseur, d'auditer un client ou de recruter un diplômé, il faut vérifier. Aujourd'hui, cela veut dire des guichets, des photocopies, des appels et beaucoup d'incertitude.",
  items: [
    {
      title: "Qui est derrière cette entreprise ?",
      body: "Existence, représentants, bénéficiaires : l'information est dispersée entre plusieurs guichets, et les bases de données étrangères couvrent mal Madagascar.",
    },
    {
      title: "Ce document est-il authentique ?",
      body: "Un PDF scanné, une signature manuscrite photographiée, un diplôme imprimé : rien de tout cela ne prouve qui a signé, ni que le document n'a pas été modifié.",
    },
    {
      title: "Qui pourra le démontrer plus tard ?",
      body: "Quand un auditeur, un juge ou un partenaire demande « comment le savez-vous ? », la réponse tient trop souvent dans un courriel ou dans la mémoire de quelqu'un.",
    },
  ],
  transition:
    "Antoka remplace l'incertitude par des preuves que l'on peut montrer, sourcer et vérifier.",
};

export const products = {
  eyebrow: "DEUX PRODUITS, UNE MÊME EXIGENCE",
  title: "Prouver qui est derrière une entreprise. Prouver qui a *signé*.",
  evidence: {
    eyebrow: "POUR LES CABINETS D'AUDIT, AVOCATS, FONDS ET GROUPES",
    name: "Antoka Evidence Operator",
    promise: "Le dossier de preuve sur les entreprises malgaches.",
    body: "Vous nous confiez une entreprise à vérifier. Nos analystes établissent son existence, ses représentants, ses bénéficiaires effectifs et son criblage, puis un réviseur valide chaque élément. Vous recevez un dossier où chaque information porte un statut et sa source.",
    points: [
      "9 familles d'information, 21 attributs vérifiés",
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
    eyebrow: "POUR LES CABINETS, ONG, ÉTABLISSEMENTS ET PME",
    name: "Antoka Signe",
    promise: "La signature malgache que tout le monde peut vérifier.",
    body: "Faites signer un contrat sur téléphone en quelques minutes, scellez un document pour prouver qu'il n'a pas été modifié, émettez des diplômes et attestations qu'un simple QR code permet de vérifier.",
    points: [
      "Signer — sur téléphone, avec un code SMS lié au document",
      "Sceller — un reçu d'existence et d'intégrité pour chaque PDF",
      "Vérifier — un QR code que n'importe qui peut contrôler, sans compte",
    ],
    badge: "Accès anticipé",
    primary: { label: "Découvrir Antoka Signe", href: "/signe" },
    secondary: { label: "Vérifier un document", href: "/verifier" },
  },
};

export const anatomy = {
  eyebrow: "NOTRE MÉTHODE",
  title: "Une preuve Antoka se *lit*, ligne par ligne.",
  lead: "Un « oui » ou un « non » ne suffit pas. Pour chaque information, nous indiquons ce que nous avons constaté, comment, d'après quelle pièce, à quelle date, et qui l'a validé. Survolez une ligne pour l'ouvrir.",
  annotations: [
    { label: "L'attribut", text: "Ce que l'on cherche à établir. Ici : le représentant légal de l'entreprise." },
    { label: "Le statut", text: "Vérifié, Partiel, Non vérifiable ou Contradictoire. Un statut, pas une note." },
    { label: "Le motif", text: "Pourquoi ce statut, choisi dans une liste fermée de motifs : pas d'interprétation libre." },
    { label: "La pièce et la source", text: "Le document consulté et l'endroit où il a été obtenu. Vous pouvez le citer." },
    { label: "La date et la règle", text: "Quand la vérification a été faite, et quelle règle de notre méthode a été appliquée." },
    { label: "L'analyste et le réviseur", text: "Une personne établit la preuve, une autre la valide. L'IA peut aider à lire, jamais à décider." },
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
    { title: "Chaque information a une source.", body: "Nous ne disons rien que nous ne puissions montrer : la pièce, l'endroit où elle a été obtenue et la date." },
    { title: "Une personne prouve, une autre valide.", body: "Le principe des quatre yeux s'applique à chaque dossier. Les outils, y compris l'IA, assistent ; ils ne décident pas." },
    { title: "Des statuts, jamais de score.", body: "Nous refusons de résumer une entreprise ou une personne en un chiffre. Nous disons ce qui est établi, ce qui manque, et ce qui se contredit." },
    { title: "Vérifiable sans nous croire sur parole.", body: "Un document scellé par Antoka Signe se vérifie par n'importe qui, avec un QR code ou le fichier lui-même." },
    { title: "La décision vous appartient.", body: "Nous fournissons la preuve. Accepter un client, signer avec un fournisseur, valider un diplôme : c'est votre décision, en connaissance de cause." },
  ],
  isNot: "Antoka n'est pas un registre officiel, pas une autorité, pas une note de confiance, pas une chaîne de blocs. Nous sommes un prestataire de preuve, au service de vos décisions.",
  link: { label: "Lire nos principes en détail", href: "/confiance" },
};

export const audiences = {
  eyebrow: "POUR QUI",
  title: "Pour celles et ceux qui doivent *pouvoir le démontrer*.",
  tabs: [
    { label: "Cabinets d'audit", text: "Documentez vos diligences sur les tiers de vos clients avec un dossier sourcé que vous pouvez joindre à vos papiers de travail.", product: "Evidence Operator", cta: { label: "Demander un dossier pilote", href: "/contact?intent=pilote-evidence" } },
    { label: "Avocats et fonds", text: "Avant une opération, sachez qui détient et qui dirige la contrepartie, et ce qui reste à confirmer.", product: "Evidence Operator", cta: { label: "Voir un dossier exemple", href: "/evidence-operator/dossier-exemple" } },
    { label: "Filiales de groupes", text: "Répondez aux exigences de conformité de votre groupe sur vos fournisseurs et partenaires malgaches.", product: "Evidence Operator", cta: { label: "Nous contacter", href: "/contact?intent=autre" } },
    { label: "ONG et associations", text: "Faites signer conventions, contrats et procès-verbaux à distance, même par des partenaires en région, sur un simple téléphone.", product: "Signe", cta: { label: "Rejoindre l'accès anticipé", href: "/contact?intent=acces-signe" } },
    { label: "Établissements d'enseignement", text: "Émettez des diplômes et attestations qu'un recruteur vérifie en scannant un QR code. Les faux ne passent plus.", product: "Signe · Vérifier", cta: { label: "Devenir établissement pilote", href: "/contact?intent=etablissement" } },
    { label: "PME et indépendants", text: "Signez devis, contrats et bons de commande sans imprimer, et payez en ariary par Mobile Money.", product: "Signe", cta: { label: "Rejoindre l'accès anticipé", href: "/contact?intent=acces-signe" } },
  ],
};

export const local = {
  eyebrow: "ANCRÉ ICI",
  title: "Conçu à Madagascar, pour la réalité *d'ici*.",
  facts: [
    { title: "Les lois malgaches comme cadre de conception", body: "Loi 2014-038 sur la protection des données personnelles ; loi 2014-025 sur la signature électronique." },
    { title: "Données à Madagascar", body: "Nos produits sont conçus pour que les données et leurs sauvegardes restent sur le territoire." },
    { title: "Malgache et français", body: "Antoka Signe est pensé pour fonctionner dans les deux langues, sur un téléphone d'entrée de gamme." },
    { title: "Ariary et Mobile Money", body: "Des prix en ariary et un paiement par les moyens que vos équipes utilisent déjà." },
  ],
};

export const status = {
  eyebrow: "TRANSPARENCE",
  title: "Nous construisons Antoka avec nos *premiers partenaires*.",
  lead: "Antoka est une jeune entreprise. Plutôt que de prétendre le contraire, nous vous proposons de faire partie des premiers à l'utiliser — et d'influencer ce que nous construisons.",
  roadmap: [
    { period: "Décembre 2026 – mars 2027", title: "Entretiens et dossiers pilotes", text: "Nous rencontrons cabinets, ONG et établissements et réalisons les premiers dossiers de preuve sur données d'exemple." },
    { period: "Février 2027", title: "Bêta d'Antoka Signe", text: "Les premiers membres de l'accès anticipé signent et scellent leurs documents." },
    { period: "À partir du printemps 2027", title: "Ouverture d'Antoka Signe", text: "Ouverture progressive, selon les retours de la bêta." },
    { period: "2027 – 2028", title: "Dossiers récurrents et vigilance", text: "Suivi continu des entreprises vérifiées pour nos clients réguliers." },
  ],
  cards: [
    { title: "Programme pilote Evidence Operator", text: "Faites réaliser un dossier sur l'une de vos contreparties, dans des conditions pilotes.", cta: { label: "Demander un dossier pilote", href: "/contact?intent=pilote-evidence" } },
    { title: "Accès anticipé Antoka Signe", text: "Testez Antoka Signe avant tout le monde et aidez-nous à le façonner.", cta: { label: "Rejoindre l'accès anticipé", href: "/contact?intent=acces-signe" } },
  ],
};

export const founders = {
  eyebrow: "L'ÉQUIPE",
  title: "Trois associés, une conviction.",
  quote:
    "« À Madagascar, on nous demande trop souvent de croire sur parole. Nous voulons que chacun puisse montrer ce qu'il avance — et vérifier ce qu'on lui montre. »",
  quoteAuthor: "Les fondateurs d'Antoka",
  people: [
    { name: "Tomefy Andry", role: "Président-directeur général", initials: "TA" },
    { name: "Fahasoavana Zo Anjara", role: "Directeur technique et responsable de la sécurité", initials: "FA" },
    { name: "Rafidimanatsoa Finoana", role: "Communication, marketing et partenariats", initials: "RF" },
  ],
  link: { label: "Notre histoire", href: "/a-propos" },
};

export const faq = {
  title: "Questions fréquentes",
  items: [
    { q: "Qu'est-ce qu'un dossier de preuve, concrètement ?", a: "Un document qui couvre neuf familles d'information sur une entreprise (existence, représentants, bénéficiaires effectifs, criblage…). Chaque information porte un statut, un motif, la pièce, la source, la date et la règle appliquée, et a été validée par un réviseur." },
    { q: "Pourquoi ne donnez-vous pas de score ?", a: "Parce qu'un chiffre cache ses raisons. Quatre statuts explicites et un motif vous disent exactement ce qui est établi, ce qui manque et ce qui se contredit." },
    { q: "Une signature Antoka Signe a-t-elle une valeur juridique à Madagascar ?", a: "La loi 2014-025 reconnaît la signature électronique et n'exige pas de certificat ; une signature est présumée fiable lorsqu'elle remplit les conditions de son article 6.3. Antoka Signe a été conçu à partir de ce cadre. Ces informations sont générales : pour un usage particulier, consultez votre conseil." },
    { q: "Où sont stockées mes données ?", a: "Nos produits sont conçus pour héberger les données et leurs sauvegardes à Madagascar." },
    { q: "Que se passe-t-il si une information est introuvable ?", a: "Elle reçoit le statut « Non vérifiable », avec son motif. Nous ne comblons jamais un vide par une supposition." },
    { q: "Combien cela coûte-t-il ?", a: "Evidence Operator est facturé au dossier, selon sa complexité ; Antoka Signe par abonnement ou à l'unité, en ariary. Contactez-nous pour les conditions pilotes et l'offre fondateurs." },
  ],
  link: { label: "Toutes les questions", href: "/faq" },
};

export const ctaFinal = {
  title: "Montrez ce que vous *avancez*.",
  text: "Parlez-nous d'une entreprise à vérifier ou d'un document à faire signer. Nous vous répondons rapidement.",
  primary: { label: "Demander un dossier pilote", href: "/contact?intent=pilote-evidence" },
  secondary: {
    label: "Rejoindre l'accès anticipé Signe",
    href: "/contact?intent=acces-signe",
  },
};
