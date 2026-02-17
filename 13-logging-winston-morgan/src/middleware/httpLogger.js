/**
 * Morgan HTTP Logger Middleware
 * 
 * Logs all HTTP requests
 */

const morgan = require('morgan');
const logger = require('../utils/logger');

// Define custom token for request body
morgan.token('body', (req) => {
  if (['POST', 'PUT', 'PATCH'].includes(req.method)) {
    // Don't log sensitive fields
    const body = { ...req.body };
    if (body.password) body.password = '[REDACTED]';
    if (body.token) body.token = '[REDACTED]';
    return JSON.stringify(body);
  }
  return '';
});

// Custom format for development
const devFormat = ':method :url :status :response-time ms - :res[content-length]';

// Custom format for production
const prodFormat = ':remote-addr - :remote-user [:date[clf]] ":method :url HTTP/:http-version" :status :res[content-length] ":referrer" ":user-agent"';

// Create Morgan middleware
const morganMiddleware = morgan(
  process.env.NODE_ENV === 'production' ? prodFormat : devFormat,
  {
    stream: logger.stream,
    // Skip logging for successful health checks
    skip: (req, res) => {
      return req.url === '/health' && res.statusCode === 200;
    },
  }
);

module.exports = morganMiddleware;
