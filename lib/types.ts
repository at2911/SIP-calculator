// Investment Calculator Types

export interface InvestmentState {
  goalType: GoalType;
  currentCost: number;
  yearsToGoal: number;
  inflationRate: number;
  expectedReturn: number;
  customGoalName?: string;
}

export interface CalculationResult {
  futureGoalValue: number;
  monthlySIP: number;
  totalInvested: number;
  totalReturns: number;
  investmentTimeline: TimelineData[];
  scenarios: ScenarioResult[];
  insights: Insight[];
}

export interface TimelineData {
  month: number;
  invested: number;
  returns: number;
  total: number;
  year: number;
}

export interface ScenarioResult {
  returnRate: number;
  label: string;
  monthlySIP: number;
  totalInvested: number;
  totalReturns: number;
  finalAmount: number;
}

export interface Insight {
  title: string;
  description: string;
  value: string;
  icon?: string;
}

export type GoalType = 'house' | 'education' | 'car' | 'travel' | 'wedding' | 'custom';

export interface Goal {
  id: GoalType;
  label: string;
  icon: string;
  defaultCost: number;
}
