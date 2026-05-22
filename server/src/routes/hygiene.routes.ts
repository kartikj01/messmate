import { Router } from 'express';
import * as hygieneController from '../controllers/hygiene.controller';
import { createHygieneScoreValidator } from '../validators/hygiene.validator';
import { validate } from '../middleware/validate.middleware';
import { authenticate } from '../middleware/auth.middleware';

const router = Router();

router.post('/', authenticate, createHygieneScoreValidator, validate, hygieneController.submitScore);
router.get('/today', hygieneController.getTodayAverage);
router.get('/weekly', hygieneController.getWeeklyTrend);
router.get('/', hygieneController.getScores);

export default router;
