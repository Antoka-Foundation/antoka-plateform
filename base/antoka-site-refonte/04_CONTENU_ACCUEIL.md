# 04 — Contenu de la page d'accueil (`/`)

> Textes **définitifs** (FR). À placer dans `src/content/fr/home.ts`. Les identifiants entre crochets `[home.hero.title]` sont les clés de contenu.
> Légende : **[S1]** = numéro de section · `fond` = surface (nuit / ivoire) · 🎛️ = composant décrit dans `08_SPEC_UI_UX_COMPOSANTS.md`.

---

## [S1] Hero — fond nuit, motif guillochis en haut à droite

**Surtitre** `[home.hero.eyebrow]`
`NÉE À MADAGASCAR · INFRASTRUCTURE DE PREUVE`

**Titre H1** `[home.hero.title]`
La preuve que l'on peut *expliquer*.
*(« expliquer » en Fraunces italique or)*

**Chapeau** `[home.hero.lead]`
Antoka établit qui est derrière une entreprise malgache et rend chaque document signé vérifiable par tous. Chaque information a une source. Chaque décision reste la vôtre.

**Boutons**
- Primaire : `Demander une démo` → `/contact?intent=autre` *(ouvre le sélecteur d'intention)*
- Secondaire : `Découvrir nos deux produits ↓` → ancre `#produits`

**Ligne de réassurance** (Geist Mono, `mist-500`, séparateurs Λ) `[home.hero.proof]`
`Sources citées` Λ `Revue humaine à quatre yeux` Λ `Aucun score` Λ `Conçu pour un hébergement à Madagascar`

**Visuel** 🎛️ `HeroEvidenceComposite` — à droite (bureau) / sous le texte (mobile) :
une carte papier « Dossier de preuve — EXEMPLE SARL » dont trois lignes se remplissent l'une après l'autre (statut, source, date), superposée en bas à gauche d'une carte téléphone « Antoka Signe » montrant « Document scellé ✓ » et un QR code. Légende sous le visuel, en `meta` : `Données fictives — démonstration`.

---

## [S2] Bande « le constat » — fond nuit-950, pleine largeur

**Surtitre** `LE CONSTAT`

**Titre H2** `[home.problem.title]`
À Madagascar, faire confiance coûte des *jours*.

**Chapeau**
Avant de signer avec un fournisseur, d'auditer un client ou de recruter un diplômé, il faut vérifier. Aujourd'hui, cela veut dire des guichets, des photocopies, des appels et beaucoup d'incertitude.

**Trois constats** (cartes sombres, icône + titre + texte) `[home.problem.items]`

1. **Qui est derrière cette entreprise ?**
   Existence, représentants, bénéficiaires : l'information est dispersée entre plusieurs guichets, et les bases de données étrangères couvrent mal Madagascar.

2. **Ce document est-il authentique ?**
   Un PDF scanné, une signature manuscrite photographiée, un diplôme imprimé : rien de tout cela ne prouve qui a signé, ni que le document n'a pas été modifié.

3. **Qui pourra le démontrer plus tard ?**
   Quand un auditeur, un juge ou un partenaire demande « comment le savez-vous ? », la réponse tient trop souvent dans un courriel ou dans la mémoire de quelqu'un.

**Phrase de transition** (centrée, Fraunces italique, `mist-100`)
Antoka remplace l'incertitude par des preuves que l'on peut montrer, sourcer et vérifier.

---

## [S3] Deux produits — fond nuit, ancre `#produits`

**Surtitre** `DEUX PRODUITS, UNE MÊME EXIGENCE`

**Titre H2** `[home.products.title]`
Prouver qui est derrière une entreprise. Prouver qui a *signé*.

🎛️ `ProductDuo` — deux grandes cartes côte à côte (bureau) / empilées (mobile), poids égal.

### Carte 1 — Antoka Evidence Operator
- **Étiquette** : `POUR LES CABINETS D'AUDIT, AVOCATS, FONDS ET GROUPES`
- **Nom** : Antoka Evidence Operator
- **Promesse** (Fraunces) : Le dossier de preuve sur les entreprises malgaches.
- **Texte** : Vous nous confiez une entreprise à vérifier. Nos analystes établissent son existence, ses représentants, ses bénéficiaires effectifs et son criblage, puis un réviseur valide chaque élément. Vous recevez un dossier où chaque information porte un statut et sa source.
- **Trois points** (puces Λ) :
  - 9 familles d'information, 21 attributs vérifiés
  - 4 statuts explicites — jamais de score
  - Pièce, source, date et règle pour chaque ligne
- **Mini-visuel** : extrait de 3 lignes de dossier avec pastilles Vérifié / Partiel / Contradictoire.
- **Liens** : `Découvrir Evidence Operator →` (`/evidence-operator`) · `Voir un dossier exemple` (`/evidence-operator/dossier-exemple`)

### Carte 2 — Antoka Signe
- **Étiquette** : `POUR LES CABINETS, ONG, ÉTABLISSEMENTS ET PME`
- **Nom** : Antoka Signe
- **Promesse** (Fraunces) : La signature malgache que tout le monde peut vérifier.
- **Texte** : Faites signer un contrat sur téléphone en quelques minutes, scellez un document pour prouver qu'il n'a pas été modifié, émettez des diplômes et attestations qu'un simple QR code permet de vérifier.
- **Trois points** :
  - **Signer** — sur téléphone, avec un code SMS lié au document
  - **Sceller** — un reçu d'existence et d'intégrité pour chaque PDF
  - **Vérifier** — un QR code que n'importe qui peut contrôler, sans compte
- **Badge d'état** (pastille or contour) : `Accès anticipé` *(texte piloté par drapeaux : `signePublic` → « Disponible »)*
- **Mini-visuel** : téléphone avec étape « Saisissez le code reçu par SMS » + sceau.
- **Liens** : `Découvrir Antoka Signe →` (`/signe`) · `Vérifier un document` (`/verifier`)

---

## [S4] Anatomie d'une preuve — fond ivoire (première section claire)

**Surtitre** `NOTRE MÉTHODE`

**Titre H2** `[home.anatomy.title]`
Une preuve Antoka se *lit*, ligne par ligne.

**Chapeau**
Un « oui » ou un « non » ne suffit pas. Pour chaque information, nous indiquons ce que nous avons constaté, comment, d'après quelle pièce, à quelle date, et qui l'a validé. Survolez une ligne pour l'ouvrir.

🎛️ `EvidenceAnatomy` — une ligne de dossier agrandie, annotée dans la marge par six repères numérotés reliés par des filets fins :

| Repère | Libellé | Texte d'annotation |
|---|---|---|
| ① | **L'attribut** | Ce que l'on cherche à établir. Ici : le représentant légal de l'entreprise. |
| ② | **Le statut** | Vérifié, Partiel, Non vérifiable ou Contradictoire. Un statut, pas une note. |
| ③ | **Le motif** | Pourquoi ce statut, choisi dans une liste fermée de motifs : pas d'interprétation libre. |
| ④ | **La pièce et la source** | Le document consulté et l'endroit où il a été obtenu. Vous pouvez le citer. |
| ⑤ | **La date et la règle** | Quand la vérification a été faite, et quelle règle de notre méthode a été appliquée. |
| ⑥ | **L'analyste et le réviseur** | Une personne établit la preuve, une autre la valide. L'IA peut aider à lire, jamais à décider. |

Exemple de ligne affichée (données fictives) :
```
Représentant légal  ·  ✓ Vérifié  ·  Concordance entre deux sources officielles
Pièce : Statuts mis à jour + extrait de registre  ·  Source : dossier remis par l'entité + guichet compétent
Vérifié le 14.11.2026  ·  Règle R-REP-02  ·  Analyste A-07 → Réviseur R-02
```
*(Libellé sous l'exemple en `meta` : `Exemple fictif. Les références de règles sont illustratives.`)*

**Lien** : `Parcourir un dossier exemple complet →` (`/evidence-operator/dossier-exemple`)

---

## [S5] Nos principes — fond ivoire, suite

**Surtitre** `CE QUI NE CHANGE JAMAIS`

**Titre H2** `[home.principles.title]`
Cinq engagements, pour les deux produits.

🎛️ `PrinciplesGrid` — 5 cartes (bureau : 3 + 2 centrées ; mobile : liste) :

1. **Chaque information a une source.**
   Nous ne disons rien que nous ne puissions montrer : la pièce, l'endroit où elle a été obtenue et la date.
2. **Une personne prouve, une autre valide.**
   Le principe des quatre yeux s'applique à chaque dossier. Les outils, y compris l'IA, assistent ; ils ne décident pas.
3. **Des statuts, jamais de score.**
   Nous refusons de résumer une entreprise ou une personne en un chiffre. Nous disons ce qui est établi, ce qui manque, et ce qui se contredit.
4. **Vérifiable sans nous croire sur parole.**
   Un document scellé par Antoka Signe se vérifie par n'importe qui, avec un QR code ou le fichier lui-même.
5. **La décision vous appartient.**
   Nous fournissons la preuve. Accepter un client, signer avec un fournisseur, valider un diplôme : c'est votre décision, en connaissance de cause.

**Encadré « Ce qu'Antoka n'est pas »** (bordure `navy-900/15`, fond `ivory-50`) `[home.principles.isNot]`
Antoka n'est **pas un registre officiel**, **pas une autorité**, **pas une note de confiance**, **pas une chaîne de blocs**. Nous sommes un prestataire de preuve, au service de vos décisions.
Lien : `Lire nos principes en détail →` (`/confiance`)

---

## [S6] Pour qui — fond nuit

**Surtitre** `POUR QUI`

**Titre H2** `[home.audiences.title]`
Pour celles et ceux qui doivent *pouvoir le démontrer*.

🎛️ `AudienceTabs` — onglets (bureau) / accordéon (mobile). Chaque onglet : titre, texte, produit associé (pastille), lien.

| Onglet | Texte | Produit · Lien |
|---|---|---|
| **Cabinets d'audit** | Documentez vos diligences sur les tiers de vos clients avec un dossier sourcé que vous pouvez joindre à vos papiers de travail. | Evidence Operator · `Demander un dossier pilote` |
| **Avocats et fonds** | Avant une opération, sachez qui détient et qui dirige la contrepartie, et ce qui reste à confirmer. | Evidence Operator · `Voir un dossier exemple` |
| **Filiales de groupes** | Répondez aux exigences de conformité de votre groupe sur vos fournisseurs et partenaires malgaches. | Evidence Operator · `Nous contacter` |
| **ONG et associations** | Faites signer conventions, contrats et procès-verbaux à distance, même par des partenaires en région, sur un simple téléphone. | Signe · `Rejoindre l'accès anticipé` |
| **Établissements d'enseignement** | Émettez des diplômes et attestations qu'un recruteur vérifie en scannant un QR code. Les faux ne passent plus. | Signe · Vérifier · `Devenir établissement pilote` |
| **PME et indépendants** | Signez devis, contrats et bons de commande sans imprimer, et payez en ariary par Mobile Money. | Signe · `Rejoindre l'accès anticipé` |

---

## [S7] Né à Madagascar — fond nuit-950, visuel contour de l'île au trait or

**Surtitre** `ANCRÉ ICI`

**Titre H2** `[home.local.title]`
Conçu à Madagascar, pour la réalité *d'ici*.

🎛️ `LocalFacts` — 4 éléments en ligne (icône + titre + texte court) :

1. **Les lois malgaches comme cadre de conception** — Loi 2014-038 sur la protection des données personnelles ; loi 2014-025 sur la signature électronique.
2. **Données à Madagascar** — Nos produits sont conçus pour que les données et leurs sauvegardes restent sur le territoire.
3. **Malgache et français** — Antoka Signe est pensé pour fonctionner dans les deux langues, sur un téléphone d'entrée de gamme.
4. **Ariary et Mobile Money** — Des prix en ariary et un paiement par les moyens que vos équipes utilisent déjà.

> Clé conditionnelle : si `claims.dataHostedInMadagascar === true`, remplacer « sont conçus pour que les données… restent » par « Vos données et leurs sauvegardes sont hébergées à Madagascar. »

---

## [S8] Où nous en sommes — fond ivoire

**Surtitre** `TRANSPARENCE`

**Titre H2** `[home.status.title]`
Nous construisons Antoka avec nos *premiers partenaires*.

**Chapeau**
Antoka est une jeune entreprise. Plutôt que de prétendre le contraire, nous vous proposons de faire partie des premiers à l'utiliser — et d'influencer ce que nous construisons.

🎛️ `PublicRoadmap` — frise horizontale (bureau) / verticale (mobile), 4 jalons. Le jalon courant est marqué d'un point or pulsé (statique si mouvement réduit).

| Jalon | Période 🔬 | Texte |
|---|---|---|
| Entretiens et dossiers pilotes | Décembre 2026 – mars 2027 | Nous rencontrons cabinets, ONG et établissements et réalisons les premiers dossiers de preuve sur données d'exemple. |
| Bêta d'Antoka Signe | Février 2027 | Les premiers membres de l'accès anticipé signent et scellent leurs documents. |
| Ouverture d'Antoka Signe | À partir du printemps 2027 | Ouverture progressive, selon les retours de la bêta. |
| Dossiers récurrents et vigilance | 2027 – 2028 | Suivi continu des entreprises vérifiées pour nos clients réguliers. |

**Deux cartes d'appel** côte à côte :
- **Programme pilote Evidence Operator** — « Faites réaliser un dossier sur l'une de vos contreparties, dans des conditions pilotes. » → `Demander un dossier pilote`
- **Accès anticipé Antoka Signe** — « Offre fondateurs : -30 % la première année pour les premiers membres. » 🔬 → `Rejoindre l'accès anticipé`
  *(Texte de repli si `claims.founderOffer === false` : « Testez Antoka Signe avant tout le monde et aidez-nous à le façonner. »)*

---

## [S9] Les fondateurs — fond nuit

**Surtitre** `L'ÉQUIPE`

**Titre H2** Trois associés, une conviction.

**Citation** (Fraunces 400, grande taille, guillemets or)
« À Madagascar, on nous demande trop souvent de croire sur parole. Nous voulons que chacun puisse montrer ce qu'il avance — et vérifier ce qu'on lui montre. »
— *Les fondateurs d'Antoka*
> ⛳ **DÉCISION OUVERTE** : citation proposée, à valider ou réécrire par les associés (ne jamais attribuer une citation à une personne réelle sans son accord).

🎛️ `FounderStrip` — 3 portraits (duotone) + nom + rôle :
- **Tomefy Andry** — Président-directeur général
- **Fahasoavana Zo Anjara** — Directeur technique et responsable de la sécurité
- **Rafidimanatsoa Finoana** — Communication, marketing et partenariats
> ⛳ Orthographe des noms et intitulés à faire confirmer (le site actuel affiche « Fy Onona » et « CTE »). Portraits : fournis par l'équipe ; à défaut, initiales en monogramme or sur cercle nuit.

Lien : `Notre histoire →` (`/a-propos`)

---

## [S10] FAQ courte — fond nuit

**Titre H2** Questions fréquentes

🎛️ `FaqAccordion` — 6 questions (textes complets dans `07_CONTENU_PAGES_SECONDAIRES.md` §5) :
1. Qu'est-ce qu'un dossier de preuve, concrètement ?
2. Pourquoi ne donnez-vous pas de score ?
3. Une signature Antoka Signe a-t-elle une valeur juridique à Madagascar ?
4. Où sont stockées mes données ?
5. Que se passe-t-il si une information est introuvable ?
6. Combien cela coûte-t-il ?

Lien : `Toutes les questions →` (`/faq`)

---

## [S11] Appel final — fond nuit avec grand sceau guilloché centré en filigrane

**Titre H2** (centré, `display-lg`) `[home.cta.title]`
Montrez ce que vous *avancez*.

**Texte**
Parlez-nous d'une entreprise à vérifier ou d'un document à faire signer. Nous vous répondons sous deux jours ouvrés.
> 🔬 Délai de réponse à confirmer par l'équipe ; clé `claims.responseTimeDays` (défaut 2). Si non confirmé, afficher « Nous vous répondons rapidement. »

**Boutons**
- Primaire : `Demander un dossier pilote` → `/contact?intent=pilote-evidence`
- Secondaire : `Rejoindre l'accès anticipé Signe` → `/contact?intent=acces-signe`

---

## Métadonnées SEO de la page
- `title` : `Antoka — La preuve que l'on peut expliquer | Madagascar`
- `description` (≤ 155 car.) : `Antoka vérifie qui est derrière les entreprises malgaches et rend vos documents signés vérifiables par tous. Sources citées, aucun score.`
- OG image : générée (`/opengraph-image`) — fond nuit, logo, titre « La preuve que l'on peut expliquer. », filet or.
