<script>
  import { onMount, onDestroy } from 'svelte';
  import * as echarts from 'echarts/core';
  import { LineChart } from 'echarts/charts';
  import {
    TooltipComponent,
    GridComponent,
    LegendComponent
  } from 'echarts/components';
  import { CanvasRenderer } from 'echarts/renderers';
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
    CanvasRenderer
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
  <h3 class="chart-title">Compound growth chart</h3>
  <div bind:this={chartContainer} class="chart-container"></div>
</div>

<style>
  .chart-wrapper {
    width: 100%;
    margin: 2rem 0;
  }
  
  .chart-title {
    font-size: 1.25rem;
    font-weight: 600;
    margin-bottom: 1rem;
    text-align: center;
    color: #2d3748;
  }
  
  .chart-container {
    width: 100%;
    height: 400px;
    min-height: 300px;
  }
</style>