import prisma from '../lib/db';
import { hashPassword, verifyPassword, generateToken } from '../lib/auth';
import { AppError } from '../middleware/errorHandler';
import { SignupInput, LoginInput, UpdateProfileInput } from '../schemas/auth';

export class AuthService {
  async signup(input: SignupInput) {
    const existingUser = await prisma.user.findUnique({
      where: { email: input.email }
    });

    if (existingUser) {
      throw new AppError(409, 'Email already registered');
    }

    const existingProfile = await prisma.profile.findUnique({
      where: { username: input.username }
    });

    if (existingProfile) {
      throw new AppError(409, 'Username already taken');
    }

    const hashedPassword = await hashPassword(input.password);

    const user = await prisma.user.create({
      data: {
        email: input.email,
        password: hashedPassword,
        profile: {
          create: {
            username: input.username
          }
        }
      },
      include: {
        profile: true
      }
    });

    const token = generateToken({
      userId: user.id,
      email: user.email
    });

    return {
      user: {
        id: user.id,
        email: user.email,
        role: user.role,
        profile: user.profile
      },
      token
    };
  }

  async login(input: LoginInput) {
    const user = await prisma.user.findUnique({
      where: { email: input.email },
      include: { profile: true }
    });

    if (!user) {
      throw new AppError(401, 'Invalid email or password');
    }

    const isValidPassword = await verifyPassword(input.password, user.password);

    if (!isValidPassword) {
      throw new AppError(401, 'Invalid email or password');
    }

    const token = generateToken({
      userId: user.id,
      email: user.email
    });

    return {
      user: {
        id: user.id,
        email: user.email,
        role: user.role,
        profile: user.profile
      },
      token
    };
  }

  async getProfile(userId: string) {
    const user = await prisma.user.findUnique({
      where: { id: userId },
      include: { profile: true }
    });

    if (!user) {
      throw new AppError(404, 'User not found');
    }

    return {
      id: user.id,
      email: user.email,
      role: user.role,
      profile: user.profile
    };
  }

  async updateProfile(userId: string, input: UpdateProfileInput) {
    const user = await prisma.user.findUnique({
      where: { id: userId }
    });

    if (!user) {
      throw new AppError(404, 'User not found');
    }

    if (input.username) {
      const existingProfile = await prisma.profile.findUnique({
        where: { username: input.username }
      });

      if (existingProfile && existingProfile.userId !== userId) {
        throw new AppError(409, 'Username already taken');
      }
    }

    const profile = await prisma.profile.update({
      where: { userId },
      data: input
    });

    return {
      id: user.id,
      email: user.email,
      role: user.role,
      profile
    };
  }
}

export const authService = new AuthService();
