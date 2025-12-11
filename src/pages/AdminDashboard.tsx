import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { reportsApi } from '../api/reports';
import { adminApi } from '../api/admin';
import { Report } from '../types';
import { formatFullDate } from '../utils/formatDate';
import '../styles/AdminDashboard.css';

export const AdminDashboard = () => {
  const queryClient = useQueryClient();
  const [statusFilter, setStatusFilter] = useState<'pending' | 'dismissed' | 'resolved' | undefined>(
    'pending'
  );

  const { data: metrics } = useQuery({
    queryKey: ['admin-metrics'],
    queryFn: () => adminApi.getMetrics(),
    refetchInterval: 30000,
  });

  const { data: reports = [], isLoading } = useQuery({
    queryKey: ['reports', statusFilter],
    queryFn: () => reportsApi.getReports(statusFilter),
  });

  const dismissMutation = useMutation({
    mutationFn: (reportId: string) => reportsApi.dismissReport(reportId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['reports'] });
      queryClient.invalidateQueries({ queryKey: ['admin-metrics'] });
    },
  });

  const resolveMutation = useMutation({
    mutationFn: ({ reportId, action }: { reportId: string; action: 'remove' | 'ban' }) =>
      reportsApi.resolveReport(reportId, action),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['reports'] });
      queryClient.invalidateQueries({ queryKey: ['admin-metrics'] });
    },
  });

  const handleDismiss = (reportId: string) => {
    if (confirm('Are you sure you want to dismiss this report?')) {
      dismissMutation.mutate(reportId);
    }
  };

  const handleRemove = (reportId: string) => {
    if (confirm('Are you sure you want to remove this content?')) {
      resolveMutation.mutate({ reportId, action: 'remove' });
    }
  };

  const handleBan = (reportId: string) => {
    if (confirm('Are you sure you want to ban this user? This action is serious.')) {
      resolveMutation.mutate({ reportId, action: 'ban' });
    }
  };

  const getContentPreview = (report: Report): string => {
    if (report.contentType === 'post' && report.content) {
      const post = report.content as any;
      return post.title || post.content?.substring(0, 100) || 'N/A';
    }
    if (report.contentType === 'comment' && report.content) {
      const comment = report.content as any;
      return comment.content?.substring(0, 100) || 'N/A';
    }
    return 'Content unavailable';
  };

  return (
    <div className="admin-dashboard">
      <header className="dashboard-header">
        <h1>Admin Dashboard</h1>
        <p>Manage reports and monitor platform activity</p>
      </header>

      <section className="metrics-section">
        <h2>Platform Metrics</h2>
        {metrics && (
          <div className="metrics-grid">
            <div className="metric-card">
              <div className="metric-value">{metrics.activeUsers}</div>
              <div className="metric-label">Active Users</div>
            </div>
            <div className="metric-card">
              <div className="metric-value">{metrics.postsToday}</div>
              <div className="metric-label">Posts Today</div>
            </div>
            <div className="metric-card">
              <div className="metric-value">{metrics.pendingReports}</div>
              <div className="metric-label">Pending Reports</div>
            </div>
            <div className="metric-card">
              <div className="metric-value">{metrics.totalPosts}</div>
              <div className="metric-label">Total Posts</div>
            </div>
            <div className="metric-card">
              <div className="metric-value">{metrics.totalComments}</div>
              <div className="metric-label">Total Comments</div>
            </div>
          </div>
        )}
      </section>

      <section className="reports-section">
        <div className="reports-header">
          <h2>Content Reports</h2>
          <div className="filter-buttons">
            <button
              onClick={() => setStatusFilter('pending')}
              className={`btn ${statusFilter === 'pending' ? 'btn-primary' : 'btn-secondary'}`}
            >
              Pending
            </button>
            <button
              onClick={() => setStatusFilter('dismissed')}
              className={`btn ${statusFilter === 'dismissed' ? 'btn-primary' : 'btn-secondary'}`}
            >
              Dismissed
            </button>
            <button
              onClick={() => setStatusFilter('resolved')}
              className={`btn ${statusFilter === 'resolved' ? 'btn-primary' : 'btn-secondary'}`}
            >
              Resolved
            </button>
            <button
              onClick={() => setStatusFilter(undefined)}
              className={`btn ${statusFilter === undefined ? 'btn-primary' : 'btn-secondary'}`}
            >
              All
            </button>
          </div>
        </div>

        {isLoading ? (
          <div className="loading-container">
            <div className="spinner"></div>
            <p>Loading reports...</p>
          </div>
        ) : reports.length > 0 ? (
          <div className="reports-list">
            <table className="reports-table">
              <thead>
                <tr>
                  <th>Type</th>
                  <th>Reason</th>
                  <th>Content Preview</th>
                  <th>Reporter</th>
                  <th>Date</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {reports.map((report) => (
                  <tr key={report.id} className={`report-row status-${report.status}`}>
                    <td>
                      <span className={`content-type ${report.contentType}`}>
                        {report.contentType}
                      </span>
                    </td>
                    <td>
                      <span className="report-reason">{report.reason}</span>
                    </td>
                    <td className="content-preview">
                      {getContentPreview(report)}
                    </td>
                    <td>{report.reporter.username}</td>
                    <td>{formatFullDate(report.createdAt)}</td>
                    <td>
                      <span className={`status-badge ${report.status}`}>
                        {report.status}
                      </span>
                    </td>
                    <td className="actions-cell">
                      {report.status === 'pending' && (
                        <>
                          <button
                            onClick={() => handleDismiss(report.id)}
                            className="btn btn-sm btn-secondary"
                            disabled={dismissMutation.isPending || resolveMutation.isPending}
                          >
                            Dismiss
                          </button>
                          <button
                            onClick={() => handleRemove(report.id)}
                            className="btn btn-sm btn-warning"
                            disabled={dismissMutation.isPending || resolveMutation.isPending}
                          >
                            Remove
                          </button>
                          <button
                            onClick={() => handleBan(report.id)}
                            className="btn btn-sm btn-danger"
                            disabled={dismissMutation.isPending || resolveMutation.isPending}
                          >
                            Ban User
                          </button>
                        </>
                      )}
                      {report.status !== 'pending' && (
                        <span className="resolved-text">
                          {report.status === 'dismissed' ? 'No action taken' : 'Action taken'}
                        </span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="no-reports">
            <p>No reports found with the selected filter.</p>
          </div>
        )}
      </section>
    </div>
  );
};
