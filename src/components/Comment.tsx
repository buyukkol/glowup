import { useState } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { Comment as CommentType } from '../types';
import { postsApi } from '../api/posts';
import { useAuth } from '../hooks/useAuth';
import { LikeButton } from './LikeButton';
import { ReportModal } from './ReportModal';
import { formatDate } from '../utils/formatDate';
import '../styles/Comment.css';

interface CommentProps {
  comment: CommentType;
  postId: string;
  onReply: (parentId: string) => void;
  level?: number;
}

export const Comment = ({ comment, postId, onReply, level = 0 }: CommentProps) => {
  const { user, isAuthenticated } = useAuth();
  const queryClient = useQueryClient();
  const [showReportModal, setShowReportModal] = useState(false);
  const [showReplies, setShowReplies] = useState(true);

  const deleteMutation = useMutation({
    mutationFn: () => postsApi.deleteComment(postId, comment.id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['comments', postId] });
      queryClient.invalidateQueries({ queryKey: ['post', postId] });
    },
  });

  const likeMutation = useMutation({
    mutationFn: () => postsApi.likeComment(comment.id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['comments', postId] });
    },
  });

  const unlikeMutation = useMutation({
    mutationFn: () => postsApi.unlikeComment(comment.id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['comments', postId] });
    },
  });

  const isAuthor = user?.id === comment.authorId;
  const canDelete = isAuthor || user?.role === 'admin';

  if (comment.isRemoved) {
    return (
      <div className={`comment removed level-${level}`}>
        <p className="comment-removed">[Comment removed]</p>
      </div>
    );
  }

  return (
    <div className={`comment level-${level}`}>
      <div className="comment-header">
        <span className="comment-author">
          {comment.author.username}
          {comment.author.role === 'admin' && <span className="badge">Admin</span>}
        </span>
        <span className="comment-date">{formatDate(comment.createdAt)}</span>
      </div>

      <div className="comment-content">
        <p>{comment.content}</p>
      </div>

      <div className="comment-actions">
        {isAuthenticated && (
          <>
            <LikeButton
              isLiked={comment.isLiked}
              likeCount={comment.likeCount}
              onLike={async () => likeMutation.mutate()}
              onUnlike={async () => unlikeMutation.mutate()}
            />
            {level < 3 && (
              <button
                onClick={() => onReply(comment.id)}
                className="btn-link"
              >
                Reply
              </button>
            )}
            {canDelete && (
              <button
                onClick={() => deleteMutation.mutate()}
                className="btn-link danger"
                disabled={deleteMutation.isPending}
              >
                {deleteMutation.isPending ? 'Deleting...' : 'Delete'}
              </button>
            )}
            {!isAuthor && (
              <button
                onClick={() => setShowReportModal(true)}
                className="btn-link"
              >
                Report
              </button>
            )}
          </>
        )}
      </div>

      {comment.replies && comment.replies.length > 0 && (
        <div className="comment-replies">
          {level < 3 && (
            <button
              onClick={() => setShowReplies(!showReplies)}
              className="btn-link toggle-replies"
            >
              {showReplies ? '−' : '+'} {comment.replies.length} repl{comment.replies.length === 1 ? 'y' : 'ies'}
            </button>
          )}
          {showReplies && (
            <div className="replies-list">
              {comment.replies.map((reply) => (
                <Comment
                  key={reply.id}
                  comment={reply}
                  postId={postId}
                  onReply={onReply}
                  level={level + 1}
                />
              ))}
            </div>
          )}
        </div>
      )}

      <ReportModal
        isOpen={showReportModal}
        onClose={() => setShowReportModal(false)}
        contentType="comment"
        contentId={comment.id}
        onSuccess={() => alert('Report submitted successfully')}
      />
    </div>
  );
};
