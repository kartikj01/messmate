import { Router } from 'express';
import * as complaintController from '../controllers/complaint.controller';
import { createComplaintValidator, updateComplaintStatusValidator } from '../validators/complaint.validator';
import { validate } from '../middleware/validate.middleware';
import { authenticate, authorize } from '../middleware/auth.middleware';

const router = Router();

router.post('/', authenticate, createComplaintValidator, validate, complaintController.createComplaint);
router.get('/', complaintController.getComplaints);
router.get('/:id', complaintController.getComplaintById);
router.patch('/:id/status', authenticate, authorize('admin'), updateComplaintStatusValidator, validate, complaintController.updateComplaintStatus);
router.post('/:id/upvote', authenticate, complaintController.toggleUpvote);

export default router;
