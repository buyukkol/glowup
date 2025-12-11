import { useState } from 'react';
import { useMutation } from '@tanstack/react-query';
import { reportsApi } from '../api/reports';
import { ReportReason } from '../types';
import '../styles/ReportModal.css';

interface ReportModalProps {
  isOpen: boolean;
  onClose: () => void;
  contentType: 'post' | 'comment';
  contentId: string;
  onSuccess?: () => void;
}

const REPORT_REASONS: { value: ReportReason; label: string }[] = [
  { value: 'spam', label: 'Spam or advertising' },
  { value: 'harassment', label: 'Harassment or bullying' },
  { value: 'inappropriate', label: 'Inappropriate content' },
  { value: 'misinformation', label: 'Misinformation' },
  { value: 'other', label: 'Other' },
];

export const ReportModal = ({
  isOpen,
  onClose,
  contentType,
  contentId,
  onSuccess,
}: ReportModalProps) => {
  const [selectedReason, setSelectedReason] = useState<ReportReason>('spam');
  const [details, setDetails] = useState('');

  const reportMutation = useMutation({
    mutationFn: () =>
      reportsApi.createReport({
        contentType,
        contentId,
        reason: selectedReason,
        details: details || undefined,
      }),
    onSuccess: () => {
      onSuccess?.();
      handleClose();
    },
  });

  const handleClose = () => {
    setSelectedReason('spam');
    setDetails('');
    onClose();
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    reportMutation.mutate();
  };

  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={handleClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>Report {contentType}</h2>
          <button onClick={handleClose} className="modal-close" aria-label="Close">
            ×
          </button>
        </div>

        <form onSubmit={handleSubmit} className="modal-body">
          <div className="form-group">
            <label htmlFor="reason">Reason for reporting:</label>
            <select
              id="reason"
              value={selectedReason}
              onChange={(e) => setSelectedReason(e.target.value as ReportReason)}
              className="form-select"
              required
            >
              {REPORT_REASONS.map((reason) => (
                <option key={reason.value} value={reason.value}>
                  {reason.label}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="details">Additional details (optional):</label>
            <textarea
              id="details"
              value={details}
              onChange={(e) => setDetails(e.target.value)}
              className="form-textarea"
              rows={4}
              placeholder="Provide any additional context..."
            />
          </div>

          {reportMutation.isError && (
            <div className="error-message">
              Failed to submit report. Please try again.
            </div>
          )}

          <div className="modal-actions">
            <button
              type="button"
              onClick={handleClose}
              className="btn btn-secondary"
              disabled={reportMutation.isPending}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="btn btn-danger"
              disabled={reportMutation.isPending}
            >
              {reportMutation.isPending ? 'Submitting...' : 'Submit Report'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
