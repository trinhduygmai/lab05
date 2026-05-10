const mongoose = require('mongoose');

async function connectDB() {
  const mongoUrl = process.env.MONGO_URL;

  if (!mongoUrl) {
    throw new Error('MONGO_URL is not defined in environment variables (.env)');
  }

  // Log để kiểm tra URI có được load không (không in password)
  console.log('MONGO_URL loaded:', mongoUrl.includes('mongodb+srv://') ? 'yes (mongodb+srv)' : 'no');

  await mongoose.connect(mongoUrl, {
    maxPoolSize: 10,
  });

  console.log('MongoDB Connected');
}

module.exports = { connectDB };

