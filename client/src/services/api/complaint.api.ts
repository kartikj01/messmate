import api from './axios';
import { Complaint, ApiResponse } from '@/types';

export const complaintApi = {
  create: (data: { category: string; description: string; photoUrl?: string }) =>
    api.post<ApiResponse<Complaint>>('/complaints', data),

  getAll: (params?: { status?: string; category?: string; page?: number; limit?: number }) =>
    api.get<ApiResponse<Complaint[]>>('/complaints', { params }),

  getById: (id: string) =>
    api.get<ApiResponse<Complaint>>(`/complaints/${id}`),

  updateStatus: (id: string, status: string) =>
    api.patch<ApiResponse<Complaint>>(`/complaints/${id}/status`, { status }),

  toggleUpvote: (id: string) =>
    api.post<ApiResponse<Complaint>>(`/complaints/${id}/upvote`),
};
