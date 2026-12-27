<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# Antoka — Refonte v2 · Orchestration des agents

> **Rôle de ce fichier** : point d'entrée unique pour tout agent qui touche à ce dépôt. Lisez-le **en entier** avant la moindre ligne de code. Il renvoie vers le corpus de refonte (`base/`) et vers la couche d'orchestration (`docs/`).

## 1. Le projet en une phrase

Refonte **totale** du site `www.antoka.mg` (Next.js 16 / React 19 / Tailwind 4). On passe d'une « plateforme de confiance » abstraite (ancien produit KYC) à **deux produits concrets, honnêtes et vérifiables** :

- **Antoka Evidence Operator** — dossier de preuve sur les entreprises malgaches (B2B, vente consultative).
- **Antoka Signe** — signer · sceller · vérifier (SaaS, « accès anticipé »).

Tout l'ancien contenu (positionnement, textes, composants) est **remplacé**. Seuls le logo et les couleurs nuit/or sont conservés (et le logo doit être vectorisé).

## 2. Documents à lire (dans l'ordre)

### Corpus de refonte — source de vérité des contenus (`base/antoka-site-refonte/`)
| # | Fichier | Contenu |
|---|---|---|
| 00 | `00_README_AGENTS.md` | Règles non négociables, ordre de lecture, glossaire |
| 01 | `01_ANALYSE_STRATEGIQUE.md` | Audit, repositionnement, personas, ton, vocabulaire interdit |
| 02 | `02_ARCHITECTURE_INFORMATION.md` | Arborescence, navigation, parcours, formulaire à intentions |
| 03 | `03_DESIGN_SYSTEM.md` | Tokens (couleurs, typo, espacements, mouvement), Tailwind v4 |
| 04–07 | `04…07_CONTENU_*.md` | Textes **définitifs** (ne jamais réécrire « pour faire mieux ») |
| 08 | `08_SPEC_UI_UX_COMPOSANTS.md` | Spec de chaque composant, responsive, accessibilité |
| 09 | `09_SPEC_TECHNIQUE_NEXTJS.md` | Pile, structure, i18n, SEO, formulaires, performance, sécurité |
| 10 | `10_PLAN_EXECUTION_ET_QA.md` | Lots, critères d'acceptation, garde-fou termes interdits, recette |

### Couche d'orchestration — ce dossier (`docs/`)
| Fichier | Contenu |
|---|---|
| `docs/01_STRATEGIE.md` | Synthèse stratégique, décisions, registre des non-négociables |
| `docs/02_DIRECTION_CREATIVE_3D_ANIMATION.md` | **Couche ajoutée** : 3D + animation fluide, réconciliée avec la marque |
| `docs/03_PLAN_ACTION_SPRINTS.md` | Découpage en sprints, livrables, critères d'acceptation |
| `docs/04_SKILLS_OUTILS.md` | Mapping skills / outils MCP / librairies par phase |
| `docs/10_BRANDING_UX_UI.md` | **Direction visuelle en vigueur** : « Le fil de la preuve » (couleurs, typographie, mouvement). Prime sur les descriptions de style antérieures |
| `docs/11_STRATEGIE_ACCUEIL_CONFIANCE.md` | **Accueil en vigueur** : analyse sourcée, images, film, mouvement, ordre des sections, mesures et suites. Complète le 10 |

## 3. Règles non négociables (rappel)

1. **Vérité des affirmations.** Pré-lancement (déc. 2026) : aucun client, aucun pilote payant, société en cours de création. Toute affirmation sensible passe par `src/config/claims.ts` (drapeaux → texte conditionnel). Un drapeau `false` = jamais rendu.
2. **Vocabulaire interdit** (décision MKT P2-02) : `score de confiance`, `scoring`, `risk engine`, `blockchain`, `biométrie`, `reconnaissance faciale`, `KYC instantané`, `décision automatique`, `W3C`, `PRODIGY`, `offline-first`, `100 %`, `infalsifiable`, `garanti`, `certifié`, `CMIL compliant`. Bloqués par le test `forbidden-terms` (base/10 §3).
3. **Aucune donnée inventée** : pas de logos clients, pas de témoignages, pas de chiffres d'usage, pas de badges non obtenus. Données de démo = préfixées `EXEMPLE`.
4. **Un humain prouve, un autre valide** — l'IA assiste, ne décide jamais. **Aucun score** : 4 statuts explicites.
5. **Mobile d'abord, réseaux lents d'abord.** WCAG 2.2 AA minimum. `prefers-reduced-motion` partout.
6. **Aucun texte en dur** dans les composants : tout vient de `src/content/{locale}/*`.

