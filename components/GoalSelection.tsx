'use client';

import React from 'react';
import { GOALS } from '@/lib/constants';
import { GoalType } from '@/lib/types';
import { Home, BookOpen, Car, Plane, Heart, Target } from 'lucide-react';
import { cn } from '@/lib/utils';

const iconMap = {
  Home,
  BookOpen,
  Car,
  Plane,
  Heart,
  Target,
};

interface GoalSelectionProps {
  selectedGoal: GoalType;
  onSelectGoal: (goal: GoalType) => void;
  customGoalName?: string;
  onCustomGoalNameChange?: (name: string) => void;
}

export function GoalSelection({
  selectedGoal,
  onSelectGoal,
  customGoalName,
  onCustomGoalNameChange,
}: GoalSelectionProps) {
  const handleCustomGoalChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onCustomGoalNameChange?.(e.target.value);
  };

  return (
    <div className="rounded-lg border border-border bg-white p-6">
      <h2 className="text-lg font-semibold text-foreground mb-4">
        What's your financial goal?
      </h2>
      
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 mb-4">
        {Object.values(GOALS).map((goal) => {
          const IconComponent = iconMap[goal.icon as keyof typeof iconMap];
          const isSelected = selectedGoal === goal.id;

          return (
            <button
              key={goal.id}
              onClick={() => onSelectGoal(goal.id)}
              className={cn(
                'flex flex-col items-center gap-2 rounded-lg border-2 p-4 transition-all',
                isSelected
                  ? 'border-primary bg-blue-50'
                  : 'border-border bg-white hover:border-primary/50'
              )}
              aria-pressed={isSelected}
              aria-label={`Select ${goal.label} goal`}
            >
              <IconComponent
                className={cn(
                  'h-6 w-6 transition-colors',
                  isSelected ? 'text-primary' : 'text-muted-foreground'
                )}
              />
              <span
                className={cn(
                  'text-sm font-medium',
                  isSelected ? 'text-primary' : 'text-foreground'
                )}
              >
                {goal.label}
              </span>
            </button>
          );
        })}
      </div>

      {selectedGoal === 'custom' && (
        <div className="mt-4">
          <label
            htmlFor="custom-goal-name"
            className="block text-sm font-medium text-foreground mb-2"
          >
            Goal Name
          </label>
          <input
            id="custom-goal-name"
            type="text"
            value={customGoalName || ''}
            onChange={handleCustomGoalChange}
            placeholder="Enter your custom goal name"
            className="w-full rounded-md border border-border bg-white px-3 py-2 text-sm text-foreground placeholder-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
          />
        </div>
      )}
    </div>
  );
}
