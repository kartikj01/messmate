import { body } from 'express-validator';

export const createMenuItemValidator = [
  body('week').trim().notEmpty().withMessage('Week identifier is required'),
  body('day').isIn(['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']).withMessage('Invalid day'),
  body('mealType').isIn(['breakfast', 'lunch', 'dinner']).withMessage('Meal type must be breakfast, lunch, or dinner'),
  body('dishName').trim().notEmpty().withMessage('Dish name is required'),
];

export const voteMenuValidator = [
  body('voteType').isIn(['upvote', 'downvote']).withMessage('Vote type must be upvote or downvote'),
];
