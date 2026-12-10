/**
 * Contenu — Antoka Evidence Operator (base/05, E1–E11).
 * *mot* = accent italique or (RichTitle).
 */

export const evidenceMeta = {
  title:
    "Antoka Evidence Operator — Dossier de preuve sur les entreprises malgaches",
  description:
    "Existence, représentants, bénéficiaires effectifs, criblage : un dossier où chaque information a un statut et une source, revu par un second regard.",
};

export const eHero = {
  eyebrow: "ANTOKA EVIDENCE OPERATOR",
  title: "Sachez *qui est derrière* une entreprise malgache.",
  lead: "Existence, activité, représentants, pouvoirs, bénéficiaires effectifs, criblage : Antoka Evidence Operator établit chaque information, la source, et la fait valider par un second regard. Vous recevez un dossier de preuve que vous pouvez expliquer — à votre client, à votre comité, à un auditeur.",
  primary: {
    label: "Demander un dossier pilote",
    href: "/contact?intent=pilote-evidence",
  },
  secondary: {
    label: "Voir un dossier exemple",
    href: "/evidence-operator/dossier-exemple",
  },
  proof: [
    "9 familles d'information",
    "21 attributs",
    "4 statuts explicites",
    "Revue à quatre yeux",
  ],
};

export const eProblem = {
  title: "Vérifier un tiers malgache ne devrait pas prendre *des semaines*.",
  items: [
    {
      title: "L'information est éclatée.",
      body: "Registres, guichets, administrations, documents remis par l'entité elle-même : chaque morceau vit ailleurs, sous un format différent.",
    },
    {
      title: "Les bases étrangères voient mal Madagascar.",
      body: "Les grands fournisseurs de données internationaux couvrent peu, ou mal, les entreprises malgaches et leurs dirigeants.",
    },
    {
      title: "La donnée brute ne prouve rien.",
      body: "Une fiche de registre dit ce qui a été déclaré, pas ce qui est vrai aujourd'hui. Sans source ni date, elle ne tient pas devant un contrôle.",
    },
  ],
  turn: "Ce qu'il vous faut, ce n'est pas plus de données. C'est une preuve.",
};

export const eFamilies = {
  eyebrow: "LE LIVRABLE",
  title: "Neuf familles d'information, chacune *sourcée*.",
  lead: "Chaque dossier couvre les mêmes familles, dans le même ordre, avec la même rigueur. Vous comparez facilement deux dossiers ; votre réviseur s'y retrouve immédiatement.",
  // 9ᵉ famille = décision ouverte D2 (non fournie) → grille rendue à 8 tuiles.
  items: [
    { n: "01", title: "Existence juridique", question: "L'entreprise a-t-elle été légalement constituée ?" },
    { n: "02", title: "Existence active", question: "Est-elle en activité aujourd'hui ?" },
    { n: "03", title: "Identité", question: "Dénomination, forme, siège, identifiants : sont-ils cohérents ?" },
    { n: "04", title: "Représentants", question: "Qui peut légalement agir en son nom ?" },
    { n: "05", title: "Pouvoirs", question: "Que peuvent-ils engager, et dans quelles limites ?" },
    { n: "06", title: "Bénéficiaires effectifs", question: "Qui la possède ou la contrôle en dernier ressort ?" },
    { n: "07", title: "Criblage", question: "L'entité ou ses dirigeants figurent-ils sur des listes de sanctions ?" },
    { n: "08", title: "Incohérences", question: "Les sources se contredisent-elles quelque part ?" },
  ],
  total: "Au total, 21 attributs vérifiés. Le détail figure dans le dossier exemple.",
};

export const eStatuses = {
  title: "Un statut dit *ce qui est établi*. Un score le cache.",
  items: [
    { status: "verified", label: "Vérifié", definition: "L'information est établie par au moins une source fiable, sans contradiction.", example: "Le siège social figure à la même adresse dans les statuts et dans l'extrait de registre." },
    { status: "partial", label: "Partiel", definition: "Une partie seulement est établie, ou la source disponible ne suffit pas à tout confirmer.", example: "Les associés sont connus, mais l'extrait du registre n'a pas encore été obtenu." },
    { status: "unverifiable", label: "Non vérifiable", definition: "Aucune source accessible ne permet de l'établir à ce jour. Nous le disons, et nous disons pourquoi.", example: "Aucun document ne permet d'identifier le bénéficiaire effectif ultime." },
    { status: "contradictory", label: "Contradictoire", definition: "Deux sources disent des choses différentes. Nous montrons les deux.", example: "Le gérant déclaré diffère entre les statuts et le dernier procès-verbal." },
  ],
  note: "Chaque statut est accompagné d'un motif, choisi dans une liste fermée de 18 motifs. Ainsi, deux analystes décrivent la même situation avec les mêmes mots.",
};

export const eMethod = {
  eyebrow: "LA MÉTHODE",
  title: "De votre demande au dossier *validé*.",
  steps: [
    { title: "Vous nous confiez l'entité.", body: "Dénomination, identifiants connus, contexte de la vérification et documents dont vous disposez déjà. Nous confirmons le périmètre et le délai indicatif avant de commencer." },
    { title: "Nous collectons.", body: "Documents remis par l'entité, sources officielles accessibles, démarches auprès des guichets compétents et, si nécessaire, collecte sur le terrain." },
    { title: "Un analyste établit la preuve.", body: "Attribut par attribut, il applique les règles de la méthode, attribue un statut et un motif, et rattache chaque pièce à sa source." },
    { title: "Un réviseur valide.", body: "Une seconde personne contrôle chaque ligne. Rien ne sort sans ce second regard." },
    { title: "Vous recevez le dossier.", body: "Un document clair, avec ses annexes, que vous pouvez joindre à vos travaux et expliquer à quiconque vous le demande." },
  ],
  ai: "Nous utilisons des outils, y compris d'intelligence artificielle, pour lire et classer des documents plus vite. Ils proposent ; un analyste vérifie ; un réviseur valide. Aucune information n'entre dans un dossier sur la seule décision d'une machine.",
};

