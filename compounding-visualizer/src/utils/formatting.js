const CURRENCY_SYMBOLS = {
  EUR: '€',
  USD: '$',
  GBP: '£',
  AUD: 'A$',
  CAD: 'C$'
};

/**
 * Format number as currency
 */
export function formatCurrency(amount, currency = 'EUR') {
  const symbol = CURRENCY_SYMBOLS[currency] || '€';
  const formattedNumber = Math.round(amount).toLocaleString('en-US');
  
  // EUR typically puts symbol after, others before
  if (currency === 'EUR') {
    return `${formattedNumber}${symbol}`;
  }
  
  return `${symbol}${formattedNumber}`;
}

/**
 * Format percentage
 */
export function formatPercentage(decimal, decimals = 1) {
  if (decimal == null || isNaN(decimal)) {
    return 'none';
  }
  return `${(decimal * 100).toFixed(decimals)}%`;
}

/**
 * Format number with thousands separator
 */
export function formatNumber(number, decimals = 0) {
  return number.toLocaleString('en-US', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals
  });
}