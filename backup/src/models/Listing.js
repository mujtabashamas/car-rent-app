import mongoose from 'mongoose';

const ListingSchema = new mongoose.Schema({
  // Step 1: Description
  make: {
    type: String,
    required: true,
    enum: ['Ferrari', 'Lamborghini', 'Porsche', 'McLaren', 'Bentley', 'Rolls-Royce', 'Aston Martin', 'Mercedes-Benz', 'BMW', 'Audi', 'Tesla', 'Maserati', 'Jaguar', 'Range Rover', 'Other']
  },
  model: {
    type: String,
    required: true
  },
  variant: String,
  year: {
    type: Number,
    required: true
  },
  address: {
    suburb: String,
    city: String,
    state: String,
    country: { type: String, default: 'USA' }
  },
  registration: String,
  transmission: {
    type: String,
    enum: ['Automatic', 'Manual', 'Semi-Automatic'],
    default: 'Automatic'
  },
  fuelType: {
    type: String,
    enum: ['Petrol', 'Diesel', 'Electric', 'Hybrid', 'Plug-in Hybrid'],
    default: 'Petrol'
  },
  seats: {
    type: Number,
    default: 4
  },
  doors: {
    type: Number,
    default: 4
  },
  features: [{
    type: String,
    enum: ['GPS Navigation', 'Bluetooth', 'Leather Seats', 'Sunroof', 'Heated Seats', 'Backup Camera', 'Apple CarPlay', 'Android Auto', 'Premium Sound System', 'Cruise Control', 'Parking Sensors', 'Keyless Entry', 'Push Start', 'Climate Control', 'Convertible', 'All-Wheel Drive', 'Sport Mode', 'Launch Control']
  }],
  rentalType: {
    type: String,
    enum: ['Daily', 'Weekly', 'Monthly', 'Flexible'],
    default: 'Daily'
  },
  description: String,
  instantBooking: {
    type: Boolean,
    default: false
  },

  // Step 2: Pricing
  pricePerDay: {
    type: Number,
    required: true
  },
  discounts: {
    twoDays: { type: Number, default: 5 },
    threeDays: { type: Number, default: 10 },
    fourDays: { type: Number, default: 12 },
    fiveDays: { type: Number, default: 15 },
    sixDays: { type: Number, default: 18 },
    weekly: { type: Number, default: 20 }
  },
  securityDeposit: {
    type: Number,
    default: 500
  },

  // Step 3: Gallery
  images: [{
    url: String,
    isPrimary: { type: Boolean, default: false }
  }],

  // Step 4: Insurance
  insurance: {
    provider: String,
    policyNumber: String,
    expiryDate: Date,
    confirmed: { type: Boolean, default: false }
  },

  // Owner Info
  owner: {
    name: String,
    email: String,
    phone: String,
    avatar: String,
    memberSince: Date,
    responseRate: { type: Number, default: 95 },
    responseTime: { type: String, default: 'Within an hour' }
  },

  // Status & Metadata
  status: {
    type: String,
    enum: ['draft', 'pending', 'approved', 'rejected', 'inactive'],
    default: 'draft'
  },
  rejectionReason: String,
  featured: {
    type: Boolean,
    default: false
  },
  views: {
    type: Number,
    default: 0
  },
  bookings: {
    type: Number,
    default: 0
  },
  rating: {
    average: { type: Number, default: 0 },
    count: { type: Number, default: 0 }
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  },
  approvedAt: Date
});

// Index for search
ListingSchema.index({ make: 1, model: 1, status: 1 });
ListingSchema.index({ 'address.city': 1 });
ListingSchema.index({ pricePerDay: 1 });
ListingSchema.index({ featured: 1, status: 1 });

export default mongoose.models.Listing || mongoose.model('Listing', ListingSchema);
