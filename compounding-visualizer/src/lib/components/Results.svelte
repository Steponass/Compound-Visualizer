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


    <div class="results-text">
  {#if results.mode === "explore"}
    <p>
      You'll have: <strong
        >{formatCurrency(results.finalBalance, inputs.currency)}</strong
      >
    </p>

    {#if inputs.inflationEnabled}
      <p>
        Real value (purchasing power): <strong
          >{formatCurrency(
            results.inflationAdjustedFinalBalance,
            inputs.currency
          )}</strong
        >
      </p>
    {/if}

    <p>
      Contributions: {formatCurrency(
        results.totalContributions,
        inputs.currency
      )} ({formatPercentage(results.totalContributions / results.finalBalance)})
    </p>
    <p>
      Interest: {formatCurrency(
        results.totalInterest,
        inputs.currency
      )} ({formatPercentage(results.totalInterest / results.finalBalance)})
    </p>
  {:else}
      {#if results.yearlyData.length > 0}
      <p class="target-sum">
        Target sum: {formatCurrency(
          results.yearlyData[results.yearlyData.length - 1].total,
          inputs.currency
        )}
      </p>
    {/if}

    <p class="need-to-save">
      You need to save: <strong
        >{formatCurrency(
          results.requiredMonthlyContribution,
          inputs.currency
        )}/month</strong
      >
    </p>


  {/if}
  </div>
</section>

<style>
  .section-results {
    position: relative;
    z-index: 3;
    background-color: var(--clr-bg-raised);
    border-radius: var(--radius-16px);
    min-height: 400px;

  }

  .results-text {
    padding-block: var(--space-12px);
    padding-inline: var(--space-16px);
  }

  .target-sum {
    font-size: var(--fontsize-h6);
  }

  .need-to-save {
    font-size: var(--fontsize-h5);
  }
</style>
