import { AuthService } from '../services/auth';
import { hashPassword, verifyPassword, generateToken, verifyToken } from '../lib/auth';
import { AppError } from '../middleware/errorHandler';
import prisma from '../lib/db';

jest.mock('../lib/db');
jest.mock('../lib/auth');

describe('AuthService', () => {
  let authService: AuthService;

  beforeEach(() => {
    jest.clearAllMocks();
    authService = new AuthService();
  });

  describe('signup', () => {
    it('should create a new user with profile', async () => {
      const input = {
        email: 'test@example.com',
        password: 'password123',
        username: 'testuser'
      };

      const mockUser = {
        id: 'user-1',
        email: input.email,
        password: 'hashed-password',
        profile: {
          id: 'profile-1',
          userId: 'user-1',
          username: input.username,
          bio: null,
          avatar: null
        }
      };

      (prisma.user.findUnique as jest.Mock).mockResolvedValue(null);
      (prisma.profile.findUnique as jest.Mock).mockResolvedValue(null);
      (hashPassword as jest.Mock).mockResolvedValue('hashed-password');
      (prisma.user.create as jest.Mock).mockResolvedValue(mockUser);
      (generateToken as jest.Mock).mockReturnValue('test-token');

      const result = await authService.signup(input);

      expect(result.user.id).toBe(mockUser.id);
      expect(result.user.email).toBe(input.email);
      expect(result.token).toBe('test-token');
      expect(prisma.user.create).toHaveBeenCalled();
    });

    it('should throw error if email already exists', async () => {
      const input = {
        email: 'existing@example.com',
        password: 'password123',
        username: 'testuser'
      };

      (prisma.user.findUnique as jest.Mock).mockResolvedValue({ id: 'existing-user' });

      await expect(authService.signup(input)).rejects.toThrow(AppError);
    });

    it('should throw error if username already taken', async () => {
      const input = {
        email: 'test@example.com',
        password: 'password123',
        username: 'existinguser'
      };

      (prisma.user.findUnique as jest.Mock).mockResolvedValue(null);
      (prisma.profile.findUnique as jest.Mock).mockResolvedValue({ id: 'profile-1' });

      await expect(authService.signup(input)).rejects.toThrow(AppError);
    });
  });

  describe('login', () => {
    it('should login user successfully', async () => {
      const input = {
        email: 'test@example.com',
        password: 'password123'
      };

      const mockUser = {
        id: 'user-1',
        email: input.email,
        password: 'hashed-password',
        profile: {
          id: 'profile-1',
          username: 'testuser'
        }
      };

      (prisma.user.findUnique as jest.Mock).mockResolvedValue(mockUser);
      (verifyPassword as jest.Mock).mockResolvedValue(true);
      (generateToken as jest.Mock).mockReturnValue('test-token');

      const result = await authService.login(input);

      expect(result.user.id).toBe(mockUser.id);
      expect(result.token).toBe('test-token');
    });

    it('should throw error for non-existent user', async () => {
      const input = {
        email: 'nonexistent@example.com',
        password: 'password123'
      };

      (prisma.user.findUnique as jest.Mock).mockResolvedValue(null);

      await expect(authService.login(input)).rejects.toThrow('Invalid email or password');
    });

    it('should throw error for incorrect password', async () => {
      const input = {
        email: 'test@example.com',
        password: 'wrongpassword'
      };

      const mockUser = {
        id: 'user-1',
        email: input.email,
        password: 'hashed-password'
      };

      (prisma.user.findUnique as jest.Mock).mockResolvedValue(mockUser);
      (verifyPassword as jest.Mock).mockResolvedValue(false);

      await expect(authService.login(input)).rejects.toThrow('Invalid email or password');
    });
  });

  describe('getProfile', () => {
    it('should get user profile', async () => {
      const mockUser = {
        id: 'user-1',
        email: 'test@example.com',
        profile: {
          id: 'profile-1',
          username: 'testuser',
          bio: 'Test bio',
          avatar: null
        }
      };

      (prisma.user.findUnique as jest.Mock).mockResolvedValue(mockUser);

      const result = await authService.getProfile('user-1');

      expect(result.id).toBe(mockUser.id);
      expect(result.email).toBe(mockUser.email);
      expect(result.profile?.username).toBe('testuser');
    });

    it('should throw error if user not found', async () => {
      (prisma.user.findUnique as jest.Mock).mockResolvedValue(null);

      await expect(authService.getProfile('non-existent')).rejects.toThrow('User not found');
    });
  });

  describe('updateProfile', () => {
    it('should update user profile', async () => {
      const userId = 'user-1';
      const input = {
        username: 'newusername',
        bio: 'New bio'
      };

      const mockUser = {
        id: userId,
        email: 'test@example.com'
      };

      const mockUpdatedProfile = {
        id: 'profile-1',
        userId,
        username: input.username,
        bio: input.bio,
        avatar: null
      };

      (prisma.user.findUnique as jest.Mock).mockResolvedValue(mockUser);
      (prisma.profile.findUnique as jest.Mock).mockResolvedValue(null);
      (prisma.profile.update as jest.Mock).mockResolvedValue(mockUpdatedProfile);

      const result = await authService.updateProfile(userId, input);

      expect(result.profile?.username).toBe(input.username);
      expect(result.profile?.bio).toBe(input.bio);
    });

    it('should throw error if username is already taken', async () => {
      const userId = 'user-1';
      const input = {
        username: 'alreadytaken'
      };

      const mockUser = {
        id: userId,
        email: 'test@example.com'
      };

      (prisma.user.findUnique as jest.Mock).mockResolvedValue(mockUser);
      (prisma.profile.findUnique as jest.Mock).mockResolvedValue({
        id: 'other-profile',
        userId: 'other-user'
      });

      await expect(authService.updateProfile(userId, input)).rejects.toThrow('Username already taken');
    });
  });
});
