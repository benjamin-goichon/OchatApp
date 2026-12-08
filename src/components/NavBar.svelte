<!--
  NavBar.svelte : la barre latérale (logo, liste des conversations, création).
  Pour l'instant c'est de l'affichage statique : aucune donnée, aucune logique.
-->
<script>
  import ConversationNew from "./ConversationNew.svelte";
  import ConversationOption from "./ConversationOption.svelte";
  import Logo from "./Logo.svelte";
</script>

<nav class="navbar">
  <Logo />
  <h2 class="navbar__title">Conversations</h2>
  <!-- Liste écrite en dur (3 fois le même composant).
       Plus tard : un tableau $state + {#each}, comme pour les messages dans App. -->
  <ul class="conversations">
    <li class="conversation"><ConversationOption /></li>
    <li class="conversation"><ConversationOption /></li>
    <li class="conversation conversation--active"><ConversationOption /></li>
  </ul>
  <ConversationNew />
  </nav>


<style>
  .navbar {
    display: flex;
    flex-direction: column;
    flex: 1;
    gap: var(--space-6);
  }
  .conversation {
  display: flex;
  align-items: center;
  border-radius: var(--radius-sm);
  transition: background var(--transition);
}
.conversation:hover { background: var(--color-hover); }
.conversation--active { background: var(--color-primary-soft); }
</style>
