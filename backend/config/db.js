const mongoose = require('mongoose');
const dns = require('dns');

// Configure custom DNS resolvers to resolve querySrv cluster addresses reliably
try {
  dns.setServers(['8.8.8.8', '8.8.4.4']);
} catch (err) {
  console.warn('Custom DNS resolver configuration warning:', err.message);
}

const connectDB = async () => {
  const dbUri = process.env.MONGODB_URI;
  if (!dbUri) {
    console.warn('\x1b[33m%s\x1b[0m', 'WARNING: MONGODB_URI is not defined in .env.');
    console.warn('\x1b[33m%s\x1b[0m', 'The application will operate using a local JSON file database fallback.');
    return false;
  }

  try {
    const conn = await mongoose.connect(dbUri);
    console.log(`\x1b[32mMongoDB Connected: ${conn.connection.host}\x1b[0m`);
    return true;
  } catch (error) {
    console.error(`MongoDB Connection Error: ${error.message}`);
    console.warn('\x1b[33m%s\x1b[0m', 'Database connection failed. Falling back to local JSON file storage.');
    return false;
  }
};

module.exports = connectDB;
