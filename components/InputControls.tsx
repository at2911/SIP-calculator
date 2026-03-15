'use client';

import React from 'react';
import { Slider } from '@/components/ui/slider';
import { INPUT_RANGES, CURRENCY_SYMBOL } from '@/lib/constants';

interface InputControlsProps {
  currentCost: number;
  yearsToGoal: number;
  inflationRate: number;
  expectedReturn: number;
  onCurrentCostChange: (value: number) => void;
  onYearsToGoalChange: (value: number) => void;
  onInflationRateChange: (value: number) => void;
  onExpectedReturnChange: (value: number) => void;
}

export function InputControls({
  currentCost,
  yearsToGoal,
  inflationRate,
  expectedReturn,
  onCurrentCostChange,
  onYearsToGoalChange,
  onInflationRateChange,
  onExpectedReturnChange,
}: InputControlsProps) {
  return (
    <div className="rounded-lg border border-border bg-white p-6 space-y-6 card-hover">
      <h2 className="text-lg font-semibold text-foreground">
        Enter Your Details
      </h2>

      {/* Current Cost */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <label className="text-sm font-medium text-foreground">
            Current Cost of Goal
          </label>
          <span className="text-lg font-semibold text-primary animate-number-change">
            {CURRENCY_SYMBOL}
            {Math.round(currentCost).toLocaleString('en-IN')}
          </span>
        </div>
        <Slider
          value={[currentCost]}
          onValueChange={(value) => onCurrentCostChange(value[0])}
          min={INPUT_RANGES.cost.min}
          max={INPUT_RANGES.cost.max}
          step={INPUT_RANGES.cost.step}
          aria-label="Current cost of goal"
          className="w-full"
        />
        <p className="text-xs text-muted-foreground mt-2">
          Range: {CURRENCY_SYMBOL}
          {INPUT_RANGES.cost.min.toLocaleString('en-IN')} -{' '}
          {CURRENCY_SYMBOL}
          {INPUT_RANGES.cost.max.toLocaleString('en-IN')}
        </p>
      </div>

      {/* Years to Goal */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <label className="text-sm font-medium text-foreground">
            Years to Achieve Goal
          </label>
          <span className="text-lg font-semibold text-primary animate-number-change">
            {yearsToGoal} year{yearsToGoal !== 1 ? 's' : ''}
          </span>
        </div>
        <Slider
          value={[yearsToGoal]}
          onValueChange={(value) => onYearsToGoalChange(value[0])}
          min={INPUT_RANGES.years.min}
          max={INPUT_RANGES.years.max}
          step={INPUT_RANGES.years.step}
          aria-label="Years to achieve goal"
          className="w-full"
        />
        <p className="text-xs text-muted-foreground mt-2">
          Range: {INPUT_RANGES.years.min} - {INPUT_RANGES.years.max} years
        </p>
      </div>

      {/* Inflation Rate */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <label className="text-sm font-medium text-foreground">
            Expected Inflation Rate
          </label>
          <span className="text-lg font-semibold text-primary animate-number-change">
            {inflationRate.toFixed(1)}%
          </span>
        </div>
        <Slider
          value={[inflationRate]}
          onValueChange={(value) => onInflationRateChange(value[0])}
          min={INPUT_RANGES.inflation.min}
          max={INPUT_RANGES.inflation.max}
          step={INPUT_RANGES.inflation.step}
          aria-label="Expected inflation rate"
          className="w-full"
        />
        <p className="text-xs text-muted-foreground mt-2">
          Range: {INPUT_RANGES.inflation.min} - {INPUT_RANGES.inflation.max}%
        </p>
      </div>

      {/* Expected Return */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <label className="text-sm font-medium text-foreground">
            Expected Annual Return
          </label>
          <span className="text-lg font-semibold text-primary animate-number-change">
            {expectedReturn.toFixed(1)}%
          </span>
        </div>
        <Slider
          value={[expectedReturn]}
          onValueChange={(value) => onExpectedReturnChange(value[0])}
          min={INPUT_RANGES.expectedReturn.min}
          max={INPUT_RANGES.expectedReturn.max}
          step={INPUT_RANGES.expectedReturn.step}
          aria-label="Expected annual return"
          className="w-full"
        />
        <p className="text-xs text-muted-foreground mt-2">
          Range: {INPUT_RANGES.expectedReturn.min} - {INPUT_RANGES.expectedReturn.max}%
        </p>
      </div>
    </div>
  );
}
