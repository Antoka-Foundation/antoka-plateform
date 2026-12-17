# Antoka · Revue du 17 décembre 2026

| Format | Référence du commit e72c3f9 | Nouvelle page complète |
| --- | --- | --- |
| Mobile | [390 px](apercus/avant-390.png) | [390 px](apercus/accueil-390.png) |
| Bureau | [1 440 px](apercus/avant-1440.png) | [1 440 px](apercus/accueil-1440.png) |

[Image de partage réduite](apercus/partage.png) · L’original est généré en 1 200 × 630 px.

Les captures de référence proviennent du commit précédent. Le HTML précompilé trouvé localement correspondait à une version plus ancienne. Pour voir la page interactive après compilation, lancer `npm start -- -H localhost -p 3294` et ouvrir [l’accueil local](http://localhost:3294).

## Décisions à relire

- Le dossier pilote passe en premier. Signe reste en accès anticipé et le contrôle des documents reste une démonstration, y compris pour les PDF. Les liens directs vers les résultats sont conservés.
- Les 21 attributs fictifs restent inchangés. Le premier écran utilise l’immatriculation, la constitution et le gérant. Le bénéficiaire ultime est non vérifiable dans l’exemple. Le conflit sur le gérant oppose les statuts au dernier procès-verbal d’assemblée.
- La double lecture est présentée comme prévue. Confirmer son application effective, le périmètre des contrôles et les modalités de signature. Les prix du dossier proviennent de la grille existante. Aucune neuvième famille ajoutée.
- Le logo 05A et le symbole 09 proviennent du kit. Geist Sans est fournie avec le projet. L’équipe est présentée par noms et fonctions, faute de photographie collective autorisée.
- Le français reste la seule locale publiée. Les traductions malagasy et anglaise et leur relecture restent à faire. Aucun changement de langue avec conservation d’intention n’a donc été testé.
- Le formulaire exige un transport configuré pour confirmer une demande. Vérifier RESEND_API_KEY, CONTACT_INBOX et l’expéditeur avant ouverture. CONTACT_TEST_MODE=1 simule les envois uniquement pour la recette et doit rester absent en production.

## Recette

- Compilation Next.js, typage, ESLint et Vitest. Playwright utilise un serveur dédié sur localhost, port 3297, et une boîte simulée. Voir les tests dans src/tests/e2e.
- Contrôle Chromium à 320, 390, 768, 1 024 et 1 440 px sur l’accueil et neuf destinations. Pas de débordement constaté. Contrôle complémentaire de l’accueil avec zoom CSS à 200 %. Dix-sept destinations internes et ancres vérifiées. Aucune violation signalée par axe sur l’accueil ni le contact pilote à 390 px pour les règles WCAG A/AA exécutées.
- Une observation locale à 390 px sans bridage donne un LCP de 156 ms et un CLS nul. L’environnement initial ne permet pas de comparaison fiable. Pas de mesure terrain ni de validation de l’INP.
- Restent à organiser les essais de compréhension en cinq secondes, les tests au lecteur d’écran, la revue juridique et la vérification des redirections entre domaines publics. Le domaine canonique reste www.antoka.mg. Aucun déploiement de production demandé.

## Mesure

L’intégration Plausible reste désactivée sans NEXT_PUBLIC_PLAUSIBLE_DOMAIN. En cas d’activation, utiliser le domaine seul, sans protocole. Les événements Sample opened, Pilot clicked, Signe clicked et Request confirmed utilisent uniquement l’offre, l’emplacement et la langue sur une liste de chemins commerciaux. La confirmation suit la réponse du serveur et n’est pas rejouée au rechargement. Les paramètres de navigation, le référent, les saisies et les parcours de vérification sont exclus. La réception des événements reste à tester avec le compte configuré.

Comparer les sessions issues de l’accueil avec demande confirmée par offre sur deux périodes de durée et d’acquisition comparables. Examiner aussi les volumes bruts et compléter par des entretiens si le trafic est faible.
