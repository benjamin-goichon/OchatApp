# Carnet de bord

## Carnet de bord – Jour 1

Aujourd'hui, j'ai commencé par lire attentivement les énoncés et le cahier des charges du projet. J'ai repéré les attentes principales et les consignes à respecter.

### Ce que j'ai fait techniquement

- J'ai dessiné un wireframe de l'application (fichier `projet ochat.png`). J'ai pris le temps de bien le faire avant de coder.
- J'ai créé le projet Svelte en suivant les instructions.
- J'ai fait le ménage dans le dossier du projet pour repartir sur une base propre.
- J'ai lancé le projet et vérifié qu'il s'affichait correctement dans le navigateur.
- J'ai créé un dossier `components` pour organiser mes fichiers.
- J'ai créé plusieurs composants :
  - `Logo` : le logo de l'application ;
  - `Message` : les bulles de message et leur affichage ;
  - `NavBar` : la barre de navigation ;
  - `QuestionArea` : la zone où l'on tape sa question ;
  - `ConversationOption` et `ConversationNew` : les zones de choix et de création des conversations.
- J'ai fait l'intégration HTML/CSS de ces composants. J'en suis satisfait. Je me suis aidé de l'IA, surtout pour aller plus loin sur le design et le rendre plus beau.

### Ce que je voulais faire mais que je n'ai pas réussi à faire

J'aurais aimé terminer toute la partie JavaScript, c'est-à-dire les interactions entre mes différents composants. C'est encore difficile pour moi.

### Points bloquants

- Les **fonctions** et les **props** : j'ai encore beaucoup de mal avec ces notions, et c'est ce qui m'empêche pour l'instant de faire communiquer mes composants entre eux.
- En revanche, je n'ai pas eu besoin de retourner dans le repo du cours pour créer le projet Svelte : ça s'est fait tranquillement.

### Choix que j'ai faits

- J'ai pris le temps de dessiner le wireframe avant de coder.
- J'ai fait le ménage dans le dossier du projet pour partir sur une base propre.
- J'ai découpé l'interface en plusieurs petits composants.

### Ce que je referais différemment

Rien de particulier pour l'instant. Je pense avoir bien avancé aujourd'hui et être sur la bonne voie.

### Prochaines étapes

