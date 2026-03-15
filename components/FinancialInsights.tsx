'use client';

import React from 'react';
import { Insight } from '@/lib/types';
import {
  TrendingUp,
  PieChart,
  Zap,
  Award,
  Lightbulb,
} from 'lucide-react';

const iconMap = {
  TrendingUp,
  PieChart,
  Zap,
  Award,
  Lightbulb,
};

interface FinancialInsightsProps {
  insights: Insight[];
}

export function FinancialInsights({ insights }: FinancialInsightsProps) {
  return (
    <div className="rounded-lg border border-border bg-white p-6 card-hover">
      <div className="flex items-center gap-2 mb-4">
        <Lightbulb className="h-5 w-5 text-secondary" />
        <h2 className="text-lg font-semibold text-foreground">
          Financial Insights
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {insights.map((insight, index) => {
          const IconComponent =
            iconMap[insight.icon as keyof typeof iconMap] || TrendingUp;

          return (
            <div
              key={index}
              className="rounded-lg border border-border p-4 hover:border-primary/50 hover:shadow-md transition-all animate-in fade-in"
              style={{ animationDelay: `${index * 75}ms` }}
            >
              <div className="flex gap-3">
                <div className="flex-shrink-0">
                  <IconComponent className="h-5 w-5 text-primary mt-0.5" />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-foreground text-sm mb-1">
                    {insight.title}
                  </h3>
                  <p className="text-xs text-muted-foreground mb-2">
                    {insight.description}
                  </p>
                  <p className="font-bold text-primary text-sm">
                    {insight.value}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-6 bg-blue-50 border border-primary/20 rounded-lg p-4">
        <h3 className="font-semibold text-foreground text-sm mb-2">
          Key Takeaways
        </h3>
        <ul className="space-y-2 text-sm text-foreground">
          <li className="flex gap-2">
            <span className="text-primary font-bold">•</span>
            <span>
              Start investing early to maximize the power of compounding over
              time.
            </span>
          </li>
          <li className="flex gap-2">
            <span className="text-primary font-bold">•</span>
            <span>
              Consistent monthly investments help you stay disciplined and
              benefit from rupee cost averaging.
            </span>
          </li>
          <li className="flex gap-2">
            <span className="text-primary font-bold">•</span>
            <span>
              Review and adjust your investment strategy annually to stay on
              track with inflation.
            </span>
          </li>
        </ul>
      </div>
    </div>
  );
}
