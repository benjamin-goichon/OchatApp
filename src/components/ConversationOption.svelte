<!--
  ConversationOption.svelte : une ligne de la liste des conversations.
  Statique pour l'instant (titre écrit en dur, boutons sans action).
  Futur CRUD → le titre viendra d'une prop, "Renommer" = Update, "Supprimer" = Delete.
-->
  <script>
    let {title} = $props ();
  </script>
<li class="conversation">
  <!-- Le titre de la conversation (plus tard : une prop au lieu de "Conversation 1") -->
  <a href="/" class="conversation__link">{title}</a>

  <!-- Les boutons d'action, visibles au survol (voir le CSS plus bas).
       Les icônes sont des SVG dessinés directement dans le HTML. -->
  <div class="conversation__actions">
    <!-- Bouton "Renommer" (futur Update) -->
    <button class="icon-btn" aria-label="Renommer la conversation">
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
    <!-- Bouton "Supprimer" (futur Delete) -->
    <button
      class="icon-btn icon-btn--danger"
      aria-label="Supprimer la conversation"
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
</li>

<style>
  .conversation {
    display: flex;
    align-items: center;
    gap: var(--space-1);
    width: 100%;
    padding: var(--space-1) var(--space-1) var(--space-1) var(--space-3);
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
  }

  .conversation__actions {
    display: flex;
    gap: 2px;
    opacity: 0;
    transition: opacity var(--transition);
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
