import { Request, Response } from 'express';
import { asyncHandler } from '../utils/asyncHandler';
import { ApiResponse } from '../utils/ApiResponse';
import { HygieneService } from '../services/hygiene.service';
import { AuthRequest } from '../types';

export const submitScore = asyncHandler(async (req: AuthRequest, res: Response) => {
  const score = await HygieneService.submitScore(String(req.user!._id), req.body.score);

  const io = req.app.get('io');
  if (io) {
    const avg = await HygieneService.getTodayAverage();
    io.emit('hygiene_update', avg);
  }

  res.status(201).json(ApiResponse.created(score, 'Hygiene score submitted'));
});

export const getTodayAverage = asyncHandler(async (_req: Request, res: Response) => {
  const avg = await HygieneService.getTodayAverage();
  res.json(ApiResponse.success(avg));
});

export const getWeeklyTrend = asyncHandler(async (_req: Request, res: Response) => {
  const trend = await HygieneService.getWeeklyTrend();
  res.json(ApiResponse.success(trend));
});

export const getScores = asyncHandler(async (req: Request, res: Response) => {
  const { page, limit } = req.query;
  const result = await HygieneService.getScores(
    page ? parseInt(page as string) : undefined,
    limit ? parseInt(limit as string) : undefined
  );
  res.json(ApiResponse.paginated(result.scores, { page: result.page, limit: result.limit, total: result.total }));
});
