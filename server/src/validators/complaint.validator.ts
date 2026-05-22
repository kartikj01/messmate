import { body } from 'express-validator';
import { COMPLAINT_CATEGORIES } from '../constants';

export const createComplaintValidator = [
  body('category').isIn(COMPLAINT_CATEGORIES).withMessage('Invalid complaint category'),
  body('description').trim().notEmpty().withMessage('Description is required').isLength({ min: 10, max: 1000 }).withMessage('Description must be 10-1000 characters'),
  body('photoUrl').optional().trim().isURL().withMessage('Photo URL must be a valid URL'),
];

export const updateComplaintStatusValidator = [
  body('status').isIn(['pending', 'in_review', 'resolved']).withMessage('Invalid status'),
];
