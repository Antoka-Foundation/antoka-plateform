import type { HowItWorksStep } from '../types';

export const howItWorksContent = {
  sectionLabel: 'Intégration & Opérations',
  title: 'De la fragmentation à l\'orchestration unifiée',
  subtitle:
    "Antoka s'intègre au-dessus de vos processus existants pour centraliser la logique de confiance, sans perturber vos opérations actuelles.",
  steps: [
    {
      id: 'demo',
      step: '01',
      title: 'Cartographie des risques et flux',
      description:
        "Nous identifions avec vous les points de friction de vos processus actuels : onboarding fragmenté, fraudes documentaires fréquentes, audits difficiles. Nous modélisons comment la Trust Layer va standardiser ces contrôles.",
      features: [
        'Analyse des types de documents acceptés',
        'Évaluation des règles de conformité (AML/CFT)',
        "Définition des seuils d'acceptation du Risk Engine",
        'Cartographie des intégrations (API, Core Banking)',
      ],
      highlighted: false,
    },
    {
      id: 'pilote',
      step: '02',
      title: 'Déploiement de la Trust Layer',
      description:
        "Activation de la plateforme sur un périmètre maîtrisé. Antoka connecte vos sources, standardise les contrôles terrain et commence à générer des scores de confiance réels pour fiabiliser vos premières décisions.",
      features: [
        'Intégration API ou déploiement terrain (offline)',
        'Paramétrage du moteur de décision (Risk Rules)',
        'Monitoring des taux de faux positifs/négatifs',
        'Formation des équipes conformité et IT',
      ],
      highlighted: true,
    },
    {
      id: 'deploiement',
      step: '03',
      title: 'Réutilisation & Interopérabilité',
      description:
        "La confiance devient un actif exploitable. Chaque preuve vérifiée est historisée. Vos audits sont simplifiés, vos clients sont onboardés plus vite, et votre organisation est prête pour les standards de demain (PRODIGY).",
      features: [
        'Piste d\'audit complète par vérification',
        'Réduction drastique des temps d\'onboarding',
        'Baisse systémique des fraudes d\'identité',
        'Évolution continue des moteurs de vérification',
      ],
      highlighted: false,
    },
  ] satisfies HowItWorksStep[],
};
