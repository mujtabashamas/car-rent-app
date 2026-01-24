import loginHandler from '../auth/login';
import meHandler from '../auth/me';
import logoutHandler from '../auth/logout';

// Mock dependencies
jest.mock('@/models/User', () => ({
  findOne: jest.fn(),
  findById: jest.fn(),
}));

jest.mock('@/lib/mongodb', () => ({
  __esModule: true,
  default: jest.fn(() => Promise.resolve({})),
}));

jest.mock('@/lib/auth', () => ({
  signToken: jest.fn((payload) => `token-${payload.id}`),
  verifyToken: jest.fn(),
  getTokenFromRequest: jest.fn(),
  setTokenCookie: jest.fn((res) => {
    res.setHeader('Set-Cookie', 'token=mock-token');
  }),
  clearTokenCookie: jest.fn((res) => {
    res.setHeader('Set-Cookie', 'token=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0');
  }),
}));

describe('/api/auth', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('POST /api/auth/login', () => {
    it('should login successfully with valid credentials', async () => {
      const mockUser = {
        _id: '507f1f77bcf86cd799439011',
        email: 'admin@example.com',
        name: 'Admin User',
        role: 'admin',
        comparePassword: jest.fn().mockResolvedValue(true),
        save: jest.fn().mockResolvedValue(true),
      };

      const User = require('@/models/User');
      User.findOne.mockResolvedValue(mockUser);

      const req = {
        method: 'POST',
        body: {
          email: 'admin@example.com',
          password: 'REDACTED',
        },
      };

      const res = {
        status: jest.fn().mockReturnThis(),
        json: jest.fn(),
        setHeader: jest.fn(),
      };

      await loginHandler(req, res);

      expect(User.findOne).toHaveBeenCalledWith({ email: 'admin@example.com' });
      expect(mockUser.comparePassword).toHaveBeenCalledWith('REDACTED');
      expect(res.status).toHaveBeenCalledWith(200);
      expect(res.json).toHaveBeenCalledWith({
        message: 'Login successful',
        user: expect.objectContaining({
          email: 'admin@example.com',
          role: 'admin',
        }),
        token: expect.any(String),
      });
    });

    it('should return 400 for missing email or password', async () => {
      const req = {
        method: 'POST',
        body: {
          email: 'admin@example.com',
          // Missing password
        },
      };

      const res = {
        status: jest.fn().mockReturnThis(),
        json: jest.fn(),
      };

      await loginHandler(req, res);

      expect(res.status).toHaveBeenCalledWith(400);
      expect(res.json).toHaveBeenCalledWith({
        error: 'Email and password are required',
      });
    });

    it('should return 401 for invalid credentials', async () => {
      const mockUser = {
        comparePassword: jest.fn().mockResolvedValue(false),
      };

      const User = require('@/models/User');
      User.findOne.mockResolvedValue(mockUser);

      const req = {
        method: 'POST',
        body: {
          email: 'admin@example.com',
          password: 'REDACTED',
        },
      };

      const res = {
        status: jest.fn().mockReturnThis(),
        json: jest.fn(),
      };

      await loginHandler(req, res);

      expect(res.status).toHaveBeenCalledWith(401);
      expect(res.json).toHaveBeenCalledWith({
        error: 'Invalid email or password',
      });
    });

    it('should return 401 for non-existent user', async () => {
      const User = require('@/models/User');
      User.findOne.mockResolvedValue(null);

      const req = {
        method: 'POST',
        body: {
          email: 'nonexistent@example.com',
          password: 'REDACTED',
        },
      };

      const res = {
        status: jest.fn().mockReturnThis(),
        json: jest.fn(),
      };

      await loginHandler(req, res);

      expect(res.status).toHaveBeenCalledWith(401);
      expect(res.json).toHaveBeenCalledWith({
        error: 'Invalid email or password',
      });
    });

    it('should return 405 for unsupported method', async () => {
      const req = {
        method: 'GET',
      };

      const res = {
        status: jest.fn().mockReturnThis(),
        json: jest.fn(),
        setHeader: jest.fn(),
      };

      await loginHandler(req, res);

      expect(res.setHeader).toHaveBeenCalledWith('Allow', ['POST']);
      expect(res.status).toHaveBeenCalledWith(405);
    });
  });

  describe('GET /api/auth/me', () => {
    it('should return user info for valid token', async () => {
      const mockUser = {
        _id: '507f1f77bcf86cd799439011',
        email: 'admin@example.com',
        name: 'Admin User',
        role: 'admin',
      };

      const User = require('@/models/User');
      User.findById.mockReturnValue({
        select: jest.fn().mockReturnValue({
          lean: jest.fn().mockResolvedValue(mockUser),
        }),
      });

      // Mock auth functions
      const authLib = require('@/lib/auth');
      authLib.verifyToken.mockReturnValue({
        id: '507f1f77bcf86cd799439011',
        email: 'admin@example.com',
        role: 'admin',
      });
      authLib.getTokenFromRequest.mockReturnValue('valid-token');

      const req = {
        method: 'GET',
        headers: {
          authorization: 'Bearer valid-token',
        },
      };

      const res = {
        status: jest.fn().mockReturnThis(),
        json: jest.fn(),
      };

      await meHandler(req, res);

      expect(res.status).toHaveBeenCalledWith(200);
      expect(res.json).toHaveBeenCalledWith({
        user: mockUser,
      });
    });

    it('should return 401 for missing token', async () => {
      const authLib = require('@/lib/auth');
      authLib.getTokenFromRequest.mockReturnValue(null);

      const req = {
        method: 'GET',
        headers: {},
      };

      const res = {
        status: jest.fn().mockReturnThis(),
        json: jest.fn(),
      };

      await meHandler(req, res);

      expect(res.status).toHaveBeenCalledWith(401);
      expect(res.json).toHaveBeenCalledWith({
        error: 'Not authenticated',
      });
    });

    it('should return 401 for invalid token', async () => {
      const authLib = require('@/lib/auth');
      authLib.getTokenFromRequest.mockReturnValue('invalid-token');
      authLib.verifyToken.mockReturnValue(null);

      const req = {
        method: 'GET',
        headers: {
          authorization: 'Bearer invalid-token',
        },
      };

      const res = {
        status: jest.fn().mockReturnThis(),
        json: jest.fn(),
      };

      await meHandler(req, res);

      expect(res.status).toHaveBeenCalledWith(401);
      expect(res.json).toHaveBeenCalledWith({
        error: 'Invalid token',
      });
    });
  });

  describe('POST /api/auth/logout', () => {
    it('should logout successfully', async () => {
      const req = {
        method: 'POST',
      };

      const res = {
        status: jest.fn().mockReturnThis(),
        json: jest.fn(),
        setHeader: jest.fn(),
      };

      await logoutHandler(req, res);

      expect(res.setHeader).toHaveBeenCalledWith(
        'Set-Cookie',
        expect.stringContaining('token=')
      );
      expect(res.status).toHaveBeenCalledWith(200);
      expect(res.json).toHaveBeenCalledWith({
        message: 'Logout successful',
      });
    });

    it('should return 405 for unsupported method', async () => {
      const req = {
        method: 'GET',
      };

      const res = {
        status: jest.fn().mockReturnThis(),
        json: jest.fn(),
        setHeader: jest.fn(),
      };

      await logoutHandler(req, res);

      expect(res.setHeader).toHaveBeenCalledWith('Allow', ['POST']);
      expect(res.status).toHaveBeenCalledWith(405);
    });
  });
});
