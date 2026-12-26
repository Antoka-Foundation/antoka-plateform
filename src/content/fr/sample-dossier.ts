/**
 * Jeu de données fictif du dossier de preuve (base/05 §B, L7).
 * Contraintes : 21 attributs, répartition 9 Vérifié / 9 Partiel /
 * 2 Non vérifiable / 1 Contradictoire. Noms préfixés « EXEMPLE ».
 * Règle : une pièce remise par l’entité ne suffit jamais au statut « Vérifié ».
 * 8 familles rendues (la 9ᵉ est une décision ouverte, D2).
 */
export const sampleCopy = {
  title: "Exemple de dossier de preuve",
  crumb: "Dossier exemple",
  fiction: "Entreprise fictive",
  notice:
    "Cette entreprise n’existe pas. Ce dossier illustre la forme et la méthode d’un dossier de preuve Antoka.",
  reference: "Référence",
  analyst: "Analyste",
  reviewer: "Réviseur",
  closed: "Clôture (fictive)",
};
export type SampleStatus =
  "verified" | "partial" | "unverifiable" | "contradictory";

export type SampleAttribute = {
  id: string;
  label: string;
  status: SampleStatus;
  reason: string;
  piece: string;
  source: string;
  date: string;
  rule: string;
  analyst: string;
  reviewer: string;
  illustrative: true;
};

export type SampleFamily = {
  id: string;
  index: number;
  label: string;
  question: string;
  attributes: SampleAttribute[];
};

const A = "A-07";
const R = "R-02";

