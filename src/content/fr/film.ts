/**
 * Film « De la pièce au constat ». Ces textes sont ceux du film et de sa
 * transcription : après toute modification, relancer `node scripts/film/render.mjs`.
 */
export const film = {
  // AV1 d’abord, deux fois plus léger. H.264 pour les appareils qui ne le lisent pas.
  sources: [
    {
      src: "/video/de-la-piece-au-constat.webm",
      type: 'video/webm; codecs="av01.0.05M.08"',
    },
    { src: "/video/de-la-piece-au-constat.mp4", type: "video/mp4" },
  ],
  poster: "/video/de-la-piece-au-constat.webp",
  title: "De la pièce au constat",
  lead: "Comment une information devient une preuve que l’on peut expliquer.",
  label: "Exemple fictif",
  meta: "32 secondes, sans son, environ 1 Mo",
  transcript: "Lire la transcription",
  scenes: [
    {
      kicker: "La pièce",
      title: "L’entreprise remet ses statuts.",
      text: "Une pièce remise par un client ne suffit pas à confirmer une information.",
    },
    {
      kicker: "La source",
      title: "Un analyste cherche une source indépendante.",
      text: "Ici, un extrait de registre obtenu au guichet compétent.",
    },
    {
      kicker: "Le constat",
      title: "Le fait reçoit un statut, jamais une note.",
      text: "Avec son motif, sa date et la règle appliquée.",
    },
    {
      kicker: "La relecture",
      title: "Une autre personne relit et valide.",
      text: "L’IA peut aider à lire, jamais à décider.",
    },
    {
      kicker: "Le dossier",
      title: "Vous recevez un dossier, ligne par ligne.",
      text: "Y compris ce qui n’a pas pu être établi.",
    },
  ],
  end: "La décision vous appartient.",
  // Pièces dessinées à l’écran, entièrement fictives.
  pieces: [
    {
      title: "Statuts",
      before:
        "La société a pour dénomination EXEMPLE SARL. Son siège est fixé à Antananarivo.",
      mention: "Immatriculation : EXEMPLE-0001",
      after: "Elle est constituée pour la durée prévue à l’article 5.",
      ref: "Pièce 1 · remise par l’entreprise",
    },
    {
      title: "Extrait de registre",
      before: "Dénomination : EXEMPLE SARL\nSiège : Antananarivo",
      mention: "Immatriculation : EXEMPLE-0001",
      after: "Situation à la date de délivrance de l’extrait.",
      ref: "Pièce 2 · guichet compétent",
    },
  ],
  fields: ["Motif", "Date", "Règle"],
  people: ["Établi par l’analyste", "Relu par le réviseur"],
} as const;
