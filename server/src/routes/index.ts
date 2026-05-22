import { Router } from 'express';
import authRoutes from './auth.routes';
import reviewRoutes from './review.routes';
import complaintRoutes from './complaint.routes';
import menuRoutes from './menu.routes';
import hygieneRoutes from './hygiene.routes';

const router = Router();

router.use('/auth', authRoutes);
router.use('/reviews', reviewRoutes);
router.use('/complaints', complaintRoutes);
router.use('/menu', menuRoutes);
router.use('/hygiene', hygieneRoutes);

router.get('/health', (_req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

export default router;
