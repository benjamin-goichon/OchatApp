<!--
  Message.svelte : affiche UN message (une bulle).
  Il ne sait rien de l'API : il reçoit juste un rôle et un texte.
-->
<script>
  // On récupère les props envoyées par App.svelte.
  // "= user" et "= ''" sont des valeurs par défaut, utilisées si la prop est absente
  // (undefined). Attention : c'est pour ça qu'un objet mal formé donnait une bulle user vide.
  let { role = "user", content = "" } = $props();
</script>

<!-- La classe est construite avec le rôle :
     role "user"      → class="message message--user"      (bulle verte à droite)
     role "assistant" → class="message message--assistant" (texte IA pleine largeur)
     {content} affiche le texte. Svelte l'échappe : du HTML dedans s'affiche comme du texte. -->
<div class="message message--{role}">{content}</div>

<style>
  .message {
    line-height: var(--leading);
    overflow-wrap: anywhere; /* coupe les URL très longues au lieu de déborder */
  }

  /* Toi : bulle verte, à droite */
  .message--user {
    width: fit-content; /* la bulle s'adapte à la longueur du texte */
    max-width: min(80%, 560px); /* sans dépasser 80% de la largeur ni 560px */
    margin-left: auto; /* pousse la bulle à droite */
    padding: var(--space-2) var(--space-4);
    background: var(--color-primary-soft);
    color: var(--color-on-primary-soft);
    border-radius: var(--radius-bubble);
    white-space: pre-wrap; /* garde tes retours à la ligne (Maj + Entrée) */
  }

  /* IA : pas de fond, pleine largeur */
  .message--assistant {
    color: var(--color-text);
    padding: var(--space-2) 0;
    max-width: min(80%, 560px);
    background: var(--color-assistant-soft);
    border-radius: var(--radius-bubbleassistant);
  }

  /* Téléphone : la bulle peut prendre plus de place */
  @media (max-width: 600px) {
    .message--user {
      max-width: 90%;
    }
  }
</style>
