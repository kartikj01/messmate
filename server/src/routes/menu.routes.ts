import { Router } from 'express';
import * as menuController from '../controllers/menu.controller';
import { createMenuItemValidator, voteMenuValidator } from '../validators/menu.validator';
import { validate } from '../middleware/validate.middleware';
import { authenticate, authorize } from '../middleware/auth.middleware';

const router = Router();

router.get('/', menuController.getWeeklyMenu);
router.get('/students-choice', menuController.getStudentsChoice);
router.post('/', authenticate, authorize('admin'), createMenuItemValidator, validate, menuController.createMenuItem);
router.post('/:id/vote', authenticate, voteMenuValidator, validate, menuController.voteMenuItem);
router.delete('/:id', authenticate, authorize('admin'), menuController.deleteMenuItem);

export default router;
