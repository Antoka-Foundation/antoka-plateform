# 03 — Design system « Sceau & Registre »

## 1. Direction artistique

**Concept : Sceau & Registre.** Antoka vend de la preuve. Le site emprunte le langage visuel des objets qui ont toujours porté la preuve — le **registre** (lignes, colonnes, annotations en marge, références), le **sceau** (or, cercle, empreinte), l'**impression de sécurité** (guillochis fins des billets et des diplômes) — et le traduit en interface numérique sobre et moderne.

| Principe | Traduction visuelle |
|---|---|
| **Nuit et or** (couleurs conservées) | Fond bleu nuit profond pour la marque ; l'or est **rare** : sceaux, filets, états actifs, un mot-clé par titre. Jamais de grands aplats dorés. |
| **Le papier de la preuve** | Les documents, dossiers et extraits sont présentés sur des surfaces « ivoire » (papier), qui flottent sur le bleu nuit. Le contraste nuit/papier = marque/preuve. |
| **La marge annotée** | Les métadonnées de preuve (source, date, règle, réviseur) sont écrites en police monospace, petite, en marge — comme les annotations d'un registre. |
| **Le Λ et le ✓** | Le monogramme du logo fournit deux motifs : le chevron Λ (pointe vers le haut = progression, utilisé comme puce et séparateur) et la coche (validation, utilisée pour les statuts « Vérifié » et « Scellé »). |
| **Guillochis** | Motifs de lignes fines concentriques (SVG, opacité 4-8 %) en arrière-plan des héros et autour des sceaux. Évoque la sécurité imprimée, jamais décoratif-kitsch. |
| **Calme** | Beaucoup d'espace, grille stricte, animations lentes et signifiantes (une preuve se pose, un sceau s'imprime). Rien ne clignote. |

**À éviter absolument** : esthétique « crypto » (néons, dégradés violets, réseaux de nœuds, cubes 3D), cadenas et boucliers en 3D, photos de banque d'images de poignées de main, globes terrestres, cartes de l'Afrique en points lumineux, faux tableaux de bord saturés de graphiques.

## 2. Couleurs

### 2.1 Palette de marque (issue du logo)
Valeurs échantillonnées sur le logo fourni (`logo-antoka.jpg`) : fond `#000D20 → #011027`, or moyen `#E4B351`, or clair `#F8D068`, or profond `#E0A038`.

| Token | Hex | Usage |
|---|---|---|
| `navy-950` | `#050B18` | Fond le plus profond (pied de page, bas de hero) |
| `navy-900` | `#0A1428` | **Fond de marque principal** |
| `navy-850` | `#0E1A33` | Cartes sur fond sombre |
| `navy-800` | `#111E38` | Cartes surélevées, champs sombres |
| `navy-700` | `#1A2A4A` | Bordures sur sombre, séparateurs |
| `navy-600` | `#2A3B5E` | Bordures actives sombres |
| `gold-300` | `#F8D99A` | Reflet, survol de texte or |
| `gold-400` | `#F2CF7A` | Or clair (texte or de petite taille sur nuit) |
| `gold-500` | `#E4B351` | **Or de marque** (logo, filets, sceaux, boutons primaires) |
| `gold-600` | `#D19A35` | Or appuyé (bouton survolé) |
| `gold-700` | `#8A6414` | Or lisible sur fond clair (texte, liens) |
| `gold-800` | `#6B4C0E` | Or sur ivoire pour très petits textes |

### 2.2 Neutres
| Token | Hex | Usage |
|---|---|---|
| `ivory-50` | `#FBF8F2` | Surface « papier » la plus claire |
| `ivory-100` | `#F6F1E7` | **Sections claires**, fond des documents |
| `ivory-200` | `#ECE4D3` | Bordures sur papier, lignes de registre |
| `ink-900` | `#0A1428` | Texte principal sur clair (= navy-900) |
| `ink-600` | `#5B6780` | Texte secondaire sur clair |
| `mist-100` | `#E7ECF4` | Texte principal sur sombre |
| `mist-300` | `#C9D1DE` | Texte courant sur sombre |
| `mist-400` | `#A8B3C7` | Texte secondaire sur sombre |
| `mist-500` | `#94A0B8` | Légendes, métadonnées sur sombre |

