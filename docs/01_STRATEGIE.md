# 01 — Stratégie & direction (couche d'orchestration)

> Synthèse de la refonte pour les agents implémenteurs. **La source de vérité des textes et des specs reste `base/antoka-site-refonte/`.** Ce document ajoute la lecture stratégique, les décisions consolidées et les arbitrages créatifs (dont la nouvelle direction 3D/animation).

## 1. Ce que l'on construit (et pourquoi on le refait)

Le site actuel vend **l'ancien produit** (KYC offline pour banques/IMF) avec un vocabulaire interdit et des affirmations non prouvées (badges « CMIL compliant »). La refonte transforme Antoka en **deux produits concrets, honnêtes et vérifiables** :

| Produit | Promesse | Livrable | CTA principal |
|---|---|---|---|
| **Antoka Evidence Operator** | Prouver qui est derrière une entreprise malgache | Un dossier de preuve (9 familles, 21 attributs, statut + motif + source + date + règle) | « Demander un dossier pilote » |
| **Antoka Signe** | La signature malgache que tout le monde peut vérifier | Signer · Sceller · Vérifier (QR code, code SMS) | « Rejoindre l'accès anticipé » |

**Phrase-mère** : « Antoka — La preuve que l'on peut expliquer. »

### Positionnement en une phrase
Antoka n'est **ni** un registre officiel, **ni** une autorité, **ni** un score de confiance, **ni** une chaîne de blocs. C'est un **prestataire de preuve** : l'IA assiste, un humain établit, un autre valide, la décision reste au client.

## 2. Ce qui est conservé / ce qui est remplacé

| Conservé | Remplacé |
|---|---|
| Logo (bouclier + Λ coché + flèche) → **à vectoriser** | Positionnement, arborescence, tous les textes |
| Couleurs **nuit & or** (`navy` / `gold`) | Composants, animations, code |
| — | Esthétique « crypto » / néons / badges non obtenus |

## 3. Cibles (personas) — à refléter dans chaque page

| Persona | Produit | Conviction clé |
|---|---|---|
| Associé·e cabinet d'audit | Evidence | Dossier exemple + méthode + traçabilité |
| Avocat d'affaires / fonds | Evidence | Sources citées, limites dites |
| Direction juridique filiale de groupe | Evidence | Méthode documentée, contact rapide |
| Directeur·rice admin d'ONG | Signe | Démo rapide, prix MGA, Mobile Money |
| Responsable de scolarité | Signe · Vérifier | Portail public, QR, simplicité |
| Gérant·e PME | Signe | Essai, simplicité, malgache |
| Recruteur qui scanne un QR | Portail `/v/[code]` | Résultat clair, sans compte |
| Partenaire / bailleur / institution | Marque | À propos, principes, cadre légal |

## 4. Ton de voix (non négociable)

- **Précis, calme, sûr.** Le ton d'un auditeur sérieux, pas d'une start-up qui crie.
- Phrases courtes, verbes concrets (*prouver, signer, sceller, vérifier, sourcer*). Aucun adjectif creux.
- **L'honnêteté est un argument** : on dit ce qu'on ne fait pas, on dit les limites.
- Français standard ; malgache prévu pour Signe (traduction humaine, jamais auto non relue).

## 5. Registre des non-négociables (à vérifier en recette)

1. **Claims Registry** — toute affirmation sensible passe par `src/config/claims.ts`. `false` = jamais rendu.
2. **Vocabulaire interdit** — liste complète dans `base/10` §3 ; blocage automatique par `forbidden-terms.test.ts`.
3. **Zéro donnée inventée** — pas de logos clients, témoignages, chiffres, badges. Démo = préfixe `EXEMPLE`.
4. **4 statuts, jamais de score** — Vérifié · Partiel · Non vérifiable · Contradictoire.
5. **Un humain prouve, un autre valide** (quatre yeux).
6. **Mobile d'abord, réseau lent d'abord** — WCAG 2.2 AA, `prefers-reduced-motion` partout.
7. **Aucun texte en dur** — tout depuis `src/content/{locale}/*`.

## 6. Décisions consolidées (arbitrages déjà faits ici)

| # | Sujet | Décision pour les agents |
|---|---|---|
| A1 | **Direction créative** | La marque reste « Sceau & Registre » (nuit/or, papier ivoire, marge annotée). On **ajoute** une couche 3D + animation fluide **au service de la preuve**, jamais décorative. Voir `docs/02`. |
| A2 | **3D vs. « calme »** | 3D **riche et moderne mais maîtrisée** (sceau embossé, papier avec épaisseur, signature tracée, profondeur réelle) — **pas** de cubes/néons/réseaux de nœuds (interdit par base/03), et jamais au prix des budgets de perf. |
| A3 | **Pile front** | Next 16 + React 19 + Tailwind 4 + `@base-ui/react`/`shadcn` (déjà installés). Animation = `motion` ; 3D = `three` + `@react-three/fiber` + `@react-three/drei` (à ajouter en Sprint 0). |
| A4 | **Performance** | La 3D est **lazy-loadée** et ne bloque jamais le LCP ; budget JS accueil ≤ 90 Ko initial (3D chargée après coup). Fallback statique si pas de WebGL / mouvement réduit. |
| A5 | **i18n** | Français par défaut (sans préfixe), `mg`/`en` préparés (grisés « bientôt »). |

## 7. Ce qui reste ouvert (⛳ à trancher par le CEO)

- **D1** : vectorisation du logo (soumission au CEO avant intégration).
- **D2** : 9ᵉ famille Evidence (carte masquée si non fournie → grille 8 tuiles).
- **D3/D4/D5** : liste des 18 motifs / prix Evidence / prix Signe — masqués par défaut.
- **D6/D7** : citation et bios des fondateurs, orthographe des noms — non publiés tant que non validés.
- **D8–D13** : e-mails, délai de réponse, contrat API Signe, hébergeur, accréditation.

> Toute la table des décisions ouvertes est dans `base/10` §5. Ne jamais lever une de ces décisions sans le CEO.

## 8. Indicateurs de succès (V0, jusqu'au 31.03.2027)

| Objectif | Cible |
|---|---|
| Demandes « dossier pilote » qualifiées | ≥ 10 |
| Inscriptions accès anticipé Signe | ≥ 60 (dont ≥ 15 organisations) |
| Route `/v/[code]` prête pour la bêta | avant le 26.02.2027 |
| SEO « signature électronique Madagascar » / « vérification entreprise Madagascar » | Top 10 à 6 mois |
