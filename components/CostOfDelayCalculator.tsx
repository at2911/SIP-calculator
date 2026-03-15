'use client';

import React, { useMemo } from 'react';
import { Slider } from '@/components/ui/slider';
import { calculateCostOfDelay, formatCurrency } from '@/lib/calculations';
import { Clock, AlertCircle } from 'lucide-react';

interface CostOfDelayCalculatorProps {
  currentSIP: number;
  futureGoalValue: number;
  annualReturnRate: number;
  yearsToGoal: number;
}

export function CostOfDelayCalculator({
  currentSIP,
  futureGoalValue,
  annualReturnRate,
  yearsToGoal,
}: CostOfDelayCalculatorProps) {
  const [delayYears, setDelayYears] = React.useState(1);

  const delayAnalysis = useMemo(() => {
    return calculateCostOfDelay(futureGoalValue, annualReturnRate, yearsToGoal, delayYears);
  }, [futureGoalValue, annualReturnRate, yearsToGoal, delayYears]);

  return (
    <div className="rounded-lg border border-border bg-white p-6 card-hover">
      <div className="flex items-center gap-2 mb-4">
        <Clock className="h-5 w-5 text-secondary" />
        <h2 className="text-lg font-semibold text-foreground">
          Cost of Delaying Your Investment
        </h2>
      </div>

      <p className="text-sm text-muted-foreground mb-6">
        See how delaying your investment start impacts your monthly SIP requirement
      </p>

      {/* Delay Slider */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-3">
          <label className="text-sm font-medium text-foreground">
            Delay Investment by
          </label>
          <span className="text-lg font-semibold text-secondary">
            {delayYears} year{delayYears !== 1 ? 's' : ''}
          </span>
        </div>
        <Slider
          value={[delayYears]}
          onValueChange={(value) => setDelayYears(value[0])}
          min={1}
          max={5}
          step={1}
          aria-label="Years to delay"
          className="w-full"
        />
      </div>

      {/* Comparison Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        {/* Start Today */}
        <div className="rounded-lg border-2 border-primary bg-blue-50 p-4 animate-in fade-in">
          <p className="text-sm text-muted-foreground mb-2">Start Today</p>
          <p className="text-2xl font-bold text-primary mb-1 animate-number-change">
            {formatCurrency(delayAnalysis.currentSIP)}
          </p>
          <p className="text-xs text-muted-foreground">Monthly SIP</p>
        </div>

        {/* Arrow */}
        <div className="flex items-center justify-center">
          <div className="text-3xl text-muted-foreground">→</div>
        </div>

        {/* After Delay */}
        <div className="rounded-lg border-2 border-secondary bg-red-50 p-4 animate-in fade-in" style={{ animationDelay: '100ms' }}>
          <p className="text-sm text-muted-foreground mb-2">
            Start After {delayYears} Year{delayYears !== 1 ? 's' : ''}
          </p>
          <p className="text-2xl font-bold text-secondary mb-1 animate-number-change">
            {delayAnalysis.remainingYears > 0 
              ? formatCurrency(delayAnalysis.delayedSIP)
              : 'Not possible'}
          </p>
          <p className="text-xs text-muted-foreground">New SIP Required</p>
        </div>
      </div>

      {/* Increase Percentage */}
      {delayAnalysis.remainingYears > 0 && (
        <div className="bg-red-50 border border-secondary/20 rounded-lg p-4">
          <div className="flex items-start gap-3">
            <AlertCircle className="h-5 w-5 text-secondary flex-shrink-0 mt-0.5" />
            <div>
              <p className="font-semibold text-foreground">
                Delaying increases your SIP by{' '}
                <span className="text-secondary">
                  {delayAnalysis.sipIncreasePercent.toFixed(0)}%
                </span>
              </p>
              <p className="text-sm text-muted-foreground mt-1">
                That's an additional {formatCurrency(delayAnalysis.sipIncrease)} every month
                compared to starting today.
              </p>
            </div>
          </div>
        </div>
      )}

      {delayAnalysis.remainingYears <= 0 && (
        <div className="bg-red-50 border border-secondary/20 rounded-lg p-4">
          <div className="flex items-start gap-3">
            <AlertCircle className="h-5 w-5 text-secondary flex-shrink-0 mt-0.5" />
            <div>
              <p className="font-semibold text-foreground">
                Delaying {delayYears} years won't leave enough time to invest
              </p>
              <p className="text-sm text-muted-foreground mt-1">
                Reduce the delay period or extend your investment timeline.
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
