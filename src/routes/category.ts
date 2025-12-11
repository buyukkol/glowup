import { Router } from 'express';
import prisma from '../lib/db';

const router = Router();

router.get('/', async (req, res, next) => {
  try {
    const categories = await prisma.category.findMany({
      orderBy: { name: 'asc' }
    });
    res.json({
      success: true,
      data: categories
    });
  } catch (error) {
    next(error);
  }
});

router.get('/:categoryId', async (req, res, next) => {
  try {
    const category = await prisma.category.findUnique({
      where: { id: req.params.categoryId },
      include: {
        posts: {
          select: {
            id: true,
            title: true,
            createdAt: true
          }
        }
      }
    });

    if (!category) {
      return res.status(404).json({
        success: false,
        error: 'Category not found'
      });
    }

    res.json({
      success: true,
      data: category
    });
  } catch (error) {
    next(error);
  }
});

export default router;
