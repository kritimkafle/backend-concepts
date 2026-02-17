const express = require('express');
const morganMiddleware = require('./middleware/httpLogger');
const logger = require('./utils/logger');

const app = express();

app.use(express.json());
app.use(morganMiddleware);

// Home route
app.get('/', (req, res) => {
  logger.info('Home page accessed', { ip: req.ip });
  res.json({ message: 'Logging Demo' });
});

// Health check (skipped in logs)
app.get('/health', (req, res) => {
  res.json({ status: 'healthy' });
});

// Test different log levels
app.get('/api/test', (req, res) => {
  logger.debug('Debug message - detailed information');
  logger.info('Info message - general information');
  logger.warn('Warning message - something to watch');
  
  res.json({
    message: 'Check your console/logs for different log levels',
  });
});

// Test error logging
app.post('/api/error', (req, res) => {
  const { type } = req.body;
  
  if (type === 'warning') {
    logger.warn('Warning triggered by user', { userId: req.body.userId });
    return res.json({ message: 'Warning logged' });
  }
  
  if (type === 'error') {
    logger.error('Error triggered by user', { 
      userId: req.body.userId,
      error: 'Simulated error',
    });
    return res.json({ message: 'Error logged' });
  }
  
  res.json({ message: 'Specify type: warning or error' });
});

// Test logging with context
app.post('/api/users', (req, res) => {
  const { email, name } = req.body;
  
  logger.info('User registration attempt', { email });
  
  // Simulate user creation
  const userId = Date.now();
  
  logger.info('User created successfully', {
    userId,
    email,
    action: 'USER_CREATED',
  });
  
  res.status(201).json({
    success: true,
    data: { id: userId, email, name },
  });
});

// Error handler with logging
app.use((err, req, res, next) => {
  logger.error('Unhandled error', {
    error: err.message,
    stack: err.stack,
    path: req.path,
    method: req.method,
  });
  
  res.status(err.statusCode || 500).json({
    success: false,
    error: err.message || 'Internal Server Error',
  });
});

// 404 handler
app.use((req, res) => {
  logger.warn('Route not found', {
    path: req.path,
    method: req.method,
  });
  
  res.status(404).json({
    success: false,
    error: 'Not Found',
  });
});

module.exports = app;
