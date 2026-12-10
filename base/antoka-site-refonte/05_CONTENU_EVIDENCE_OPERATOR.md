# 05 — Contenu : Antoka Evidence Operator

> Fichiers de contenu : `src/content/fr/evidence-operator.ts` et `src/content/fr/sample-dossier.ts`.
> Produit = **service outillé** (analystes + outils), vendu au dossier. Le site ne présente **pas** de connexion client, de tableau de bord ou d'abonnement en libre-service : il vend un livrable et un rendez-vous.

---

# A. Page `/evidence-operator`

## [E1] Hero — fond nuit

**Surtitre** `ANTOKA EVIDENCE OPERATOR`

**Titre H1**
Sachez *qui est derrière* une entreprise malgache.

**Chapeau**
Existence, activité, représentants, pouvoirs, bénéficiaires effectifs, criblage : Antoka Evidence Operator établit chaque information, la source, et la fait valider par un second regard. Vous recevez un dossier de preuve que vous pouvez expliquer — à votre client, à votre comité, à un auditeur.

**Boutons**
- Primaire : `Demander un dossier pilote` → `/contact?intent=pilote-evidence`
- Secondaire : `Voir un dossier exemple` → `/evidence-operator/dossier-exemple`

**Ligne de réassurance** (mono) : `9 familles d'information` Λ `21 attributs` Λ `4 statuts explicites` Λ `Revue à quatre yeux`

**Visuel** 🎛️ `DossierCoverMock` : la couverture d'un dossier de preuve (papier ivoire) — en-tête « DOSSIER DE PREUVE · EXEMPLE SARL », référence `DOS-EX-0001`, tableau récapitulatif des 9 familles avec pastilles de statut, pied « Établi par A-07 · Revu par R-02 · Données fictives ». Légère inclinaison 3D (−4°) qui se redresse au défilement (désactivée si mouvement réduit).

## [E2] Le problème — fond nuit-950

**Titre H2**
Vérifier un tiers malgache ne devrait pas prendre *des semaines*.

**Trois colonnes**
1. **L'information est éclatée.** Registres, guichets, administrations, documents remis par l'entité elle-même : chaque morceau vit ailleurs, sous un format différent.
2. **Les bases étrangères voient mal Madagascar.** Les grands fournisseurs de données internationaux couvrent peu, ou mal, les entreprises malgaches et leurs dirigeants.
3. **La donnée brute ne prouve rien.** Une fiche de registre dit ce qui a été déclaré, pas ce qui est vrai aujourd'hui. Sans source ni date, elle ne tient pas devant un contrôle.

**Phrase de bascule** (Fraunces italique) : Ce qu'il vous faut, ce n'est pas plus de données. C'est une preuve.

## [E3] Ce que contient un dossier — fond ivoire

**Surtitre** `LE LIVRABLE`

**Titre H2** Neuf familles d'information, chacune *sourcée*.

**Chapeau**
Chaque dossier couvre les mêmes familles, dans le même ordre, avec la même rigueur. Vous comparez facilement deux dossiers ; votre réviseur s'y retrouve immédiatement.

🎛️ `FamilyGrid` — 9 tuiles numérotées (01 à 09), titre + question à laquelle la famille répond :

