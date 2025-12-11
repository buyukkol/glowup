import { Router } from 'express';
import { commentService } from '../services/comment';
import { validateRequest } from '../middleware/validation';
import { createCommentSchema, updateCommentSchema } from '../schemas/comment';
import { authMiddleware } from '../middleware/auth';
import { AuthRequest } from '../types/express';
import { AppError } from '../middleware/errorHandler';

const router = Router({ mergeParams: true });

router.post('/', authMiddleware, validateRequest(createCommentSchema), async (req: AuthRequest, res, next) => {
  try {
    if (!req.userId) {
      throw new AppError(401, 'Unauthorized');
    }
    const result = await commentService.createComment(req.params.postId, req.body, req.userId);
    res.status(201).json({
      success: true,
      data: result,
      message: 'Comment created successfully'
    });
  } catch (error) {
    next(error);
  }
});

router.get('/', async (req: AuthRequest, res, next) => {
  try {
    const pagination = {
      page: Number(req.query.page) || 1,
      limit: Number(req.query.limit) || 10
    };
    const result = await commentService.listPostComments(req.params.postId, pagination);
    res.json({
      success: true,
      data: result
    });
  } catch (error) {
    next(error);
  }
});

router.get('/:commentId', async (req: AuthRequest, res, next) => {
  try {
    const result = await commentService.getComment(req.params.commentId);
    res.json({
      success: true,
      data: result
    });
  } catch (error) {
    next(error);
  }
});

router.patch('/:commentId', authMiddleware, validateRequest(updateCommentSchema), async (req: AuthRequest, res, next) => {
  try {
    if (!req.userId) {
      throw new AppError(401, 'Unauthorized');
    }
    const result = await commentService.updateComment(req.params.commentId, req.userId, req.body);
    res.json({
      success: true,
      data: result,
      message: 'Comment updated successfully'
    });
  } catch (error) {
    next(error);
  }
});

router.delete('/:commentId', authMiddleware, async (req: AuthRequest, res, next) => {
  try {
    if (!req.userId) {
      throw new AppError(401, 'Unauthorized');
    }
    await commentService.deleteComment(req.params.commentId, req.userId);
    res.json({
      success: true,
      message: 'Comment deleted successfully'
    });
  } catch (error) {
    next(error);
  }
});

export default router;
