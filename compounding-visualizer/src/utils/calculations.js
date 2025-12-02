/**
 * @typedef {'explore' | 'target'} CalculatorMode
 */

/**
 * @typedef {'EUR' | 'USD' | 'GBP' | 'AUD' | 'CAD'} Currency
 */

/**
 * @typedef {Object} YearlyData
 * @property {number} year
 * @property {number} contributions
 * @property {number} interest
 * @property {number} total
 * @property {number} inflationAdjustedTotal
 */

/**
 * @typedef {Object} InputState
 * @property {CalculatorMode} mode
 * @property {Currency} currency
 * @property {number} principal
 * @property {number} monthlyContribution
 * @property {number} years
 * @property {number} annualRate
 * @property {boolean} inflationEnabled
 * @property {number} inflationRate
 * @property {number} targetAmount
 */

/**
 * @typedef {Object} CalculationParams
 * @property {number} principal
 * @property {number} monthlyContribution
 * @property {number} years
 * @property {number} annualRate
 * @property {boolean} inflationEnabled
 * @property {number} inflationRate
 */

/**
 * @typedef {Object} ExploreCalculationResult
 * @property {YearlyData[]} yearlyData
 * @property {number} finalBalance
 * @property {number} inflationAdjustedFinalBalance
 * @property {number} totalContributions
 * @property {number} totalInterest
 */

/**
 * @typedef {Object} TargetCalculationParams
 * @property {number} targetAmount
 * @property {number} principal
 * @property {number} years
 * @property {number} annualRate
 * @property {boolean} inflationEnabled
 * @property {number} inflationRate
 */

/**
 * @typedef {Object} TargetCalculationResult
 * @property {number} requiredMonthlyContribution
 * @property {YearlyData[]} yearlyData
 */

/**
 * Convert annual interest rate to effective monthly rate
 * Formula: monthly_rate = (1 + annual_rate)^(1/12) - 1
 * @param {number} annualRate
 * @returns {number}
 */
function getMonthlyRate(annualRate) {
  return Math.pow(1 + annualRate, 1/12) - 1;
}

/**
 * Calculate compound interest for Explore Mode
 * Monthly compounding with monthly contributions
 * @param {CalculationParams} params
 * @returns {ExploreCalculationResult}
 */
export function calculateExploreMode(params) {
  const {
    principal,
    monthlyContribution,
    years,
    annualRate,
    inflationEnabled,
    inflationRate
  } = params;
  
  console.log('calculateExploreMode called with:', {
    inflationEnabled,
    inflationRate
  });
  
  const monthlyRate = getMonthlyRate(annualRate);
  /** @type {YearlyData[]} */
  const yearlyData = [];
  
  let balance = principal;
  let totalContributions = principal;
  
  for (let year = 1; year <= years; year++) {
    // Process 12 months for this year
    for (let month = 1; month <= 12; month++) {
      // Add monthly contribution
      balance += monthlyContribution;
      totalContributions += monthlyContribution;
      
      // Apply monthly interest
      balance = balance * (1 + monthlyRate);
    }
    
    // Calculate inflation-adjusted value
    let inflationAdjustedBalance;
    if (inflationEnabled) {
      inflationAdjustedBalance = balance / Math.pow(1 + inflationRate, year);
      
      // Debug on last year
      if (year === years) {
        console.log('Year', year, ':', {
          balance,
          inflationRate,
          discountFactor: Math.pow(1 + inflationRate, year),
          inflationAdjustedBalance
        });
      }
    } else {
      inflationAdjustedBalance = balance;
    }
    
    yearlyData.push({
      year,
      contributions: totalContributions,
      interest: balance - totalContributions,
      total: balance,
      inflationAdjustedTotal: inflationAdjustedBalance
    });
  }
  
  const lastYear = yearlyData[yearlyData.length - 1];
  
  return {
    yearlyData,
    finalBalance: lastYear.total,
    inflationAdjustedFinalBalance: lastYear.inflationAdjustedTotal,
    totalContributions,
    totalInterest: lastYear.interest
  };
}

/**
 * Calculate required monthly contribution for Target Mode
 * Uses future value of annuity formula with monthly compounding
 * @param {TargetCalculationParams} params
 * @returns {TargetCalculationResult}
 */
export function calculateTargetMode(params) {
  const {
    targetAmount,
    principal,
    years,
    annualRate,
    inflationEnabled,
    inflationRate
  } = params;
  
  // Adjust target for inflation if enabled
  const adjustedTarget = inflationEnabled
    ? targetAmount * Math.pow(1 + inflationRate, years)
    : targetAmount;
  
  const monthlyRate = getMonthlyRate(annualRate);
  const totalMonths = years * 12;
  
  // Future value of principal with monthly compounding
  const futureValueOfPrincipal = principal * Math.pow(1 + monthlyRate, totalMonths);
  
  // Remaining amount needed from monthly contributions
  const amountNeededFromContributions = adjustedTarget - futureValueOfPrincipal;
  
  // If principal alone exceeds target, monthly contribution is 0
  if (amountNeededFromContributions <= 0) {
    return {
      requiredMonthlyContribution: 0,
      yearlyData: generateYearlyDataForTarget({
        principal,
        monthlyContribution: 0,
        years,
        annualRate,
        inflationEnabled,
        inflationRate
      })
    };
  }
  
  // Future value of annuity formula solved for payment (PMT)
  // FV = PMT × [((1 + r)^n - 1) / r]
  // PMT = FV / [((1 + r)^n - 1) / r]
  
  const growthFactor = Math.pow(1 + monthlyRate, totalMonths);
  const monthlyPaymentNeeded = amountNeededFromContributions / ((growthFactor - 1) / monthlyRate);
  
  // Clamp to reasonable bounds
  const clampedMonthlyPayment = Math.max(0, Math.min(monthlyPaymentNeeded, 100000));
  
  return {
    requiredMonthlyContribution: clampedMonthlyPayment,
    yearlyData: generateYearlyDataForTarget({
      principal,
      monthlyContribution: clampedMonthlyPayment,
      years,
      annualRate,
      inflationEnabled,
      inflationRate
    })
  };
}

/**
 * Helper to generate yearly data for Target Mode
 * Reuses Explore Mode logic
 * @param {CalculationParams} params
 * @returns {YearlyData[]}
 */
function generateYearlyDataForTarget(params) {
  const result = calculateExploreMode(params);
  return result.yearlyData;
}

/**
 * Validate and clamp input values to safe ranges
 * @param {InputState} inputs
 * @returns {InputState}
 */
export function validateInputs(inputs) {
  const {
    mode,
    currency,
    principal,
    monthlyContribution,
    years,
    annualRate,
    inflationEnabled,
    inflationRate,
    targetAmount
  } = inputs;
  
  return {
    mode,
    currency,
    inflationEnabled,
    principal: clamp(principal, 0, 100000),
    monthlyContribution: clamp(monthlyContribution, 0, 5000),
    years: clamp(years, 10, 50),
    annualRate: clamp(annualRate, 0.03, 0.15),
    inflationRate: clamp(inflationRate, 0, 0.10),
    targetAmount: mode === 'target' ? clamp(targetAmount, 100000, 10000000) : targetAmount
  };
}

/**
 * Clamp a number between min and max
 * @param {number} value
 * @param {number} min
 * @param {number} max
 * @returns {number}
 */
function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value));
}