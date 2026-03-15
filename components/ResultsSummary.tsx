'use client';

import React from 'react';
import { formatCurrency } from '@/lib/calculations';
import { TrendingUp, PieChart, DollarSign, Award } from 'lucide-react';

interface ResultsSummaryProps {
  futureGoalValue: number;
  monthlySIP: number;
  totalInvested: number;
  totalReturns: number;
}

export function ResultsSummary({
  futureGoalValue,
  monthlySIP,
  totalInvested,
  totalReturns,
}: ResultsSummaryProps) {
  const metrics = [
    {
      icon: DollarSign,
      label: 'Monthly SIP Required',
      value: formatCurrency(monthlySIP),
      highlight: true,
    },
    {
      icon: TrendingUp,
      label: 'Future Goal Value',
      value: formatCurrency(futureGoalValue),
      highlight: false,
    },
    {
      icon: PieChart,
      label: 'Total Amount Invested',
      value: formatCurrency(totalInvested),
      highlight: false,
    },
    {
      icon: Award,
      label: 'Total Returns Generated',
      value: formatCurrency(totalReturns),
      highlight: false,
    },
  ];

  return (
    <div className="rounded-lg border border-border bg-white p-6">
      <h2 className="text-lg font-semibold text-foreground mb-4">
        Your Investment Summary
      </h2>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {metrics.map((metric) => {
          const Icon = metric.icon;
          return (
            <div
              key={metric.label}
              className={`rounded-lg border p-4 transition-all ${
                metric.highlight
                  ? 'border-primary bg-blue-50'
                  : 'border-border bg-muted'
              }`}
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <p className="text-sm text-muted-foreground mb-1">
                    {metric.label}
                  </p>
                  <p
                    className={`text-xl font-bold ${
                      metric.highlight
                        ? 'text-primary'
                        : 'text-foreground'
                    }`}
                  >
                    {metric.value}
                  </p>
                </div>
                <Icon
                  className={`h-6 w-6 flex-shrink-0 ${
                    metric.highlight
                      ? 'text-primary'
                      : 'text-muted-foreground'
                  }`}
                />
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-6 rounded-lg bg-blue-50 border border-primary/20 p-4">
        <p className="text-sm text-foreground">
          <span className="font-semibold">Key Insight:</span> By investing{' '}
          <span className="font-bold text-primary">{formatCurrency(monthlySIP)}</span> per
          month, your goal of{' '}
          <span className="font-bold text-primary">{formatCurrency(futureGoalValue)}</span> will
          be achieved through a combination of your investments and returns.
        </p>
      </div>
    </div>
  );
}
