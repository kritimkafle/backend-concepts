const express = require('express');
const { globalLimiter, speedLimiter } = require('./middleware/rateLimiters');
const authRoutes = require('./routes/authRoutes');
const apiRoutes = require('./routes/apiRoutes');

const app = express();

// Trust proxy (for correct IP behind load balancers)
app.set('trust proxy', 1);

app.use(express.json());

// Apply global rate limiter to all requests
app.use(globalLimiter);

// Apply speed limiter (gradual slowdown) to all requests
app.use(speedLimiter);

// Root endpoint (shows rate limit info)
app.get('/', (req, res) => {
  res.json({
    message: 'Rate Limiting Demo API',
    rateLimits: {
      global: '100 requests per 15 minutes',
      login: '5 attempts per 15 minutes',
      registration: '3 per hour',
      uploads: '10 per hour',
    },
    endpoints: {
      auth: '/api/auth',
      api: '/api',
    },
    headers: {
      'RateLimit-Limit': 'Maximum requests allowed',
      'RateLimit-Remaining': 'Requests remaining',
      'RateLimit-Reset': 'Timestamp when limit resets',
    },
  });
});

// Check rate limit status
app.get('/status', (req, res) => {
  res.json({
    success: true,
    ip: req.ip,
    rateLimit: {
      remaining: res.getHeader('RateLimit-Remaining'),
      limit: res.getHeader('RateLimit-Limit'),
      reset: res.getHeader('RateLimit-Reset'),
    },
  });
});

app.use('/api/auth', authRoutes);
app.use('/api', apiRoutes);

// Error handler
app.use((err, req, res, next) => {
  console.error('Error:', err);
  res.status(err.statusCode || 500).json({
    success: false,
    error: err.message || 'Internal Server Error',
  });
});

module.exports = app;
