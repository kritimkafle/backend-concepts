/**
 * Logging Middleware
 * 
 * Collection of middleware for request logging and tracking
 */

/**
 * Adds a unique ID to each request
 * Makes it easy to track requests through logs
 */
const addRequestId = (req, res, next) => {
  req.id = `req_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  res.setHeader('X-Request-Id', req.id);
  next();
};

/**
 * Logs each incoming request
 */
const requestLogger = (req, res, next) => {
  const timestamp = new Date().toISOString();
  console.log(`[${timestamp}] [${req.id}] ${req.method} ${req.path}`);
  
  // Log request body for POST/PUT/PATCH
  if (['POST', 'PUT', 'PATCH'].includes(req.method) && req.body) {
    console.log(`[${req.id}] Body:`, JSON.stringify(req.body));
  }
  
  next();
};

/**
 * Tracks request processing time
 */
const requestTimer = (req, res, next) => {
  const startTime = Date.now();
  
  // Override res.json to add timing info
  const originalJson = res.json.bind(res);
  res.json = (body) => {
    const duration = Date.now() - startTime;
    res.setHeader('X-Response-Time', `${duration}ms`);
    console.log(`[${req.id}] Response: ${res.statusCode} (${duration}ms)`);
    return originalJson(body);
  };
  
  next();
};

module.exports = {
  addRequestId,
  requestLogger,
  requestTimer,
};
