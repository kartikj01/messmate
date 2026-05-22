import api from './axios';
import { User, ApiResponse } from '@/types';

interface AuthPayload {
  user: User;
  token: string;
}

export const authApi = {
  signup: (data: { name: string; email: string; password: string; rollNumber?: string; hostelBlock?: string }) =>
    api.post<ApiResponse<AuthPayload>>('/auth/signup', data),

  login: (data: { email: string; password: string }) =>
    api.post<ApiResponse<AuthPayload>>('/auth/login', data),

  logout: () => api.post<ApiResponse>('/auth/logout'),

  getMe: () => api.get<ApiResponse<User>>('/auth/me'),
};
