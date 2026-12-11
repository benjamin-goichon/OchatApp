# Ochat

Une application de chat avec une IA, façon ChatGPT : on pose des questions, l'IA répond, et les conversations sont sauvegardées pour être reprises plus tard.

Projet réalisé en formation, avec **Svelte 5**, **Vite** et **PocketBase**.

## Fonctionnalités

- Discuter avec une IA (les réponses en Markdown sont mises en forme).
- Créer, renommer, supprimer et rouvrir des conversations.
- Démarrer une discussion directement depuis l'écran d'accueil : la conversation « Nouvelle discussion » est créée au premier message.
- Saisir sa clé API au premier lancement (gardée dans le `localStorage`). Si l'API la refuse, l'application la redemande.
- Interface responsive : sur mobile, la liste des conversations devient un menu déroulant.
- Thème clair et sombre (suit le réglage du système).

## Prérequis

- **Node.js** et npm (projet testé avec Node.js 26).
- **PocketBase 0.40.6** : le binaire n'est pas versionné, il faut le [télécharger](https://github.com/pocketbase/pocketbase/releases) et le placer dans le dossier `pocketbase/`.
- **Une API d'IA** compatible avec le format OpenAI (`/v1/chat/completions`), accessible sur `http://localhost:3001`, et une clé pour cette API.

## Installation et lancement

```bash
# 1. Installer les dépendances
npm install

# 2. Lancer PocketBase (dans un premier terminal)
./pocketbase/pocketbase serve

# 3. Lancer l'application (dans un second terminal)
npm run dev
```

Ouvre ensuite l'adresse affichée par Vite (en général `http://localhost:5173`) et saisis ta clé API.

Au premier lancement, PocketBase crée automatiquement les collections à partir des migrations de `pocketbase/pb_migrations/`. Il affiche aussi un lien pour créer un compte administrateur : l'interface d'administration est ensuite sur `http://127.0.0.1:8090/_/`.

| Service | Adresse | Configurée dans |
| --- | --- | --- |
| Application (Vite) | `http://localhost:5173` | — |
| PocketBase | `http://127.0.0.1:8090` | `src/pocketbase.js` |
| API d'IA | `http://localhost:3001` | `src/ai.js` |

## Scripts

| Commande | Rôle |
| --- | --- |
| `npm run dev` | Serveur de développement avec rechargement automatique |
| `npm run build` | Version de production dans `dist/` |
| `npm run preview` | Sert le contenu de `dist/` pour le tester |

## Structure du projet

```
src/
├── App.svelte                  Composant racine : garde les messages, les conversations
│                               et la conversation active
├── ai.js                       Appels à l'API d'IA
├── pocketbase.js               Appels à PocketBase (CRUD messages et conversations)
├── theme.css                   Variables CSS (couleurs, espacements, thème sombre)
├── markdown.css                Style des réponses de l'IA
└── components/
    ├── AskApi.svelte           Écran de saisie de la clé API
    ├── NavBar.svelte           Barre latérale (menu déroulant sur mobile)
    ├── ConversationOption.svelte  Une conversation : sélectionner, renommer, supprimer
    ├── ConversationNew.svelte  Champ de création d'une conversation
    ├── Message.svelte          Une bulle de message
    ├── QuestionArea.svelte     Zone de saisie de la question
    └── Logo.svelte
pocketbase/
└── pb_migrations/              Schéma de la base (versionné)
```

## Comment ça marche

Le code suit trois règles :

- **Les fichiers `.js` parlent aux serveurs**, et c'est tout : `ai.js` pour l'IA, `pocketbase.js` pour la base.
- **Les composants parents gardent les données** (`$state`). `App` garde les messages, les conversations et l'id de la conversation active, et partage la liste des conversations avec `NavBar` via `bind:conversations`.
- **Les composants enfants remontent les actions** en appelant des fonctions reçues en props (`onSelect`, `onRename`, `onDelete`, `onSend`…).

Quand on envoie un message, `addMessage` (dans `App.svelte`) :

1. affiche le message tout de suite ;
2. crée une conversation « Nouvelle discussion » si aucune n'est active ;
3. sauvegarde le message dans PocketBase ;
4. envoie l'historique à l'IA, puis sauvegarde et affiche sa réponse.

En cas d'erreur, une bulle rouge s'affiche dans le chat. Une erreur 401 (clé refusée) ramène à l'écran de saisie de la clé.

## Base de données

| Collection | Champs | Remarque |
| --- | --- | --- |
| `Conversations` | `title`, `created`, `updated` | |
| `Messages` | `role` (`user` ou `assistant`), `content`, `conversation`, `created`, `updated` | `conversation` est une relation vers `Conversations`, avec suppression en cascade |

## Limites connues

- **Pas d'authentification** : les règles d'API de PocketBase sont ouvertes. Toute personne qui accède au serveur peut lire, modifier ou supprimer les conversations. À n'utiliser qu'en local.
- **Adresses écrites en dur** dans `src/ai.js` et `src/pocketbase.js` : pas encore de variables d'environnement.
- Si on change de conversation pendant que l'IA répond, la réponse s'affiche dans la conversation ouverte (elle est pourtant sauvegardée dans la bonne).
- Si l'envoi échoue après la sauvegarde du message, ce message reste en base sans réponse.

## Journal de bord

Le déroulé du projet, jour par jour, est dans [`carnet-de-bord.md`](carnet-de-bord.md).