### 2.3 Couleurs fonctionnelles — statuts de preuve
Les quatre statuts d'Evidence Operator et les états de vérification Signe ont des couleurs **fonctionnelles** sourdes, toujours accompagnées d'une icône et d'un libellé (jamais la couleur seule).

| Statut | Sur sombre | Sur clair | Icône |
|---|---|---|---|
| **Vérifié** / Document intègre | `#4FBF87` | `#1F7A4D` | coche dans un cercle |
| **Partiel** | `#E8A33D` | `#8F5A0B` | demi-cercle |
| **Non vérifiable** | `#94A0B8` | `#5B6780` | cercle pointillé |
| **Contradictoire** / Document modifié ou révoqué | `#E26D5A` | `#B3402E` | deux flèches opposées / croix |

> ⚠️ Le « Partiel » ambre ne doit jamais être confondu avec l'or de marque : il est plus orangé, toujours dans une pastille avec icône.

### 2.4 Contrastes vérifiés (WCAG 2.2)
| Paire | Ratio | Verdict |
|---|---|---|
| `gold-500` sur `navy-900` | 9,5 : 1 | AAA |
| `ivory-100` sur `navy-900` | 16,3 : 1 | AAA |
| `mist-400` sur `navy-900` | 8,7 : 1 | AAA |
| `mist-500` sur `navy-900` | 7,0 : 1 | AAA |
| `navy-900` sur `gold-500` (texte de bouton) | 9,5 : 1 | AAA |
| `gold-700` sur `ivory-100` | 4,8 : 1 | AA (texte normal) |
| `ink-600` sur `ivory-100` | 5,1 : 1 | AA |
| `#1F7A4D` sur `ivory-100` | 4,7 : 1 | AA |
| `#B3402E` sur `ivory-100` | 5,1 : 1 | AA |
| `#E26D5A` sur `navy-900` | 5,7 : 1 | AA |

❌ **Interdit** : `gold-500` en texte sur fond ivoire (ratio < 2) — utiliser `gold-700`.

### 2.5 Répartition
Environ **55 % nuit**, **35 % ivoire**, **≤ 5 % or**, le reste en neutres. L'or est un signal : s'il est partout, il ne signale plus rien.

## 3. Typographie

| Rôle | Police | Graisses | Chargement |
|---|---|---|---|
| **Titres (display)** | **Fraunces** (variable, axes `opsz`, `wght`, `SOFT` fixé à 0, `WONK` 0) | 400, 500, 600 | `next/font/google`, sous-ensemble `latin` + `latin-ext` |
| **Texte et interface** | **Geist Sans** (variable) | 400, 500, 600 | `next/font` (paquet `geist`) |
| **Métadonnées de preuve, codes, références** | **Geist Mono** | 400, 500 | `next/font` (paquet `geist`) |

Justification : un serif éditorial à fort contraste (Fraunces, opsz élevé) donne l'autorité d'un document juridique ou d'un journal de référence ; Geist apporte une interface nette et contemporaine ; la mono matérialise « la marge annotée » du registre. Le mot-symbole du logo reste en **SVG** : ne jamais tenter de le recomposer avec une police.

### 3.1 Échelle (fluide, `clamp`)
| Token | Taille mobile → bureau | Interlignage | Police / graisse | Usage |
|---|---|---|---|---|
| `display-xl` | 44 → 88 px | 1.02 | Fraunces 500, `letter-spacing: -0.02em` | H1 de l'accueil |
| `display-lg` | 38 → 64 px | 1.05 | Fraunces 500, -0.02em | H1 des pages produit |
| `display-md` | 30 → 46 px | 1.1 | Fraunces 500, -0.015em | H2 de section |
| `display-sm` | 24 → 32 px | 1.15 | Fraunces 500 | H3, titres de carte majeure |
| `title` | 19 → 22 px | 1.3 | Geist 600 | Titres de carte |
| `body-lg` | 18 → 20 px | 1.6 | Geist 400 | Chapeaux |
| `body` | 16 → 17 px | 1.65 | Geist 400 | Texte courant (jamais < 16 px sur mobile) |
| `body-sm` | 14 → 15 px | 1.55 | Geist 400 | Légendes |
| `eyebrow` | 12 → 13 px | 1.2 | Geist Mono 500, MAJUSCULES, `letter-spacing: 0.14em` | Surtitres de section |
| `meta` | 12 → 13 px | 1.5 | Geist Mono 400 | Source, date, règle, référence |

