export const ROLES = {
  STUDENT: 'student',
  ADMIN: 'admin',
} as const;

export const MEAL_TYPES = {
  BREAKFAST: 'breakfast',
  LUNCH: 'lunch',
  DINNER: 'dinner',
} as const;

export const COMPLAINT_STATUS = {
  PENDING: 'pending',
  IN_REVIEW: 'in_review',
  RESOLVED: 'resolved',
} as const;

export const COMPLAINT_CATEGORIES = [
  'Food Quality',
  'Hygiene',
  'Staff Behavior',
  'Menu Issues',
  'Timing',
  'Infrastructure',
  'Other',
] as const;

export const DAYS_OF_WEEK = [
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
  'Sunday',
] as const;

export const HOSTEL_BLOCKS = [
  'Block A',
  'Block B',
  'Block C',
  'Block D',
  'Block E',
  'Block F',
] as const;

export const HYGIENE_THRESHOLDS = {
  LOW: 5,
  MEDIUM: 7,
} as const;

export const PAGINATION = {
  DEFAULT_PAGE: 1,
  DEFAULT_LIMIT: 10,
  MAX_LIMIT: 50,
} as const;

export const SOCKET_EVENTS = {
  NEW_REVIEW: 'new_review',
  RATING_UPDATE: 'rating_update',
  NEW_COMPLAINT: 'new_complaint',
  COMPLAINT_UPVOTE: 'complaint_upvote',
  COMPLAINT_STATUS: 'complaint_status',
  MENU_VOTE: 'menu_vote',
  HYGIENE_UPDATE: 'hygiene_update',
  CONNECTION: 'connection',
  DISCONNECT: 'disconnect',
} as const;
