// API & Socket URLs
export const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';
export const SOCKET_URL = import.meta.env.VITE_SOCKET_URL || 'http://localhost:5000';

// Meal configuration
export const MEAL_TYPES = ['breakfast', 'lunch', 'dinner'];

export const MEAL_LABELS: Record<string, string> = {
  breakfast: 'Breakfast',
  lunch: 'Lunch',
  dinner: 'Dinner',
};

export const MEAL_ICONS: Record<string, string> = {
  breakfast: '☀️',
  lunch: '🍛',
  dinner: '🌙',
};

// Complaint categories
export const COMPLAINT_CATEGORIES = [
  'Food Quality',
  'Hygiene',
  'Service',
  'Quantity',
  'Infrastructure',
  'Timing',
  'Other',
];

// Status display
export const STATUS_LABELS: Record<string, string> = {
  pending: 'Pending',
  in_review: 'In Review',
  resolved: 'Resolved',
};

export const STATUS_COLORS: Record<string, { bg: string; text: string }> = {
  pending: {
    bg: 'bg-amber-100 dark:bg-amber-900/30',
    text: 'text-amber-700 dark:text-amber-400',
  },
  in_review: {
    bg: 'bg-blue-100 dark:bg-blue-900/30',
    text: 'text-blue-700 dark:text-blue-400',
  },
  resolved: {
    bg: 'bg-emerald-100 dark:bg-emerald-900/30',
    text: 'text-emerald-700 dark:text-emerald-400',
  },
};

// Hostel blocks
export const HOSTEL_BLOCKS = [
  'Block A',
  'Block B',
  'Block C',
  'Block D',
  'Block E',
  'PG Block',
  'New Block',
];

// Days of week
export const DAYS_OF_WEEK = [
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
  'Sunday',
];
