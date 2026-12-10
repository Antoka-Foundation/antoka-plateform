# 04 — Skills & outils pour les agents implémenteurs

> Mapping des **skills installés** et des **outils MCP** vers les phases du projet. Chaque agent doit charger le skill adapté **avant** la tâche correspondante, et consulter Context7 **avant** d'utiliser une librairie. Ne pas surcharger : un skill = une intention.

## 1. Skills par intention (usage obligatoire ciblé)

### Direction visuelle & design
| Skill | Quand le charger |
|---|---|
| `frontend-design` | Avant de créer une nouvelle page/écran ; direction esthétique, typographie, éviter le rendu « template ». |
| `impeccable` | Design/refonte/polish/audit d'une interface (hiérarchie, espacements, micro-détails). |
| `ui-ux-pro-max` | Design d'interface, palettes, font pairings, guidelines, données de référence (styles/palettes). |
| `design-system` | Tokens, architecture de design system, spec de composants (Sprint 0). |
| `ui-styling` | Composants shadcn/ui + Tailwind, dark mode, thème. |
| `web-design-guidelines` | Audit accessibilité / bonnes pratiques d'un écran (review). |

### Animation & motion
| Skill | Quand le charger |
|---|---|
| `animate` | Construire une animation de zéro (courbe, durée, interruptibilité, sortie). |
| `apple-design` | Gestes, ressorts, momentum, matériaux, fluidité « physique ». |
| `choreograph` | Coordonner plusieurs éléments qui bougent ensemble (hero, stagger, séquences). |
| `animation-performance` | Garantir 60 fps, propriétés composite-only, diagnostiquer les drops. |
| `gestures` | Drag, swipe, feuilles (sheets), suivi du doigt 1:1. |
| `interrupt-ui` | Rendre les animations interruptibles (menus, démos, boucles). |
| `animation-vocabulary` | Nommer un effet demandé (pour spec précise). |
| `review-animations` / `improve-animations` / `remove-animations` | Audit final du motion, retirer l'inutile. |
| `fix-layout-shift` | Corriger les sauts de mise en page (CLS). |

### Architecture React / Next
| Skill | Quand le charger |
|---|---|
| `vercel-react-best-practices` | Performance React/Next (rendu, data fetching, bundle). |
| `vercel-composition-patterns` | API de composants réutilisables, React 19. |
| `mobile-native` | Rendre le web « natif » sur téléphone (viewport, hover collant, safe-area, taps). |
| `pick-ui-library` | Choisir une librairie pour un besoin précis (Sprint 0). |
| `break-ui` | Stress-test d'un composant avec des données extrêmes. |

## 2. Outils MCP (contextuels)

| Outil | Quand l'utiliser |
|---|---|
| **Context7** | **Toujours** avant d'écrire du code qui utilise une librairie/framework : Next 16, React 19, Tailwind 4, `motion`, `three`/R3F/drei, `next-intl`, Base UI, zod, Resend, Playwright… |
| **Figma MCP** | Lire un design réel (si des frames sont fournies) avant de construire un écran. |
| **shadcn MCP** | Chercher le registre shadcn avant d'écrire un composant à la main. |
| **Playwright MCP** | Ouvrir l'app, tester mobile/desktop, captures 390/1440, recette visuelle, émuler `prefers-reduced-motion`. |
| **Chrome DevTools MCP** | Inspecter console, réseau, performance, CLS. |

## 3. Librairies & moment d'installation (Sprint 0)

| Librairie | Rôle | À vérifier (Context7) |
|---|---|---|
| `motion` (ex-Framer Motion) | Animation + scroll-linked (`motion/react`) | Compat React 19 ; `LazyMotion` |
| `three` + `@react-three/fiber` + `@react-three/drei` | 3D (sceau, dossier, téléphone, guillochis) | R3F v9 / React 19 / Next 16, lazy-load |
| `next-intl` | i18n `fr`/`mg`/`en` | `localePrefix: 'as-needed'`, App Router |
| `zod` (déjà installé) | Validation des formulaires | v4 API |
| `geist` (fonts) | Geist Sans / Geist Mono | paquet `geist` |
| `resend` | E-mail transactionnel | Server Actions |
| `vitest` + `@playwright/test` + `axe-core` | Tests | config Next 16 |
| `plausible`/`umami` (ou script maison) | Analytique sans cookie | self-host |

## 4. Matrice skills × sprints (récap)

| Sprint | Skills prioritaires | Outils |
|---|---|---|
| S0 | `design-system`, `ui-styling`, `frontend-design`, `ui-ux-pro-max`, `pick-ui-library` | Context7, shadcn, Playwright |
| S1 | `vercel-composition-patterns`, `vercel-react-best-practices`, `web-design-guidelines` | Context7 (next-intl, Base UI) |
| S2 | `frontend-design`, `impeccable`, `animate`, `choreograph`, `apple-design`, `animation-performance` | Playwright, Chrome DevTools |
| S3 | `animate`, `choreograph`, `gestures`, `interrupt-ui`, `mobile-native` | Context7 (R3F) |
| S4 | `ui-ux-pro-max`, `web-design-guidelines`, `gestures` | Context7 (zod, Resend) |
| S5 | `vercel-react-best-practices`, `gestures`, `break-ui` | Playwright |
| S6 | `vercel-react-best-practices`, `break-ui` | Context7 (WebCrypto), Chrome DevTools |
| S7 | `web-design-guidelines`, `fix-layout-shift`, `review-animations` | Playwright, Chrome DevTools, Lighthouse CI |

## 5. Règles d'usage (discipline)

1. **Context7 avant toute librairie nouvelle** — ne jamais se fier à la mémoire pour Next 16 / React 19.
2. **Un skill chargé = un livrable attendu.** Pas de chargement « pour info ».
3. **QA réelle avant de déclarer fini** : ouvrir dans Playwright, tester 390/1440, corriger.
4. **Ne pas mélanger les librairies UI** sans raison écrite (Base UI + shadcn restylés suffisent).
5. **GSAP seulement si `motion` ne suffit pas** (animation de scroll complexe) — et le justifier.
