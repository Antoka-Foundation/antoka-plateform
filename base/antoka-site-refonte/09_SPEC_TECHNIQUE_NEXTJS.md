# 09 — Spécification technique (Next.js)

## 1. Pile

| Domaine | Choix | Remarque |
|---|---|---|
| Framework | **Next.js, App Router**, React Server Components | Conserver la version majeure du dépôt si elle est ≥ 15 ; sinon monter à la dernière version stable lors du lot L0. |
| Langage | TypeScript `strict: true` | |
| Styles | **Tailwind CSS v4** (tokens `@theme` de 03 §9) | Pas de CSS-in-JS. |
| Primitives accessibles | **Radix UI** (Dialog, NavigationMenu, Tabs, Switch, RadioGroup) | Ou équivalents shadcn/ui, restylés entièrement. |
| Animation | **`motion`** (ex-Framer Motion), import `motion/react` | Charger uniquement dans les composants client qui animent ; `LazyMotion` + `domAnimation`. |
| Icônes | `lucide-react` + SVG maison dans `src/components/icons/` | |
| i18n | **`next-intl`** | `fr` par défaut sans préfixe ; `mg` et `en` préparés. |
| Formulaires | Server Actions + **`zod`** | Amélioration progressive. |
| E-mail transactionnel | **Resend** (ou SMTP existant) | Variable `CONTACT_TRANSPORT`. |
| Anti-abus | Champ piège + horodatage + limitation de débit (Upstash Ratelimit ou équivalent) + Cloudflare Turnstile **seulement** si spam constaté | |
| Analytique | **Plausible** ou **Umami** (sans cookie) | Pas de Google Analytics, pas de pixel publicitaire. |
| Tests | Vitest (unitaires), Playwright (bout-en-bout + captures), axe-core, Lighthouse CI | |
| Qualité | ESLint (config Next + `jsx-a11y`), Prettier, `knip` (code mort) | |

## 2. Structure du dépôt

```
src/
├── app/
│   ├── [locale]/
│   │   ├── layout.tsx                 # html lang, polices, SiteHeader/Footer, NextIntlClientProvider
│   │   ├── page.tsx                   # Accueil
│   │   ├── evidence-operator/
│   │   │   ├── page.tsx
│   │   │   └── dossier-exemple/page.tsx
│   │   ├── signe/
│   │   │   ├── page.tsx
│   │   │   ├── verifier/page.tsx
│   │   │   └── tarifs/page.tsx        # redirect si !showSignePrices
│   │   ├── verifier/page.tsx
│   │   ├── confiance/page.tsx
│   │   ├── a-propos/page.tsx
│   │   ├── contact/
│   │   │   ├── page.tsx
│   │   │   └── actions.ts             # Server Action submitContact
│   │   ├── faq/page.tsx
│   │   ├── (legal)/
│   │   │   ├── mentions-legales/page.tsx
│   │   │   ├── confidentialite/page.tsx
│   │   │   └── cgu/page.tsx
│   │   ├── opengraph-image.tsx
│   │   └── not-found.tsx
│   ├── v/[code]/
│   │   ├── layout.tsx                 # gabarit minimal, robots noindex
│   │   └── page.tsx
│   ├── api/verify/route.ts            # proxy vers l'API Antoka Signe (voir §9)
│   ├── sitemap.ts
│   ├── robots.ts
│   ├── manifest.ts
│   ├── icon.svg / apple-icon.png / favicon.ico
├── components/
│   ├── layout/        # SiteHeader, MobileNav, SiteFooter, StickyActionBar, SkipLink
│   ├── ui/            # Button, StatusPill, PaperCard, Seal, RichTitle, Section, Field…
│   ├── sections/      # home/*, evidence/*, signe/*, shared/*
│   ├── interactive/   # SampleDossierExplorer, VerifyPortal, VerificationResult, ContactForm, SignePhoneDemo
│   ├── patterns/      # GuillochePattern, LedgerPattern, NoiseLayer, MadagascarOutline
│   └── icons/
├── content/
│   ├── fr/            # home.ts, evidence-operator.ts, sample-dossier.ts, signe.ts, signe-verifier.ts,
│   │                  # signe-pricing.ts, verify-portal.ts, trust.ts, about.ts, contact.ts, faq.ts,
│   │                  # navigation.ts, footer.ts, roadmap.ts, legal/*.mdx
│   ├── mg/            # mêmes clés — vides au départ, repli sur fr
│   ├── en/
│   └── schema.ts      # types TypeScript de tout le contenu
├── config/
│   ├── claims.ts      # drapeaux d'affirmations (§7)
│   ├── company.ts     # identité légale
│   ├── site.ts        # URL, e-mails, réseaux
│   └── redirects.ts
├── lib/
│   ├── i18n/          # routing.ts, request.ts
│   ├── typography.ts  # frTypo()
│   ├── format.ts      # formatMGA(), formatDate()
│   ├── seo.ts         # buildMetadata(), jsonLd helpers
│   ├── verify.ts      # client API vérification + hash SHA-256
│   └── analytics.ts   # trackEvent()
├── styles/
│   ├── tokens.css     # 03 §9
│   └── globals.css
└── tests/
    ├── e2e/
    ├── unit/
    └── forbidden-terms.test.ts
public/brand/          # logos (03 §10)
public/samples/        # PDF dossier exemple (si fourni), images de pièces fictives
```

