import { Router } from 'express';
import { likeService } from '../services/like';
import { authMiddleware } from '../middleware/auth';
import { AuthRequest } from '../types/express';
import { AppError } from '../middleware/errorHandler';

const router = Router();

router.post('/posts/:postId', authMiddleware, async (req: AuthRequest, res, next) => {
  try {
    if (!req.userId) {
      throw new AppError(401, 'Unauthorized');
    }
    const result = await likeService.togglePostLike(req.params.postId, req.userId);
    res.json({
      success: true,
      data: result,
      message: result.liked ? 'Post liked' : 'Post unliked'
    });
  } catch (error) {
    next(error);
  }
});

router.post('/comments/:commentId', authMiddleware, async (req: AuthRequest, res, next) => {
  try {
    if (!req.userId) {
      throw new AppError(401, 'Unauthorized');
    }
    const result = await likeService.toggleCommentLike(req.params.commentId, req.userId);
    res.json({
      success: true,
      data: result,
      message: result.liked ? 'Comment liked' : 'Comment unliked'
    });
  } catch (error) {
    next(error);
  }
});

router.get('/posts/:postId/likes', async (req: AuthRequest, res, next) => {
  try {
    const pagination = {
      page: Number(req.query.page) || 1,
      limit: Number(req.query.limit) || 10
    };
    const result = await likeService.getPostLikes(req.params.postId, pagination);
    res.json({
      success: true,
      data: result
    });
  } catch (error) {
    next(error);
  }
});

router.get('/comments/:commentId/likes', async (req: AuthRequest, res, next) => {
  try {
    const pagination = {
      page: Number(req.query.page) || 1,
      limit: Number(req.query.limit) || 10
    };
    const result = await likeService.getCommentLikes(req.params.commentId, pagination);
    res.json({
      success: true,
      data: result
    });
  } catch (error) {
    next(error);
  }
});

router.get('/posts/:postId/check', authMiddleware, async (req: AuthRequest, res, next) => {
  try {
    if (!req.userId) {
      throw new AppError(401, 'Unauthorized');
    }
    const result = await likeService.checkUserLikedPost(req.params.postId, req.userId);
    res.json({
      success: true,
      data: result
    });
  } catch (error) {
    next(error);
  }
});

router.get('/comments/:commentId/check', authMiddleware, async (req: AuthRequest, res, next) => {
  try {
    if (!req.userId) {
      throw new AppError(401, 'Unauthorized');
    }
    const result = await likeService.checkUserLikedComment(req.params.commentId, req.userId);
    res.json({
      success: true,
      data: result
    });
  } catch (error) {
    next(error);
  }
});

export default router;
