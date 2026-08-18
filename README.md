# Antoka Verify — Site Vitrine

Site vitrine institutionnel pour **Antoka Verify**, le moteur de vérification documentaire d'identité conçu pour Madagascar. 
Ce site est construit avec Next.js 14 (App Router), Tailwind CSS v4, et des composants UI accessibles via shadcn/ui.

## 🚀 Lancement rapide

### Pré-requis
- Node.js 18.17+ 
- npm

### Installation

```bash
# 1. Cloner ou naviguer dans le dossier
cd antoka-verify

# 2. Installer les dépendances
npm install

# 3. Lancer le serveur de développement
npm run dev
```

Ouvrez [http://localhost:3000](http://localhost:3000) dans votre navigateur.

## 📁 Architecture du projet (MVC adapté)

L'architecture sépare strictement le **contenu/modèle** de l'**interface utilisateur**, facilitant les mises à jour sans toucher au code des composants.

### Modèle de contenu (`/src/models/content`)
C'est ici que vit **l'intégralité du texte du site**. Si vous devez modifier une phrase, un chiffre ou ajouter un partenaire, modifiez ces fichiers :
- `hero.ts` : Titres principaux, bannières et logos partenaires
- `modules.ts` : Détail des 6 blocs de modules (Capture, OCR, etc.)
- `proof-numbers.ts` : Les gros chiffres clés (précision, etc.)
- `faq.ts` : Questions fréquentes
- *Etc.*

**Les types** associés se trouvent dans `/src/models/types/index.ts`.

### Vues & Composants (`/src/components` & `/src/app`)
- `/components/sections` : Les grands blocs de la page d'accueil (Hero, FAQ, etc.). Ces composants lisent directement les fichiers du Modèle.
- `/components/layout` : Header, Footer et bannière.
- `/app` : Les pages (Routage Next.js).
  - `/app/page.tsx` : Page d'accueil (assemble toutes les sections).
  - `/app/(marketing)/*` : Les pages secondaires (produit, confiance, contact, etc.).

### Contrôleurs (`/src/controllers`)
- `contact.controller.ts` : Reçoit les requêtes du formulaire de demande de démo, valide les données avec Zod, et traite l'action (envoi d'email, etc.).

## 🎨 Design System

Le design est géré dans `/app/globals.css` via l'intégration CSS-first de Tailwind v4.

**Palette principale :**
- **Bleu Nuit (Navy)** : Fond dominant pour le côté institutionnel/sécurisé (`#050912`, `#0A1128`, `#0F1A3A`)
- **Or (Gold)** : Couleur d'accent pour les Call-To-Action et indicateurs de confiance (`#D4AF37`)

## 🛠 À compléter avant la mise en production (TODOs)

1. **Email Contact** : Dans `controllers/contact.controller.ts`, remplacez le `console.log` par une vraie intégration (Resend, Nodemailer, etc.).
2. **Mentions Légales** : Compléter `/confidentialite` et `/cgu` (liens dans le footer).
3. **Chiffres réels** : Remplacer les placeholders dans `models/content/proof-numbers.ts`.
4. **Logo SVG** : Remplacer le placeholder `public/logo.svg` par la version vectorielle finale du logo Antoka si celle générée ne convient pas parfaitement.

---
*Généré pour Antoka Verify — Madagascar.*
