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

<div class="inputs-section">
  <!-- Mode Selector -->
  <div class="control-group">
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
  <div class="control-group">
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

  {#if !useTraditionalInputs}
    <!-- Wheel Inputs -->
    {#if inputs.mode === "explore"}
      <WheelPicker
        label="Starting with"
        items={principalItems}
        value={inputs.principal}
        onChange={(val) => calculatorActions.setPrincipal(val)}
      />

      <WheelPicker
        label="Monthly savings"
        items={monthlyItems}
        value={inputs.monthlyContribution}
        onChange={(val) => calculatorActions.setMonthlyContribution(val)}
      />
    {:else}
      <WheelPicker
        label="I want to save"
        items={targetAmountItems}
        value={inputs.targetAmount}
        onChange={(val) => calculatorActions.setTargetAmount(val)}
      />

      <WheelPicker
        label="Starting with"
        items={principalItems}
        value={inputs.principal}
        onChange={(val) => calculatorActions.setPrincipal(val)}
      />
    {/if}

    <WheelPicker
      label="For how long"
      items={yearsItems}
      value={inputs.years}
      onChange={(val) => calculatorActions.setYears(val)}
    />

    <WheelPicker
      label="Expected return"
      items={interestRateItems}
      value={inputs.annualRate}
      onChange={(val) => calculatorActions.setAnnualRate(val)}
    />

    <!-- Inflation Toggle -->
    <div class="control-group">
      <label class="checkbox-label">
        <input
          type="checkbox"
          checked={inputs.inflationEnabled}
          on:change={(e) =>
            calculatorActions.setInflationEnabled(e.target.checked)}
        />
        Adjust for inflation
      </label>
    </div>

    {#if inputs.inflationEnabled}
      <WheelPicker
        label="Inflation rate"
        items={inflationRateItems}
        value={inputs.inflationRate}
        onChange={(val) => calculatorActions.setInflationRate(val)}
      />
    {/if}
  {:else}
    <!-- Traditional Text Inputs (Fallback) -->
    {#if inputs.mode === "explore"}
      <div class="control-group">
        <label>
          Starting with:
          <input
            type="number"
            value={inputs.principal}
            on:input={(e) =>
              calculatorActions.setPrincipal(Number(e.target.value))}
            min="0"
            max="100000"
            step="100"
          />
        </label>
      </div>

      <div class="control-group">
        <label>
          Monthly savings:
          <input
            type="number"
            value={inputs.monthlyContribution}
            on:input={(e) =>
              calculatorActions.setMonthlyContribution(Number(e.target.value))}
            min="0"
            max="5000"
            step="100"
          />
        </label>
      </div>
    {:else}
      <div class="control-group">
        <label>
          I want to save:
          <input
            type="number"
            value={inputs.targetAmount}
            on:input={(e) =>
              calculatorActions.setTargetAmount(Number(e.target.value))}
            min="100000"
            max="10000000"
            step="10000"
          />
        </label>
      </div>

      <div class="control-group">
        <label>
          Starting with:
          <input
            type="number"
            value={inputs.principal}
            on:input={(e) =>
              calculatorActions.setPrincipal(Number(e.target.value))}
            min="0"
            max="100000"
            step="100"
          />
        </label>
      </div>
    {/if}

    <div class="control-group">
      <label>
        For how long (years):
        <input
          type="number"
          value={inputs.years}
          on:input={(e) => calculatorActions.setYears(Number(e.target.value))}
          min="10"
          max="50"
          step="1"
        />
      </label>
    </div>

    <div class="control-group">
      <label>
        Expected return (%):
        <input
          type="number"
          value={inputs.annualRate * 100}
          on:input={(e) =>
            calculatorActions.setAnnualRate(Number(e.target.value) / 100)}
          min="3"
          max="15"
          step="0.5"
        />
      </label>
    </div>

    <div class="control-group">
      <label class="checkbox-label">
        <input
          type="checkbox"
          checked={inputs.inflationEnabled}
          on:change={(e) =>
            calculatorActions.setInflationEnabled(e.target.checked)}
        />
        Adjust for inflation
      </label>
    </div>

    {#if inputs.inflationEnabled}
      <div class="control-group inflation-rate">
        <label>
          Inflation rate (%):
          <input
            type="number"
            value={inputs.inflationRate * 100}
            on:input={(e) =>
              calculatorActions.setInflationRate(Number(e.target.value) / 100)}
            min="0"
            max="10"
            step="0.25"
          />
        </label>
      </div>
    {/if}
  {/if}

  <!-- Toggle between wheel and traditional inputs -->
  <div class="input-toggle">
    <button
      class="toggle-button"
      on:click={() => (useTraditionalInputs = !useTraditionalInputs)}
    >
      {useTraditionalInputs
        ? "Switch to Wheel Inputs"
        : "Switch to Traditional Inputs"}
    </button>
  </div>

  <button class="reset-button" on:click={calculatorActions.resetToDefaults}>
    Reset to Defaults
  </button>
</div>

<style>
  .inputs-section {
    margin-bottom: 2rem;
    max-width: 50%;
  }

  .control-group {
    margin-bottom: 1rem;
  }

  .inflation-rate {
    margin-left: 1.5rem;
    padding-left: 1rem;
    border-left: 3px solid #e2e8f0;
  }

  label {
    display: block;
    margin-bottom: 0.5rem;
    font-weight: 500;
  }

  .checkbox-label {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    font-weight: 500;
  }

  input,
  select {
    padding: 0.5rem;
    font-size: 1rem;
    border: 1px solid #ccc;
    border-radius: 4px;
  }

  input[type="number"] {
    width: 200px;
  }

  input[type="checkbox"] {
    width: auto;
    margin: 0;
  }

  .input-toggle {
    margin-top: 1.5rem;
    padding-top: 1.5rem;
    border-top: 1px solid #e2e8f0;
    text-align: center;
  }

  .toggle-button {
    padding: 0.5rem 1rem;
    font-size: 0.9rem;
    color: #4a5568;
    background: #f7fafc;
    border: 1px solid #e2e8f0;
    border-radius: 6px;
    cursor: pointer;
    transition: all 0.15s ease;
  }

  .toggle-button:hover {
    background: #edf2f7;
    border-color: #cbd5e0;
  }

  .reset-button {
    margin-top: 1rem;
    padding: 0.75rem 1.5rem;
    font-size: 1rem;
    background: #007bff;
    color: white;
    border: none;
    border-radius: 4px;
    cursor: pointer;
  }

  .reset-button:hover {
    background: #0056b3;
  }
</style>
