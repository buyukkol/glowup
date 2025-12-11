import { apiClient } from './client';
import { User } from '../types';

export const authApi = {
  login: (credentials: { email: string; password: string }) =>
    apiClient.post<{ token: string; user: User }>('/auth/login', credentials).then(res => res.data),

  register: (data: { username: string; email: string; password: string }) =>
    apiClient.post<{ token: string; user: User }>('/auth/register', data).then(res => res.data),

  getCurrentUser: () =>
    apiClient.get<User>('/auth/me').then(res => res.data),

  logout: () => {
    localStorage.removeItem('authToken');
  },
};
