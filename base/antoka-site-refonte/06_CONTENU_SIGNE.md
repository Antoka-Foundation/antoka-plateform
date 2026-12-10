# 06 — Contenu : Antoka Signe

> Fichiers : `src/content/fr/signe.ts`, `signe-verifier.ts`, `signe-pricing.ts`, `verify-portal.ts`.
> Antoka Signe = **trois offres vendues ensemble** : Signer · Sceller · Vérifier. Statut : **accès anticipé** (bêta R1 visée le 26.02.2027, ouverture publique visée le 31.03.2027 sous condition 🔬). Toute mention de disponibilité passe par les drapeaux `signeBeta` / `signePublic`.

---

# A. Page `/signe`

## [G1] Hero — fond nuit

**Surtitre** `ANTOKA SIGNE · ACCÈS ANTICIPÉ`
*(devient `ANTOKA SIGNE` quand `signePublic = true`)*

**Titre H1**
La signature malgache que tout le monde peut *vérifier*.

**Chapeau**
Faites signer vos contrats sur téléphone en quelques minutes. Scellez vos documents pour prouver qu'ils n'ont pas été modifiés. Émettez des attestations qu'un QR code suffit à contrôler. En français et en malgache, payé en ariary.

**Boutons**
- Primaire : `Rejoindre l'accès anticipé` → `/contact?intent=acces-signe`
- Secondaire : `Vérifier un document` → `/verifier`

**Ligne de réassurance** (mono) : `Sur téléphone` Λ `Code SMS lié au document` Λ `Vérifiable sans compte` Λ `Mobile Money`

**Visuel** 🎛️ `SignePhoneDemo` — téléphone (maquette React, pas une image) qui joue en boucle lente la séquence : 1) « Contrat de prestation — 3 pages » → 2) « Lire et accepter » → 3) « Saisissez le code reçu par SMS » (6 cases qui se remplissent) → 4) le **sceau or s'imprime** (`ease-seal`, 1 200 ms) → 5) « Signé et scellé ✓ — Vérifiable par QR code ». Bouton pause visible (exigence WCAG 2.2.2). Mouvement réduit : affiche l'étape 5 statique.

## [G2] Le problème — fond nuit-950

**Titre H2** Imprimer, signer, scanner, envoyer. Et ça ne *prouve* toujours rien.

Trois constats :
1. **Le papier ralentit tout.** Un contrat attend des jours qu'un signataire en région passe au bureau, trouve une imprimante ou un scanner.
2. **Un scan ne prouve pas grand-chose.** Une signature photographiée se copie-colle. Un PDF se modifie après coup. Personne ne peut démontrer qui a signé quoi, et quand.
3. **Les faux circulent.** Faux diplômes, fausses attestations : celui qui les reçoit n'a souvent aucun moyen simple de vérifier.

## [G3] Trois gestes, un seul outil — fond ivoire

**Surtitre** `SIGNER · SCELLER · VÉRIFIER`

**Titre H2** Tout ce qu'il faut pour se passer du *papier*.

🎛️ `SigneTriptych` — 3 colonnes (onglets sur mobile), chacune avec une mini-maquette animée au survol/au focus :

### Signer
**Faites signer n'importe qui, depuis son téléphone.**
Vous envoyez le document ; le signataire le lit, l'accepte et confirme avec un code reçu par SMS, lié à ce document précis. Antoka constitue automatiquement le **dossier de preuve de la signature** : qui, quoi, quand, comment.
- Fonctionne sur un téléphone d'entrée de gamme
- En français et en malgache
- Plusieurs signataires, dans l'ordre que vous choisissez
> Objectif de conception : une signature complète en moins de 3 minutes. *(Afficher comme « pensé pour signer en moins de 3 minutes » tant que non mesuré.)*

### Sceller
**Prouvez qu'un document existait, et qu'il n'a pas changé.**
Déposez un PDF : Antoka Signe le scelle et vous remet un reçu d'existence et d'intégrité. Si une seule virgule change ensuite, la vérification le montrera.
- Idéal pour procès-verbaux, rapports, devis, factures
- Le document scellé reste un PDF ordinaire, lisible partout

