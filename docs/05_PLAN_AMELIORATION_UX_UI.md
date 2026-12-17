# 05 — Audit UX/UI & plan d'amélioration (frontend premium)

> Audit du 10.12.2026 sur le build courant (`refonte/v2`), mesuré en navigateur réel (Chromium, 1440×900 et 390×844, `prefers-reduced-motion` pour neutraliser les révélations). Ce document précède une nouvelle passe d'implémentation : il fixe les cibles et les décisions à valider.

## 1. Constat mesuré (objectif)

### 1.1 Hauteurs de sections vs écran (desktop 900 px)
| Page | Hauteurs de sections (px) | Écrans cumulés | Sections > 1 écran |
|---|---|---|---|
| Accueil `/` | 798 · 858 · **1050** · **1115** · **1071** · 757 · 669 · **1024** · **1013** · 874 · 625 | **10,9** | **5** |
| `/evidence-operator` | 843 · 767 · **1047** · 882 · **993** · 726 · 786 · 582 · 644 · 791 · 545 | **9,6** | **2** |
| `/signe` | 723 · 623 · 838 · 536 · 739 · 655 · 635 · 633 · 791 · 545 | **7,5** | 0 |

### 1.2 Mobile (390×844)
Accueil : sections 1028 · 1368 · 1783 · 1507 · 1654 · 701 · 931 · 1519 · 1316 · 794 · 536 → **15,6 écrans**. La quasi-totalité dépasse largement un écran.

### 1.3 Typographie actuelle
- Titres : **H1 accueil = 88 px** (max `display-xl`), H2 = 46 px, H1 produits = 64 px.
- Polices : **Fraunces** (display) + **Geist** (texte/UI) + Geist Mono.
- Verdict CEO : titres **trop grands**, polices **trop communes**, rendu pas assez **tech/moderne**.

### 1.4 3D actuelle
- Objet : anneau métallique + disque + barres Λ → lu comme **une pièce / un jeton**, pas comme le sceau Antoka. Ne « veut rien dire ».
- Artefact observé : rectangle de canvas visible sur la carte (compositing alpha), faisant « boîte » par-dessus le papier.
- Repli 2D (sans WebGL) visuellement **différent** de la version 3D → incohérence.

## 2. Diagnostic (regroupé, priorisé)

### P0 — Structure & densité (cause du « on scrolle sans fin »)
1. **Sections trop hautes** : padding vertical énorme (`py-24`→`py-40`, soit 96→160 px), contenu aéré mais peu dense ; 5 sections d’accueil dépassent un écran. Mobile catastrophique (jusqu’à 1783 px).
2. **Rythme vertical non maîtrisé** : mélange de `py-20/24/32/40` et d’overrides par section → incohérence et hauteurs imprévisibles.
3. **Pas de cible « une idée par écran »** : chaque section doit tenir son message dans ~1 écran (ou être franchement en 2 colonnes), pas s’étirer.
4. **Révélations au scroll** (`animation-timeline: view()`) : sur certains viewports, l’entrée reste « vide » un long moment ; participe au sentiment de sections interminables/vides.

### P0 — Typographie
5. **H1 88 px** trop imposant ; hiérarchie écrasante par rapport à la densité.
6. **Geist** = police par défaut de Vercel → très « commune » ; l’ensemble ne dégage pas le « tech premium » demandé.
7. **Échelle fluide** : amplitudes trop larges ; need d’une échelle plus resserrée et d’un tracking/leading plus fin par taille (optical spacing).

### P0 — 3D
8. **Objet non signifiant** (ne représente pas Antoka).
9. **Artefact de canvas** (boîte/rectangle) sur la carte.
10. **Repli 2D incohérent** avec la 3D.
→ Décision : soit **reconstruire un vrai sceau Antoka** (bouclier + Λ coche + guilloché gravé) avec canvas transparent et repli identique, soit **abandonner la 3D** au profit d’un **sceau 2.5D** (SVG + profondeur CSS) plus fiable et 100 % on-brand.

