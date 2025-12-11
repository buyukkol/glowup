import { Response, NextFunction } from 'express';
import { verifyToken } from '../lib/auth';
import { AppError } from './errorHandler';
import { AuthRequest } from '../types/express';
import prisma from '../lib/db';

export const authMiddleware = async (req: AuthRequest, _res: Response, next: NextFunction) => {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    throw new AppError(401, 'Missing or invalid authorization header');
  }

  const token = authHeader.slice(7);

  try {
    const payload = verifyToken(token);
    req.userId = payload.userId;
    req.email = payload.email;

    const user = await prisma.user.findUnique({
      where: { id: payload.userId }
    });

    if (user) {
      req.user = {
        id: user.id,
        email: user.email,
        role: user.role
      };
    }

    next();
  } catch (error) {
    throw new AppError(401, 'Invalid or expired token');
  }
};
