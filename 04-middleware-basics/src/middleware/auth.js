/**
 * Authentication Middleware
 * 
 * Simple API key authentication example
 */

const API_KEY = process.env.API_KEY || 'my-secret-api-key';

/**
 * Validates API key from request headers
 * 
 * Usage:
 *   Header: X-API-Key: your-api-key
 *   Or Query: ?apiKey=your-api-key
 */
const apiKeyAuth = (req, res, next) => {
  // Check header first, then query parameter
  const apiKey = req.headers['x-api-key'] || req.query.apiKey;
  
  if (!apiKey) {
    return res.status(401).json({
      success: false,
      error: 'Unauthorized',
      message: 'API key is required. Provide via X-API-Key header or apiKey query parameter.',
    });
  }
  
  if (apiKey !== API_KEY) {
    return res.status(403).json({
      success: false,
      error: 'Forbidden',
      message: 'Invalid API key',
    });
  }
  
  // API key is valid, continue to next middleware
  next();
};

module.exports = { apiKeyAuth };
