import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { postsApi } from '../api/posts';
import { useAuth } from '../hooks/useAuth';
import { LikeButton } from '../components/LikeButton';
import { Comment } from '../components/Comment';
import { CommentForm } from '../components/CommentForm';
import { ReportModal } from '../components/ReportModal';
import { formatDate } from '../utils/formatDate';
import '../styles/PostDetail.css';

export const PostDetail = () => {
  const { id } = useParams<{ id: string }>();
  const { user, isAuthenticated } = useAuth();
  const queryClient = useQueryClient();
  const [showReportModal, setShowReportModal] = useState(false);
  const [replyToCommentId, setReplyToCommentId] = useState<string | null>(null);

  const { data: post, isLoading: postLoading } = useQuery({
    queryKey: ['post', id],
    queryFn: () => postsApi.getPost(id!),
    enabled: !!id,
  });

  const { data: comments = [], isLoading: commentsLoading } = useQuery({
    queryKey: ['comments', id],
    queryFn: () => postsApi.getComments(id!),
    enabled: !!id,
  });

  const likeMutation = useMutation({
    mutationFn: () => postsApi.likePost(id!),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['post', id] });
    },
  });

  const unlikeMutation = useMutation({
    mutationFn: () => postsApi.unlikePost(id!),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['post', id] });
    },
  });

  const buildCommentTree = (comments: any[]) => {
    const commentMap = new Map();
    const rootComments: any[] = [];

    comments.forEach((comment) => {
      commentMap.set(comment.id, { ...comment, replies: [] });
    });

    comments.forEach((comment) => {
      const commentNode = commentMap.get(comment.id);
      if (comment.parentId) {
        const parent = commentMap.get(comment.parentId);
        if (parent) {
          parent.replies.push(commentNode);
        }
      } else {
        rootComments.push(commentNode);
      }
    });

    return rootComments;
  };

  if (postLoading) {
    return (
      <div className="loading-container">
        <div className="spinner"></div>
        <p>Loading post...</p>
      </div>
    );
  }

  if (!post) {
    return (
      <div className="error-container">
        <h2>Post not found</h2>
        <Link to="/" className="btn btn-primary">
          Back to posts
        </Link>
      </div>
    );
  }

  const commentTree = buildCommentTree(comments);
  const isAuthor = user?.id === post.authorId;

  return (
    <div className="post-detail-page">
      <div className="breadcrumb">
        <Link to="/">Posts</Link>
        <span> / </span>
        <span>{post.title}</span>
      </div>

      <article className="post-detail">
        <header className="post-header">
          <span className="post-category">{post.category}</span>
          <h1>{post.title}</h1>
          <div className="post-meta">
            <span className="post-author">
              by {post.author.username}
              {post.author.role === 'admin' && <span className="badge">Admin</span>}
            </span>
            <span className="post-date">{formatDate(post.createdAt)}</span>
          </div>
        </header>

        <div className="post-body">
          <p>{post.content}</p>
        </div>

        <footer className="post-footer">
          <div className="post-stats">
            {isAuthenticated && (
              <LikeButton
                isLiked={post.isLiked}
                likeCount={post.likeCount}
                onLike={async () => likeMutation.mutate()}
                onUnlike={async () => unlikeMutation.mutate()}
              />
            )}
            <span className="comment-count">
              💬 {post.commentCount} comment{post.commentCount !== 1 ? 's' : ''}
            </span>
          </div>
          {isAuthenticated && !isAuthor && (
            <button
              onClick={() => setShowReportModal(true)}
              className="btn-link"
            >
              🚩 Report post
            </button>
          )}
        </footer>
      </article>

      <section className="comments-section">
        <h2>Comments ({post.commentCount})</h2>

        {isAuthenticated ? (
          <div className="new-comment">
            <CommentForm postId={id!} />
          </div>
        ) : (
          <div className="auth-prompt">
            <p>
              <Link to="/login">Log in</Link> to comment
            </p>
          </div>
        )}

        {commentsLoading ? (
          <div className="loading-container">
            <div className="spinner"></div>
            <p>Loading comments...</p>
          </div>
        ) : commentTree.length > 0 ? (
          <div className="comments-list">
            {commentTree.map((comment) => (
              <Comment
                key={comment.id}
                comment={comment}
                postId={id!}
                onReply={(parentId) => setReplyToCommentId(parentId)}
              />
            ))}
          </div>
        ) : (
          <p className="no-comments">No comments yet. Be the first to comment!</p>
        )}

        {replyToCommentId && (
          <div className="reply-form-modal">
            <div className="reply-form-overlay" onClick={() => setReplyToCommentId(null)} />
            <div className="reply-form-content">
              <h3>Reply to comment</h3>
              <CommentForm
                postId={id!}
                parentId={replyToCommentId}
                onSuccess={() => setReplyToCommentId(null)}
                onCancel={() => setReplyToCommentId(null)}
                placeholder="Write your reply..."
              />
            </div>
          </div>
        )}
      </section>

      <ReportModal
        isOpen={showReportModal}
        onClose={() => setShowReportModal(false)}
        contentType="post"
        contentId={post.id}
        onSuccess={() => alert('Report submitted successfully')}
      />
    </div>
  );
};
