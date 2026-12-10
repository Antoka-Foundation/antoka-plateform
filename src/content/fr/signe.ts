/**
 * Contenu — Antoka Signe (base/06, G1–G10) + /signe/verifier (établissements).
 * *mot* = accent italique or (RichTitle).
 */

export const signeMeta = {
  title:
    "Antoka Signe — Signature électronique et vérification de documents à Madagascar",
  description:
    "Signez sur téléphone avec un code SMS, scellez vos PDF, émettez des diplômes vérifiables par QR code. En malgache et en français, payé en ariary.",
};

export const gHero = {
  eyebrow: "ANTOKA SIGNE · ACCÈS ANTICIPÉ",
  title: "La signature malgache que tout le monde peut *vérifier*.",
  lead: "Faites signer vos contrats sur téléphone en quelques minutes. Scellez vos documents pour prouver qu'ils n'ont pas été modifiés. Émettez des attestations qu'un QR code suffit à contrôler. En français et en malgache, payé en ariary.",
  primary: { label: "Rejoindre l'accès anticipé", href: "/contact?intent=acces-signe" },
  secondary: { label: "Vérifier un document", href: "/verifier" },
  proof: ["Sur téléphone", "Code SMS lié au document", "Vérifiable sans compte", "Mobile Money"],
};

export const gProblem = {
  title: "Imprimer, signer, scanner, envoyer. Et ça ne *prouve* toujours rien.",
  items: [
    { title: "Le papier ralentit tout.", body: "Un contrat attend des jours qu'un signataire en région passe au bureau, trouve une imprimante ou un scanner." },
    { title: "Un scan ne prouve pas grand-chose.", body: "Une signature photographiée se copie-colle. Un PDF se modifie après coup. Personne ne peut démontrer qui a signé quoi, et quand." },
    { title: "Les faux circulent.", body: "Faux diplômes, fausses attestations : celui qui les reçoit n'a souvent aucun moyen simple de vérifier." },
  ],
};

export const gTriptych = {
  eyebrow: "SIGNER · SCELLER · VÉRIFIER",
  title: "Tout ce qu'il faut pour se passer du *papier*.",
  items: [
    {
      key: "signer",
      title: "Signer",
      promise: "Faites signer n'importe qui, depuis son téléphone.",
      body: "Vous envoyez le document ; le signataire le lit, l'accepte et confirme avec un code reçu par SMS, lié à ce document précis. Antoka constitue automatiquement le dossier de preuve de la signature : qui, quoi, quand, comment.",
      points: ["Fonctionne sur un téléphone d'entrée de gamme", "En français et en malgache", "Plusieurs signataires, dans l'ordre que vous choisissez"],
    },
    {
      key: "sceller",
      title: "Sceller",
      promise: "Prouvez qu'un document existait, et qu'il n'a pas changé.",
      body: "Déposez un PDF : Antoka Signe le scelle et vous remet un reçu d'existence et d'intégrité. Si une seule virgule change ensuite, la vérification le montrera.",
      points: ["Idéal pour procès-verbaux, rapports, devis, factures", "Le document scellé reste un PDF ordinaire, lisible partout"],
    },
    {
      key: "verifier",
      title: "Vérifier",
      promise: "Émettez des documents que tout le monde peut contrôler.",
      body: "Diplômes, attestations, certificats : chaque document porte un QR code. Celui qui le reçoit le scanne et voit immédiatement s'il est authentique, sans créer de compte.",
      points: ["Pour les établissements d'enseignement et les organismes qui délivrent des attestations", "Révocation possible en cas d'erreur"],
      link: { label: "Antoka Signe pour les établissements", href: "/signe/verifier" },
    },
  ],
};

export const gSteps = {
  title: "Une signature, en *quatre étapes*.",
  steps: [
    { title: "Vous déposez le document", body: "et indiquez les signataires (nom, numéro de téléphone)." },
    { title: "Chaque signataire reçoit un lien", body: "par SMS ou par e-mail, l'ouvre sur son téléphone et lit le document." },
    { title: "Il confirme avec son code", body: "à usage unique, reçu par SMS et lié à ce document." },
    { title: "Le document est signé et scellé.", body: "Chacun reçoit sa copie, avec un QR code et le dossier de preuve de la signature." },
  ],
};

