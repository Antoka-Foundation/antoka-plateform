import type { ComplianceBadge } from '../types';

export const complianceContent = {
  sectionLabel: 'Conformité & Attributs de confiance',
  title: 'La fondation invisible des échanges numériques',
  subtitle:
    "Antoka n'est pas juste un service de conformité : c'est l'infrastructure qui rend votre conformité plus facile, plus robuste et mathématiquement prouvable.",
  cta: {
    label: 'Lire notre manifeste souveraineté',
    href: '/confiance',
  },
  badges: [
    {
      id: 'authentication',
      icon: '👤',
      title: 'Authentification forte',
      subtitle: 'Prouver de manière vérifiable l\'identité des parties qui échangent dans le système.',
    },
    {
      id: 'integrity',
      icon: '🛡️',
      title: 'Intégrité garantie',
      subtitle: "Garantir que les preuves documentaires et données ne sont pas altérées.",
    },
    {
      id: 'non-repudiation',
      icon: '✍️',
      title: 'Non-répudiation',
      subtitle: "Démontrer cryptographiquement qui a vérifié quoi, quand, et sur quelle base.",
    },
    {
      id: 'privacy',
      icon: '🔒',
      title: 'Confidentialité',
      subtitle: 'Protéger les flux sensibles et respecter strictement les lois sur les données.',
    },
    {
      id: 'traceability',
      icon: '📜',
      title: 'Traçabilité & Audit',
      subtitle: 'Reconstruire l\'historique complet d\'une décision KYC pour les régulateurs (CMIL).',
    },
    {
      id: 'interoperability',
      icon: '🔗',
      title: 'Interopérabilité',
      subtitle: 'S\'adapter aux cadres locaux (PRODIGY) tout en respectant les standards internationaux.',
    },
  ] satisfies ComplianceBadge[],
};
