'use client';

import React, { useState, useCallback } from 'react';
import { InvestmentState } from '@/lib/types';
import { calculateInvestmentPlan } from '@/lib/calculations';
import { GOALS, DEFAULT_INFLATION_RATE, DEFAULT_EXPECTED_RETURN, DEFAULT_YEARS } from '@/lib/constants';
import { GoalSelection } from './GoalSelection';
import { InputControls } from './InputControls';
import { ResultsSummary } from './ResultsSummary';
import { Charts } from './Charts';
import { ScenarioComparison } from './ScenarioComparison';
import { FinancialInsights } from './FinancialInsights';
import { GoalAchievementStatus } from './GoalAchievementStatus';
import { CostOfDelayCalculator } from './CostOfDelayCalculator';
import { SmartAdvice } from './SmartAdvice';

export function InvestmentCalculator() {
  const [state, setState] = useState<InvestmentState>({
    goalType: 'house',
    currentCost: GOALS.house.defaultCost,
    yearsToGoal: DEFAULT_YEARS,
    inflationRate: DEFAULT_INFLATION_RATE,
    expectedReturn: DEFAULT_EXPECTED_RETURN,
    customGoalName: '',
  });

  // Calculate results based on current state
  const result = useCallback(() => {
    return calculateInvestmentPlan(state);
  }, [state])();

  const handleGoalChange = (goalType: string) => {
    const goal = GOALS[goalType];
    setState((prev) => ({
      ...prev,
      goalType: goalType as any,
      currentCost: goal?.defaultCost || prev.currentCost,
    }));
  };

  const handleCurrentCostChange = (value: number) => {
    setState((prev) => ({
      ...prev,
      currentCost: value,
    }));
  };

  const handleYearsToGoalChange = (value: number) => {
    setState((prev) => ({
      ...prev,
      yearsToGoal: value,
    }));
  };

  const handleInflationRateChange = (value: number) => {
    setState((prev) => ({
      ...prev,
      inflationRate: value,
    }));
  };

  const handleExpectedReturnChange = (value: number) => {
    setState((prev) => ({
      ...prev,
      expectedReturn: value,
    }));
  };

  const handleCustomGoalNameChange = (name: string) => {
    setState((prev) => ({
      ...prev,
      customGoalName: name,
    }));
  };

  return (
    <main className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column: Inputs */}
        <div className="lg:col-span-1 space-y-6">
          <GoalSelection
            selectedGoal={state.goalType}
            onSelectGoal={handleGoalChange}
            customGoalName={state.customGoalName}
            onCustomGoalNameChange={handleCustomGoalNameChange}
          />
          <InputControls
            currentCost={state.currentCost}
            yearsToGoal={state.yearsToGoal}
            inflationRate={state.inflationRate}
            expectedReturn={state.expectedReturn}
            onCurrentCostChange={handleCurrentCostChange}
            onYearsToGoalChange={handleYearsToGoalChange}
            onInflationRateChange={handleInflationRateChange}
            onExpectedReturnChange={handleExpectedReturnChange}
          />
        </div>

        {/* Right Column: Results Summary */}
        <div className="lg:col-span-2 space-y-4">
          <ResultsSummary
            futureGoalValue={result.futureGoalValue}
            monthlySIP={result.monthlySIP}
            totalInvested={result.totalInvested}
            totalReturns={result.totalReturns}
          />
          
          {/* Goal Achievement Status */}
          <GoalAchievementStatus
            monthlySIP={result.monthlySIP}
            futureGoalValue={result.futureGoalValue}
            annualReturnRate={state.expectedReturn}
            yearsToGoal={state.yearsToGoal}
          />
        </div>
      </div>

      {/* Charts Section */}
      <Charts
        investmentTimeline={result.investmentTimeline}
        futureGoalValue={result.futureGoalValue}
        totalInvested={result.totalInvested}
        totalReturns={result.totalReturns}
        inflationRate={state.inflationRate}
        yearsToGoal={state.yearsToGoal}
      />

      {/* Cost of Delay Calculator */}
      <CostOfDelayCalculator
        currentSIP={result.monthlySIP}
        futureGoalValue={result.futureGoalValue}
        annualReturnRate={state.expectedReturn}
        yearsToGoal={state.yearsToGoal}
      />

      {/* Scenario Comparison */}
      <ScenarioComparison
        scenarios={result.scenarios}
        currentReturn={state.expectedReturn}
      />

      {/* Smart Advice */}
      <SmartAdvice
        futureGoalValue={result.futureGoalValue}
        monthlySIP={result.monthlySIP}
        currentReturn={state.expectedReturn}
        inflationRate={state.inflationRate}
        yearsToGoal={state.yearsToGoal}
      />

      {/* Financial Insights */}
      <FinancialInsights insights={result.insights} />
    </main>
  );
}
