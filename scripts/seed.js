// Load environment variables from .env, .env.local, etc.
const dotenv = require('dotenv');
const fs = require('fs');
const path = require('path');

// Try to load .env.local first, then .env
const envLocalPath = path.join(process.cwd(), '.env.local');
const envPath = path.join(process.cwd(), '.env');

if (fs.existsSync(envLocalPath)) {
  dotenv.config({ path: envLocalPath });
  console.log('📄 Loaded .env.local\n');
} else if (fs.existsSync(envPath)) {
  dotenv.config({ path: envPath });
  console.log('📄 Loaded .env\n');
} else {
  console.log('⚠️  No .env or .env.local file found, using defaults\n');
}

const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

// MongoDB connection
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/Acmeconcierge';

// Schemas (inline for seed script)
const UserSchema = new mongoose.Schema({
  email: { type: String, required: true, unique: true, lowercase: true },
  password: { type: String, required: true },
  name: { type: String, required: true },
  role: { type: String, enum: ['user', 'admin'], default: 'user' },
  avatar: String,
  createdAt: { type: Date, default: Date.now },
  lastLogin: Date
});

const BookingSchema = new mongoose.Schema({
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
  pickupLocation: { type: String, required: true },
  dropoffLocation: { type: String, required: true },
  distance: { type: Number, default: 0 },
  pickupDate: { type: Date, required: true },
  pickupTime: { type: String, required: true },
  duration: { type: Number, default: 1 },
  customerName: { type: String, required: true },
  customerEmail: { type: String, required: true },
  customerPhone: { type: String, required: true },
  basePrice: { type: Number, required: true },
  extraMileage: { type: Number, default: 0 },
  extraMileageCost: { type: Number, default: 0 },
  totalPrice: { type: Number, required: true },
  securityDeposit: { type: Number, default: 0 },
  paymentMethod: { type: String, default: 'EFT' },
  paymentStatus: {
    type: String,
    enum: ['pending', 'paid', 'confirmed', 'cancelled'],
    default: 'pending'
  },
  paymentReference: String,
  paymentProof: String,
  status: {
    type: String,
    enum: ['pending', 'confirmed', 'in_progress', 'completed', 'cancelled'],
    default: 'pending'
  },
  adminNotes: String,
  confirmedAt: Date,
  cancelledAt: Date,
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
});

const User = mongoose.model('User', UserSchema);
const Booking = mongoose.model('Booking', BookingSchema);

