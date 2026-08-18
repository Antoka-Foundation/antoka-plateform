import type { ProofNumber } from '../types';

// TODO: Remplacer les placeholders par les chiffres réels Antoka dès disponibles
export const proofNumbersContent = {
  sectionLabel: 'Antoka en chiffres',
  title: 'Des résultats mesurables',
  numbers: [
    {
      id: 'accuracy',
      value: '>95%',
      label: 'Précision OCR',
      sublabel: 'Sur documents malgaches dégradés, en conditions terrain réelles',
    },
    {
      id: 'offline',
      value: '100%',
      label: 'Offline-first',
      sublabel: 'Des vérifications fonctionnelles sans connexion internet',
    },
    {
      id: 'formats',
      value: '3+',
      label: 'Types de documents',
      sublabel: 'CIN verte, PRODIGY biométrique, attestations fokontany',
    },
    {
      id: 'time',
      value: '<5s',
      label: 'Par vérification',
      sublabel: 'De la capture au score de fiabilité documentaire complet',
    },
  ] satisfies ProofNumber[],
};
