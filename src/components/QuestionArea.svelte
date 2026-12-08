<!--
  QuestionArea.svelte : la zone de saisie en bas du chat.
  Son travail : récupérer ce que tu tapes et le transmettre au parent (App).
-->
<script>
  // $props() = les données reçues du parent.
  // Ici, "onSend" est la fonction addConversation de App.svelte.
  let { onSend } = $props();

  // Le texte en cours de saisie. $state → réactif (relié à la textarea plus bas).
  let message = $state("");

  // Appelée quand le formulaire est envoyé (clic sur le bouton ou Entrée).
  const handleSubmit = (event) => {
    // Par défaut, un <form> recharge la page en s'envoyant : on l'en empêche.
    event.preventDefault();
    // .trim() enlève les espaces et retours à la ligne au début et à la fin.
    const text = message.trim();
    // Message vide → on s'arrête là ("return" sort de la fonction).
    if (text === "") return;

    // On crée l'objet message au format attendu par l'API et on le donne au parent.
    // C'est ICI que ton message reçoit son rôle "user".
    onSend({ role: "user", content: text });

    // On vide la zone de saisie (grâce à bind:value, la textarea se vide aussi).
    message = "";
  };
  const handleKeydown = (event) => {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      event.currentTarget.form.requestSubmit();
    }
  };
</script>

<!-- onsubmit : quand le formulaire est envoyé, on appelle handleSubmit -->
<form class="questionArea" onsubmit={handleSubmit}>
  <!-- Label invisible à l'écran mais lu par les lecteurs d'écran (accessibilité).
       "for" le relie à l'élément qui a l'id "chat-input". -->
  <label class="sr-only" for="chat-input">Ton message</label>

  <!-- bind:value = liaison dans les DEUX sens :
       tu tapes → "message" change ; "message" change → la textarea change. -->
  <textarea
    id="chat-input"
    rows="1"
    placeholder="Il fait beau aujourd'hui ?"
    bind:value={message}
    onkeydown={handleKeydown}></textarea>
  <!-- type="submit" : un clic envoie le formulaire → déclenche onsubmit.
       aria-label : le texte lu par les lecteurs d'écran, puisque le bouton n'a qu'un emoji. -->
  <button class="send" aria-label="Envoyer" type="submit">👆</button>
</form>

<style>
  .questionArea {
    display: flex;
    align-items: flex-end;
    gap: var(--space-2);
    max-width: var(--chat-max-width);
    margin: 0 auto;
    padding: var(--space-2);
    background: var(--color-surface);
    border: 1px solid var(--color-border);
    border-radius: 24px;
    box-shadow: var(--shadow-input);
    transition:
      border-color var(--transition),
      box-shadow var(--transition);
  }
  .questionArea:focus-within {
    border-color: var(--color-primary);
    box-shadow: var(--shadow-input), var(--focus-ring);
  }

  textarea {
    flex: 1;
    min-height: 40px;
    max-height: 200px;
    padding: var(--space-2) var(--space-3);
    border: none;
    outline: none;
    resize: none;
    overflow-y: auto;
    background: transparent;
    color: var(--color-text);
    font-family: inherit;
    font-size: var(--text-base);
    line-height: 1.5;
  }

  .send {
    flex-shrink: 0;
    display: grid;
    place-items: center;
    width: 40px;
    height: 40px;
    border: none;
    border-radius: var(--radius-pill);
    background: var(--color-primary);
    color: var(--color-on-primary);
    cursor: pointer;
    transition:
      background var(--transition),
      transform var(--transition);
  }

  .send:hover:not(:disabled) {
    background: var(--color-primary-hover);
  }

  .send:active:not(:disabled) {
    transform: scale(0.94);
  }

  .send:disabled {
    background: var(--color-border);
    color: var(--color-text-muted);
    cursor: not-allowed;
  }

  /* Label visible seulement pour les lecteurs d'écran */
  .sr-only {
    position: absolute;
    width: 1px;
    height: 1px;
    overflow: hidden;
    clip: rect(0 0 0 0);
    white-space: nowrap;
  }
</style>
