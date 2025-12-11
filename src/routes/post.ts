import { Router } from 'express';
import { postService } from '../services/post';
import { validateRequest, validateQuery } from '../middleware/validation';
import { createPostSchema, updatePostSchema, paginationSchema, searchPostSchema } from '../schemas/post';
import { authMiddleware } from '../middleware/auth';
import { AuthRequest } from '../types/express';
import { AppError } from '../middleware/errorHandler';

const router = Router();

router.post('/', validateRequest(createPostSchema), async (req: AuthRequest, res, next) => {
  try {
    const result = await postService.createPost(req.body, req.userId);
    res.status(201).json({
      success: true,
      data: result,
      message: 'Post created successfully'
    });
  } catch (error) {
    next(error);
  }
});

router.get('/search', validateQuery(searchPostSchema), async (req: AuthRequest, res, next) => {
  try {
    const query = {
      q: req.query.q as string | undefined,
      categoryId: req.query.categoryId as string | undefined,
      userId: req.query.userId as string | undefined,
      page: Number(req.query.page) || 1,
      limit: Number(req.query.limit) || 10,
      sortBy: (req.query.sortBy as any) || 'createdAt',
      sortOrder: (req.query.sortOrder as any) || 'desc'
    };
    const result = await postService.searchPosts(query);
    res.json({
      success: true,
      data: result
    });
  } catch (error) {
    next(error);
  }
});

router.get('/:postId', async (req: AuthRequest, res, next) => {
  try {
    const result = await postService.getPost(req.params.postId);
    res.json({
      success: true,
      data: result
    });
  } catch (error) {
    next(error);
  }
});

router.get('/', validateQuery(paginationSchema), async (req: AuthRequest, res, next) => {
  try {
    const pagination = {
      page: Number(req.query.page) || 1,
      limit: Number(req.query.limit) || 10,
      categoryId: req.query.categoryId as string | undefined
    };

    const filters = pagination.categoryId ? { categoryId: pagination.categoryId } : undefined;

    const result = await postService.listPosts(pagination, filters);
    res.json({
      success: true,
      data: result
    });
  } catch (error) {
    next(error);
  }
});

router.get('/user/:userId', validateQuery(paginationSchema), async (req: AuthRequest, res, next) => {
  try {
    const pagination = {
      page: Number(req.query.page) || 1,
      limit: Number(req.query.limit) || 10,
      categoryId: ''
    };

    const result = await postService.getUserPosts(req.params.userId, pagination);
    res.json({
      success: true,
      data: result
    });
  } catch (error) {
    next(error);
  }
});

router.patch('/:postId', authMiddleware, validateRequest(updatePostSchema), async (req: AuthRequest, res, next) => {
  try {
    if (!req.userId) {
      throw new AppError(401, 'Unauthorized');
    }
    const result = await postService.updatePost(req.params.postId, req.userId, req.body);
    res.json({
      success: true,
      data: result,
      message: 'Post updated successfully'
    });
  } catch (error) {
    next(error);
  }
});

router.delete('/:postId', authMiddleware, async (req: AuthRequest, res, next) => {
  try {
    if (!req.userId) {
      throw new AppError(401, 'Unauthorized');
    }
    await postService.deletePost(req.params.postId, req.userId);
    res.json({
      success: true,
      message: 'Post deleted successfully'
    });
  } catch (error) {
    next(error);
  }
});

export default router;
