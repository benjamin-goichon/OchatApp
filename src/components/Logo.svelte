<!--
  Logo.svelte : le logo cliquable (ramène à l'accueil "/").
  Composant sans logique : juste du HTML et du CSS.
-->
<a href="/" class="brand">
<img src="../public/chat-logo.svg" alt="logo Ochat" width="48" height="48">
<h1>Chat</h1>
</a>

<style>
    .brand {
        display: flex;
        align-items: center;
        gap: var(--space-2);
        text-decoration: none;
    }
    h1 {
        font-family: var(--font-display);
        font-weight: 500;
        font-size: var(--leading);
        color: var(--color-text);

    }
</style>