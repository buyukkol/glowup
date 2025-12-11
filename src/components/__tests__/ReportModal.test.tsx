import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ReportModal } from '../ReportModal';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: { retry: false },
    mutations: { retry: false },
  },
});

const renderWithQuery = (component: React.ReactElement) => {
  return render(
    <QueryClientProvider client={queryClient}>
      {component}
    </QueryClientProvider>
  );
};

describe('ReportModal', () => {
  it('does not render when closed', () => {
    const mockClose = vi.fn();
    renderWithQuery(
      <ReportModal
        isOpen={false}
        onClose={mockClose}
        contentType="post"
        contentId="post-123"
      />
    );

    expect(screen.queryByText('Report post')).not.toBeInTheDocument();
  });

  it('renders when open', () => {
    const mockClose = vi.fn();
    renderWithQuery(
      <ReportModal
        isOpen={true}
        onClose={mockClose}
        contentType="post"
        contentId="post-123"
      />
    );

    expect(screen.getByText('Report post')).toBeInTheDocument();
  });

  it('shows correct title for comment', () => {
    const mockClose = vi.fn();
    renderWithQuery(
      <ReportModal
        isOpen={true}
        onClose={mockClose}
        contentType="comment"
        contentId="comment-123"
      />
    );

    expect(screen.getByText('Report comment')).toBeInTheDocument();
  });

  it('has all report reason options', () => {
    const mockClose = vi.fn();
    renderWithQuery(
      <ReportModal
        isOpen={true}
        onClose={mockClose}
        contentType="post"
        contentId="post-123"
      />
    );

    expect(screen.getByText('Spam or advertising')).toBeInTheDocument();
    expect(screen.getByText('Harassment or bullying')).toBeInTheDocument();
    expect(screen.getByText('Inappropriate content')).toBeInTheDocument();
    expect(screen.getByText('Misinformation')).toBeInTheDocument();
    expect(screen.getByText('Other')).toBeInTheDocument();
  });

  it('calls onClose when close button clicked', () => {
    const mockClose = vi.fn();
    renderWithQuery(
      <ReportModal
        isOpen={true}
        onClose={mockClose}
        contentType="post"
        contentId="post-123"
      />
    );

    const closeButton = screen.getByLabelText('Close');
    fireEvent.click(closeButton);

    expect(mockClose).toHaveBeenCalledTimes(1);
  });

  it('calls onClose when cancel button clicked', () => {
    const mockClose = vi.fn();
    renderWithQuery(
      <ReportModal
        isOpen={true}
        onClose={mockClose}
        contentType="post"
        contentId="post-123"
      />
    );

    const cancelButton = screen.getByRole('button', { name: /cancel/i });
    fireEvent.click(cancelButton);

    expect(mockClose).toHaveBeenCalledTimes(1);
  });

  it('calls onClose when overlay clicked', () => {
    const mockClose = vi.fn();
    renderWithQuery(
      <ReportModal
        isOpen={true}
        onClose={mockClose}
        contentType="post"
        contentId="post-123"
      />
    );

    const overlay = document.querySelector('.modal-overlay');
    if (overlay) {
      fireEvent.click(overlay);
    }

    expect(mockClose).toHaveBeenCalled();
  });

  it('shows submit report button', () => {
    const mockClose = vi.fn();
    renderWithQuery(
      <ReportModal
        isOpen={true}
        onClose={mockClose}
        contentType="post"
        contentId="post-123"
      />
    );

    expect(screen.getByRole('button', { name: /submit report/i })).toBeInTheDocument();
  });

  it('allows changing reason', () => {
    const mockClose = vi.fn();
    renderWithQuery(
      <ReportModal
        isOpen={true}
        onClose={mockClose}
        contentType="post"
        contentId="post-123"
      />
    );

    const select = screen.getByLabelText(/reason for reporting/i) as HTMLSelectElement;
    fireEvent.change(select, { target: { value: 'harassment' } });

    expect(select.value).toBe('harassment');
  });

  it('allows entering details', () => {
    const mockClose = vi.fn();
    renderWithQuery(
      <ReportModal
        isOpen={true}
        onClose={mockClose}
        contentType="post"
        contentId="post-123"
      />
    );

    const textarea = screen.getByLabelText(/additional details/i) as HTMLTextAreaElement;
    fireEvent.change(textarea, { target: { value: 'This is spam' } });

    expect(textarea.value).toBe('This is spam');
  });
});
