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
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/carrent';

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

const ListingSchema = new mongoose.Schema({
  make: { type: String, required: true },
  model: { type: String, required: true },
  variant: String,
  year: { type: Number, required: true },
  address: {
    suburb: String,
    city: String,
    state: String,
    country: { type: String, default: 'Australia' }
  },
  registration: String,
  transmission: { type: String, default: 'Automatic' },
  fuelType: { type: String, default: 'Petrol' },
  seats: { type: Number, default: 4 },
  doors: { type: Number, default: 4 },
  features: [String],
  rentalType: { type: String, default: 'Daily' },
  description: String,
  instantBooking: { type: Boolean, default: false },
  pricePerDay: { type: Number, required: true },
  discounts: {
    twoDays: { type: Number, default: 5 },
    threeDays: { type: Number, default: 10 },
    fourDays: { type: Number, default: 12 },
    fiveDays: { type: Number, default: 15 },
    sixDays: { type: Number, default: 18 },
    weekly: { type: Number, default: 20 }
  },
  securityDeposit: { type: Number, default: 500 },
  images: [{ url: String, isPrimary: { type: Boolean, default: false } }],
  insurance: {
    provider: String,
    policyNumber: String,
    expiryDate: Date,
    confirmed: { type: Boolean, default: false }
  },
  owner: {
    name: String,
    email: String,
    phone: String,
    avatar: String,
    memberSince: Date,
    responseRate: { type: Number, default: 95 },
    responseTime: { type: String, default: 'Within an hour' }
  },
  status: { type: String, default: 'approved' },
  featured: { type: Boolean, default: false },
  views: { type: Number, default: 0 },
  bookings: { type: Number, default: 0 },
  rating: {
    average: { type: Number, default: 0 },
    count: { type: Number, default: 0 }
  },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now },
  approvedAt: Date
});

const ReviewSchema = new mongoose.Schema({
  listing: { type: mongoose.Schema.Types.ObjectId, ref: 'Listing', required: true },
  reviewerName: { type: String, required: true },
  reviewerAvatar: String,
  rating: { type: Number, required: true, min: 1, max: 5 },
  title: String,
  comment: { type: String, required: true },
  tripDate: Date,
  verified: { type: Boolean, default: false },
  helpful: { type: Number, default: 0 },
  createdAt: { type: Date, default: Date.now }
});

const User = mongoose.model('User', UserSchema);
const Listing = mongoose.model('Listing', ListingSchema);
const Review = mongoose.model('Review', ReviewSchema);

