import handler from '../bookings/index';

// Mock the Booking model
jest.mock('@/models/Booking', () => ({
  create: jest.fn(),
  find: jest.fn(),
  countDocuments: jest.fn(),
  findById: jest.fn(),
}));

jest.mock('@/lib/mongodb', () => ({
  __esModule: true,
  default: jest.fn(() => Promise.resolve({})),
}));

jest.mock('jsonwebtoken', () => ({
  verify: jest.fn(),
  sign: jest.fn(),
}));

describe('/api/bookings', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('POST /api/bookings', () => {
    it('should create a booking successfully', async () => {
      const mockBooking = {
        _id: '507f1f77bcf86cd799439011',
        serviceType: 'transfer',
        vehicleType: 'sedan',
        pickupLocation: 'OR Tambo International',
        dropoffLocation: 'Sandton',
        pickupDate: new Date('2024-12-25'),
        pickupTime: '10:00',
        customerName: 'John Doe',
        customerEmail: 'john@example.com',
        customerPhone: '+27123456789',
        totalPrice: 5000,
        status: 'pending',
        paymentReference: 'ACME-123456',
        save: jest.fn(),
      };

      const Booking = require('@/models/Booking');
      Booking.create.mockResolvedValue(mockBooking);

      const req = {
        method: 'POST',
        body: {
          serviceType: 'transfer',
          vehicleType: 'sedan',
          pickupLocation: 'OR Tambo International',
          dropoffLocation: 'Sandton',
          pickupDate: '2024-12-25',
          pickupTime: '10:00',
          customerName: 'John Doe',
          customerEmail: 'john@example.com',
          customerPhone: '+27123456789',
          totalPrice: 5000,
        },
      };

      const res = {
        status: jest.fn().mockReturnThis(),
        json: jest.fn(),
      };

      await handler(req, res);

      expect(res.status).toHaveBeenCalledWith(201);
      expect(res.json).toHaveBeenCalledWith({
        success: true,
        booking: expect.objectContaining({
          _id: mockBooking._id,
          serviceType: 'transfer',
          totalPrice: 5000,
        }),
      });
    });

    it('should return 400 for missing required fields', async () => {
      const req = {
        method: 'POST',
        body: {
          serviceType: 'transfer',
          // Missing required fields
        },
      };

      const res = {
        status: jest.fn().mockReturnThis(),
        json: jest.fn(),
      };

      await handler(req, res);

      expect(res.status).toHaveBeenCalledWith(400);
      expect(res.json).toHaveBeenCalledWith({
        error: 'Missing required fields',
      });
    });

    it('should return 400 for missing customer information', async () => {
      const req = {
        method: 'POST',
        body: {
          serviceType: 'transfer',
          vehicleType: 'sedan',
          pickupLocation: 'OR Tambo',
          dropoffLocation: 'Sandton',
          pickupDate: '2024-12-25',
          pickupTime: '10:00',
          // Missing customer info
        },
      };

      const res = {
        status: jest.fn().mockReturnThis(),
        json: jest.fn(),
      };

      await handler(req, res);

      expect(res.status).toHaveBeenCalledWith(400);
      expect(res.json).toHaveBeenCalledWith({
        error: 'Customer information is required',
      });
    });
  });

  describe('GET /api/bookings', () => {
    it('should return bookings with pagination for admin', async () => {
      const mockBookings = [
        {
          _id: '507f1f77bcf86cd799439011',
          customerName: 'John Doe',
          customerEmail: 'john@example.com',
          totalPrice: 5000,
          status: 'pending',
        },
      ];

      const mockToken = 'valid-admin-token';
      const jwt = require('jsonwebtoken');
      const Booking = require('@/models/Booking');
      jwt.verify.mockReturnValue({ role: 'admin', id: 'admin-id' });

      Booking.find.mockReturnValue({
        sort: jest.fn().mockReturnValue({
          skip: jest.fn().mockReturnValue({
            limit: jest.fn().mockReturnValue({
              select: jest.fn().mockResolvedValue(mockBookings),
            }),
          }),
        }),
      });

      Booking.countDocuments.mockResolvedValue(1);

      const req = {
        method: 'GET',
        query: { page: '1', limit: '20' },
        headers: {
          authorization: `Bearer ${mockToken}`,
        },
      };

      const res = {
        status: jest.fn().mockReturnThis(),
        json: jest.fn(),
      };

      await handler(req, res);

      expect(res.status).toHaveBeenCalledWith(200);
      expect(res.json).toHaveBeenCalledWith({
        success: true,
        bookings: mockBookings,
        pagination: expect.objectContaining({
          page: 1,
          pages: 1,
          total: 1,
        }),
      });
    });

    it('should filter bookings by status', async () => {
      const mockBookings = [
        {
          _id: '507f1f77bcf86cd799439011',
          customerName: 'John Doe',
          status: 'pending',
        },
      ];

      const mockToken = 'valid-admin-token';
      const jwt = require('jsonwebtoken');
      const Booking = require('@/models/Booking');
      jwt.verify.mockReturnValue({ role: 'admin', id: 'admin-id' });

      Booking.find.mockReturnValue({
        sort: jest.fn().mockReturnValue({
          skip: jest.fn().mockReturnValue({
            limit: jest.fn().mockReturnValue({
              select: jest.fn().mockResolvedValue(mockBookings),
            }),
          }),
        }),
      });

      Booking.countDocuments.mockResolvedValue(1);

      const req = {
        method: 'GET',
        query: { page: '1', limit: '20', status: 'pending' },
        headers: {
          authorization: `Bearer ${mockToken}`,
        },
      };

      const res = {
        status: jest.fn().mockReturnThis(),
        json: jest.fn(),
      };

      await handler(req, res);

      expect(Booking.find).toHaveBeenCalledWith({ status: 'pending' });
      expect(res.status).toHaveBeenCalledWith(200);
    });

    it('should return 405 for unsupported method', async () => {
      const req = {
        method: 'DELETE',
      };

      const res = {
        status: jest.fn().mockReturnThis(),
        json: jest.fn(),
        setHeader: jest.fn(),
      };

      await handler(req, res);

      expect(res.setHeader).toHaveBeenCalledWith('Allow', ['GET', 'POST']);
      expect(res.status).toHaveBeenCalledWith(405);
    });
  });
});
