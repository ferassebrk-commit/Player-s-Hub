# ⚽ Player's Hub

Application front-end de football européen et de Fantasy Football.

## Démarrage

Avec Node.js 24, exécuter `npm ci` pour une installation neuve, puis
`npm run check` pour lancer le lint, les tests et la compilation.
Exécuter `npm run demo` et ouvrir [la soutenance](http://127.0.0.1:4180/soutenance).
Le serveur statique écoute uniquement sur la machine locale. Pour développer,
utiliser `npm run dev` et l’adresse indiquée par Vite.

- [Audit des 16 sections du cahier des charges](docs/audit.md)
- [Scénario et questions du jury](docs/soutenance.md)
- [Règles Fantasy](docs/fantasy-rules.md)

## Soutenance — React et JSX

### Thème, chargement et notifications

Le bouton soleil ou lune à côté du logo change le thème. Le navigateur
conserve ce choix dans `players-hub:theme`. Le mode sombre reste le défaut.
Les transitions respectent la préférence système de réduction des animations.

React charge les modules des résultats et des clubs à la demande avec
`lazy` et `Suspense`. Les cartes de chargement apparaissent uniquement
pendant cette attente, parfois très brève en local.

Dans Fantasy, changer le capitaine pour déclencher une notification.
Le middleware Redux compare l’état avant et après chaque action afin
d’éviter les fausses confirmations. Les messages peuvent être fermés
manuellement et disparaissent automatiquement après quatre secondes.

### Classement Fantasy

Ouvrir `/leaderboard` ou choisir Fantasy puis Classement Fantasy.
Le mode démo compare le coach de démonstration à trois adversaires fictifs.
Les comptes inscrits ont leur propre ligue commune au même navigateur et
à la même origine. Seuls les pseudos, tailles d’effectif, rangs et scores
apparaissent dans le tableau. Les équipes incomplètes participent avec
leurs titulaires disponibles.

Choisir J1 pour retrouver le score de Mon équipe, puis Cumul pour additionner
les trois simulations. Le calcul applique le barème Fantasy à la composition
actuelle pour chaque journée. Modifier le onze ou les brassards recalcule
les trois journées, sans historique figé. À points égaux, les coachs partagent
le rang et sont présentés par pseudo. Le podium affiche les trois premiers
coachs du tableau. Vérifier avec `node --test tests/leaderboard.test.js`.

### Comptes de démonstration

Ouvrir Fantasy en visiteur pour accéder à la connexion. « Continuer en
mode démo » retrouve l’ancienne équipe. Pour tester un autre coach, se
déconnecter depuis Mon profil, puis créer un compte avec une adresse
fictive et un mot de passe réservé à cette démonstration. Le pseudo est
modifiable dans le profil. Chaque compte démarre avec un effectif vide.

La session et les équipes sont locales au navigateur et à la même origine.
Utiliser localhost, 127.0.0.1 ou HTTPS pour Web Crypto. Le formulaire
utilise PBKDF2 et ne conserve pas le mot de passe en clair. Le contrôle
des routes est une simulation côté client sans protection serveur.
Ne pas saisir de données personnelles ni de véritable mot de passe.

### Expliquer Redux Toolkit avec Fantasy

1. Dans `src/main.jsx`, le composant `Provider` rend le store accessible
   à toutes les pages, même après un changement de route.
2. Sur une fiche joueur, `dispatch(addPlayer(player.id))` envoie une action.
3. Dans `src/store/fantasySlice.js`, le reducer vérifie les limites de
   poste, de club et de budget avant d’ajouter l’identifiant à la sélection.
4. Les composants lisent le résultat avec `useSelector`. Les sélecteurs
   calculent le budget, les remplaçants et les points à partir de la sélection.
5. Dans `src/store/store.js`, un abonnement sauvegarde les identifiants
   ordonnés et les deux brassards dans localStorage sous une clé par compte.
   Le mode démo conserve la clé historique `players-hub-v1`.
   Le store restaure ces valeurs au démarrage. Les filtres restent dans l’URL.

Pour la démonstration, changer le capitaine, observer les points puis
actualiser la page. Les tests de ce parcours se lancent avec
`node --test tests/store.test.js`.

La rubrique Onze type propose trois simulations, par exemple
`/team-of-the-week?week=2`. Le classement utilise les points Fantasy
hors bonus du capitaine. Les 40 joueurs sont triés par score décroissant
puis par nom. Les absents sont écartés avant la sélection en 4-3-3.
La première journée est commune à Fantasy. Les deux autres servent à
montrer comment une variation des performances modifie la sélection.

Dans Matchs, combiner compétition, journée ou phase, date et club.
Exemple pour la finale européenne de Paris, `/matches?league=cl&round=Finale`.
Les 2 283 résultats de 2024–2025 proviennent des archives locales
[championnats](https://github.com/openfootball/football.json/tree/master/2024-25)
et [coupes européennes](https://github.com/openfootball/champions-league/tree/master/2024-25)
de OpenFootball, hors qualifications et barrages nationaux de maintien.
Les dix scores manquants de Serie A (J38) sont issus des calendriers ESPN.
La commande `node scripts/results.js` reconstruit results.json depuis ces
archives figées. Les tirs au but sont affichés séparément du score du match.

Depuis les classements ou un match, sélectionner un club (ex. `/clubs/359`)
et filtrer son effectif par poste. Les flèches ouvrent les 40 fiches détaillées.
Les 96 clubs classés et les deux clubs supplémentaires du calendrier sont
dans `src/data/clubs.json`. Pour reconstruire ce fichier depuis ESPN avec
PowerShell 7, lancer `./scripts/clubs.ps1` depuis la racine avec Internet.
Le stade est celui qui apparaît le plus souvent à domicile en championnat
en 2024–2025. Les effectifs sont ceux publiés par ESPN pour cette saison.

Dans Classements, choisir un championnat pour consulter le classement
final 2024–2025 des cinq grandes ligues (96 clubs). Exemple de lien direct
pour La Liga : `/rankings?league=esp.1`. Les données de `src/data/tables.json`
proviennent de `https://site.api.espn.com/apis/v2/sports/soccer/{code}/standings?season=2024`.
Le rang fourni par ESPN départage les égalités. La différence de buts est
calculée à partir des buts marqués et encaissés. Sur téléphone, le tableau
compact conserve le rang, le club, les matchs joués, la différence et les points.
L’onglet Joueurs conserve les statistiques de démonstration.

Dans Joueurs, chercher « mbappe » puis ouvrir la fiche `/players/mbappe`.
React Router lit le nom dans l’URL et conserve la recherche dans `?q=`.
Les fiches utilisent les effectifs ESPN 2024–25 stockés dans `src/data/bios.json`.
La taille est arrondie au centimètre après conversion des pouces. L’âge est
calculé à la date de consultation. Les performances et prix sont simulés.
Pour un hébergement statique, rediriger les routes React vers `index.html`.

Les portraits proviennent de [FotMob](https://www.fotmob.com/) et les
écussons de [ESPN](https://www.espn.com/soccer/). Les identifiants de
`src/data/media.js` correspondent aux fichiers locaux dans `public/portraits`
et `public/clubs`. Les équipes de démonstration reprennent les effectifs
2024–2025. Les portraits peuvent provenir d’autres saisons.

Avec Node.js 24, lancer `npm ci`, puis `npm run dev` pour React en JSX.
Seul Vite est nécessaire. Les anciens services Express sont conservés hors du
parcours de démonstration. Le mode démo ne requiert ni compte personnel ni jeton.

Vérifier chaque étape avec `npm run lint`, `npm test` et `npm run build`.
Pour la démonstration, filtrer les matchs, rechercher « mbappe », consulter
les meilleurs buteurs puis essayer une équipe complète dans Fantasy.
Changer le capitaine, promouvoir un remplaçant puis recharger la page.
La sélection est sauvegardée dans localStorage sur la même origine.
Les exemples de src/data/demo.js sont fictifs. Le classement des joueurs
ne représente pas un classement Fantasy partagé. La journée 1 est simulée
localement et recalculée à chaque modification du onze. Pour tester le
remplacement du capitaine, choisir Mac Allister (absent) et un vice-capitaine.
Il n’y a pas de comptes en ligne ni de cumul de saison.
