<script>
  /** @type {string} */
  export let content = '';

  /** @type {string} */
  export let id = '';
</script>

<div popover="auto" id={id} class="info-popover">
  <div class="popover-content">
    <p class="popover-text">
      {content}
    </p>
  </div>
</div>

<style>
  .info-popover {
    border: none;
    margin: auto;
    background: transparent;
    max-width: min(400px, 90vw);
  }

  .info-popover::backdrop {
    background-color: rgba(0, 0, 0, 0.5);
    backdrop-filter: blur(2px);
  }

  .popover-content {
    background-color: var(--clr-bg-raised);
    border: 2px solid var(--clr-stroke-weak);
    border-radius: var(--radius-8px);
    padding: var(--space-24px);
    box-shadow: 0 8px 24px rgba(0, 0, 0, 0.2);
  }
</style>
