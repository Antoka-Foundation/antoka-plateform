# 03 — Plan d'action par sprints

> Découpage opérationnel. Les lots L0–L9 du corpus (`base/10` §1) sont regroupés en **sprints** avec livrables, critères d'acceptation et dépendances. Objectif : **accueil + 2 pages produit + contact + secondaires en ligne avant le 20.12.2026** ; les outils interactifs suivent en janv.–févr. 2027.

## Vue d'ensemble

| Sprint | Contenu | Lots | Échéance visée |
|---|---|---|---|
| **S0** | Fondations + direction créative + design system | L0 + L1 | ~13.12.2026 |
| **S1** | Gabarit global (header/nav/footer/i18n/claims/SEO) | L2 | ~15.12.2026 |
| **S2** | Accueil complet | L3 | ~17.12.2026 |
| **S3** | Pages produits Evidence + Signe | L4 + L5 | ~19.12.2026 |
| **S4** | Contact + pages secondaires | L6 | ~20.12.2026 |
| **🚀** | **MEP V2 minimale** | L0–L6 + L9 min. | **20.12.2026** |
| **S5** | Dossier exemple interactif | L7 | janv. 2027 |
| **S6** | Vérification (portail + `/v/[code]` + API maquette) | L8 | avant 26.02.2027 |
| **S7** | SEO avancé + recette + MEP complète | L9 | mars 2027 |

> **Règle de repli** (si le 20.12. est intenable) : MEP S0–S4 + L9 minimal, avec lien « Dossier exemple — bientôt » désactivé ; S5/S6 livrés en janvier.

---

## S0 — Fondations & design system (L0 + L1)

**Objectif** : repartir sur une base saine, installer l'outillage, poser la direction créative (dont 3D/animation).

**Livrables**
- [ ] **Audit du dépôt** : routes, composants, dépendances, assets, hébergeur, variables d'env (inventaire joint à la PR).
- [ ] Branche `refonte/v2` créée ; ancien contenu supprimé ; 0 terme interdit dans `src/` (test `forbidden-terms` vert).
- [ ] Redirections 301 de `base/02` §1 testées (Playwright).
- [ ] **Node/npm installés** + CI (lint, typecheck, tests, e2e, Lighthouse CI avec budgets `base/09` §11).
- [ ] **`src/styles/tokens.css`** identique à `base/03` §9.
- [ ] Bibliothèque de composants de base : `Button`, `Section`, `RichTitle`, `StatusPill`, `PaperCard`, `Seal`, motifs (Guilloché/Ledger/Noise), icônes sur-mesure.
- [ ] **Logo SVG vectorisé** (soumis au CEO, validé — capture jointe). Favicons.
- [ ] **Fondation 3D/animation** : `Scene3D` (sceau/dossier/téléphone), lazy-load, fallback 2D, tokens de mouvement — conformes `docs/02`.
- [ ] Page interne `/_styleguide` (non indexée, désactivée en prod) montrant couleurs, typo, boutons, pastilles, `PaperCard`, `Seal` (statique + animé), `Scene3D`.

**Critères d'acceptation** — voir `base/10` §2 (L0 + L1). Plus : la 3D se dégrade proprement en 2D (test Playwright `prefers-reduced-motion`).

**Skills / outils** : `design-system`, `ui-styling`, `ui-ux-pro-max`, `frontend-design`, `impeccable` · **Context7** (Next 16, three/R3F/drei) · **shadcn MCP** · **Playwright MCP**.

---

## S1 — Gabarit global (L2)

**Objectif** : l'ossature qui porte tout (navigation, i18n, drapeaux, SEO).

**Livrables**
- [ ] `SiteHeader` (transparent → plein au scroll, méga-menus clavier/tactile), `MobileNav` (focus piégé, `Échap`), `SiteFooter`, `StickyActionBar`, `SkipLink`.
- [ ] Bouton principal contextuel (change selon la section).
- [ ] i18n `next-intl` : `fr` sans préfixe, `mg`/`en` grisés.
- [ ] `src/config/claims.ts`, `company.ts`, `site.ts`, `redirects.ts`.
- [ ] `buildMetadata()` + `sitemap`/`robots`/`manifest`.
- [ ] 404 + gabarits de page (`MarketingPage`, `FormPage`, `LegalPage`, `ListPage`, `InteractivePage`, `VerificationResult`).

**Critères d'acceptation** — `base/10` §2 (L2). Changer un drapeau `claims.ts` modifie bien le rendu (test).

**Skills / outils** : `vercel-composition-patterns`, `vercel-react-best-practices`, `web-design-guidelines`, `ui-ux-pro-max` · **Context7** (next-intl, Base UI).

---

## S2 — Accueil (L3)

**Objectif** : la page vitrine, sections S1–S11 (`base/04`).

