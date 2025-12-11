import { Response, NextFunction } from 'express';
import { verifyToken } from '../lib/auth';
import { AppError } from './errorHandler';
import { AuthRequest } from '../types/express';

export const authMiddleware = (req: AuthRequest, _res: Response, next: NextFunction) => {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    throw new AppError(401, 'Missing or invalid authorization header');
  }

  const token = authHeader.slice(7);

  try {
    const payload = verifyToken(token);
    req.userId = payload.userId;
    req.email = payload.email;
    next();
  } catch (error) {
    throw new AppError(401, 'Invalid or expired token');
  }
};
