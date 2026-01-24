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
  console.log('⚠️  No .env or .env.local file found\n');
}

const mongoose = require('mongoose');

// Check if MONGODB_URI is set
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/carrent';

console.log('🔍 Checking MongoDB connection...\n');
console.log(`📡 Connection string: ${MONGODB_URI.replace(/\/\/([^:]+):([^@]+)@/, '//$1:***@')}\n`);

mongoose.connect(MONGODB_URI, {
  serverSelectionTimeoutMS: 5000,
})
  .then(() => {
    console.log('✅ MongoDB connection successful!\n');
    console.log('🚀 You can now run: npm run seed\n');
    process.exit(0);
  })
  .catch((error) => {
    console.error('❌ MongoDB connection failed!\n');
    
    if (error.name === 'MongooseServerSelectionError' || error.message.includes('ECONNREFUSED')) {
      console.error('📋 Quick Setup Options:\n');
      console.error('1️⃣  MongoDB Atlas (Recommended - Free):');
      console.error('   → Visit: https://www.mongodb.com/cloud/atlas');
      console.error('   → Create free cluster');
      console.error('   → Get connection string');
      console.error('   → Add to .env.local: MONGODB_URI=your_connection_string\n');
      
      console.error('2️⃣  Local MongoDB:');
      console.error('   → Windows: Download from mongodb.com');
      console.error('   → macOS: brew install mongodb-community');
      console.error('   → Linux: sudo apt-get install mongodb\n');
      
      console.error('3️⃣  Docker:');
      console.error('   → docker run -d -p 27017:27017 --name mongodb mongo:latest\n');
    } else {
      console.error('Error:', error.message);
    }
    
    console.error('\n📖 See MONGODB_SETUP.md for detailed instructions\n');
    process.exit(1);
  });
