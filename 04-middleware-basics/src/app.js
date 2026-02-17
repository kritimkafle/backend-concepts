/**
 * Express Application with Custom Middleware
 */

const express = require('express');
const { 
  requestLogger, 
  requestTimer,
  addRequestId 
} = require('./middleware/logging');
const { apiKeyAuth } = require('./middleware/auth');
const { validateBody } = require('./middleware/validation');
const { errorHandler, notFoundHandler } = require('./middleware/errorHandler');

const app = express();

// ===========================================
// GLOBAL MIDDLEWARE (Applied to all routes)
// ===========================================

// Parse JSON bodies
app.use(express.json());

// Add unique request ID
app.use(addRequestId);

// Log all requests
app.use(requestLogger);

// Track request timing
app.use(requestTimer);

// ===========================================
// ROUTES
// ===========================================

// Home route
app.get('/', (req, res) => {
  res.json({
    message: 'Middleware Basics Demo',
    requestId: req.id,
  });
});

// Public route - no authentication needed
app.get('/api/public', (req, res) => {
  res.json({
    message: 'This is a public endpoint',
    requestId: req.id,
  });
});

// Protected route - requires API key
app.get('/api/protected', apiKeyAuth, (req, res) => {
  res.json({
    message: 'You have access to protected data!',
    requestId: req.id,
  });
});

// Route with body validation middleware
app.post('/api/data', 
  validateBody(['name', 'email']), 
  (req, res) => {
    res.json({
      message: 'Data received successfully',
      data: req.body,
      requestId: req.id,
    });
  }
);

// Route that throws an error (to test error handling)
app.get('/api/error', (req, res, next) => {
  const error = new Error('This is a test error');
  error.statusCode = 400;
  next(error);
});

// ===========================================
// ERROR HANDLING MIDDLEWARE (Must be last!)
// ===========================================

app.use(notFoundHandler);
app.use(errorHandler);

module.exports = app;
