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
}

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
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
}: ChartsProps) {
  // Prepare data for Investment Growth chart (sample every nth month for clarity)
  const growthChartData = useMemo(() => {
    const step = Math.max(1, Math.floor(investmentTimeline.length / 24));
    return investmentTimeline.filter((_, i) => i % step === 0 || i === investmentTimeline.length - 1);
  }, [investmentTimeline]);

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
      <div className="rounded-lg border border-border bg-white p-6">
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
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* Goal Value Breakdown */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Bar Chart: Invested vs Returns */}
        <div className="rounded-lg border border-border bg-white p-6">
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
        <div className="rounded-lg border border-border bg-white p-6">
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
