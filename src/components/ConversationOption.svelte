<!--
  ConversationOption.svelte : une ligne de la liste des conversations.
  Elle ne parle pas à PocketBase : elle prévient la NavBar avec les fonctions
  reçues en props (onSelect, onRename, onDelete), en leur donnant SON id.
-->
<script>
  // 1. Props reçues de la NavBar
  let { title, id, onDelete, onRename, onSelect, active } = $props();

  // 2. États locaux (ne concernent que cette ligne)
  let isEditing = $state(false); // true = on affiche le champ de saisie à la place du titre
  let inputText = $state(""); // texte du champ de renommage

  // 3. Fonctions
  // Rappel : on les passe à onclick SANS parenthèses (onclick={handleDelete}).
  // Avec onclick={onDelete(id)}, la suppression se lancerait dès l'affichage.

  const handleSelect = () => onSelect(id);

  const handleDelete = () => onDelete(id);

  // Clic sur le crayon : on préremplit le champ avec le titre actuel
  const startEditing = () => {
    inputText = title;
    isEditing = true;
  };

  // Touche Entrée dans le champ : on envoie le nouveau titre et on ferme le champ
  const handleRename = (event) => {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      onRename(inputText, id);
      isEditing = false;
    }
  };
</script>

<li class="conversation" class:conversation--active={active}>
  <!-- « ajoute la classe conversation--active si active est vrai ».-->
  {#if isEditing}
    <input
      type="text"
      placeholder={title}
      bind:value={inputText}
      onkeydown={handleRename}
    />
  {:else}
    <!-- Le titre : un clic rend cette conversation active -->
    <button class="conversation__link" onclick={handleSelect}>{title}</button>

    <!-- Les boutons d'action, visibles au survol (voir le CSS plus bas).
       Les icônes sont des SVG dessinés directement dans le HTML. -->
    <div class="conversation__actions">
      <!-- Bouton "Renommer" (Update) -->
      <button
        class="icon-btn"
        aria-label="Renommer la conversation"
        onclick={startEditing}
      >
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
        >
          <path d="M12 20h9" /><path
            d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"
          />
        </svg>
      </button>
      <!-- Bouton "Supprimer" (Delete) -->
      <button
        class="icon-btn icon-btn--danger"
        aria-label="Supprimer la conversation"
        onclick={handleDelete}
      >
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
        >
          <path d="M3 6h18" /><path d="M8 6V4h8v2" /><path
            d="M19 6l-1 14H6L5 6"
          />
        </svg>
      </button>
    </div>
  {/if}
</li>

<style>
  .conversation {
    display: flex;
    align-items: center;
    gap: var(--space-1);
    width: 100%;
    padding: var(--space-1) var(--space-1) var(--space-1) var(--space-3);
    border-radius: var(--radius-sm);
    transition: background var(--transition);
  }

  .conversation__link {
    flex: 1;
    min-width: 0;
    padding: var(--space-2) 0;
    color: inherit;
    font-size: var(--text-sm);
    text-decoration: none;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    background: none;
    border: none;
    text-align: left;
    font: inherit;
    cursor: pointer;
  }

  .conversation__actions {
    display: flex;
    gap: 2px;
    opacity: 0;
    transition: opacity var(--transition);
  }
  .conversation:hover {
    background: var(--color-hover);
  }
  .conversation--active {
    background: var(--color-primary-soft);
  }

  .conversation:hover .conversation__actions,
  .conversation:focus-within .conversation__actions {
    opacity: 1;
  }

  /* Sur mobile (pas de survol possible), les actions restent visibles */
  @media (hover: none) {
    .conversation__actions {
      opacity: 1;
    }
  }

  .icon-btn {
    display: grid;
    place-items: center;
    width: 28px;
    height: 28px;
    border: none;
    border-radius: var(--radius-sm);
    background: transparent;
    color: var(--color-text-muted);
    cursor: pointer;
    transition:
      background-color var(--transition),
      color var(--transition);
  }

  .icon-btn:hover {
    background-color: var(--color-hover);
    color: var(--color-text);
  }

  .icon-btn--danger:hover {
    color: var(--color-danger);
  }

  .icon-btn:focus-visible {
    outline: none;
    box-shadow: var(--focus-ring);
  }
</style>
