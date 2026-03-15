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
 * Generate fully dynamic financial insights based on real calculations
 */
export function calculateInsights(
  result: Omit<CalculationResult, 'insights'>,
  currentReturn: number
): Insight[] {
  const insights: Insight[] = [];

  // Insight 1: Monthly Investment Required
  insights.push({
    title: 'Monthly Investment Required',
    description: `You need to invest this amount every month to achieve your goal on time.`,
    value: `${CURRENCY_SYMBOL}${Math.round(result.monthlySIP).toLocaleString('en-IN')}`,
    icon: 'TrendingUp',
  });

  // Insight 2: Invested vs Goal - showing principal percentage
  const investmentPercentage = (result.totalInvested / result.futureGoalValue) * 100;
  const returnsPercentage = 100 - investmentPercentage;
  insights.push({
    title: 'Your Principal Contribution',
    description: `You'll invest ${investmentPercentage.toFixed(1)}% of your goal value, with returns making up the remaining ${returnsPercentage.toFixed(1)}%.`,
    value: `${investmentPercentage.toFixed(1)}%`,
    icon: 'PieChart',
  });

  // Insight 3: Power of Compounding - showing actual returns generated
  const compoundingReturns = result.totalReturns;
  insights.push({
    title: 'Power of Compounding',
    description: `Your returns will contribute ${CURRENCY_SYMBOL}${Math.round(compoundingReturns).toLocaleString('en-IN')} toward your goal through compounding.`,
    value: `${CURRENCY_SYMBOL}${Math.round(compoundingReturns).toLocaleString('en-IN')}`,
    icon: 'Zap',
  });

  // Insight 4: Higher Returns Impact - dynamic comparison with baseline
  const baselineReturn = 8; // 8% baseline
  if (currentReturn !== baselineReturn) {
    const sipAtBaseline = calculateSIP(result.futureGoalValue, baselineReturn, 
      result.investmentTimeline[result.investmentTimeline.length - 1].year);
    const monthlyDifference = sipAtBaseline - result.monthlySIP;
    
    if (monthlyDifference > 0) {
      insights.push({
        title: 'Returns Impact',
        description: `With ${currentReturn}% returns instead of ${baselineReturn}%, you save ${CURRENCY_SYMBOL}${Math.round(monthlyDifference).toLocaleString('en-IN')} monthly.`,
        value: `${CURRENCY_SYMBOL}${Math.round(monthlyDifference).toLocaleString('en-IN')} saved`,
        icon: 'Award',
      });
    } else if (monthlyDifference < 0) {
      insights.push({
        title: 'Returns Impact',
        description: `With ${currentReturn}% returns instead of ${baselineReturn}%, you invest ${CURRENCY_SYMBOL}${Math.round(Math.abs(monthlyDifference)).toLocaleString('en-IN')} more monthly.`,
        value: `${CURRENCY_SYMBOL}${Math.round(Math.abs(monthlyDifference)).toLocaleString('en-IN')} more`,
        icon: 'Award',
      });
    }
  }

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

  // Generate insights with current return rate
  const insights = calculateInsights(baseResult, state.expectedReturn);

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
 * Generate dynamic smart advice based on real calculations
 */
export function generateSmartAdvice(
  futureGoalValue: number,
  monthlySIP: number,
  currentReturn: number,
  inflationRate: number,
  yearsToGoal: number
): string[] {
  const advice: string[] = [];

  // Advice 1: SIP Optimization - Simulate 10% increase
  const sipIncreasedBy10 = monthlySIP * 1.1;
  const timelineWithHigherSIP = generateInvestmentTimeline(sipIncreasedBy10, currentReturn, yearsToGoal);
  let monthsToReachGoalWithHigherSIP = timelineWithHigherSIP.length;
  for (let i = 0; i < timelineWithHigherSIP.length; i++) {
    if (timelineWithHigherSIP[i].total >= futureGoalValue) {
      monthsToReachGoalWithHigherSIP = timelineWithHigherSIP[i].month;
      break;
    }
  }
  
  const timelineWithCurrentSIP = generateInvestmentTimeline(monthlySIP, currentReturn, yearsToGoal);
  let monthsToReachGoalWithCurrentSIP = timelineWithCurrentSIP.length;
  for (let i = 0; i < timelineWithCurrentSIP.length; i++) {
    if (timelineWithCurrentSIP[i].total >= futureGoalValue) {
      monthsToReachGoalWithCurrentSIP = timelineWithCurrentSIP[i].month;
      break;
    }
  }
  
  const monthsSaved = monthsToReachGoalWithCurrentSIP - monthsToReachGoalWithHigherSIP;
  if (monthsSaved > 0) {
    advice.push(
      `If you increase your SIP by ${CURRENCY_SYMBOL}${Math.round(monthlySIP * 0.1).toLocaleString('en-IN')}, you can reach your goal ${Math.round(monthsSaved)} month${monthsSaved !== 1 ? 's' : ''} earlier.`
    );
  }

  // Advice 2: Inflation Sensitivity - Simulate +2% inflation
  const higherInflation = inflationRate + 2;
  const goalWithHigherInflation = inflateGoalValue(futureGoalValue / Math.pow(1 + inflationRate / 100, yearsToGoal), higherInflation, yearsToGoal);
  const sipWithHigherInflation = calculateSIP(goalWithHigherInflation, currentReturn, yearsToGoal);
  const sipIncreasePercent = ((sipWithHigherInflation - monthlySIP) / monthlySIP) * 100;
  
  advice.push(
    `If inflation rises to ${higherInflation.toFixed(1)}%, your required SIP would increase by approximately ${Math.round(sipIncreasePercent)}%.`
  );

  // Advice 3: Return Sensitivity - Simulate +2% return
  const higherReturn = currentReturn + 2;
  const sipWithHigherReturn = calculateSIP(futureGoalValue, higherReturn, yearsToGoal);
  const sipSavings = monthlySIP - sipWithHigherReturn;
  
  if (sipSavings > 0) {
    advice.push(
      `If expected return increases to ${higherReturn.toFixed(1)}%, your SIP requirement decreases by ${CURRENCY_SYMBOL}${Math.round(sipSavings).toLocaleString('en-IN')}.`
    );
  }

  return advice;
}
