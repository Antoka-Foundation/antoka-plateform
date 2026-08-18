import type { ProblemFact } from '../types';

export const problemContent = {
  sectionLabel: 'Le problème',
  title: 'La fragmentation de la confiance',
  subtitle:
    "Dans beaucoup d'organisations, l'identité est vérifiée dans un système, les documents sont contrôlés ailleurs, la décision est prise manuellement, et la preuve disparaît. La confiance est fragmentée.",
  facts: [
    {
      id: 'fact-1',
      stat: 'Silos',
      label: 'Données dispersées',
      description:
        "Les vérifications sont éparpillées entre agences, outils isolés et fichiers papier, empêchant toute vue unifiée du risque client.",
      icon: '🗄️',
    },
    {
      id: 'fact-2',
      stat: 'Manuel',
      label: 'Décisions artisanales',
      description:
        "L'absence de standardisation rend les contrôles variables selon les agents, augmentant la vulnérabilité face aux fraudes complexes.",
      icon: '✋',
    },
    {
      id: 'fact-3',
      stat: 'Audit',
      label: 'Piste perdue',
      description:
        "Une fois la décision prise, il est extrêmement difficile de retrouver la preuve exacte de ce qui a été vérifié et comment, pénalisant la conformité.",
      icon: '🔍',
    },
    {
      id: 'fact-4',
      stat: 'Friction',
      label: 'Onboarding ralenti',
      description:
        "L'incapacité à réutiliser des preuves déjà vérifiées force les clients légitimes à répéter sans cesse les mêmes processus de vérification.",
      icon: '⏳',
    },
  ] satisfies ProblemFact[],
};