export const eCompare = {
  title: "Pourquoi pas simplement une base de données ?",
  columns: ["Recherche interne", "Base de registre brute", "Antoka Evidence Operator"],
  rows: [
    ["Couverture des entreprises malgaches", "Variable", "Données déclarées seulement", "Sources officielles + documents + terrain"],
    ["Statut par information", "—", "—", "4 statuts + motif"],
    ["Source et date citées", "Rarement", "Partiellement", "Pour chaque ligne"],
    ["Contradictions signalées", "Si quelqu'un les voit", "Non", "Oui, avec les deux sources"],
    ["Second regard", "Rarement", "Non", "Systématique"],
    ["Défendable devant un contrôle", "Difficilement", "Partiellement", "Conçu pour"],
  ],
};

export const eOffers = {
  title: "Une formule pour chaque *niveau de complexité*.",
  cards: [
    { name: "Dossier simple", for: "Une entité à structure claire, un besoin de confirmation rapide", content: "Familles essentielles : existence, identité, représentants, criblage", price: "À partir de 60 000 MGA HT" },
    { name: "Dossier standard", for: "La plupart des vérifications de contreparties", content: "Les 9 familles, 21 attributs, revue complète", price: "145 000 MGA HT", highlight: true },
    { name: "Dossier complexe", for: "Groupes, structures à plusieurs niveaux, contradictions attendues", content: "Les 9 familles + analyse approfondie des bénéficiaires et des contradictions", price: "320 000 MGA HT" },
  ],
  priceFallback: "Tarif communiqué sur demande — conditions pilotes disponibles",
  banner: "Offre cabinets — Des conditions dédiées aux cabinets d'audit qui vérifient les tiers de plusieurs clients.",
  soon: "Bientôt : vigilance continue — Nous surveillons les entités déjà vérifiées et vous alertons en cas de changement.",
  cta: { label: "Demander un dossier pilote", href: "/contact?intent=pilote-evidence" },
};

export const eLimits = {
  title: "Ce que nous ne pouvons pas faire (et ce que nous faisons à la place)",
  items: [
    { title: "Nous ne garantissons pas qu'une entreprise est honnête.", body: "Nous établissons des faits, sources à l'appui. Le jugement vous revient." },
    { title: "Certaines pièces prennent du temps.", body: "Un extrait de registre commandé au greffe peut ajouter plusieurs jours. Sans lui, certaines familles restent « Partiel », et le dossier l'indique." },
    { title: "Nous ne remplaçons pas vos obligations.", body: "Si vous êtes assujetti à la lutte contre le blanchiment, Antoka vous aide à documenter vos diligences ; la responsabilité de la décision reste la vôtre." },
  ],
};

export const eConfidentiality = {
  title: "Ce que vous nous confiez reste *protégé*.",
  items: [
    { title: "Confidentialité contractuelle", body: "Chaque mission est encadrée par un engagement de confidentialité." },
    { title: "Coffre chiffré et journal inaltérable", body: "Les pièces sont conservées chiffrées ; chaque action est inscrite dans un journal en ajout seul, qui ne peut pas être réécrit." },
    { title: "Accès au strict nécessaire", body: "Seuls l'analyste et le réviseur de votre dossier y accèdent." },
    { title: "Données à Madagascar", body: "Notre infrastructure est conçue pour héberger les données sur le territoire." },
  ],
  link: { label: "Nos principes de confiance", href: "/confiance" },
};

export const eFaq = {
  items: [
    { q: "Combien de temps faut-il pour obtenir un dossier ?", a: "Le délai dépend de la formule et des pièces à obtenir ; nous vous donnons un délai indicatif avant de commencer. Lorsqu'une pièce doit être commandée auprès d'un greffe, cela peut ajouter plusieurs jours." },
    { q: "Que se passe-t-il si une information est introuvable ?", a: "Elle reçoit le statut « Non vérifiable », avec le motif. Un dossier honnête vaut mieux qu'un dossier complet en apparence." },
    { q: "Pouvez-vous vérifier des personnes physiques ?", a: "Evidence Operator porte sur les personnes morales. Les dirigeants et bénéficiaires sont identifiés dans leur rôle au sein de l'entreprise, dans le respect de la loi 2014-038." },
    { q: "Puis-je utiliser le dossier dans mes papiers de travail d'audit ?", a: "Oui, c'est l'usage prévu : chaque information est sourcée et datée pour être citée." },
    { q: "Travaillez-vous pour des clients hors de Madagascar ?", a: "Oui, pour vérifier des entreprises malgaches. Un parcours en anglais est prévu." },
    { q: "Utilisez-vous de vraies données dans vos démonstrations ?", a: "Non. Toutes nos démonstrations utilisent des entités fictives (« EXEMPLE SARL »)." },
  ],
};

export const eCta = {
  title: "Une contrepartie à vérifier ?",
  text: "Décrivez-nous votre besoin : nous vous proposons un dossier pilote et un délai.",
  primary: { label: "Demander un dossier pilote", href: "/contact?intent=pilote-evidence" },
  secondary: { label: "Voir un dossier exemple", href: "/evidence-operator/dossier-exemple" },
};
