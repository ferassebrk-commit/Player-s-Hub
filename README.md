![Player’s Hub — React · Redux Toolkit · Vite](readme-cover.svg)

# Player’s Hub

**40 joueurs disponibles · 15 places · 100 M de budget virtuel**

Explorer les résultats du football européen, comparer les joueurs et composer un onze en **4-3-3**. Le mode démo permet de tester la simulation avec trois adversaires fictifs.

![Accueil et constitution du onze Fantasy](readme-preview.png)

## Premier défi

Recruter deux gardiens, cinq défenseurs, cinq milieux et trois attaquants, avec au maximum trois joueurs du même club. Promouvoir ensuite un remplaçant et observer quel titulaire rejoint le banc.

| Action | Gardien | Défenseur | Milieu | Attaquant |
| --- | ---: | ---: | ---: | ---: |
| But | 6 | 6 | 5 | 4 |
| Passe décisive | 3 | 3 | 3 | 3 |

[Barème complet et règles du marché](docs/fantasy-rules.md)

## Développer avec Node.js 24

```sh
npm ci
npm run dev
```

Ouvrir l’adresse affichée par Vite. Pour vérifier le code et lancer la présentation locale, arrêter le serveur puis exécuter

```sh
npm run check
npm run demo
```

`check` enchaîne le lint, les tests et la compilation. La [soutenance](http://127.0.0.1:4180/soutenance) se lance ensuite sur le port 4180.

## Repères techniques

- [Tests Fantasy](tests/fantasy.test.js) et [classement](tests/leaderboard.test.js) pour examiner les règles.
- [Audit fonctionnel](docs/audit.md) et [scénario de soutenance](docs/soutenance.md) pour préparer la démonstration.
- Les comptes de simulation partagent une ligue dans le même navigateur. Tester avec ce même navigateur pour retrouver les données locales.

---

[Consulter le document de départ · GUIDE-REACT.md](GUIDE-REACT.md)
