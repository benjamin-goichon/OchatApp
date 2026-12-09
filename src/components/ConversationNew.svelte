<!--
  ConversationNew.svelte : champ + bouton pour créer une conversation.
  Statique pour l'instant : le bouton ne fait encore rien.
  Futur CRUD → le "Create" des conversations (même principe que QuestionArea :
  un $state relié à l'input avec bind:value, et une fonction reçue du parent en prop).
-->
<script>
  let { onCreate } = $props();
  let title = $state("");

  const handleCreate = () => {
    const text = title.trim();
    if (text === "") return;
    onCreate(text);
    title = "";
  };
</script>

<div class="newConversation">
  <input
    type="text"
    name="newconv"
    id="newconv"
    placeholder="Nouvelle conversation"
    bind:value={title}
  />
  <button class="create" onclick={handleCreate}>Créer</button>
</div>

<style>
  .newConversation {
    margin-top: auto;
    display: flex;
    flex-direction: column;
    align-items: center;
    width: 100%;
    gap: var(--space-3);
    border-radius: var(--radius-md);
  }

  #newconv {
    width: 90%;
    height: 44px;
    padding: 0 var(--space-4);
    border: 1px solid var(--color-border);
    border-radius: var(--radius-pill);
    background-color: var(--color-surface);
    color: var(--color-text);
    font-family: var(--font-ui);
    font-size: var(--text-base);
    transition:
      border-color var(--transition),
      box-shadow var(--transition);
  }

  #newconv::placeholder {
    color: var(--color-text-muted);
  }

  #newconv:hover {
    border-color: var(--color-text-muted);
  }

  #newconv:focus-visible {
    outline: none;
    border-color: var(--color-primary);
    box-shadow: var(--focus-ring);
  }
  .create {
    width: 90%;
    height: 44px;
    border: none;
    border-radius: var(--radius-pill);
    background-color: var(--color-primary);
    color: var(--color-on-primary);
    font-family: var(--font-ui);
    font-size: var(--text-base);
    font-weight: 600;
    cursor: pointer;
    transition:
      background-color var(--transition),
      transform var(--transition);
  }
  .create:hover {
    background-color: var(--color-primary-hover);
  }
  .create:active {
    transform: scale(0.98);
  }
  .create:focus-visible {
    outline: none;
    box-shadow: var(--focus-ring);
  }
</style>
