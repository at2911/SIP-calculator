import {
  InvestmentState,
  CalculationResult,
  TimelineData,
  ScenarioResult,
  Insight,
} from './types';
import { SCENARIO_RATES, CURRENCY_SYMBOL } from './constants';

/**
 * Calculate the future value of the goal considering inflation
 * Formula: FV = PresentCost × (1 + inflationRate)^years
 */
export function inflateGoalValue(
  presentCost: number,
  inflationRate: number,
  years: number
): number {
  const rate = inflationRate / 100;
  return presentCost * Math.pow(1 + rate, years);
}

/**
 * Calculate the monthly SIP (Systematic Investment Plan) required
 * Formula: SIP = FV × r / ((1 + r)^n - 1) × (1 + r)
 * Where:
 * - FV = Future Value
 * - r = monthly interest rate (annual rate / 12 / 100)
 * - n = number of months (years × 12)
 */
export function calculateSIP(
  futureValue: number,
  annualReturnRate: number,
  years: number
): number {
  const monthlyRate = annualReturnRate / 12 / 100;
  const numberOfMonths = years * 12;

  if (monthlyRate === 0) {
    // If no return, simple division
    return futureValue / numberOfMonths;
  }

  const numerator = futureValue * monthlyRate;
  const denominator = Math.pow(1 + monthlyRate, numberOfMonths) - 1;
  const sip = (numerator / denominator) * (1 + monthlyRate);

  return isFinite(sip) ? sip : 0;
}

/**
 * Generate month-by-month investment timeline data
 */
export function generateInvestmentTimeline(
  monthlySIP: number,
  annualReturnRate: number,
  years: number
): TimelineData[] {
  const timeline: TimelineData[] = [];
  const monthlyRate = annualReturnRate / 12 / 100;
  const totalMonths = years * 12;

  let totalInvested = 0;
  let totalValue = 0;

  for (let month = 1; month <= totalMonths; month++) {
    // Add monthly SIP contribution
    totalInvested += monthlySIP;

    // Calculate returns on total value
    const returnsThisMonth = totalValue * monthlyRate;
    totalValue += monthlySIP + returnsThisMonth;

    timeline.push({
      month,
      invested: Math.round(totalInvested),
      returns: Math.round(totalValue - totalInvested),
      total: Math.round(totalValue),
      year: Math.ceil(month / 12),
    });
  }

  return timeline;
}

/**
 * Calculate SIP requirements for different return scenarios
 */
export function calculateScenarios(
  futureValue: number,
  years: number
): ScenarioResult[] {
  return SCENARIO_RATES.map((rate) => {
    const monthlySIP = calculateSIP(futureValue, rate, years);
    const totalInvested = monthlySIP * years * 12;
    const timeline = generateInvestmentTimeline(monthlySIP, rate, years);
    const finalData = timeline[timeline.length - 1];
    const totalReturns = finalData.returns;

    return {
      returnRate: rate,
      label:
        rate === 8 ? 'Conservative' : rate === 10 ? 'Moderate' : 'Aggressive',
      monthlySIP,
      totalInvested,
      totalReturns,
      finalAmount: finalData.total,
    };
  });
}

/**
 * Generate financial insights based on calculations
 */
export function calculateInsights(
  result: Omit<CalculationResult, 'insights'>
): Insight[] {
  const insights: Insight[] = [];
  const moderateScenario = result.scenarios[1]; // 10% scenario

  // Insight 1: Monthly SIP amount
  insights.push({
    title: 'Monthly Investment Required',
    description: `You need to invest ${CURRENCY_SYMBOL}${Math.round(result.monthlySIP).toLocaleString('en-IN')} every month to achieve your goal.`,
    value: `${CURRENCY_SYMBOL}${Math.round(result.monthlySIP).toLocaleString('en-IN')}`,
    icon: 'TrendingUp',
  });

  // Insight 2: Total invested vs goal
  const investmentPercentage = (result.totalInvested / result.futureGoalValue) * 100;
  insights.push({
    title: 'Invested vs Goal',
    description: `You'll invest ${investmentPercentage.toFixed(1)}% of your goal value, with the rest coming from returns.`,
    value: `${investmentPercentage.toFixed(1)}%`,
    icon: 'PieChart',
  });

  // Insight 3: Power of compounding
  const returnsPercentage = (result.totalReturns / result.futureGoalValue) * 100;
  insights.push({
    title: 'Power of Compounding',
    description: `Your returns will contribute ${returnsPercentage.toFixed(1)}% of your goal value through compounding.`,
    value: `${CURRENCY_SYMBOL}${Math.round(result.totalReturns).toLocaleString('en-IN')}`,
    icon: 'Zap',
  });

  // Insight 4: Scenario comparison
  const conservativeVsModerateDiff = moderateScenario.monthlySIP - result.scenarios[0].monthlySIP;
  insights.push({
    title: 'Higher Returns = Lower SIP',
    description: `With 10% returns instead of 8%, you save ${CURRENCY_SYMBOL}${Math.round(conservativeVsModerateDiff).toLocaleString('en-IN')} monthly.`,
    value: `${CURRENCY_SYMBOL}${Math.round(conservativeVsModerateDiff).toLocaleString('en-IN')} saved`,
    icon: 'Award',
  });

  return insights;
}

/**
 * Main calculation function that orchestrates all calculations
 */
export function calculateInvestmentPlan(
  state: InvestmentState
): CalculationResult {
  // Calculate future goal value with inflation
  const futureGoalValue = inflateGoalValue(
    state.currentCost,
    state.inflationRate,
    state.yearsToGoal
  );

  // Calculate monthly SIP for expected return rate
  const monthlySIP = calculateSIP(
    futureGoalValue,
    state.expectedReturn,
    state.yearsToGoal
  );

  // Generate investment timeline
  const investmentTimeline = generateInvestmentTimeline(
    monthlySIP,
    state.expectedReturn,
    state.yearsToGoal
  );

  // Get final timeline data
  const finalTimelineData = investmentTimeline[investmentTimeline.length - 1];
  const totalInvested = finalTimelineData.invested;
  const totalReturns = finalTimelineData.returns;

  // Calculate scenarios
  const scenarios = calculateScenarios(futureGoalValue, state.yearsToGoal);

  // Create base result without insights
  const baseResult: Omit<CalculationResult, 'insights'> = {
    futureGoalValue,
    monthlySIP,
    totalInvested,
    totalReturns,
    investmentTimeline,
    scenarios,
  };

  // Generate insights
  const insights = calculateInsights(baseResult);

  return {
    ...baseResult,
    insights,
  };
}

/**
 * Format currency for display
 */
export function formatCurrency(amount: number): string {
  return `${CURRENCY_SYMBOL}${Math.round(amount).toLocaleString('en-IN')}`;
}

/**
 * Format percentage for display
 */
export function formatPercentage(value: number, decimals: number = 2): string {
  return `${value.toFixed(decimals)}%`;
}
