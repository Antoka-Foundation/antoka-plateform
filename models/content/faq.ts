import type { FAQItem } from '../types';

export const faqContent = {
  sectionLabel: 'Questions fréquentes',
  title: 'Tout ce que vous devez savoir',
  subtitle: "Vous ne trouvez pas la réponse ? Contactez-nous directement.",
  items: [
    {
      id: 'faq-offline',
      question: "Antoka fonctionne-t-il vraiment sans connexion internet ?",
      answer:
        "Oui, Antoka est conçu offline-first. Les modèles OCR, les clés publiques PRODIGY/UGD et la base locale de détection de doublons sont synchronisés lors des fenêtres de connectivité. En zone sans réseau, 100% des vérifications documentaires restent opérationnelles. Seule la synchronisation des mises à jour (nouvelles clés, nouvelles règles) requiert une connexion.",
    },
    {
      id: 'faq-prodigy',
      question: "Quelle est la relation d'Antoka avec PRODIGY et l'UGD ?",
      answer:
        "Antoka prend en charge nativement le QR code W3C Verifiable Credential des CIN biométriques PRODIGY. Cette compatibilité est une fonctionnalité native, non une dépendance exclusive. Antoka gère également les CIN vertes historiques de manière complètement indépendante de PRODIGY. La connexion à l'infrastructure UGD est optionnelle et non bloquante.",
    },
    {
      id: 'faq-no-doc',
      question: "Comment Antoka gère-t-il les clients sans document officiel ?",
      answer:
        "Antoka retourne un score de fiabilité documentaire et un niveau de confiance, pas un verdict binaire bloquant. L'absence de document ou un score faible est communiqué à l'agent avec un contexte explicatif. La décision finale (accepter, demander un document complémentaire, escalader) reste à l'institution selon ses propres règles métier. Antoka n'impose pas de refus automatique.",
    },
    {
      id: 'faq-data',
      question: "Les données biométriques de nos clients sont-elles transmises à Antoka ?",
      answer:
        "Non. Antoka fonctionne en mode traitement local. Les photos et données biométriques brutes ne quittent jamais l'appareil ou l'infrastructure de l'institution. Seuls des hashes cryptographiques et des extraits de champs structurés (non réversibles vers la photo) sont utilisés pour la détection de doublons et la piste d'audit.",
    },
    {
      id: 'faq-cin-verte',
      question: "Antoka prend-il en charge les anciens formats de CIN verte ?",
      answer:
        "Oui, le moteur OCR est entraîné spécifiquement sur les CIN vertes malgaches historiques, y compris leurs variantes régionales et générations différentes. Il gère la tolérance aux dégradations habituelles (encre effacée, coin plié, scan de mauvaise qualité). La coexistence des deux formats (vert + PRODIGY) pendant la période de transition est un cas d'usage central d'Antoka.",
    },
    {
      id: 'faq-integration',
      question: "Comment s'intègre Antoka à notre système d'information existant ?",
      answer:
        "Antoka expose une API REST documentée et des SDK mobiles (Android, iOS). L'intégration typique est réalisée en quelques semaines lors d'une phase pilote accompagnée par l'équipe Antoka. Nous fournissons une documentation technique complète, des environnements de sandbox et un support dédié pendant l'intégration.",
    },
    {
      id: 'faq-cmil',
      question: "Comment Antoka aide-t-il à satisfaire les exigences CMIL ?",
      answer:
        "Chaque vérification génère un événement structuré horodaté et signé cryptographiquement, archivé dans Antoka Trail. Cela vous permet de justifier chaque décision KYC devant le régulateur avec une piste d'audit complète et non altérable. Antoka est conçu pour s'aligner avec les circulaires de la CSBF et le cadre AML/CFT applicable aux institutions financières malgaches.",
    },
    {
      id: 'faq-pricing',
      question: "Quel est le modèle de tarification d'Antoka ?",
      answer:
        "Antoka est commercialisé sur la base d'un modèle adapté au marché malgache, sans facturation à l'acte pour les institutions engageant un volume régulier. Nous proposons des formules Pilote (périmètre limité) et Déploiement (réseau complet) avec des conditions contractuelles adaptées à votre institution. Contactez-nous pour une proposition personnalisée.",
    },
  ] satisfies FAQItem[],
};
