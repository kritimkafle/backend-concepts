/**
 * Express Application with Comprehensive Error Handling
 */

const express = require('express');
const { AppError, NotFoundError, BadRequestError, UnauthorizedError } = require('./utils/errors');
const asyncHandler = require('./utils/asyncHandler');
const errorHandler = require('./middleware/errorHandler');

const app = express();

app.use(express.json());

// ===========================================
// ROUTES - Demonstrating Different Error Types
// ===========================================

// Success route
app.get('/api/success', (req, res) => {
  res.json({
    success: true,
    message: 'This request was successful!',
  });
});

// 404 Not Found example
app.get('/api/not-found', (req, res, next) => {
  next(new NotFoundError('The requested resource was not found'));
});

// 400 Bad Request example
app.get('/api/bad-request', (req, res, next) => {
  next(new BadRequestError('Invalid parameters provided'));
});

// 401 Unauthorized example
app.get('/api/unauthorized', (req, res, next) => {
  next(new UnauthorizedError('You must be logged in to access this resource'));
});

// 500 Server Error example
app.get('/api/server-error', (req, res, next) => {
  next(new AppError('Something went wrong on the server', 500));
});

// Async error example - demonstrates asyncHandler utility
app.get('/api/async-error', asyncHandler(async (req, res) => {
  // Simulate an async operation that fails
  await simulateAsyncOperation();
  res.json({ success: true });
}));

// Route with validation error
app.post('/api/users', asyncHandler(async (req, res) => {
  const { email, password } = req.body;
  
  if (!email) {
    throw new BadRequestError('Email is required');
  }
  
  if (!password || password.length < 8) {
    throw new BadRequestError('Password must be at least 8 characters');
  }
  
  res.status(201).json({
    success: true,
    message: 'User created successfully',
  });
}));

// Simulated async function that throws an error
async function simulateAsyncOperation() {
  return new Promise((_, reject) => {
    setTimeout(() => {
      reject(new AppError('Async operation failed', 500));
    }, 100);
  });
}

// ===========================================
// 404 HANDLER - Must be before error handler
// ===========================================
app.use((req, res, next) => {
  next(new NotFoundError(`Route ${req.method} ${req.path} not found`));
});

// ===========================================
// ERROR HANDLER - Must be last middleware
// ===========================================
app.use(errorHandler);

module.exports = app;
