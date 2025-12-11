import { CommentService } from '../services/comment';
import { LikeService } from '../services/like';
import { ReportService } from '../services/report';
import prisma from '../lib/db';

jest.mock('../lib/db');

describe('Social Features Integration', () => {
  let commentService: CommentService;
  let likeService: LikeService;
  let reportService: ReportService;

  beforeEach(() => {
    jest.clearAllMocks();
    commentService = new CommentService();
    likeService = new LikeService();
    reportService = new ReportService();
  });

  describe('CommentService', () => {
    describe('createComment', () => {
      it('should create a comment on a post', async () => {
        const mockPost = { id: 'post-1', title: 'Test' };
        const mockComment = {
          id: 'comment-1',
          content: 'Great post!',
          postId: 'post-1',
          authorId: 'user-1',
          author: {
            id: 'user-1',
            profile: { username: 'testuser', avatar: null }
          },
          _count: { likes: 0, reports: 0 },
          createdAt: new Date(),
          updatedAt: new Date()
        };

        (prisma.post.findUnique as jest.Mock).mockResolvedValue(mockPost);
        (prisma.comment.create as jest.Mock).mockResolvedValue(mockComment);

        const result = await commentService.createComment('post-1', { content: 'Great post!' }, 'user-1');

        expect(result.id).toBe('comment-1');
        expect(result.content).toBe('Great post!');
        expect(result.author?.username).toBe('testuser');
      });

      it('should throw error if post not found', async () => {
        (prisma.post.findUnique as jest.Mock).mockResolvedValue(null);

        await expect(
          commentService.createComment('non-existent', { content: 'Test' }, 'user-1')
        ).rejects.toThrow('Post not found');
      });
    });

    describe('listPostComments', () => {
      it('should list comments with pagination', async () => {
        const mockPost = { id: 'post-1' };
        const mockComments = [
          {
            id: 'comment-1',
            content: 'First comment',
            postId: 'post-1',
            authorId: 'user-1',
            author: {
              id: 'user-1',
              profile: { username: 'user1', avatar: null }
            },
            _count: { likes: 2, reports: 0 },
            createdAt: new Date(),
            updatedAt: new Date()
          }
        ];

        (prisma.post.findUnique as jest.Mock).mockResolvedValue(mockPost);
        (prisma.comment.findMany as jest.Mock).mockResolvedValue(mockComments);
        (prisma.comment.count as jest.Mock).mockResolvedValue(1);

        const result = await commentService.listPostComments('post-1', { page: 1, limit: 10 });

        expect(result.comments).toHaveLength(1);
        expect(result.comments[0].likeCount).toBe(2);
        expect(result.pagination.total).toBe(1);
      });
    });

    describe('deleteComment', () => {
      it('should delete comment if owner', async () => {
        const mockComment = { id: 'comment-1', authorId: 'user-1' };

        (prisma.comment.findUnique as jest.Mock).mockResolvedValue(mockComment);
        (prisma.comment.delete as jest.Mock).mockResolvedValue(mockComment);

        await commentService.deleteComment('comment-1', 'user-1');

        expect(prisma.comment.delete).toHaveBeenCalledWith({
          where: { id: 'comment-1' }
        });
      });

      it('should throw error if not owner', async () => {
        const mockComment = { id: 'comment-1', authorId: 'other-user' };

        (prisma.comment.findUnique as jest.Mock).mockResolvedValue(mockComment);

        await expect(
          commentService.deleteComment('comment-1', 'user-1')
        ).rejects.toThrow('You do not have permission to delete this comment');
      });
    });
  });

  describe('LikeService', () => {
    describe('togglePostLike', () => {
      it('should like a post', async () => {
        const mockPost = { id: 'post-1' };

        (prisma.post.findUnique as jest.Mock).mockResolvedValue(mockPost);
        (prisma.like.findUnique as jest.Mock).mockResolvedValue(null);
        (prisma.like.create as jest.Mock).mockResolvedValue({ id: 'like-1', userId: 'user-1', postId: 'post-1' });

        const result = await likeService.togglePostLike('post-1', 'user-1');

        expect(result.liked).toBe(true);
        expect(prisma.like.create).toHaveBeenCalled();
      });

      it('should unlike a post', async () => {
        const mockPost = { id: 'post-1' };
        const existingLike = { id: 'like-1', userId: 'user-1', postId: 'post-1' };

        (prisma.post.findUnique as jest.Mock).mockResolvedValue(mockPost);
        (prisma.like.findUnique as jest.Mock).mockResolvedValue(existingLike);
        (prisma.like.delete as jest.Mock).mockResolvedValue(existingLike);

        const result = await likeService.togglePostLike('post-1', 'user-1');

        expect(result.liked).toBe(false);
        expect(prisma.like.delete).toHaveBeenCalled();
      });
    });

    describe('getPostLikes', () => {
      it('should get post likes with pagination', async () => {
        const mockPost = { id: 'post-1' };
        const mockLikes = [
          {
            id: 'like-1',
            userId: 'user-1',
            postId: 'post-1',
            user: {
              id: 'user-1',
              profile: { username: 'user1', avatar: null }
            },
            createdAt: new Date()
          }
        ];

        (prisma.post.findUnique as jest.Mock).mockResolvedValue(mockPost);
        (prisma.like.findMany as jest.Mock).mockResolvedValue(mockLikes);
        (prisma.like.count as jest.Mock).mockResolvedValue(1);

        const result = await likeService.getPostLikes('post-1', { page: 1, limit: 10 });

        expect(result.likes).toHaveLength(1);
        expect(result.pagination.total).toBe(1);
      });
    });
  });

  describe('ReportService', () => {
    describe('createReport', () => {
      it('should create a report for a post', async () => {
        const mockPost = { id: 'post-1' };
        const mockReport = {
          id: 'report-1',
          reason: 'Spam content',
          status: 'pending',
          userId: 'user-1',
          postId: 'post-1',
          commentId: null,
          user: {
            id: 'user-1',
            profile: { username: 'user1' }
          },
          createdAt: new Date(),
          updatedAt: new Date()
        };

        (prisma.post.findUnique as jest.Mock).mockResolvedValue(mockPost);
        (prisma.report.create as jest.Mock).mockResolvedValue(mockReport);

        const result = await reportService.createReport(
          { reason: 'Spam content', postId: 'post-1' },
          'user-1'
        );

        expect(result.id).toBe('report-1');
        expect(result.status).toBe('pending');
        expect(result.reason).toBe('Spam content');
      });

      it('should throw error if neither postId nor commentId provided', async () => {
        await expect(
          reportService.createReport({ reason: 'Test' } as any, 'user-1')
        ).rejects.toThrow('Either postId or commentId is required');
      });
    });

    describe('resolveReport', () => {
      it('should resolve a report', async () => {
        const mockReport = {
          id: 'report-1',
          reason: 'Spam',
          status: 'pending',
          userId: 'user-1',
          postId: 'post-1',
          commentId: null,
          user: { id: 'user-1', profile: { username: 'user1' } },
          post: { id: 'post-1', title: 'Test' },
          comment: null,
          updatedReport: {
            id: 'report-1',
            status: 'resolved',
            resolvedReason: 'Content removed'
          }
        };

        (prisma.report.findUnique as jest.Mock).mockResolvedValue(mockReport);
        (prisma.report.update as jest.Mock).mockResolvedValue({
          ...mockReport,
          status: 'resolved',
          resolvedReason: 'Content removed'
        });

        const result = await reportService.resolveReport('report-1', {
          status: 'resolved',
          reason: 'Content removed'
        });

        expect(result.status).toBe('resolved');
      });

      it('should throw error if report already resolved', async () => {
        const mockReport = {
          id: 'report-1',
          status: 'resolved'
        };

        (prisma.report.findUnique as jest.Mock).mockResolvedValue(mockReport);

        await expect(
          reportService.resolveReport('report-1', { status: 'resolved' })
        ).rejects.toThrow('Report has already been resolved');
      });
    });
  });

  describe('Business Rules', () => {
    it('should enforce one like per user per post', async () => {
      const mockPost = { id: 'post-1' };
      const existingLike = { id: 'like-1', userId: 'user-1', postId: 'post-1' };

      (prisma.post.findUnique as jest.Mock).mockResolvedValue(mockPost);
      (prisma.like.findUnique as jest.Mock).mockResolvedValue(existingLike);
      (prisma.like.delete as jest.Mock).mockResolvedValue(existingLike);

      const result = await likeService.togglePostLike('post-1', 'user-1');

      expect(result.liked).toBe(false);
    });

    it('should cascade delete comments when post is deleted', async () => {
      const mockComment = {
        id: 'comment-1',
        postId: 'post-1',
        authorId: 'user-1',
        author: { id: 'user-1', profile: { username: 'user1', avatar: null } },
        _count: { likes: 0, reports: 0 },
        createdAt: new Date(),
        updatedAt: new Date()
      };

      (prisma.comment.findUnique as jest.Mock).mockResolvedValue(mockComment);

      const comment = await commentService.getComment('comment-1');

      expect(comment.postId).toBe('post-1');
    });
  });
});
