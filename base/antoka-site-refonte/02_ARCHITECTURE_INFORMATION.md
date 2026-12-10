# 02 — Architecture de l'information

## 1. Arborescence (V2.0)

```
/                                   Accueil — marque Antoka + 2 produits
├── /evidence-operator              Produit 1 : Antoka Evidence Operator
│   └── /evidence-operator/dossier-exemple   Dossier de preuve interactif (entité fictive EXEMPLE SARL)
├── /signe                          Produit 2 : Antoka Signe (Signer · Sceller · Vérifier)
│   ├── /signe/verifier             Offre établissements : diplômes et attestations à QR code
│   └── /signe/tarifs               Grille tarifaire (derrière drapeau `showSignePrices`)
├── /verifier                       Portail public : vérifier un document Antoka (saisie code / dépôt PDF)
│   └── /v/[code]                   Page de résultat d'un QR code (route courte imprimée sur les documents)
├── /confiance                      Principes, sécurité, données, cadre légal, ce qu'Antoka n'est pas
├── /a-propos                       Histoire, sens du nom, équipe, feuille de route publique
├── /contact                        Formulaire unique à intentions (dossier pilote / accès anticipé / partenariat / presse)
├── /faq                            FAQ complète, filtrable par produit
├── /mentions-legales
├── /confidentialite
├── /cgu
└── /404
```

**Redirections 301 depuis l'ancien site** (à compléter après audit du dépôt, lot L0) :
| Ancienne URL / ancre | Nouvelle cible |
|---|---|
| `/#produit`, `/produit*` | `/evidence-operator` |
| `/#confiance`, `/confiance*` (ancien) | `/confiance` |
| `/#ecosysteme`, `/ecosysteme*` | `/` |
| `/manifeste*`, `/souverainete*` | `/confiance` |
| `/contact*`, `/demo*` | `/contact` |
| Toute autre ancienne route | `/` (301) |

> **Pourquoi une route courte `/v/[code]`** : elle sera imprimée en QR code sur des diplômes et documents pendant des années. Elle doit être **courte, stable et jamais renommée**. Réserver aussi `/v` → redirection vers `/verifier`.

## 2. Navigation

### 2.1 En-tête (bureau ≥ 1024 px)
```
[Logo ΛNTOKΛ]   Evidence Operator ▾   Signe ▾   Vérifier un document   Confiance   À propos        [Nous contacter]  [Demander une démo ▸]
```
- **Evidence Operator ▾** (méga-menu 2 colonnes) :
  - Présentation — « Le dossier de preuve sur les entreprises »
  - Dossier exemple — « Parcourir un dossier fictif complet »
  - Méthode — ancre `/evidence-operator#methode`
  - Demander un dossier pilote — CTA
- **Signe ▾** :
  - Présentation — « Signer, sceller, vérifier »
  - Pour les établissements — `/signe/verifier`
  - Tarifs — `/signe/tarifs` (si drapeau actif, sinon « Offre fondateurs »)
  - Rejoindre l'accès anticipé — CTA
- **Bouton principal contextuel** : sur `/evidence-operator*` → « Demander un dossier pilote » ; sur `/signe*` → « Rejoindre l'accès anticipé » ; ailleurs → « Demander une démo ».
- En-tête **collant**, transparent sur le hero sombre, puis fond `navy-900/85` + flou d'arrière-plan + filet or 1 px en bas après 24 px de défilement.

### 2.2 Mobile (< 1024 px)
- Logo + bouton principal compact + bouton menu (≥ 44×44 px).
- Menu plein écran (feuille), sections dépliables, CTA collés en bas. Fermeture : bouton, `Échap`, clic sur lien.
- **Barre d'action collante** en bas sur les pages produit après 60 % du hero : un seul bouton (CTA du produit). Masquée quand le formulaire est visible.

