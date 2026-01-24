import handler from '../bookings/[id]';

// Mock dependencies
jest.mock('@/models/Booking', () => ({
  findById: jest.fn(),
}));

jest.mock('@/lib/mongodb', () => ({
  __esModule: true,
  default: jest.fn(() => Promise.resolve({})),
}));

jest.mock('jsonwebtoken', () => ({
  verify: jest.fn(),
}));

describe('/api/bookings/[id]', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('GET /api/bookings/[id]', () => {
    it('should return booking for admin', async () => {
      const mockBooking = {
        _id: '507f1f77bcf86cd799439011',
        customerName: 'John Doe',
        customerEmail: 'john@example.com',
        totalPrice: 5000,
        status: 'pending',
        toObject: jest.fn().mockReturnThis(),
      };

      const Booking = require('@/models/Booking');
      const jwt = require('jsonwebtoken');
      Booking.findById.mockResolvedValue(mockBooking);
      jwt.verify.mockReturnValue({ role: 'admin', id: 'admin-id' });

      const req = {
        method: 'GET',
        query: { id: '507f1f77bcf86cd799439011' },
        headers: {
          authorization: 'Bearer valid-token',
        },
      };

      const res = {
        status: jest.fn().mockReturnThis(),
        json: jest.fn(),
      };

      await handler(req, res);

      expect(Booking.findById).toHaveBeenCalledWith('507f1f77bcf86cd799439011');
      expect(res.status).toHaveBeenCalledWith(200);
      expect(res.json).toHaveBeenCalledWith({
        success: true,
        booking: mockBooking,
      });
    });

    it('should return 404 if booking not found', async () => {
      const Booking = require('@/models/Booking');
      const jwt = require('jsonwebtoken');
      Booking.findById.mockResolvedValue(null);
      jwt.verify.mockReturnValue({ role: 'admin' });

      const req = {
        method: 'GET',
        query: { id: '507f1f77bcf86cd799439011' },
        headers: {
          authorization: 'Bearer valid-token',
        },
      };

      const res = {
        status: jest.fn().mockReturnThis(),
        json: jest.fn(),
      };

      await handler(req, res);

      expect(res.status).toHaveBeenCalledWith(404);
      expect(res.json).toHaveBeenCalledWith({
        error: 'Booking not found',
      });
    });
  });

  describe('PUT /api/bookings/[id]', () => {
    it('should update booking status successfully', async () => {
      const mockBooking = {
        _id: '507f1f77bcf86cd799439011',
        status: 'pending',
        save: jest.fn().mockResolvedValue(true),
      };

      const Booking = require('@/models/Booking');
      const jwt = require('jsonwebtoken');
      Booking.findById.mockResolvedValue(mockBooking);
      jwt.verify.mockReturnValue({ role: 'admin', id: 'admin-id' });

      const req = {
        method: 'PUT',
        query: { id: '507f1f77bcf86cd799439011' },
        headers: {
          authorization: 'Bearer valid-token',
        },
        body: {
          status: 'confirmed',
        },
      };

      const res = {
        status: jest.fn().mockReturnThis(),
        json: jest.fn(),
      };

      await handler(req, res);

      expect(mockBooking.status).toBe('confirmed');
      expect(mockBooking.confirmedAt).toBeInstanceOf(Date);
      expect(mockBooking.save).toHaveBeenCalled();
      expect(res.status).toHaveBeenCalledWith(200);
    });

    it('should update booking details successfully', async () => {
      const mockBooking = {
        _id: '507f1f77bcf86cd799439011',
        customerName: 'John Doe',
        customerEmail: 'john@example.com',
        pickupLocation: 'OR Tambo',
        totalPrice: 5000,
        save: jest.fn().mockResolvedValue(true),
      };

      const Booking = require('@/models/Booking');
      const jwt = require('jsonwebtoken');
      Booking.findById.mockResolvedValue(mockBooking);
      jwt.verify.mockReturnValue({ role: 'admin', id: 'admin-id' });

      const req = {
        method: 'PUT',
        query: { id: '507f1f77bcf86cd799439011' },
        headers: {
          authorization: 'Bearer valid-token',
        },
        body: {
          customerName: 'Jane Doe',
          pickupLocation: 'Lanseria Airport',
          totalPrice: 6000,
        },
      };

      const res = {
        status: jest.fn().mockReturnThis(),
        json: jest.fn(),
      };

      await handler(req, res);

      expect(mockBooking.customerName).toBe('Jane Doe');
      expect(mockBooking.pickupLocation).toBe('Lanseria Airport');
      expect(mockBooking.totalPrice).toBe(6000);
      expect(mockBooking.save).toHaveBeenCalled();
      expect(res.status).toHaveBeenCalledWith(200);
    });

    it('should return 401 for missing token', async () => {
      const req = {
        method: 'PUT',
        query: { id: '507f1f77bcf86cd799439011' },
        headers: {},
        body: {
          status: 'confirmed',
        },
      };

      const res = {
        status: jest.fn().mockReturnThis(),
        json: jest.fn(),
      };

      await handler(req, res);

      expect(res.status).toHaveBeenCalledWith(401);
      expect(res.json).toHaveBeenCalledWith({
        error: 'Unauthorized',
      });
    });

    it('should return 403 for non-admin user', async () => {
      const jwt = require('jsonwebtoken');
      jwt.verify.mockReturnValue({ role: 'user', id: 'user-id' });

      const req = {
        method: 'PUT',
        query: { id: '507f1f77bcf86cd799439011' },
        headers: {
          authorization: 'Bearer user-token',
        },
        body: {
          status: 'confirmed',
        },
      };

      const res = {
        status: jest.fn().mockReturnThis(),
        json: jest.fn(),
      };

      await handler(req, res);

      expect(res.status).toHaveBeenCalledWith(403);
      expect(res.json).toHaveBeenCalledWith({
        error: 'Admin access required',
      });
    });

    it('should return 404 if booking not found', async () => {
      const Booking = require('@/models/Booking');
      const jwt = require('jsonwebtoken');
      Booking.findById.mockResolvedValue(null);
      jwt.verify.mockReturnValue({ role: 'admin', id: 'admin-id' });

      const req = {
        method: 'PUT',
        query: { id: '507f1f77bcf86cd799439011' },
        headers: {
          authorization: 'Bearer valid-token',
        },
        body: {
          status: 'confirmed',
        },
      };

      const res = {
        status: jest.fn().mockReturnThis(),
        json: jest.fn(),
      };

      await handler(req, res);

      expect(res.status).toHaveBeenCalledWith(404);
      expect(res.json).toHaveBeenCalledWith({
        error: 'Booking not found',
      });
    });

    it('should return 405 for unsupported method', async () => {
      const req = {
        method: 'DELETE',
        query: { id: '507f1f77bcf86cd799439011' },
      };

      const res = {
        status: jest.fn().mockReturnThis(),
        json: jest.fn(),
        setHeader: jest.fn(),
      };

      await handler(req, res);

      expect(res.setHeader).toHaveBeenCalledWith('Allow', ['GET', 'PUT']);
      expect(res.status).toHaveBeenCalledWith(405);
    });
  });
});
