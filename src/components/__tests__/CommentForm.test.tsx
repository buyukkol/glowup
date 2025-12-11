import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { CommentForm } from '../CommentForm';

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

describe('CommentForm', () => {
  it('renders comment textarea', () => {
    renderWithQuery(<CommentForm postId="1" />);
    
    expect(screen.getByPlaceholderText('Write a comment...')).toBeInTheDocument();
  });

  it('renders custom placeholder when provided', () => {
    renderWithQuery(
      <CommentForm postId="1" placeholder="Write your reply..." />
    );
    
    expect(screen.getByPlaceholderText('Write your reply...')).toBeInTheDocument();
  });

  it('shows correct button text for comment', () => {
    renderWithQuery(<CommentForm postId="1" />);
    
    expect(screen.getByRole('button', { name: /post comment/i })).toBeInTheDocument();
  });

  it('shows correct button text for reply', () => {
    renderWithQuery(<CommentForm postId="1" parentId="parent-1" />);
    
    expect(screen.getByRole('button', { name: /reply/i })).toBeInTheDocument();
  });

  it('shows cancel button when onCancel provided', () => {
    const mockCancel = vi.fn();
    renderWithQuery(<CommentForm postId="1" onCancel={mockCancel} />);
    
    expect(screen.getByRole('button', { name: /cancel/i })).toBeInTheDocument();
  });

  it('calls onCancel when cancel button clicked', () => {
    const mockCancel = vi.fn();
    renderWithQuery(<CommentForm postId="1" onCancel={mockCancel} />);
    
    const cancelButton = screen.getByRole('button', { name: /cancel/i });
    fireEvent.click(cancelButton);
    
    expect(mockCancel).toHaveBeenCalledTimes(1);
  });

  it('submit button is disabled when content is empty', () => {
    renderWithQuery(<CommentForm postId="1" />);
    
    const submitButton = screen.getByRole('button', { name: /post comment/i });
    expect(submitButton).toBeDisabled();
  });

  it('submit button is enabled when content is not empty', () => {
    renderWithQuery(<CommentForm postId="1" />);
    
    const textarea = screen.getByPlaceholderText('Write a comment...');
    fireEvent.change(textarea, { target: { value: 'Test comment' } });
    
    const submitButton = screen.getByRole('button', { name: /post comment/i });
    expect(submitButton).not.toBeDisabled();
  });
});