// Sample bookings based on Acme Concierge requirements
const sampleBookings = [
  {
    serviceType: 'transfer',
    vehicleType: 'sedan',
    chauffeurType: 'chauffeur',
    pickupLocation: 'OR Tambo International (JNB)',
    dropoffLocation: 'Sandton City, Johannesburg',
    distance: 45,
    pickupDate: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000), // 2 days from now
    pickupTime: '14:30',
    duration: 1,
    customerName: 'John Smith',
    customerEmail: 'john.smith@example.com',
    customerPhone: '+27 82 123 4567',
    basePrice: 1150, // 45km × R25.5 (average of R23-R28)
    extraMileage: 0,
    extraMileageCost: 0,
    totalPrice: 1150,
    securityDeposit: 0,
    paymentMethod: 'EFT',
    paymentStatus: 'pending',
    paymentReference: 'ACME-123456',
    status: 'pending'
  },
  {
    serviceType: 'transfer',
    vehicleType: 'v_class',
    chauffeurType: 'chauffeur',
    pickupLocation: 'Lanseria International (HLA)',
    dropoffLocation: 'Kruger National Park, Mpumalanga',
    distance: 420,
    pickupDate: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000), // 5 days from now
    pickupTime: '08:00',
    duration: 1,
    customerName: 'Sarah Johnson',
    customerEmail: 'sarah.j@example.com',
    customerPhone: '+27 83 234 5678',
    basePrice: 10700, // Distance-based for transfer
    extraMileage: 0,
    extraMileageCost: 0,
    totalPrice: 10700,
    securityDeposit: 0,
    paymentMethod: 'EFT',
    paymentStatus: 'paid',
    paymentReference: 'ACME-234567',
    status: 'confirmed',
    confirmedAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000)
  },
  {
    serviceType: 'chauffeur_day',
    vehicleType: 'v_class',
    chauffeurType: 'chauffeur',
    pickupLocation: 'Wonderboom Airport (PRY)',
    dropoffLocation: 'Various locations - Day trip',
    distance: 180,
    pickupDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // 7 days from now
    pickupTime: '09:00',
    duration: 1,
    customerName: 'Michael Chen',
    customerEmail: 'michael.chen@example.com',
    customerPhone: '+27 84 345 6789',
    basePrice: 9500, // 1 day rate
    extraMileage: 0, // Within 200km included
    extraMileageCost: 0,
    totalPrice: 9500,
    securityDeposit: 0,
    paymentMethod: 'EFT',
    paymentStatus: 'pending',
    paymentReference: 'ACME-345678',
    status: 'pending'
  },
  {
    serviceType: 'chauffeur_day',
    vehicleType: 'v_class',
    chauffeurType: 'chauffeur',
    pickupLocation: 'Corporate Office, Sandton',
    dropoffLocation: 'Various locations - Roadshow',
    distance: 450,
    pickupDate: new Date(Date.now() + 10 * 24 * 60 * 60 * 1000), // 10 days from now
    pickupTime: '07:00',
    duration: 2,
    customerName: 'Executive Delegation',
    customerEmail: 'user@example.com',
    customerPhone: '+27 11 456 7890',
    basePrice: 17000, // R8,500/day × 2
    extraMileage: 50, // 450km - (200km × 2) = 50km extra
    extraMileageCost: 1400, // 50km × R28
    totalPrice: 18400, // 17000 + 1400
    securityDeposit: 0,
    paymentMethod: 'EFT',
    paymentStatus: 'paid',
    paymentReference: 'ACME-456789',
    status: 'confirmed',
    confirmedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000)
  },
  {
    serviceType: 'chauffeur_day',
    vehicleType: 'v_class',
    chauffeurType: 'chauffeur',
    pickupLocation: 'Luxury Lodge, Limpopo',
    dropoffLocation: 'Various game reserves',
    distance: 680,
    pickupDate: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000), // 14 days from now
    pickupTime: '06:00',
    duration: 3,
    customerName: 'VIP Group',
    customerEmail: 'user@example.com',
    customerPhone: '+27 82 567 8901',
    basePrice: 22500, // R7,500/day × 3 (3+ days rate)
    extraMileage: 80, // 680km - (200km × 3) = 80km extra
    extraMileageCost: 2240, // 80km × R28
    totalPrice: 24740, // 22500 + 2240
    securityDeposit: 0,
    paymentMethod: 'EFT',
    paymentStatus: 'pending',
    paymentReference: 'ACME-567890',
    status: 'pending'
  },
  {
    serviceType: 'self_drive',
    vehicleType: 'v_class',
    chauffeurType: 'self_drive',
    pickupLocation: 'Acme Concierge Office, Johannesburg',
    dropoffLocation: 'Same location',
    distance: 250,
    pickupDate: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000), // 3 days from now
    pickupTime: '10:00',
    duration: 1,
    customerName: 'David Williams',
    customerEmail: 'david.w@example.com',
    customerPhone: '+27 83 678 9012',
    basePrice: 9500, // 1 day rate
    extraMileage: 50, // 250km - 200km = 50km extra
    extraMileageCost: 1400, // 50km × R28
    totalPrice: 10900, // 9500 + 1400
    securityDeposit: 25000, // Required for self-drive
    paymentMethod: 'EFT',
    paymentStatus: 'pending',
    paymentReference: 'ACME-678901',
    status: 'pending',
    adminNotes: 'Customer has valid driver\'s license. Deposit payment pending.'
  },
  {
    serviceType: 'transfer',
    vehicleType: 'sedan',
    chauffeurType: 'chauffeur',
    pickupLocation: 'OR Tambo International (JNB)',
    dropoffLocation: 'Pretoria CBD',
    distance: 55,
    pickupDate: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000), // Yesterday
    pickupTime: '16:00',
    duration: 1,
    customerName: 'Completed Booking',
    customerEmail: 'completed@example.com',
    customerPhone: '+27 82 789 0123',
    basePrice: 1400, // 55km × R25.5
    extraMileage: 0,
    extraMileageCost: 0,
    totalPrice: 1400,
    securityDeposit: 0,
    paymentMethod: 'EFT',
    paymentStatus: 'paid',
    paymentReference: 'ACME-789012',
    status: 'completed',
    confirmedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000)
  }
];