### Vérifier
**Émettez des documents que tout le monde peut contrôler.**
Diplômes, attestations, certificats : chaque document porte un QR code. Celui qui le reçoit le scanne et voit immédiatement s'il est authentique, sans créer de compte.
- Pour les établissements d'enseignement et les organismes qui délivrent des attestations
- Révocation possible en cas d'erreur
Lien : `Antoka Signe pour les établissements →` (`/signe/verifier`)

## [G4] Comment se déroule une signature — fond ivoire, suite

**Titre H2** Une signature, en *quatre étapes*.

🎛️ `StepRail` (4 étapes numérotées, illustrées par des écrans miniatures) :
1. **Vous déposez le document** et indiquez les signataires (nom, numéro de téléphone).
2. **Chaque signataire reçoit un lien** par SMS ou par e-mail, l'ouvre sur son téléphone et lit le document.
3. **Il confirme avec son code** à usage unique, reçu par SMS et lié à ce document.
4. **Le document est signé et scellé.** Chacun reçoit sa copie, avec un QR code et le dossier de preuve de la signature.

## [G5] Valeur juridique — fond nuit

**Surtitre** `CADRE LÉGAL`

**Titre H2** Pensé pour le droit *malgache*.

**Texte** (version par défaut, `claims.legalOpinion = false`) :
À Madagascar, la loi n° 2014-025 reconnaît la signature électronique. Elle n'impose pas de certificat ; elle prévoit qu'une signature est présumée fiable lorsqu'elle remplit les conditions de son article 6.3, et elle permet aux parties de convenir entre elles des règles de preuve (article 5). Antoka Signe est conçu à partir de ce cadre : lien entre le signataire et sa signature, contrôle par le signataire, intégrité du document, dossier de preuve conservé.

**Mention sous le texte** (`meta`) : `Ces informations sont générales et ne constituent pas un avis juridique. Pour un usage particulier, consultez votre conseil.`