export const gLegal = {
  eyebrow: "CADRE LÉGAL",
  title: "Pensé pour le droit *malgache*.",
  body: "À Madagascar, la loi n° 2014-025 reconnaît la signature électronique. Elle n'impose pas de certificat ; elle prévoit qu'une signature est présumée fiable lorsqu'elle remplit les conditions de son article 6.3, et elle permet aux parties de convenir entre elles des règles de preuve (article 5). Antoka Signe est conçu à partir de ce cadre : lien entre le signataire et sa signature, contrôle par le signataire, intégrité du document, dossier de preuve conservé.",
  disclaimer:
    "Ces informations sont générales et ne constituent pas un avis juridique. Pour un usage particulier, consultez votre conseil.",
  perspective:
    "Lorsque le cadre d'accréditation sera publié, nous avons l'intention d'engager la démarche auprès des autorités compétentes.",
};

export const gWhy = {
  title: "Conçu pour la réalité d'ici, *pas adapté après coup*.",
  items: [
    { title: "Vérifiable sans nous faire confiance", body: "La preuve de signature et le sceau se vérifient indépendamment, par n'importe qui." },
    { title: "Données à Madagascar", body: "Conçu pour héberger documents et preuves sur le territoire." },
    { title: "En malgache et en français", body: "Pour vos équipes, vos partenaires et vos signataires, dans la langue qui leur parle." },
    { title: "Payé en ariary, par Mobile Money", body: "Pas de carte bancaire internationale nécessaire." },
    { title: "Pensé pour les téléphones modestes et les réseaux lents", body: "Pages légères, étapes courtes, code SMS." },
    { title: "Le même socle que nos dossiers de preuve", body: "Coffre chiffré et journal inaltérable, partagés avec Antoka Evidence Operator." },
  ],
};

export const gUseCases = {
  title: "Ce que nos premiers utilisateurs veulent *signer*.",
  items: [
    { title: "Cabinets", body: "Lettres de mission, conventions d'honoraires, rapports." },
    { title: "ONG", body: "Conventions de partenariat, contrats de prestataires en région, procès-verbaux." },
    { title: "Établissements", body: "Diplômes, relevés de notes, attestations de scolarité." },
    { title: "PME", body: "Devis, bons de commande, contrats commerciaux." },
    { title: "Ressources humaines", body: "Contrats de travail, avenants, attestations d'emploi." },
    { title: "Associations et coopératives", body: "Procès-verbaux d'assemblée, listes d'émargement." },
  ],
};

export const gPricing = {
  title: "Des prix *en ariary*, sans surprise.",
  fallback:
    "Offre fondateurs — Les membres de l'accès anticipé bénéficient de conditions préférentielles la première année. Les tarifs publics seront annoncés à l'ouverture.",
  summary: [
    { name: "Découverte", price: "Gratuit", desc: "Quelques envois pour tester, 1 utilisateur." },
    { name: "Essentiel", price: "35 000 MGA", suffix: "/ utilisateur / mois", desc: "Indépendants et petites équipes." },
    { name: "Pro", price: "69 000 MGA", suffix: "/ utilisateur / mois", desc: "Cabinets, ONG, PME.", highlight: true },
    { name: "Organisation", price: "Dès 3 000 000 MGA", suffix: "/ an", desc: "Structures avec de nombreux utilisateurs." },
  ],
  link: { label: "Voir le détail des tarifs", href: "/signe/tarifs" },
  cta: { label: "Rejoindre l'accès anticipé", href: "/contact?intent=acces-signe" },
};

export const signeTarifs = {
  title: "Tarifs Antoka Signe",
  intro:
    "Montants en ariary (MGA). Les tarifs publics sont présentés à titre indicatif ; les membres de l'accès anticipé bénéficient de conditions pilotes.",
  rows: [
    { name: "Découverte", price: "Gratuit", target: "Essayer", content: "Quelques envois pour tester, 1 utilisateur." },
    { name: "À l'unité", price: "5 000 MGA par envoi", target: "Besoins ponctuels", content: "Paiement à l'envoi, sans abonnement." },
    { name: "Essentiel", price: "35 000 MGA / utilisateur / mois", target: "Indépendants, petites équipes", content: "Signer + Sceller, modèles de documents." },
    { name: "Pro", price: "69 000 MGA / utilisateur / mois", target: "Cabinets, ONG, PME", content: "Essentiel + ordre de signature, signataires multiples, historique complet.", highlight: true },
    { name: "Organisation", price: "Dès 3 000 000 MGA / an", target: "Structures avec de nombreux utilisateurs", content: "Pro + accompagnement, intégration." },
    { name: "Vérifier", price: "1 500 000 à 4 000 000 MGA / an", target: "Établissements émetteurs", content: "Émission de documents à QR code, portail de vérification." },
    { name: "Sceller seul", price: "2 000 MGA par document", target: "Scellement ponctuel", content: "Reçu d'existence et d'intégrité." },
  ],
};