async function seed() {
  try {
    console.log('🌱 Starting Acme Concierge database seed...\n');
    console.log(`📡 Connecting to MongoDB...`);
    console.log(`   URI: ${MONGODB_URI.replace(/\/\/([^:]+):([^@]+)@/, '//$1:***@')}\n`);
    
    await mongoose.connect(MONGODB_URI, {
      serverSelectionTimeoutMS: 5000,
    });
    console.log('✅ Connected to MongoDB\n');

    // Clear existing data
    await User.deleteMany({});
    await Booking.deleteMany({});
    console.log('🗑️  Cleared existing data\n');

    // Create admin user (using environment variables with defaults)
    const adminEmail = process.env.ADMIN_EMAIL || 'admin@example.com';
    const adminPassword = process.env.ADMIN_PASSWORD || 'REDACTED';
    const adminName = process.env.ADMIN_NAME || 'Acme Concierge Admin';
    
    const hashedPassword = await bcrypt.hash(adminPassword, 12);
    const admin = await User.create({
      email: adminEmail,
      password: hashedPassword,
      name: adminName,
      role: 'admin'
    });
    console.log('👤 Created admin user:');
    console.log(`   Email: ${adminEmail}`);
    console.log(`   Password: ${adminPassword}`);
    console.log(`   Name: ${adminName}\n`);

    // Create bookings
    const createdBookings = await Booking.insertMany(sampleBookings);
    console.log(`📋 Created ${createdBookings.length} sample bookings\n`);

    // Summary by status
    const pendingBookings = createdBookings.filter(b => b.status === 'pending');
    const confirmedBookings = createdBookings.filter(b => b.status === 'confirmed');
    const completedBookings = createdBookings.filter(b => b.status === 'completed');
    
    // Summary by service type
    const transfers = createdBookings.filter(b => b.serviceType === 'transfer');
    const chauffeurDays = createdBookings.filter(b => b.serviceType === 'chauffeur_day');
    const selfDrives = createdBookings.filter(b => b.serviceType === 'self_drive');

    console.log('✨ Database seeded successfully!\n');
    console.log('-----------------------------------');
    console.log('📊 Summary:');
    console.log(`   - 1 Admin user`);
    console.log(`   - ${createdBookings.length} Bookings`);
    console.log(`     • ${transfers.length} Airport Transfers`);
    console.log(`     • ${chauffeurDays.length} Chauffeur by Day`);
    console.log(`     • ${selfDrives.length} Self-Drive`);
    console.log(`   - Status Breakdown:`);
    console.log(`     • ${pendingBookings.length} Pending`);
    console.log(`     • ${confirmedBookings.length} Confirmed`);
    console.log(`     • ${completedBookings.length} Completed`);
    console.log('-----------------------------------\n');
    console.log('🔐 Admin Credentials:');
    console.log(`   Email: ${adminEmail}`);
    console.log(`   Password: ${adminPassword}`);
    console.log('   Login URL: /admin/login\n');
    console.log('📖 Testing Page:');
    console.log('   URL: /testing\n');
    console.log('💡 Note: Admin credentials can be set via environment variables:');
    console.log('   ADMIN_EMAIL, ADMIN_PASSWORD, ADMIN_NAME\n');

    process.exit(0);
  } catch (error) {
    console.error('\n❌ Seed failed!\n');
    
    if (error.name === 'MongooseServerSelectionError' || error.message.includes('ECONNREFUSED')) {
      console.error('🔴 MongoDB Connection Error:');
      console.error('   MongoDB is not running or not accessible.\n');
      console.error('📋 Solutions:');
      console.error('   1. Use MongoDB Atlas (Cloud - Recommended)');
      console.error('      → Visit: https://www.mongodb.com/cloud/atlas');
      console.error('      → Create free account and cluster');
      console.error('      → Update MONGODB_URI in .env.local\n');
      console.error('   2. Install and start local MongoDB');
      console.error('      → Windows: Download from mongodb.com');
      console.error('      → macOS: brew install mongodb-community');
      console.error('      → Linux: sudo apt-get install mongodb\n');
      console.error('   3. Use Docker:');
      console.error('      → docker run -d -p 27017:27017 --name mongodb mongo:latest\n');
    } else if (error.message.includes('authentication')) {
      console.error('🔴 Authentication Error:');
      console.error('   Invalid MongoDB credentials.\n');
      console.error('📋 Check your .env.local file:');
      console.error('   - Verify MONGODB_URI is correct');
      console.error('   - Check username and password');
      console.error('   - Ensure IP is whitelisted (for Atlas)\n');
    } else {
      console.error('Error details:', error.message);
      console.error(error.stack);
    }
    
    process.exit(1);
  }
}

seed();
