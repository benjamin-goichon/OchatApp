<!--
  App.svelte : le composant racine (le "chef d'orchestre").
  C'est lui qui GARDE les données (la liste des messages) et qui
  les distribue aux composants enfants.
-->
<script>
  // On importe les composants enfants pour pouvoir les utiliser comme des balises.
  import Message from "./components/Message.svelte";
  import NavBar from "./components/NavBar.svelte";
  import QuestionArea from "./components/QuestionArea.svelte";
  // Les accolades { } = import "nommé" : on prend la fonction exportée par ai.js.
  import { sendMessage } from "./ai.js";
  import { getMessages, saveMessage, createConversation } from "./pocketbase.js";
  import AskApi from "./components/AskApi.svelte";

  let messages = $state([]);
  let messageEl = $state();
  let API_KEY = $state(localStorage.getItem("API_KEY") ?? "");
  // La liste des conversations : partagée avec la NavBar grâce à bind:conversations
  let conversations = $state([]);
  // L'id de la conversation affichée (null = aucune conversation sélectionnée).
  let activeConversationId = $state(null);

  // Descend en bas du chat à chaque nouveau message
  $effect(() => {
    // On LIT messages.length : c'est ce qui dit à Svelte
    // "relance cet effet quand le nombre de messages change".
    messages.length;
    // On descend tout en bas de la zone qui défile.
    if (!messageEl) return;
    messageEl.scrollTo({ top: messageEl.scrollHeight, behavior: "smooth" });
  });

  // Message affiché sur l'écran de la clé API quand l'ancienne a été refusée
  let apiKeyError = $state("");

  // Garde la clé API dans le state et dans le localStorage
  const setUserApiKey = (apiKey) => {
    API_KEY = apiKey;
    localStorage.setItem("API_KEY", API_KEY);
    apiKeyError = ""; // nouvelle clé → on efface l'ancien message d'erreur
  };

  // Oublie la clé refusée : API_KEY redevient "" → l'écran AskApi réapparaît
  const forgetApiKey = () => {
    API_KEY = "";
    localStorage.removeItem("API_KEY");
    apiKeyError = "Ta clé API a été refusée. Entre une clé valide.";
  };

  // Charge les messages d'une conversation (ou vide le chat si aucune n'est sélectionnée)
  const loadHistory = async (conversationId) => {
    if (conversationId === null) {
      messages = [];
      return;
    }
    const records = await getMessages(conversationId);
    messages = records.map((m) => ({ role: m.role, content: m.content }));
  };

  // Appelée par la NavBar quand on clique sur une conversation (ou avec null
  // quand on supprime la conversation ouverte) : on la rend active et on charge
  // ses messages. C'est le SEUL endroit où on charge des messages depuis la base.
  const selectConversation = (conversationId) => {
    activeConversationId = conversationId;
    loadHistory(conversationId);
  };

  // Appelée par QuestionArea quand l'utilisateur envoie un message.
  // "async" car on doit attendre PocketBase et la réponse de l'IA (await).
  const addMessage = async (message) => {
    // 1. On ajoute TON message ({ role: "user", ... }) au tableau
    //    → il s'affiche tout de suite (et l'écran d'accueil disparaît).
    messages.push(message);

    // try / catch : si UNE des étapes suivantes lance une erreur (throw),
    // on saute directement dans le catch au lieu de planter en silence.
    try {
      // 2. Pas encore de conversation ? On en crée une automatiquement.
      if (activeConversationId === null) {
        const newConversation = await createConversation("Nouvelle discussion");
        conversations.push(newConversation); // → elle apparaît dans la NavBar
        activeConversationId = newConversation.id; // → elle devient active
      }

      // 3. On sauvegarde ton message dans cette conversation.
      await saveMessage(message, activeConversationId);

      // 4. On envoie l'historique à l'IA et on attend sa réponse.
      //    On retire les bulles d'erreur : elles ne font pas partie de la conversation
      //    (et l'API refuserait le rôle "error").
      const history = messages.filter((m) => m.role !== "error");
      const response = await sendMessage(history, API_KEY);
      await saveMessage(response, activeConversationId);

      // 5. On ajoute la réponse de l'IA au tableau → elle s'affiche à son tour.
      messages.push(response);
    } catch (error) {
      // 401 = l'API d'IA refuse la clé → on la redemande
      if (error.status === 401) {
        forgetApiKey();
        return;
      }
      // Toute autre erreur → une bulle rouge dans le chat (non sauvegardée en base)
      messages.push({
        role: "error",
        content: `Oups, quelque chose s'est mal passé : ${error.message}`,
      });
    }
  };
