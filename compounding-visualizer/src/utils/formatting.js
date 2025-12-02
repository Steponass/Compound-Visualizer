/**
 * @typedef {import('./calculations.js').Currency} Currency
 */

/**
 * Currency symbols map
 * @type {Record<Currency, string>}
 */
const CURRENCY_SYMBOLS = {
  EUR: '€',
  USD: '$',
  GBP: '£',
  AUD: 'A$',
  CAD: 'C$'
};

/**
 * Format number as currency
 * @param {number} amount
 * @param {Currency} [currency='EUR']
 * @returns {string}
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
 * @param {number} decimal
 * @param {number} [decimals=1]
 * @returns {string}
 */
export function formatPercentage(decimal, decimals = 1) {
  return `${(decimal * 100).toFixed(decimals)}%`;
}

/**
 * Format number with thousands separator
 * @param {number} number
 * @param {number} [decimals=0]
 * @returns {string}
 */
export function formatNumber(number, decimals = 0) {
  return number.toLocaleString('en-US', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals
  });
}