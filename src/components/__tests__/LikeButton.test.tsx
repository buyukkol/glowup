import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { LikeButton } from '../LikeButton';

describe('LikeButton', () => {
  it('renders with initial like count', () => {
    const mockLike = vi.fn();
    const mockUnlike = vi.fn();

    render(
      <LikeButton
        isLiked={false}
        likeCount={5}
        onLike={mockLike}
        onUnlike={mockUnlike}
      />
    );

    expect(screen.getByText('5')).toBeInTheDocument();
  });

  it('shows liked state when isLiked is true', () => {
    const mockLike = vi.fn();
    const mockUnlike = vi.fn();

    render(
      <LikeButton
        isLiked={true}
        likeCount={10}
        onLike={mockLike}
        onUnlike={mockUnlike}
      />
    );

    const button = screen.getByRole('button');
    expect(button).toHaveClass('liked');
  });

  it('calls onLike when clicked and not liked', async () => {
    const mockLike = vi.fn().mockResolvedValue(undefined);
    const mockUnlike = vi.fn();

    render(
      <LikeButton
        isLiked={false}
        likeCount={5}
        onLike={mockLike}
        onUnlike={mockUnlike}
      />
    );

    const button = screen.getByRole('button');
    fireEvent.click(button);

    await waitFor(() => {
      expect(mockLike).toHaveBeenCalledTimes(1);
    });
    expect(mockUnlike).not.toHaveBeenCalled();
  });

  it('calls onUnlike when clicked and liked', async () => {
    const mockLike = vi.fn();
    const mockUnlike = vi.fn().mockResolvedValue(undefined);

    render(
      <LikeButton
        isLiked={true}
        likeCount={5}
        onLike={mockLike}
        onUnlike={mockUnlike}
      />
    );

    const button = screen.getByRole('button');
    fireEvent.click(button);

    await waitFor(() => {
      expect(mockUnlike).toHaveBeenCalledTimes(1);
    });
    expect(mockLike).not.toHaveBeenCalled();
  });

  it('is disabled when disabled prop is true', () => {
    const mockLike = vi.fn();
    const mockUnlike = vi.fn();

    render(
      <LikeButton
        isLiked={false}
        likeCount={5}
        onLike={mockLike}
        onUnlike={mockUnlike}
        disabled={true}
      />
    );

    const button = screen.getByRole('button');
    expect(button).toBeDisabled();
  });
});