## 3. Contenu typé (aucun texte en dur)

Chaque page lit son contenu depuis `src/content/{locale}/*.ts`, typé par `schema.ts`. Exemple :

```ts
// src/content/schema.ts
export type RichText = string; // accepte *accent* rendu par RichTitle
export type Cta = { label: string; href: string; intent?: ContactIntent; variant?: 'primary' | 'secondary' | 'link' };
export type ContactIntent = 'pilote-evidence' | 'acces-signe' | 'etablissement' | 'partenariat' | 'autre';
export type EvidenceStatus = 'verified' | 'partial' | 'unverifiable' | 'contradictory';

export type HomeContent = {
  meta: { title: string; description: string };
  hero: { eyebrow: string; title: RichText; lead: string; ctas: [Cta, Cta]; proof: string[]; visualCaption: string };
  problem: { eyebrow: string; title: RichText; lead: string; items: { title: string; body: string; icon: IconName }[]; transition: string };
  // … une clé par section de 04_CONTENU_ACCUEIL.md
};
```

```ts
// src/content/fr/sample-dossier.ts (extrait)
export const sampleDossier: SampleDossier = {
  reference: 'DOS-EX-0001',
  entity: { name: 'EXEMPLE SARL', form: 'Société à responsabilité limitée', city: 'Antananarivo' },
  analyst: 'A-07', reviewer: 'R-02', closedAt: '2026-11-14', fictional: true,
  families: [
    { id: 'existence-juridique', index: 1, label: 'Existence juridique', question: "L'entreprise a-t-elle été légalement constituée ?",
      attributes: [
        { id: 'constitution', label: 'Constitution', status: 'partial', reason: 'Pièce officielle en attente', illustrative: true,
          evidence: [{ piece: 'Statuts signés', source: "Remis par l'entité", date: '2026-11-10' }], rule: 'R-EXJ-01' },
      ] },
    // … 9 familles, 21 attributs, répartition 13/5/2/1 (test unitaire obligatoire)
  ],
};
```

Un test unitaire vérifie : 21 attributs, répartition 13/5/2/1, tous les noms de personnes commencent par « EXEMPLE ».

## 4. i18n
- `next-intl` avec `localePrefix: 'as-needed'` → `/` (fr), `/mg/...`, `/en/...`.
- Tant qu'une locale n'est pas traduite à 100 % et relue (`content/{locale}/_status.ts` → `ready: false`), ses routes renvoient **404** et le sélecteur affiche la langue grisée « bientôt ». Pas de traduction automatique publiée.
- Les slugs restent en français pour toutes les langues (simplicité, liens stables), seul le préfixe change.
- `hreflang` générés automatiquement pour les locales `ready`.

## 5. Polices
```ts
// src/app/[locale]/layout.tsx
import { Fraunces } from 'next/font/google';
import { GeistSans } from 'geist/font/sans';
import { GeistMono } from 'geist/font/mono';

const fraunces = Fraunces({ subsets: ['latin', 'latin-ext'], axes: ['opsz', 'SOFT', 'WONK'], style: ['normal', 'italic'], variable: '--font-fraunces', display: 'swap' });
// <html className={`${fraunces.variable} ${GeistSans.variable} ${GeistMono.variable}`}>
```
Précharger uniquement Geist Sans 400 et Fraunces (normal). Budget polices total ≤ 120 Ko.

