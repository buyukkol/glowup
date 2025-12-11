import dotenv from 'dotenv';

dotenv.config({ path: '.env.test' });

// Mock database for tests if needed
jest.mock('../lib/db', () => ({
  __esModule: true,
  default: {
    user: {
      findUnique: jest.fn(),
      create: jest.fn(),
      update: jest.fn()
    },
    profile: {
      findUnique: jest.fn(),
      update: jest.fn()
    },
    post: {
      findMany: jest.fn(),
      findUnique: jest.fn(),
      create: jest.fn(),
      update: jest.fn(),
      delete: jest.fn(),
      count: jest.fn()
    },
    category: {
      findMany: jest.fn(),
      findUnique: jest.fn()
    }
  }
}));
