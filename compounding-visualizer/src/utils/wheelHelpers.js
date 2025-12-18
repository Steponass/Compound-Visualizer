/**
 * Format currency value with smart abbreviation
 */
export function formatCurrencyValue(value, symbol = '€') {
  if (value < 10000) {
    return `${symbol}${value.toLocaleString('en-US')}`;
  }

  // Handle millions (≥1,000,000)
  if (value >= 1000000) {
    const millions = value / 1000000;
    // Remove unnecessary decimals (e.g., 1.0M -> 1M, but keep 1.5M)
    const formattedMillions = millions % 1 === 0 ? millions : millions.toFixed(1);
    return `${symbol}${formattedMillions}M`;
  }

  // Handle thousands (10,000 - 999,999)
  const thousands = value / 1000;
  return `${symbol}${thousands}k`;
}

/**
 * Format percentage value
 */
export function formatPercentageValue(value) {
  const percent = value * 100;
  
  // If has decimals, show them
  if (percent % 1 !== 0) {
    return `${percent.toFixed(2)}%`;
  }
  
  return `${percent}%`;
}

/**
 * Generate wheel items for principal (starting with)
 * Adaptive steps: €100-€2k (€100), €2k-€10k (€500), €10k-€50k (€1k), €50k-€100k (€5k)
 */
export function generatePrincipalItems(currency = 'EUR') {
  const symbol = getCurrencySymbol(currency);
  const items = [];

  // Start with €0
  items.push({
    value: 0,
    label: formatCurrencyValue(0, symbol)
  });

  // €100 - €2,000 (step €100)
  for (let i = 100; i <= 2000; i += 100) {
    items.push({
      value: i,
      label: formatCurrencyValue(i, symbol)
    });
  }
  
  // €2,000 - €10,000 (step €500)
  for (let i = 2500; i <= 10000; i += 500) {
    items.push({
      value: i,
      label: formatCurrencyValue(i, symbol)
    });
  }
  
  // €10,000 - €50,000 (step €1,000)
  for (let i = 11000; i <= 50000; i += 1000) {
    items.push({
      value: i,
      label: formatCurrencyValue(i, symbol)
    });
  }
  
  // €50,000 - €100,000 (step €5,000)
  for (let i = 55000; i <= 100000; i += 5000) {
    items.push({
      value: i,
      label: formatCurrencyValue(i, symbol)
    });
  }
  
  return items;
}

/**
 * Generate wheel items for monthly contribution
 * Simple: €0 - €5,000 (step €100)
 */
export function generateMonthlyItems(currency = 'EUR') {
  const symbol = getCurrencySymbol(currency);
  const items = [];

  // Start with €0
  items.push({
    value: 0,
    label: formatCurrencyValue(0, symbol)
  });

  // Add €50
  items.push({
    value: 50,
    label: formatCurrencyValue(50, symbol)
  });

  // Continue with €100 increments from €100 onwards
  for (let i = 100; i <= 5000; i += 100) {
    items.push({
      value: i,
      label: formatCurrencyValue(i, symbol)
    });
  }

  return items;
}

/**
 * Generate wheel items for years
 * Simple: 10 - 50 (step 1)
 */
export function generateYearsItems() {
  const items = [];
  
  for (let i = 10; i <= 50; i += 1) {
    items.push({
      value: i,
      label: `${i} years`
    });
  }
  
  return items;
}

/**
 * Generate wheel items for interest rate
 * Simple: 3% - 15% (step 0.5%)
 */
export function generateInterestRateItems() {
  const items = [];
  
  for (let i = 0.03; i <= 0.15; i += 0.005) {
    items.push({
      value: i,
      label: formatPercentageValue(i)
    });
  }
  
  return items;
}

/**
 * Generate wheel items for inflation rate
 * Simple: 0% - 10% (step 0.25%)
 */
export function generateInflationRateItems() {
  const items = [];
  
  for (let i = 0; i <= 0.10; i += 0.0025) {
    items.push({
      value: i,
      label: formatPercentageValue(i)
    });
  }
  
  return items;
}

/**
 * Generate wheel items for target amount
 * Adaptive steps: €100k-€1M (€50k), €1M-€10M (€500k)
 */
export function generateTargetAmountItems(currency = 'EUR') {
  const symbol = getCurrencySymbol(currency);
  const items = [];
  
  // €100,000 - €1,000,000 (step €50,000)
  for (let i = 100000; i <= 1000000; i += 50000) {
    items.push({
      value: i,
      label: formatCurrencyValue(i, symbol)
    });
  }
  
  // €1,000,000 - €10,000,000 (step €500,000)
  for (let i = 1500000; i <= 10000000; i += 500000) {
    items.push({
      value: i,
      label: formatCurrencyValue(i, symbol)
    });
  }
  
  return items;
}

/**
 * Get currency symbol
 */
function getCurrencySymbol(currency) {
  const symbols = {
    EUR: '€',
    USD: '$',
    GBP: '£',
    AUD: 'A$',
    CAD: 'C$'
  };
  
  return symbols[currency] || '€';
}

/**
 * Find closest item to a given value
 */
export function findClosestItem(items, value) {
  return items.reduce((prev, curr) => {
    return Math.abs(curr.value - value) < Math.abs(prev.value - value) ? curr : prev;
  });
}