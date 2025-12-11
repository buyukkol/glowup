import prisma from '../lib/db';
import { AppError } from '../middleware/errorHandler';
import { CreateCommentInput, UpdateCommentInput } from '../schemas/comment';

export class CommentService {
  async createComment(postId: string, input: CreateCommentInput, userId?: string) {
    const post = await prisma.post.findUnique({
      where: { id: postId }
    });

    if (!post) {
      throw new AppError(404, 'Post not found');
    }

    const comment = await prisma.comment.create({
      data: {
        content: input.content,
        postId,
        authorId: userId || null
      },
      include: {
        author: {
          select: {
            id: true,
            profile: {
              select: { username: true, avatar: true }
            }
          }
        },
        _count: {
          select: { likes: true, reports: true }
        }
      }
    });

    return this.formatComment(comment);
  }

  async getComment(commentId: string) {
    const comment = await prisma.comment.findUnique({
      where: { id: commentId },
      include: {
        author: {
          select: {
            id: true,
            profile: {
              select: { username: true, avatar: true }
            }
          }
        },
        _count: {
          select: { likes: true, reports: true }
        }
      }
    });

    if (!comment) {
      throw new AppError(404, 'Comment not found');
    }

    return this.formatComment(comment);
  }

  async listPostComments(postId: string, pagination: { page: number; limit: number }) {
    const post = await prisma.post.findUnique({
      where: { id: postId }
    });

    if (!post) {
      throw new AppError(404, 'Post not found');
    }

    const skip = (pagination.page - 1) * pagination.limit;

    const [comments, total] = await Promise.all([
      prisma.comment.findMany({
        where: { postId },
        skip,
        take: pagination.limit,
        include: {
          author: {
            select: {
              id: true,
              profile: {
                select: { username: true, avatar: true }
              }
            }
          },
          _count: {
            select: { likes: true, reports: true }
          }
        },
        orderBy: { createdAt: 'desc' }
      }),
      prisma.comment.count({
        where: { postId }
      })
    ]);

    return {
      comments: comments.map(c => this.formatComment(c)),
      pagination: {
        page: pagination.page,
        limit: pagination.limit,
        total,
        pages: Math.ceil(total / pagination.limit)
      }
    };
  }

  async updateComment(commentId: string, userId: string, input: UpdateCommentInput) {
    const comment = await prisma.comment.findUnique({
      where: { id: commentId }
    });

    if (!comment) {
      throw new AppError(404, 'Comment not found');
    }

    if (comment.authorId !== userId) {
      throw new AppError(403, 'You do not have permission to update this comment');
    }

    const updated = await prisma.comment.update({
      where: { id: commentId },
      data: input,
      include: {
        author: {
          select: {
            id: true,
            profile: {
              select: { username: true, avatar: true }
            }
          }
        },
        _count: {
          select: { likes: true, reports: true }
        }
      }
    });

    return this.formatComment(updated);
  }

  async deleteComment(commentId: string, userId: string) {
    const comment = await prisma.comment.findUnique({
      where: { id: commentId }
    });

    if (!comment) {
      throw new AppError(404, 'Comment not found');
    }

    if (comment.authorId !== userId) {
      throw new AppError(403, 'You do not have permission to delete this comment');
    }

    await prisma.comment.delete({
      where: { id: commentId }
    });
  }

  private formatComment(comment: any) {
    return {
      id: comment.id,
      content: comment.content,
      author: comment.author ? {
        id: comment.author.id,
        username: comment.author.profile?.username
      } : null,
      postId: comment.postId,
      likeCount: comment._count?.likes || 0,
      reportCount: comment._count?.reports || 0,
      createdAt: comment.createdAt,
      updatedAt: comment.updatedAt
    };
  }
}

export const commentService = new CommentService();
