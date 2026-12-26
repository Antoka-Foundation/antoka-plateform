/**
 * Les quatre statuts d’un constat. Source unique : accueil, méthode, principes,
 * dossier exemple et pastilles lisent cette liste. Ne pas la redéfinir ailleurs.
 */
export const statuses = [
  {
    key: "verified",
    label: "Vérifié",
    definition:
      "Une source indépendante accessible confirme le fait à la date indiquée.",
  },
  {
    key: "partial",
    label: "Partiel",
    definition:
      "Une partie seulement est établie, ou la source ne suffit pas à confirmer.",
  },
  {
    key: "unverifiable",
    label: "Non vérifiable",
    definition:
      "Aucune source accessible ne permet de l’établir. Nous le disons, et pourquoi.",
  },
  {
    key: "contradictory",
    label: "Contradictoire",
    definition:
      "Des pièces ou des sources divergent. Le dossier précise sur quel point.",
  },
] as const;

export type StatusKey = (typeof statuses)[number]["key"];
export const statusLabel = Object.fromEntries(
  statuses.map(({ key, label }) => [key, label]),
) as Record<StatusKey, string>;
