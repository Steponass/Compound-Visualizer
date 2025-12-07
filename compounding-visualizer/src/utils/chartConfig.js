/**
 * @typedef {import('./calculations.js').YearlyData} YearlyData
 * @typedef {import('./calculations.js').Currency} Currency
 */

import { formatCurrency } from './formatting.js';

/**
 * Get common chart theme colors
 */
export const CHART_COLORS = {
  contributions: '#99063c',
  interest: '#3f3569',
  background: '#f7fafc',
  grid: '#e2e8f0',
  text: '#2d3748',
  textWhite: '#ffffff',
};

/**
 * Generate stacked area chart configuration
 * @param {YearlyData[]} yearlyData
 * @param {Currency} currency
 * @param {boolean} showInflationAdjusted
 * @returns {Object} ECharts option object
 */
export function getStackedAreaConfig(yearlyData, currency, showInflationAdjusted = false) {
  const years = yearlyData.map(d => `Year ${d.year}`);
  const contributions = yearlyData.map(d => d.contributions);
  const interest = yearlyData.map(d => d.interest);

  // For inflation-adjusted, recalculate stacked values
  const inflationAdjustedContributions = showInflationAdjusted
    ? yearlyData.map(d => d.inflationAdjustedTotal - (d.inflationAdjustedTotal - d.contributions))
    : contributions;

  const inflationAdjustedInterest = showInflationAdjusted
    ? yearlyData.map(d => d.inflationAdjustedTotal - inflationAdjustedContributions[yearlyData.indexOf(d)])
    : interest;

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
        html += `Total: ${formatCurrency(showInflationAdjusted ? data.inflationAdjustedTotal : data.total, currency)}<br/>`;
        html += `<span style="color:${CHART_COLORS.contributions}">●</span> Contributions: ${formatCurrency(data.contributions, currency)}<br/>`;
        html += `<span style="color:${CHART_COLORS.interest}">●</span> Interest: ${formatCurrency(data.interest, currency)}`;

        if (showInflationAdjusted) {
          html += `<br/><em style="color:#718096; font-size:12px;">Inflation-adjusted values</em>`;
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
        data: showInflationAdjusted ? inflationAdjustedContributions : contributions,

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
        data: showInflationAdjusted ? inflationAdjustedInterest : interest,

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
  const total = showInflationAdjusted
    ? finalYearData.inflationAdjustedTotal
    : finalYearData.total;

  const contributionsValue = finalYearData.contributions;
  const interestValue = total - contributionsValue;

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