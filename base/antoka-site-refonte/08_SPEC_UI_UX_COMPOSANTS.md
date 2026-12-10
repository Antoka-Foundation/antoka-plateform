# 08 — Spécification UI / UX et composants

## 1. Principes d'expérience

1. **Montrer le livrable, pas le concept.** Chaque page produit affiche, au-dessus de la ligne de flottaison, une maquette fidèle de ce que le client reçoit (dossier, écran de signature, résultat de vérification).
2. **Une seule action principale par écran.** Un bouton primaire or par section, au plus.
3. **Lisible en 10 secondes, convaincant en 2 minutes.** Titres porteurs de sens (lus seuls, ils racontent l'histoire), détails en dessous.
4. **Honnêteté visible.** Bandeaux « données fictives », mentions d'état (« accès anticipé »), limites dites : ce sont des éléments de design à part entière, pas des notes de bas de page cachées.
5. **Réseau lent = cas nominal.** Le texte s'affiche avant tout visuel ; aucun contenu essentiel ne dépend de JavaScript (sauf outils interactifs, qui ont un repli statique).

## 2. Points de rupture
| Nom | Largeur | Notes |
|---|---|---|
| `xs` | 0–479 | Référence de conception : **360 px** et **390 px** |
| `sm` | 480–767 | |
| `md` | 768–1023 | Tablette ; navigation mobile conservée |
| `lg` | 1024–1279 | Navigation bureau |
| `xl` | 1280–1535 | Référence bureau : **1440 px** |
| `2xl` | ≥ 1536 | Conteneur plafonné à 1240 px, fonds pleine largeur |

## 3. Rythme des surfaces par page
| Page | Séquence des fonds (N = nuit, N9 = nuit-950, I = ivoire) |
|---|---|
| Accueil | N (hero) → N9 (constat) → N (produits) → I (anatomie) → I (principes) → N (pour qui) → N9 (local) → I (statut) → N (fondateurs) → N (FAQ) → N (CTA) → N9 (pied) |
| Evidence Operator | N → N9 → I → I → N → N → I → I → N → N → N9 |
| Signe | N → N9 → I → I → N → N → I → N → N → N9 |
Transition nuit → ivoire : **bord net** (pas de dégradé), avec un filet or 1 px à 30 % d'opacité à la jonction. L'effet « papier posé sur la nuit » vient de ce contraste franc.

## 4. Composants globaux

### 4.1 `SiteHeader`
- Hauteur 72 px (bureau), 64 px (mobile). Logo lockup horizontal (bouclier 28 px + mot-symbole).
- États : `transparent` (au-dessus du hero) → `solid` (après 24 px : fond `navy-900/85`, `backdrop-blur(12px)`, filet bas `gold-500/14`). Transition 280 ms.
- Méga-menus : ouverture au survol (délai 120 ms) **et** au clic/Entrée ; fermeture `Échap`, clic extérieur, perte de focus. Rôle `navigation` + boutons `aria-expanded`. Panneau 560 px, 2 colonnes : liens (titre + description 1 ligne) à gauche, carte CTA à droite (fond `navy-850`, mini-visuel).
- Lien actif : soulignement or 2 px sous le libellé.
- Lien d'évitement « Aller au contenu » visible au focus (premier élément focusable).

### 4.2 `MobileNav`
- Feuille plein écran depuis la droite, fond `navy-950`, entrée 280 ms. Focus piégé, retour du focus sur le bouton à la fermeture, `inert` sur le reste de la page.
- Sections Evidence / Signe dépliables (accordéon), liens 18 px, zones tactiles ≥ 48 px. CTA primaire + secondaire collés en bas avec `padding-bottom: env(safe-area-inset-bottom)`.

### 4.3 `StickyActionBar` (mobile, pages produit)
- Apparaît après 60 % du hero (IntersectionObserver), disparaît quand un CTA de section ou le formulaire est visible. Hauteur 64 px + safe area, fond `navy-950/95`, bouton pleine largeur.

### 4.4 `SiteFooter` — voir 02 §2.3. Fond `navy-950`, logo vertical 64 px, colonnes en accordéon sous 768 px.

### 4.5 `Section`
Props : `tone: 'night' | 'night-deep' | 'paper'`, `eyebrow?`, `title`, `lead?`, `align: 'left' | 'center'`, `id?`. Gère espacements, couleurs de texte selon le ton, apparition au défilement. Titres : `h2` ; l'accent italique or est encodé dans le contenu par `*mot*` et rendu par le composant `RichTitle`.

### 4.6 `RichTitle`
Convertit `*texte*` en `<em class="font-display italic text-gold-500 (ou gold-700 sur papier)">`. Aucune autre syntaxe. Empêche les veuves (dernier mot insécable via `text-wrap: balance`).

### 4.7 `Button` / `LinkButton`
Variantes `primary | secondary | link`, tailles `md (44) | lg (52)`, prop `tone` (auto selon section), icône de fin facultative (flèche qui glisse de 3 px au survol, 150 ms). Toujours `<a>` pour une navigation, `<button>` pour une action.

### 4.8 `StatusPill`
Props : `status: 'verified' | 'partial' | 'unverifiable' | 'contradictory' | 'revoked' | 'notfound'`, `tone`. Icône SVG sur mesure + libellé ; `aria-label` complet (« Statut : vérifié »).

### 4.9 `PaperCard`
Surface document (03 §8). Props : `reference?`, `ledger?: boolean`, `tilt?: number`, `watermark?: 'EXEMPLE'`. Le filigrane « EXEMPLE — DONNÉES FICTIVES » est diagonal, Geist Mono 600, `navy-900/5`, répété.

### 4.10 `Seal`
SVG du sceau Antoka : cercle guilloché (48 ellipses), anneau de texte « ANTOKA · SCELLÉ · ANTOKA · SCELLÉ » en `textPath`, bouclier coché au centre. Props : `size`, `animate: 'none' | 'stamp'`. Animation `stamp` : échelle 1.25 → 1 avec `ease-seal` + opacité 0 → 1 + anneau qui trace son contour (`stroke-dashoffset`) en 1 200 ms ; une onde or (box-shadow) se diffuse une fois.

### 4.11 `GuillochePattern`, `LedgerPattern`, `NoiseLayer` — SVG/CSS purs, `aria-hidden`, `pointer-events: none`.

## 5. Composants de section (accueil et produits)

### 5.1 `HeroEvidenceComposite` (accueil)
- **Bureau** : grille 12 col. ; texte col. 1-6, visuel col. 7-12. **Mobile** : texte puis visuel réduit (échelle 0,9), sans téléphone superposé (le téléphone passe sous le dossier, décalé).
- **Séquence** (une fois, après chargement des polices, déclenchée par `requestIdleCallback` ou 400 ms) :
  1. La carte dossier apparaît (opacité + Y 12 px, 600 ms).
  2. Trois lignes s'écrivent l'une après l'autre (intervalle 500 ms) : libellé → pastille de statut (fondu + légère échelle) → métadonnées mono qui se tapent (effet machine à écrire 18 ms/caractère, **max 40 caractères**, sinon fondu).
     - `Existence juridique · ✓ Vérifié · Source : statuts + registre · 14.11.2026`
     - `Bénéficiaire effectif · ◐ Partiel · Pièce officielle en attente`
     - `Gérant · ⇄ Contradictoire · 2 sources divergentes`
  3. Le téléphone Signe glisse depuis le bas (Y 24 px), puis le `Seal` s'imprime.
- Pas de boucle. Bouton invisible ; aucune interaction requise. Mouvement réduit : état final directement.
- Le visuel est en `aria-hidden="true"` avec un texte alternatif résumé dans un `<p class="sr-only">`.

### 5.2 `ProductDuo`
- Deux cartes `radius-xl`, fond `navy-850`, bordure `navy-700`, hauteur égale. Au survol (pointeur fin uniquement) : bordure `gold-500/40`, élévation, mini-visuel qui s'anime (lignes qui s'allument / sceau qui pulse une fois).
- Toute la carte est cliquable (lien principal étendu via `::after`), les liens secondaires restent focusables séparément.
- Sur mobile : empilées, Evidence d'abord.

