import { Request, Response } from 'express';
import { asyncHandler } from '../utils/asyncHandler';
import { ApiResponse } from '../utils/ApiResponse';
import { ReviewService } from '../services/review.service';
import { AuthRequest } from '../types';

export const createReview = asyncHandler(async (req: AuthRequest, res: Response) => {
  const { mealType, rating, comment, photoUrl } = req.body;
  const review = await ReviewService.createReview({
    studentId: String(req.user!._id),
    mealType,
    rating,
    comment,
    photoUrl,
  });

  const io = req.app.get('io');
  if (io) {
    io.emit('new_review', review);
    const stats = await ReviewService.getStats();
    io.emit('rating_update', stats);
  }

  res.status(201).json(ApiResponse.created(review, 'Review submitted successfully'));
});

export const getReviews = asyncHandler(async (req: Request, res: Response) => {
  const { mealType, date, page, limit } = req.query;
  const result = await ReviewService.getReviews({
    mealType: mealType as string,
    date: date as string,
    page: page ? parseInt(page as string) : undefined,
    limit: limit ? parseInt(limit as string) : undefined,
  });

  res.json(
    ApiResponse.paginated(result.reviews, {
      page: result.page,
      limit: result.limit,
      total: result.total,
    })
  );
});

export const getTodayReviews = asyncHandler(async (_req: Request, res: Response) => {
  const reviews = await ReviewService.getTodayReviews();
  res.json(ApiResponse.success(reviews));
});

export const getStats = asyncHandler(async (req: Request, res: Response) => {
  const { date } = req.query;
  const stats = await ReviewService.getStats(date as string);
  res.json(ApiResponse.success(stats));
});
