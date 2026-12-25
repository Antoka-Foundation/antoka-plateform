# Antoka · Parcours de demande du 26 décembre 2026

| Page | Mobile | Bureau |
| --- | --- | --- |
| Accueil précédent | [390 px](apercus/accueil-390.png) | [1 440 px](apercus/accueil-1440.png) |
| Accueil | [390 px](apercus/cro-accueil-390.png) | [1 440 px](apercus/cro-accueil-1440.png) |
| Evidence | [390 px](apercus/cro-evidence-operator-390.png) | [1 440 px](apercus/cro-evidence-operator-1440.png) |
| Signe | [390 px](apercus/cro-signe-390.png) | [1 440 px](apercus/cro-signe-1440.png) |
| Contact | [390 px](apercus/cro-contact-390.png) | [1 440 px](apercus/cro-contact-1440.png) |

## Hypothèses à vérifier

Le 26 décembre, le HTML de www.antoka.mg plaçait la vérification d’entreprise en titre, le dossier pilote en premier bouton et une démonstration de vérification dans l’en-tête. Un centre de formation devait déduire que « signer un document » couvrait aussi les corrections d’attestations. L’accueil propose maintenant deux besoins visibles au premier écran. La première action privilégie Evidence.

Lors d’un test de compréhension, montrer le premier écran pendant cinq secondes, puis demander au participant ce qu’il pourrait obtenir, quelle activité il choisirait et qui conserve la décision. Vérifier séparément la compréhension de la différence entre les deux prestations Evidence. Aucune hausse du taux de conversion n’a encore été mesurée.

## Destinations de campagne

| Code | Destination | Point à qualifier |
| --- | --- | --- |
| B | `/evidence-operator/portefeuille-entreprises?src=linkedin` | Cinq sociétés et quinze pièces au total |
| C | `/evidence-operator/pouvoirs-de-signature?src=email` | Société, signataire et opération déterminée |
| S | `/signe/attestations-de-formation?src=partenaire` | Une session et un modèle, jusqu’à 50 attestations |

Les anciennes adresses `/signe/tarifs` et `/signe/verifier` redirigent temporairement vers le pilote. Les anciennes grilles restent dans les sources. Les outils historiques `/verifier` et `/v/[code]` restent accessibles par lien direct et exclus de l’indexation. La fiche illustrative ne constitue pas une pièce produite pour un client.

## Réception et mesure

- Configurer `RESEND_API_KEY`, `CONTACT_INBOX` et l’expéditeur `CONTACT_FROM`. Garder `CONTACT_TEST_MODE` absent en production. Vérifier la réception effective des trois demandes de test dans la boîte prévue avant d’acheter du trafic. Une réponse positive du transport ne prouve pas l’arrivée dans la boîte.
- Le courriel contient une référence, la page d’offre, le canal et les champs utiles. Les tentatives répétées du même formulaire réutilisent la référence comme clé d’idempotence. Il n’y a pas de base clients ajoutée. Le contrôle de débit reste local au processus.
- Sans `NEXT_PUBLIC_PLAUSIBLE_DOMAIN`, aucune mesure Plausible n’est transmise. Vérifier les règles de consentement, la durée de conservation, les prestataires et les mentions provisoires avant activation. Les événements sont `pageview`, `Offer viewed`, `CTA clicked`, `Form started` et `Request confirmed`. La référence et les champs du formulaire sont exclus de ces événements. Le canal est conservé en mémoire lors de la navigation interne, avec retour à `site` au rechargement sans paramètre.
- Associer la référence dans le suivi commercial aux dates de qualification, devis, commande, paiement et réachat. Relever les motifs de refus, les heures consacrées et le coût du canal. Ne compter un paiement qu’après rapprochement.
- À 30 jours, comparer par page et par canal les demandes qualifiées et leur part parmi les demandes reçues. Afficher les volumes bruts. À 60 et 90 jours, comparer les payeurs indépendants, les réachats et la contribution encaissée par heure. Ne changer qu’un élément à la fois, en consignant la date et la version.

## Recette locale

Compilation de production, typage, ESLint, Vitest et Playwright. Les scénarios couvrent le premier écran, les liens, les formulaires avec et sans JavaScript, la conservation des saisies après rejet et les anciennes URL. Les tests d’envoi utilisent une simulation. La vérification sans transport attend un message d’échec. Les contrôles automatisés ne remplacent pas une recette au lecteur d’écran ou un test en conditions de réseau réelles.
