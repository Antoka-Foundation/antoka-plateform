export const paths = {
  evidence: "/evidence-operator",
  B: "/evidence-operator/portefeuille-entreprises",
  C: "/evidence-operator/pouvoirs-de-signature",
  signe: "/signe",
  S: "/signe/attestations-de-formation",
  contact: "/contact",
} as const;
export type Offer = Exclude<keyof typeof paths, "contact">;
export const offers = {
  evidence: {
    label: "Antoka Evidence Operator",
    meta: "Vérification documentaire d’entreprise à Madagascar",
    title:
      "Vérifier une entreprise malgache, sans perdre la trace de ce qui est établi.",
    lead: "Antoka examine les pièces disponibles sur une entreprise, compare les informations utiles et restitue les constats avec leurs sources, leurs dates, leurs contradictions et leurs limites. Votre équipe conserve la décision finale.",
    cta: "Demander un cadrage",
  },
  B: {
    label: "Revue de portefeuille",
    meta: "Revue documentaire de cinq entreprises à Madagascar",
    title: "Cinq entreprises à examiner dans une seule mission.",
    lead: "Vous préparez une clôture ou une revue de fournisseurs à Madagascar ? Comparez les pièces disponibles pour chaque société et retrouvez les écarts dans une synthèse commune.",
    cta: "Demander un cadrage pour cinq entreprises",
    link: "Examiner un portefeuille",
    scope:
      "Cinq sociétés et quinze pièces au total, sous réserve de validation du mandat et des conditions d’accès.",
    result:
      "Une fiche par société, un index des dirigeants cités et une synthèse des écarts. L’examen approfondi des pouvoirs se demande séparément.",
  },
  C: {
    label: "Pouvoirs de signature",
    meta: "Vérification documentaire d’un pouvoir de signature",
    title: "Un mandat suffit-il pour signer cette opération ?",
    lead: "Avant la signature, confrontez le mandat à la date, au montant et à la nature de l’acte envisagé. Identifiez les conditions à remplir et les pièces qui manquent.",
    cta: "Décrire l’opération à examiner",
    link: "Examiner un pouvoir",
    scope:
      "Une société, un signataire, une opération. L’examen porte sur la chaîne de mandat, sa date, ses plafonds et les éventuelles signatures conjointes.",
    result:
      "Une fiche par opération relie chaque constat à sa pièce et signale les questions à soumettre à votre conseil.",
  },
  signe: {
    label: "Antoka Signe",
    meta: "Gestion et suivi du statut des attestations",
    title: "Vos attestations restent suivies après leur émission.",
    lead: "Antoka Signe aide les centres de formation à préparer une série d’attestations, faire valider les corrections et suivre le statut des versions remises à leurs destinataires.",
    cta: "Discuter d’un lot pilote",
  },
  S: {
    label: "Attestations de formation",
    meta: "Attestations de formation, corrections et remplacement",
    title: "Préparez une série. Gardez la trace des corrections.",
    lead: "À la fin d’une session, votre centre approuve les attestations à remettre. Si un nom change, vous pouvez signaler quelle version a été remplacée et quel statut vous déclarez aujourd’hui.",
    cta: "Discuter d’un lot pilote",
    link: "Voir le détail du lot pilote",
    scope:
      "Une session, un modèle, jusqu’à 50 attestations et un nombre limité de corrections, sous réserve de confirmation écrite du périmètre.",
    result:
      "Le centre décide de l’émission, approuve chaque correction et garde la main sur les remplacements, les retraits et le statut communiqué.",
  },
};
export const offerCopy = {
  decision:
    "Vous gardez la décision finale. Le dossier ne remplace pas un avis juridique.",
  audiences:
    "Pour les cabinets d’audit, avocats, juristes, responsables de filiales et équipes achats.",
  audienceS: "Pour les centres de formation et organismes émetteurs.",
  choose: "Quelle décision préparez-vous ?",
  scope: "Le périmètre du pilote",
  result: "Ce que vous recevez",
  control: "Ce que votre centre garde sous contrôle",
  conditions:
    "Le périmètre, le prix et le calendrier sont à confirmer par écrit avant tout démarrage.",
  example: "Voir un exemple fictif",
  sample: "Comment lire cet exemple ?",
  portfolioReading:
    "La synthèse signale la société concernée. Sa fiche renvoie aux deux pièces qui citent des gérants différents. Avant la clôture, le cabinet peut demander l’acte de nomination à jour.",
  interpretation:
    "Pour une opération de 6 000 000 MGA, le montant dépasse le plafond du mandat. Il reste à identifier le second signataire autorisé et à examiner son mandat à la date de l’acte.",
  problem: "Une ancienne copie circule encore.",
  correction:
    "Une attestation a été corrigée après sa remise. Comment le centre peut-il expliquer quelle version il a remplacée et quel statut il déclare aujourd’hui ?",
  delivery:
    "Chaque dossier précise les pièces et informations consultées, la date et la référence des constats, les contradictions, les réserves et les points à soumettre à votre équipe ou à son conseil.",
  steps: "Déroulement d’une mission",
  journey: "De la liste au suivi des versions",
  see: "Voir le parcours illustré",
  method: "Comprendre les quatre statuts",
  faq: "Questions fréquentes",
  evidenceSteps: [
    "Décrivez le besoin, le volume et votre échéance.",
    "Antoka vérifie la faisabilité, les autorisations, le périmètre, le prix et le calendrier.",
    "Après accord, transmettez les pièces par le canal convenu.",
    "Un analyste documente les constats et une autre personne les relit.",
    "Vous recevez le dossier et gardez la décision.",
  ],
  signeSteps: [
    "Préparez la liste et le modèle de votre session.",
    "Prévisualisez la série et faites approuver les noms et les corrections.",
    "Émettez et remettez les attestations.",
    "Corrigez, remplacez ou retirez une version.",
    "Permettez au destinataire autorisé de consulter le statut déclaré par le centre.",
  ],
  timing:
    "Le délai commence après confirmation du périmètre, réception des pièces complètes et validation des conditions convenues.",
  limits:
    "Le statut est déclaré par le centre émetteur. Il ne prouve ni les compétences du bénéficiaire, ni l’identité de la personne qui présente une copie, ni l’intégrité d’un fichier PDF pris isolément.",
  evidenceFaq: [
    [
      "Le contrôle des pouvoirs est-il inclus dans la revue de portefeuille ?",
      "Non. Il est cadré séparément pour une opération précise.",
    ],
    [
      "Antoka remplace-t-elle le cabinet ou le conseil juridique ?",
      "Non. Le dossier documente les faits. Vous conservez votre jugement professionnel.",
    ],
    [
      "Toutes les informations sont-elles accessibles ?",
      "Les droits d’accès, les sources disponibles et les délais varient selon le dossier.",
    ],
    [
      "Une absence de résultat exclut-elle un risque ?",
      "Non. Faute de source suffisante, le point reste non vérifiable.",
    ],
    [
      "Dois-je joindre des pièces ?",
      "Non. Attendez la confirmation du périmètre et du canal de transmission.",
    ],
  ],
  signeFaq: [
    [
      "Qui valide les attestations ?",
      "Le centre approuve les informations et décide de l’émission de chaque version.",
    ],
    [
      "Comment récupérer nos données en fin de pilote ?",
      "Le format de restitution, les modalités de sortie et les délais de conservation sont à convenir par écrit avant le pilote.",
    ],
    [
      "Faut-il fournir les noms des bénéficiaires ?",
      "Aucune liste de bénéficiaires ni pièce d’identité n’est demandée au premier contact.",
    ],
  ],
};
