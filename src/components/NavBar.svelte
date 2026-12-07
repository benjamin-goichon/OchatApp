<script>
  import ConversationNew from "./ConversationNew.svelte";
  import ConversationOption from "./ConversationOption.svelte";
  import Logo from "./Logo.svelte";
</script>

<div>
  <Logo />
  <ul class="conversations">
    Conversations
    <li><ConversationOption /></li>
    <li><ConversationOption /></li>
    <li><ConversationOption /></li>
  </ul>

  <ConversationNew />
</div>

<style>
  div {
    background-color: var(--color-sidebar);
    display: flex;
    flex-direction: column;
  }
</style>
