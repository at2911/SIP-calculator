'use client';

import React from 'react';
import { ScenarioResult } from '@/lib/types';
import { formatCurrency } from '@/lib/calculations';
import { TrendingUp, TrendingDown } from 'lucide-react';
import { COLORS } from '@/lib/constants';

interface ScenarioComparisonProps {
  scenarios: ScenarioResult[];
  currentReturn: number;
}

export function ScenarioComparison({
  scenarios,
  currentReturn,
}: ScenarioComparisonProps) {
  const currentScenario = scenarios.find((s) => s.returnRate === currentReturn);
  const currentIndex = scenarios.findIndex((s) => s.returnRate === currentReturn);

  return (
    <div className="rounded-lg border border-border bg-white p-6 card-hover">
      <h2 className="text-lg font-semibold text-foreground mb-4">
        Scenario Comparison
      </h2>
      <p className="text-sm text-muted-foreground mb-6">
        Compare your monthly SIP requirements across different return scenarios
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {scenarios.map((scenario, index) => {
          const isCurrentScenario = scenario.returnRate === currentReturn;
          const difference = isCurrentScenario
            ? null
            : scenario.monthlySIP - (currentScenario?.monthlySIP || 0);
          
          // Determine risk level
          const riskLevels = ['Low Risk', 'Balanced', 'Higher Risk'];
          const riskLevel = riskLevels[index] || 'Unknown';
          const riskColors = ['bg-green-50 border-green-200', 'bg-blue-50 border-blue-200', 'bg-orange-50 border-orange-200'];
          const riskBgColor = riskColors[index] || 'bg-gray-50';

          return (
            <div
              key={scenario.returnRate}
              className={`rounded-lg border-2 p-4 transition-all hover:shadow-lg animate-in fade-in ${
                isCurrentScenario
                  ? 'border-primary bg-blue-50 shadow-md'
                  : `border-border bg-white hover:border-primary/30 ${riskBgColor}`
              }`}
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* Scenario Label & Risk */}
              <div className="flex items-center justify-between mb-3">
                <div>
                  <h3
                    className={`font-semibold ${
                      isCurrentScenario ? 'text-primary' : 'text-foreground'
                    }`}
                  >
                    {scenario.label}
                  </h3>
                  <p className="text-xs text-muted-foreground mt-1">{riskLevel}</p>
                </div>
                {isCurrentScenario && (
                  <span className="bg-primary text-white text-xs font-bold px-2 py-1 rounded">
                    Current
                  </span>
                )}
              </div>
              
              {/* Risk Indicator Bar */}
              <div className="flex gap-1 mb-3">
                {[1, 2, 3].map((level) => (
                  <div
                    key={level}
                    className={`flex-1 h-1.5 rounded-full transition-all ${
                      level <= index + 1 
                        ? index === 0 ? 'bg-green-500' : index === 1 ? 'bg-blue-500' : 'bg-orange-500'
                        : 'bg-gray-200'
                    }`}
                  />
                ))}
              </div>

              {/* Return Rate */}
              <p className="text-sm text-muted-foreground mb-4">
                Annual Return: <span className="font-semibold">{scenario.returnRate}%</span>
              </p>

              {/* Monthly SIP */}
              <div className="mb-4">
                <p className="text-xs text-muted-foreground mb-1">Monthly SIP</p>
                <p className="text-2xl font-bold text-primary">
                  {formatCurrency(scenario.monthlySIP)}
                </p>
              </div>

              {/* Difference from current */}
              {!isCurrentScenario && difference !== null && (
                <div
                  className={`flex items-center gap-2 mb-4 p-2 rounded text-xs font-medium ${
                    difference < 0
                      ? 'bg-green-50 text-green-700'
                      : 'bg-red-50 text-red-700'
                  }`}
                >
                  {difference < 0 ? (
                    <TrendingDown className="h-4 w-4" />
                  ) : (
                    <TrendingUp className="h-4 w-4" />
                  )}
                  {difference < 0 ? 'Save' : 'Additional'}{' '}
                  {formatCurrency(Math.abs(difference))}/month
                </div>
              )}

              {/* Summary Stats */}
              <div className="space-y-3 border-t border-border pt-3 mt-3">
                <div className="flex justify-between text-xs">
                  <span className="text-muted-foreground">Total Invested</span>
                  <span className="font-semibold text-foreground">
                    {formatCurrency(scenario.totalInvested)}
                  </span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-muted-foreground">Returns Generated</span>
                  <span className="font-semibold text-foreground">
                    {formatCurrency(scenario.totalReturns)}
                  </span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-muted-foreground">Final Amount</span>
                  <span
                    className={`font-bold ${
                      isCurrentScenario ? 'text-primary' : 'text-foreground'
                    }`}
                  >
                    {formatCurrency(scenario.finalAmount)}
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-6 rounded-lg bg-muted p-4">
        <p className="text-sm text-foreground">
          <span className="font-semibold">Pro Tip:</span> A higher expected return
          rate reduces the monthly SIP you need to invest. However, higher returns
          typically come with higher risk. Consult a financial advisor to find the
          right balance for your risk tolerance.
        </p>
      </div>
    </div>
  );
}