</script>

<div class="app">
  {#if API_KEY === ""}
    <AskApi {setUserApiKey} error={apiKeyError} />
  {:else}
    <!-- Colonne de gauche : logo + liste des conversations -->
    <aside class="sidebar">
      <NavBar
        bind:conversations
        onSelect={selectConversation}
        activeId={activeConversationId}
      />
    </aside>

    <!-- Colonne de droite : le chat -->
    <main class="chat">
      <div class="message" bind:this={messageEl}>
        <!-- Aucun message (démarrage ou conversation vide) → écran d'accueil -->
        {#if messages.length === 0}
          <div class="welcome__message">Salut ! Tu as une question à me poser ?</div>
        {:else}
          <div class="messages__list">
            <!-- {#each} = une boucle : pour chaque objet du tableau "messages",
                 on crée un composant Message en lui passant son rôle et son texte
                 (ce sont ses "props", comme des attributs HTML). -->
            {#each messages as message}
              <Message role={message.role} content={message.content} />
            {/each}
          </div>
        {/if}
      </div>
      <div class="chat__input">
        <!-- On donne à QuestionArea la fonction addMessage sous le nom "onSend".
             QuestionArea ne sait pas ce qu'elle fait : il l'appelle juste au submit.
             C'est comme ça qu'un enfant "remonte" une info au parent. -->
        <QuestionArea onSend={addMessage} />
      </div>
    </main>
  {/if}
</div>

<style>
  /* Toute la fenêtre, sans scroll global */
  .app {
    display: flex;
    height: 100dvh;
    overflow: hidden;
  }

  /* Colonne de gauche */
  .sidebar {
    width: 260px;
    flex-shrink: 0; /* ne se tasse jamais */
    display: flex;
    flex-direction: column;
    padding: var(--space-4);
    background: var(--color-sidebar);
    border-right: 1px solid var(--color-border);
    overflow-y: auto; /* scroll si beaucoup de conversations */
  }

  /* Colonne de droite : messages en haut, saisie en bas */
  .chat {
    min-height: 0;
    flex: 1;
    min-width: 0; /* évite les débordements avec du texte long */
    display: flex;
    flex-direction: column;
    background: var(--color-bg);
  }

  /* Seule cette zone défile */
  .message {
    flex: 1;
    overflow-y: auto;
    padding: var(--space-6) var(--space-4);
  }

  .welcome__message {
    display: grid;
    place-items: center;
    min-height: 100%;
    font-size: var(--leading);
    color: var(--color-text);
  }
  /* Colonne de lecture centrée, comme dans les apps d'IA */
  .messages__list {
    max-width: var(--chat-max-width);
    margin: 0 auto;
    display: flex;
    flex-direction: column;
    gap: var(--space-6);
  }

  /* Saisie collée en bas */
  .chat__input {
    padding: var(--space-3) var(--space-4) var(--space-6);
  }

  /* Téléphone : la barre latérale devient un en-tête en haut de l'écran
     (le menu déroulant est géré dans NavBar.svelte) */
  @media (max-width: 768px) {
    .app {
      flex-direction: column; /* header au-dessus, conversation en dessous */
    }

    .sidebar {
      width: 100%;
      padding: var(--space-2) var(--space-4);
      border-right: none;
      border-bottom: 1px solid var(--color-border);
      overflow: visible;
    }
  }
</style>