**Règle d'accent** : dans un titre display, **un seul** mot ou groupe de mots peut passer en *Fraunces italique* couleur `gold-500` (sur sombre) ou `gold-700` (sur clair). Ex. : « La preuve que l'on peut *expliquer*. »

## 4. Espacements, grille, rayons

- **Base 4 px.** Échelle : 4, 8, 12, 16, 24, 32, 48, 64, 96, 128, 160.
- **Rythme vertical des sections** : `py-24` mobile (96 px) → `py-40` bureau (160 px). Hero : hauteur min `min(92svh, 920px)`.
- **Conteneur** : `max-width: 1240px`, marges latérales 20 px (mobile), 32 px (tablette), 48 px (bureau). Conteneur de lecture : 68 caractères max.
- **Grille** : 4 colonnes (mobile), 8 (tablette), 12 (bureau), gouttière 24 px.
- **Rayons** : `radius-sm` 6 px (pastilles, champs), `radius-md` 10 px (boutons), `radius-lg` 16 px (cartes), `radius-xl` 24 px (cartes héros, maquettes). Les « documents » ivoire ont un rayon de **4 px** (papier) — volontairement plus vif que les cartes d'interface.

## 5. Élévation, bordures, textures

| Token | Valeur | Usage |
|---|---|---|
| `border-hairline-dark` | `1px solid rgb(228 179 81 / 0.14)` | Filet or discret sur sombre |
| `border-dark` | `1px solid #1A2A4A` | Bordure standard sur sombre |
| `border-paper` | `1px solid #ECE4D3` | Lignes de registre sur ivoire |
| `shadow-paper` | `0 1px 0 rgb(10 20 40 / .04), 0 12px 32px -12px rgb(5 11 24 / .45), 0 40px 80px -40px rgb(5 11 24 / .6)` | Document ivoire posé sur fond nuit |
| `shadow-card` | `0 1px 0 rgb(255 255 255 / .03) inset, 0 20px 40px -24px rgb(0 0 0 / .6)` | Carte sombre |
| `glow-seal` | `0 0 0 1px rgb(228 179 81 / .35), 0 0 32px rgb(228 179 81 / .18)` | Sceau actif, focus d'élément vedette |

