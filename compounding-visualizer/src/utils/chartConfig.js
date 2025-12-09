/**
 * @typedef {import('./calculations.js').YearlyData} YearlyData
 * @typedef {import('./calculations.js').Currency} Currency
 */

import { formatCurrency } from './formatting.js';

/**
 * Get the current value of a CSS custom property
 * @param {string} propertyName - The CSS custom property name (e.g., '--clr-txt-strong')
 * @returns {string} The computed value of the CSS custom property
 */
function getCSSCustomProperty(propertyName) {
  return getComputedStyle(document.documentElement)
    .getPropertyValue(propertyName)
    .trim();
}

/**
 * Get common chart theme colors
 * @returns {Object} Chart color configuration
 */
export function getChartColors() {
  return {
    contributions: '#6E2980',
    interest: '#FACF2E',
    grid: '#D7BAA7',
    text: getCSSCustomProperty('--clr-txt-strong'),
  };
}

/**
 * Generate stacked area chart configuration
 * @param {YearlyData[]} yearlyData
 * @param {Currency} currency
 * @param {boolean} showInflationAdjusted
 * @returns {Object} ECharts option object
 */
export function getStackedAreaConfig(yearlyData, currency, showInflationAdjusted = false) {
  const years = yearlyData.map(d => `Year ${d.year}`);

  // Contributions are always shown in nominal terms (what you actually put in)
  const contributions = yearlyData.map(d => d.contributions);

  // Interest is shown in real terms (purchasing power) when inflation is toggled on
  const interest = showInflationAdjusted
    ? yearlyData.map(d => d.realInterest)
    : yearlyData.map(d => d.interest);

  const CHART_COLORS = getChartColors();

  return {
    backgroundColor: 'transparent',
    tooltip: {
      trigger: 'axis',
      axisPointer: {
        type: 'cross',
        label: {
          backgroundColor: '#6a7985'
        }
      },
      formatter: (params) => {
        if (!params || params.length === 0) return '';

        const yearIndex = params[0].dataIndex;
        const data = yearlyData[yearIndex];

        let html = `<strong>Year ${data.year}</strong><br/>`;

        if (showInflationAdjusted) {
          html += `Total (Real): ${formatCurrency(data.realTotal, currency)}<br/>`;
          html += `<span style="color:${CHART_COLORS.contributions}">●</span> Contributions: ${formatCurrency(data.contributions, currency)}<br/>`;
          html += `<span style="color:${CHART_COLORS.interest}">●</span> Interest (Real): ${formatCurrency(data.realInterest, currency)}`;
          html += `<br/><em style="color:#718096; font-size:12px;">Real = Purchasing power in today's dollars</em>`;
        } else {
          html += `Total: ${formatCurrency(data.total, currency)}<br/>`;
          html += `<span style="color:${CHART_COLORS.contributions}">●</span> Contributions: ${formatCurrency(data.contributions, currency)}<br/>`;
          html += `<span style="color:${CHART_COLORS.interest}">●</span> Interest: ${formatCurrency(data.interest, currency)}`;
        }

        return html;
      }
    },
    grid: {
      left: '3%',
      right: '4%',
      bottom: '3%',
      top: '10%',
      containLabel: true
    },
    xAxis: {
      type: 'category',
      boundaryGap: false,
      data: years,
      axisLine: {
        lineStyle: {
          color: CHART_COLORS.grid
        }
      },
      axisLabel: {
        color: CHART_COLORS.text,
        formatter: (value) => {
          // Show every nth label to avoid crowding
          const yearNum = parseInt(value.replace('Year ', ''));
          return yearNum % 5 === 0 || yearNum === 1 ? value : '';
        }
      }
    },
    yAxis: {
      type: 'value',
      axisLine: {
        show: false
      },
      axisLabel: {
        color: CHART_COLORS.text,
        formatter: (value) => formatCurrency(value, currency)
      },
      splitLine: {
        lineStyle: {
          color: CHART_COLORS.grid,
          type: 'dashed'
        }
      }
    },
    series: [
      {
        name: 'Your contributions',
        type: 'line',
        stack: 'Total',
        areaStyle: {
          color: CHART_COLORS.contributions,
          opacity: 0.9
        },
        lineStyle: {
          width: 0
        },
        showSymbol: false,
            emphasis: {
      focus: 'series',
      itemStyle: {
        color: CHART_COLORS.contributions,  // Marker fill color
        borderColor: '#ffffff',              // White border
        borderWidth: 2,                      // Border thickness
        shadowBlur: 4,                       // Shadow blur
        shadowColor: 'rgba(0, 0, 0, 0.3)'   // Shadow color
      },
      symbolSize: 8  // Size of the hover marker
    },
        data: contributions,

        animationEasing: 'cubicOut'
      },
      {
        name: 'Total interest earned',
        type: 'line',
        stack: 'Total',
        areaStyle: {
          color: CHART_COLORS.interest,
          opacity: 0.9
        },
        lineStyle: {
          width: 0
        },
        showSymbol: false,
            emphasis: {
      focus: 'series',
      itemStyle: {
        color: CHART_COLORS.contributions,  // Marker fill color
        borderColor: '#ffffff',              // White border
        borderWidth: 2,                      // Border thickness
        shadowBlur: 4,                       // Shadow blur
        shadowColor: 'rgba(0, 0, 0, 0.3)'   // Shadow color
      },
      symbolSize: 8  // Size of the hover marker
    },
        data: interest,

      }
    ]
  };
}

