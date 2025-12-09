<script>
  // @ts-nocheck
  import { inputStore, calculatorActions } from "@stores/calculator.js";
  import WheelPicker from "@components/WheelPicker.svelte";
  import {
    generatePrincipalItems,
    generateMonthlyItems,
    generateYearsItems,
    generateInterestRateItems,
    generateInflationRateItems,
    generateTargetAmountItems,
  } from "@utils/wheelHelpers.js";

  /** @type {boolean} */
  let useTraditionalInputs = false;

  $: inputs = $inputStore;

  // Generate wheel items based on currency
  $: principalItems = generatePrincipalItems(inputs.currency);
  $: monthlyItems = generateMonthlyItems(inputs.currency);
  $: yearsItems = generateYearsItems();
  $: interestRateItems = generateInterestRateItems();
  $: inflationRateItems = generateInflationRateItems();
  $: targetAmountItems = generateTargetAmountItems(inputs.currency);
</script>

<div class="inputs-container">
  <div class="mode-and-currency">
    <!-- Mode Selector -->
    <div>
      <label>
        Mode:
        <select
          value={inputs.mode}
          on:change={(e) => calculatorActions.setMode(e.target.value)}
        >
          <option value="explore">Explore</option>
          <option value="target">Target</option>
        </select>
      </label>
    </div>

    <!-- Currency Selector -->
    <div>
      <label>
        Currency:
        <select
          value={inputs.currency}
          on:change={(e) => calculatorActions.setCurrency(e.target.value)}
        >
          <option value="EUR">EUR (€)</option>
          <option value="USD">USD ($)</option>
          <option value="GBP">GBP (£)</option>
          <option value="AUD">AUD (A$)</option>
          <option value="CAD">CAD (C$)</option>
        </select>
      </label>
    </div>
  </div>
    <!-- Wheel Inputs -->
    {#if inputs.mode === "explore"}
      <WheelPicker
        label="Start with"
        items={principalItems}
        value={inputs.principal}
        onChange={(val) => calculatorActions.setPrincipal(val)}
        helpText="This is your initial investment amount. It's the lump sum you're starting with before any monthly contributions."
      />

      <WheelPicker
        label="Add monthly"
        items={monthlyItems}
        value={inputs.monthlyContribution}
        onChange={(val) => calculatorActions.setMonthlyContribution(val)}
        helpText="The amount you plan to invest or save each month. Regular contributions can significantly boost your total savings through compound growth."
      />
    {:else}
      <WheelPicker
        label="I want to save"
        items={targetAmountItems}
        value={inputs.targetAmount}
        onChange={(val) => calculatorActions.setTargetAmount(val)}
        helpText="Your savings goal. The calculator will work backwards to show you what monthly contributions you need to reach this target."
      />

      <WheelPicker
        label="Starting with"
        items={principalItems}
        value={inputs.principal}
        onChange={(val) => calculatorActions.setPrincipal(val)}
        helpText="This is your initial investment amount. It's the lump sum you're starting with before any monthly contributions."
      />
    {/if}

    <WheelPicker
      label="For how long"
      items={yearsItems}
      value={inputs.years}
      onChange={(val) => calculatorActions.setYears(val)}
      helpText="The time period over which your investment will grow. The longer the time horizon, the more powerful compound interest becomes."
    />

    <WheelPicker
      label="Interest rate"
      items={interestRateItems}
      value={inputs.annualRate}
      onChange={(val) => calculatorActions.setAnnualRate(val)}
      helpText="The average annual rate of return you expect on your investment. Stock market historical averages are around 7-10%, but returns vary. Conservative estimates help with realistic planning."
    />

    <!-- Inflation Toggle -->
    <div class="inflation_toggle_and_reset_btn">
      <label class="checkbox-label">
        <input
          type="checkbox"
          checked={inputs.inflationEnabled}
          on:change={(e) =>
            calculatorActions.setInflationEnabled(e.target.checked)}
        />
        Adjust for inflation
      </label>
        <button class="reset-button" on:click={calculatorActions.resetToDefaults}>
    Reset to Defaults
        </button>
    </div>

    {#if inputs.inflationEnabled}
      <WheelPicker
        label="Inflation rate"
        items={inflationRateItems}
        value={inputs.inflationRate}
        onChange={(val) => calculatorActions.setInflationRate(val)}
        helpText="The expected annual inflation rate. This adjusts your final amount to show its purchasing power in today's money. Historical average is around 2-3%."
      />
    {/if}

</div>

<style>
  .mode-and-currency {
    display: flex;
    justify-content: space-between;
    gap: var(--space-24px);
  }

  .mode-and-currency select {
      padding-block: var(--space-8px);
      padding-inline: var(--space-8px);
      margin-inline-start: var(--space-4px);
      border: 0.5px solid var(--clr-stroke-weak);
      border-radius: var(--radius-4px);
      background-color: var(--clr-bg-raised);
    }
    
    .inflation_toggle_and_reset_btn {
      display: flex;
      align-items: center;
      justify-content: space-between;
    }

    .inflation_toggle_and_reset_btn label {
      font-size: var(--fontsize-h6);
    }

    input[type=checkbox] {
      width: 16px;
      height: 16px;
    }

    .reset-button {
      padding-block: var(--space-8px);
      padding-inline: var(--space-8px);
      margin-inline-start: var(--space-4px);
      border: 0.5px solid var(--clr-stroke-weak);
      border-radius: var(--radius-4px);
      background-color: var(--clr-bg-raised);
    }
</style>