// Sample data
const sampleListings = [
  {
    make: 'Ferrari',
    model: '488 GTB',
    variant: 'Spider',
    year: 2023,
    address: { suburb: 'Manhattan', city: 'New York', state: 'NY' },
    transmission: 'Semi-Automatic',
    fuelType: 'Petrol',
    seats: 2,
    doors: 2,
    features: ['GPS Navigation', 'Leather Seats', 'Premium Sound System', 'Convertible', 'Sport Mode', 'Launch Control'],
    description: 'Experience the thrill of driving a Ferrari 488 GTB Spider. This stunning supercar features a 3.9L twin-turbo V8 engine producing 661 horsepower. Perfect for special occasions, photo shoots, or just living your dream.',
    instantBooking: true,
    pricePerDay: 1500,
    securityDeposit: 5000,
    images: [
      { url: 'https://images.unsplash.com/photo-1592198084033-aade902d1aae?w=800', isPrimary: true },
      { url: 'https://images.unsplash.com/photo-1583121274602-3e2820c69888?w=800', isPrimary: false }
    ],
    owner: { name: 'Michael Chen', email: 'michael@example.com', memberSince: new Date('2022-01-15'), responseRate: 98 },
    featured: true,
    views: 1250,
    rating: { average: 4.9, count: 23 }
  },
  {
    make: 'Lamborghini',
    model: 'Huracán',
    variant: 'EVO',
    year: 2022,
    address: { suburb: 'Beverly Hills', city: 'Los Angeles', state: 'CA' },
    transmission: 'Automatic',
    fuelType: 'Petrol',
    seats: 2,
    doors: 2,
    features: ['GPS Navigation', 'Leather Seats', 'Premium Sound System', 'All-Wheel Drive', 'Sport Mode', 'Launch Control'],
    description: 'The Lamborghini Huracán EVO is a masterpiece of Italian engineering. With its naturally aspirated V10 engine and stunning design, this is the ultimate driving experience.',
    instantBooking: true,
    pricePerDay: 1800,
    securityDeposit: 6000,
    images: [
      { url: 'https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=800', isPrimary: true },
      { url: 'https://images.unsplash.com/photo-1621135802920-133df287f89c?w=800', isPrimary: false }
    ],
    owner: { name: 'James Wilson', email: 'james@example.com', memberSince: new Date('2021-06-20'), responseRate: 95 },
    featured: true,
    views: 980,
    rating: { average: 4.8, count: 18 }
  },
  {
    make: 'Porsche',
    model: '911',
    variant: 'Turbo S',
    year: 2023,
    address: { suburb: 'South Beach', city: 'Miami', state: 'FL' },
    transmission: 'Automatic',
    fuelType: 'Petrol',
    seats: 4,
    doors: 2,
    features: ['GPS Navigation', 'Leather Seats', 'Premium Sound System', 'Sunroof', 'All-Wheel Drive', 'Sport Mode'],
    description: 'The iconic Porsche 911 Turbo S - the perfect blend of everyday usability and supercar performance. Features a 3.8L twin-turbo flat-six engine with 640 horsepower.',
    instantBooking: false,
    pricePerDay: 950,
    securityDeposit: 3000,
    images: [
      { url: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=800', isPrimary: true },
      { url: 'https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?w=800', isPrimary: false }
    ],
    owner: { name: 'Sarah Thompson', email: 'sarah@example.com', memberSince: new Date('2022-03-10'), responseRate: 97 },
    featured: true,
    views: 756,
    rating: { average: 4.7, count: 31 }
  },
  {
    make: 'McLaren',
    model: '720S',
    variant: 'Spider',
    year: 2022,
    address: { suburb: 'Scottsdale', city: 'Phoenix', state: 'AZ' },
    transmission: 'Automatic',
    fuelType: 'Petrol',
    seats: 2,
    doors: 2,
    features: ['GPS Navigation', 'Leather Seats', 'Premium Sound System', 'Convertible', 'Sport Mode', 'Launch Control'],
    description: 'Experience the McLaren 720S Spider - a breathtaking supercar with a retractable hardtop. The 4.0L twin-turbo V8 delivers 710 horsepower for an unforgettable driving experience.',
    instantBooking: true,
    pricePerDay: 2000,
    securityDeposit: 7000,
    images: [
      { url: 'https://images.unsplash.com/photo-1621135802920-133df287f89c?w=800', isPrimary: true }
    ],
    owner: { name: 'David Miller', email: 'david@example.com', memberSince: new Date('2021-11-05'), responseRate: 92 },
    featured: true,
    views: 645,
    rating: { average: 5.0, count: 12 }
  },
  {
    make: 'Bentley',
    model: 'Continental',
    variant: 'GT V8',
    year: 2023,
    address: { suburb: 'The Hamptons', city: 'New York', state: 'NY' },
    transmission: 'Automatic',
    fuelType: 'Petrol',
    seats: 4,
    doors: 2,
    features: ['GPS Navigation', 'Leather Seats', 'Premium Sound System', 'Heated Seats', 'Climate Control', 'Keyless Entry'],
    description: 'The Bentley Continental GT combines luxury and performance like no other. This grand tourer features handcrafted leather interiors and a powerful V8 engine.',
    instantBooking: false,
    pricePerDay: 850,
    securityDeposit: 3500,
    images: [
      { url: 'https://images.unsplash.com/photo-1563720360172-67b8f3dce741?w=800', isPrimary: true }
    ],
    owner: { name: 'Emma Roberts', email: 'emma@example.com', memberSince: new Date('2022-08-12'), responseRate: 99 },
    featured: true,
    views: 523,
    rating: { average: 4.6, count: 15 }
  },
  {
    make: 'Mercedes-Benz',
    model: 'AMG GT',
    variant: 'Black Series',
    year: 2023,
    address: { suburb: 'Downtown', city: 'Las Vegas', state: 'NV' },
    transmission: 'Automatic',
    fuelType: 'Petrol',
    seats: 2,
    doors: 2,
    features: ['GPS Navigation', 'Leather Seats', 'Premium Sound System', 'Sport Mode', 'Launch Control', 'Backup Camera'],
    description: 'The Mercedes-AMG GT Black Series is the most powerful AMG V8 series production vehicle ever built. A true track-focused supercar for the road.',
    instantBooking: true,
    pricePerDay: 1200,
    securityDeposit: 4000,
    images: [
      { url: 'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=800', isPrimary: true }
    ],
    owner: { name: 'Robert Taylor', email: 'robert@example.com', memberSince: new Date('2021-09-25'), responseRate: 94 },
    featured: true,
    views: 489,
    rating: { average: 4.8, count: 21 }
  },
  {
    make: 'Rolls-Royce',
    model: 'Ghost',
    variant: 'Extended',
    year: 2023,
    address: { suburb: 'Malibu', city: 'Los Angeles', state: 'CA' },
    transmission: 'Automatic',
    fuelType: 'Petrol',
    seats: 5,
    doors: 4,
    features: ['GPS Navigation', 'Leather Seats', 'Premium Sound System', 'Heated Seats', 'Climate Control', 'Starlight Headliner'],
    description: 'The Rolls-Royce Ghost Extended offers the pinnacle of luxury motoring. With its extended wheelbase and bespoke features, this is the ultimate in automotive elegance.',
    instantBooking: false,
    pricePerDay: 2500,
    securityDeposit: 10000,
    images: [
      { url: 'https://images.unsplash.com/photo-1553440569-bcc63803a83d?w=800', isPrimary: true }
    ],
    owner: { name: 'Victoria Hughes', email: 'victoria@example.com', memberSince: new Date('2020-12-01'), responseRate: 100 },
    featured: false,
    views: 890,
    rating: { average: 5.0, count: 8 }
  },
  {
    make: 'Aston Martin',
    model: 'DB11',
    variant: 'V8',
    year: 2022,
    address: { suburb: 'Brickell', city: 'Miami', state: 'FL' },
    transmission: 'Automatic',
    fuelType: 'Petrol',
    seats: 4,
    doors: 2,
    features: ['GPS Navigation', 'Leather Seats', 'Premium Sound System', 'Heated Seats', 'Sport Mode', 'Keyless Entry'],
    description: 'The Aston Martin DB11 is a stunning grand tourer that combines British elegance with exhilarating performance. A true James Bond experience.',
    instantBooking: true,
    pricePerDay: 750,
    securityDeposit: 2500,
    images: [
      { url: 'https://images.unsplash.com/photo-1542362567-b07e54358753?w=800', isPrimary: true }
    ],
    owner: { name: 'Alexander Wright', email: 'alex@example.com', memberSince: new Date('2022-05-18'), responseRate: 96 },
    featured: false,
    views: 412,
    rating: { average: 4.5, count: 14 }
  },
  {
    make: 'Tesla',
    model: 'Model S',
    variant: 'Plaid',
    year: 2023,
    address: { suburb: 'SoHo', city: 'New York', state: 'NY' },
    transmission: 'Automatic',
    fuelType: 'Electric',
    seats: 5,
    doors: 4,
    features: ['GPS Navigation', 'Leather Seats', 'Premium Sound System', 'Autopilot', 'All-Wheel Drive', 'Climate Control'],
    description: 'The Tesla Model S Plaid is the quickest accelerating production car ever made. Experience 0-100 km/h in under 2 seconds with zero emissions.',
    instantBooking: true,
    pricePerDay: 450,
    securityDeposit: 1500,
    images: [
      { url: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?w=800', isPrimary: true }
    ],
    owner: { name: 'Jennifer Lee', email: 'jennifer@example.com', memberSince: new Date('2023-01-10'), responseRate: 93 },
    featured: false,
    views: 678,
    rating: { average: 4.7, count: 42 }
  },
  {
    make: 'Range Rover',
    model: 'Sport',
    variant: 'SVR',
    year: 2023,
    address: { suburb: 'Adelaide CBD', city: 'Adelaide', state: 'SA' },
    transmission: 'Automatic',
    fuelType: 'Petrol',
    seats: 5,
    doors: 4,
    features: ['GPS Navigation', 'Leather Seats', 'Premium Sound System', 'Heated Seats', 'All-Wheel Drive', 'Panoramic Sunroof'],
    description: 'The Range Rover Sport SVR combines luxury SUV practicality with supercar performance. Perfect for road trips or making a statement in the city.',
    instantBooking: false,
    pricePerDay: 550,
    securityDeposit: 2000,
    images: [
      { url: 'https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=800', isPrimary: true }
    ],
    owner: { name: 'Chris Anderson', email: 'chris@example.com', memberSince: new Date('2022-11-22'), responseRate: 91 },
    featured: false,
    views: 534,
    rating: { average: 4.4, count: 28 }
  },
  // Pending listings for testing
  {
    make: 'BMW',
    model: 'M8',
    variant: 'Competition',
    year: 2023,
    address: { suburb: 'Paddington', city: 'Sydney', state: 'NSW' },
    transmission: 'Automatic',
    fuelType: 'Petrol',
    seats: 4,
    doors: 2,
    features: ['GPS Navigation', 'Leather Seats', 'Premium Sound System', 'Sport Mode'],
    description: 'BMW M8 Competition - the ultimate driving machine with 625 horsepower.',
    pricePerDay: 650,
    securityDeposit: 2500,
    images: [{ url: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?w=800', isPrimary: true }],
    owner: { name: 'Test User', email: 'test@example.com', memberSince: new Date() },
    status: 'pending',
    views: 0
  },
  {
    make: 'Audi',
    model: 'R8',
    variant: 'V10 Performance',
    year: 2022,
    address: { suburb: 'Richmond', city: 'Melbourne', state: 'VIC' },
    transmission: 'Automatic',
    fuelType: 'Petrol',
    seats: 2,
    doors: 2,
    features: ['GPS Navigation', 'Leather Seats', 'Premium Sound System', 'All-Wheel Drive'],
    description: 'Audi R8 V10 Performance - naturally aspirated V10 excellence.',
    pricePerDay: 900,
    securityDeposit: 3500,
    images: [{ url: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=800', isPrimary: true }],
    owner: { name: 'Another User', email: 'another@example.com', memberSince: new Date() },
    status: 'pending',
    views: 0
  }
];

const sampleReviews = [
  { reviewerName: 'John Smith', rating: 5, title: 'Incredible experience!', comment: 'Driving the Ferrari was a dream come true. The car was in perfect condition and the owner was very accommodating.', verified: true },
  { reviewerName: 'Emily Johnson', rating: 5, title: 'Worth every penny', comment: 'The Lamborghini Huracán exceeded all expectations. Smooth handover and the car performed flawlessly.', verified: true },
  { reviewerName: 'Mark Williams', rating: 4, title: 'Great car, minor issues', comment: 'Porsche 911 was fantastic to drive. Only minor issue was a slight delay in pickup, but overall excellent.', verified: true },
  { reviewerName: 'Sophie Brown', rating: 5, title: 'Perfect for our wedding', comment: 'We rented the Rolls-Royce for our wedding day. It was absolutely stunning and made our day even more special.', verified: true },
  { reviewerName: 'James Davis', rating: 4, title: 'Tesla is the future', comment: 'The Model S Plaid is insanely fast. Loved the autopilot feature for the long drive.', verified: true }
];

async function seed() {
  try {
    console.log('🌱 Starting database seed...\n');
    console.log(`📡 Connecting to MongoDB...`);
    console.log(`   URI: ${MONGODB_URI.replace(/\/\/([^:]+):([^@]+)@/, '//$1:***@')}\n`);
    
    await mongoose.connect(MONGODB_URI, {
      serverSelectionTimeoutMS: 5000,
    });
    console.log('✅ Connected to MongoDB\n');

    // Clear existing data
    await User.deleteMany({});
    await Listing.deleteMany({});
    await Review.deleteMany({});
    console.log('🗑️  Cleared existing data\n');

    // Create admin user
    const hashedPassword = await bcrypt.hash('ChangeMe123!', 12);
    const admin = await User.create({
      email: 'user@example.com',
      password: hashedPassword,
      name: 'Admin User',
      role: 'admin'
    });
    console.log('👤 Created admin user:');
    console.log('   Email: user@example.com');
    console.log('   Password: ChangeMe123!\n');

    // Create listings
    const createdListings = await Listing.insertMany(
      sampleListings.map(listing => ({
        ...listing,
        status: listing.status || 'approved',
        approvedAt: listing.status !== 'pending' ? new Date() : null
      }))
    );
    console.log(`🚗 Created ${createdListings.length} sample listings\n`);

    // Create reviews for approved listings
    const approvedListings = createdListings.filter(l => l.status === 'approved');
    const reviewsToCreate = [];
    
    for (let i = 0; i < sampleReviews.length && i < approvedListings.length; i++) {
      reviewsToCreate.push({
        ...sampleReviews[i],
        listing: approvedListings[i]._id,
        tripDate: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000)
      });
    }

    await Review.insertMany(reviewsToCreate);
    console.log(`⭐ Created ${reviewsToCreate.length} sample reviews\n`);

    console.log('✨ Database seeded successfully!\n');
    console.log('-----------------------------------');
    console.log('📊 Summary:');
    console.log(`   - 1 Admin user`);
    console.log(`   - ${createdListings.filter(l => l.status === 'approved').length} Approved listings`);
    console.log(`   - ${createdListings.filter(l => l.status === 'pending').length} Pending listings`);
    console.log(`   - ${createdListings.filter(l => l.featured).length} Featured listings`);
    console.log(`   - ${reviewsToCreate.length} Reviews`);
    console.log('-----------------------------------\n');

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
      console.error('📖 See MONGODB_SETUP.md for detailed instructions\n');
    } else if (error.message.includes('authentication')) {
      console.error('🔴 Authentication Error:');
      console.error('   Invalid MongoDB credentials.\n');
      console.error('📋 Check your .env.local file:');
      console.error('   - Verify MONGODB_URI is correct');
      console.error('   - Check username and password');
      console.error('   - Ensure IP is whitelisted (for Atlas)\n');
    } else {
      console.error('Error details:', error.message);
    }
    
    process.exit(1);
  }
}

seed();
