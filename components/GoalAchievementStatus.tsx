'use client';

import React from 'react';
import { calculateGoalAchievementStatus, formatCurrency } from '@/lib/calculations';
import { CheckCircle, AlertCircle } from 'lucide-react';

interface GoalAchievementStatusProps {
  monthlySIP: number;
  futureGoalValue: number;
  annualReturnRate: number;
  yearsToGoal: number;
}

export function GoalAchievementStatus({
  monthlySIP,
  futureGoalValue,
  annualReturnRate,
  yearsToGoal,
}: GoalAchievementStatusProps) {
  const status = React.useMemo(() => {
    return calculateGoalAchievementStatus(
      monthlySIP,
      futureGoalValue,
      annualReturnRate,
      yearsToGoal
    );
  }, [monthlySIP, futureGoalValue, annualReturnRate, yearsToGoal]);

  return (
    <div
      className={`rounded-lg border-2 p-4 flex items-start gap-3 animate-in fade-in duration-300 ${
        status.isOnTrack
          ? 'border-green-200 bg-green-50'
          : 'border-amber-200 bg-amber-50'
      }`}
    >
      {status.isOnTrack ? (
        <CheckCircle className="h-5 w-5 text-green-600 flex-shrink-0 mt-0.5" />
      ) : (
        <AlertCircle className="h-5 w-5 text-amber-600 flex-shrink-0 mt-0.5" />
      )}
      <div className="flex-1">
        <p
          className={`font-semibold ${
            status.isOnTrack ? 'text-green-900' : 'text-amber-900'
          }`}
        >
          {status.message}
        </p>
        {!status.isOnTrack && status.requiredSIPIncrease > 0 && (
          <p className="text-sm text-amber-800 mt-1">
            Increase to {formatCurrency(monthlySIP + status.requiredSIPIncrease)} per month to
            stay on track.
          </p>
        )}
      </div>
    </div>
  );
}
