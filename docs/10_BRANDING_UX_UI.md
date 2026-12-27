# Antoka • Branding, UX et UI : « Le fil de la preuve »

**26 décembre 2026 · version française · pré-lancement**

[Accueil, bureau](apercus/fil-accueil-1440.webp) · [Accueil, mobile](apercus/fil-accueil-390.webp) · [Offre](apercus/fil-evidence-1440.webp) · [Dossier exemple](apercus/fil-dossier-1440.webp)

Ce document remplace la section 4 de [09_REFONTE_ANTOKA.md](09_REFONTE_ANTOKA.md). Le positionnement, les parcours, la mesure et les règles de contenu de ce document restent valables.

Images, film, mouvement et ordre de l’accueil : voir [11_STRATEGIE_ACCUEIL_CONFIANCE.md](11_STRATEGIE_ACCUEIL_CONFIANCE.md), qui complète ce document depuis le 27 décembre 2026.

## 1. Ce que l’analyse de la marque a montré

| Constat sur le commit `d16be4b` | Effet pour le visiteur | Décision |
|---|---|---|
| Deux systèmes visuels : accueil et offres clairs en Geist, mais principes, FAQ, vérification, dossier exemple, pages légales et 404 sombres en Sora. | On a l’impression de changer de site au moment de contrôler le sérieux de l’entreprise. | Un seul système pour toutes les pages. |
| Trois bleus nuit (`#041122`, `#0c1934`, `#0b1627`) et des titres en Geist, alors que le Brand Book V4 fixe `#0B1627` et des titres en sérif. | La marque ressemble à un éditeur SaaS générique. | Retour aux quatre couleurs du Brand Book et à une sérif. |
| Un rendu de plaques de verre au premier écran. Le Brand Book écarte les hologrammes et recommande un schéma pièce → constat → date → limite. | L’image ne dit pas ce qu’Antoka livre. | Le premier écran montre un extrait fictif : deux pièces, un écart, un constat daté. |
| Les quatre statuts étaient repliés dans des accordéons. | La règle qui rassure le plus demandait quatre clics. | Statuts et définitions toujours visibles. |
| L’équipe n’apparaissait que sur À propos. | Aucune personne visible derrière la promesse. | Portraits, noms et fonctions à côté de l’invitation finale. |

## 2. L’idée directrice

Un **fil d’or** relie la pièce au constat, puis à la date et à la suite. Il part du symbole tressé de la marque : tracés orthogonaux et nœuds carrés. On le retrouve dans l’extrait du premier écran, les fiches fictives, la méthode, le déroulement d’une mission et la feuille de route. Il exprime la traçabilité. Ne lui attribuer aucune propriété de sécurité.

**Nuit = Antoka parle. Clair = on lit la preuve.** En-tête, bandeaux et pied de page sont en bleu nuit. Les contenus, documents et formulaires sont sur fond clair.

## 3. Système

| Élément | Règle |
|---|---|
| Couleurs | Nuit `#0B1627`, Or `#DCBA7F`, Brume `#EEF4F8`, Bronze `#785721`. L’or ne sert jamais de texte sur fond clair : utiliser le bronze. Un seul bouton doré plein par écran. |
| Titres | Source Serif 4, coupe display (licence OFL, `src/fonts`). Deux fichiers, 32 et 19 Ko. L’italique n’est pas préchargée. |
| Interface et texte | Geist Sans. |
| Références de pièces | Geist Mono, uniquement pour une source, une date ou un code. Jamais en surtitre décoratif. |
| Formes | Angles de 2 à 8 px, filets fins. Pas de pastilles arrondies. |
| Statuts | Icône, libellé et couleur. Jamais la couleur seule. |
| Portraits | Traitement monochrome commun en CSS. Les fichiers d’origine ne sont pas modifiés. |

Couleurs et échelles : `src/styles/tokens.css`. Composants : `src/components/landing/editorial.module.css`. Aperçu vivant : `/styleguide`.

## 4. Mouvement

- **Premier écran**, une seule fois, environ 2,7 s : les pièces se posent, la mention est relevée, le fil descend, le constat s’inscrit. Le titre et les deux actions restent disponibles dès le départ.
- **Au défilement** : le fil de la méthode se remplit. Animation CSS liée au défilement ; sans prise en charge, le fil est déjà plein.
- **Interaction** : le constat des cas pratiques reste suspendu à l’option choisie.
- Aucune boucle, aucun JavaScript d’animation. Tout est immédiat avec `prefers-reduced-motion`.

## 5. Parcours corrigés

- **Dossier exemple.** Sur mobile, la preuve s’ouvre sous la ligne touchée ; elle s’affichait après les 21 lignes. Le sommaire des familles mène à la famille choisie ; il ne faisait que réinitialiser le filtre.
- **404.** En-tête et pied de page présents.
- **Contact.** Rappel de confidentialité avant le premier champ. Formulaire avant le déroulement sur mobile.
- **Navigation mobile.** Plein écran, page figée derrière.

## 6. Décisions du 26 décembre 2026

1. **Une seule liste de statuts : Vérifié, Partiel, Non vérifiable, Contradictoire.** « Déclaré » ne décrivait pas une pièce manquante ou une recherche incomplète. Source unique : `src/content/fr/statuses.ts`. Un test bloque le retour de l’ancienne liste. Cette décision remplace les mentions « Confirmé à date », « Déclaré » et « Indéterminé » de [09_REFONTE_ANTOKA.md](09_REFONTE_ANTOKA.md).
2. **Affirmations de sécurité de `/confiance` confirmées** (coffre chiffré, journal inaltérable, bibliothèque auditée en interne). Textes conservés.
3. **Fichiers sans usage supprimés** : visuels `preuve` et `hautes-terres`, polices Sora, anciens composants (sceaux, 3D, guilloché, maquettes) et paquets `three`, `@react-three/*`, `gsap`. Ils restent dans l’historique Git.
4. **Dossier exemple aligné sur la méthode : 9 Vérifié, 9 Partiel, 2 Non vérifiable, 1 Contradictoire.** Statuts à jour, Directeur général, Étendue des pouvoirs et Détention directe reposaient uniquement sur des pièces remises par l’entité. Ces lignes passent en « Partiel », avec un motif qui nomme ce qui manque. Remplace la répartition 13 / 5 / 2 / 1 du corpus `base/`. Un test refuse un « Vérifié » fondé sur la seule entité.
