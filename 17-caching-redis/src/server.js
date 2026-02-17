require('dotenv').config();
const app = require('./app');
const redis = require('./config/redis');

const PORT = process.env.PORT || 3000;

const startServer = async () => {
  try {
    // Test Redis connection
    await redis.ping();
    console.log('✅ Redis connected');
    
    app.listen(PORT, () => {
      console.log(`🚀 Redis Cache API running on http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error('❌ Failed to connect to Redis:', error.message);
    console.log('📌 Make sure Redis is running (e.g., docker run -d -p 6379:6379 redis:alpine)');
    process.exit(1);
  }
};

startServer();
