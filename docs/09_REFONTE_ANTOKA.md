# Antoka • Stratégie de l’accueil et guide de mise en œuvre

**26 décembre 2026 · Madagascar · version française · pré-lancement**

[Voir l’accueil sur mobile](apercus/preuve-390.webp) · [Voir l’accueil sur ordinateur](apercus/preuve-1440.webp)

## 1. Décision de positionnement

**Antoka aide à expliquer ce que les documents permettent de conclure.** Un cabinet doit pouvoir demander la pièce qui manque avant une opération. Un centre de formation doit pouvoir dire quelle copie présenter après une correction. Ces deux décisions justifient une marque commune et deux parcours commerciaux distincts.

La page d’accueil sert à orienter un visiteur qui connaît peu Antoka. Quand la demande est déjà précise, envoyer la campagne directement sur la page du cas. La réussite se juge au nombre de demandes exploitables puis de commandes encaissées par offre. Une visite, un clic ou une simulation restent des signaux intermédiaires.

### Ce que l’on sait et ce qu’il faut tester

| Observation de départ | Décision mise en œuvre | Ce qui pourrait la remettre en question |
|---|---|---|
| Dans le dépôt au commit `c737f3f`, le paysage des Hautes Terres occupe une grande place au premier écran. Il situe le pays mais explique peu le livrable. | Montrer le document, la trame et les repères de comparaison. Maintenir Antananarivo dans le récit de méthode. | Si les demandes portent surtout sur les pays couverts, rapprocher le périmètre géographique du titre. |
| « Signe » peut évoquer une signature de contrats alors que le cas commercial proposé concerne les attestations. | Présenter d’abord la tâche du centre. Un exemple montre le remplacement d’une copie. | Si les demandes de signature générale dominent, les isoler dans le suivi et étudier leur économie avant d’élargir l’offre. |
| L’ancien exemple montrait un résultat déjà écrit. | Permettre au lecteur de changer un seul élément et de comprendre la conséquence. | Si la comparaison attire sans conduire à l’offre, tester le lien immédiatement après la conclusion sur mobile. |
| Aucune preuve de traction vérifiable n’est nécessaire pour démontrer la méthode. | Exemples étiquetés, périmètre explicite, limites visibles et vrai portrait du fondateur. Retrait de deux affirmations non étayées sur la page équipe. | Remplacer un exemple par un cas réel uniquement avec autorisation, anonymisation, date et pièces conservées. |

**Hypothèse commerciale.** Une revue de société avant engagement peut déboucher sur une demande de cadrage plus vite qu’un changement de processus dans un centre de formation. D’où le premier bouton doré pour Evidence Operator. Signe reste visible au même niveau. L’ordre des boutons et le portefeuille présélectionné biaisent les comparaisons brutes. Aucun classement de demande n’est acquis.

## 2. Qui doit arriver où ?

| Public et événement | Question de campagne | Destination et suite | Signe de qualification |
|---|---|---|---|
| Cabinet, audit ou achats avant clôture | « Les mêmes dirigeants apparaissent-ils sur toutes les pièces ? » | [B · Portefeuille](../src/content/fr/offers.ts) · `/evidence-operator/portefeuille-entreprises` · cadrage | Sociétés malgaches identifiées par type, ordre de grandeur et échéance |
| Juriste, direction financière ou filiale avant signature | « Le mandat couvre-t-il le montant prévu ? » | C · `/evidence-operator/pouvoirs-de-signature` · décrire l’opération | Une opération, une date, un rôle de signataire et une question précise |
| Responsable pédagogique en fin de promotion | « Quelle attestation reste en cours après une correction ? » | S · `/signe/attestations-de-formation` · discuter d’un lot pilote | Centre émetteur, prochaine session, volume approximatif et responsable de validation |
| Prescripteur, partenaire ou visiteur sans cas défini | « Comment Antoka établit-elle ses constats ? » | `/#produits`, `/methode`, `/a-propos` puis `/contact` | Besoin identifiable et personne joignable |

Un donneur d’ordre à Maurice peut demander une revue d’entreprise **malgache**. Distinguer pays de l’acheteur et pays du dossier dans le suivi commercial. Ne créer une page pays que lorsque sources accessibles, contraintes de traitement, délais et coûts sont documentés pour ce territoire.

## 3. Parcours et textes de référence

