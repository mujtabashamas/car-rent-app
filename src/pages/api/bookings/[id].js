import connectDB from '@/lib/mongodb';
import Booking from '@/models/Booking';
import jwt from 'jsonwebtoken';

export default async function handler(req, res) {
  await connectDB();

  const { id } = req.query;

  if (req.method === 'GET') {
    return getBooking(req, res, id);
  } else if (req.method === 'PUT') {
    return updateBooking(req, res, id);
  } else {
    res.setHeader('Allow', ['GET', 'PUT']);
    return res.status(405).json({ error: `Method ${req.method} not allowed` });
  }
}

async function getBooking(req, res, id) {
  try {
    const booking = await Booking.findById(id);
    
    if (!booking) {
      return res.status(404).json({ error: 'Booking not found' });
    }

    // Check if admin or owner
    const token = req.headers.authorization?.replace('Bearer ', '');
    let isAdmin = false;
    
    if (token) {
      try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET || 'REDACTED');
        isAdmin = decoded.role === 'admin';
      } catch (err) {
        // Invalid token
      }
    }

    // Public users can only see their own bookings
    if (!isAdmin) {
      const { email } = req.query;
      if (booking.customerEmail !== email) {
        return res.status(403).json({ error: 'Unauthorized' });
      }
    }

    return res.status(200).json({
      success: true,
      booking: isAdmin ? booking : booking.toObject({ transform: (doc, ret) => {
        delete ret.adminNotes;
        return ret;
      }})
    });
  } catch (error) {
    console.error('Get booking error:', error);
    return res.status(500).json({ error: 'Failed to fetch booking', details: error.message });
  }
}

async function updateBooking(req, res, id) {
  try {
    // Check admin authentication
    const token = req.headers.authorization?.replace('Bearer ', '');
    
    if (!token) {
      return res.status(401).json({ error: 'Unauthorized' });
    }

    let decoded;
    try {
      decoded = jwt.verify(token, process.env.JWT_SECRET || 'REDACTED');
    } catch (err) {
      return res.status(401).json({ error: 'Invalid token' });
    }

    if (decoded.role !== 'admin') {
      return res.status(403).json({ error: 'Admin access required' });
    }

    const booking = await Booking.findById(id);
    
    if (!booking) {
      return res.status(404).json({ error: 'Booking not found' });
    }

    const { 
      status, 
      paymentStatus, 
      adminNotes,
      customerName,
      customerEmail,
      customerPhone,
      pickupLocation,
      dropoffLocation,
      pickupDate,
      pickupTime,
      duration,
      distance,
      totalPrice
    } = req.body;

    // Update status
    if (status) {
      booking.status = status;
      if (status === 'confirmed') {
        booking.confirmedAt = new Date();
      }
      if (status === 'cancelled') {
        booking.cancelledAt = new Date();
      }
    }

    // Update payment status
    if (paymentStatus !== undefined) {
      booking.paymentStatus = paymentStatus;
    }

    // Update admin notes
    if (adminNotes !== undefined) {
      booking.adminNotes = adminNotes;
    }

    // Update customer info
    if (customerName) booking.customerName = customerName;
    if (customerEmail) booking.customerEmail = customerEmail;
    if (customerPhone !== undefined) booking.customerPhone = customerPhone;

    // Update service details
    if (pickupLocation) booking.pickupLocation = pickupLocation;
    if (dropoffLocation !== undefined) booking.dropoffLocation = dropoffLocation;
    if (pickupDate) booking.pickupDate = new Date(pickupDate);
    if (pickupTime) booking.pickupTime = pickupTime;
    if (duration !== undefined) booking.duration = parseInt(duration);
    if (distance !== undefined) booking.distance = parseInt(distance);
    if (totalPrice !== undefined) booking.totalPrice = parseFloat(totalPrice);

    booking.updatedAt = new Date();
    await booking.save();

    return res.status(200).json({
      success: true,
      booking
    });
  } catch (error) {
    console.error('Update booking error:', error);
    return res.status(500).json({ error: 'Failed to update booking', details: error.message });
  }
}