export const gFaq = {
  items: [
    { q: "Mes signataires doivent-ils créer un compte ?", a: "Non. Ils reçoivent un lien, lisent et confirment avec un code SMS." },
    { q: "Faut-il un smartphone récent ?", a: "Non. Antoka Signe est pensé pour les téléphones d'entrée de gamme et les connexions lentes." },
    { q: "Une signature Antoka Signe est-elle valable juridiquement ?", a: "La loi 2014-025 reconnaît la signature électronique et n'impose pas de certificat. Pour un usage sensible, consultez votre conseil." },
    { q: "Que se passe-t-il si quelqu'un modifie un document après signature ?", a: "La vérification le détecte : le document n'est plus intègre et la page de vérification l'indique." },
    { q: "Comment payer ?", a: "En ariary, par Mobile Money. D'autres moyens de paiement pourront être proposés aux organisations." },
    { q: "Quand pourrai-je l'utiliser ?", a: "La bêta s'ouvre progressivement aux membres de l'accès anticipé. Inscrivez-vous pour être prévenu." },
  ],
};

export const gCta = {
  title: "Votre prochain contrat, signé *sans imprimante*.",
  text: "Rejoignez l'accès anticipé : nous vous prévenons dès l'ouverture et vous aidons à démarrer.",
  primary: { label: "Rejoindre l'accès anticipé", href: "/contact?intent=acces-signe" },
  secondary: { label: "Vous êtes un établissement ?", href: "/signe/verifier" },
};

/* ── /signe/verifier — établissements ─────────────────────────────── */

export const vHero = {
  eyebrow: "ANTOKA SIGNE · VÉRIFIER",
  title: "Des diplômes que l'on vérifie en *un scan*.",
  lead: "Chaque diplôme, relevé ou attestation que vous émettez porte un QR code. Un recruteur, une administration ou une université étrangère le scanne et sait, en quelques secondes, s'il a bien été délivré par votre établissement.",
  primary: { label: "Devenir établissement pilote", href: "/contact?intent=etablissement" },
  secondary: { label: "Voir une vérification", href: "#demo" },
};

export const vSections = {
  cost: {
    title: "Le coût des faux diplômes",
    body: "Les faux abîment la réputation de votre établissement et la valeur des vrais diplômes de vos anciens élèves. Répondre aux demandes de vérification par courrier ou par téléphone mobilise vos équipes.",
  },
  how: {
    title: "Comment ça marche",
    steps: [
      { title: "Vous émettez", body: "Importez la liste des diplômés ou générez les documents un par un." },
      { title: "Antoka scelle", body: "Chaque document reçoit un sceau et un QR code unique." },
      { title: "Tout le monde vérifie", body: "Le QR code mène à une page de vérification publique, sans compte." },
    ],
  },
  keep: {
    title: "Ce que vous gardez en main",
    items: [
      "Révocation d'un document émis par erreur",
      "Historique des émissions",
      "Les informations affichées publiquement sont choisies par vous et limitées au strict nécessaire (loi 2014-038).",
    ],
  },
  pricing: "Abonnement annuel selon le nombre de documents émis. Conditions pilotes pour les premiers établissements.",
  pricingWithDetails:
    "Abonnement annuel selon le volume, de 1,5 à 4 millions MGA par an.",
  cta: {
    title: "Faites de vos diplômes les plus faciles à vérifier du pays.",
    label: "Devenir établissement pilote",
    href: "/contact?intent=etablissement",
  },
};

export const vDemo = {
  original: {
    diploma: "UNIVERSITÉ EXEMPLE",
    line: "Licence en gestion",
    name: "EXEMPLE Rasoa",
    result: "Document authentique",
    details: "Émis par Université EXEMPLE · le 12.07.2026 · Non révoqué",
  },
  modified: {
    diploma: "UNIVERSITÉ EXEMPLE",
    line: "Licence en gestion",
    name: "EXEMPLE Rasoa",
    result: "Ce document ne correspond pas à l'original scellé",
    details: "Le document a pu être modifié après sa signature.",
  },
};
