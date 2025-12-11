import { PostService } from '../services/post';
import { AppError } from '../middleware/errorHandler';
import prisma from '../lib/db';

jest.mock('../lib/db');

describe('PostService', () => {
  let postService: PostService;

  beforeEach(() => {
    jest.clearAllMocks();
    postService = new PostService();
  });

  describe('createPost', () => {
    it('should create a post with author', async () => {
      const input = {
        title: 'Test Post',
        content: 'Test content',
        anonymous: false,
        categories: ['cat-1']
      };

      const mockPost = {
        id: 'post-1',
        title: input.title,
        content: input.content,
        anonymous: input.anonymous,
        authorId: 'user-1',
        author: {
          id: 'user-1',
          profile: {
            username: 'testuser',
            avatar: null
          }
        },
        categories: [{ id: 'cat-1', name: 'Technology', slug: 'technology' }],
        createdAt: new Date(),
        updatedAt: new Date()
      };

      (prisma.post.create as jest.Mock).mockResolvedValue(mockPost);

      const result = await postService.createPost(input, 'user-1');

      expect(result.id).toBe(mockPost.id);
      expect(result.title).toBe(input.title);
      expect(result.author).not.toBeNull();
      expect(prisma.post.create).toHaveBeenCalled();
    });

    it('should create anonymous post without author', async () => {
      const input = {
        title: 'Anonymous Post',
        content: 'Anonymous content',
        anonymous: true,
        categories: []
      };

      const mockPost = {
        id: 'post-1',
        title: input.title,
        content: input.content,
        anonymous: input.anonymous,
        authorId: null,
        author: null,
        categories: [],
        createdAt: new Date(),
        updatedAt: new Date()
      };

      (prisma.post.create as jest.Mock).mockResolvedValue(mockPost);

      const result = await postService.createPost(input);

      expect(result.anonymous).toBe(true);
      expect(result.author).toBeNull();
    });
  });

  describe('getPost', () => {
    it('should get post by id', async () => {
      const mockPost = {
        id: 'post-1',
        title: 'Test Post',
        content: 'Test content',
        anonymous: false,
        authorId: 'user-1',
        author: {
          id: 'user-1',
          profile: {
            username: 'testuser',
            avatar: null
          }
        },
        categories: [],
        createdAt: new Date(),
        updatedAt: new Date()
      };

      (prisma.post.findUnique as jest.Mock).mockResolvedValue(mockPost);

      const result = await postService.getPost('post-1');

      expect(result.id).toBe(mockPost.id);
      expect(result.title).toBe(mockPost.title);
    });

    it('should throw error if post not found', async () => {
      (prisma.post.findUnique as jest.Mock).mockResolvedValue(null);

      await expect(postService.getPost('non-existent')).rejects.toThrow('Post not found');
    });
  });

  describe('listPosts', () => {
    it('should list posts with pagination', async () => {
      const mockPosts = [
        {
          id: 'post-1',
          title: 'Post 1',
          content: 'Content 1',
          anonymous: false,
          authorId: 'user-1',
          author: {
            id: 'user-1',
            profile: { username: 'user1', avatar: null }
          },
          categories: [],
          createdAt: new Date(),
          updatedAt: new Date()
        }
      ];

      (prisma.post.findMany as jest.Mock).mockResolvedValue(mockPosts);
      (prisma.post.count as jest.Mock).mockResolvedValue(1);

      const pagination = { page: 1, limit: 10, categoryId: '' };
      const result = await postService.listPosts(pagination);

      expect(result.posts).toHaveLength(1);
      expect(result.pagination.page).toBe(1);
      expect(result.pagination.total).toBe(1);
    });

    it('should filter posts by category', async () => {
      const mockPosts: any[] = [];
      (prisma.post.findMany as jest.Mock).mockResolvedValue(mockPosts);
      (prisma.post.count as jest.Mock).mockResolvedValue(0);

      const pagination = { page: 1, limit: 10, categoryId: '' };
      const filters = { categoryId: 'cat-1' };
      const result = await postService.listPosts(pagination, filters);

      expect(prisma.post.findMany).toHaveBeenCalledWith(
        expect.objectContaining({
          where: expect.objectContaining({
            categories: expect.any(Object)
          })
        })
      );
    });
  });

  describe('getUserPosts', () => {
    it('should get user posts with pagination', async () => {
      const mockPosts = [
        {
          id: 'post-1',
          title: 'User Post',
          content: 'User content',
          anonymous: false,
          authorId: 'user-1',
          author: {
            id: 'user-1',
            profile: { username: 'testuser', avatar: null }
          },
          categories: [],
          createdAt: new Date(),
          updatedAt: new Date()
        }
      ];

      (prisma.post.findMany as jest.Mock).mockResolvedValue(mockPosts);
      (prisma.post.count as jest.Mock).mockResolvedValue(1);

      const pagination = { page: 1, limit: 10, categoryId: '' };
      const result = await postService.getUserPosts('user-1', pagination);

      expect(result.posts).toHaveLength(1);
      expect(result.pagination.total).toBe(1);
    });
  });

  describe('updatePost', () => {
    it('should update post if owner', async () => {
      const userId = 'user-1';
      const postId = 'post-1';
      const input = {
        title: 'Updated Title'
      };

      const mockPost = {
        id: postId,
        title: 'Old Title',
        content: 'Content',
        authorId: userId
      };

      const mockUpdatedPost = {
        ...mockPost,
        ...input,
        author: {
          id: userId,
          profile: { username: 'testuser', avatar: null }
        },
        categories: [],
        createdAt: new Date(),
        updatedAt: new Date()
      };

      (prisma.post.findUnique as jest.Mock).mockResolvedValue(mockPost);
      (prisma.post.update as jest.Mock).mockResolvedValue(mockUpdatedPost);

      const result = await postService.updatePost(postId, userId, input);

      expect(result.title).toBe(input.title);
    });

    it('should throw error if not owner', async () => {
      const userId = 'user-1';
      const postId = 'post-1';

      const mockPost = {
        id: postId,
        authorId: 'other-user'
      };

      (prisma.post.findUnique as jest.Mock).mockResolvedValue(mockPost);

      await expect(postService.updatePost(postId, userId, {})).rejects.toThrow(
        'You do not have permission to update this post'
      );
    });
  });

  describe('deletePost', () => {
    it('should delete post if owner', async () => {
      const userId = 'user-1';
      const postId = 'post-1';

      const mockPost = {
        id: postId,
        authorId: userId
      };

      (prisma.post.findUnique as jest.Mock).mockResolvedValue(mockPost);
      (prisma.post.delete as jest.Mock).mockResolvedValue(mockPost);

      await postService.deletePost(postId, userId);

      expect(prisma.post.delete).toHaveBeenCalledWith({
        where: { id: postId }
      });
    });

    it('should throw error if not owner', async () => {
      const userId = 'user-1';
      const postId = 'post-1';

      const mockPost = {
        id: postId,
        authorId: 'other-user'
      };

      (prisma.post.findUnique as jest.Mock).mockResolvedValue(mockPost);

      await expect(postService.deletePost(postId, userId)).rejects.toThrow(
        'You do not have permission to delete this post'
      );
    });
  });
});