### 5.3 `EvidenceAnatomy`
- **Bureau** : ligne de dossier agrandie (`PaperCard`, largeur 7 col.) au centre ; 6 annotations réparties dans les marges gauche/droite, reliées par des filets SVG coudés (`stroke gold-700`, 1 px). Survol/focus d'une zone de la ligne → l'annotation correspondante passe à pleine opacité, les autres à 40 %. Ordre de tabulation : ① → ⑥.
- **Mobile** : la ligne en haut, puis les 6 annotations en liste numérotée ; toucher une annotation surligne la zone correspondante de la ligne.
- Au chargement dans la vue : les filets se tracent (stroke-dashoffset, 800 ms, décalage 80 ms).

### 5.4 `PrinciplesGrid` — cartes papier numérotées en Fraunces (I, II, III, IV, V), filet or en tête de carte.

### 5.5 `AudienceTabs`
- Onglets accessibles (`role="tablist"`, flèches gauche/droite, `Home`/`End`). Indicateur or qui glisse sous l'onglet actif (280 ms). Panneau : texte à gauche, pastille produit + bouton à droite.
- Mobile : accordéon (un seul ouvert à la fois), premier ouvert par défaut.

### 5.6 `LocalFacts` — 4 colonnes, contour SVG de Madagascar au trait or (dessin original simplifié, ~30 points) en fond à droite, opacité 10 %.

