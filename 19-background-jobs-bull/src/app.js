const express = require('express');
const jobRoutes = require('./routes/jobRoutes');

const app = express();

app.use(express.json());

app.get('/', (req, res) => {
  res.json({
    message: 'Bull Queue Demo API',
    features: [
      'Background job processing',
      'Job scheduling',
      'Retry with backoff',
      'Job progress tracking',
    ],
    queues: ['email', 'image-processing', 'notifications', 'scheduled-tasks'],
    endpoints: {
      'Queue email': 'POST /api/jobs/email',
      'Queue image': 'POST /api/jobs/process-image',
      'Queue notification': 'POST /api/jobs/notification',
      'Schedule task': 'POST /api/jobs/scheduled',
      'Get job status': 'GET /api/jobs/:queue/:id',
      'Get queue stats': 'GET /api/jobs/queue/:name/stats',
    },
  });
});

app.use('/api/jobs', jobRoutes);

// Error handler
app.use((err, req, res, next) => {
  console.error('Error:', err);
  res.status(err.statusCode || 500).json({
    success: false,
    error: err.message || 'Internal Server Error',
  });
});

module.exports = app;
