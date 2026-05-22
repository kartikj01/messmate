import api from './axios';
import { MenuVote, ApiResponse } from '@/types';

export const menuApi = {
  getWeeklyMenu: (week?: string) =>
    api.get<ApiResponse<{ menu: MenuVote[]; currentWeek: string; votingDeadline: string }>>('/menu', { params: { week } }),

  create: (data: { week: string; day: string; mealType: string; dishName: string }) =>
    api.post<ApiResponse<MenuVote>>('/menu', data),

  vote: (id: string, voteType: 'upvote' | 'downvote') =>
    api.post<ApiResponse<MenuVote>>(`/menu/${id}/vote`, { voteType }),

  getStudentsChoice: (week?: string) =>
    api.get<ApiResponse<MenuVote[]>>('/menu/students-choice', { params: { week } }),

  deleteItem: (id: string) =>
    api.delete<ApiResponse<null>>(`/menu/${id}`),
};
