<a href="/" class="conversation">
    <p class="text">`Conversation 1`</p>
    <button class="modify">✏️</button>
    <button class="delete">🗑️</button>
</a>
    

<style>
    .conversation {
        display: flex;
        background-color: var(--color-sidebar);
        border: var(--color-border) 1px solid;
    
        text-decoration: none;
        color: var(--color-text);
        font-size: var(--text-sm);
        border-radius: var(--radius-sm);
        margin: var(--space-1);
        padding: var(--space-1);
        gap: var(--space-1);
        max-width: 240px;
    }
.text{
    margin: 0 var(--space-2);
}
    button {
        border-radius: var(--radius-pill);
    }
</style>