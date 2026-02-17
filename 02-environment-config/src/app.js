/**
 * Express Application with Environment Configuration
 */

const express = require('express');
const config = require('./config');

const app = express();

app.use(express.json());

// Root route
app.get('/', (req, res) => {
  res.json({
    success: true,
    message: 'Environment Configuration Demo',
    environment: config.server.nodeEnv,
  });
});

// Safe config display (never expose secrets!)
app.get('/config', (req, res) => {
  res.json({
    server: {
      port: config.server.port,
      environment: config.server.nodeEnv,
      isProduction: config.server.isProduction,
    },
    logging: config.logging,
    cors: {
      allowedOrigins: config.cors.allowedOrigins,
    },
    // Note: Never expose sensitive config like JWT_SECRET or API keys
  });
});

// Health check
app.get('/health', (req, res) => {
  res.json({
    status: 'healthy',
    environment: config.server.nodeEnv,
    timestamp: new Date().toISOString(),
  });
});

module.exports = app;
