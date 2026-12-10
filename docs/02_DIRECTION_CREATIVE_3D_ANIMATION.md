# 02 — Direction créative · 3D riche & animation fluide

> **Couche ajoutée par le CEO.** Le corpus de refonte (`base/03`) fixe l'identité « Sceau & Registre » (nuit/or, papier ivoire). Ce document **complète** cette identité avec une exigence : un design **très pro et moderne**, avec une **3D riche et maîtrisée** et une **animation fluide** — **sans ruiner les performances**.

## 0. Principe directeur

> **La 3D et l'animation servent la preuve, jamais l'inverse — et jamais au détriment des budgets.**

L'ambition est **riche et moderne**, mais **disciplinée** : des matériaux physiques crédibles, de la profondeur réelle, des gestes fluides — sur **un nombre réduit d'éléments vedettes**, et jamais au prix d'un LCP dégradé ou d'une page illisible sur mobile d'entrée de gamme.

### Ce qui est interdit (rappel + compléments)
- Esthétique « crypto » : néons, dégradés violets, réseaux de nœuds, **cubes 3D flottants**, boules de verre.
- Cadenas et boucliers 3D, globes terrestres, cartes à points lumineux.
- Photos de banque d'images, faux dashboards saturés de graphiques.
- Parallaxe « démo de scroll » gratuite, particules décoratives, confettis.
- Effet qui retarde un texte de plus de 300 ms après le chargement, ou qui dégrade le CLS/INP.

## 1. La 3D : riche, moderne, bornée

On matérialise **les objets de la preuve** avec une vraie qualité de rendu (PBR, éclairage studio, micro-détails), mais on n'en abuse pas : **5 scènes vedettes maximum** sur tout le site, **un seul `<canvas>` WebGL par page**.

### 1.1 Les 5 éléments 3D (et rien d'autre)

| # | Élément | Rendu visé | Déclencheur | Où |
|---|---|---|---|---|
| 3D-1 | **Sceau Antoka** | Métal/cirage doré embossé, guillochis **gravé en relief**, reflets doux | S'« imprime » (descente + pression + rebond) à l'entrée dans la vue | Hero accueil, démo Signe, CTA final |
| 3D-2 | **Dossier de preuve** | Couverture ivoire avec **épaisseur**, pliure, filigrane « EXEMPLE », **s'ouvre** légèrement | Inclinaison liée au scroll + ouverture au survol/focus | Hero Evidence, dossier exemple |
| 3D-3 | **Téléphone Signe** | Cadre fin, écran rétro-éclairé (matériau émissif), reflet discret | Se pose, parallaxe souris | Hero Signe |
| 3D-4 | **Signature qui se trace** | Trait or qui se dessine sur le document (geste « signer ») | Au survol/scroll de la section Signer | Page Signe, section « Signer » |
| 3D-5 | **Guillochis en profondeur** | Lignes concentriques légèrement extrudées, rotation très lente | Rotation 120 s/tour (désactivée si mouvement réduit) | Fonds de hero / CTA |

> Les 4 autres restent en 2D (CSS/SVG) — la 3D reste **un signal**, pas un remplissage.

### 1.2 Qualité de rendu (le « moderne & riche »)
- **PBR** : `MeshPhysicalMaterial` pour le sceau (metalness ~0.9, roughness ~0.35, `clearcoat` léger), papier `roughness ~0.95`, écran émissif léger.
- **Éclairage studio** : une lumière-clé dorée (`#E4B351`, basse intensité) + une lumière d'ambiance nuit froide + **contact shadows** doux. Pas de néon, pas d'oversaturation.
- **Micro-détails** : gravure du guillochis sur le sceau, légère texture de papier (grain), bord biseauté du cadre téléphone.
- **Profondeur maîtrisée** : léger *depth of field* et vignettage sur les scènes vedettes, désactivés si DPR faible ou mobile.
- **Caméra calme** : micro-rotations ≤ 8°, translations ≤ 24 px, aucun vol de caméra.

### 1.3 Contraintes techniques (non négociables)
- **Un seul `<canvas>` WebGL** par page (composant `Scene3D` mutualisé, variantes, monté à la demande).
- **Lazy-load strict** : `next/dynamic` (`ssr: false`) **après** premier rendu, monté quand l'élément approche de la vue (`IntersectionObserver`, racine +200 px). La 3D ne bloque **jamais** le LCP.
- **DPR plafonné à 2** ; antialias coupé si DPR ≥ 2. `powerPreference: 'high-performance'`.
- **Pause hors champ / onglet masqué** (`visibilitychange` + observer). Le `framer` loop s'arrête.
- **Fallback obligatoire** : WebGL absent ou `prefers-reduced-motion` → version **2D statique** (SVG/CSS), UI identique.
- **Budget** : bundle 3D (`three` + R3F + drei) ≤ 120 Ko gzip **chargé à part** ; JS initial accueil ≤ 90 Ko gzip ; poids total 1er chargement ≤ 600 Ko.
- **React 19 / Next 16** : vérifier R3F v9 via **Context7 avant d'installer**.

