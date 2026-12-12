# Player’s Hub — audit du cahier des charges

**Décision de périmètre.** La soutenance porte sur le front-end React JSX. Le document original décrit aussi un serveur Laravel et une base MySQL. La démonstration couvre le parcours utilisateur local. Une validation complète du cahier initial reste impossible sans serveur ni données individuelles vérifiées.

## Revue par section

| Section | État | Preuve et limite |
|---|---|---|
| 1. Présentation | Adaptée | Application en français avec React, Vite, React Router et Redux Toolkit. La version livrée est locale. |
| 2. Objectifs | Partiel | Résultats, classements, fiches, onze type et Fantasy accessibles. Les points utilisent des scénarios. |
| 3. Périmètre | Partiel | Cinq championnats et trois coupes UEFA. Visiteur et coach local. Pas de console administrateur. |
| 4. Modules | Partiel | Détail ci-dessous. |
| 5. Fantasy | Simulation | Budget, rôles, banc, brassards et cumul de trois journées. Les changements recalculent le passé. Aucune date limite ni saison verrouillée. |
| 6. Design | Réalisé avec adaptations | Thèmes, grilles, tableaux compacts, notifications, états vides et chargement. Palette adaptée au contraste. Aucun audit WCAG complet. |
| 7. Architecture | Adaptée | JSX, Router, Redux Toolkit et CSS. Graphiques simples natifs et icônes SVG au lieu de Recharts et Lucide. Imports JSON locaux. |
| 8. Modèle | Adapté | Données de référence JSON et état utilisateur local décrits ci-dessous. Aucun schéma relationnel déployé. |
| 9. API | Partiel | Archives importées et contrôlées. Aucune requête fournisseur nécessaire à la présentation. Synchronisation, quotas, reprise et journaux serveur restent à faire. |
| 10. Sécurité et qualité | Partiel | Contrôles UI, dérivation PBKDF2 locale, tests Node. Le navigateur peut modifier les données. Aucun contrôle d’accès serveur. |
| 11. Équipe | À confirmer | La répartition en trois rôles est une proposition du cahier. Présenter les travaux effectifs de chaque personne sans les déduire des pseudos Git. |
| 12. GitHub | À finaliser | Dépôt existant, branche main. Les fichiers locaux modifiés ou nouveaux ne sont pas tous enregistrés dans Git. Aucun push réalisé. |
| 13. Planning | Adapté | Socle, football et simulation disponibles. Démonstration et contrôles locaux inclus. Dates et responsabilités à confirmer par l’équipe. |
| 14. Acceptation | Partielle | Voir le bilan ci-dessous. |
| 15. Livrables | Front-end | Code React, tests, README, exemple d’environnement vide, règles, audit, guide oral et parcours interactif. Laravel, migrations, seeders et endpoints restent hors périmètre. |
| 16. Évolutions | Facultatif | Favoris, comparaison, historique, badges, ligues privées et multilingue restent des pistes. Les notifications existantes confirment les actions locales. |

## Fonctionnalités du chapitre 4

| Module | Disponible | Limites |
|---|---|---|
| 4.1 Accueil | Finales, cinq champions, joueur de la semaine, buteur et passeur de démonstration, accès rapides | Saison terminée, aucune donnée en direct. |
| 4.2 Matchs | 2 283 résultats, écussons, dates, phases, filtres, pagination, prolongations et tirs au but | Pas d’heure systématique, de fil d’événements ni d’alerte derby. L’accueil retient uniquement les trois finales européennes. |
| 4.3 Compétitions | Classement, clubs, nombre de matchs et buts pour les cinq ligues. Liens vers résultats et joueurs. Tours européens filtrables. | Pas de classement de phase de ligue UEFA, ni de page complète par coupe. |
| 4.4 Clubs | 98 fiches, stade, ville, effectif par poste, trois derniers résultats et lien vers les matchs | Classement pour 96 clubs. Porto et Rapid Vienne sont hors des cinq ligues. Les autres adversaires européens n’ont pas de fiche. |
| 4.5 Joueurs | 40 fiches détaillées, recherche et filtres par club, championnat, nationalité et poste | Les 3 246 inscriptions des effectifs ne sont pas 3 246 profils. Minutes, numéros, tirs et cartons réels manquent. Le prix Fantasy est fictif. |
| 4.6 Classements individuels | Buts, passes et arrêts simulés, filtre par championnat | Pas de comparaison multi-saison ni de série réelle de clean sheets. |
| 4.7 Onze type | 4-3-3 calculé par Player’s Hub, trois journées simulées | Aucune sélection officielle. |
| 4.8 Joueur de la semaine | Meilleur score interne, égalités par ordre alphabétique | Pas de joueur du mois. |

## Critères d’acceptation et priorités

**Avant l’oral.** Tester le ZIP extrait sur le PC de présentation, vérifier la présence de Node et répéter le changement de capitaine. Ne pas annoncer une couverture en temps réel. Le critère « aucune statistique inventée » reste non satisfait pour les profils et la Fantasy, malgré les libellés de simulation.

**Pour une livraison complète.** Obtenir les événements individuels vérifiés, puis figer les compositions par journée et enregistrer les résultats sur un serveur avec contrôle des rôles. Mettre en place les tests d’intégration serveur et les contrôles d’import. Vérifier les droits de diffusion des portraits et écussons avant une publication publique.

**Qualité et collaboration.** Les tests comparent les totaux de buts, victoires et nuls aux classements, les règles de sélection, l’isolation des équipes, les égalités et la restauration. Le build et les tests ne prouvent ni une sécurité serveur ni une accessibilité complète. Aucun fichier .env suivi dans l’état Git examiné. Ce contrôle ne couvre pas tout l’historique. Vérifier les contributions avec `git shortlog -sn HEAD` et les changements avec `git status --short`.

## Données et sources

- Les [archives nationales](https://github.com/openfootball/football.json/tree/master/2024-25) et [européennes](https://github.com/openfootball/champions-league/tree/master/2024-25) alimentent results.json. Les dix scores manquants de Serie A proviennent des calendriers ESPN. Les identifiants des clubs relient les résultats aux classements et écussons.
- ESPN fournit tables.json, clubs.json et bios.json. Le stade correspond au terrain le plus fréquent à domicile. Les profils de démonstration utilisent des identifiants internes, les identifiants ESPN relient les inscriptions et les liens de profil. Les portraits viennent de FotMob.
- demo.js et weekly.js définissent les performances fictives. Le calcul ne transforme jamais le score réel d’un club en statistiques individuelles.
- Redux conserve en mémoire la session et la sélection. localStorage conserve sur la même origine les données locales de compte, les identifiants ordonnés, le capitaine, le vice-capitaine et le thème. Le classement recalcule ses scores, sans table de scores persistante.
- Le serveur de secours livre les fichiers statiques de dist et renvoie index.html pour les routes React. Il ne fournit aucune API métier.
