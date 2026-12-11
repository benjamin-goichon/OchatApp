<!--
  Message.svelte : affiche UN message (une bulle).
  Il ne sait rien de l'API : il reçoit juste un rôle et un texte.
-->
<script>
  // On récupère les props envoyées par App.svelte.
  // "= user" et "= ''" sont des valeurs par défaut, utilisées si la prop est absente
  // (undefined). Attention : c'est pour ça qu'un objet mal formé donnait une bulle user vide.
  let { role = "user", content = "" } = $props();

  // Composant qui transforme du texte Markdown en vraies balises HTML (h1, ul, code...).
  import Markdown from "svelte-exmarkdown";
</script>

<!-- La classe est construite avec le rôle :
     role "user"      → class="message message--user"      (bulle verte à droite)
     role "assistant" → class="message message--assistant" (texte IA pleine largeur)
     L'utilisateur : {content} affiche le texte brut (Svelte l'échappe).
     L'IA : <Markdown> convertit le Markdown en HTML. La classe "markdown-body"
     est celle que cible markdown.css (le CSS de GitHub) : sans elle, aucun style. -->
{#if role === "assistant"}
  <div class="message message--assistant markdown-body">
    <Markdown md={content} />
  </div>
{:else}
  <div class="message message--{role}">{content}</div>
{/if}

<style>
  .message {
    line-height: var(--leading);
    overflow-wrap: anywhere; /* coupe les URL très longues au lieu de déborder */
     padding: var(--space-2) var(--space-4);

  }

  /* Toi : bulle verte, à droite */
  .message--user {
    width: fit-content; /* la bulle s'adapte à la longueur du texte */
    max-width: min(80%, 560px); /* sans dépasser 80% de la largeur ni 560px */
    margin-left: auto; /* pousse la bulle à droite */
    background: var(--color-primary-soft);
    color: var(--color-on-primary-soft);
    border-radius: var(--radius-bubble);
    white-space: pre-wrap; /* garde tes retours à la ligne (Maj + Entrée) */
     transform-origin: bottom right;
  animation: pop-in 0.35s cubic-bezier(0.34, 1.56, 0.64, 1) both;
  }
@keyframes pop-in {
  from { opacity: 0; transform: scale(0.85) translateY(8px); }
  to   { opacity: 1; transform: none; }
}
  /* IA : pas de fond, pleine largeur */
  .message--assistant {
    color: var(--color-text);
    max-width: min(80%, 560px);
    background: var(--color-assistant-soft);
    border-radius: var(--radius-bubbleassistant);
     animation: rise-in 0.45s cubic-bezier(0.22, 1, 0.36, 1) both;
  }
@keyframes rise-in {
  from { opacity: 0; transform: translateY(12px); }
  to   { opacity: 1; transform: none; }
}
  /* Erreur : bulle rouge à gauche (role "error", jamais envoyée à l'IA) */
  .message--error {
    width: fit-content;
    max-width: min(80%, 560px);
    color: var(--color-danger);
    border: 1px solid var(--color-danger);
    border-radius: var(--radius-md);
    animation: rise-in 0.45s cubic-bezier(0.22, 1, 0.36, 1) both;
  }

  /* Téléphone : la bulle peut prendre plus de place */
  @media (max-width: 600px) {
    .message--user {
      max-width: 90%;
    }
  }
  @media (prefers-reduced-motion: reduce) {
  .message { animation: none; }
}
</style>
