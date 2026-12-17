/** Contenu — Contact (base/07 §3, base/02 §4). */

export const contactMeta = {
  title: "Contact — Parlons de votre besoin | Antoka",
  description:
    "Décrivez ce que vous voulez vérifier, signer ou construire. Un associé vous répond personnellement.",
};

export type IntentValue =
  "pilote-evidence" | "acces-signe" | "etablissement" | "partenariat" | "autre";

export const intents: {
  value: IntentValue;
  label: string;
}[] = [
  {
    value: "pilote-evidence",
    label: "Je veux un dossier pilote (Evidence Operator)",
  },
  {
    value: "acces-signe",
    label: "Je veux rejoindre l'accès anticipé (Antoka Signe)",
  },
  {
    value: "etablissement",
    label: "Mon établissement veut émettre des documents vérifiables",
  },
  { value: "partenariat", label: "Je propose un partenariat" },
  { value: "autre", label: "Autre demande" },
];

export const contactCopy = {
  h1: "Parlons de votre besoin.",
  lead: "Dites-nous ce que vous voulez vérifier, signer ou construire. Un associé vous répond personnellement.",
  reassurance: [
    "Un interlocuteur, pas un robot. Chaque demande est lue par l'un des trois associés.",
    "Confidentiel. Ne joignez aucun document sensible à ce formulaire : nous vous indiquerons comment nous les transmettre en toute sécurité.",
  ],
  labels: {
    name: "Nom et prénom",
    role: "Fonction",
    organisation: "Organisation",
    email: "E-mail professionnel",
    phone: "Téléphone (facultatif)",
    message: "Votre message (facultatif)",
    submit: "Envoyer ma demande",
  },
  messagePlaceholder:
    "Par exemple : nous vérifions une vingtaine de fournisseurs par an et cherchons à documenter nos diligences.",
  consent:
    "J'accepte qu'Antoka utilise ces informations pour répondre à ma demande. Elles ne seront ni vendues ni partagées. Je peux demander leur suppression à tout moment.",
  success: {
    title: "Merci, votre demande a bien été reçue.",
    body: "Un associé vous écrira à l'adresse indiquée. En attendant, vous pouvez parcourir notre dossier exemple.",
  },
  errors: {
    network:
      "L'envoi n'a pas abouti. Vérifiez votre connexion et réessayez, ou écrivez-nous à contact@antoka.mg.",
    name: "Indiquez votre nom.",
    email: "Cette adresse e-mail semble incomplète.",
    intent: "Choisissez le type de demande.",
    consent:
      "Merci de cocher la case de consentement pour que nous puissions vous répondre.",
  },
};

export const intentTypeOptions: Record<string, string[]> = {
  "pilote-evidence": [
    "Cabinet d'audit",
    "Avocat",
    "Fonds",
    "Filiale de groupe",
    "Autre",
  ],
  "acces-signe": [
    "Cabinet",
    "ONG",
    "Établissement",
    "PME",
    "Indépendant",
    "Autre",
  ],
  partenariat: ["Prescripteur", "Intégration", "Institutionnel"],
};

const general = {
  title: "Contacter Antoka",
  help: "Comment pouvons-nous vous aider ?",
  button: "Envoyer mon message",
};
export const intentCopy: Record<IntentValue, typeof general> = {
  "pilote-evidence": {
    title: "Demander un dossier pilote",
    help: "Quel point souhaitez-vous éclaircir avant de vous engager ?",
    button: "Envoyer ma demande",
  },
  "acces-signe": {
    title: "Demander un accès anticipé à Antoka Signe",
    help: "Quels documents souhaitez-vous faire signer ou vérifier ?",
    button: "Demander un accès",
  },
  autre: general,
  partenariat: general,
  etablissement: general,
};
export const privacy = {
  hint: "Décrivez votre besoin sans joindre de pièce d’identité ni de document confidentiel.",
  link: "Politique de confidentialité",
  access: "Votre demande ne vaut pas activation de l’accès à Antoka Signe.",
};
