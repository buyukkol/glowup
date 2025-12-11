import { Router } from 'express';
import { reportService } from '../services/report';
import { validateRequest, validateQuery } from '../middleware/validation';
import { createReportSchema, resolveReportSchema, listReportsSchema } from '../schemas/report';
import { authMiddleware } from '../middleware/auth';
import { AuthRequest } from '../types/express';
import { AppError } from '../middleware/errorHandler';

const router = Router();

const adminMiddleware = (req: AuthRequest, _res: any, next: any) => {
  if (!req.user || req.user.role !== 'admin') {
    throw new AppError(403, 'Admin access required');
  }
  next();
};

router.post('/', authMiddleware, validateRequest(createReportSchema), async (req: AuthRequest, res, next) => {
  try {
    if (!req.userId) {
      throw new AppError(401, 'Unauthorized');
    }
    const result = await reportService.createReport(req.body, req.userId);
    res.status(201).json({
      success: true,
      data: result,
      message: 'Report submitted successfully'
    });
  } catch (error) {
    next(error);
  }
});

router.get('/:reportId', authMiddleware, adminMiddleware, async (req: AuthRequest, res, next) => {
  try {
    const result = await reportService.getReport(req.params.reportId);
    res.json({
      success: true,
      data: result
    });
  } catch (error) {
    next(error);
  }
});

router.get('/', authMiddleware, adminMiddleware, validateQuery(listReportsSchema), async (req: AuthRequest, res, next) => {
  try {
    const query = {
      status: req.query.status as any,
      page: Number(req.query.page) || 1,
      limit: Number(req.query.limit) || 10,
      sortBy: (req.query.sortBy as any) || 'createdAt',
      sortOrder: (req.query.sortOrder as any) || 'desc'
    };
    const result = await reportService.listReports(query);
    res.json({
      success: true,
      data: result
    });
  } catch (error) {
    next(error);
  }
});

router.patch('/:reportId/resolve', authMiddleware, adminMiddleware, validateRequest(resolveReportSchema), async (req: AuthRequest, res, next) => {
  try {
    const result = await reportService.resolveReport(req.params.reportId, req.body);
    res.json({
      success: true,
      data: result,
      message: 'Report resolved successfully'
    });
  } catch (error) {
    next(error);
  }
});

router.post('/:reportId/delete-content', authMiddleware, adminMiddleware, async (req: AuthRequest, res, next) => {
  try {
    const result = await reportService.deleteContentForReport(req.params.reportId);
    res.json({
      success: true,
      data: result,
      message: 'Content deleted and report resolved'
    });
  } catch (error) {
    next(error);
  }
});

export default router;
