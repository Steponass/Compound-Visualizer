<script>
// @ts-nocheck

  import { inputStore, derivedStore, calculatorActions } from '@stores/calculator.js';
  import { formatCurrency, formatPercentage } from '@utils/formatting.js';
  import StackedChart from '@components/StackedChart.svelte';
  import PieChart from '@components/PieChart.svelte';
  import ChartSwitcher from '@components/ChartSwitcher.svelte';
  import WheelPicker from '@components/WheelPicker.svelte';

  import {
    generatePrincipalItems,
    generateMonthlyItems,
    generateYearsItems,
    generateInterestRateItems,
    generateInflationRateItems,
    generateTargetAmountItems
  } from '@utils/wheelHelpers.js';

    /** @type {'area' | 'pie'} */
  let activeChart = 'area';

  /** @type {boolean} */
  let useTraditionalInputs = false;

  $: results = $derivedStore;
  $: inputs = $inputStore;

  // Generate wheel items based on currency
  $: principalItems = generatePrincipalItems(inputs.currency);
  $: monthlyItems = generateMonthlyItems(inputs.currency);
  $: yearsItems = generateYearsItems();
  $: interestRateItems = generateInterestRateItems();
  $: inflationRateItems = generateInflationRateItems();
  $: targetAmountItems = generateTargetAmountItems(inputs.currency);

    // Debounce timer
  let debounceTimer;
  
  /**
   * Debounced update function
   * @param {Function} updateFn
   */
  function debouncedUpdate(updateFn) {
    clearTimeout(debounceTimer);
    debounceTimer = setTimeout(() => {
      updateFn();
    }, 400);
  }

</script>

<div class="container">
  <h1>Compound Calculator</h1>
  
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
  
  <div class="inputs-section">
    {#if !useTraditionalInputs}
      <!-- Wheel Inputs -->
      {#if inputs.mode === 'explore'}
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
            on:change={(e) => calculatorActions.setInflationEnabled(e.target.checked)}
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
      {#if inputs.mode === 'explore'}
        <div class="control-group">
          <label>
            Starting with:
            <input 
              type="number" 
              value={inputs.principal}
              on:input={(e) => calculatorActions.setPrincipal(Number(e.target.value))}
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
              on:input={(e) => calculatorActions.setMonthlyContribution(Number(e.target.value))}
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
              on:input={(e) => calculatorActions.setTargetAmount(Number(e.target.value))}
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
              on:input={(e) => calculatorActions.setPrincipal(Number(e.target.value))}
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
            on:input={(e) => calculatorActions.setAnnualRate(Number(e.target.value) / 100)}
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
            on:change={(e) => calculatorActions.setInflationEnabled(e.target.checked)}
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
              on:input={(e) => calculatorActions.setInflationRate(Number(e.target.value) / 100)}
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
        on:click={() => useTraditionalInputs = !useTraditionalInputs}
      >
        {useTraditionalInputs ? 'Switch to Wheel Inputs' : 'Switch to Traditional Inputs'}
      </button>
    </div>
  </div>
  
  <!-- Results -->
  <div class="results">
    <h2>Results</h2>
    
    {#if results.mode === 'explore'}
      <p class="result-main">
        You'll have: <strong>{formatCurrency(results.finalBalance, inputs.currency)}</strong>
      </p>
      
      {#if inputs.inflationEnabled}
        <p class="result-secondary">
          Inflation-adjusted: <strong>{formatCurrency(results.inflationAdjustedFinalBalance, inputs.currency)}</strong>
        </p>
      {/if}
      
      <p class="result-detail">
        Total contributions: {formatCurrency(results.totalContributions, inputs.currency)}
      </p>
      <p class="result-detail">
        Total interest earned: {formatCurrency(results.totalInterest, inputs.currency)}
      </p>
    {:else}
      <p class="result-main">
        You need to save: <strong>{formatCurrency(results.requiredMonthlyContribution, inputs.currency)}/month</strong>
      </p>
      
      {#if results.yearlyData.length > 0}
        <p class="result-detail">
          Final balance: {formatCurrency(results.yearlyData[results.yearlyData.length - 1].total, inputs.currency)}
        </p>
      {/if}
    {/if}
  </div>
  
  <!-- Charts Section -->
  {#if results.yearlyData.length > 0}
    <ChartSwitcher bind:activeChart />
    
    {#if activeChart === 'area'}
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
  
  <button on:click={calculatorActions.resetToDefaults}>
    Reset to Defaults
  </button>
</div>

<style>
  .container {
    max-width: 800px;
    margin: 2rem auto;
    padding: 2rem;
    font-family: system-ui, -apple-system, sans-serif;
  }
  
  h1 {
    margin-bottom: 2rem;
    color: #2d3748;
  }
  
  .inputs-section {
    margin-bottom: 2rem;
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
  
  input, select {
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
  
  .results {
    margin-top: 2rem;
    padding: 1.5rem;
    background: #f5f5f5;
    border-radius: 8px;
  }
  
  .result-main {
    font-size: 1.25rem;
    margin-bottom: 1rem;
  }
  
  .result-secondary {
    font-size: 1rem;
    color: #666;
    margin-bottom: 1rem;
  }
  
  .result-detail {
    font-size: 0.9rem;
    color: #666;
    margin: 0.25rem 0;
  }
  
  button {
    margin-top: 1rem;
    padding: 0.75rem 1.5rem;
    font-size: 1rem;
    background: #007bff;
    color: white;
    border: none;
    border-radius: 4px;
    cursor: pointer;
  }
  
  button:hover {
    background: #0056b3;
  }
  
  @media (max-width: 768px) {
    .container {
      padding: 1rem;
    }
    
    h1 {
      font-size: 1.5rem;
    }
  }
</style>