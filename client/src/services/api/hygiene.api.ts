import api from './axios';
import { HygieneScore, HygieneTrend, ApiResponse } from '@/types';

export const hygieneApi = {
  submitScore: (score: number) =>
    api.post<ApiResponse<HygieneScore>>('/hygiene', { score }),

  getTodayAverage: () =>
    api.get<ApiResponse<{ averageScore: number; totalRatings: number }>>('/hygiene/today'),

  getWeeklyTrend: () =>
    api.get<ApiResponse<HygieneTrend[]>>('/hygiene/weekly'),

  getScores: (params?: { page?: number; limit?: number }) =>
    api.get<ApiResponse<HygieneScore[]>>('/hygiene', { params }),
};