## 6. Rendu et données
- Toutes les pages marketing : **statiques** (SSG). `export const dynamic = 'force-static'` là où pertinent.
- `/v/[code]` : dynamique, `revalidate = 0`, `noindex`.
- `/contact` : statique + Server Action.
- Composants client limités aux îlots interactifs (`'use client'` uniquement dans `components/interactive/*` et dans les composants animés). Objectif : **≤ 90 Ko de JS (gzip) sur l'accueil**.

## 7. Registre des affirmations (`src/config/claims.ts`)

```ts
/**
 * Seul le CEO modifie ce fichier. Chaque drapeau à `true` doit être justifié
 * par une preuve (date + référence du document) dans le commentaire.
 */
export const claims = {
  companyRegistered: false,        // Société immatriculée (janv. 2027 visé)
  cmilFiled: false,                // Déclaration CMIL déposée
  legalOpinion: false,             // Avis écrit d'avocat sans blocage reçu
  dataHostedInMadagascar: false,   // Hébergement effectif à Madagascar en production
  signeBeta: false,                // Bêta Antoka Signe ouverte (R1, 26.02.2027 visé)
  signePublic: false,              // Ouverture publique (porte G-S2)
  showSignePrices: false,          // Grille SG-D3 validée
  showEvidencePrices: false,       // Grille AU-07 validée
  founderOffer: false,             // Offre fondateurs -30 % confirmée
  demoVideo: false,                // Vidéo de démonstration disponible (31.01.2027 visé)
  sampleDossierPdf: false,         // PDF du dossier exemple disponible dans /public/samples
  responseTimeDays: null as number | null, // Délai de réponse engagé (null = formulation neutre)
} as const;
```
- Les composants lisent `claims` côté serveur et choisissent le texte (les deux variantes sont dans le contenu : `text` et `textWhenClaimed`).
- Test : chaque variante « renforcée » n'apparaît dans le HTML généré que si son drapeau est vrai.

