import prisma from '../lib/db';
import { AppError } from '../middleware/errorHandler';
import { CreateReportInput, ResolveReportInput, ListReportsQuery } from '../schemas/report';

export class ReportService {
  async createReport(input: CreateReportInput, userId: string) {
    if (!input.postId && !input.commentId) {
      throw new AppError(400, 'Either postId or commentId is required');
    }

    if (input.postId) {
      const post = await prisma.post.findUnique({
        where: { id: input.postId }
      });
      if (!post) {
        throw new AppError(404, 'Post not found');
      }
    }

    if (input.commentId) {
      const comment = await prisma.comment.findUnique({
        where: { id: input.commentId }
      });
      if (!comment) {
        throw new AppError(404, 'Comment not found');
      }
    }

    const report = await prisma.report.create({
      data: {
        reason: input.reason,
        userId,
        postId: input.postId || null,
        commentId: input.commentId || null
      },
      include: {
        user: {
          select: {
            id: true,
            profile: {
              select: { username: true }
            }
          }
        }
      }
    });

    return this.formatReport(report);
  }

  async getReport(reportId: string) {
    const report = await prisma.report.findUnique({
      where: { id: reportId },
      include: {
        user: {
          select: {
            id: true,
            profile: {
              select: { username: true }
            }
          }
        },
        post: {
          select: { id: true, title: true }
        },
        comment: {
          select: { id: true, content: true }
        }
      }
    });

    if (!report) {
      throw new AppError(404, 'Report not found');
    }

    return this.formatReport(report);
  }

  async listReports(query: ListReportsQuery) {
    const skip = (query.page - 1) * query.limit;
    const where: any = {};

    if (query.status) {
      where.status = query.status;
    }

    const [reports, total] = await Promise.all([
      prisma.report.findMany({
        where,
        skip,
        take: query.limit,
        include: {
          user: {
            select: {
              id: true,
              profile: {
                select: { username: true }
              }
            }
          },
          post: {
            select: { id: true, title: true }
          },
          comment: {
            select: { id: true, content: true }
          }
        },
        orderBy: {
          [query.sortBy]: query.sortOrder
        }
      }),
      prisma.report.count({ where })
    ]);

    return {
      reports: reports.map(r => this.formatReport(r)),
      pagination: {
        page: query.page,
        limit: query.limit,
        total,
        pages: Math.ceil(total / query.limit)
      }
    };
  }

  async resolveReport(reportId: string, input: ResolveReportInput) {
    const report = await prisma.report.findUnique({
      where: { id: reportId }
    });

    if (!report) {
      throw new AppError(404, 'Report not found');
    }

    if (report.status !== 'pending') {
      throw new AppError(400, 'Report has already been resolved');
    }

    const updated = await prisma.report.update({
      where: { id: reportId },
      data: {
        status: input.status,
        resolvedReason: input.reason || null
      },
      include: {
        user: {
          select: {
            id: true,
            profile: {
              select: { username: true }
            }
          }
        },
        post: {
          select: { id: true, title: true }
        },
        comment: {
          select: { id: true, content: true }
        }
      }
    });

    return this.formatReport(updated);
  }

  async deleteContentForReport(reportId: string) {
    const report = await prisma.report.findUnique({
      where: { id: reportId },
      include: {
        post: true,
        comment: true
      }
    });

    if (!report) {
      throw new AppError(404, 'Report not found');
    }

    if (report.postId && report.post) {
      await prisma.post.delete({
        where: { id: report.postId }
      });
    } else if (report.commentId && report.comment) {
      await prisma.comment.delete({
        where: { id: report.commentId }
      });
    }

    const updated = await prisma.report.update({
      where: { id: reportId },
      data: {
        status: 'resolved',
        resolvedReason: 'Content deleted'
      },
      include: {
        user: {
          select: {
            id: true,
            profile: {
              select: { username: true }
            }
          }
        }
      }
    });

    return this.formatReport(updated);
  }

  private formatReport(report: any) {
    return {
      id: report.id,
      reason: report.reason,
      status: report.status,
      user: {
        id: report.user.id,
        username: report.user.profile?.username
      },
      post: report.post ? {
        id: report.post.id,
        title: report.post.title
      } : null,
      comment: report.comment ? {
        id: report.comment.id,
        content: report.comment.content
      } : null,
      resolvedReason: report.resolvedReason,
      createdAt: report.createdAt,
      updatedAt: report.updatedAt
    };
  }
}

export const reportService = new ReportService();