1. **En-tête.** Logo vers l’accueil, produits, méthode, équipe et « Parler à Antoka ». Sur mobile, garder le contact hors du menu. Préserver l’indication de page active.
2. **Premier écran.** « Confiance documentaire à Madagascar » situe le périmètre. « Des preuves que l’on peut expliquer. » porte la marque. La phrase suivante nomme les écarts entre pièces et les versions des attestations. « Je dois vérifier une entreprise » mène à `/evidence-operator`. « Je dois gérer des attestations » mène à `/signe`. « Explorer les cas pratiques » ouvre la section suivante.
3. **Démonstration.** « Que peut-on conclure des pièces disponibles ? » Le visiteur choisit son problème, lit la source, change une variable et voit la suite proposée. L’accordéon « Périmètre et livrable » précise ce qu’il peut demander. Aucun fichier à charger et aucun compte à créer pour cet exercice.
4. **Méthode.** Définir le périmètre, examiner et comparer, restituer clairement. Expliquer les quatre statuts « Confirmé à date », « Déclaré », « Contradictoire », « Indéterminé ». Réserver la confirmation à une source indépendante accessible et datée. Un écart appelle une clarification.
5. **Contexte local et limites.** La photo d’Antananarivo situe le savoir-faire. Rappeler que l’équipe cliente conserve sa décision et que le centre assume le statut communiqué.
6. **Contact.** « Quel dossier souhaitez-vous examiner ? » Demander besoin, volume et échéance. Conserver l’avertissement de confidentialité avant toute transmission de pièce. Une confirmation technique ne vaut ni acceptation du dossier ni commande.

### Contrat fonctionnel des exemples fictifs

| Cas | Élément stable | Choix 1 | Choix 2 | Offre reliée |
|---|---|---|---|---|
| B | Statuts citant A | Le procès-verbal cite B. Demander l’acte de nomination applicable. | La fiche interne cite A. Chercher encore une source indépendante. | Cinq sociétés, quinze pièces au total, sous réserve du cadrage. |
| C | Mandat fictif limité à 5 millions MGA | À 7 millions, demander la cosignature prévue. | À 3 millions, vérifier aussi la date, l’identité et la nature de l’acte. | Une société, un signataire, une opération. |
| S | Correction du nom le 14 janvier | La copie du 12 est remplacée. | Le centre déclare la copie du 15 en cours. Aucune conclusion sur la compétence du titulaire. | Une session, un modèle, jusqu’à cinquante attestations selon accord écrit. |

Les réponses sont préécrites. Aucun moteur d’analyse ne traite les documents du visiteur. Conserver cette séparation lors de tout futur branchement des produits. Source des périmètres et chemins dans [offers.ts](../src/content/fr/offers.ts), textes et variantes dans [home.ts](../src/content/fr/home.ts). Garder une seule source par libellé. Toute nouvelle promesse sensible passe par [claims.ts](../src/config/claims.ts).

## 4. Direction artistique et système d’interface

L’inspiration des sites technologiques B2B comme Taktile tient à la hiérarchie éditoriale, à la précision des schémas et à l’espace laissé au produit. Pour Antoka, la signature visuelle est la **trame dorée sous le document**. Le tressage relie les pièces au milieu d’une composition technique. Les alignements matérialisent le contrôle. Ne lui attribuer aucune propriété de sécurité.

