import api from './axios';
import { Review, ReviewStats, ApiResponse } from '@/types';

export const reviewApi = {
  create: (data: { mealType: string; rating: number; comment?: string; photoUrl?: string }) =>
    api.post<ApiResponse<Review>>('/reviews', data),

  getAll: (params?: { mealType?: string; date?: string; page?: number; limit?: number }) =>
    api.get<ApiResponse<Review[]>>('/reviews', { params }),

  getToday: () =>
    api.get<ApiResponse<Review[]>>('/reviews/today'),

  getStats: (date?: string) =>
    api.get<ApiResponse<ReviewStats>>('/reviews/stats', { params: { date } }),
};
