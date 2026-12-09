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
  let conversations = $state([]);
  let messageEl = $state();
  let API_KEY = $state(localStorage.getItem("API_KEY") ?? "");

  // Se relance automatiquement à chaque nouveau message
  $effect(() => {
    // On LIT conversations.length : c'est ce qui dit à Svelte
    // "relance cet effet quand le nombre de messages change".
    conversations.length;
    // On descend tout en bas de la zone qui défile.
    if (!messageEl) return;
    messageEl.scrollTo({ top: messageEl.scrollHeight, behavior: "smooth" });
  });

  const setUserApiKey = (apiKey) => {
    API_KEY = apiKey;
    localStorage.setItem("API_KEY", API_KEY);
  };

  const loadHistory = async () => {
    const messages = await getMessages();
    conversations = messages.map((m) => ({ role: m.role, content: m.content }));
  };
$effect(() => {
  if (API_KEY === "") return;
  loadHistory();
});
  // Appelée par QuestionArea quand l'utilisateur envoie un message.
  // "async" car on doit attendre la réponse de l'IA (await).
  const addConversation = async (conversation) => {
    // 1. On ajoute TON message ({ role: "user", ... }) au tableau
    //    → il s'affiche tout de suite grâce à $state.
    conversations.push(conversation);
    await saveMessage(conversation);
    // 2. On envoie tout l'historique à l'IA et on attend sa réponse.
    //    "response" vaut { role: "assistant", content: "..." }.
    const response = await sendMessage(conversations, API_KEY);
    await saveMessage(response);
    // 3. On ajoute la réponse de l'IA au tableau → elle s'affiche à son tour.
    conversations.push(response);
  };
</script>

<div class="app">
  {#if API_KEY === ""}
    <AskApi {setUserApiKey} />
  {:else}
    <!-- Colonne de gauche : logo + liste des conversations -->
    <aside class="sidebar"><NavBar /></aside>

    <!-- Colonne de droite : le chat -->
    <main class="chat">
      <div class="message" bind:this={messageEl}>
        <div class="messages__list">
          <!-- {#each} = une boucle : pour chaque objet du tableau "conversations",
             on crée un composant Message en lui passant son rôle et son texte
             (ce sont ses "props", comme des attributs HTML). -->
          {#each conversations as conversation}
            <Message role={conversation.role} content={conversation.content} />
          {/each}
        </div>
      </div>
      <div class="chat__input">
        <!-- On donne à QuestionArea la fonction addConversation sous le nom "onSend".
             QuestionArea ne sait pas ce qu'elle fait : il l'appelle juste au submit.
             C'est comme ça qu'un enfant "remonte" une info au parent. -->
        <QuestionArea onSend={addConversation} />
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