- **Composition.** Ouverture bleu nuit, zone de lecture blanche, fiches sur gris froid, retour au bleu nuit pour le contact. Contenu centré limité à 1 216 px. Titres serrés, paragraphes courts et largeur de ligne limitée. Réserver l’or pour l’action principale et les repères utiles.
- **Couleurs.** Encre `#0C1934`, or `#DCBA7F`, bronze sur clair `#785721`, fond secondaire `#F5F8FB`, filets `#DCE2E9`. Conserver le logotype fourni. Le sens d’une sélection est visible par le texte, le fond et le trait.
- **Typographie.** Geist Sans pour les titres et explications, mono pour les repères documentaires. Titre principal fluide de 2,4 à 4 rem. Éviter les titres intégrés aux illustrations pour permettre le zoom et la traduction.
- **Illustration.** [preuve.webp](../public/brand/preuve.webp) est un rendu généré à l’aspect 3D, 1 536 × 1 024, 159 602 octets. Verre, papier et trame restent décoratifs. Garder le ratio 3:2, le texte en HTML et l’alternative vide. Le rendu est préchargé et adapté à la largeur par Next Image. Aucune scène WebGL à charger.
- **Photographie.** [tomefy.webp](../public/founders/tomefy.webp) reprend le portrait fourni, 1 000 × 1 000. Conserver le cadrage naturel et la fonction écrite à côté. La photo d’équipe reste sur À propos.
- **Mouvement.** Entrée unique de l’illustration en 750 ms. Transitions courtes de la fiche et des résultats. Aucun défilement forcé ni défilement automatique des exemples. Respecter la préférence de mouvement réduit. Les deux actions restent disponibles immédiatement.
- **Mobile.** Conserver le texte et les deux choix avant l’image. Réduire les intitulés des cas à « Portefeuille », « Mandat », « Attestation ». Repasser sur une colonne aux petites largeurs. Éviter les gestes horizontaux obligatoires.
- **Accessibilité.** Groupes radio natifs, légendes, flèches du clavier, focus visible et détails dépliables. Avec JavaScript coupé, le CSS réagit aux choix. Sans prise en charge de `:has()`, laisser les variantes lisibles. Vérifier manuellement la lecture des résultats avec VoiceOver et TalkBack avant toute déclaration de conformité.

## 5. Acquisition, mesure et règles de décision

### Parcours de lancement proposé sur trente jours

| Période | Action | Responsable proposé | Décision à prendre |
|---|---|---|---|
| Avant ouverture | Recetter le contact et les trois parcours sur la prévisualisation. Vérifier les événements de test et les exclure du suivi commercial. | Technologie et commercial | Suspendre la diffusion si la réception est incertaine. |
| J1–7 | Publier un exemple de mandat, un de portefeuille et un de correction à des horaires comparables. Même format et un lien par publication. | CEO et commercial | Repérer les arrivées qualifiées par cas. Contrôler les liens en cas d’absence de visites. |
| J8–14 | Reprendre les trois questions via des canaux autorisés, avec lien profond vers chaque offre. Comparer dans un même canal et isoler le trafic partenaire. | Commercial | Distinguer manque de diffusion et incompréhension du livrable. |
| J15–21 | Sur le cas régulièrement consulté mais peu demandé, tester une seule modification, par exemple déplacer l’appel à l’action sous le résultat. | Produit et technologie | Surveiller demandes reçues et erreurs de soumission. Préserver la version initiale pour retour arrière. |
| J22–30 | Rapprocher demandes, devis, paiements, coûts de sources et temps humain. | Fondateurs | Prioriser la marge encaissée par heure de traitement, en tenant compte des dossiers toujours ouverts. |

Exemples de liens de diffusion à construire sur le domaine canonique du déploiement :

- `/evidence-operator/pouvoirs-de-signature?src=linkedin`
- `/evidence-operator/portefeuille-entreprises?src=partenaire`
- `/signe/attestations-de-formation?src=email`

Limiter le canal aux valeurs `linkedin`, `email`, `partenaire` et `site`. Une source inconnue retombe sur `site`. Le canal est mémorisé pendant la navigation côté client. Un rechargement sans paramètre peut perdre cette attribution. Ne jamais placer d’identité ou de référence client dans les URL.

### Événements et limites de lecture

[Analytics.tsx](../src/components/analytics/Analytics.tsx) utilise Plausible quand le domaine est configuré. Les événements applicatifs portent uniquement la source normalisée, l’offre, l’emplacement et la langue avec un chemin commercial autorisé. Aucun texte de formulaire ni montant choisi dans la simulation. Respect du signal Do Not Track. Les personnes sans script ou bloquant la mesure peuvent néanmoins contacter Antoka.

| Événement | Ce qu’il mesure | Piège à éviter |
|---|---|---|
| `pageview` | Vue d’une route commerciale | Plusieurs rechargements peuvent venir du même visiteur. |
| `Example selected` | Changement de cas B, C ou S | B affiché au chargement ne déclenche aucun choix. |
| `Example compared` | Changement de pièce, montant ou copie dans un cas | Les allers-retours sont comptés. Une comparaison ne vaut pas une intention d’achat. |
| `CTA clicked` | Destination d’un lien commercial et zone du clic | Le lien vers l’ancre des exemples est une navigation interne. |
| `Sample opened` | Ouverture du dossier exemple et zone du clic | Une ouverture montre l’intérêt pour la preuve, pas une demande. |
| `Film played` | Lecture du film de la méthode | Compte le lancement, pas le visionnage complet. |
| `Offer viewed` | Vue d’une offre ou famille | Pour un trafic direct, l’accueil peut être absent du parcours. |
| `Form started` → `Request confirmed` | Début et confirmation applicative du formulaire | Vérifier la réception côté boîte mail et dédupliquer par référence dans le suivi interne. |