### 5.7 `PublicRoadmap`
Frise : ligne `navy-700`, segment parcouru en or jusqu'au jalon courant (calculé depuis la date du jour et `roadmap.ts`). Jalon courant : point or + halo (animation `pulse` 2,4 s, 3 itérations puis statique). Chaque jalon : période en mono, titre, texte.

### 5.8 `FounderStrip` — 3 cartes ; portrait 1:1 traité en duotone CSS (`filter` + `mix-blend-mode`, ou images pré-traitées). Repli : monogramme initiales Fraunces sur cercle `navy-800` cerclé or.

### 5.9 `FaqAccordion`
`<details>/<summary>` natifs stylés (fonctionnent sans JS), icône « + » qui pivote en « × ». Données structurées `FAQPage` générées depuis le même contenu.

### 5.10 `CtaFinal` — fond nuit, `Seal` géant (480 px) en filigrane 6 % centré derrière le titre, rotation lente (120 s/tour) **désactivée** si mouvement réduit ou batterie faible (`navigator.getBattery` non requis : se limiter à `prefers-reduced-motion`).

### 5.11 `DossierCoverMock` (Evidence)
Couverture de dossier en `PaperCard` avec `ledger`. Inclinaison `rotateX(8deg) rotateZ(-4deg)` → 0 au défilement (scroll-linked via `motion` `useScroll`, plage 0-40 % du hero). Sous 768 px : pas d'inclinaison.

### 5.12 `FamilyGrid` — 3×3 (bureau), 2 col. (tablette), 1 col. (mobile). Numéros en Fraunces or `display-sm`. Survol : la question passe de `ink-600` à `ink-900`.

### 5.13 `StatusLegend` — 4 cartes ; la pastille du statut est grande (40 px) ; l'exemple est présenté comme une mini-ligne de dossier en mono.

### 5.14 `ProcessTimeline`
Ligne verticale à gauche (mobile) / centrée alternée (bureau ≥ 1024). Remplissage or lié au défilement. Chaque étape : numéro dans un cercle (contour or → plein or quand atteint), titre, texte.

### 5.15 `ComparisonTable`
`<table>` sémantique avec `<caption>` (visuellement masquée). Colonne Antoka surlignée (fond `gold-500/6`, bordure or, en-tête avec bouclier). Mobile : colonne des critères figée + défilement horizontal **ou** transformation en 3 cartes (préférer les cartes sous 640 px).

### 5.16 `OfferCards` — carte « Standard » surélevée, étiquette « Le plus demandé » ❌ **interdite** (aucune donnée) → utiliser « Recommandé pour la plupart des vérifications ».

