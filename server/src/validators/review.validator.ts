import { body } from 'express-validator';

export const createReviewValidator = [
  body('mealType').isIn(['breakfast', 'lunch', 'dinner']).withMessage('Meal type must be breakfast, lunch, or dinner'),
  body('rating').isInt({ min: 1, max: 5 }).withMessage('Rating must be between 1 and 5'),
  body('comment').optional().trim().isLength({ max: 500 }).withMessage('Comment cannot exceed 500 characters'),
  body('photoUrl').optional().trim().isURL().withMessage('Photo URL must be a valid URL'),
];
