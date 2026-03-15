'use client';

import React from 'react';
import { generateSmartAdvice } from '@/lib/calculations';
import { Lightbulb, TrendingUp } from 'lucide-react';

interface SmartAdviceProps {
  futureGoalValue: number;
  monthlySIP: number;
  currentReturn: number;
  inflationRate: number;
  yearsToGoal: number;
}

export function SmartAdvice({
  futureGoalValue,
  monthlySIP,
  currentReturn,
  inflationRate,
  yearsToGoal,
}: SmartAdviceProps) {
  const adviceList = React.useMemo(() => {
    return generateSmartAdvice(futureGoalValue, monthlySIP, currentReturn, inflationRate, yearsToGoal);
  }, [futureGoalValue, monthlySIP, currentReturn, inflationRate, yearsToGoal]);

  return (
    <div className="rounded-lg border border-border bg-white p-6">
      <div className="flex items-center gap-2 mb-4">
        <Lightbulb className="h-5 w-5 text-secondary" />
        <h2 className="text-lg font-semibold text-foreground">
          Smart Investment Advice
        </h2>
      </div>

      <p className="text-sm text-muted-foreground mb-4">
        Personalized recommendations based on your goal and scenario analysis
      </p>

      <div className="space-y-3">
        {adviceList.map((advice, index) => (
          <div
            key={index}
            className="flex gap-3 p-3 rounded-lg bg-blue-50 border border-primary/20 hover:border-primary/40 transition-colors animate-in fade-in"
            style={{ animationDelay: `${index * 100}ms` }}
          >
            <TrendingUp className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
            <p className="text-sm text-foreground leading-relaxed">{advice}</p>
          </div>
        ))}
      </div>

      <div className="mt-6 bg-muted p-4 rounded-lg border border-border">
        <p className="text-sm text-foreground">
          <span className="font-semibold block mb-2">💡 Pro Tip:</span>
          Review these recommendations quarterly as your goals, timeline, and market conditions
          change. Adjust your investment strategy to stay aligned with your objectives.
        </p>
      </div>
    </div>
  );
}