### P1 — Cohérence UI
11. **Eyebrows mono en MAJUSCULES sur quasiment chaque section** + **flèche →** sur presque chaque lien + **libellés mono partout** → accumulation de « tells » génériques (voir skill frontend-design). À rationner.
12. **Cartes/rayons/ombres** : plusieurs rayons et ombres coexistent ; à unifier par niveau de hiérarchie.
13. **Largeurs de contenu** variables (`max-w-[64ch]`, `68ch`, `50ch`…) ; à standardiser.
14. **Alternance nuit/ivoire** parfois sans respiration ; transitions de surface à marquer par un filet or cohérent.
15. **Plusieurs pages utilisent des compositions custom** au lieu de patterns réutilisables → dérive visuelle.

### P1 — Motion
16. Révélation fade-and-slide **sur chaque section** = cliché (skill) et source d’« écrans vides ». Garder **un** moment orchestré fort (hero) + micro-interactions **dirigées par l’action** (onglets, toggle, dossier), pas des apparitions généralisées.
17. La parallaxe/le tilt souris du hero est sympa ; à conserver mais **sans masquer** de contenu.

### P1 — Mobile
18. Sections 1,5 à 2× l’écran ; il faut resserrer, réduire les paddings, passer en 2 colonnes quand pertinent, réduire la taille des visuels, et éviter les blocs décoratifs inutiles.

## 3. Plan d’amélioration (proposé)

### 3.1 Décision typographie (à valider — 3 directions)
Le brief veut « tech & moderne » ; on garde la discipline « Sceau & Registre » via les motifs (guilloché, Λ, ivoire), pas forcément via un serif.

| Direction | Display (titres) | Texte / UI | Mono (méta) | Ressenti |
|---|---|---|---|---|
| **A — Tech grotesque (recommandé)** | **Bricolage Grotesque** (variable, tech-éditorial, distinctif) | **Sora** | **IBM Plex Mono** | Moderne, technique, premium ; garde une personnalité |
| B — Tech alternatif | **Space Grotesk** | **Manrope** | **JetBrains Mono** | Géométrique, startup tech |
| C — Authority + tech (si tu veux garder un serif) | **Instrument Serif** (distinctif, pas commun) | **Sora** | **IBM Plex Mono** | Éditorial/juridique + tech |

- Toutes disponibles via `next/font/google` (aucune dépendance npm).
- Recommandation : **A**. Le serif « registre » est remplacé par la rigueur des grilles/mono et le sceau ; on gagne en modernité sans perdre en sérieux.

### 3.2 Nouvelle échelle typographique (réduction forte)
| Token | Actuel | Proposé (desktop max) |
|---|---|---|
| `display-xl` (H1 accueil) | 44 → **88 px** | 36 → **60 px** |
| `display-lg` (H1 produit) | 38 → **64 px** | 32 → **50 px** |
| `display-md` (H2) | 30 → **46 px** | 26 → **38 px** |
| `display-sm` | 24 → 32 | 22 → 28 |
| `body-lg` | 18 → 20 | 17 → 19 |
| `body` | 16 → 17 | 16 → 17 |

+ tracking négatif sur les gros titres (`-0.02em` → `-0.03em`), leading resserré (1.02–1.1), `text-wrap: balance`. Métadonnées en mono `JetBrains/IBM Plex` 11–12 px.

### 3.3 Rythme des sections « une idée par écran »
- **Tokens de section** : `section-py` = **64 px mobile / 96 px desktop** (au lieu de 96/160). Sections « hero » de page : hauteur min ~88svh.
- **Cible de densité** :
  - Desktop : chaque section de contenu **≤ ~0,9 écran** (≤ ~810 px à 900 px de haut) ; total accueil **≤ ~8 écrans** (aujourd’hui 10,9).
  - Mobile : total accueil **≤ ~10 écrans** (aujourd’hui 15,6) ; visuels réduits, grilles 2 colonnes quand le contenu le permet.
- **Moyens** : réduire paddings, passer les blocs « liste de cartes » en 2 colonnes, fusionner les blocs trop aérés, réduire la taille des cartes/visuels, plafonner la hauteur des médias.
- **Révélation** : remplacer la révélation par section (qui « vide » l’écran) par une **translation+opacité brève (≈ 12 px, 200 ms) déclenchée une fois à 15 % de visibilité**, ou la supprimer hors hero ; **jamais de contenu masqué** sans JS.

