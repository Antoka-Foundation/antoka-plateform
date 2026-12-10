# 10 — Plan d'exécution, critères d'acceptation et recette

## 1. Lots de travail

Objectif calendrier : **lots L0 à L6 en ligne avant le 20.12.2026** (date d'alignement de tous les supports, décision MKT). Les lots L7 à L9 suivent en janvier-février 2027.

| Lot | Contenu | Dépend de | Priorité |
|---|---|---|---|
| **L0** | Audit du dépôt, branche `refonte/v2`, montée de version, suppression de l'ancien contenu, redirections, outillage (lint, tests, CI, Lighthouse CI) | — | P0 |
| **L1** | Design system : tokens, polices, `Button`, `Section`, `RichTitle`, `StatusPill`, `PaperCard`, `Seal`, motifs, logo SVG, favicons | L0 | P0 |
| **L2** | Gabarit global : `SiteHeader`, méga-menus, `MobileNav`, `SiteFooter`, `StickyActionBar`, 404, i18n, `claims.ts`, `buildMetadata` | L1 | P0 |
| **L3** | Accueil complet (S1 à S11) | L2 | P0 |
| **L4** | Page Evidence Operator (E1 à E11) | L2 | P0 |
| **L5** | Page Antoka Signe (G1 à G10) + `/signe/verifier` | L2 | P0 |
| **L6** | `/contact` + Server Action + e-mails ; `/confiance`, `/a-propos`, `/faq`, pages légales provisoires | L2 | P0 |
| **L7** | `/evidence-operator/dossier-exemple` (explorateur interactif + jeu de données fictif) | L4 | P1 |
| **L8** | `/verifier` + `/v/[code]` + `/api/verify` en mode maquette | L5 | P1 (prêt avant 26.02.2027) |
| **L9** | SEO avancé (JSON-LD, OG images), analytique, recette finale, mise en production | tous | P0 pour la mise en ligne |

> Si le délai du 20.12.2026 est trop court : mettre en ligne **L0-L6 + L9 minimal**, avec un lien « Dossier exemple — bientôt » désactivé, et livrer L7/L8 en janvier.

## 2. Critères d'acceptation par lot

### L0 — Fondations
- [ ] Inventaire du dépôt existant joint à la PR (routes, dépendances, assets, hébergeur, variables d'environnement).
- [ ] Ancien contenu supprimé ; aucune occurrence des termes interdits dans `src/` (test `forbidden-terms` vert).
- [ ] Redirections 301 de 02 §1 testées (Playwright).
- [ ] CI : lint, typecheck, tests unitaires, e2e, Lighthouse CI avec budgets de 09 §11.

### L1 — Design system
- [ ] `tokens.css` identique à 03 §9 ; page interne `/_styleguide` (non indexée, désactivée en production) montrant couleurs, typographies, boutons, pastilles, `PaperCard`, `Seal` (statique + animé).
- [ ] Contraste de chaque paire utilisée ≥ valeurs de 03 §2.4.
- [ ] Logo SVG soumis au CEO et validé (capture jointe).

### L2 — Gabarit
- [ ] En-tête transparent → plein au défilement ; méga-menus utilisables au clavier et au toucher.
- [ ] Menu mobile : focus piégé, `Échap`, retour du focus.
- [ ] Le bouton principal de l'en-tête change selon la section du site.
- [ ] Tous les textes proviennent de `src/content/fr/*`.
- [ ] Changer un drapeau de `claims.ts` modifie bien le rendu (test).

### L3, L4, L5 — Pages marketing
- [ ] Toutes les sections présentes, dans l'ordre, avec les textes **exacts** des fichiers 04/05/06 (contrôle par un test de « snapshot de contenu » : les chaînes du fichier de contenu apparaissent dans le HTML).
- [ ] Rythme de surfaces conforme à 08 §3.
- [ ] Animations conformes à 03 §7 ; état final immédiat sous `prefers-reduced-motion` (test Playwright avec émulation).
- [ ] Démo téléphone Signe : bouton pause fonctionnel, arrêt hors champ.
- [ ] Captures 360, 390, 768, 1024, 1440 px jointes à la PR.
- [ ] Lighthouse mobile ≥ 90/100/100/100.

### L6 — Contact et pages secondaires
- [ ] `?intent=` présélectionne l'intention ; champs conditionnels corrects.
- [ ] Formulaire fonctionnel **sans JavaScript**.
- [ ] Anti-robot et limitation de débit testés.
- [ ] E-mail interne et accusé de réception reçus (environnement de prévisualisation).
- [ ] Pages légales marquées « Version provisoire — en cours de validation juridique ».

### L7 — Dossier exemple
- [ ] 9 familles, 21 attributs, répartition 13/5/2/1 (test unitaire).
- [ ] Bandeau « Données fictives » toujours visible.
- [ ] URL partageable (`?attr=`), navigation clavier (`↑ ↓ Entrée Échap /`).
- [ ] Rendu serveur lisible sans JS.

### L8 — Vérification
- [ ] Empreinte SHA-256 calculée dans le navigateur ; **aucune requête ne contient le fichier** (vérifié dans l'onglet réseau par un test e2e qui intercepte les requêtes).
- [ ] Les 5 états de 06 §D2 rendus avec la maquette (`DEMO-0001/2/3` + erreurs).
- [ ] `/v/*` en `noindex`, `no-store`.
- [ ] Message d'attente affiché tant que `signeBeta = false`.

### L9 — Mise en ligne
- [ ] JSON-LD valide (Rich Results Test) ; aucune propriété `offers` ou `aggregateRating` non autorisée.
- [ ] `sitemap.xml`, `robots.txt`, `security.txt`, favicons, manifeste.
- [ ] Analytique sans cookie active ; événements de 09 §13 reçus.
- [ ] Recette §4 complète et signée.

## 3. Garde-fou automatique : termes interdits

```ts
// src/tests/forbidden-terms.test.ts
import { globSync } from 'glob';
import { readFileSync } from 'node:fs';
import { describe, it, expect } from 'vitest';

const FORBIDDEN = [
  /score de confiance/gi, /\bscor(e|ing|er)\b/gi, /risk engine/gi, /blockchain/gi, /cha[iî]ne de blocs/gi,
  /biom[ée]tri\w*/gi, /reconnaissance faciale/gi, /\bW3C\b/g, /PRODIGY/gi, /offline[- ]first/gi,
  /infalsifiable/gi, /\b100 ?%/g, /\bgaranti(e|t)?\b/gi, /certifi[ée]/gi, /CMIL compliant/gi, /conforme (à la )?CMIL/gi,
  /Trust (Trail|Core|Layer)/gi, /\bKYC\b/gi,
];

// Les textes du site NIENT plusieurs de ces notions (« pas une chaîne de blocs », « aucune donnée biométrique »,
// « jamais de score ») : c'est voulu. Un terme est donc toléré s'il est précédé, dans la même phrase et à moins
// de 60 caractères, d'une négation.
const NEGATION_BEFORE = /\b(pas|jamais|aucune?|ni|sans|refus\w*|n['’]\w+)\b[^.!?]{0,60}$/i;

// Phrases exactes autorisées sans négation (à tenir à jour avec les fichiers de contenu).
const ALLOWED_SENTENCES = [
  'Un statut dit *ce qui est établi*. Un score le cache.',
  'Un score donne une illusion de précision et cache les raisons.',
  'signifie la certitude, la garantie',
  'Collectez-vous des données biométriques ?',
];

describe('vocabulaire interdit', () => {
  const files = globSync('src/**/*.{ts,tsx,mdx,json}', { ignore: ['src/tests/**'] });
  for (const file of files) {
    it(file, () => {
      let text = readFileSync(file, 'utf8');
      for (const s of ALLOWED_SENTENCES) text = text.split(s).join('');
      const violations: string[] = [];
      for (const re of FORBIDDEN) {
        for (const m of text.matchAll(re)) {
          const before = text.slice(Math.max(0, m.index! - 80), m.index!);
          if (!NEGATION_BEFORE.test(before)) violations.push(`${m[0]} → « …${before.slice(-40)}${m[0]}… »`);
        }
      }
      expect(violations, `Termes interdits dans ${file}`).toEqual([]);
    });
  }
});
```
> Vérifié sur les fichiers de contenu 04 à 07 (10.12.2026) : toutes les occurrences sont soit niées (« Aucun score », « jamais de score », « pas une chaîne de blocs », « Aucune donnée biométrique »), soit dans `ALLOWED_SENTENCES`. Les consignes internes des fichiers de spécification (« ❌ Ne pas écrire… ») ne doivent jamais être copiées dans `src/`.

## 4. Recette finale (check-list)

### Contenu et honnêteté
- [ ] Aucun logo de client ou de partenaire, aucun témoignage, aucune statistique d'usage.
- [ ] Aucune mention « conforme CMIL », « certifié », « garanti », « valeur légale garantie ».
- [ ] Toutes les données de démonstration marquées fictives et préfixées « EXEMPLE ».
- [ ] Mentions d'état exactes (accès anticipé, pilotes, société en constitution) selon `claims.ts`.
- [ ] Noms et rôles des associés validés par chacun.
- [ ] Citation des fondateurs validée.
- [ ] Typographie française (espaces insécables) contrôlée.

### UX
- [ ] Parcours P1 à P5 de 02 §3 réalisés de bout en bout sur mobile réel (Android d'entrée de gamme si possible) et bureau.
- [ ] Chaque CTA mène à la bonne intention.
- [ ] Aucun lien mort (vérificateur de liens en CI).

### Accessibilité
- [ ] axe-core : 0 violation `serious`/`critical`.
- [ ] Clavier seul : toutes les pages.
- [ ] Lecteur d'écran : accueil, dossier exemple, contact, `/v/[code]`.
- [ ] Zoom 200 % et 400 % (reflow) sans perte.

### Performance et technique
- [ ] Budgets 09 §11 respectés (Lighthouse CI).
- [ ] En-têtes de sécurité présents (securityheaders.com ≥ A).
- [ ] 301 de l'ancien site vérifiées en production.
- [ ] Search Console : nouveau sitemap soumis, anciennes URL en redirection.

## 5. Décisions ouvertes à faire trancher (⛳)

| # | Sujet | Option par défaut implémentée | Qui |
|---|---|---|---|
| D1 | Logo en SVG (seul un JPG rond fourni) | Vectorisation par l'agent UI, validation CEO | CEO |
| D2 | 9ᵉ famille d'information (libellé + question) | Carte « À compléter » masquée en production si non fournie (grille 8 tuiles) | CEO / CTO |
| D3 | Liste officielle des 18 motifs | Motifs illustratifs marqués `illustrative` | CTO |
| D4 | Affichage des prix Evidence (AU-07) | Masqués (« sur demande ») | CEO |
| D5 | Affichage des prix Signe (SG-D3) et offre fondateurs | Masqués ; texte de repli | CEO |
| D6 | Citation des fondateurs, bios, portraits | Citation proposée non publiée tant que non validée ; monogrammes à défaut de portraits | Associés |
| D7 | Orthographe des noms et intitulés de rôle | Ceux du corpus Notion (07 §2.3) | Associés |
| D8 | Adresses e-mail `contact@`, `securite@` | `contact@antoka.mg` si existante | CTO |
| D9 | Délai de réponse engagé | Formulation neutre | CEO |
| D10 | Contrat d'API de vérification Antoka Signe | Format proposé en 09 §9, mode maquette | CTO |
| D11 | Mention de l'intention d'accréditation (SG-D7) | Masquée tant que non validée | CEO |
| D12 | Traduction et nuance du mot « antoka » | Texte proposé en 07 §2 | Associés |
| D13 | Hébergeur du site vitrine et localisation des données du formulaire | Conserver l'actuel ; signaler au CEO si hors Madagascar | CTO |
