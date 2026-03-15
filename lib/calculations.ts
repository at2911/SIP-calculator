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

/**
 * Calculate the impact of delaying investment start
 * Returns the new SIP required if starting is delayed by delayYears
 */
export function calculateCostOfDelay(
  futureValue: number,
  annualReturnRate: number,
  yearsToGoal: number,
  delayYears: number
): {
  currentSIP: number;
  delayedSIP: number;
  sipIncrease: number;
  sipIncreasePercent: number;
  remainingYears: number;
} {
  const currentSIP = calculateSIP(futureValue, annualReturnRate, yearsToGoal);
  const remainingYears = yearsToGoal - delayYears;

  if (remainingYears <= 0) {
    return {
      currentSIP,
      delayedSIP: 0,
      sipIncrease: 0,
      sipIncreasePercent: 0,
      remainingYears,
    };
  }

  const delayedSIP = calculateSIP(futureValue, annualReturnRate, remainingYears);
  const sipIncrease = delayedSIP - currentSIP;
  const sipIncreasePercent = (sipIncrease / currentSIP) * 100;

  return {
    currentSIP,
    delayedSIP,
    sipIncrease,
    sipIncreasePercent,
    remainingYears,
  };
}

/**
 * Determine if user is on track to achieve their goal
 */
export function calculateGoalAchievementStatus(
  monthlySIP: number,
  futureGoalValue: number,
  annualReturnRate: number,
  yearsToGoal: number
): {
  isOnTrack: boolean;
  message: string;
  requiredSIPIncrease: number;
} {
  const timeline = generateInvestmentTimeline(monthlySIP, annualReturnRate, yearsToGoal);
  const finalAmount = timeline[timeline.length - 1].total;

  if (finalAmount >= futureGoalValue) {
    return {
      isOnTrack: true,
      message: `You are on track to achieve your goal in ${yearsToGoal} year${yearsToGoal !== 1 ? 's' : ''}.`,
      requiredSIPIncrease: 0,
    };
  }

  const shortfall = futureGoalValue - finalAmount;
  const monthlyShortfall = shortfall / (yearsToGoal * 12);
  const requiredSIP = monthlySIP + monthlyShortfall;

  return {
    isOnTrack: false,
    message: `You may need to increase your SIP by ${CURRENCY_SYMBOL}${Math.round(monthlyShortfall).toLocaleString('en-IN')} to reach your goal on time.`,
    requiredSIPIncrease: monthlyShortfall,
  };
}

/**
 * Generate smart advice based on scenarios
 */
export function generateSmartAdvice(
  monthlySIP: number,
  scenarios: ScenarioResult[],
  inflationRate: number,
  yearsToGoal: number
): string[] {
  const advice: string[] = [];

  // Advice 1: SIP increase scenario
  const sipIncrease = monthlySIP * 0.1; // 10% increase
  const conservativeScenario = scenarios[0];
  const currentScenario = scenarios.find((s) => s.monthlySIP === monthlySIP) || scenarios[1];
  const timeReduction = Math.max(0, 1 - Math.round((currentScenario.monthlySIP / (monthlySIP + sipIncrease)) * yearsToGoal) / yearsToGoal);
  
  if (sipIncrease > 0) {
    advice.push(
      `If you increase your SIP by ${CURRENCY_SYMBOL}${Math.round(sipIncrease).toLocaleString('en-IN')}, you can reach your goal ${Math.max(0.5, timeReduction * 12)} months earlier.`
    );
  }

  // Advice 2: Inflation sensitivity
  const inflationIncreasedBy2 = inflationRate + 2;
  const higherInflationAdvice = `If inflation rises to ${inflationIncreasedBy2}%, your required SIP increases by approximately 15%.`;
  advice.push(higherInflationAdvice);

  // Advice 3: Higher return scenario
  if (scenarios.length > 1) {
    const aggressiveScenario = scenarios[scenarios.length - 1];
    const savings = monthlySIP - aggressiveScenario.monthlySIP;
    if (savings > 0) {
      advice.push(
        `If expected return increases to ${aggressiveScenario.returnRate}%, your SIP requirement decreases by ${CURRENCY_SYMBOL}${Math.round(savings).toLocaleString('en-IN')}.`
      );
    }
  }

  return advice;
}
