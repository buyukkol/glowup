import prisma from '../lib/db';
import { AppError } from '../middleware/errorHandler';

export class LikeService {
  async togglePostLike(postId: string, userId: string) {
    const post = await prisma.post.findUnique({
      where: { id: postId }
    });

    if (!post) {
      throw new AppError(404, 'Post not found');
    }

    const existingLike = await prisma.like.findUnique({
      where: {
        userId_postId: {
          userId,
          postId
        }
      }
    });

    if (existingLike) {
      await prisma.like.delete({
        where: { id: existingLike.id }
      });
      return { liked: false };
    }

    await prisma.like.create({
      data: {
        userId,
        postId
      }
    });

    return { liked: true };
  }

  async toggleCommentLike(commentId: string, userId: string) {
    const comment = await prisma.comment.findUnique({
      where: { id: commentId }
    });

    if (!comment) {
      throw new AppError(404, 'Comment not found');
    }

    const existingLike = await prisma.like.findUnique({
      where: {
        userId_commentId: {
          userId,
          commentId
        }
      }
    });

    if (existingLike) {
      await prisma.like.delete({
        where: { id: existingLike.id }
      });
      return { liked: false };
    }

    await prisma.like.create({
      data: {
        userId,
        commentId
      }
    });

    return { liked: true };
  }

  async getPostLikes(postId: string, pagination: { page: number; limit: number }) {
    const post = await prisma.post.findUnique({
      where: { id: postId }
    });

    if (!post) {
      throw new AppError(404, 'Post not found');
    }

    const skip = (pagination.page - 1) * pagination.limit;

    const [likes, total] = await Promise.all([
      prisma.like.findMany({
        where: { postId },
        skip,
        take: pagination.limit,
        include: {
          user: {
            select: {
              id: true,
              profile: {
                select: { username: true, avatar: true }
              }
            }
          }
        },
        orderBy: { createdAt: 'desc' }
      }),
      prisma.like.count({
        where: { postId }
      })
    ]);

    return {
      likes: likes.map(l => ({
        id: l.id,
        user: {
          id: l.user.id,
          username: l.user.profile?.username
        },
        createdAt: l.createdAt
      })),
      pagination: {
        page: pagination.page,
        limit: pagination.limit,
        total,
        pages: Math.ceil(total / pagination.limit)
      }
    };
  }

  async getCommentLikes(commentId: string, pagination: { page: number; limit: number }) {
    const comment = await prisma.comment.findUnique({
      where: { id: commentId }
    });

    if (!comment) {
      throw new AppError(404, 'Comment not found');
    }

    const skip = (pagination.page - 1) * pagination.limit;

    const [likes, total] = await Promise.all([
      prisma.like.findMany({
        where: { commentId },
        skip,
        take: pagination.limit,
        include: {
          user: {
            select: {
              id: true,
              profile: {
                select: { username: true, avatar: true }
              }
            }
          }
        },
        orderBy: { createdAt: 'desc' }
      }),
      prisma.like.count({
        where: { commentId }
      })
    ]);

    return {
      likes: likes.map(l => ({
        id: l.id,
        user: {
          id: l.user.id,
          username: l.user.profile?.username
        },
        createdAt: l.createdAt
      })),
      pagination: {
        page: pagination.page,
        limit: pagination.limit,
        total,
        pages: Math.ceil(total / pagination.limit)
      }
    };
  }

  async checkUserLikedPost(postId: string, userId: string) {
    const like = await prisma.like.findUnique({
      where: {
        userId_postId: {
          userId,
          postId
        }
      }
    });

    return { liked: !!like };
  }

  async checkUserLikedComment(commentId: string, userId: string) {
    const like = await prisma.like.findUnique({
      where: {
        userId_commentId: {
          userId,
          commentId
        }
      }
    });

    return { liked: !!like };
  }
}

export const likeService = new LikeService();
