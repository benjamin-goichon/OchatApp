<!--
  AskApi.svelte : l'écran d'accueil qui demande la clé API.
  Affiché par App tant qu'aucune clé n'a été saisie.
-->
<script>
  // On réutilise le logo de la barre latérale pour garder la même identité.
  import Logo from "./Logo.svelte";

  let keyValue = $state("");
  // error : message envoyé par App quand l'ancienne clé a été refusée ("" = pas d'erreur)
  let { setUserApiKey, error = "" } = $props();

  //Nettoie la clé saisie et vérifie qu'elle n'est pas vide
  const handleSubmitApi = (event) => {
    event.preventDefault();
    const apiKey = keyValue.trim();
    if (apiKey === "") {
      return;
    }

    setUserApiKey(apiKey);
  };
</script>

<!-- Fond plein écran qui centre la carte -->
<div class="askApi">
  <!-- La carte : même style que ta zone de saisie (surface, bordure, ombre) -->
  <form class="askApi__card" onsubmit={handleSubmitApi}>
    <Logo />

    <h2 class="askApi__title">Bienvenue</h2>
    <label class="askApi__label" for="apiKey">
      Entre ta clé API pour accéder à l'application
    </label>

    <!-- role="alert" : les lecteurs d'écran annoncent ce message dès qu'il apparaît -->
    {#if error}
      <p class="askApi__error" role="alert">{error}</p>
    {/if}

    <input
      class="askApi__input"
      type="password"
      name="apiKey"
      id="apiKey"
      placeholder="Ta clé API"
      autocomplete="off"
      bind:value={keyValue}
    />
    <button class="askApi__button" type="submit">Accéder</button>
  </form>
</div>

<style>
  /* Prend toute la place dans .app (qui est en flex) et centre la carte */
  .askApi {
    flex: 1;
    display: grid;
    place-items: center; /* centre horizontalement ET verticalement */
    padding: var(--space-4);
    background: var(--color-bg);
  }

  /* La carte : reprend le style de .questionArea */
  .askApi__card {
    width: min(100%, 400px); /* 400px max, mais rétrécit sur petit écran */
    display: flex;
    flex-direction: column;
    gap: var(--space-4);
    padding: var(--space-6);
    background: var(--color-surface);
    border: 1px solid var(--color-border);
    border-radius: 24px;
    box-shadow: var(--shadow-input);

    /* Animation d'apparition "pop" (définie plus bas avec @keyframes).
       - 400ms : durée
       - cubic-bezier(...) : la courbe de vitesse. Le 1.56 dépasse 1 → la carte
         grossit un peu TROP puis revient à sa taille : c'est l'effet "pop".
       - both : la carte reste invisible avant le début de l'animation,
         et garde l'état final après. */
    animation: pop-in 400ms cubic-bezier(0.34, 1.56, 0.64, 1) both;
  }

  /* Les étapes de l'animation : de (from) → à (to).
     scale() agrandit depuis le CENTRE de l'élément (transform-origin par défaut). */
  @keyframes pop-in {
    from {
      opacity: 0;
      transform: scale(0.6);
    }
    to {
      opacity: 1;
      transform: scale(1);
    }
  }

  /* Accessibilité : certaines personnes désactivent les animations dans leur
     système (mal des transports, épilepsie...). On respecte ce choix. */
  @media (prefers-reduced-motion: reduce) {
    .askApi__card {
      animation: none;
    }
  }

  /* Même police que le logo (Fraunces) */
  .askApi__title {
    font-family: var(--font-display);
    font-size: var(--text-lg);
    font-weight: 500;
    color: var(--color-text);
  }

  .askApi__label {
    font-size: var(--text-sm);
    color: var(--color-text-muted);
  }

  /* Message "clé refusée" */
  .askApi__error {
    padding: var(--space-2) var(--space-3);
    border: 1px solid var(--color-danger);
    border-radius: var(--radius-sm);
    color: var(--color-danger);
    font-size: var(--text-sm);
  }

  /* Champ : identique à celui de ConversationNew */
  .askApi__input {
    width: 100%;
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

  .askApi__input::placeholder {
    color: var(--color-text-muted);
  }

  .askApi__input:hover {
    border-color: var(--color-text-muted);
  }

  .askApi__input:focus-visible {
    outline: none;
    border-color: var(--color-primary);
    box-shadow: var(--focus-ring);
  }

  /* Bouton : identique au bouton "Créer" de ConversationNew */
  .askApi__button {
    width: 100%;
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

  .askApi__button:hover {
    background-color: var(--color-primary-hover);
  }

  .askApi__button:active {
    transform: scale(0.98);
  }

  .askApi__button:focus-visible {
    outline: none;
    box-shadow: var(--focus-ring);
  }
</style>
