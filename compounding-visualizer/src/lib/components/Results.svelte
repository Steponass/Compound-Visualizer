<script>
  // @ts-nocheck
  import { onMount } from "svelte";
  import StackedChart from "@components/StackedChart.svelte";
  import PieChart from "@components/PieChart.svelte";
  import ChartSwitcher from "@components/ChartSwitcher.svelte";
  import { inputStore, derivedStore } from "@stores/calculator.js";
  import { formatCurrency, formatPercentage } from "@utils/formatting.js";

  /** @type {'area' | 'pie'} */
  let activeChart = "pie";

  $: results = $derivedStore;
  $: inputs = $inputStore;

  let sectionResults;

  onMount(() => {
    const handleScroll = () => {
      if (sectionResults) {
        const rect = sectionResults.getBoundingClientRect();
        if (rect.top <= 0) {
          sectionResults.classList.add("at-top");
        } else {
          sectionResults.classList.remove("at-top");
        }
      }
    };

    // Run once on mount to set initial state
    handleScroll();

    // Listen for scroll events
    window.addEventListener("scroll", handleScroll, { passive: true });

    // Cleanup on component destroy
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  });
</script>

<section class="section-results" bind:this={sectionResults}>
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
      <dl class="results-grid">
        {#if inputs.inflationEnabled}
          <dt>Real value:</dt>
          <dd>
            <strong
              >{formatCurrency(
                results.inflationAdjustedFinalBalance,
                inputs.currency
              )}</strong
            >
          </dd>
        {:else}
          <dt>You'll have:</dt>
          <dd>
            <strong
              >{formatCurrency(results.finalBalance, inputs.currency)}</strong
            >
          </dd>
        {/if}

        <dt>Contributions:</dt>
        <dd>
          {formatCurrency(results.totalContributions, inputs.currency)}
          <span class="percentage"
            >({formatPercentage(
              results.totalContributions / results.finalBalance
            )})</span
          >
        </dd>

        <dt>Interest:</dt>
        <dd>
          {formatCurrency(results.totalInterest, inputs.currency)}
          <span class="percentage"
            >({formatPercentage(
              results.totalInterest / results.finalBalance
            )})</span
          >
        </dd>
      </dl>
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
        Need to save: <strong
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
    transition: border-radius 0.2s;
    min-height: 400px;
    box-shadow: var(--shadow-elevation-1);
    @media (min-width: 768px) {
      margin-inline: var(--space-12px);
    }
  }

  .section-results:global(.at-top) {
    border-radius: 0;
  }

  .results-text {
    padding-block: var(--space-12px);
    padding-inline: var(--space-16px);
  }

  .results-grid {
    display: grid;
    grid-template-columns: auto 1fr;
    gap: var(--space-4px) var(--space-12px);
    margin: 0;
  }

  .results-grid dt {
    text-align: left;
  }

  .results-grid dd {
    text-align: left;
  }

  .target-sum,
  .need-to-save {
    font-size: var(--fontsize-h6);
  }

  .need-to-save strong {
    font-size: var(--fontsize-h5);
    --shadow-color: var(--clr-secondary);
    text-shadow: 0 0 0.5px var(--shadow-color);
    animation: shadowPulse 5s linear infinite;
  }

  @keyframes shadowPulse {
    0%,
    100% {
      text-shadow: 0 0 0.5px var(--shadow-color);
    }
    50% {
      text-shadow: 0 0 2px var(--shadow-color);
    }
  }
</style>
