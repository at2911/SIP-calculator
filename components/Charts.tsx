'use client';

import React, { useMemo } from 'react';
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';
import { TimelineData } from '@/lib/types';
import { COLORS } from '@/lib/constants';

interface ChartsProps {
  investmentTimeline: TimelineData[];
  futureGoalValue: number;
  totalInvested: number;
  totalReturns: number;
  inflationRate: number;
  yearsToGoal: number;
}

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    const data = payload[0].payload;
    const hasGoalAchieved = data.goalAchieved;
    return (
      <div className="rounded-lg bg-white p-3 shadow-lg border border-border">
        <p className="text-sm font-semibold text-foreground">
          Month {payload[0].payload.month}
        </p>
        {payload.map((entry: any, index: number) => (
          <p key={index} style={{ color: entry.color }} className="text-sm">
            {entry.name}: ₹{Math.round(entry.value).toLocaleString('en-IN')}
          </p>
        ))}
        {data.goalValue && (
          <p className="text-sm text-muted-foreground border-t border-border mt-2 pt-2">
            Goal Value: ₹{Math.round(data.goalValue).toLocaleString('en-IN')}
          </p>
        )}
        {hasGoalAchieved && (
          <p className="text-sm font-semibold text-green-600 mt-1">✓ Goal achieved here</p>
        )}
      </div>
    );
  }
  return null;
};

export function Charts({
  investmentTimeline,
  futureGoalValue,
  totalInvested,
  totalReturns,
  inflationRate,
  yearsToGoal,
}: ChartsProps) {
  // Prepare data for Investment Growth chart (sample every nth month for clarity)
  const growthChartData = useMemo(() => {
    const step = Math.max(1, Math.floor(investmentTimeline.length / 24));
    const data = investmentTimeline
      .filter((_, i) => i % step === 0 || i === investmentTimeline.length - 1)
      .map((item) => {
        // Calculate inflation-adjusted goal value for this month
        const yearsElapsed = item.month / 12;
        const inflationAdjustedGoal =
          (futureGoalValue / Math.pow(1 + inflationRate / 100, yearsToGoal)) *
          Math.pow(1 + inflationRate / 100, yearsElapsed);
        return {
          ...item,
          goalValue: inflationAdjustedGoal,
          goalAchieved: item.total >= inflationAdjustedGoal,
        };
      });
    return data;
  }, [investmentTimeline, futureGoalValue, inflationRate, yearsToGoal]);

  // Prepare data for Goal vs Invested chart
  const goalComparisonData = [
    {
      name: 'Total Invested',
      value: totalInvested,
      fill: COLORS.primary,
    },
    {
      name: 'Total Returns',
      value: totalReturns,
      fill: COLORS.secondary,
    },
  ];

  // Prepare data for Capital vs Returns pie chart
  const capitalReturnsPie = [
    {
      name: 'Capital Invested',
      value: totalInvested,
      fill: COLORS.primary,
    },
    {
      name: 'Returns Generated',
      value: totalReturns,
      fill: COLORS.secondary,
    },
  ];

  const formatYAxis = (value: number) => {
    if (value >= 1000000) {
      return `₹${(value / 1000000).toFixed(0)}M`;
    }
    if (value >= 100000) {
      return `₹${(value / 100000).toFixed(0)}L`;
    }
    return `₹${value}`;
  };

  return (
    <div className="space-y-6">
      {/* Investment Growth Over Time */}
      <div className="rounded-lg border border-border bg-white p-6 card-hover">
        <h3 className="text-lg font-semibold text-foreground mb-4">
          Investment Growth Over Time
        </h3>
        <ResponsiveContainer width="100%" height={300}>
          <AreaChart
            data={growthChartData}
            margin={{ top: 10, right: 30, left: 0, bottom: 0 }}
          >
            <defs>
              <linearGradient id="colorInvested" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor={COLORS.primary} stopOpacity={0.8} />
                <stop offset="95%" stopColor={COLORS.primary} stopOpacity={0} />
              </linearGradient>
              <linearGradient id="colorReturns" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor={COLORS.secondary} stopOpacity={0.8} />
                <stop offset="95%" stopColor={COLORS.secondary} stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke={COLORS.lightGrey} />
            <XAxis
              dataKey="month"
              stroke={COLORS.neutral}
              style={{ fontSize: '12px' }}
              label={{ value: 'Month', position: 'insideBottom', offset: -5 }}
            />
            <YAxis
              stroke={COLORS.neutral}
              style={{ fontSize: '12px' }}
              tickFormatter={formatYAxis}
            />
            <Tooltip content={<CustomTooltip />} />
            <Legend />
            <Area
              type="monotone"
              dataKey="invested"
              stroke={COLORS.primary}
              fillOpacity={1}
              fill="url(#colorInvested)"
              name="Total Invested"
            />
            <Area
              type="monotone"
              dataKey="returns"
              stroke={COLORS.secondary}
              fillOpacity={1}
              fill="url(#colorReturns)"
              name="Total Returns"
            />
            <Area
              type="monotone"
              dataKey="goalValue"
              stroke="#4CAF50"
              fill="none"
              strokeWidth={2}
              strokeDasharray="5 5"
              name="Inflation-Adjusted Goal"
              dot={(props: any) => {
                const { cx, cy, payload } = props;
                if (payload.goalAchieved && cy) {
                  return (
                    <circle
                      cx={cx}
                      cy={cy}
                      r={5}
                      fill="#4CAF50"
                      stroke="white"
                      strokeWidth={2}
                    />
                  );
                }
                return null;
              }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* Goal Value Breakdown */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Bar Chart: Invested vs Returns */}
        <div className="rounded-lg border border-border bg-white p-6 card-hover">
          <h3 className="text-lg font-semibold text-foreground mb-4">
            Invested vs Returns Breakdown
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={goalComparisonData}>
              <CartesianGrid strokeDasharray="3 3" stroke={COLORS.lightGrey} />
              <XAxis dataKey="name" stroke={COLORS.neutral} style={{ fontSize: '12px' }} />
              <YAxis
                stroke={COLORS.neutral}
                style={{ fontSize: '12px' }}
                tickFormatter={formatYAxis}
              />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="value" radius={[8, 8, 0, 0]}>
                {goalComparisonData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.fill} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Pie Chart: Capital vs Returns */}
        <div className="rounded-lg border border-border bg-white p-6 card-hover">
          <h3 className="text-lg font-semibold text-foreground mb-4">
            Capital vs Returns Split
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={capitalReturnsPie}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, value, percent }) => (
                  <span style={{ fontSize: '12px', fill: COLORS.darkGrey }}>
                    {name}: {(percent * 100).toFixed(0)}%
                  </span>
                )}
                outerRadius={80}
                fill={COLORS.primary}
                dataKey="value"
              >
                {capitalReturnsPie.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.fill} />
                ))}
              </Pie>
              <Tooltip
                formatter={(value) => `₹${Math.round(value as number).toLocaleString('en-IN')}`}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
