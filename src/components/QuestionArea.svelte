<script>
  let { onSend } = $props();
  let message = $state("");

  const handleSubmit = (event) => {
    event.preventDefault();
    const text = message.trim();
    if (text === "") return;

    onSend({ role: "user", content: text });

    message = "";
  };
</script>

<form class="questionArea" onsubmit={handleSubmit}>
  <label class="sr-only" for="chat-input">Ton message</label>

  <textarea
    id="chat-input"
    rows="1"
    placeholder="Il fait beau aujourd'hui ?"
    bind:value={message}></textarea>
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
