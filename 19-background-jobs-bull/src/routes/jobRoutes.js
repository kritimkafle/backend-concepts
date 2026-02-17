const express = require('express');
const router = express.Router();
const { emailQueue, imageQueue, notificationQueue, scheduledQueue } = require('../queues');

/**
 * POST /api/jobs/email
 * Queue an email job
 */
router.post('/email', async (req, res) => {
  try {
    const { to, subject, body, delay } = req.body;
    
    if (!to || !subject) {
      return res.status(400).json({
        success: false,
        error: 'Missing required fields: to, subject',
      });
    }
    
    const job = await emailQueue.add(
      { to, subject, body },
      { delay: delay || 0 }
    );
    
    res.status(202).json({
      success: true,
      message: 'Email job queued',
      jobId: job.id,
      queueName: 'email',
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message,
    });
  }
});

/**
 * POST /api/jobs/process-image
 * Queue an image processing job
 */
router.post('/process-image', async (req, res) => {
  try {
    const { imageUrl, operations } = req.body;
    
    if (!imageUrl) {
      return res.status(400).json({
        success: false,
        error: 'Missing required field: imageUrl',
      });
    }
    
    const job = await imageQueue.add({
      imageUrl,
      operations: operations || ['resize', 'optimize', 'watermark'],
    });
    
    res.status(202).json({
      success: true,
      message: 'Image processing job queued',
      jobId: job.id,
      queueName: 'image-processing',
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message,
    });
  }
});

/**
 * POST /api/jobs/notification
 * Queue a notification job
 */
router.post('/notification', async (req, res) => {
  try {
    const { userId, title, message } = req.body;
    
    const job = await notificationQueue.add({ userId, title, message });
    
    res.status(202).json({
      success: true,
      message: 'Notification job queued',
      jobId: job.id,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message,
    });
  }
});

/**
 * POST /api/jobs/scheduled
 * Schedule a task
 */
router.post('/scheduled', async (req, res) => {
  try {
    const { taskType, runAt, repeat } = req.body;
    
    const options = {};
    
    if (runAt) {
      options.delay = new Date(runAt).getTime() - Date.now();
    }
    
    if (repeat) {
      options.repeat = { cron: repeat }; // e.g., '0 0 * * *' for daily
    }
    
    const job = await scheduledQueue.add({ taskType }, options);
    
    res.status(202).json({
      success: true,
      message: 'Scheduled task created',
      jobId: job.id,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message,
    });
  }
});

/**
 * GET /api/jobs/:queue/:id
 * Get job status
 */
router.get('/:queue/:id', async (req, res) => {
  try {
    const { queue, id } = req.params;
    
    const queues = {
      email: emailQueue,
      'image-processing': imageQueue,
      notifications: notificationQueue,
      'scheduled-tasks': scheduledQueue,
    };
    
    const selectedQueue = queues[queue];
    
    if (!selectedQueue) {
      return res.status(404).json({
        success: false,
        error: 'Queue not found',
        availableQueues: Object.keys(queues),
      });
    }
    
    const job = await selectedQueue.getJob(id);
    
    if (!job) {
      return res.status(404).json({
        success: false,
        error: 'Job not found',
      });
    }
    
    const state = await job.getState();
    const progress = job.progress();
    
    res.json({
      success: true,
      job: {
        id: job.id,
        data: job.data,
        state,
        progress,
        attemptsMade: job.attemptsMade,
        processedOn: job.processedOn,
        finishedOn: job.finishedOn,
        failedReason: job.failedReason,
        returnvalue: job.returnvalue,
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message,
    });
  }
});

/**
 * GET /api/jobs/queue/:name/stats
 * Get queue statistics
 */
router.get('/queue/:name/stats', async (req, res) => {
  try {
    const { name } = req.params;
    
    const queues = {
      email: emailQueue,
      'image-processing': imageQueue,
      notifications: notificationQueue,
      'scheduled-tasks': scheduledQueue,
    };
    
    const queue = queues[name];
    
    if (!queue) {
      return res.status(404).json({
        success: false,
        error: 'Queue not found',
      });
    }
    
    const [waiting, active, completed, failed, delayed] = await Promise.all([
      queue.getWaitingCount(),
      queue.getActiveCount(),
      queue.getCompletedCount(),
      queue.getFailedCount(),
      queue.getDelayedCount(),
    ]);
    
    res.json({
      success: true,
      queue: name,
      stats: {
        waiting,
        active,
        completed,
        failed,
        delayed,
        total: waiting + active + completed + failed + delayed,
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message,
    });
  }
});

module.exports = router;
