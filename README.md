<<<<<<< HEAD
# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some Oxlint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is enabled on this template. See [this documentation](https://react.dev/learn/react-compiler) for more information.

Note: This will impact Vite dev & build performances.
You can also try [the experimental native React Compiler support in plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react/README.md#rust-react-compiler) by using `compiler: true` in the plugin options instead of using the Babel plugin.

## Expanding the Oxlint configuration

If you are developing a production application, we recommend enabling type-aware lint rules by installing `oxlint-tsgolint` and editing `.oxlintrc.json`:

```json
{
  "$schema": "./node_modules/oxlint/configuration_schema.json",
  "plugins": ["react", "typescript", "oxc"],
  "options": {
    "typeAware": true
  },
  "rules": {
    "react/rules-of-hooks": "error",
    "react/only-export-components": ["warn", { "allowConstantExport": true }]
  }
}
```

See the [Oxlint rules documentation](https://oxc.rs/docs/guide/usage/linter/rules) for the full list of rules and categories.
=======
[README.md](https://github.com/user-attachments/files/33925130/README.md)
<div align="center">

# ⚽ PLAYER'S HUB

**Football Analytics & Fantasy Football**

Une plateforme moderne pour suivre le football européen, explorer les statistiques et créer une équipe Fantasy.

![React](https://img.shields.io/badge/React-Vite-61DAFB?style=flat-square&logo=react&logoColor=111827)
![Laravel](https://img.shields.io/badge/Laravel-REST%20API-FF2D20?style=flat-square&logo=laravel&logoColor=white)
![MySQL](https://img.shields.io/badge/MySQL-Database-4479A1?style=flat-square&logo=mysql&logoColor=white)
![Status](https://img.shields.io/badge/Status-In%20Development-22C55E?style=flat-square)

</div>

## 🎯 À propos

Player's Hub est un projet full-stack développé par une équipe de trois personnes. Il centralise les résultats, classements et statistiques du football européen et propose un mode Fantasy Football avec équipes sauvegardées, points calculés côté serveur et classement partagé.

## ✨ Fonctionnalités prévues

- 📊 Dashboard footballistique.
- 🏆 Huit compétitions européennes ciblées.
- ⚽ Matchs, résultats et calendriers.
- 👤 Profils et statistiques des joueurs.
- 🥇 Classements des buteurs, passeurs et gardiens.
- ⭐ Team of the Week et joueur de la semaine/mois.
- 🧙 Fantasy Football avec budget, composition et capitaine.
- 📈 Calcul des points et classement multi-utilisateur.
- 🔐 Authentification et profils.
- 📱 Interface responsive.

> La disponibilité des compétitions et statistiques dépendra du fournisseur de données retenu.

## 🛠️ Stack technique

| Partie | Technologies |
|---|---|
| Frontend | React, Vite, React Router, Redux Toolkit |
| UI / Data viz | CSS, Lucide React, Recharts |
| Backend | Laravel REST API, Laravel Sanctum |
| Base de données | MySQL |
| Collaboration | Git, GitHub Issues, Pull Requests |

## 🎨 Identité visuelle

| Rôle | Couleur |
|---|---|
| Fond | `#0B1220` |
| Cartes | `#111827` |
| Surface secondaire | `#1F2937` |
| Accent vert | `#22C55E` |
| Texte principal | `#F9FAFB` |
| Texte secondaire | `#9CA3AF` |

## 📁 Structure du dépôt

```text
players-hub/
├── frontend/
├── backend/
├── docs/
│   ├── cahier-des-charges.md
│   ├── database-schema.md
│   ├── api-documentation.md
│   └── fantasy-rules.md
├── .gitignore
└── README.md
```

## 🚀 Démarrage

Les instructions d'installation seront complétées après l'initialisation des projets frontend et backend.

Les variables d'environnement devront être configurées localement à partir des fichiers d'exemple. Ne publiez jamais vos clés API ou mots de passe.

## 👥 Équipe

Projet réalisé par trois développeurs. Les responsabilités, tâches et contributions seront suivies dans GitHub Issues, GitHub Projects et les Pull Requests.

## 📚 Documentation

- [Cahier des charges](docs/cahier-des-charges.md)
- [Modèle de données](docs/database-schema.md) *(à compléter)*
- [Documentation API](docs/api-documentation.md) *(à compléter)*
- [Règles Fantasy](docs/fantasy-rules.md) *(à compléter)*

## 📌 Statut

**En préparation** — le périmètre, le design system, l'architecture et les règles Fantasy sont en cours de validation.

---

<div align="center">

**PLAYER'S HUB — One game. Real stats. Your team.**

</div>
>>>>>>> a73e6839171906cbb253c6727af3060183ce88d6
