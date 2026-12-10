<!--
  NavBar.svelte : la barre latérale (logo, liste des conversations, création).
  - La liste des conversations appartient à App : elle arrive ici avec bind:,
    donc chaque modification faite ici est aussi visible dans App (et inversement).
  - Elle gère le CRUD des conversations avec pocketbase.js.
  - Elle ne connaît pas les messages : quand on clique sur une conversation,
    elle prévient App avec onSelect(id).
  - Sur mobile, elle devient un en-tête avec un menu déroulant (isOpen).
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
  // $bindable : cette prop peut être liée au parent avec bind:conversations
  let { onSelect, activeId, conversations = $bindable([]) } = $props();

  let isOpen = $state(false); // menu ouvert ou fermé (sur mobile uniquement)

  // Charge toutes les conversations depuis PocketBase, une fois au démarrage
  const loadConversations = async () => {
    conversations = await getConversations();
  };

  $effect(() => {
    loadConversations();
  });

  // Appelée par ConversationOption avec SON id : on prévient App (onSelect),
  // puis on referme le menu (utile sur mobile pour voir les messages).
  const handleSelect = (id) => {
    onSelect(id);
    isOpen = false;
  };

  // Crée en base D'ABORD (PocketBase renvoie l'objet avec son id), puis l'ajoute à la liste
  const addConversation = async (title) => {
    const newConversation = await createConversation(title);
    conversations.push(newConversation);
  };

  // Supprime en base, puis retire la conversation de la liste affichée
  const removeConversation = async (id) => {
    await deleteConversation(id);
    conversations = conversations.filter(
      (conversation) => conversation.id !== id,
    );
    // Si c'était la conversation ouverte, on revient à l'écran d'accueil
    if (id === activeId) {
      onSelect(null);
    }
  };

  // Modifie le titre en base, puis dans la liste affichée
  const renameConversation = async (newTitle, id) => {
    await updateConversation(newTitle, id);
    const conversation = conversations.find((c) => c.id === id);
    conversation.title = newTitle;
  };
</script>

<nav class="navbar">
  <header class="navbar__header">
    <Logo />
    <button
      class="navbar__toggle"
      aria-label="Ouvrir le menu"
      aria-expanded={isOpen}
      onclick={() => (isOpen = !isOpen)}
    >
      <svg
        width="22"
        height="22"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
      >
        <path d="M3 6h18" /><path d="M3 12h18" /><path d="M3 18h18" />
      </svg>
    </button>
  </header>
  <div class="navbar__menu" class:navbar__menu--visible={isOpen}>
    <h2 class="navbar__title">Conversations</h2>
    <!-- (conversation.id) = la "clé" : elle permet à Svelte de savoir
         quel composant retirer quand on supprime une conversation. -->
    <ul class="conversations">
      {#each conversations as conversation (conversation.id)}
        <ConversationOption
          title={conversation.title}
          id={conversation.id}
          onDelete={removeConversation}
          onRename={renameConversation}
          onSelect={handleSelect}
          active={conversation.id === activeId}
        />
      {/each}
    </ul>
    <ConversationNew onCreate={addConversation} />
  </div>
</nav>

<style>
  .navbar {
    display: flex;
    flex-direction: column;
    flex: 1;
    gap: var(--space-6);
  }

  /* En-tête : logo à gauche, bouton menu à droite */
  .navbar__header {
    display: flex;
    align-items: center;
    justify-content: space-between;
  }

  /* Bouton menu : caché par défaut (ordinateur) */
  .navbar__toggle {
    display: none;
    place-items: center;
    width: 40px;
    height: 40px;
    border: none;
    border-radius: var(--radius-sm);
    background: transparent;
    color: var(--color-text);
    cursor: pointer;
    transition: background-color var(--transition);
  }

  .navbar__toggle:hover {
    background-color: var(--color-hover);
  }

  .navbar__toggle:focus-visible {
    outline: none;
    box-shadow: var(--focus-ring);
  }

  /* Contenu du menu : toujours visible sur ordinateur.
     Mêmes règles que .navbar pour que "Créer" reste collé en bas. */
  .navbar__menu {
    display: flex;
    flex-direction: column;
    flex: 1;
    gap: var(--space-6);
  }

  /* Téléphone : bouton visible, menu caché sauf s'il est ouvert */
  @media (max-width: 768px) {
    .navbar {
      gap: 0;
    }

    .navbar__toggle {
      display: grid;
    }

    /* Menu fermé : on ne le retire pas (display: none ne s'anime pas),
       on l'écrase à hauteur 0 et on le rend transparent. */
    .navbar__menu {
      max-height: 0;
      padding-top: 0;
      opacity: 0;
      overflow: hidden;
      visibility: hidden; /* plus atteignable au clavier quand il est fermé */
      transition:
        max-height 300ms ease,
        padding-top 300ms ease,
        opacity 200ms ease,
        visibility 300ms;
    }

    /* Menu ouvert : il "déplie" jusqu'à 60% de l'écran */
    .navbar__menu--visible {
      max-height: 60dvh; /* le chat reste visible en dessous */
      padding-top: var(--space-4);
      opacity: 1;
      overflow-y: auto; /* scroll si beaucoup de conversations */
      visibility: visible;
    }
  }

  /* Si l'utilisateur a demandé moins d'animations dans son système */
  @media (prefers-reduced-motion: reduce) {
    .navbar__menu {
      transition: none;
    }
  }
</style>
