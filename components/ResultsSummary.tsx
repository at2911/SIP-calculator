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
    <div className="rounded-lg border border-border bg-white p-6 card-hover">
      <h2 className="text-lg font-semibold text-foreground mb-4">
        Your Investment Summary
      </h2>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {metrics.map((metric, index) => {
          const Icon = metric.icon;
          return (
            <div
              key={metric.label}
              className={`rounded-lg border p-4 transition-all hover:shadow-md animate-in fade-in ${
                metric.highlight
                  ? 'border-primary bg-blue-50 shadow-sm'
                  : 'border-border bg-muted'
              }`}
              style={{ animationDelay: `${index * 50}ms` }}
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <p className="text-sm text-muted-foreground mb-1">
                    {metric.label}
                  </p>
                  <p
                    className={`text-xl font-bold animate-number-change ${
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

      <div className="mt-6 space-y-3">
        {/* User Feedback Message with Animation */}
        <div className="rounded-lg bg-blue-50 border border-primary/20 p-4 animate-in fade-in duration-500">
          <p className="text-sm text-foreground">
            You are investing{' '}
            <span className="font-bold text-primary transition-all duration-300 inline-block">
              {formatCurrency(monthlySIP)}
            </span>
            /month to reach a goal of{' '}
            <span className="font-bold text-primary transition-all duration-300 inline-block">
              {formatCurrency(futureGoalValue)}
            </span>
            .
          </p>
        </div>

        {/* Key Insight */}
        <div className="rounded-lg bg-primary/5 border border-primary/20 p-4">
          <p className="text-sm text-foreground">
            <span className="font-semibold">Key Insight:</span> By investing{' '}
            <span className="font-bold text-primary">{formatCurrency(monthlySIP)}</span> per
            month, your goal will be achieved through a combination of your investments and
            returns.
          </p>
        </div>
      </div>
    </div>
  );
}
