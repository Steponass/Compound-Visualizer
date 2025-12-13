// @ts-nocheck
import { writable, derived } from 'svelte/store';
import { calculateExploreMode, calculateTargetMode, validateInputs } from '@utils/calculations.js';
import { updateURLDebounced } from '@/utils/urlState';

/**
 * @typedef {import('@utils/calculations.js').InputState} InputState
 * @typedef {import('@utils/calculations.js').YearlyData} YearlyData
 * @typedef {import('@utils/calculations.js').Currency} Currency
 * @typedef {import('@utils/calculations.js').CalculatorMode} CalculatorMode
 */

/**
 * @typedef {Object} ExploreResults
 * @property {'explore'} mode
 * @property {YearlyData[]} yearlyData
 * @property {number} finalBalance
 * @property {number} inflationAdjustedFinalBalance
 * @property {number} totalContributions
 * @property {number} totalInterest
 * @property {Currency} currency
 * @property {InputState} inputs
 */

/**
 * @typedef {Object} TargetResults
 * @property {'target'} mode
 * @property {number} requiredMonthlyContribution
 * @property {YearlyData[]} yearlyData
 * @property {Currency} currency
 * @property {InputState} inputs
 */

/**
 * @typedef {ExploreResults | TargetResults} DerivedResults
 */

/**
 * Default input values
 * @type {InputState}
 */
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
 * @type {boolean}
 */
let isInitializing = true;

/**
 * Subscribe to inputStore and update URL when values change
 */
inputStore.subscribe(($inputs) => {
  // Don't update URL during initial page load
  if (isInitializing) return;
  
  // Update URL with debounce
  updateURLDebounced($inputs, 1000);
});

/**
 * Initialize store from URL parameters
 * @param {Partial<InputState>} urlState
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
  }, 100);
}

/**
 * Derived calculation results
 * Automatically recalculates when inputs change
 * @type {import('svelte/store').Readable<DerivedResults>}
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
  /**
   * @param {CalculatorMode} mode
   */
  setMode(mode) {
    inputStore.update(state => ({ ...state, mode }));
  },
  
  /**
   * @param {Currency} currency
   */
  setCurrency(currency) {
    inputStore.update(state => ({ ...state, currency }));
  },
  
  /**
   * @param {number} principal
   */
  setPrincipal(principal) {
    inputStore.update(state => ({ ...state, principal }));
  },
  
  /**
   * @param {number} monthlyContribution
   */
  setMonthlyContribution(monthlyContribution) {
    inputStore.update(state => ({ ...state, monthlyContribution }));
  },
  
  /**
   * @param {number} years
   */
  setYears(years) {
    inputStore.update(state => ({ ...state, years }));
  },
  
  /**
   * @param {number} annualRate
   */
  setAnnualRate(annualRate) {
    inputStore.update(state => ({ ...state, annualRate }));
  },
  
  /**
   * @param {boolean} inflationEnabled
   */
  setInflationEnabled(inflationEnabled) {
    inputStore.update(state => ({ ...state, inflationEnabled }));
  },
  
  /**
   * @param {number} inflationRate
   */
  setInflationRate(inflationRate) {
    inputStore.update(state => ({ ...state, inflationRate }));
  },
  
  /**
   * @param {number} targetAmount
   */
  setTargetAmount(targetAmount) {
    inputStore.update(state => ({ ...state, targetAmount }));
  },
  
  resetToDefaults() {
    inputStore.set(DEFAULT_INPUTS);
  }
};