import connectDB from '@/lib/mongodb';
import Booking from '@/models/Booking';

export default async function handler(req, res) {
  await connectDB();

  if (req.method === 'POST') {
    return createBooking(req, res);
  } else if (req.method === 'GET') {
    return getBookings(req, res);
  } else {
    res.setHeader('Allow', ['GET', 'POST']);
    return res.status(405).json({ error: `Method ${req.method} not allowed` });
  }
}

async function createBooking(req, res) {
  try {
    const {
      serviceType,
      vehicleType,
      chauffeurType,
      pickupLocation,
      dropoffLocation,
      distance,
      pickupDate,
      pickupTime,
      duration,
      customerName,
      customerEmail,
      customerPhone,
      basePrice,
      extraMileage,
      extraMileageCost,
      totalPrice,
      securityDeposit
    } = req.body;

    // Validation
    if (!serviceType || !vehicleType || !pickupLocation || !dropoffLocation) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    if (!customerName || !customerEmail || !customerPhone) {
      return res.status(400).json({ error: 'Customer information is required' });
    }

    if (!pickupDate || !pickupTime) {
      return res.status(400).json({ error: 'Pickup date and time are required' });
    }

    // Generate payment reference
    const paymentReference = `ACME-${Date.now().toString().slice(-6)}`;

    // Create booking
    const booking = await Booking.create({
      serviceType,
      vehicleType,
      chauffeurType: chauffeurType || (serviceType === 'self_drive' ? 'self_drive' : 'chauffeur'),
      pickupLocation,
      dropoffLocation,
      distance: distance || 0,
      pickupDate: new Date(pickupDate),
      pickupTime,
      duration: duration || 1,
      customerName,
      customerEmail,
      customerPhone,
      basePrice: basePrice || totalPrice,
      extraMileage: extraMileage || 0,
      extraMileageCost: extraMileageCost || 0,
      totalPrice,
      securityDeposit: securityDeposit || (serviceType === 'self_drive' ? 25000 : 0),
      paymentReference,
      status: 'pending',
      paymentStatus: 'pending'
    });

    return res.status(201).json({
      success: true,
      booking: {
        _id: booking._id,
        serviceType: booking.serviceType,
        vehicleType: booking.vehicleType,
        pickupLocation: booking.pickupLocation,
        dropoffLocation: booking.dropoffLocation,
        pickupDate: booking.pickupDate,
        pickupTime: booking.pickupTime,
        totalPrice: booking.totalPrice,
        paymentReference: booking.paymentReference,
        status: booking.status
      }
    });
  } catch (error) {
    console.error('Booking creation error:', error);
    return res.status(500).json({ error: 'Failed to create booking', details: error.message });
  }
}

async function getBookings(req, res) {
  try {
    const { email, status, limit = 50 } = req.query;

    const query = {};
    
    if (email) {
      query.customerEmail = email;
    }
    
    if (status) {
      query.status = status;
    }

    const bookings = await Booking.find(query)
      .sort({ createdAt: -1 })
      .limit(parseInt(limit))
      .select('-adminNotes'); // Exclude admin notes from public API

    return res.status(200).json({
      success: true,
      bookings,
      count: bookings.length
    });
  } catch (error) {
    console.error('Get bookings error:', error);
    return res.status(500).json({ error: 'Failed to fetch bookings', details: error.message });
  }
}
