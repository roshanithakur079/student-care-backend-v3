const { createClient } = require('redis');

const redisClient = createClient({
  url: process.env.REDIS_URL || 'redis://localhost:6379'
});

redisClient.on('error', (err) => {
  // Silent error suppression
});

const connectRedis = async () => {
  try {
    if (!redisClient.isOpen) {
      await redisClient.connect();
      console.log('Redis Client Connected Successfully');
    }
  } catch (error) {
    console.log('Redis Connection Skipped (Running without local Redis server)');
  }
};

module.exports = { redisClient, connectRedis };