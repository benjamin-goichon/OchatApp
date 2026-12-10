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
  import { getMessages, saveMessage } from "./pocketbase.js";
  import AskApi from "./components/AskApi.svelte";

  // $state = une variable "réactive" : quand elle change, Svelte met
  // automatiquement l'affichage à jour. Pas besoin de toucher au DOM à la main.
  // C'est un tableau de messages au format { role, content }.
  // Il commence vide : nouvelle conversation.
  let messages = $state([]);
  let messageEl = $state();
  let API_KEY = $state(localStorage.getItem("API_KEY") ?? "");
  let activeConversationId = $state(null);
  // Se relance automatiquement à chaque nouveau message
  //Descend en bas du chat à chaque nouveau message
  $effect(() => {
    // On LIT messages.length : c'est ce qui dit à Svelte
    // "relance cet effet quand le nombre de messages change".
    messages.length;
    // On descend tout en bas de la zone qui défile.
    if (!messageEl) return;
    messageEl.scrollTo({ top: messageEl.scrollHeight, behavior: "smooth" });
  });

  //Garde la clé API dans le state et dans le localStorage
  const setUserApiKey = (apiKey) => {
    API_KEY = apiKey;
    localStorage.setItem("API_KEY", API_KEY);
  };

  const selectConversation = (activeID) => {
    activeConversationId = activeID;
  };
  //Appelle getMessages(), puis remplit le tableau messages
  const loadHistory = async (activeConversationId) => {
    if (activeConversationId === null) {
      messages = [];
      return;
    } else {
      const fil = await getMessages(activeConversationId);
      messages = fil.map((m) => ({ role: m.role, content: m.content }));
    }
  };

  //Lance loadHistory() dès qu'une clé API existe
  $effect(() => {
    if (API_KEY === "") return;
    loadHistory(activeConversationId);
  });

  //Affiche ton message, le sauvegarde, demande la réponse à l'IA, puis la sauvegarde et l'affiche
  // Appelée par QuestionArea quand l'utilisateur envoie un message.
  // "async" car on doit attendre la réponse de l'IA (await).
  const addMessage = async (message) => {
    if (activeConversationId === null) return;
    // 1. On ajoute TON message ({ role: "user", ... }) au tableau
    //    → il s'affiche tout de suite grâce à $state.
    messages.push(message);
    await saveMessage(message, activeConversationId);
    // 2. On envoie tout l'historique à l'IA et on attend sa réponse.
    //    "response" vaut { role: "assistant", content: "..." }.
    const response = await sendMessage(messages, API_KEY);
    await saveMessage(response, activeConversationId);
    // 3. On ajoute la réponse de l'IA au tableau → elle s'affiche à son tour.
    messages.push(response);
  };
</script>

<div class="app">
  {#if API_KEY === ""}
    <AskApi {setUserApiKey} />
  {:else}
    <!-- Colonne de gauche : logo + liste des messages -->
    <aside class="sidebar">
      <NavBar onSelect={selectConversation} activeID={activeConversationId} />
    </aside>

    <!-- Colonne de droite : le chat -->
    <main class="chat">
      <div class="message" bind:this={messageEl}>
        <div class="messages__list">
          <!-- {#each} = une boucle : pour chaque objet du tableau "messages",
             on crée un composant Message en lui passant son rôle et son texte
             (ce sont ses "props", comme des attributs HTML). -->
          {#each messages as message}
            <Message role={message.role} content={message.content} />
          {/each}
        </div>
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
    overflow-y: auto; /* scroll si beaucoup de messages */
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

  /* Téléphone : on masque la barre latérale pour l'instant */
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
