import prisma from '../lib/db';
import { AppError } from '../middleware/errorHandler';
import { CreatePostInput, UpdatePostInput, PaginationInput } from '../schemas/post';

export class PostService {
  async createPost(input: CreatePostInput, userId?: string) {
    const post = await prisma.post.create({
      data: {
        title: input.title,
        content: input.content,
        anonymous: input.anonymous,
        authorId: !input.anonymous ? userId : null,
        categories: {
          connect: input.categories?.map(id => ({ id })) || []
        }
      },
      include: {
        author: {
          select: {
            id: true,
            email: false,
            profile: {
              select: {
                username: true,
                avatar: true
              }
            }
          }
        },
        categories: true
      }
    });

    return this.formatPost(post);
  }

  async getPost(postId: string) {
    const post = await prisma.post.findUnique({
      where: { id: postId },
      include: {
        author: {
          select: {
            id: true,
            email: false,
            profile: {
              select: {
                username: true,
                avatar: true
              }
            }
          }
        },
        categories: true
      }
    });

    if (!post) {
      throw new AppError(404, 'Post not found');
    }

    return this.formatPost(post);
  }

  async listPosts(pagination: PaginationInput, filters?: { categoryId?: string }) {
    const skip = (pagination.page - 1) * pagination.limit;

    const where: any = {};
    if (filters?.categoryId) {
      where.categories = {
        some: {
          id: filters.categoryId
        }
      };
    }

    const [posts, total] = await Promise.all([
      prisma.post.findMany({
        where,
        include: {
          author: {
            select: {
              id: true,
              email: false,
              profile: {
                select: {
                  username: true,
                  avatar: true
                }
              }
            }
          },
          categories: true
        },
        orderBy: { createdAt: 'desc' },
        skip,
        take: pagination.limit
      }),
      prisma.post.count({ where })
    ]);

    return {
      posts: posts.map(post => this.formatPost(post)),
      pagination: {
        page: pagination.page,
        limit: pagination.limit,
        total,
        pages: Math.ceil(total / pagination.limit)
      }
    };
  }

  async getUserPosts(userId: string, pagination: PaginationInput) {
    const skip = (pagination.page - 1) * pagination.limit;

    const [posts, total] = await Promise.all([
      prisma.post.findMany({
        where: { authorId: userId },
        include: {
          author: {
            select: {
              id: true,
              email: false,
              profile: {
                select: {
                  username: true,
                  avatar: true
                }
              }
            }
          },
          categories: true
        },
        orderBy: { createdAt: 'desc' },
        skip,
        take: pagination.limit
      }),
      prisma.post.count({ where: { authorId: userId } })
    ]);

    return {
      posts: posts.map(post => this.formatPost(post)),
      pagination: {
        page: pagination.page,
        limit: pagination.limit,
        total,
        pages: Math.ceil(total / pagination.limit)
      }
    };
  }

  async updatePost(postId: string, userId: string, input: UpdatePostInput) {
    const post = await prisma.post.findUnique({
      where: { id: postId }
    });

    if (!post) {
      throw new AppError(404, 'Post not found');
    }

    if (post.authorId !== userId) {
      throw new AppError(403, 'You do not have permission to update this post');
    }

    const updatedPost = await prisma.post.update({
      where: { id: postId },
      data: {
        ...(input.title && { title: input.title }),
        ...(input.content && { content: input.content }),
        ...(input.categories && {
          categories: {
            set: input.categories.map(id => ({ id }))
          }
        })
      },
      include: {
        author: {
          select: {
            id: true,
            email: false,
            profile: {
              select: {
                username: true,
                avatar: true
              }
            }
          }
        },
        categories: true
      }
    });

    return this.formatPost(updatedPost);
  }

  async deletePost(postId: string, userId: string) {
    const post = await prisma.post.findUnique({
      where: { id: postId }
    });

    if (!post) {
      throw new AppError(404, 'Post not found');
    }

    if (post.authorId !== userId) {
      throw new AppError(403, 'You do not have permission to delete this post');
    }

    await prisma.post.delete({
      where: { id: postId }
    });
  }

  private formatPost(post: any) {
    return {
      id: post.id,
      title: post.title,
      content: post.content,
      anonymous: post.anonymous,
      author: post.anonymous ? null : post.author,
      categories: post.categories,
      createdAt: post.createdAt,
      updatedAt: post.updatedAt
    };
  }
}

export const postService = new PostService();