### 5.17 `SignePhoneDemo`
- Cadre de téléphone en CSS (pas d'image), 280×580 px (bureau), 220×456 (mobile). Écrans = composants React.
- Boucle de 5 étapes, 2,4 s par étape, transition latérale 280 ms. **Bouton pause/lecture** visible en bas à droite du visuel (`aria-label` dynamique). La boucle s'arrête quand le visuel sort de la vue ou que l'onglet est masqué (`visibilitychange`).
- L'étape « code SMS » montre une notification SMS stylisée qui glisse du haut : « ANTOKA : votre code pour signer "Contrat de prestation" est 482 913 » (données fictives).

### 5.18 `SigneTriptych`
Trois colonnes avec mini-maquettes : Signer (curseur de signature + code), Sceller (PDF qui reçoit le sceau), Vérifier (QR code + coche). Mini-animation au survol/au focus de la colonne, statique sinon.

### 5.19 `StepRail` — 4 étapes horizontales (bureau) avec connecteurs Λ, verticales sur mobile.

### 5.20 `VerificationPreview` (Signe · Vérifier) — deux panneaux côte à côte (diplôme `PaperCard` / écran de résultat), interrupteur « Document original / Document modifié » (`role="switch"`). Le passage à « modifié » : le diplôme montre une note modifiée surlignée, le résultat passe au rouge avec une transition de 280 ms.

### 5.21 `PricingSummary` / `PricingTable` — visible seulement si `showSignePrices`. Montants en `Geist` 600 tabulaires (`font-variant-numeric: tabular-nums`), séparateur de milliers espace fine insécable (`Intl.NumberFormat('fr-FR')`), suffixe « MGA ».

## 6. Composants interactifs

### 6.1 `SampleDossierExplorer` (`/evidence-operator/dossier-exemple`)
- Architecture : état local (attribut sélectionné, filtres) synchronisé avec l'URL (`?attr=rep-legal&statut=partial`) pour partager un lien précis pendant un rendez-vous.
- Clavier : `↑/↓` naviguent entre les lignes, `Entrée` ouvre le détail, `Échap` le ferme, `/` focalise la recherche.
- Le panneau de détail affiche un **aperçu flou** de la pièce (image générée de document fictif) avec étiquette « Pièce illustrative ».
- Repli sans JS : le dossier complet est rendu côté serveur sous forme de tableau lisible (Server Component), l'interactivité s'ajoute par-dessus.

### 6.2 `VerifyPortal` (`/verifier`)
- Onglets « Saisir le code » / « Déposer le fichier ».
- Saisie du code : masque `XXXX-XXXX` (majuscules auto, tiret inséré), validation de format côté client, puis navigation vers `/v/[code]`.
- Dépôt : `<input type="file" accept="application/pdf">` + glisser-déposer ; calcul SHA-256 via `crypto.subtle.digest` dans un Web Worker pour les fichiers > 5 Mo ; barre de progression ; résultat affiché dans la même page avec `VerificationResult`.

### 6.3 `VerificationResult`
- En-tête coloré selon l'état (icône 48 px + titre), liste de détails en `<dl>`, empreinte en mono tronquée (`3f9a…c21b`) avec bouton « copier ».
- Annonce `aria-live="polite"` du résultat. Aucune animation sauf apparition 200 ms.

### 6.4 `ContactForm`
- Sélecteur d'intention = `radiogroup` stylé en cartes (5 options avec icône) ; préselection depuis `?intent=`.
- Champs conditionnels apparaissent avec un fondu en hauteur (`grid-template-rows: 0fr → 1fr`).
- Validation : à la perte de focus puis à la soumission ; message d'erreur relié par `aria-describedby` ; focus sur le premier champ en erreur ; résumé d'erreurs en haut si plus de 2 erreurs.
- Soumission via Server Action (09 §8), bouton désactivé + indicateur pendant l'envoi ; amélioration progressive : le formulaire fonctionne sans JS (POST classique).

## 7. Accessibilité (WCAG 2.2 AA — critères d'acceptation)
- Contrastes : uniquement les paires validées en 03 §2.4.
- Focus visible partout (anneau 2 px + décalage 3 px), jamais `outline: none` sans remplacement. Cibles ≥ 24×24 px (2.5.8), ≥ 44 px pour les actions principales.
- Hiérarchie de titres stricte (un seul `h1` par page). Landmarks : `header`, `nav`, `main`, `footer`.
- Toute animation > 5 s est pausable (2.2.2). `prefers-reduced-motion` respecté.
- Les statuts ne reposent jamais sur la couleur seule (icône + texte).
- `lang="fr"` sur `<html>` ; passages en malgache balisés `lang="mg"`.
- Formulaires : libellés visibles, `autocomplete` (`name`, `organization`, `email`, `tel`, `organization-title`), erreurs textuelles.
- Tests : axe-core sans violation sérieuse ; navigation clavier complète de chaque page ; lecteur d'écran (NVDA + VoiceOver) sur accueil, dossier exemple, contact, `/v/[code]`.

## 8. Micro-copie et conventions typographiques
- Français : espace insécable avant `: ; ! ?` et à l'intérieur des « guillemets » (utiliser ` ` ou `&nbsp;`). Le composant `Text` applique automatiquement ces règles (fonction `frTypo()`).
- Dates : `14.11.2026` dans les métadonnées mono ; `14 novembre 2026` dans le texte courant.
- Montants : `35 000 MGA` (espace fine insécable).
- Sigles toujours expliqués à la première occurrence par page (LBC/FT, CMIL, MGA).