## 8. Formulaire de contact
- **Server Action** `submitContact(formData)` : validation `zod` (schéma conditionnel selon `intent`), contrôle anti-robot (champ piège `website` vide + délai minimal de 3 s entre rendu et envoi), limitation (5 envois / 10 min / IP).
- Transport : e-mail vers `CONTACT_INBOX` (variable d'env.) avec objet `[Antoka][{intent}] {organisation}` + accusé de réception au demandeur (texte court, sans pièce jointe).
- **Aucune base de données** pour les demandes au lancement, **et aucun envoi automatique vers Notion, Plane ou un CRM** : la règle du QG interdit d'y stocker des données personnelles réelles avant l'avis d'avocat. ⛳ À réviser quand `legalOpinion = true`.
- Pas de pièce jointe dans le formulaire (voir 07 §3).
- Journaliser uniquement les erreurs techniques, jamais le contenu des messages.
- Variables : `CONTACT_TRANSPORT`, `RESEND_API_KEY`, `CONTACT_INBOX`, `CONTACT_FROM`, `RATE_LIMIT_URL`, `RATE_LIMIT_TOKEN`.

## 9. Vérification de documents (préparation de l'intégration Antoka Signe)
- `lib/verify.ts` expose `verifyByCode(code)` et `verifyByHash(sha256)`. Elles appellent `/api/verify` (route handler) qui relaie vers `SIGNE_VERIFY_API_URL` (dépôt `antoka-signe`, contrat d'API à fixer avec le CTO ⛳ — décisions PT-D1/PT-D2).
- Format de réponse attendu (proposition à valider par le CTO) :
```ts
type VerifyResponse =
  | { state: 'authentic'; kind: 'signed' | 'sealed' | 'issued'; issuer: string; sealedAt: string; signers?: string[]; digest: string; revoked: false }
  | { state: 'revoked'; issuer: string; revokedAt: string; publicReason?: string }
  | { state: 'mismatch' }              // empreinte fournie ≠ empreinte scellée
  | { state: 'not_found' }
  | { state: 'unavailable' };
```
- **Empreinte calculée dans le navigateur** : `crypto.subtle.digest('SHA-256', arrayBuffer)` (Web Worker au-delà de 5 Mo). Le fichier n'est **jamais** envoyé. C'est la condition de la phrase « Votre fichier ne quitte pas votre appareil ».
- Tant que `signeBeta = false` : `/api/verify` renvoie `{ state: 'unavailable' }` et l'interface affiche le message d'attente (06 §D1). Une **maquette** (`MOCK_VERIFY=true` en développement) renvoie des réponses fictives pour les codes `DEMO-0001` (authentique), `DEMO-0002` (révoqué), `DEMO-0003` (introuvable).
- `/v/[code]` : validation du format, appel serveur, en-têtes `Cache-Control: no-store`, `X-Robots-Tag: noindex`.

## 10. SEO
- `buildMetadata()` centralise `title` (gabarit `%s | Antoka`), `description`, `canonical`, `openGraph`, `twitter`, `alternates.languages`.
- `sitemap.ts` : toutes les pages indexables des locales `ready`. Exclure `/v/*`, `/signe/tarifs` si masquée.
- `robots.ts` : autoriser tout sauf `/v/`, `/api/`.
- **Données structurées (JSON-LD)** :
  - Accueil : `Organization` (nom, logo, url, `areaServed: "MG"`, `sameAs` réseaux) + `WebSite`.
  - Evidence Operator : `Service` (`serviceType`: « Dossier de preuve sur les personnes morales », `provider`: Organization, `areaServed`: MG).
  - Signe : `SoftwareApplication` (`applicationCategory: "BusinessApplication"`, `operatingSystem: "Web"`) — **sans** `offers` tant que `showSignePrices = false`, **sans** `aggregateRating` (jamais).
  - FAQ : `FAQPage` sur `/faq` uniquement (pas de doublon sur l'accueil).
- Images OG générées par `next/og` (fond nuit, logo, titre de la page, filet or), une par page principale.
- Mots-clés cibles (à refléter naturellement dans titres et textes, sans bourrage) : « vérification entreprise Madagascar », « bénéficiaire effectif Madagascar », « due diligence Madagascar », « signature électronique Madagascar », « vérification diplôme Madagascar », « sceller un document PDF ».

## 11. Performance (budgets bloquants en CI)
Conditions de mesure : profil mobile, réseau « Slow 4G », CPU ×4.

| Indicateur | Budget |
|---|---|
| LCP | ≤ 2,5 s (objectif 2,0 s) |
| INP | ≤ 200 ms |
| CLS | ≤ 0,05 |
| JS initial (gzip), accueil | ≤ 90 Ko |
| Poids total accueil (premier chargement) | ≤ 600 Ko |
| Lighthouse Performance / Accessibilité / Bonnes pratiques / SEO | ≥ 90 / 100 / 100 / 100 |

Règles : aucune vidéo en lecture automatique ; vidéo de démo chargée au clic (façade + `preload="none"`) ; images `next/image` en AVIF/WebP, `sizes` exacts ; SVG décoratifs en ligne et optimisés (SVGO) ; `motion` chargé à la demande ; pas de bibliothèque de carrousel.

## 12. Sécurité
En-têtes (via `next.config` ou middleware) :
- `Content-Security-Policy` stricte avec nonce (scripts : self + domaine analytique ; `frame-ancestors 'none'`).
- `Strict-Transport-Security: max-age=63072000; includeSubDomains; preload`
- `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy: camera=(), microphone=(), geolocation=()`.
- Aucun secret côté client ; variables `NEXT_PUBLIC_*` limitées à l'URL du site et au domaine analytique.
- Dépendances : `npm audit` / Dependabot ; versions épinglées.
- `/.well-known/security.txt` pointant vers `securite@antoka.mg` ⛳.

## 13. Analytique (événements)
`trackEvent(name, props)` — sans donnée personnelle :
| Événement | Déclencheur | Propriétés |
|---|---|---|
| `cta_click` | Tout CTA | `location`, `intent` |
| `contact_submit` | Envoi réussi | `intent` |
| `sample_dossier_open_attr` | Ouverture d'un attribut | `family`, `status` |
| `sample_dossier_filter` | Filtre par statut | `status` |
| `verify_attempt` | Vérification lancée | `method: 'code' | 'file'`, `result` |
| `signe_demo_pause` | Pause de la démo téléphone | — |

## 14. Déploiement et environnements
- Conserver l'hébergeur actuel du site (⛳ à identifier au lot L0) ; prévisualisation par PR obligatoire.
- Branches : `main` (production `www.antoka.mg`), `refonte/v2` (intégration), branches de lot `lot/Lx-…`.
- Redirections 301 (02 §1) dans `config/redirects.ts`, chargées par `next.config`.
- `antoka.mg` → 301 vers `www.antoka.mg` (ou l'inverse : garder la convention actuelle, une seule forme canonique).
- Mise en production : après recette complète (10 §4), validation écrite du CEO.
