/**
 * Queue Definitions
 */

const Bull = require('bull');

const redisConfig = process.env.REDIS_URL || 'redis://localhost:6379';

// Create queues
const emailQueue = new Bull('email', redisConfig, {
  defaultJobOptions: {
    removeOnComplete: 100,
    removeOnFail: 50,
    attempts: 3,
    backoff: {
      type: 'exponential',
      delay: 2000,
    },
  },
});

const imageQueue = new Bull('image-processing', redisConfig, {
  defaultJobOptions: {
    removeOnComplete: 50,
    attempts: 2,
    timeout: 60000, // 1 minute timeout
  },
});

const notificationQueue = new Bull('notifications', redisConfig, {
  defaultJobOptions: {
    removeOnComplete: 100,
    attempts: 3,
  },
});

const scheduledQueue = new Bull('scheduled-tasks', redisConfig);

module.exports = {
  emailQueue,
  imageQueue,
  notificationQueue,
  scheduledQueue,
};
