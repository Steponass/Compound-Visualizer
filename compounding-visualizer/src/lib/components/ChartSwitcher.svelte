<script>
  /**
   * @typedef {'area' | 'pie'} ChartType
   */
  
  /** @type {ChartType} */
  export let activeChart = 'area';
  
  /**
   * @param {ChartType} type
   */
  function handleSwitch(type) {
    activeChart = type;
  }
</script>

<div class="chart-switcher">
  <button
    class="switcher-button"
    class:active={activeChart === 'area'}
    on:click={() => handleSwitch('area')}
    aria-label="Show area chart"
  >
    <svg viewBox="0 0 128 128"><path d="M13 13V115H115M21 84 38 63l17 6L72 48l17 9 17-19"/></svg>
  </button>
  
  <button
    class="switcher-button"
    class:active={activeChart === 'pie'}
    on:click={() => handleSwitch('pie')}
    aria-label="Show pie chart"
  >
    <svg viewBox="0 0 128 128"><path d="M67 13a55 55 90 0148 47H67ZM60 67V20a47 47 90 1048 47Z"/></svg>
  </button>
</div>

<style>
  .chart-switcher {
    position: absolute;
    right: var(--space-12px);
    bottom: var(--space-16px);
    display: flex;
    flex-direction: column;
    gap: var(--space-4px);
    z-index: 1;
  }
  
  .switcher-button {
    display: flex;
    padding: var(--space-4px) var(--space-4px);
    border: 1px solid var(--clr-stroke-weak);
    background-color: var(--clr-bg-overlay);
    border-radius: var(--radius-4px);
    transition: var(--transition-hover);
    @media (hover: hover) {
    &:hover {
    background-color: var(--clr-primary);
    }
    }
    &:active {
    background-color: var(--clr-primary);
  }
  }
  
  .switcher-button.active {
    border-color: var(--clr-stroke-strong);
  }

  .switcher-button svg {
    width: 24px;
    height: 24px;
    fill: none;
    stroke: var(--clr-txt-strong);
    stroke-width: 5;
  }
</style>