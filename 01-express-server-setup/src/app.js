/**
 * Express Application Setup
 * 
 * This file configures the Express application with middleware
 * and routes. It exports the app for use in server.js
 */

const express = require('express');

// Create Express application
const app = express();

// ===========================================
// MIDDLEWARE CONFIGURATION
// ===========================================

/**
 * Built-in middleware for parsing JSON
 * This allows us to access req.body for JSON requests
 */
app.use(express.json());

/**
 * Built-in middleware for parsing URL-encoded data
 * extended: true allows for rich objects and arrays
 */
app.use(express.urlencoded({ extended: true }));

/**
 * Custom logging middleware
 * Logs each incoming request with method, path, and timestamp
 */
app.use((req, res, next) => {
  const timestamp = new Date().toISOString();
  console.log(`[${timestamp}] ${req.method} ${req.path}`);
  next(); // Don't forget to call next()!
});

// ===========================================
// ROUTES
// ===========================================

/**
 * Root route - Welcome message
 * GET /
 */
app.get('/', (req, res) => {
  res.json({
    success: true,
    message: 'Welcome to Express Server!',
    version: '1.0.0',
    documentation: '/api/info'
  });
});

/**
 * Health check endpoint
 * GET /health
 * Used by load balancers and monitoring tools
 */
app.get('/health', (req, res) => {
  res.status(200).json({
    status: 'healthy',
    uptime: process.uptime(),
    timestamp: new Date().toISOString()
  });
});

/**
 * API Information endpoint
 * GET /api/info
 */
app.get('/api/info', (req, res) => {
  res.json({
    name: 'Express Server Template',
    version: '1.0.0',
    description: 'Basic Express.js server setup',
    endpoints: [
      { method: 'GET', path: '/', description: 'Welcome message' },
      { method: 'GET', path: '/health', description: 'Health check' },
      { method: 'GET', path: '/api/info', description: 'API information' }
    ],
    environment: process.env.NODE_ENV || 'development'
  });
});

/**
 * Example POST route
 * POST /api/echo
 * Returns the request body back to the client
 */
app.post('/api/echo', (req, res) => {
  res.json({
    success: true,
    message: 'Echo response',
    receivedData: req.body
  });
});

// ===========================================
// 404 HANDLER
// ===========================================

/**
 * 404 Not Found handler
 * Catches all unmatched routes
 */
app.use((req, res) => {
  res.status(404).json({
    success: false,
    error: 'Not Found',
    message: `Route ${req.method} ${req.path} not found`
  });
});

// Export the app
module.exports = app;
