import type { Module } from '../types';

export const modulesContent = {
  sectionLabel: 'Le moteur de confiance',
  title: 'De la capture à la réutilisation des preuves',
  modules: [
    {
      id: 'capture',
      number: '01',
      category: 'Collecte & Capture',
      title: "Garantir l'intégrité dès la source",
      description:
        "La qualité de la décision dépend de la qualité de la donnée. Le module de capture guide l'agent en temps réel (correction de perspective, flou, exposition) pour s'assurer que le document ou la preuve collectée est exploitable avant même l'envoi au moteur central.",
      ctaLabel: 'Voir les spécifications de capture',
      ctaHref: '/produit#capture',
      mockupType: 'capture',
      darkBackground: false,
    },
    {
      id: 'ocr',
      number: '02',
      category: 'Extraction intelligente',
      title: 'Comprendre les documents locaux',
      description:
        "Antoka lit plus qu'il ne scanne. Entraîné sur les CIN vertes, actes d'état civil et attestations fokontany, le moteur extrait, structure et normalise les champs vitaux. Il transforme l'image brute en un ensemble de données interrogeables par vos systèmes.",
      ctaLabel: 'En savoir plus sur l\'extraction',
      ctaHref: '/produit#ocr',
      mockupType: 'terminal',
      darkBackground: true,
    },
    {
      id: 'prodigy',
      number: '03',
      category: 'Orchestration & PRODIGY',
      title: 'Connexion aux standards de demain',
      description:
        "Les identités évoluent. Antoka gère nativement la vérification cryptographique W3C des nouvelles cartes biométriques PRODIGY (sans dépendance réseau obligatoire). Antoka orchestre la transition fluide entre les anciennes et nouvelles identités.",
      ctaLabel: 'Comprendre l\'intégration PRODIGY',
      ctaHref: '/produit#prodigy',
      mockupType: 'qr',
      darkBackground: false,
    },
    {
      id: 'scoring',
      number: '04',
      category: 'Décision (Risk Engine)',
      title: 'Un score de fiabilité, pas un simple scan',
      description:
        "Le moteur de risque croise les données extraites, vérifie la cohérence inter-champs, recherche les doublons et les anomalies typographiques. Il produit un score de fiabilité (0-100) qui permet à votre organisation de définir ses propres règles d'acceptation automatique ou manuelle.",
      ctaLabel: 'Voir le moteur de décision',
      ctaHref: '/produit#scoring',
      mockupType: 'scoring',
      darkBackground: true,
    },
    {
      id: 'offline',
      number: '05',
      category: 'Interopérabilité terrain',
      title: 'Une architecture offline-first résiliente',
      description:
        "La confiance ne doit pas s'arrêter avec la connectivité. Les moteurs de vérification cryptographiques et OCR, ainsi que les bases de doublons locales, fonctionnent de manière autonome. Vos agents continuent de certifier des identités même en zone blanche.",
      ctaLabel: 'Architecture de résilience',
      ctaHref: '/confiance#offline',
      mockupType: 'offline',
      darkBackground: false,
    },
    {
      id: 'ecosystem',
      number: '06',
      category: 'Audit & Réutilisation',
      title: 'La piste d\'audit au service de la conformité',
      description:
        "Antoka trace l'intégralité du cycle de vie de la vérification. Chaque décision génère un événement signé et horodaté (Trust Trail). Cette preuve certifiée devient réutilisable pour vos audits de conformité AML/CFT ou pour accélérer les futurs processus métier du client.",
      ctaLabel: "Explorer l'audit et la conformité",
      ctaHref: '/ecosysteme',
      mockupType: 'ecosystem',
      darkBackground: true,
    },
  ] satisfies Module[],
};
