import { Router, Response } from 'express';
import { authService } from '../services/auth';
import { validateRequest } from '../middleware/validation';
import { signupSchema, loginSchema, updateProfileSchema } from '../schemas/auth';
import { authMiddleware } from '../middleware/auth';
import { AuthRequest, ApiResponse } from '../types/express';

const router = Router();

interface AuthResponse {
  user: {
    id: string;
    email: string;
    profile: any;
  };
  token: string;
}

interface UserResponse {
  id: string;
  email: string;
  profile: any;
}

router.post('/signup', validateRequest(signupSchema), async (req: AuthRequest, res: Response<ApiResponse<AuthResponse>>, next) => {
  try {
    const result = await authService.signup(req.body);
    res.status(201).json({
      success: true,
      data: result,
      message: 'User created successfully'
    });
  } catch (error) {
    next(error);
  }
});

router.post('/login', validateRequest(loginSchema), async (req: AuthRequest, res: Response<ApiResponse<AuthResponse>>, next) => {
  try {
    const result = await authService.login(req.body);
    res.json({
      success: true,
      data: result,
      message: 'Login successful'
    });
  } catch (error) {
    next(error);
  }
});

router.get('/profile', authMiddleware, async (req: AuthRequest, res: Response<ApiResponse<UserResponse>>, next) => {
  try {
    const result = await authService.getProfile(req.userId!);
    res.json({
      success: true,
      data: result
    });
  } catch (error) {
    next(error);
  }
});

router.patch('/profile', authMiddleware, validateRequest(updateProfileSchema), async (req: AuthRequest, res: Response<ApiResponse<UserResponse>>, next) => {
  try {
    const result = await authService.updateProfile(req.userId!, req.body);
    res.json({
      success: true,
      data: result,
      message: 'Profile updated successfully'
    });
  } catch (error) {
    next(error);
  }
});

export default router;