- Me concentrer sur les interactions entre tous les éléments (JavaScript, fonctions, props). J'aimerais avoir le déclic sur les fonctions pour que ça devienne plus naturel pour moi.
- Ajouter un bouton pour dérouler la navbar en vue mobile (je ne l'avais pas prévu dans le wireframe).
- Si j'ai le temps : créer une page d'accueil.

## Carnet de bord – Jour 2

Aujourd'hui, j'ai commencé par lire les consignes et les objectifs de la journée.

### Ce que j'ai fait techniquement

- J'ai peaufiné l'intégration HTML/CSS de l'application.
- J'ai appris à relier l'API d'IA à mon code :
  - j'ai utilisé `fetch` pour envoyer les questions et récupérer les réponses, et ça s'est bien passé ;
  - j'ai découvert les clés API et l'en-tête d'autorisation avec le `Bearer`.
- J'ai fait en sorte que la page défile automatiquement vers le bas quand un nouveau message apparaît, et que seule la zone de chat défile (pas toute la page).
- J'ai ajouté du style CSS pour afficher proprement les réponses de l'IA écrites en Markdown.
- J'ai différencié les bulles de message :
  - les bulles de l'IA sont rouge-orangé et collées à gauche ;
  - mes messages envoyés sont collés à droite.
- J'ai ajouté une pop-up à l'ouverture de l'application qui demande la clé API. Elle est enregistrée dans le `localStorage`, donc on n'a pas besoin de la retaper à chaque fois. J'en suis content, c'est très propre.

### Ce que je voulais faire mais que je n'ai pas eu le temps de faire

- Peaufiner la vue téléphone avec un menu burger qui, quand on appuie dessus, fait dérouler la navigation sur l'écran.
- Ajouter un bouton pour sélectionner une conversation et avoir une conversation active.

### Points bloquants

- Toujours les **fonctions** et les **props**. Ça avance petit à petit. Demain, avec les boutons modifier et supprimer, il y aura de nouvelles fonctions et de nouveaux props à écrire : à force, ça va rentrer.

### Bilan

Dans l'ensemble, ça se passe bien.

### Prochaines étapes

- Découvrir et utiliser PocketBase demain.
- En profiter pour finaliser les boutons modifier et supprimer des conversations avec PocketBase.
- Faire le menu burger pour la vue mobile et la sélection de la conversation active.
- Si ce n'est pas encore acquis d'ici là, faire des révisions centrées sur les fonctions et les props ce week-end.

## Carnet de bord – Jour 3

Aujourd'hui, je me suis occupé de la partie back-end du projet avec PocketBase, un CMS headless.

### Ce que j'ai fait techniquement

- J'ai installé une instance PocketBase dédiée au projet.
- J'ai créé deux collections :
  - `Messages` : tous les messages, ceux que j'envoie et les réponses de l'IA, bien différenciés grâce à leur rôle (`user` ou `assistant`) ;
  - `Conversations` : la liste des conversations.
- Chaque message est relié à une conversation par son ID (un champ relation dans PocketBase).
- J'ai séparé mon code en deux fichiers JavaScript :
  - `ai.js` (anciennement `api.js`) pour tout ce qui parle à l'IA ;
  - `pocketbase.js` pour tout ce qui parle à la base de données.
- J'ai écrit les requêtes vers PocketBase :
  - `saveMessage` : à chaque envoi, mon message est stocké dans PocketBase, puis la réponse de l'IA l'est aussi ;
  - `getMessages` : l'historique est rechargé au démarrage de l'application, une fois la clé API entrée (avec un `$effect`) ;
  - `createConversation` et `getConversations` : on peut créer une conversation depuis la sidebar et la liste s'affiche à partir de la base.
- J'ai branché la sidebar : `NavBar` charge et affiche les conversations, `ConversationNew` récupère le titre saisi et le remonte au parent par une prop, puis vide le champ.
- J'ai pris de l'avance sur le défi du jour 4, puisque les deux collections sont déjà en place et que la sidebar avance.

### Ce que j'ai compris aujourd'hui

J'ai enfin eu le déclic sur les props et sur l'organisation du code. Ça fonctionne en trio :

| Qui | Rôle |
|---|---|
| Les fichiers `.js` (`ai.js`, `pocketbase.js`) | Parlent aux serveurs, et c'est tout |
| Les composants parents (`App`, `NavBar`) | Possèdent les données (`$state`), appellent les fichiers `.js` et mettent à jour l'affichage |
| Les composants enfants (`QuestionArea`, `ConversationNew`, `AskApi`…) | Récupèrent ce que l'utilisateur tape et le remontent au parent grâce à une fonction reçue en prop |

Je comprends de mieux en mieux le cheminement et la logique de l'ensemble, et c'est le plus important.

### Points bloquants

Ce n'est plus la logique qui me bloque, mais surtout la syntaxe. Quelques erreurs qui m'ont pris du temps aujourd'hui :

- le chemin d'import : depuis `components/`, il faut `../pocketbase.js` et non `./pocketbase.js` ;
- la différence entre `fonction` et `fonction()` : `onclick={maFonction(x)}` s'exécute tout de suite, il faut écrire `onclick={() => maFonction(x)}`, et `title.trim` sans parenthèses ne renvoie pas le texte nettoyé ;
- `$props()` renvoie un objet : il faut écrire `let { title } = $props();` avec les accolades ;
- les erreurs 400 de PocketBase : j'ai appris à afficher le détail de la réponse dans la console pour savoir quel champ pose problème (ici, la relation obligatoire vers la conversation) ;
- la page qui se rechargeait en boucle : le dossier PocketBase est dans le projet, et Vite réagissait à chaque écriture dans la base. J'ai réglé ça dans la configuration de Vite.

À force de pratiquer, je serai plus à l'aise avec la syntaxe.

### Choix que j'ai faits

- Un fichier JavaScript par service (l'IA d'un côté, PocketBase de l'autre), plutôt que de tout mettre dans le même fichier.
- J'ai d'abord codé comme s'il n'y avait qu'une seule conversation, pour faire marcher l'enregistrement des messages avant de gérer plusieurs conversations.
- Pour créer une conversation, j'enregistre d'abord en base, puis j'affiche, car j'ai besoin de l'ID renvoyé par PocketBase.
- J'ai renommé mes fonctions pour qu'elles disent vraiment ce qu'elles font (`addMessage` dans `App`, `createConversation` dans `pocketbase.js`).

### Bilan

Une très bonne journée : le projet a beaucoup avancé, et surtout le déclic que j'attendais depuis le jour 1 est arrivé. Tout commence à bien s'aligner. Le projet est presque fini, et c'est un chouette projet.

### Prochaines étapes

- Relier vraiment chaque message à la conversation en cours.
- Rendre une conversation active : la mettre en avant dans la sidebar et, au clic, afficher les messages de cette conversation.
- Pouvoir renommer et supprimer les conversations (Update et Delete).
- Faire le menu déroulant pour la vue téléphone.
- Bonus, peut-être la semaine prochaine : une page d'accueil affichée à l'ouverture de l'appli. On irait dans les discussions pour retrouver les anciennes, et écrire un message créerait automatiquement une nouvelle discussion.
