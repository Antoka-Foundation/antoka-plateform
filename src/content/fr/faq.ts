/** Contenu — /faq (base/07 §5). Groupes + questions. */

export const faqMeta = {
  title: "FAQ — Questions fréquentes | Antoka",
  description:
    "Antoka, Evidence Operator, Antoka Signe, données et sécurité : les réponses aux questions les plus fréquentes.",
};

export const faqHero = {
  title: "Questions fréquentes",
  lead: "Tout ce que l'on nous demande le plus souvent, par produit et par thème.",
};

export const faqGroups = [
  {
    id: "antoka",
    title: "Antoka",
    items: [
      { q: "Qu'est-ce qu'Antoka ?", a: "Une entreprise malgache qui fournit de la preuve explicable : des dossiers de preuve sur les entreprises (Evidence Operator) et des outils de signature, de scellement et de vérification de documents (Signe)." },
      { q: "Antoka est-il un organisme officiel ?", a: "Non. Antoka est une entreprise privée. Nous consultons des sources officielles, mais nous ne sommes ni un registre ni une autorité." },
      { q: "Pourquoi ne donnez-vous pas de score ?", a: "Parce qu'un chiffre cache ses raisons. Quatre statuts explicites et un motif vous disent exactement ce qui est établi, ce qui manque et ce qui se contredit. Vous décidez en connaissance de cause." },
      { q: "Utilisez-vous l'intelligence artificielle ?", a: "Oui, comme assistant pour lire et classer des documents. Jamais pour décider : un analyste établit chaque information et un réviseur la valide." },
      { q: "Combien cela coûte-t-il ?", a: "Evidence Operator est facturé au dossier, selon sa complexité ; Antoka Signe par abonnement ou à l'unité, en ariary. Contactez-nous pour les conditions pilotes et l'offre fondateurs." },
    ],
  },
  {
    id: "evidence-operator",
    title: "Evidence Operator",
    items: [
      { q: "Qu'est-ce qu'un dossier de preuve, concrètement ?", a: "Un document qui couvre neuf familles d'information sur une entreprise (existence, représentants, bénéficiaires effectifs, criblage…). Chaque information porte un statut, un motif, la pièce, la source, la date et la règle appliquée, et a été validée par un réviseur." },
      { q: "Combien de temps faut-il pour obtenir un dossier ?", a: "Le délai dépend de la formule et des pièces à obtenir ; nous vous donnons un délai indicatif avant de commencer. Lorsqu'une pièce doit être commandée auprès d'un greffe, cela peut ajouter plusieurs jours." },
      { q: "Que se passe-t-il si une information est introuvable ?", a: "Elle reçoit le statut « Non vérifiable », avec le motif. Un dossier honnête vaut mieux qu'un dossier complet en apparence." },
      { q: "Pouvez-vous vérifier des personnes physiques ?", a: "Evidence Operator porte sur les personnes morales. Les dirigeants et bénéficiaires sont identifiés dans leur rôle au sein de l'entreprise, dans le respect de la loi 2014-038." },
      { q: "Puis-je utiliser le dossier dans mes papiers de travail d'audit ?", a: "Oui, c'est l'usage prévu : chaque information est sourcée et datée pour être citée." },
    ],
  },
  {
    id: "signe",
    title: "Antoka Signe",
    items: [
      { q: "Mes signataires doivent-ils créer un compte ?", a: "Non. Ils reçoivent un lien, lisent et confirment avec un code SMS." },
      { q: "Faut-il un smartphone récent ?", a: "Non. Antoka Signe est pensé pour les téléphones d'entrée de gamme et les connexions lentes." },
      { q: "Une signature Antoka Signe a-t-elle une valeur juridique à Madagascar ?", a: "La loi 2014-025 reconnaît la signature électronique et n'exige pas de certificat ; une signature est présumée fiable lorsqu'elle remplit les conditions de son article 6.3. Antoka Signe a été conçu à partir de ce cadre. Ces informations sont générales : pour un usage particulier, consultez votre conseil." },
      { q: "Comment vérifier un document que j'ai reçu ?", a: "Scannez son QR code, ou rendez-vous sur antoka.mg/verifier pour saisir son code ou déposer le fichier." },
    ],
  },
  {
    id: "donnees",
    title: "Données et sécurité",
    items: [
      { q: "Où sont stockées mes données ?", a: "Nos produits sont conçus pour héberger les données et leurs sauvegardes à Madagascar." },
      { q: "Collectez-vous des données biométriques ?", a: "Non, jamais." },
      { q: "Que se passe-t-il si une information est introuvable ?", a: "Elle reçoit le statut « Non vérifiable », avec son motif. Nous ne comblons jamais un vide par une supposition." },
      { q: "Qui peut voir mon dossier ?", a: "Vous, l'analyste et le réviseur affectés à votre mission. Personne d'autre." },
    ],
  },
] as const;
