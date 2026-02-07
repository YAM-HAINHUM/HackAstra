const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ MongoDB Connected Successfully');
    console.log('📊 Database: HackAstra');
  } catch (error) {
    console.error('❌ MongoDB Connection Error:', error.message);
    console.log('\n⚠️  Please ensure MongoDB is running on localhost:27017');
    console.log('Server will keep running but API calls will fail until MongoDB is connected.\n');
  }
};

module.exports = connectDB;