**Tableau de bord hebdomadaire.** Une ligne par semaine, offre et canal. Saisir visites de l’offre, demandes reçues distinctes, demandes qualifiées, devis, commandes payées, montant encaissé, coûts directs et heures de traitement. Calculer les ratios sur les mêmes cohortes. Si le dénominateur est nul, écrire « données insuffisantes ».

- Demandes pour 100 visites = 100 × demandes distinctes reçues / visites mesurées de la page de destination. C’est un indicateur de suivi sensible aux bloqueurs.
- Qualification = demandes compatibles avec le périmètre, joignables et datées / demandes reçues distinctes.
- Transformation = commandes payées / demandes qualifiées arrivées au terme de leur fenêtre de suivi. Suivre à 30 puis 60 jours.
- Contribution horaire = (encaissements moins coûts directs externes) / heures internes de vente, préparation, relecture et support. Comparer à un coût horaire interne complet avant d’accélérer.

**Diagnostic.** Si les offres sont vues sans début de formulaire, vérifier l’adéquation campagne–livrable et les prix affichés. Si les formulaires démarrent sans confirmation, reproduire les erreurs sur téléphone avant de réécrire le message. Si les demandes sont valides mais les devis restent sans suite, examiner délai, périmètre et coût. Si les ventes font perdre de l’argent, plafonner le lot ou ajuster le prix.

**Expérimentation.** Les seuils suivants sont des choix de gestion provisoires. Après 100 visites observées d’une offre sans demande reçue, inspecter d’abord instrumentation et parcours. Sous l’hypothèse simplificatrice de visites indépendantes et comparables, zéro succès sur 100 reste compatible avec un taux proche de 3 % à la borne supérieure unilatérale de 95 % (1 − 0,05^(1/100)). Les revisites et différences de source fragilisent cette lecture. Éviter de classer les offres sur quelques clics. Pour un test contrôlé, fixer avant diffusion le taux de référence, l’écart minimal utile, la durée et l’effectif par variante. À faible trafic, garder une seule version et consigner les changements datés sans attribution causale.

## 6. Référencement et extension internationale

- L’accueil vise « entreprises et attestations à Madagascar ». Les intentions précises appartiennent aux trois routes métier. Utiliser leurs liens dans les contenus experts, les propositions et les messages de campagne.
- Conserver le titre de page, la description et le partage social dans `homeMeta`. Vérifier le rendu du lien partagé, l’URL canonique sans paramètres, le plan de site et les redirections de domaine à la livraison. Garder les données structurées Organisation et Site en accord avec les informations publiables.
- Suivre dans Search Console les requêtes par pays et par URL. Séparer recherches de marque, vérification documentaire, pouvoir de signature et correction d’attestation. Si deux routes répondent à la même question, donner à chacune une intention distincte avant de produire une troisième page.
- Conserver le français pour ce lot. Tester ensuite une page anglaise sur la revue de sociétés malgaches si des demandes étrangères récurrentes justifient traduction, traitement et support. Traduire également le formulaire, ses erreurs, les limites et la confirmation. Relier les versions réellement disponibles entre elles.

## 7. Performance et recette reproductible

Comparaison de deux **builds locaux de production**, avant au commit `c737f3f` et après sur cette branche. Chromium via Playwright, contexte neuf par taille, mouvement réduit, une navigation par configuration jusqu’à `networkidle`, sans simulation de réseau lent. Les captures utilisent des pixels CSS. Les chiffres ne décrivent pas le site en ligne.

| Mesure | Bureau 1 440 × 900, densité 1 | Mobile 390 × 844, densité 2 |
|---|---:|---:|
| Transfert avant → après, octets | 661 094 → 447 307 | 511 750 → 428 982 |
| Écart relatif | −32,3 % | −16,2 % |
| Somme des corps JS encodés avant → après, octets | 179 058 → 179 346 | 179 058 → 176 659 |
| Bord inférieur du bouton Signe depuis le haut, px | 601 → 556 | 487 → 466 |
| Violations détectées par axe sur l’accueil initial après refonte | 0 | 0 |

