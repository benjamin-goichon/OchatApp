<script>
  import Message from "./components/Message.svelte";
  import NavBar from "./components/NavBar.svelte";
  import QuestionArea from "./components/QuestionArea.svelte";
</script>

<div class="app">
  <aside class="sidebar"><NavBar /></aside>
  <main class="chat">
    <div class="messages">
      <div class="messages__list">
        <Message role="user" content="Une idée de soupe de saison ?" />
        <Message role="ia" content="Un velouté de potimarron au gingembre." />
        <Message role="user" content="Une idée de soupe de saison ?" />
        <Message role="ia" content="Un velouté de potimarron au gingembre." />
        <Message role="user" content="Une idée de soupe de saison ?" />
        <Message role="ia" content="Un velouté de potimarron au gingembre." />

        <Message role="user" content="Inditum perduceret: cum instabat inditum periculorum genere inditum hoc dextera quo unde et suum periculorum multorum quo et vicarium quo.?" />
        <Message
          role="ia"
          content="Capitibus quidem Sannione spatia illuc basternis longius basternis quod discurrunt voragines Sannione quod relicto ampla imitatae quidem relicto progrediar subversasque agmina properantes et sine inlecebras et relicto equos basternis familiarium per basternis dicitur cuncta imitatae spatia equos properantes publicos post per spatia Sannione silices spatia et globos."
        />
        <Message role="user" content="Une idée de soupe de saison ?" />
        <Message role="ia" content="Un velouté de potimarron au gingembre." />
      </div>
      <div class="chat__input">
        <QuestionArea />
      </div>
    </div>
  </main>
</div>

<style>
  /* Toute la fenêtre, sans scroll global */
  .app {
    display: flex;
    height: 100vh;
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
    flex: 1;
    min-width: 0; /* évite les débordements avec du texte long */
    display: flex;
    flex-direction: column;
    background: var(--color-bg);
  }

  /* Seule cette zone défile */
  .messages {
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