export const sampleDossier = {
  reference: "DOS-EX-0001",
  entity: {
    name: "EXEMPLE SARL",
    form: "Société à responsabilité limitée",
    city: "Antananarivo",
  },
  analyst: A,
  reviewer: R,
  closedAt: "2026-11-14",
  fictional: true,
  families: [
    {
      id: "existence-juridique",
      index: 1,
      label: "Existence juridique",
      question: "L'entreprise a-t-elle été légalement constituée ?",
      attributes: [
        {
          id: "constitution",
          label: "Constitution",
          status: "partial",
          reason: "Pièce officielle en attente",
          piece: "Statuts signés",
          source: "Remis par l'entité",
          date: "2026-11-10",
          rule: "R-EXJ-01",
          analyst: A,
          reviewer: R,
          illustrative: true,
        },
        {
          id: "immatriculation",
          label: "Immatriculation",
          status: "verified",
          reason: "Concordance avec le registre",
          piece: "Extrait de registre",
          source: "Guichet compétent",
          date: "2026-11-11",
          rule: "R-EXJ-02",
          analyst: A,
          reviewer: R,
          illustrative: true,
        },
        {
          id: "statuts-a-jour",
          label: "Statuts à jour",
          status: "partial",
          reason: "Statuts et PV concordants, dépôt au registre à confirmer",
          piece: "Statuts + procès-verbal",
          source: "Dossier remis par l'entité",
          date: "2026-11-11",
          rule: "R-EXJ-03",
          analyst: A,
          reviewer: R,
          illustrative: true,
        },
      ],
    },
    {
      id: "existence-active",
      index: 2,
      label: "Existence active",
      question: "Est-elle en activité aujourd'hui ?",
      attributes: [
        {
          id: "activite-declaree",
          label: "Activité déclarée",
          status: "verified",
          reason: "Activité confirmée",
          piece: "Attestation fiscale",
          source: "Administration fiscale",
          date: "2026-11-12",
          rule: "R-ACT-01",
          analyst: A,
          reviewer: R,
          illustrative: true,
        },
        {
          id: "situation-fiscale",
          label: "Situation fiscale",
          status: "verified",
          reason: "Quitus fiscal obtenu",
          piece: "Quitus fiscal",
          source: "Administration fiscale",
          date: "2026-11-12",
          rule: "R-ACT-02",
          analyst: A,
          reviewer: R,
          illustrative: true,
        },
      ],
    },
    {
      id: "identite",
      index: 3,
      label: "Identité",
      question:
        "Dénomination, forme, siège, identifiants : sont-ils cohérents ?",
      attributes: [
        {
          id: "denomination",
          label: "Dénomination",
          status: "verified",
          reason: "Identique sur toutes les pièces",
          piece: "Statuts + registre",
          source: "Dossier + guichet",
          date: "2026-11-11",
          rule: "R-ID-01",
          analyst: A,
          reviewer: R,
          illustrative: true,
        },
        {
          id: "forme-juridique",
          label: "Forme juridique",
          status: "verified",
          reason: "Cohérente",
          piece: "Statuts + registre",
          source: "Dossier + guichet",
          date: "2026-11-11",
          rule: "R-ID-02",
          analyst: A,
          reviewer: R,
          illustrative: true,
        },
        {
          id: "siege-social",
          label: "Siège social",
          status: "verified",
          reason: "Même adresse dans deux sources",
          piece: "Statuts + extrait de registre",
          source: "Dossier + guichet",
          date: "2026-11-11",
          rule: "R-ID-03",
          analyst: A,
          reviewer: R,
          illustrative: true,
        },
      ],
    },
    {
      id: "representants",
      index: 4,
      label: "Représentants",
      question: "Qui peut légalement agir en son nom ?",
      attributes: [
        {
          id: "representant-legal",
          label: "Représentant légal",
          status: "verified",
          reason: "Concordance entre deux sources officielles",
          piece: "Statuts + extrait de registre",
          source: "Dossier entité + guichet",
          date: "2026-11-14",
          rule: "R-REP-02",
          analyst: A,
          reviewer: R,
          illustrative: true,
        },
        {
          id: "gerant",
          label: "Gérant",
          status: "contradictory",
          reason: "Sources officielles divergentes",
          piece: "Statuts ≠ dernier PV d'assemblée",
          source: "Dossier entité + guichet",
          date: "2026-11-14",
          rule: "R-REP-03",
          analyst: A,
          reviewer: R,
          illustrative: true,
        },
        {
          id: "directeur-general",
          label: "Directeur général",
          status: "partial",
          reason: "PV remis par l’entité, nomination à confirmer au registre",
          piece: "PV de nomination",
          source: "Dossier remis par l'entité",
          date: "2026-11-13",
          rule: "R-REP-04",
          analyst: A,
          reviewer: R,
          illustrative: true,
        },
      ],
    },
    {
      id: "pouvoirs",
      index: 5,
      label: "Pouvoirs",
      question: "Que peuvent-ils engager, et dans quelles limites ?",
      attributes: [
        {
          id: "etendue-pouvoirs",
          label: "Étendue des pouvoirs",
          status: "partial",
          reason: "Périmètre décrit dans les statuts, sans source indépendante",
          piece: "Statuts",
          source: "Dossier remis par l'entité",
          date: "2026-11-13",
          rule: "R-POU-01",
          analyst: A,
          reviewer: R,
          illustrative: true,
        },
        {
          id: "delegations",
          label: "Délégations",
          status: "partial",
          reason: "Délégation non produite",
          piece: "Acte de délégation manquant",
          source: "En attente",
          date: "2026-11-13",
          rule: "R-POU-02",
          analyst: A,
          reviewer: R,
          illustrative: true,
        },
      ],
    },
    {
      id: "beneficiaires-effectifs",
      index: 6,
      label: "Bénéficiaires effectifs",
      question: "Qui la possède ou la contrôle en dernier ressort ?",
      attributes: [
        {
          id: "detention-directe",
          label: "Détention directe",
          status: "partial",
          reason: "Répartition déclarée par l’entité, à confirmer",
          piece: "Registre des associés",
          source: "Dossier remis par l'entité",
          date: "2026-11-13",
          rule: "R-BE-01",
          analyst: A,
          reviewer: R,
          illustrative: true,
        },
        {
          id: "detention-indirecte",
          label: "Détention indirecte",
          status: "unverifiable",
          reason: "Source inaccessible hors juridiction",
          piece: "Chaîne de détention étrangère",
          source: "Indisponible",
          date: "2026-11-13",
          rule: "R-BE-02",
          analyst: A,
          reviewer: R,
          illustrative: true,
        },
        {
          id: "beneficiaire-ultime",
          label: "Bénéficiaire effectif ultime",
          status: "unverifiable",
          reason: "Document étranger non accessible",
          piece: "Aucun document exploitable",
          source: "Indisponible",
          date: "2026-11-13",
          rule: "R-BE-03",
          analyst: A,
          reviewer: R,
          illustrative: true,
        },
      ],
    },
    {
      id: "criblage",
      index: 7,
      label: "Criblage",
      question:
        "L'entité ou ses dirigeants figurent-ils sur des listes de sanctions ?",
      attributes: [
        {
          id: "sanctions",
          label: "Listes de sanctions",
          status: "verified",
          reason: "Aucune occurrence",
          piece: "Consultation listes",
          source: "Listes publiques",
          date: "2026-11-14",
          rule: "R-CRI-01",
          analyst: A,
          reviewer: R,
          illustrative: true,
        },
        {
          id: "ppe",
          label: "Personnes politiquement exposées",
          status: "verified",
          reason: "Aucune occurrence",
          piece: "Consultation listes",
          source: "Listes publiques",
          date: "2026-11-14",
          rule: "R-CRI-02",
          analyst: A,
          reviewer: R,
          illustrative: true,
        },
        {
          id: "presse",
          label: "Presse négative",
          status: "partial",
          reason: "Vérification presse partielle",
          piece: "Revue de presse incomplète",
          source: "Sources ouvertes",
          date: "2026-11-14",
          rule: "R-CRI-03",
          analyst: A,
          reviewer: R,
          illustrative: true,
        },
      ],
    },
    {
      id: "incoherences",
      index: 8,
      label: "Incohérences",
      question: "Les sources se contredisent-elles quelque part ?",
      attributes: [
        {
          id: "incoherence-gerant",
          label: "Incohérence de gérant",
          status: "partial",
          reason: "Contradiction documentée, à confirmer",
          piece: "Statuts + PV",
          source: "Dossier entité",
          date: "2026-11-14",
          rule: "R-INC-01",
          analyst: A,
          reviewer: R,
          illustrative: true,
        },
        {
          id: "incoherence-adresse",
          label: "Incohérence d'adresse",
          status: "partial",
          reason: "Adresse à confirmer",
          piece: "Statuts + facture",
          source: "Dossier entité",
          date: "2026-11-14",
          rule: "R-INC-02",
          analyst: A,
          reviewer: R,
          illustrative: true,
        },
      ],
    },
  ],
} as const;

/** Comptes attendus : 21 attributs, 9 / 9 / 2 / 1. */
export const sampleCounts = {
  verified: 9,
  partial: 9,
  unverifiable: 2,
  contradictory: 1,
  total: 21,
};

const attributes = sampleDossier.families.flatMap((f) => [...f.attributes]);
function excerpt(id: (typeof attributes)[number]["id"]) {
  const row = attributes.find((a) => a.id === id);
  if (!row) throw new Error(id);
  return row;
}
export const manager = excerpt("gerant");
export const excerptRows = [
  excerpt("immatriculation"),
  excerpt("constitution"),
  manager,
];
