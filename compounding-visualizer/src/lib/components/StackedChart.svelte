<script>
  import { onMount, onDestroy } from 'svelte';
  import * as echarts from 'echarts/core';
  import { LineChart } from 'echarts/charts';
  import {
    TooltipComponent,
    GridComponent,
    LegendComponent
  } from 'echarts/components';
  import { SVGRenderer } from 'echarts/renderers';
  import { getStackedAreaConfig } from '@utils/chartConfig.js';
  
  /**
   * @typedef {import('@utils/calculations.js').YearlyData} YearlyData
   * @typedef {import('@utils/calculations.js').Currency} Currency
   */
  
  /** @type {YearlyData[]} */
  export let yearlyData;
  
  /** @type {Currency} */
  export let currency;
  
  /** @type {boolean} */
  export let showInflationAdjusted = false;
  
  // Register required ECharts components
  echarts.use([
    TooltipComponent,
    GridComponent,
    LegendComponent,
    LineChart,
    SVGRenderer
  ]);
  
  /** @type {HTMLDivElement} */
  let chartContainer;
  
  /** @type {echarts.ECharts | null} */
  let chartInstance = null;
  
  /** @type {ResizeObserver | null} */
  let resizeObserver = null;
  
  onMount(() => {
    if (!chartContainer) return;

    // Initialize chart
    chartInstance = echarts.init(chartContainer);

    // Set initial options
    updateChart();

    // Handle window resize
    resizeObserver = new ResizeObserver(() => {
      chartInstance?.resize();
    });
    resizeObserver.observe(chartContainer);

    // Listen for theme changes
    const themeObserver = new MutationObserver((mutations) => {
      mutations.forEach((mutation) => {
        if (mutation.attributeName === 'data-theme') {
          updateChart();
        }
      });
    });

    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-theme']
    });

    // Cleanup theme observer
    return () => {
      themeObserver.disconnect();
    };
  });
  
  onDestroy(() => {
    resizeObserver?.disconnect();
    chartInstance?.dispose();
  });
  
  /**
   * Update chart with new data
   */
  function updateChart() {
    if (!chartInstance || !yearlyData || yearlyData.length === 0) return;
    
    const option = getStackedAreaConfig(yearlyData, currency, showInflationAdjusted);
    chartInstance.setOption(option, true);
  }
  
  // Reactive statement to update chart when props change
  $: if (chartInstance && yearlyData && yearlyData.length > 0) {
    updateChart();
  }
</script>

<div class="chart-wrapper">
  <div bind:this={chartContainer} class="chart-container"></div>
</div>

<style>

</style>