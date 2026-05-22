import { body } from 'express-validator';

export const createHygieneScoreValidator = [
  body('score').isInt({ min: 1, max: 10 }).withMessage('Score must be between 1 and 10'),
];