| N° | Famille | La question |
|---|---|---|
| 01 | **Existence juridique** | L'entreprise a-t-elle été légalement constituée ? |
| 02 | **Existence active** | Est-elle en activité aujourd'hui ? |
| 03 | **Identité** | Dénomination, forme, siège, identifiants : sont-ils cohérents ? |
| 04 | **Représentants** | Qui peut légalement agir en son nom ? |
| 05 | **Pouvoirs** | Que peuvent-ils engager, et dans quelles limites ? |
| 06 | **Bénéficiaires effectifs** | Qui la possède ou la contrôle en dernier ressort ? |
| 07 | **Criblage** | L'entité ou ses dirigeants figurent-ils sur des listes de sanctions ? |
| 08 | **Incohérences** | Les sources se contredisent-elles quelque part ? |
| 09 | ⛳ **[À COMPLÉTER]** | ⛳ Libellé et question à reprendre de la Documentation produit v1.2 (la 9ᵉ famille n'est pas nommée dans la synthèse disponible). |

**Sous la grille** : « Au total, 21 attributs vérifiés. Le détail figure dans le dossier exemple. » → lien.

## [E4] Les quatre statuts — fond ivoire, suite

**Titre H2** Un statut dit *ce qui est établi*. Un score le cache.

🎛️ `StatusLegend` — 4 grandes cartes avec pastille, définition, exemple :

| Statut | Définition | Exemple (fictif) |
|---|---|---|
| ✓ **Vérifié** | L'information est établie par au moins une source fiable, sans contradiction. | Le siège social figure à la même adresse dans les statuts et dans l'extrait de registre. |
| ◐ **Partiel** | Une partie seulement est établie, ou la source disponible ne suffit pas à tout confirmer. | Les associés sont connus, mais l'extrait du registre n'a pas encore été obtenu. |
| ◌ **Non vérifiable** | Aucune source accessible ne permet de l'établir à ce jour. Nous le disons, et nous disons pourquoi. | Aucun document ne permet d'identifier le bénéficiaire effectif ultime. |
| ⇄ **Contradictoire** | Deux sources disent des choses différentes. Nous montrons les deux. | Le gérant déclaré diffère entre les statuts et le dernier procès-verbal. |

**Encadré** : « Chaque statut est accompagné d'un **motif**, choisi dans une liste fermée de 18 motifs. Ainsi, deux analystes décrivent la même situation avec les mêmes mots. »

## [E5] La méthode — fond nuit, ancre `#methode`

**Surtitre** `LA MÉTHODE`

**Titre H2** De votre demande au dossier *validé*.

🎛️ `ProcessTimeline` — 5 étapes, ligne verticale or qui se remplit au défilement :

1. **Vous nous confiez l'entité.**
   Dénomination, identifiants connus, contexte de la vérification et documents dont vous disposez déjà. Nous confirmons le périmètre et le délai indicatif avant de commencer.
2. **Nous collectons.**
   Documents remis par l'entité, sources officielles accessibles, démarches auprès des guichets compétents et, si nécessaire, collecte sur le terrain.
3. **Un analyste établit la preuve.**
   Attribut par attribut, il applique les règles de la méthode, attribue un statut et un motif, et rattache chaque pièce à sa source.
4. **Un réviseur valide.**
   Une seconde personne contrôle chaque ligne. Rien ne sort sans ce second regard.
5. **Vous recevez le dossier.**
   Un document clair, avec ses annexes, que vous pouvez joindre à vos travaux et expliquer à quiconque vous le demande.

**Encadré « Et l'IA ? »** (bordure or) :
Nous utilisons des outils, y compris d'intelligence artificielle, pour lire et classer des documents plus vite. Ils proposent ; un analyste vérifie ; un réviseur valide. **Aucune information n'entre dans un dossier sur la seule décision d'une machine.**

## [E6] Ce qui nous distingue — fond nuit

**Titre H2** Pourquoi pas simplement une base de données ?

🎛️ `ComparisonTable` — 3 colonnes. Pas de noms de concurrents.

| | Recherche interne | Base de registre brute | **Antoka Evidence Operator** |
|---|---|---|---|
| Couverture des entreprises malgaches | Variable | Données déclarées seulement | Sources officielles + documents + terrain |
| Statut par information | — | — | **4 statuts + motif** |
| Source et date citées | Rarement | Partiellement | **Pour chaque ligne** |
| Contradictions signalées | Si quelqu'un les voit | Non | **Oui, avec les deux sources** |
| Second regard | Rarement | Non | **Systématique** |
| Défendable devant un contrôle | Difficilement | Partiellement | **Conçu pour** |

## [E7] Formules — fond ivoire

**Titre H2** Une formule pour chaque *niveau de complexité*.

🎛️ `OfferCards` — 3 cartes + 1 bandeau.

| Formule | Pour | Contenu |
|---|---|---|
| **Dossier simple** | Une entité à structure claire, un besoin de confirmation rapide | Familles essentielles : existence, identité, représentants, criblage |
| **Dossier standard** *(mise en avant)* | La plupart des vérifications de contreparties | Les 9 familles, 21 attributs, revue complète |
| **Dossier complexe** | Groupes, structures à plusieurs niveaux, contradictions attendues | Les 9 familles + analyse approfondie des bénéficiaires et des contradictions |

**Bandeau sous les cartes** : **Offre cabinets** — Des conditions dédiées aux cabinets d'audit qui vérifient les tiers de plusieurs clients. · **Bientôt : vigilance continue** — Nous surveillons les entités déjà vérifiées et vous alertons en cas de changement.

**Prix** : ⛳ **DÉCISION OUVERTE** (AU-07 : prix à tester en entretien). Par défaut, drapeau `showEvidencePrices = false` → afficher sous chaque carte « Tarif communiqué sur demande — conditions pilotes disponibles ». Si le drapeau passe à `true`, afficher « À partir de 60 000 MGA HT », « 145 000 MGA HT », « 320 000 MGA HT » 🔬 (grille proposée, non validée).

CTA de section : `Demander un dossier pilote` → `/contact?intent=pilote-evidence`

## [E8] Limites, dites franchement — fond ivoire, encadré sobre

**Titre H3** Ce que nous ne pouvons pas faire (et ce que nous faisons à la place)

- **Nous ne garantissons pas qu'une entreprise est honnête.** Nous établissons des faits, sources à l'appui. Le jugement vous revient.
- **Certaines pièces prennent du temps.** Un extrait de registre commandé au greffe peut ajouter plusieurs jours. Sans lui, certaines familles restent « Partiel », et le dossier l'indique.
- **Nous ne remplaçons pas vos obligations.** Si vous êtes assujetti à la lutte contre le blanchiment, Antoka vous aide à documenter vos diligences ; la responsabilité de la décision reste la vôtre.

## [E9] Confidentialité et sécurité — fond nuit

**Titre H2** Ce que vous nous confiez reste *protégé*.

4 éléments (icône + texte) :
1. **Confidentialité contractuelle** — Chaque mission est encadrée par un engagement de confidentialité.
2. **Coffre chiffré et journal inaltérable** — Les pièces sont conservées chiffrées ; chaque action est inscrite dans un journal en ajout seul, qui ne peut pas être réécrit.
3. **Accès au strict nécessaire** — Seuls l'analyste et le réviseur de votre dossier y accèdent.
4. **Données à Madagascar** — Notre infrastructure est conçue pour héberger les données sur le territoire *(texte renforcé si `claims.dataHostedInMadagascar`)*.

Lien : `Nos principes de confiance →` (`/confiance`)

## [E10] FAQ produit
1. **Combien de temps faut-il pour obtenir un dossier ?** — Le délai dépend de la formule et des pièces à obtenir ; nous vous donnons un délai indicatif avant de commencer. Lorsqu'une pièce doit être commandée auprès d'un greffe, cela peut ajouter plusieurs jours.
2. **Que se passe-t-il si une information est introuvable ?** — Elle reçoit le statut « Non vérifiable », avec le motif. Un dossier honnête vaut mieux qu'un dossier complet en apparence.
3. **Pouvez-vous vérifier des personnes physiques ?** — Evidence Operator porte sur les personnes morales. Les dirigeants et bénéficiaires sont identifiés **dans leur rôle** au sein de l'entreprise, dans le respect de la loi 2014-038.
4. **Puis-je utiliser le dossier dans mes papiers de travail d'audit ?** — Oui, c'est l'usage prévu : chaque information est sourcée et datée pour être citée.
5. **Travaillez-vous pour des clients hors de Madagascar ?** — Oui, pour vérifier des entreprises malgaches. Un parcours en anglais est prévu.
6. **Utilisez-vous de vraies données dans vos démonstrations ?** — Non. Toutes nos démonstrations utilisent des entités fictives (« EXEMPLE SARL »).

## [E11] Appel final
**Titre** Une contrepartie à vérifier ?
**Texte** Décrivez-nous votre besoin : nous vous proposons un dossier pilote et un délai.
**Boutons** `Demander un dossier pilote` · `Voir un dossier exemple`

**SEO**
- `title` : `Antoka Evidence Operator — Dossier de preuve sur les entreprises malgaches`
- `description` : `Existence, représentants, bénéficiaires effectifs, criblage : un dossier où chaque information a un statut et une source, revu par un second regard.`

---

# B. Page `/evidence-operator/dossier-exemple` (gabarit `InteractivePage`)

**Objectif** : le visiteur **touche** le livrable. C'est l'outil de vente n°1 pendant les entretiens (V0).

**Bandeau permanent en haut** (ambre doux, non masquable) :
`DONNÉES FICTIVES — Cette entreprise n'existe pas. Ce dossier illustre la forme et la méthode d'un dossier de preuve Antoka.`

**En-tête du dossier**
- `DOSSIER DE PREUVE` · Réf. `DOS-EX-0001` · Formule : Standard
- **EXEMPLE SARL** — Société à responsabilité limitée · Antananarivo
- Établi par **Analyste A-07** · Revu par **Réviseur R-02** · Clôturé le **14.11.2026** (fictif)
- Synthèse des statuts (barre segmentée cliquable) : `Vérifié 13` · `Partiel 5` · `Non vérifiable 2` · `Contradictoire 1` = 21 attributs

**Disposition** (bureau) : colonne gauche = sommaire des 9 familles (avec compteurs de statuts) ; centre = lignes d'attributs ; panneau droit = détail de la ligne sélectionnée (pièce, source, date, règle, motif, analyste, réviseur, aperçu flouté de la pièce).
**Mobile** : sommaire en liste déroulante collante, lignes en cartes, détail en feuille glissante depuis le bas.

**Filtres** : par statut (puces cliquables), recherche texte.

**Jeu de données fictif** (`sample-dossier.ts`) — 21 attributs à créer par l'agent contenu en respectant ces contraintes :
- répartition exacte 13 / 5 / 2 / 1 ;
- au moins **un exemple instructif par statut** — notamment :
  - *Contradictoire* : « Gérant » — statuts (M. EXEMPLE Rakoto) ≠ dernier PV d'assemblée (Mme EXEMPLE Rasoa) ; motif « Sources officielles divergentes » ; les deux pièces affichées côte à côte ;
  - *Non vérifiable* : « Bénéficiaire effectif ultime » — détention via une société étrangère sans document accessible ; motif « Source inaccessible hors juridiction » ;
  - *Partiel* : « Existence juridique » — statuts fournis, extrait de registre non encore obtenu ; motif « Pièce officielle en attente » ;
- noms de personnes **toujours préfixés « EXEMPLE »**, identifiants de forme `EX-XXXX`, aucune donnée ressemblant à un vrai NIF/STAT ;
- motifs : utiliser des libellés plausibles et marquer `illustrative: true` ⛳ (la liste officielle des 18 motifs est dans la Documentation produit v1.2 : à reprendre si l'équipe la fournit).

**Actions disponibles**
- `Télécharger l'exemple en PDF` (PDF statique généré à la main, filigrane « EXEMPLE — DONNÉES FICTIVES ») ⛳ à produire par l'équipe ; masquer le bouton si le fichier est absent.
- CTA collant : `Demander un dossier pilote sur une vraie contrepartie`

**SEO** : indexable. `title` : `Exemple de dossier de preuve — Antoka Evidence Operator`.