**Version renforcée** (si `claims.legalOpinion = true`, texte à valider par l'avocat) : ajout d'un paragraphe « Notre politique de signature et notre convention de preuve ont été établies avec notre conseil juridique. » + lien vers la politique de signature.

**Perspective** (petit encadré) : « Lorsque le cadre d'accréditation sera publié, nous avons l'intention d'engager la démarche auprès des autorités compétentes. » ⛳ à valider (SG-D7).

> ❌ Ne pas écrire : « valeur légale garantie », « équivalent à une signature manuscrite dans tous les cas », « certifié », « qualifiée ».

## [G6] Pourquoi Antoka Signe — fond nuit

**Titre H2** Conçu pour la réalité d'ici, *pas adapté après coup*.

🎛️ `FeatureGrid` 2×3 :
1. **Vérifiable sans nous faire confiance** — La preuve de signature et le sceau se vérifient indépendamment, par n'importe qui.
2. **Données à Madagascar** — Conçu pour héberger documents et preuves sur le territoire. *(texte renforcé si drapeau)*
3. **En malgache et en français** — Pour vos équipes, vos partenaires et vos signataires, dans la langue qui leur parle.
4. **Payé en ariary, par Mobile Money** — Pas de carte bancaire internationale nécessaire.
5. **Pensé pour les téléphones modestes et les réseaux lents** — Pages légères, étapes courtes, code SMS.
6. **Le même socle que nos dossiers de preuve** — Coffre chiffré et journal inaltérable, partagés avec Antoka Evidence Operator.

## [G7] Cas d'usage — fond ivoire

**Titre H2** Ce que nos premiers utilisateurs veulent *signer*.

🎛️ `UseCaseCards` (6 cartes, icône + titre + exemple) :
- **Cabinets** — Lettres de mission, conventions d'honoraires, rapports.
- **ONG** — Conventions de partenariat, contrats de prestataires en région, procès-verbaux.
- **Établissements** — Diplômes, relevés de notes, attestations de scolarité.
- **PME** — Devis, bons de commande, contrats commerciaux.
- **Ressources humaines** — Contrats de travail, avenants, attestations d'emploi.
- **Associations et coopératives** — Procès-verbaux d'assemblée, listes d'émargement.

> Formulation « veulent signer » = besoins exprimés, pas clients existants. Si aucun entretien ne confirme un cas, le retirer.

## [G8] Tarifs (résumé) — fond nuit

**Titre H2** Des prix *en ariary*, sans surprise.

- Si `showSignePrices = true` : 🎛️ `PricingSummary` (4 cartes : Découverte, Essentiel, Pro, Organisation) + lien `Voir le détail des tarifs →` `/signe/tarifs`.
- Sinon (défaut) : encadré « **Offre fondateurs** — Les membres de l'accès anticipé bénéficient de conditions préférentielles la première année. Les tarifs publics seront annoncés à l'ouverture. » + `Rejoindre l'accès anticipé`.

## [G9] FAQ Signe
1. **Mes signataires doivent-ils créer un compte ?** — Non. Ils reçoivent un lien, lisent et confirment avec un code SMS.
2. **Faut-il un smartphone récent ?** — Non. Antoka Signe est pensé pour les téléphones d'entrée de gamme et les connexions lentes.
3. **Une signature Antoka Signe est-elle valable juridiquement ?** — Voir la section Cadre légal ci-dessus. En résumé : la loi 2014-025 reconnaît la signature électronique et n'impose pas de certificat. Pour un usage sensible, consultez votre conseil.
4. **Que se passe-t-il si quelqu'un modifie un document après signature ?** — La vérification le détecte : le document n'est plus intègre et la page de vérification l'indique.
5. **Comment payer ?** — En ariary, par Mobile Money. D'autres moyens de paiement pourront être proposés aux organisations.
6. **Quand pourrai-je l'utiliser ?** — La bêta s'ouvre progressivement aux membres de l'accès anticipé. Inscrivez-vous pour être prévenu.

## [G10] Appel final
**Titre** Votre prochain contrat, signé *sans imprimante*.
**Texte** Rejoignez l'accès anticipé : nous vous prévenons dès l'ouverture et vous aidons à démarrer.
**Boutons** `Rejoindre l'accès anticipé` · `Vous êtes un établissement ? →` (`/signe/verifier`)

**SEO**
- `title` : `Antoka Signe — Signature électronique et vérification de documents à Madagascar`
- `description` : `Signez sur téléphone avec un code SMS, scellez vos PDF, émettez des diplômes vérifiables par QR code. En malgache et en français, payé en ariary.`

---

# B. Page `/signe/verifier` — pour les établissements

## Hero
**Surtitre** `ANTOKA SIGNE · VÉRIFIER`
**H1** Des diplômes que l'on vérifie en *un scan*.
**Chapeau** Chaque diplôme, relevé ou attestation que vous émettez porte un QR code. Un recruteur, une administration ou une université étrangère le scanne et sait, en quelques secondes, s'il a bien été délivré par votre établissement.
**Boutons** `Devenir établissement pilote` (`/contact?intent=etablissement`) · `Voir une vérification` (ancre démo)

## Sections
1. **Le coût des faux diplômes** — Les faux abîment la réputation de votre établissement et la valeur des vrais diplômes de vos anciens élèves. Répondre aux demandes de vérification par courrier ou par téléphone mobilise vos équipes.
2. **Comment ça marche** (3 étapes) — *Vous émettez* : importez la liste des diplômés ou générez les documents un par un. *Antoka scelle* : chaque document reçoit un sceau et un QR code unique. *Tout le monde vérifie* : le QR code mène à une page de vérification publique, sans compte.
3. 🎛️ **Démo `VerificationPreview`** (ancre `#demo`) : à gauche un diplôme fictif « Université EXEMPLE — Licence en gestion — EXEMPLE Rasoa », à droite la page de résultat telle qu'un recruteur la voit (« Document authentique · Émis par Université EXEMPLE · le 12.07.2026 · Non révoqué »). Bascule « Voir un document modifié » → résultat rouge « Ce document ne correspond pas à l'original scellé ».
4. **Ce que vous gardez en main** — Révocation d'un document émis par erreur · Historique des émissions · Les informations affichées publiquement sont choisies par vous et limitées au strict nécessaire (loi 2014-038).
5. **Tarification** — si `showSignePrices` : « Abonnement annuel selon le volume, de 1,5 à 4 millions MGA par an » 🔬 ; sinon : « Abonnement annuel selon le nombre de documents émis. Conditions pilotes pour les premiers établissements. »
6. **CTA final** — « Faites de vos diplômes les plus faciles à vérifier du pays. » `Devenir établissement pilote`

---

# C. Page `/signe/tarifs` (visible uniquement si `showSignePrices = true`, sinon redirection 307 vers `/signe#tarifs`)

🔬 **Toute la grille est une hypothèse (SG-D3) à valider en entretien.** Montants en MGA, HT ⛳ (préciser HT/TTC avec le conseil fiscal).

| Formule | Prix | Pour qui | Contenu proposé 🔬 |
|---|---|---|---|
| **Découverte** | Gratuit | Essayer | Quelques envois pour tester, 1 utilisateur ⛳ volume à fixer |
| **À l'unité** | 5 000 MGA par envoi | Besoins ponctuels | Paiement à l'envoi, sans abonnement |
| **Essentiel** | 35 000 MGA / utilisateur / mois | Indépendants, petites équipes | Signer + Sceller, modèles de documents |
| **Pro** *(mise en avant)* | 69 000 MGA / utilisateur / mois | Cabinets, ONG, PME | Essentiel + ordre de signature, signataires multiples, historique complet ⛳ |
| **Organisation** | Dès 3 000 000 MGA / an | Structures avec de nombreux utilisateurs | Pro + accompagnement, intégration ⛳ |
| **Vérifier** | 1 500 000 à 4 000 000 MGA / an | Établissements émetteurs | Émission de documents à QR code, portail de vérification |
| **Sceller seul** | 2 000 MGA par document | Scellement ponctuel | Reçu d'existence et d'intégrité |

Bandeau : **Offre fondateurs : -30 % la première année** pour les membres de l'accès anticipé (si `claims.founderOffer`).
Composant : bascule « Mensuel / Annuel » ⛳ **non** implémentée tant que la remise annuelle n'est pas décidée.

---

# D. Portail public `/verifier` et page de résultat `/v/[code]`

## D1. `/verifier`
**H1** Vérifier un document Antoka
**Chapeau** Vous avez reçu un document signé ou scellé avec Antoka Signe ? Vérifiez qu'il est authentique et qu'il n'a pas été modifié.

Deux méthodes (onglets) :
1. **Saisir le code** — champ « Code de vérification (ex. AB12-CD34) », masque de saisie, bouton `Vérifier`.
2. **Déposer le fichier PDF** — zone de dépôt. Texte : « **Votre fichier ne quitte pas votre appareil** : seule son empreinte numérique est calculée et comparée. »
   > ⚠️ Cette phrase n'est autorisée que si l'implémentation calcule l'empreinte SHA-256 **dans le navigateur** (WebCrypto) et n'envoie que l'empreinte. Voir 09 §9.

Note sous le formulaire : « Scanner un QR code Antoka vous amène directement au résultat. »

**Avant `signeBeta = true`** : formulaire affiché mais désactivé, avec le message « Le service de vérification ouvrira avec la bêta d'Antoka Signe. Aucun document Antoka n'a encore été émis. » + lien accès anticipé.

## D2. `/v/[code]` — gabarit minimal, `noindex`, aucune animation marketing
États (composant 🎛️ `VerificationResult`) :

| État | Titre | Détails affichés |
|---|---|---|
| ✓ **Authentique** (vert) | Document authentique | Type (signé / scellé / émis), émetteur, date de scellement, signataires (nom tel qu'affiché, choisi par l'émetteur), empreinte abrégée, « Non révoqué ». Invitation : « Pour vérifier que votre copie n'a pas été modifiée, déposez-la ici. » |
| ⇄ **Modifié** (rouge) — uniquement après dépôt d'un fichier | Ce fichier ne correspond pas à l'original scellé | « Le document a pu être modifié après sa signature. Demandez l'original à son émetteur. » |
| ✕ **Révoqué** (rouge) | Document révoqué par son émetteur | Date de révocation, motif public si fourni |
| ◌ **Introuvable** (gris) | Aucun document ne correspond à ce code | « Vérifiez la saisie. Si le code a été scanné, le document n'a peut-être pas été émis par Antoka. » |
| ⏳ **Service indisponible** | Vérification momentanément impossible | « Réessayez dans quelques minutes. » (jamais confondre avec « introuvable ») |

Pied minimal : « Vérification fournie par Antoka Signe · Qu'est-ce que c'est ? » → `/signe`.