## 4. Méthode de travail (obligatoire)

1. **Auditer le dépôt existant** (Sprint 0) : lister routes, composants, dépendances, assets ; repérer le logo/favicons à conserver ; tout le reste part dans une branche `refonte/v2`.
2. **Travailler sprint par sprint**, dans l'ordre de `docs/03_PLAN_ACTION_SPRINTS.md`. Une PR par lot, avec captures mobile (390 px) et bureau (1440 px).
3. **Avant d'écrire du code** qui utilise une librairie : consulter la doc à jour (Context7, ou `node_modules/next/dist/docs/` pour Next). Ce dépôt utilise Next 16 / React 19 — les API ont changé.
4. **Utiliser les skills et outils installés** (voir `docs/04_SKILLS_OUTILS.md`), adaptés à chaque tâche.
5. **Ne jamais réécrire les textes** de 04 à 07. Corrections de coquilles permises ; changement de sens = question au CEO.
6. Éléments marqués `🔬 À VALIDER` → derrière un drapeau. `⛳ DÉCISION OUVERTE` → option par défaut indiquée.

## 5. État du dépôt (après Sprint 0)

- **Branche courante** : `refonte/v2`. L'ancien contenu (ancien produit KYC) a été **supprimé** (récupérable sur `main`).
- **Stack installée** : Next 16.2.12, React 19.2.4, Tailwind 4, `@base-ui/react`, `motion` 15, `next-intl`, `zod` (polices servies depuis `src/fonts`) ; tests `vitest` + `@playwright/test` + `@axe-core/playwright`.
- **Node** : v22.24.0 via nvm. Pour l'utiliser dans un shell : `source /tmp/opencode/node-env.sh` (ou rouvrir le terminal, `nvm` est dans `~/.bashrc`).
- **Structure** : `src/{app,components,content,config,lib,styles,tests}` (spec 09). Tous les textes viendront de `src/content/{locale}/*`.
- **Fondations posées** : `src/styles/tokens.css` (palette + typo + mouvement), polices Source Serif 4 (titres) et Geist, `PageBanner`, `Provenance`, `RichTitle`, `StatusPill`, `StatusList`, `claims.ts`. Les statuts viennent uniquement de `src/content/fr/statuses.ts`. Sceaux et scène 3D retirés le 26.12.2026.
- **Garde-fou** : `src/tests/forbidden-terms.test.ts` (vert). Scripts : `npm run dev|build|start|lint|typecheck|test`.
- **Infra** : en-têtes de sécurité (`next.config`), CI GitHub Actions, Playwright (e2e desktop+mobile verts), logo candidat dans `public/brand/` (D1 à valider).
- **S1 (gabarit) fait** : `Logo` inline, `SiteHeader` (méga-menus + nav mobile), `SiteFooter`, `SkipLink`, contenu `navigation`/`footer`, `buildMetadata`, `robots.ts`, `sitemap.ts`, `not-found` (404), **i18n `next-intl`** (`[locale]` + `proxy.ts`, `fr` sans préfixe, mg/en préparés).
- **S2 (accueil) fait** : page `/` replacée sous `src/app/[locale]/page.tsx` ; sections S1–S11 (`Hero`, `Problem`, `Products`, `Anatomy`, `Principles`, `Audiences`, `LocalFacts`, `Status`, `Founders`, `FaqShort`, `CtaFinal`) ; contenu exact dans `src/content/fr/home.ts`. `/styleguide` = aperçu interne des fondations.
- **S3 (pages produits) fait** : `/evidence-operator` (E1–E11, `DossierCoverMock`, familles/statuts/méthode/comparatif/formules) ; `/signe` (G1–G10, `SignePhoneDemo`, triptyque, étapes, cadre légal) ; `/signe/verifier` (établissements, `VerificationPreview`). Contenus dans `src/content/fr/evidence-operator.ts` et `signe.ts`.
- **⚠️ Décisions/limites en cours** : **D1 logo conservé** (candidat, à affiner si besoin) ; **D4/D5 prix activés** (`showEvidencePrices`/`showSignePrices` = true, valeurs des docs, `/signe/tarifs` créé) ; **D6/D7 fondateurs** renseignés (CEO/CTO/CBO + e-mails) ; **D8** contact + e-mails fondateurs + `security@antoka.mg` (utilisé dans `site.ts`/`security.txt`) ; **D13** hébergement Vercel + GitHub. **D2 (9ᵉ famille)** : concept validé mais **libellé 9ᵉ manquant** → grille et dossier encore à 8 familles.
- **S4 (contact + secondaires) fait** : `/contact` (formulaire à intentions, Server Action `zod`, anti-robot, rate-limit best-effort, transport e-mail optionnel via Resend) ; `/confiance` ; `/a-propos` ; `/faq` ; pages légales provisoires (`LegalPageView`).
- **L7 + L8 faits** : `/evidence-operator/dossier-exemple` (explorateur : 21 attributs, répartition 9/9/2/1 testée, qui remplace le 13/5/2/1 de `base/` depuis le 26.12.2026, URL `?attr=&statut=`, clavier, rendu sans JS) ; `/verifier` (code + dépôt PDF → SHA-256 navigateur, `/api/verify` en **maquette**, codes `DEMO-0001/2/3`) ; `/v/[code]` (`noindex`, 5 états).
- **L9 fait** : JSON-LD (Organization/WebSite, Service, SoftwareApplication, FAQPage) ; image OG (`next/og`) ; `security.txt` ; analytique sans cookie (scaffold Plausible via env) ; CSP **compatible SSG** (une CSP stricte à nonce exigerait du rendu dynamique — décision ouverte).
- **Passe de design premium (accueil)** : `HeroVisual` client (parallaxe scroll + inclinaison pointeur aux ressorts, **sceau 2.5D doré flottant** + halo), fonds guillochés animés (`GuillocheBg`), halo `.ant-aura`, surfaces `.ant-glass`, barre de progression de lecture, révélations au scroll **CSS scroll-driven** (`animation-timeline: view()`, zéro JS, repli visible sans support/JS, désactivées si `prefers-reduced-motion`), brillance/enfoncement des boutons, hover lift + sheen sur les cartes produit, panneau d'onglets animé.
- **Design v2 (validé CEO, 10.12.2026)** : typographie **Bricolage Grotesque + Sora + IBM Plex Mono** (échelle resserrée, H1 ≤ 52 px) ; **sceau 2.5D** `AntokaSeal` (WebGL retiré de l'accueil) ; `Section` unifié `py-10/16` ; révélations non masquantes ; compactage mobile. Résultats : desktop accueil **7,5 écrans / 0 section > 1 écran** ; mobile **10,8** (voir `docs/05_PLAN_AMELIORATION_UX_UI.md`).
- **Accueil « confiance » (27.12.2026)** : remplace les deux descriptions d’accueil ci-dessus. Extrait de dossier lisible et photo réelle créditée au premier écran, ligne annotée (`Dossier`), film muet à la demande (`Film`), registre « Commencez par nous vérifier » (`Scrutiny`). Voir `docs/11`. **Photos** : passer par `components/ui/Photo`, puis `node scripts/images.mjs` ; la conversion à la demande de Next est coupée (elle pouvait bloquer une image pour tous les visiteurs). **Film** : `node scripts/film/render.mjs` après tout changement de `src/content/fr/film.ts`.
- **⚠️ Reste (MEP + décisions, pas de code de refonte)** : **libellé de la 9ᵉ famille** (bloque la 9ᵉ tuile + count) ; `securite@antoka.mg` (D8) ; offre fondateurs -30 % (non activée) ; CSP nonce (option) ; locales `mg`/`en` ; env Resend/analytics ; DNS/301/Search Console ; merge PR → `main` ; tests lecteur d'écran ; relecture juridique.