**Livrables**
- [ ] Sections S1 → S11 dans l'ordre, textes **exacts** de `base/04` (test « snapshot de contenu »).
- [ ] Rythme de surfaces conforme `base/08` §3.
- [ ] `HeroEvidenceComposite` (séquence a) + `Seal` (séquence b) avec la couche 3D de `docs/02`.
- [ ] `ProductDuo`, `EvidenceAnatomy`, `PrinciplesGrid`, `AudienceTabs`, `LocalFacts`, `PublicRoadmap`, `FounderStrip`, `FaqAccordion`, `CtaFinal`.
- [ ] États finaux immédiats sous `prefers-reduced-motion`.

**Critères d'acceptation** — `base/10` §2 (L3). Captures 360/390/768/1024/1440. Lighthouse mobile ≥ 90/100/100/100.

**Skills / outils** : `frontend-design`, `impeccable`, `animate`, `choreograph`, `apple-design`, `animation-performance` · **Playwright MCP**.

---

## S3 — Pages produits (L4 + L5)

**Objectif** : Evidence Operator (E1–E11) + Signe (G1–G10) + `/signe/verifier`.

**Livrables**
- [ ] `/evidence-operator` : `DossierCoverMock` (3D-2), `FamilyGrid`, `StatusLegend`, `ProcessTimeline`, `ComparisonTable`, `OfferCards`…
- [ ] `/signe` : `SignePhoneDemo` (3D-3 + boucle pausable), `SigneTriptych`, `StepRail`, `FeatureGrid`, `UseCaseCards`, `PricingSummary` (derrière drapeau).
- [ ] `/signe/verifier` : `VerificationPreview` (bascule document original/modifié).
- [ ] Textes **exacts** de `base/05` / `base/06`.

**Critères d'acceptation** — `base/10` §2 (L4/L5). Démo téléphone : pause fonctionnelle, arrêt hors champ.

**Skills / outils** : `animate`, `choreograph`, `gestures`, `interrupt-ui`, `mobile-native` · **Context7** (R3F pour `DossierCoverMock`/`SignePhoneDemo`).

---

## S4 — Contact + secondaires (L6)

**Objectif** : conversion + pages de crédibilité.

**Livrables**
- [ ] `/contact` : sélecteur d'intention, champs conditionnels, Server Action `submitContact`, anti-robot, limitation de débit, e-mails (interne + accusé).
- [ ] `/confiance`, `/a-propos`, `/faq`, pages légales **provisoires** (MDX, bandeau « validation juridique en cours »).

**Critères d'acceptation** — `base/10` §2 (L6). Formulaire fonctionnel **sans JavaScript**.

**Skills / outils** : `ui-ux-pro-max`, `web-design-guidelines` · **Context7** (zod, Resend, Server Actions) · `gestures` (selects/feuilles).

---

## 🚀 MEP V2 minimale (20.12.2026)

- [ ] Recette « contenu & honnêteté » (`base/10` §4) signée.
- [ ] Budgets perf respectés, en-têtes sécurité, 301 vérifiées en prod, sitemap soumis.

---

## S5 — Dossier exemple (L7)

**Objectif** : l'outil de vente n°1 en entretien.

**Livrables**
- [ ] `SampleDossierExplorer` : 9 familles, 21 attributs (répartition 13/5/2/1, test unitaire), URL partageable, navigation clavier, rendu serveur lisible sans JS.
- [ ] Bandeau « Données fictives » permanent ; noms préfixés `EXEMPLE`.

**Skills / outils** : `vercel-react-best-practices`, `gestures`, `break-ui` · **Playwright MCP**.

---

## S6 — Vérification (L8)

**Objectif** : portail `/verifier` + `/v/[code]` + `/api/verify` en mode maquette.

**Livrables**
- [ ] SHA-256 calculé dans le navigateur (WebCrypto/Worker) ; **aucune requête ne contient le fichier** (test e2e interceptant le réseau).
- [ ] 5 états rendus (`DEMO-0001/2/3` + erreurs) ; `/v/*` `noindex`/`no-store` ; message d'attente tant que `signeBeta = false`.

**Skills / outils** : `vercel-react-best-practices`, `break-ui` · **Context7** (WebCrypto) · **Chrome DevTools MCP**.

---

## S7 — SEO avancé + recette + MEP complète (L9)

- [ ] JSON-LD valide (sans `offers`/`aggregateRating` non autorisés), OG images (`next/og`), `security.txt`.
- [ ] Analytique sans cookie (Plausible/Umami) + événements `base/09` §13.
- [ ] Recette complète (`base/10` §4) signée par le CEO.

---

## Règles transversales (tous sprints)

1. **Une PR par sprint**, captures mobile 390 + bureau 1440, test `forbidden-terms` vert.
2. **Ne jamais réécrire** les textes de `base/04–07`.
3. **Librairie nouvelle = Context7 d'abord** (Next 16 / React 19 ont des API différentes).
4. **Skill adapté chargé avant** toute grosse tâche UI/UX/animation (voir `docs/04`).
5. **QA visuelle réelle** : ouvrir l'app, tester mobile + desktop, corriger avant de dire « fini ».
