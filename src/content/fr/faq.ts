import { claims } from "@/config/claims";
import { eOffers } from "./evidence-operator";
export const commonQuestions = [
  {
    q: "Que contient un dossier de preuve ?",
    a: "Il présente les informations examinées, les pièces consultées, leur date et les limites de chaque constat. Le périmètre dépend de votre demande et des sources accessibles.",
  },
  {
    q: "Que se passe-t-il si une information manque ?",
    a: "Une information incomplète est signalée comme partielle. Si les éléments disponibles ne permettent aucune vérification, le dossier l’indique. Cela ne suffit pas à conclure à une fraude.",
  },
  {
    q: "Antoka décide-t-elle si je peux travailler avec une entreprise ?",
    a: "Vous gardez cette décision. Antoka documente chaque constat et signale les contradictions, sans attribuer de note globale.",
  },
  {
    q: "Que prouve la vérification d’un document ?",
    a: "Le résultat précise le contrôle réalisé. Par exemple, comparer un fichier à son empreinte de référence permet de repérer une modification. Cette comparaison ne confirme pas à elle seule l’exactitude de son contenu.",
  },
  {
    q: "Comment obtenir un prix et un délai ?",
    a:
      "Indiquez le type de vérification souhaité et votre échéance. L’équipe pourra préciser le périmètre, les délais envisagés et les conditions du pilote." +
      (claims.showEvidencePrices
        ? " " +
          eOffers.cards.map((c) => c.name + " — " + c.price).join(" · ") +
          "."
        : ""),
  },
];
export const contactTeam = "Contacter l’équipe";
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
    id: "demarches",
    title: "Préparer une vérification",
    items: commonQuestions,
  },
  {
    id: "antoka",
    title: "Antoka",
    items: [
      {
        q: "Qu'est-ce qu'Antoka ?",
        a: "Une entreprise malgache qui fournit de la preuve explicable : des dossiers de preuve sur les entreprises (Evidence Operator) et des outils de signature, de scellement et de vérification de documents (Signe).",
      },
      {
        q: "Antoka est-il un organisme officiel ?",
        a: "Non. Antoka est une entreprise privée. Nous consultons des sources officielles, mais nous ne sommes ni un registre ni une autorité.",
      },
      {
        q: "Pourquoi ne donnez-vous pas de score ?",
        a: "Un chiffre cache ses raisons. Quatre statuts et un motif montrent ce qui est établi, ce qui manque, ce qui se contredit.",
      },
      {
        q: "Utilisez-vous l'intelligence artificielle ?",
        a: "Oui, comme assistant pour lire et classer des documents. Jamais pour décider : un analyste établit chaque information et un réviseur la valide.",
      },
    ],
  },
  {
    id: "evidence-operator",
    title: "Evidence Operator",
    items: [
      {
        q: "Combien de temps faut-il pour obtenir un dossier ?",
        a: "Le délai dépend de la formule et des pièces à obtenir ; nous vous donnons un délai indicatif avant de commencer. Lorsqu'une pièce doit être commandée auprès d'un greffe, cela peut ajouter plusieurs jours.",
      },
      {
        q: "Pouvez-vous vérifier des personnes physiques ?",
        a: "Evidence Operator porte sur les personnes morales. Les dirigeants et bénéficiaires sont identifiés dans leur rôle au sein de l'entreprise, dans le respect de la loi 2014-038.",
      },
      {
        q: "Puis-je utiliser le dossier dans mes papiers de travail d'audit ?",
        a: "Oui, c'est l'usage prévu : chaque information est sourcée et datée pour être citée.",
      },
    ],
  },
  {
    id: "signe",
    title: "Antoka Signe",
    items: [
      {
        q: "Mes signataires doivent-ils créer un compte ?",
        a: "Le parcours prévu permet de lire et de confirmer le document depuis un lien, sans créer de compte.",
      },
      {
        q: "Faut-il un smartphone récent ?",
        a: "Non. Antoka Signe est pensé pour les téléphones d'entrée de gamme et les connexions lentes.",
      },
      {
        q: "Valeur juridique d'Antoka Signe ?",
        a: "La loi 2014-025 reconnaît la signature électronique sans exiger de certificat. Pour un usage particulier, consultez votre conseil.",
      },
      {
        q: "Comment vérifier un document que j'ai reçu ?",
        a: "Scannez son QR code, ou rendez-vous sur antoka.mg/verifier pour saisir son code ou déposer le fichier.",
      },
    ],
  },
  {
    id: "donnees",
    title: "Données et sécurité",
    items: [
      {
        q: "Où sont stockées mes données ?",
        a: "Nos produits sont conçus pour héberger les données et leurs sauvegardes à Madagascar.",
      },
      { q: "Collectez-vous des données biométriques ?", a: "Non, jamais." },
      {
        q: "Qui peut voir mon dossier ?",
        a: "Vous, l'analyste et le réviseur affectés à votre mission. Personne d'autre.",
      },
    ],
  },
] as const;
