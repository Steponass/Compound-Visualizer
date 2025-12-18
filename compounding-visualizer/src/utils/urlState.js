/**
 * Serialize input state to URL search params
 */
export function serializeState(inputs) {
  const params = new URLSearchParams();
  
  params.set('mode', inputs.mode);
  params.set('currency', inputs.currency);
  params.set('principal', inputs.principal.toString());
  params.set('monthlyContribution', inputs.monthlyContribution.toString());
  params.set('years', inputs.years.toString());
  params.set('rate', (inputs.annualRate * 100).toFixed(2)); // Store as percentage
  params.set('inflationEnabled', inputs.inflationEnabled.toString());
  params.set('inflationRate', (inputs.inflationRate * 100).toFixed(2)); // Store as percentage
  params.set('targetAmount', inputs.targetAmount.toString());
  
  return params;
}

/**
 * Deserialize URL search params to input state
 */
export function deserializeState(searchParams) {
  // If no params, return null to use defaults
  if (searchParams.toString() === '') {
    return null;
  }
  
  const state = {};
  
  const mode = searchParams.get('mode');
  if (mode) state.mode = mode;
  
  const currency = searchParams.get('currency');
  if (currency) state.currency = currency;
  
  const principal = searchParams.get('principal');
  if (principal) state.principal = parseFloat(principal);
  
  const monthlyContribution = searchParams.get('monthlyContribution');
  if (monthlyContribution) state.monthlyContribution = parseFloat(monthlyContribution);
  
  const years = searchParams.get('years');
  if (years) state.years = parseInt(years);
  
  // Rate (convert from percentage to decimal)
  const rate = searchParams.get('rate');
  if (rate) state.annualRate = parseFloat(rate) / 100;
  
  const inflationEnabled = searchParams.get('inflationEnabled');
  if (inflationEnabled) state.inflationEnabled = inflationEnabled === 'true';
  
  // Inflation rate (convert from percentage to decimal)
  const inflationRate = searchParams.get('inflationRate');
  if (inflationRate) state.inflationRate = parseFloat(inflationRate) / 100;
  
  const targetAmount = searchParams.get('targetAmount');
  if (targetAmount) state.targetAmount = parseFloat(targetAmount);
  
  return state;
}

/**
 * Validate deserialized state and check if all values are within valid ranges
 */
export function isValidState(state) {
  // Check mode
  if (state.mode && !['explore', 'target'].includes(state.mode)) {
    return false;
  }
  
  // Check currency
  if (state.currency && !['EUR', 'USD', 'GBP', 'AUD', 'CAD'].includes(state.currency)) {
    return false;
  }
  
  // Check principal range
  if (state.principal !== undefined && (state.principal < 0 || state.principal > 100000)) {
    return false;
  }
  
  // Check monthly contribution range
  if (state.monthlyContribution !== undefined && (state.monthlyContribution < 0 || state.monthlyContribution > 5000)) {
    return false;
  }
  
  // Check years range
  if (state.years !== undefined && (state.years < 10 || state.years > 50)) {
    return false;
  }
  
  // Check annual rate range
  if (state.annualRate !== undefined && (state.annualRate < 0.03 || state.annualRate > 0.15)) {
    return false;
  }
  
  // Check inflation rate range
  if (state.inflationRate !== undefined && (state.inflationRate < 0 || state.inflationRate > 0.10)) {
    return false;
  }
  
  // Check target amount range
  if (state.targetAmount !== undefined && (state.targetAmount < 100000 || state.targetAmount > 10000000)) {
    return false;
  }
  
  return true;
}

/**
 * Update browser URL with current state (debounced)
 */
export function updateURL(inputs) {
  const params = serializeState(inputs);
  const newURL = `${window.location.pathname}?${params.toString()}`;
  
  // Use replaceState to avoid cluttering browser history
  window.history.replaceState({}, '', newURL);
}

/**
 * Debounced version of updateURL
 */
let debounceTimer = null;

/**
 * Update URL after debounce delay
 */
export function updateURLDebounced(inputs, delay = 1000) {
  if (debounceTimer) clearTimeout(debounceTimer);
  
  debounceTimer = setTimeout(() => {
    updateURL(inputs);
  }, delay);
}

/**
 * Get current URL as shareable text
 */
export function getShareableURL() {
  return window.location.href;
}