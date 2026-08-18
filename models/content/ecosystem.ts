import type { EcosystemModule } from '../types';

export const ecosystemContent = {
  sectionLabel: 'Plateforme Modulaire',
  title: 'La plateforme de confiance, brique par brique',
  subtitle:
    "Antoka orchestre la confiance numérique à travers une suite de modules. Déployez la vérification, l'audit ou le scoring de risque selon vos besoins d'intégration.",
  modules: [
    {
      id: 'verify',
      name: 'Antoka',
      tagline: 'Moteur de vérification',
      description:
        "Vérifie l'authenticité et l'intégrité des documents et identités présentés. Transforme l'image brute ou le QR (PRODIGY) en données structurées et vérifiées.",
      features: [
        'Capture guidée & OCR spécialisé Mada',
        'Vérification cryptographique W3C',
        'Fonctionnement 100% offline-first',
      ],
      color: 'gold',
      comingSoon: false,
    },
    {
      id: 'risklens',
      name: 'Antoka Risk Lens',
      tagline: 'Moteur de décision',
      description:
        "Croise les signaux issus de la vérification pour générer un score de fiabilité unifié. Détecte les anomalies, doublons et incohérences contextuelles.",
      features: [
        'Règles d\'acceptation personnalisables',
        'Détection avancée des fraudes documentaires',
        'Monitoring et alertes de conformité',
      ],
      color: 'purple',
      comingSoon: true,
    },
    {
      id: 'trail',
      name: 'Antoka Trail',
      tagline: 'Piste d\'audit immuable',
      description:
        "Conserve une trace cryptographique de chaque décision prise. Prouvez à tout moment (régulateur, audit interne) qui a vérifié quoi, quand et sur quelle base.",
      features: [
        'Non-répudiation des décisions KYC',
        'Export des preuves pour audits (CMIL)',
        'Réutilisation des attestations vérifiées',
      ],
      color: 'blue',
      comingSoon: true,
    },
  ] satisfies EcosystemModule[],
};