Le poids global diminue. Le JavaScript reste pratiquement stable. Le budget historique de 600 ko est respecté sur ces deux observations. L’objectif de 90 ko pour le JavaScript initial demande une mesure dédiée séparant le chargement critique du préchargement des liens. Le volume total des scripts observés excède ce repère. Examiner en priorité les composants clients du layout et la prélecture avant d’ajouter une bibliothèque.

Dans une seconde passe isolée avec animations, le visuel optimisé a transféré 28 204 octets aux deux tailles. Dernier LCP observé à 132 ms sur bureau et 68 ms sur mobile, somme des déplacements sans interaction à zéro. Temps locaux sans bridage, impropres à une promesse publique. INP réel inconnu. Objectifs de pilotage terrain au 75e percentile par type d’appareil sur 28 jours, si volume suffisant : LCP ≤ 2,5 s, INP ≤ 200 ms, CLS ≤ 0,1. Compléter par essais répétés sur Android d’entrée de gamme et connexion mobile à Madagascar.

### Refaire les contrôles

Depuis la racine, avec la version de Node utilisée par la CI et les dépendances du verrou :

```sh
npm ci
npm run lint
npm run typecheck
npm test
npm run build
npx playwright install chromium
npx playwright test
```

Pour les poids, servir chaque build séparément avec `npm run start`, ouvrir un nouveau contexte Playwright aux tailles du tableau, attendre la fin des requêtes puis exécuter dans la console :

```js
const resources = performance.getEntriesByType("resource")
const nav = performance.getEntriesByType("navigation")[0]
console.table({
  octets: resources.reduce((n, x) => n + x.transferSize, nav.transferSize),
  js: resources.filter(x => new URL(x.name).pathname.endsWith(".js"))
    .reduce((n, x) => n + x.encodedBodySize, 0),
  largeur: document.documentElement.scrollWidth,
  basSigne: document.querySelector('[data-placement=hero] a[href="/signe"]').getBoundingClientRect().bottom
})
```

Les fichiers téléchargés par anticipation peuvent varier selon le navigateur et le réseau. Pour une décision de déploiement, répéter cinq fois sur une même machine et retenir les médianes. Consigner la version de Chromium et les conditions réseau.

**Contrôles locaux du lot.** Lint, types, compilation, 92 tests unitaires et 63 tests de parcours réussis. Trois exclusions prévues par les profils d’appareil. Chromium local avec deux workers et transport de courriel simulé. Aucun débordement horizontal observé à 320, 390, 768, 880, 1 024, 1 280 et 1 440 px. Analyse axe sur 390 et 1 440 px avec les groupes WCAG 2 A/AA, 2.1 A/AA et 2.2 AA. Le test automatique ne couvre pas toute l’expérience de lecture.

## 8. Livraison et maintenance

- **Avant fusion.** Comparer les deux captures de référence à la prévisualisation hébergée. Vérifier le portrait, les trois choix au clavier, les six conclusions, les liens, le bouton retour, le menu mobile, le zoom à 200 %, Safari iOS et le mode de mouvement réduit. Relire offres, prix et limites avec les responsables concernés.
- **Avant publicité.** Confirmer `RESEND_API_KEY`, `CONTACT_INBOX` et l’expéditeur `CONTACT_FROM` sur le serveur. Exclure `CONTACT_TEST_MODE=1` en production. Faire réceptionner une demande autorisée de bout en bout sans données confidentielles, vérifier la référence et le classement par offre.
- **Mesure.** Si activée, contrôler `NEXT_PUBLIC_PLAUSIBLE_DOMAIN`, les événements personnalisés, la notice de confidentialité et le comportement sans consentement selon la configuration retenue. Vérifier qu’un échec de mesure ne bloque aucune action.
- **Après publication.** Contrôler erreurs de formulaire et réception le premier jour, puis chaque semaine. En cas de lien commercial cassé, d’informations sensibles affichées ou d’échec systématique du contact, revenir au dernier déploiement fonctionnel et suspendre les campagnes. Corriger et rejouer les tests avant remise en ligne.
- **Maintenance.** Modifier les contenus dans `src/content/fr`, la composition dans `src/app/[locale]/page.tsx`, les styles dans `src/components/landing/editorial.module.css` et les scénarios dans `src/tests/e2e/accueil.spec.ts`. Régénérer les deux captures après toute modification visuelle significative. Les vues de documentation restent hors du chargement du site.
