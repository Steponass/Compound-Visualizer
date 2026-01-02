<script>
  import { calculatorActions } from "@stores/calculator.js";

  export let onClose;

  function handleExploreMode() {
    calculatorActions.setMode("explore");
    onClose();
  }

  function handleTargetMode() {
    calculatorActions.setMode("target");
    onClose();
  }
</script>

<div class="splash-screen">
  <div class="intro-container">
    <h5>Want to see the power of long-term savings?</h5>
    <div class="splash-button-container">
      <button on:click={handleTargetMode} class="button">
        Save 1 million
      </button>
      <button on:click={handleExploreMode} class="button">Explore</button>
    </div>
  </div>
</div>

<style>
  .splash-screen {
    width: 100vw;
    height: 100vh;
    position: fixed;
    z-index: 11;
    background-color: var(--clr-bg-base);
    display: grid;
    place-content: center;
    place-items: center;
  }

  .intro-container {
    width: min(420px, 80vw);
    padding: var(--space-16px);
    border-radius: var(--radius-8px);
    background-color: var(--clr-bg-raised);
    display: flex;
    flex-direction: column;
    opacity: 1;
    transition: transform, opacity, 0.4s allow-discrete;
    @starting-style {
      opacity: 0;
      transform: translateY(-64px);
    }
  }

  .intro-container h5 {
    margin-block-start: var(--space-12px);
    margin-block-end: var(--space-4px);
    text-align: center;
  }

  .splash-button-container {
    margin-top: var(--space-16px);
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: var(--space-12px);
  }

  .splash-button-container button:nth-child(3) {
    grid-column: 1 / -1;
  }
</style>
