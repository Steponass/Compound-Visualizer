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
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 256 256">
      <path fill="currentColor" d="M232 208a8 8 0 0 1-8 8H32a8 8 0 0 1-8-8V48a8 8 0 0 1 16 0v94.37L90.73 98a8 8 0 0 1 10.07-.38l58.81 44.11L218.73 90a8 8 0 1 1 10.54 12l-64 56a8 8 0 0 1-10.07.38l-58.81-44.11L40 163.63V200h184a8 8 0 0 1 8 8"/>
    </svg>
    <span>Area</span>
  </button>
  
  <button
    class="switcher-button"
    class:active={activeChart === 'pie'}
    on:click={() => handleSwitch('pie')}
    aria-label="Show pie chart"
  >
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 256 256">
      <path fill="currentColor" d="M128 24a104 104 0 1 0 104 104A104.11 104.11 0 0 0 128 24m88 104a87.62 87.62 0 0 1-6.4 32.94l-44.7-27.49a15.92 15.92 0 0 0-6.24-2.23l-22.22-3.08a8.3 8.3 0 0 1-5.66-4.92a8 8 0 0 1 .67-7.58l16.1-23.14c.23-.33.47-.65.72-1L174.8 54.4A88.06 88.06 0 0 1 216 128M40 128a88 88 0 0 1 122.3-81.42L140 82.75l-15.82 22.74a24 24 0 0 0-2 25.34a24.37 24.37 0 0 0 16.41 14.26l22.21 3.08l45.48 27.94a88 88 0 0 1-166.26-47.86Z"/>
    </svg>
    <span>Pie</span>
  </button>
</div>

<style>
  .chart-switcher {
    display: flex;
    gap: 0.5rem;
    justify-content: center;
    margin: 1.5rem 0;
  }
  
  .switcher-button {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    padding: 0.75rem 1.25rem;
    font-size: 0.95rem;
    font-weight: 500;
    color: #4a5568;
    background: #fff;
    border: 2px solid #e2e8f0;
    border-radius: 8px;
    cursor: pointer;
    transition: all 0.2s ease;
  }
  
  .switcher-button:hover {
    border-color: #cbd5e0;
    background: #f7fafc;
  }
  
  .switcher-button.active {
    color: #2c5282;
    background: #ebf8ff;
    border-color: #2c5282;
  }
  
  .switcher-button svg {
    width: 20px;
    height: 20px;
  }
  
</style>