import { Goal } from './types';

// Color scheme
export const COLORS = {
  primary: '#224c87', // Blue
  secondary: '#da3832', // Red
  neutral: '#919090', // Grey
  lightGrey: '#f5f5f5',
  darkGrey: '#333333',
  white: '#ffffff',
  lightBlue: '#e8f1f8',
  lightRed: '#ffe8e6',
};

// Investment goals
export const GOALS: Record<string, Goal> = {
  house: {
    id: 'house',
    label: 'House',
    icon: 'Home',
    defaultCost: 5000000,
  },
  education: {
    id: 'education',
    label: 'Education',
    icon: 'BookOpen',
    defaultCost: 2000000,
  },
  car: {
    id: 'car',
    label: 'Car',
    icon: 'Car',
    defaultCost: 1500000,
  },
  travel: {
    id: 'travel',
    label: 'Travel',
    icon: 'Plane',
    defaultCost: 500000,
  },
  wedding: {
    id: 'wedding',
    label: 'Wedding',
    icon: 'Heart',
    defaultCost: 3000000,
  },
  custom: {
    id: 'custom',
    label: 'Custom Goal',
    icon: 'Target',
    defaultCost: 1000000,
  },
};

// Default values
export const DEFAULT_INFLATION_RATE = 6; // 6% annual inflation
export const DEFAULT_EXPECTED_RETURN = 10; // 10% annual return
export const DEFAULT_YEARS = 5; // 5 years to achieve goal

// Scenario return rates
export const SCENARIO_RATES = [8, 10, 12]; // Conservative, Moderate, Aggressive

// Formatting
export const CURRENCY_SYMBOL = '₹';
export const DECIMAL_PLACES = 2;

// Chart colors
export const CHART_COLORS = {
  invested: COLORS.primary, // Blue
  returns: COLORS.secondary, // Red
  growth: '#4CAF50', // Green
  neutral: COLORS.neutral, // Grey
};

// Input ranges
export const INPUT_RANGES = {
  cost: { min: 100000, max: 100000000, step: 100000 },
  years: { min: 1, max: 50, step: 1 },
  inflation: { min: 1, max: 15, step: 0.5 },
  expectedReturn: { min: 1, max: 25, step: 0.5 },
};
