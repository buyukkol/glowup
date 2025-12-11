import { useState } from 'react';
import '../styles/LikeButton.css';

interface LikeButtonProps {
  isLiked: boolean;
  likeCount: number;
  onLike: () => Promise<void>;
  onUnlike: () => Promise<void>;
  disabled?: boolean;
}

export const LikeButton = ({
  isLiked,
  likeCount,
  onLike,
  onUnlike,
  disabled = false,
}: LikeButtonProps) => {
  const [isLoading, setIsLoading] = useState(false);

  const handleClick = async () => {
    if (disabled || isLoading) return;

    setIsLoading(true);
    try {
      if (isLiked) {
        await onUnlike();
      } else {
        await onLike();
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <button
      onClick={handleClick}
      className={`like-button ${isLiked ? 'liked' : ''} ${isLoading ? 'loading' : ''}`}
      disabled={disabled || isLoading}
      aria-label={isLiked ? 'Unlike' : 'Like'}
    >
      <span className="like-icon">{isLiked ? '❤️' : '🤍'}</span>
      <span className="like-count">{likeCount}</span>
    </button>
  );
};