/**
 * Generate pie chart configuration for final year breakdown
 * @param {YearlyData} finalYearData
 * @param {Currency} currency
 * @param {boolean} showInflationAdjusted
 * @returns {Object} ECharts option object
 */
export function getPieChartConfig(finalYearData, currency, showInflationAdjusted = false) {
  // Contributions are always nominal (what you actually put in)
  const contributionsValue = finalYearData.contributions;

  // Interest is shown as real (purchasing power) when inflation is toggled on
  const interestValue = showInflationAdjusted
    ? finalYearData.realInterest
    : finalYearData.interest;

  const CHART_COLORS = getChartColors();

  return {
    backgroundColor: 'transparent',
    tooltip: {
      trigger: 'item',
      formatter: (params) => {
        const value = params.value;
        const percent = params.percent;
        return `${params.name}<br/>${formatCurrency(value, currency)} (${percent}%)`;
      }
    },
    legend: {
      orient: 'horizontal',
      bottom: '0%',
      left: 'center',
      textStyle: {
        color: CHART_COLORS.text
      }
    },
    series: [
      {
        name: 'Breakdown',
        type: 'pie',
        radius: ['20%', '80%'],
        center: ['50%', '45%'],
        avoidLabelOverlap: false,
        itemStyle: {
          borderRadius: 2,
          // borderColor: '#fff',
          // borderWidth: 2
        },
        label: {
          show: true,
          position: 'inside',
          formatter: (params) => {
            return `${params.percent}%`;
          },
          fontSize: 16,
          fontWeight: 'bold'
        },
        emphasis: {
          label: {
            show: true,
            fontSize: 16,
            fontWeight: 'bold'
          },
          itemStyle: {
            shadowBlur: 10,
            shadowOffsetX: 0,
            shadowColor: 'rgba(0, 0, 0, 0.5)'
          }
        },
        labelLine: {
          show: true,
          length: 15,
          length2: 10
        },
        data: [
          {
            value: contributionsValue,
            name: 'Your contributions',
            itemStyle: {
              color: CHART_COLORS.contributions
            },
            label: {
              color: '#ffffff' // White text for darker background
            }
          },
          {
            value: interestValue,
            name: 'Total interest earned',
            itemStyle: {
              color: CHART_COLORS.interest
            },
            label: {
              color: '#000000' // Black text for lighter background
            }
          }
        ],
        animation: true,
        animationDuration: 500,
        animationEasing: 'cubicOut'
      }
    ]
  };
}