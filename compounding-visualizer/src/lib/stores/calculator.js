// @ts-nocheck
import { writable, derived } from 'svelte/store';
import { calculateExploreMode, calculateTargetMode, validateInputs } from '@utils/calculations.js';
import { updateURLDebounced } from '@/utils/urlState';

export const DEFAULT_INPUTS = {
  mode: 'explore',
  currency: 'EUR',
  principal: 100,
  monthlyContribution: 100,
  years: 30,
  annualRate: 0.07,
  inflationEnabled: false,
  inflationRate: 0.00,
  targetAmount: 1000000
};

/**
 * Raw user inputs
 */
export const inputStore = writable(DEFAULT_INPUTS);

/**
 * Flag to prevent URL updates during initial load
 */
let isInitializing = true;

/**
 * Subscribe to inputStore and update URL when values change
 */
inputStore.subscribe(($inputs) => {
  // Don't update URL during initial page load
  if (isInitializing) return;
  
  // Update URL with debounce
  updateURLDebounced($inputs, 800);
});

/**
 * Initialize store from URL parameters
 */
export function initializeFromURL(urlState) {
  isInitializing = true;
  
  if (urlState) {
    inputStore.update(current => ({
      ...current,
      ...urlState
    }));
  }
  
  // Allow URL updates after initialization
  setTimeout(() => {
    isInitializing = false;
  }, 300);
}

/**
 * Derived calculation results
 * Automatically recalculates when inputs change
 */
export const derivedStore = derived(inputStore, ($inputs) => {
  const validatedInputs = validateInputs($inputs);
  
  if ($inputs.mode === 'explore') {
    const exploreResults = calculateExploreMode({
      principal: validatedInputs.principal,
      monthlyContribution: validatedInputs.monthlyContribution,
      years: validatedInputs.years,
      annualRate: validatedInputs.annualRate,
      inflationEnabled: validatedInputs.inflationEnabled,
      inflationRate: validatedInputs.inflationRate
    });
    
    return {
      mode: 'explore',
      ...exploreResults,
      currency: $inputs.currency,
      inputs: validatedInputs
    };
  } else {
    // Target mode
    const targetResults = calculateTargetMode({
      targetAmount: validatedInputs.targetAmount,
      principal: validatedInputs.principal,
      years: validatedInputs.years,
      annualRate: validatedInputs.annualRate,
      inflationEnabled: validatedInputs.inflationEnabled,
      inflationRate: validatedInputs.inflationRate
    });
    
    return {
      mode: 'target',
      ...targetResults,
      currency: $inputs.currency,
      inputs: validatedInputs
    };
  }
});

/**
 * Helper functions to update specific inputs
 */
export const calculatorActions = {
  setMode(mode) {
    inputStore.update(state => ({ ...state, mode }));
  },
  
  setCurrency(currency) {
    inputStore.update(state => ({ ...state, currency }));
  },
  
  setPrincipal(principal) {
    inputStore.update(state => ({ ...state, principal }));
  },
  
  setMonthlyContribution(monthlyContribution) {
    inputStore.update(state => ({ ...state, monthlyContribution }));
  },
  
  setYears(years) {
    inputStore.update(state => ({ ...state, years }));
  },
  
  setAnnualRate(annualRate) {
    inputStore.update(state => ({ ...state, annualRate }));
  },
  
  setInflationEnabled(inflationEnabled) {
    inputStore.update(state => ({ ...state, inflationEnabled }));
  },
  
  setInflationRate(inflationRate) {
    inputStore.update(state => ({ ...state, inflationRate }));
  },
  
  setTargetAmount(targetAmount) {
    inputStore.update(state => ({ ...state, targetAmount }));
  },
  
  resetToDefaults() {
    inputStore.update(currentState => ({
      ...DEFAULT_INPUTS,
      mode: currentState.mode
    }));
  }
};