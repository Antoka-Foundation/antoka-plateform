# Refonte antoka.mg — Dossier pour les agents codeurs

> **Version** 1.0 · 10.12.2026 · Rédigé à partir du corpus Antoka (Notion « Comprendre Antoka », pages Positionnement 1 & 2, départements TEC, MKT, JUR) et de l'audit du site en ligne.
> **Propriétaire produit** : Tomefy Andry (CEO). **Validation contenu** : Rafidimanatsoa Finoana (communication). **Validation technique** : Fahasoavana Zo Anjara (CTO).

## 1. Ce que vous construisez

Une refonte **totale** du site Next.js déployé sur `www.antoka.mg`. Seuls deux éléments sont conservés :

1. **Le logo** (bouclier + monogramme Λ coché + flèche montante, mot-symbole « ΛNTOKΛ »).
2. **Les couleurs** : bleu nuit profond et or (valeurs exactes dans `03_DESIGN_SYSTEM.md`).

Tout le reste — positionnement, arborescence, textes, composants, animations, code — est remplacé.

Le nouveau site présente **Antoka, la preuve que l'on peut expliquer**, et met en avant ses deux produits :

| Produit | Promesse | Cible d'entrée | Appel à l'action principal |
|---|---|---|---|
| **Antoka Evidence Operator** | Prouver qui est derrière une entreprise malgache, avec une source pour chaque information | Cabinets d'audit, avocats d'affaires, fonds, filiales de groupes | « Demander un dossier pilote » |
| **Antoka Signe** | La signature malgache que tout le monde peut vérifier (Signer · Sceller · Vérifier) | Cabinets, ONG, établissements d'enseignement, PME | « Rejoindre l'accès anticipé » |

## 2. Ordre de lecture (obligatoire)

| # | Fichier | Contenu | Qui le lit |
|---|---|---|---|
| 00 | `00_README_AGENTS.md` | Ce fichier : règles non négociables, ordre de travail | Tous |
| 01 | `01_ANALYSE_STRATEGIQUE.md` | Audit du site actuel, positionnement, messages, ce qu'il ne faut jamais dire | Tous (lecture unique) |
| 02 | `02_ARCHITECTURE_INFORMATION.md` | Arborescence, routes, navigation, parcours, conversions | Tous |
| 03 | `03_DESIGN_SYSTEM.md` | Tokens (couleurs, typo, espacements, ombres, mouvement), CSS/Tailwind prêts à coller | Agent UI |
| 04 | `04_CONTENU_ACCUEIL.md` | Textes définitifs de la page d'accueil, section par section | Agent contenu + UI |
| 05 | `05_CONTENU_EVIDENCE_OPERATOR.md` | Page produit Evidence Operator + dossier exemple interactif | Agent contenu + UI |
| 06 | `06_CONTENU_SIGNE.md` | Page Antoka Signe, page Vérifier (établissements), tarifs, portail de vérification | Agent contenu + UI |
| 07 | `07_CONTENU_PAGES_SECONDAIRES.md` | Confiance, À propos, Contact, FAQ, pages légales, 404 | Agent contenu |
| 08 | `08_SPEC_UI_UX_COMPOSANTS.md` | Spécification de chaque composant, interactions, responsive, accessibilité | Agent UI |
| 09 | `09_SPEC_TECHNIQUE_NEXTJS.md` | Pile, structure de dossiers, i18n, SEO, formulaires, performance, déploiement | Agent technique |
| 10 | `10_PLAN_EXECUTION_ET_QA.md` | Lots de travail, critères d'acceptation, check-list de recette | Tous |

## 3. Règles non négociables (à relire avant chaque PR)

### 3.1 Vérité des affirmations — « Claims Registry »
Antoka est en phase de pré-lancement (déc. 2026) : **aucun client, aucun pilote payant, société en cours de création (janvier 2027)**. Le site doit être ambitieux dans le ton mais **exact dans les faits**.

