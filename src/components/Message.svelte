<script>
  let { role = "user", content = "" } = $props();
</script>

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
  .message--ia {
    color: var(--color-text);
    padding: var(--space-2) 0;
  }

  /* Téléphone : la bulle peut prendre plus de place */
  @media (max-width: 600px) {
    .message--user {
      max-width: 90%;
    }
  }
</style>
