import { Request } from 'express';

export interface AuthRequest extends Request {
  userId?: string;
  email?: string;
  user?: {
    id: string;
    email: string;
    role: string;
  };
}

export interface ApiResponse<T = unknown> {
  success: boolean;
  data?: T;
  message?: string;
  error?: string;
}
