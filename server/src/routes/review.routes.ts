import { Router } from 'express';
import * as reviewController from '../controllers/review.controller';
import { createReviewValidator } from '../validators/review.validator';
import { validate } from '../middleware/validate.middleware';
import { authenticate } from '../middleware/auth.middleware';

const router = Router();

router.post('/', authenticate, createReviewValidator, validate, reviewController.createReview);
router.get('/', reviewController.getReviews);
router.get('/today', reviewController.getTodayReviews);
router.get('/stats', reviewController.getStats);

export default router;