### 2.3 Pied de page
4 colonnes + bande légale :
- **Antoka** : logo, phrase-mère, « Née à Madagascar · Antananarivo », e-mail de contact.
- **Produits** : Evidence Operator · Dossier exemple · Antoka Signe · Signe pour les établissements · Tarifs Signe
- **Confiance** : Nos principes · Données et sécurité · Cadre légal · Vérifier un document
- **Entreprise** : À propos · Contact · FAQ · Presse (mailto)
- Bande : © 2026 Antoka · Mentions légales · Confidentialité · CGU · sélecteur de langue (FR actif ; MG, EN grisés « bientôt » tant que non traduits) · LinkedIn · Facebook (X seulement si compte actif).
- **Aucun badge de conformité** dans le pied de page tant que les drapeaux ne sont pas actifs.

## 3. Parcours utilisateurs et conversions

### P1 — Associé d'audit arrivé par LinkedIn / recommandation
`/` → section « Deux produits » → `/evidence-operator` → `/evidence-operator/dossier-exemple` (explore 2-3 familles) → CTA « Demander un dossier pilote » → `/contact?intent=pilote-evidence` → page de confirmation avec prise de rendez-vous.

### P2 — Directrice administrative d'ONG
`/` ou recherche « signature électronique Madagascar » → `/signe` → démo animée Signer en 3 étapes → tarifs / offre fondateurs → `/contact?intent=acces-signe`.

### P3 — Recruteur qui scanne un QR code sur un diplôme
QR → `/v/AB12-CD34` → résultat (valide / révoqué / introuvable) → lien discret « Qu'est-ce qu'Antoka Signe ? » → `/signe/verifier`. **Ce parcours ne doit jamais afficher de pop-up marketing.**

### P4 — Responsable de scolarité
`/signe/verifier` → démonstration du portail → « Être établissement pilote » → `/contact?intent=etablissement`.

### P5 — Institution / bailleur / presse
`/a-propos` → `/confiance` → contact partenariat.

## 4. Formulaire de contact à intentions
Une seule page `/contact`, un sélecteur d'intention en tête (segmented control) qui change les champs :

| Intention (`?intent=`) | Champs spécifiques |
|---|---|
| `pilote-evidence` — Demander un dossier pilote | Organisation*, type (cabinet d'audit / avocat / fonds / filiale / autre)*, nombre de vérifications de tiers par an (fourchettes), délai souhaité |
| `acces-signe` — Rejoindre l'accès anticipé Signe | Organisation*, type (cabinet / ONG / établissement / PME / indépendant / autre)*, nombre d'utilisateurs, documents par mois (fourchettes), langue préférée (FR/MG) |
| `etablissement` — Établissement pilote (Vérifier) | Établissement*, nombre de diplômés/attestations par an, poste |
| `partenariat` | Organisation*, nature du partenariat (prescripteur, intégration, institutionnel) |
| `autre` | — |

Champs communs : Nom*, Fonction*, E-mail professionnel*, Téléphone (optionnel, format +261), Message, consentement* (texte en 07 §4), anti-robot invisible.
Les CTA du site passent toujours l'intention en paramètre.

## 5. Gabarits de page
| Gabarit | Pages | Structure |
|---|---|---|
| `MarketingPage` | `/`, `/evidence-operator`, `/signe`, `/signe/verifier`, `/confiance`, `/a-propos` | Hero + sections empilées + CTA final |
| `InteractivePage` | `/evidence-operator/dossier-exemple`, `/verifier` | Outil plein écran avec panneau latéral |
| `VerificationResult` | `/v/[code]` | Gabarit minimal, sans méga-menu, sans pied de page complet, **noindex** |
| `FormPage` | `/contact` | Deux colonnes : formulaire + réassurance |
| `LegalPage` | `/mentions-legales`, `/confidentialite`, `/cgu` | Texte MDX, sommaire collant |
| `ListPage` | `/faq`, `/signe/tarifs` | Filtres + liste |