### 3.4 Refonte de la 3D (décision à valider)
**Option 1 (recommandée) — Sceau Antoka 3D signifiant**
- Géométrie : **bouclier** extrudé + **Λ coche** en relief + **anneau guilloché gravé** (lignes concentriques en relief), base biseautée.
- Matériau : or métallique, `clearcoat`, éclairage studio + `ContactShadows` (drei) pour l’ancrage au sol.
- Canvas **transparent** (aucune « boîte »), `dpr [1,2]`, lazy, pause hors champ, repli 2D **identique**.
- Animation : **le sceau s’imprime** (descente + légère pression) à l’entrée, puis flottement très lent ; désactivé si mouvement réduit.

**Option 2 — Sceau 2.5D (si la 3D reste peu fiable)**
- Sceau SVG haute fidélité (bouclier + Λ + guilloché + anneau de texte) avec **profondeur CSS** (ombre interne, biseau, halo) + parallaxe légère. 100 % fiable, léger, identique partout.

> Défaut si tu ne tranches pas : **Option 1**, avec repli Option 2 automatique si WebGL indisponible.

### 3.5 Motion : un moment, pas du bruit
- Conserver **une** séquence orchestrée (hero : carte qui se remplit → sceau qui s’imprime).
- Micro-interactions **dirigées par l’action** uniquement (onglets, toggle original/modifié, filtres du dossier, ouverture FAQ).
- Supprimer les apparitions systématiques de sections.
- Respecter `prefers-reduced-motion` partout ; aucun contenu masqué sans JS.

### 3.6 Cohérence & design tokens v2
- **Un seul** composant `Section` : paddings, max-width (1240), largeur de lecture (66 ch), tons nuit/ivoire, filet or à la jonction.
- Rationner : eyebrows (moins de sections en MAJUSCULES mono), flèches → (seulement CTA primaires), libellés mono (métadonnées uniquement).
- Rayons : `paper 4`, `sm 6`, `md 10`, `lg 16`, `xl 24` — usage hiérarchisé strict.
- Ombres : `paper`, `card`, `seal` uniquement.
- Cartes : hauteur égale, hover lift + sheen réservés au pointeur fin.

### 3.7 Application aux autres pages
- Appliquer tokens + Section + densité à `/evidence-operator`, `/signe`, `/signe/verifier`, `/signe/tarifs`, `/contact`, `/confiance`, `/a-propos`, `/faq`, pages légales.
- Dossier exemple & `/verifier` : vérifier densité et lisibilité mobile (outils plein écran).

## 4. Découpage d’exécution

| Lot | Contenu | Critère d’acceptation |
|---|---|---|
| **D1 — Tokens v2 & typo** | polices (direction A/B/C), échelle réduite, tracking/leading, Section unifié | H1 ≤ 60 px (desktop) ; une seule échelle appliquée |
| **D2 — Rythme & densité** | section-py 64/96, compositions 2 colonnes, cartes/visuels réduits | accueil desktop ≤ ~8 écrans, mobile ≤ ~10 ; aucune section de contenu > 0,9 écran sur desktop |
| **D3 — Hero & 3D** | sceau Antoka 3D signifiant **ou** 2.5D, canvas transparent, repli identique, motion | 3D = sceau reconnaissable ; aucun artefact de boîte ; repli cohérent ; 60 fps ; chunk 3D ≤ 120 Ko |
| **D4 — Motion** | un moment hero + micro-interactions d’action ; retirer reveals systématiques | aucun contenu masqué sans JS ; reduced-motion OK |
| **D5 — Cohérence** | rationner eyebrows/flèches/mono, unifier rayons/ombres/largeurs | revue visuelle pass ; plus de motifs « génériques » |
| **D6 — Propagation** | appliquer aux pages produits & secondaires | mêmes tokens, mêmes patterns |
| **D7 — QA** | mesures (hauteurs/écrans), Lighthouse, axe, mobile, reduced-motion, no-JS | budgets base/09 respectés ; e2e verts |

## 5. Décisions à valider (CEO)

1. **Typographie** : direction **A (Bricolage Grotesque + Sora + IBM Plex Mono)** — recommandée — ou B / C.
2. **3D** : **Option 1** (sceau 3D signifiant) — recommandée — ou **Option 2** (sceau 2.5D fiable).
3. **Cible de compacité** : accueil desktop ≤ **8 écrans**, mobile ≤ **10** (recommandé) — ou plus compact/plus aéré.
4. **Cohérence** : OK pour rationner eyebrows mono, flèches → et libellés mono (garde-fou anti-« générique »).

