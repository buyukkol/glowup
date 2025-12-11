import { z } from 'zod';

export const createReportSchema = z.object({
  reason: z.string().min(5, 'Reason must be at least 5 characters').max(500, 'Reason is too long'),
  postId: z.string().uuid().optional(),
  commentId: z.string().uuid().optional()
}).refine(data => data.postId || data.commentId, {
  message: 'Either postId or commentId is required'
});

export const resolveReportSchema = z.object({
  status: z.enum(['resolved', 'rejected']),
  reason: z.string().min(1, 'Reason is required').max(500, 'Reason is too long').optional()
});

export const listReportsSchema = z.object({
  status: z.enum(['pending', 'resolved', 'rejected']).optional(),
  page: z.string().default('1').transform(Number),
  limit: z.string().default('10').transform(Number),
  sortBy: z.enum(['createdAt', 'updatedAt']).optional().default('createdAt'),
  sortOrder: z.enum(['asc', 'desc']).optional().default('desc')
});

export type CreateReportInput = z.infer<typeof createReportSchema>;
export type ResolveReportInput = z.infer<typeof resolveReportSchema>;
export type ListReportsQuery = z.infer<typeof listReportsSchema>;
