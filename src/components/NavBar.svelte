<!--
  NavBar.svelte : la barre latérale (logo, liste des conversations, création).
  Pour l'instant c'est de l'affichage statique : aucune donnée, aucune logique.
-->
<script>
  import ConversationNew from "./ConversationNew.svelte";
  import ConversationOption from "./ConversationOption.svelte";
  import Logo from "./Logo.svelte";
  import {
    createConversation,
    deleteConversation,
    getConversations,
    updateConversation,
  } from "../pocketbase.js";
  let { onSelect, activeID } = $props();
  let conversations = $state([]);

  //charge la liste des conversations qui vient de pocketbase
  const loadConversation = async () => {
    conversations = await getConversations();
  };
  $effect(() => {
    loadConversation();
  });
  //Appelle createConversation(), puis ajoute la conversation à la liste affichée
  const addConversation = async (title) => {
    // 1. On crée en base D'ABORD : Pocketbase nous renvoie l'objet avec son id
    const newConversation = await createConversation(title);
    conversations.push(newConversation);
  };

  const removeConversation = async (id) => {
    await deleteConversation(id);
    conversations = conversations.filter(
      (conversation) => conversation.id !== id,
    );
  };

  const renameConversation = async (newTitle, id) => {
    await updateConversation(newTitle, id);
    const conversation = conversations.find((c) => c.id === id);
    conversation.title = newTitle;
  };
</script>

<nav class="navbar">
  <Logo />
  <h2 class="navbar__title">Conversations</h2>
  <!-- Liste écrite en dur (3 fois le même composant).
       Plus tard : un tableau $state + {#each}, comme pour les messages dans App. -->
  <ul class="conversations">
    {#each conversations as conversation}
      <ConversationOption
        title={conversation.title}
        id={conversation.id}
        onDelete={removeConversation}
        onRename={renameConversation}
        {onSelect}
       active = {conversation.id === activeID} 

      />
    {/each}
  </ul>
  <ConversationNew onCreate={addConversation} />
</nav>

<style>
  .navbar {
    display: flex;
    flex-direction: column;
    flex: 1;
    gap: var(--space-6);
  }
</style>
