import mongoose from 'mongoose';

const BookingSchema = new mongoose.Schema({
  // Service Details
  serviceType: {
    type: String,
    enum: ['transfer', 'chauffeur_day', 'self_drive'],
    required: true
  },
  vehicleType: {
    type: String,
    enum: ['sedan', 'v_class'],
    required: true
  },
  chauffeurType: {
    type: String,
    enum: ['chauffeur', 'self_drive'],
    default: 'chauffeur'
  },
  
  // Location Details
  pickupLocation: {
    type: String,
    required: true
  },
  dropoffLocation: {
    type: String,
    required: true
  },
  distance: {
    type: Number, // in kilometers
    default: 0
  },
  
  // Date & Time
  pickupDate: {
    type: Date,
    required: true
  },
  pickupTime: {
    type: String,
    required: true
  },
  duration: {
    type: Number, // days (for day bookings)
    default: 1
  },
  
  // Customer Info
  customerName: {
    type: String,
    required: true
  },
  customerEmail: {
    type: String,
    required: true
  },
  customerPhone: {
    type: String,
    required: true
  },
  
  // Pricing
  basePrice: {
    type: Number,
    required: true
  },
  extraMileage: {
    type: Number,
    default: 0
  },
  extraMileageCost: {
    type: Number,
    default: 0
  },
  totalPrice: {
    type: Number,
    required: true
  },
  securityDeposit: {
    type: Number,
    default: 0
  },
  
  // Payment
  paymentMethod: {
    type: String,
    default: 'EFT'
  },
  paymentStatus: {
    type: String,
    enum: ['pending', 'paid', 'confirmed', 'cancelled'],
    default: 'pending'
  },
  paymentReference: String,
  paymentProof: String, // URL to proof of payment document
  
  // Status
  status: {
    type: String,
    enum: ['pending', 'confirmed', 'in_progress', 'completed', 'cancelled'],
    default: 'pending'
  },
  
  // Admin
  adminNotes: String,
  confirmedAt: Date,
  cancelledAt: Date,
  
  // Timestamps
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

BookingSchema.index({ customerEmail: 1, createdAt: -1 });
BookingSchema.index({ status: 1 });
BookingSchema.index({ pickupDate: 1 });
BookingSchema.index({ paymentStatus: 1 });

// Update the updatedAt field before saving
BookingSchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  next();
});

export default mongoose.models.Booking || mongoose.model('Booking', BookingSchema);
