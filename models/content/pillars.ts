import type { Pillar } from '../types';

export const pillarsContent = {
  sectionLabel: 'La couche de confiance (Trust Layer)',
  title: 'Des preuves brutes aux signaux exploitables.',
  subtitle:
    "Antoka n'est pas un simple outil KYC. C'est un moteur central qui connecte vos sources, vérifie leur intégrité, et redistribue la confiance dans vos processus métier.",
  cta: {
    label: 'Explorer les capacités',
    href: '/produit',
  },
  pillars: [
    {
      id: 'orchestrate',
      icon: 'git-merge',
      title: 'Orchestrer',
      description:
        "Connectez intelligemment de multiples sources : documents scannés, API étatiques (PRODIGY), bases internes. Antoka route la vérification vers la source la plus pertinente.",
    },
    {
      id: 'verify',
      icon: 'shield-check',
      title: 'Vérifier & Scorer',
      description:
        "Transformez les éléments hétérogènes en un score de confiance unifié. OCR spécialisé, détection d'anomalies, vérification cryptographique W3C et contrôle de cohérence.",
    },
    {
      id: 'audit',
      icon: 'database',
      title: 'Décider & Auditer',
      description:
        "Injectez la décision dans vos workflows. Antoka conserve une trace immuable, signée et horodatée de ce qui a été vérifié et comment, prête pour tout audit réglementaire.",
    },
  ] satisfies Pillar[],
};