## 6. Outils / skills prévus pour l’exécution
- `frontend-design`, `impeccable`, `ui-ux-pro-max` (typo/palette/guidelines), `web-design-guidelines` (audit), `apple-design` (fluidité/matériaux), `improve-animations`/`review-animations` (motion).
- **Context7** pour next/font, three/R3F/drei (ContactShadows), etc.
- **Playwright** pour re-mesurer hauteurs/écrans et captures ; **Chrome DevTools** pour perf/CLS.

## 7. Décisions validées & résultats (mise en œuvre du 10.12.2026)

**Décisions CEO**
- Typographie : direction **A** — **Bricolage Grotesque** (titres) + **Sora** (texte) + **IBM Plex Mono** (méta). ✅ appliqué.
- 3D : **sceau 2.5D fiable** (SVG + profondeur CSS). Le WebGL est retiré de l'accueil. ✅ appliqué.
- Densité : cible **≤ 9 écrans desktop / ≤ 12 mobile** (version « aérée »).

**Implémenté**
- Nouvelles polices via `next/font/google` ; échelle resserrée (H1 56 px max desktop, H2 38 px).
- `Section` unifié : `py-10` mobile / `py-20` desktop, en-tête `mb-6/12`.
- Sceau 2.5D (`AntokaSeal`) : bouclier + Λ coche + guilloché + anneau de texte, flottement lent.
- Révélations au scroll rendues **non masquantes** (translation seule, pas d'opacité 0) → plus d'« écrans vides ».
- Compactage mobile : grilles 2 colonnes (Principes, Local, annotations), fondateurs en lignes, paddings/typo resserrés.

**Résultats mesurés (Chromium)**
| Page | Desktop (écrans) | Sections > 1 écran | Mobile (écrans) |
|---|---|---|---|
| `/` | **8,4** | **0** | **12,2** |
| `/evidence-operator` | 7,6 | 0 | 12,5 |
| `/signe` | 5,8 | 0 | 10,3 |
| `/signe/verifier` | 2,8 | 0 | 3,5 |
| `/confiance` | 3,2 | 0 | 5,0 |

**Reste (prochaine passe)**
- Mobile `/evidence-operator` 12,5 (léger dépassement de 0,5 écran).
- D5 partiel : rationner eyebrows mono / flèches → / libellés mono (cohérence anti-« générique »).
- Polish fin des pages secondaires et du dossier/vérif sur mobile.

## 8. Passe 2 — moins de texte, UI plus moderne, plus d'animations (10.12.2026)

**Retours CEO pris en compte**
- **Moins de texte** : copy de l'accueil condensée (hero, constat, produits, anatomie, principes, publics, faits locaux, roadmap, FAQ, CTA) — mêmes faits/revendications, phrases plus courtes.
- **Composants plus petits** : échelle de titres encore réduite (H1 ≤ 52 px, H2 ≤ 34 px) ; `Section` `py-10/16` ; cartes `p-4/5` ; hero `min-h` 70svh ; marges resserrées.
- **UI plus moderne** : **bandeau de preuves animé** (`ProofMarquee`, marquee CSS pur), sceau 2.5D nettoyé (halo retiré → plus de « couture » rectangulaire), header en verre, pastilles de statut.
- **Plus d'animations** : marquee (scroll infini, pause au survol), entrée en cascade des lignes du dossier, flottement + rotation lente du guilloché, survol cartes (lift + légère rotation), sheen des boutons, transition des onglets, barre de progression.

**Résultats mesurés (Chromium, après passe 2)**
| Page | Desktop (écrans) | Mobile (écrans) |
|---|---|---|
| `/` | **7,5** | **10,8** |
| `/evidence-operator` | 7,2 | 12,4 |
| `/signe` | 5,4 | 10,2 |

**Reste**
- `/evidence-operator` mobile 12,4 (léger dépassement) + condensation des textes des pages produits/secondaires.
- D5 (rationner eyebrows/flèches/mono) et tests lecteur d'écran.
