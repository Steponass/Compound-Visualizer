<script>
    import { calculatorActions } from "@stores/calculator.js";

    export let onClose;

    function handleExploreMode() {
        calculatorActions.setMode('explore');
        onClose();
    }

    function handleTargetMode() {
        calculatorActions.setMode('target');
        onClose();
    }

    function handleClose() {
        onClose();
    }
</script>

<div class="splash-screen">
    <div class="intro-container">
        <p>Check out the power of compounding savings. Sounds boring? It's easiest way to build wealth.</p>
        <p>Do you want to...</p>
        <div class="splash-button-container">
        <button
          on:click={handleExploreMode}
          class="button"
        >
          Play around
        </button>
        <button
          on:click={handleTargetMode}
          class="button"
        >
          Save 1 million
        </button>
        <button
          on:click={handleClose}
          class="button"
        >
          I'll figure it out 🤟
        </button>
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
    background-color: var(--clr-bg-raised);
    display: flex;
    flex-direction: column;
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