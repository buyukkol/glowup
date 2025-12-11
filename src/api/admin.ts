import { apiClient } from './client';
import { AdminMetrics } from '../types';

export const adminApi = {
  getMetrics: () =>
    apiClient.get<AdminMetrics>('/admin/metrics').then(res => res.data),

  removeContent: (contentType: 'post' | 'comment', contentId: string) =>
    apiClient.delete(`/admin/${contentType}/${contentId}`).then(res => res.data),

  banUser: (userId: string) =>
    apiClient.post(`/admin/users/${userId}/ban`).then(res => res.data),

  unbanUser: (userId: string) =>
    apiClient.post(`/admin/users/${userId}/unban`).then(res => res.data),
};
