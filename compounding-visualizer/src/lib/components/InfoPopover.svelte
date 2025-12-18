<script>
  export let content = "";
  export let id = "";
</script>

<div popover="auto" {id} class="info-popover">
  <p class="popover-text">
    {content}
  </p>
</div>

<style>
  .info-popover {
    max-width: min(400px, 90vw);
    margin: auto;
    padding: var(--space-24px);
    background-color: var(--clr-bg-overlay);
    border: 1px solid var(--clr-stroke-strong);
    border-radius: var(--radius-8px);
    box-shadow: var(--shadow-elevation-5);
    &:popover-open {
      transform: translateY(0);
      opacity: 1;
      @starting-style {
        opacity: 0;
        transform: translateY(-64px);
      }
    }
    transform: translateY(64px);
    opacity: 0;
    transition:
      transform,
      opacity,
      0.2s allow-discrete;
  }

  .info-popover::backdrop {
    background-color: hsla(0, 0%, 0%, 0.1);
    backdrop-filter: blur(1px);
    opacity: 1;
    transition: opacity 0.3s allow-discrete;
    @starting-style {
      opacity: 0;
    }
  }

  .info-popover::backdrop:not(:popover-open) {
    opacity: 0;
    backdrop-filter: blur(0px);
  }
</style>
