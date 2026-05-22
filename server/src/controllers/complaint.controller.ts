import { Request, Response } from 'express';
import { asyncHandler } from '../utils/asyncHandler';
import { ApiResponse } from '../utils/ApiResponse';
import { ComplaintService } from '../services/complaint.service';
import { AuthRequest } from '../types';

export const createComplaint = asyncHandler(async (req: AuthRequest, res: Response) => {
  const { category, description, photoUrl } = req.body;
  const complaint = await ComplaintService.createComplaint({
    studentId: String(req.user!._id),
    category,
    description,
    photoUrl,
  });

  const io = req.app.get('io');
  if (io) io.emit('new_complaint', complaint);

  res.status(201).json(ApiResponse.created(complaint, 'Complaint submitted successfully'));
});

export const getComplaints = asyncHandler(async (req: Request, res: Response) => {
  const { status, category, page, limit } = req.query;
  const result = await ComplaintService.getComplaints({
    status: status as string,
    category: category as string,
    page: page ? parseInt(page as string) : undefined,
    limit: limit ? parseInt(limit as string) : undefined,
  });

  res.json(ApiResponse.paginated(result.complaints, { page: result.page, limit: result.limit, total: result.total }));
});

export const getComplaintById = asyncHandler(async (req: Request, res: Response) => {
  const complaint = await ComplaintService.getComplaintById(req.params.id);
  res.json(ApiResponse.success(complaint));
});

export const updateComplaintStatus = asyncHandler(async (req: AuthRequest, res: Response) => {
  const complaint = await ComplaintService.updateStatus(req.params.id, req.body.status);

  const io = req.app.get('io');
  if (io) io.emit('complaint_status', complaint);

  res.json(ApiResponse.success(complaint, 'Complaint status updated'));
});

export const toggleUpvote = asyncHandler(async (req: AuthRequest, res: Response) => {
  const complaint = await ComplaintService.toggleUpvote(req.params.id, String(req.user!._id));

  const io = req.app.get('io');
  if (io) io.emit('complaint_upvote', complaint);

  res.json(ApiResponse.success(complaint, 'Vote updated'));
});