**Textures (SVG en ligne, jamais d'images lourdes)** :
- `pattern-guilloche` : rosace de 48 ellipses concentriques décalées, trait 0,5 px or, opacité 6 % ; placée en haut à droite des héros, masquée en dégradé radial.
- `pattern-ledger` : lignes horizontales tous les 32 px, `ivory-200`, sur les surfaces papier ; une marge verticale à 56 px du bord gauche (filet `gold-700` à 30 %).
- `noise` : grain très léger (PNG 128×128 en mosaïque, 2 % d'opacité, < 6 Ko) sur les fonds nuit pour éviter l'effet « aplat numérique ».

## 6. Iconographie
- Bibliothèque : **Lucide** (trait 1,5 px), taille 20/24 px. Couleur `mist-400` sur sombre, `ink-600` sur clair ; or seulement pour l'état actif.
- Icônes **sur-mesure** à dessiner en SVG (lot L2) : sceau Antoka (cercle guilloché + Λ coché), 4 icônes de statut, « pièce sourcée » (document + trombone + coche), « quatre yeux » (deux cercles qui se chevauchent + coche), téléphone avec code SMS, QR code stylisé, « hébergé à Madagascar » (contour de l'île au trait — **dessin original simple**, pas de carte importée).
- **Pas de photos d'illustration génériques.** Les visuels sont des **maquettes d'interface et de documents** (composants React, pas des captures PNG) et, en page À propos, des portraits réels des associés (fournis par l'équipe, traités en duotone nuit/or).

## 7. Mouvement

| Token | Valeur | Usage |
|---|---|---|
| `ease-out-quart` | `cubic-bezier(0.25, 1, 0.5, 1)` | Apparitions |
| `ease-in-out-cubic` | `cubic-bezier(0.65, 0, 0.35, 1)` | Transitions d'état |
| `ease-seal` | `cubic-bezier(0.34, 1.56, 0.64, 1)` | Impression du sceau (léger rebond) |
| `dur-fast` | 150 ms | Survols |
| `dur-base` | 280 ms | États, onglets |
| `dur-slow` | 600 ms | Apparitions de section |
| `dur-ritual` | 1200 ms | Séquences signature (« la preuve se pose », « le sceau s'imprime ») |

**Règles** :
1. Apparition de section : translation Y 16 px + opacité, déclenchée une fois à 20 % de visibilité, décalage de 60 ms entre enfants, max 6 enfants animés.
2. Trois **séquences rituelles** seulement sur tout le site : (a) le dossier du hero qui se remplit, (b) le sceau qui s'imprime dans la démo Signe, (c) le résultat de vérification. Tout le reste est discret.
3. `prefers-reduced-motion: reduce` → toutes les animations deviennent des fondus de 120 ms ou un état final statique. Les boucles automatiques s'arrêtent.
4. Aucune animation ne bloque la lecture ni ne retarde l'apparition d'un texte au-delà de 300 ms après le chargement.

## 8. Composants de base (style)

### Boutons
| Variante | Sur sombre | Sur clair |
|---|---|---|
| **Primaire** | fond `gold-500`, texte `navy-900` 600, survol `gold-600` + flèche qui avance de 3 px | fond `navy-900`, texte `ivory-50`, survol `navy-800` |
| **Secondaire** | bordure `gold-500/40`, texte `gold-400`, survol fond `gold-500/8` | bordure `navy-900/20`, texte `navy-900`, survol fond `navy-900/4` |
| **Lien** | `gold-400` souligné au survol (soulignement 1 px décalé de 4 px) | `gold-700` |
Hauteurs : 44 px (défaut), 52 px (héros). Rayon `radius-md`. Focus : anneau 2 px `gold-400` + décalage 3 px (sur sombre), `navy-900` (sur clair).

### Pastille de statut (`StatusPill`)
Hauteur 24 px, rayon `radius-sm`, fond = couleur du statut à 12 %, bordure à 30 %, icône 14 px + libellé Geist 500 13 px.

### Carte document (`PaperCard`)
Fond `ivory-50`, texte `ink-900`, rayon 4 px, `shadow-paper`, motif `pattern-ledger` facultatif, coin supérieur droit : référence en `meta` (ex. `DOS-EX-0001`).

### Champs de formulaire
Hauteur 48 px, rayon `radius-sm`. Sur clair : fond blanc, bordure `ivory-200`, focus bordure `navy-900` + anneau `gold-500/40`. Libellé toujours visible au-dessus (pas de libellé flottant). Erreur : texte `#B3402E` + icône, message explicite.

## 9. Fichier de tokens — Tailwind CSS v4 (`src/styles/tokens.css`)

```css
@import "tailwindcss";

@theme {
  /* Couleurs de marque */
  --color-navy-950: #050B18;
  --color-navy-900: #0A1428;
  --color-navy-850: #0E1A33;
  --color-navy-800: #111E38;
  --color-navy-700: #1A2A4A;
  --color-navy-600: #2A3B5E;
  --color-gold-300: #F8D99A;
  --color-gold-400: #F2CF7A;
  --color-gold-500: #E4B351;
  --color-gold-600: #D19A35;
  --color-gold-700: #8A6414;
  --color-gold-800: #6B4C0E;
  /* Neutres */
  --color-ivory-50: #FBF8F2;
  --color-ivory-100: #F6F1E7;
  --color-ivory-200: #ECE4D3;
  --color-ink-900: #0A1428;
  --color-ink-600: #5B6780;
  --color-mist-100: #E7ECF4;
  --color-mist-300: #C9D1DE;
  --color-mist-400: #A8B3C7;
  --color-mist-500: #94A0B8;
  /* Statuts */
  --color-verified-dark: #4FBF87;  --color-verified-light: #1F7A4D;
  --color-partial-dark: #E8A33D;   --color-partial-light: #8F5A0B;
  --color-unverifiable-dark: #94A0B8; --color-unverifiable-light: #5B6780;
  --color-contradictory-dark: #E26D5A; --color-contradictory-light: #B3402E;

  /* Polices (variables injectées par next/font) */
  --font-display: var(--font-fraunces), ui-serif, Georgia, serif;
  --font-sans: var(--font-geist-sans), ui-sans-serif, system-ui, sans-serif;
  --font-mono: var(--font-geist-mono), ui-monospace, "SFMono-Regular", monospace;

  /* Échelle fluide */
  --text-display-xl: clamp(2.75rem, 1.6rem + 4.6vw, 5.5rem);
  --text-display-lg: clamp(2.375rem, 1.6rem + 3vw, 4rem);
  --text-display-md: clamp(1.875rem, 1.4rem + 1.9vw, 2.875rem);
  --text-display-sm: clamp(1.5rem, 1.3rem + 0.8vw, 2rem);
  --text-body-lg: clamp(1.125rem, 1.08rem + 0.25vw, 1.25rem);

  /* Rayons */
  --radius-paper: 4px;
  --radius-sm: 6px;
  --radius-md: 10px;
  --radius-lg: 16px;
  --radius-xl: 24px;

  /* Ombres */
  --shadow-paper: 0 1px 0 rgb(10 20 40 / .04), 0 12px 32px -12px rgb(5 11 24 / .45), 0 40px 80px -40px rgb(5 11 24 / .6);
  --shadow-card: inset 0 1px 0 rgb(255 255 255 / .03), 0 20px 40px -24px rgb(0 0 0 / .6);
  --shadow-seal: 0 0 0 1px rgb(228 179 81 / .35), 0 0 32px rgb(228 179 81 / .18);

  /* Mouvement */
  --ease-out-quart: cubic-bezier(0.25, 1, 0.5, 1);
  --ease-in-out-cubic: cubic-bezier(0.65, 0, 0.35, 1);
  --ease-seal: cubic-bezier(0.34, 1.56, 0.64, 1);
}

:root { color-scheme: dark; }
html { background: var(--color-navy-900); color: var(--color-mist-300); }
::selection { background: rgb(228 179 81 / .3); color: var(--color-ivory-50); }

@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after { animation-duration: 1ms !important; animation-iteration-count: 1 !important; transition-duration: 120ms !important; scroll-behavior: auto !important; }
}
```

## 10. Logo — règles d'usage
- Fichiers attendus dans `public/brand/` : `antoka-mark.svg` (bouclier seul), `antoka-wordmark.svg` (ΛNTOKΛ seul), `antoka-lockup-horizontal.svg` (bouclier + mot-symbole côte à côte, pour l'en-tête), `antoka-lockup-vertical.svg` (comme le logo fourni, sans le cercle), `antoka-badge.png` (logo rond fourni, réseaux sociaux uniquement).
- ⛳ **DÉCISION OUVERTE** : seul le logo rond en JPG a été fourni. Si le dépôt ne contient pas de SVG, l'agent UI **vectorise** le bouclier et le mot-symbole (tracé fidèle, couleur unique `#E4B351`) et soumet le SVG au CEO avant intégration. Ne pas utiliser le JPG rond dans l'en-tête.
- Zone de protection : hauteur du Λ autour du logo. Taille minimale : bouclier 24 px, lockup horizontal 112 px de large.
- Sur fond ivoire : logo en `navy-900` (monochrome) ou `gold-700`. Jamais d'or clair sur ivoire.
- Le cercle doré et le fond rond du logo fourni ne sont **pas** utilisés sur le site (réservés à l'avatar des réseaux sociaux).
- Favicon : bouclier seul, or sur nuit, en `favicon.ico` 32 px + `icon.svg` + `apple-icon.png` 180 px.
