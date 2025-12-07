<script>
  import StackedChart from "@components/StackedChart.svelte";
  import PieChart from "@components/PieChart.svelte";
  import ChartSwitcher from "@components/ChartSwitcher.svelte";
  import { inputStore, derivedStore } from "@stores/calculator.js";
  import { formatCurrency, formatPercentage } from "@utils/formatting.js";

  /** @type {'area' | 'pie'} */
  let activeChart = "pie";

  $: results = $derivedStore;
  $: inputs = $inputStore;
</script>

<section class="section-results">
  <!-- Charts Section -->
  {#if results.yearlyData.length > 0}
    <ChartSwitcher bind:activeChart />

    {#if activeChart === "area"}
      <StackedChart
        yearlyData={results.yearlyData}
        currency={inputs.currency}
        showInflationAdjusted={inputs.inflationEnabled}
      />
    {:else}
      <PieChart
        yearlyData={results.yearlyData}
        currency={inputs.currency}
        showInflationAdjusted={inputs.inflationEnabled}
      />
    {/if}
  {/if}

  {#if results.mode === "explore"}
    <p>
      You'll have: <strong
        >{formatCurrency(results.finalBalance, inputs.currency)}</strong
      >
    </p>

    {#if inputs.inflationEnabled}
      <p>
        Inflation-adjusted: <strong
          >{formatCurrency(
            results.inflationAdjustedFinalBalance,
            inputs.currency
          )}</strong
        >
      </p>
    {/if}

    <p>
      Total contributions: {formatCurrency(
        results.totalContributions,
        inputs.currency
      )} ({formatPercentage(results.totalContributions / results.finalBalance)})
    </p>
    <p>
      Total interest earned: {formatCurrency(
        results.totalInterest,
        inputs.currency
      )} ({formatPercentage(results.totalInterest / results.finalBalance)})
    </p>
  {:else}
    <p>
      You need to save: <strong
        >{formatCurrency(
          results.requiredMonthlyContribution,
          inputs.currency
        )}/month</strong
      >
    </p>

    {#if results.yearlyData.length > 0}
      <p>
        Final balance: {formatCurrency(
          results.yearlyData[results.yearlyData.length - 1].total,
          inputs.currency
        )}
      </p>
    {/if}
  {/if}
</section>

<style>
  .section-results {
    position: relative;
    /* min-height: 420px; */
    z-index: 3;
    background-color: white;
  }
</style>
