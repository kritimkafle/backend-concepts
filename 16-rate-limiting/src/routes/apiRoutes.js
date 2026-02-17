const express = require('express');
const router = express.Router();
const { apiLimiter, uploadLimiter, createCustomLimiter } = require('../middleware/rateLimiters');

// Apply general API limiter to all routes
router.use(apiLimiter);

/**
 * GET /api/data
 * Standard rate limited endpoint
 */
router.get('/data', (req, res) => {
  res.json({
    success: true,
    data: {
      items: [
        { id: 1, name: 'Item 1' },
        { id: 2, name: 'Item 2' },
        { id: 3, name: 'Item 3' },
      ],
    },
    rateLimit: {
      remaining: res.getHeader('RateLimit-Remaining'),
      limit: res.getHeader('RateLimit-Limit'),
      reset: res.getHeader('RateLimit-Reset'),
    },
  });
});

/**
 * POST /api/upload
 * File upload with stricter limit
 */
router.post('/upload', uploadLimiter, (req, res) => {
  res.json({
    success: true,
    message: 'File uploaded successfully',
  });
});

/**
 * GET /api/search
 * Search with custom rate limit
 */
const searchLimiter = createCustomLimiter({
  windowMs: 60 * 1000, // 1 minute
  max: 30, // 30 searches per minute
  errorMessage: 'Search rate limit exceeded',
  message: 'Please wait before searching again.',
});

router.get('/search', searchLimiter, (req, res) => {
  const { q } = req.query;
  
  res.json({
    success: true,
    query: q,
    results: [
      { id: 1, title: 'Result 1' },
      { id: 2, title: 'Result 2' },
    ],
  });
});

/**
 * POST /api/expensive-operation
 * Very limited expensive operation
 */
const expensiveOpLimiter = createCustomLimiter({
  windowMs: 60 * 60 * 1000, // 1 hour
  max: 5, // Only 5 per hour
  errorMessage: 'Operation limit reached',
  message: 'This operation is limited. Please try again later.',
});

router.post('/expensive-operation', expensiveOpLimiter, (req, res) => {
  res.json({
    success: true,
    message: 'Expensive operation completed',
  });
});

module.exports = router;
