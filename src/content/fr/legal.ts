/** Contenu — pages légales provisoires (base/07 §6). À relire par un avocat. */

export const LEGAL_BANNER =
  "Version provisoire — en cours de validation juridique.";

export const LEGAL_SUMMARY = "Sommaire";

export type LegalDoc = {
  title: string;
  intro: string;
  sections: { heading: string; paragraphs: string[] }[];
};

export const mentionsLegales: LegalDoc = {
  title: "Mentions légales",
  intro:
    "Ce site est édité par Antoka, en cours de constitution à Antananarivo, Madagascar.",
  sections: [
    {
      heading: "Éditeur",
      paragraphs: [
        "Antoka — en cours de constitution. Responsable de la publication : Andry Tsiresy Andriambonihaja Tomefy Ny Soa.",
        "Contact : contact@antoka.mg. Localisation : Antananarivo, Madagascar.",
      ],
    },
    {
      heading: "Hébergement",
      paragraphs: [
        "Le site est hébergé par Vercel Inc. ; le code source est géré sur GitHub.",
      ],
    },
    {
      heading: "Propriété intellectuelle",
      paragraphs: [
        "Les marques Antoka et Antoka Signe font l'objet d'une démarche de dépôt (OMAPI en cours). Le symbole ™ est utilisé à titre conservatoire.",
        "Les contenus de ce site sont protégés. Toute reproduction non autorisée est interdite.",
      ],
    },
  ],
};

export const confidentialite: LegalDoc = {
  title: "Politique de confidentialité",
  intro:
    "Cette politique décrit les traitements de données personnelles liés à ce site vitrine.",
  sections: [
    {
      heading: "Données collectées",
      paragraphs: [
        "Le formulaire recueille votre organisation, votre fonction, votre e-mail et votre besoin. Selon le parcours, il précise le volume, le type d’organisme, la fréquence, l’échéance et votre commentaire. Une référence, l’offre et le canal d’arrivée sont associés à la demande.",
        "Lorsque la mesure d’audience est activée, Plausible reçoit les pages commerciales consultées et les étapes du parcours, sans cookie ni contenu des champs du formulaire.",
      ],
    },
    {
      heading: "Finalités",
      paragraphs: [
        "Répondre à votre demande. Aucune donnée n'est vendue ni partagée à des fins commerciales.",
      ],
    },
    {
      heading: "Durée de conservation",
      paragraphs: [
        "Proposition : 24 mois après le dernier contact (à confirmer lors de la validation juridique).",
      ],
    },
    {
      heading: "Localisation et destinataires",
      paragraphs: [
        "Les demandes sont destinées à l’équipe Antoka. Leur transmission utilise l’hébergement du site sur Vercel et, lorsqu’il est configuré, le service d’envoi d’e-mails Resend.",
      ],
    },
    {
      heading: "Vos droits",
      paragraphs: [
        "Conformément à la loi 2014-038, vous pouvez demander l'accès, la rectification ou la suppression de vos données : contact@antoka.mg.",
      ],
    },
  ],
};

export const cgu: LegalDoc = {
  title: "Conditions générales d'utilisation",
  intro: "Les présentes conditions encadrent l'utilisation du site vitrine Antoka.",
  sections: [
    {
      heading: "Objet",
      paragraphs: [
        "Le site présente Antoka et ses produits (Evidence Operator, Antoka Signe). Il ne constitue pas une offre contractuelle ferme.",
      ],
    },
    {
      heading: "Accès",
      paragraphs: [
        "Le site est accessible gratuitement, sous réserve de disponibilité et de connexion.",
      ],
    },
    {
      heading: "Responsabilité",
      paragraphs: [
        "Les informations du site sont fournies à titre indicatif. Certaines pages sont marquées « version provisoire ».",
      ],
    },
    {
      heading: "Droit applicable",
      paragraphs: [
        "Droit malgache. Juridiction compétente : Antananarivo (à confirmer).",
      ],
    },
  ],
};