### 1.4 Progression (progressive enhancement)
1. **Niveau 1 (par défaut)** — 2D : SVG sceau + cartes CSS + Motion. Mobile d'entrée de gamme inclus.
2. **Niveau 2** — 3D allégée : sceau + dossier, géométrie procédurale, sans textures lourdes.
3. **Niveau 3 (desktop capables)** — 3D complète : PBR, parallaxe souris, micro-détails, depth of field.
- Sélection : WebGL support + `navigator.hardwareConcurrency` + largeur + `prefers-reduced-motion`. On n'active le niveau 3 que si tout est vert.

## 2. L'animation fluide : principes

On conserve les tokens de `base/03` §7 et on les **enrichit** avec des ressorts physiques (inspiration Apple, cf. skill `apple-design`).

### 2.1 Règles de fluidité
1. **Ressorts pour les interactions** (menus, onglets, feuilles, sceau) : amortissement 0.6–0.7, raideur 200–300. Jamais de `linear`.
2. **Scroll-linked maîtrisé** : `useScroll` + `useSpring` + `useTransform` (remplissage de timelines, inclinaison du dossier). Suivi du doigt **1:1**, sans retard.
3. **Interruptible** : toute animation coupable en cours (menus, feuille mobile, démo téléphone). Voir `interrupt-ui` / `gestures`.
4. **Un seul élément vedette par écran** : apparitions de section = fondu + 16 px, décalage 60 ms, max 6 enfants.
5. **`prefers-reduced-motion: reduce`** → fondu 120 ms ou état final ; boucles arrêtées.

### 2.2 Les 3 séquences « rituelles » (upgradées 3D)
`base/03` §7 limite à 3 séquences fortes. On les garde, plus physiques :

| Séquence | Traitement |
|---|---|
| **(a) Dossier qui se remplit** | 3 lignes (libellé → statut → métadonnées mono, typewriter 18 ms/car max 40) + **3D-2** en parallaxe/ouverture |
| **(b) Sceau qui s'imprime** | **3D-1** : descente → pression (`ease-seal`) → onde or une fois |
| **(c) Résultat de vérification** | Apparition 200 ms seulement (page `noindex`, sobre, **sans 3D**) |

### 2.3 Micro-interactions (la « qualité pro »)
- Bouton primaire : flèche +3 px au survol (150 ms).
- Lien : soulignement 1 px décalé de 4 px.
- Cartes `ProductDuo` : bordure `gold-500/40` + élévation + mini-visuel qui s'allume.
- Onglets : indicateur or qui glisse (280 ms).
- Feuille mobile / méga-menu : ressort + `inert` + focus piégé.

## 3. Exécution : responsabilité des agents

| Tâche | Skill(s) / outil(s) |
|---|---|
| Direction visuelle, hiérarchie, typographie | `frontend-design`, `impeccable`, `ui-ux-pro-max` |
| 3D (sceau, dossier, téléphone, signature, guillochis) | `frontend-design` + **Context7** (three/R3F/drei) + `animation-performance` |
| Animation d'entrée / ressorts / courbes | `animate`, `apple-design`, `choreograph` |
| Scroll-linked & 60 fps | `animation-performance`, `animation-vocabulary` |
| Gestes, feuilles, interruptibilité | `gestures`, `interrupt-ui`, `mobile-native` |
| Audit motion final | `review-animations`, `improve-animations`, `remove-animations` |
| QA visuelle réelle | **Playwright MCP**, **Chrome DevTools MCP**, `fix-layout-shift` |

## 4. Budgets de mouvement (bloquants en CI)

| Indicateur | Cible |
|---|---|
| JS initial accueil (gzip) | ≤ 90 Ko (3D hors chemin critique) |
| Bundle 3D (gzip, chargé à part) | ≤ 120 Ko |
| Poids total accueil (1er chargement) | ≤ 600 Ko |
| LCP / INP / CLS | ≤ 2,5 s / ≤ 200 ms / ≤ 0,05 |
| FPS (desktop) | stable 60 fps ; aucun drop > 100 ms |
| Canvas simultanés | 1 max |
| `prefers-reduced-motion` | 100 % respecté (test Playwright) |

> **Règle d'or de recette** : un effet qui fait passer une page sous les budgets est **dégradé** (niveau 3 → 2 → 1). On ne sacrifie jamais la lisibilité ni l'accessibilité pour un effet.
