import { apiClient } from './client';
import { Report, ReportReason } from '../types';

export const reportsApi = {
  createReport: (data: {
    contentType: 'post' | 'comment';
    contentId: string;
    reason: ReportReason;
    details?: string;
  }) => apiClient.post<Report>('/reports', data).then(res => res.data),

  getReports: (status?: 'pending' | 'dismissed' | 'resolved') =>
    apiClient.get<Report[]>('/reports', { params: { status } }).then(res => res.data),

  dismissReport: (id: string) =>
    apiClient.post(`/reports/${id}/dismiss`).then(res => res.data),

  resolveReport: (id: string, action: 'remove' | 'ban') =>
    apiClient.post(`/reports/${id}/resolve`, { action }).then(res => res.data),
};