- ❌ **Interdit** : logos de clients ou de partenaires sans accord écrit, témoignages inventés, chiffres d'usage inventés (« +500 dossiers », « 99,9 % »), badges de conformité non obtenus (« CMIL compliant », « certifié »), noms d'institutions présentés comme partenaires (UGD, ANCN, MESUPRES : rencontrés ≠ partenaires).
- ✅ Toute affirmation sensible passe par `src/config/claims.ts` (voir `09_SPEC_TECHNIQUE_NEXTJS.md` §7). Une affirmation dont le drapeau est `false` n'est **jamais** rendue. Les drapeaux sont basculés par le CEO uniquement.

### 3.2 Vocabulaire interdit (décision MKT, action P2-02)
Ne jamais écrire, ni dans le texte, ni dans le code visible, ni dans les métadonnées SEO, ni dans les `alt` :
`score de confiance`, `scoring`, `risk engine`, `blockchain` / `chaîne de blocs`, `biométrie` / `reconnaissance faciale`, `KYC instantané`, `décision automatique`, `IA qui décide`, `W3C`, `PRODIGY`, `offline-first` (ancien positionnement), `100 %`, `infalsifiable`, `garanti`, `certifié` (tant que non accrédité).
Un test automatique bloque ces termes (voir `10_PLAN_EXECUTION_ET_QA.md` §4).

### 3.3 Principes de produit à refléter partout
1. **Chaque information a une source** (pièce, source, date, règle appliquée).
2. **Un humain prouve, un autre valide** — l'IA assiste, ne décide jamais.
3. **Aucun score** : des statuts explicites (Vérifié · Partiel · Non vérifiable · Contradictoire).
4. **La décision reste au client.** Antoka est un prestataire, jamais un « tiers » au sens LBC/FT.
5. **Vérifiable sans faire confiance à Antoka** (Signe : n'importe qui peut vérifier un document scellé).
6. **Données à Madagascar** (loi 2014-038, art. 20) — formuler comme principe de conception tant que l'hébergement n'est pas en production.

### 3.4 Qualité
- Mobile d'abord, réseaux lents d'abord (3G/4G malgache) : budgets de performance §8 du fichier 09.
- WCAG 2.2 AA minimum. `prefers-reduced-motion` respecté partout.
- Français par défaut ; architecture prête pour le malgache (`mg`) et l'anglais (`en`). **Aucun texte en dur dans les composants** : tout vient de `src/content/`.

## 4. Méthode de travail attendue des agents

1. **Auditer le dépôt existant** (lot L0) : lister routes, composants, dépendances, assets ; repérer le logo SVG/PNG et les favicons à conserver ; tout le reste est supprimé dans une branche `refonte/v2`.
2. Travailler **par lot** dans l'ordre de `10_PLAN_EXECUTION_ET_QA.md`. Une PR par lot, avec captures mobile (390 px) et bureau (1440 px).
3. **Ne jamais réécrire les textes** de 04 à 07 « pour faire mieux » : ils sont validés en l'état. Les corrections de coquilles sont permises ; les changements de sens passent par une question au propriétaire produit.
4. Les éléments marqués `🔬 À VALIDER` sont des hypothèses : les implémenter derrière un drapeau ou avec le texte de repli indiqué.
5. Les éléments marqués `⛳ DÉCISION OUVERTE` attendent le CEO : implémenter l'option par défaut indiquée.

## 5. Glossaire

| Terme | Sens |
|---|---|
| Dossier de preuve | Livrable d'Evidence Operator : 9 familles d'information sur une personne morale, chacune avec statut, motif, pièce, source, date, règle |
| Personne morale | Entreprise, association, société (SARL, SA…) |
| Statut | Vérifié · Partiel · Non vérifiable · Contradictoire |
| Analyste / Réviseur | L'analyste établit la preuve ; le réviseur la valide (principe des quatre yeux) |
| Signer | Signature électronique sur téléphone avec code SMS lié au document + dossier de preuve de signature |
| Sceller | Reçu d'existence et d'intégrité d'un document (PDF scellé) |
| Vérifier | Émission de diplômes/attestations avec QR code vérifiable par tous |
| Accès anticipé | Programme de bêta d'Antoka Signe (bêta R1 visée fin février 2027) |
| Programme pilote | Premiers dossiers Evidence Operator réalisés avec des cabinets partenaires |
| MGA | Ariary malgache |
