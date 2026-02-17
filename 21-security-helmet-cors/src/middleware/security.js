/**
 * Security Middleware
 * 
 * Additional security measures
 */

const hpp = require('hpp');

/**
 * Sanitize input to prevent NoSQL injection
 */
const sanitizeInput = (req, res, next) => {
  const sanitize = (obj) => {
    if (typeof obj !== 'object' || obj === null) return obj;
    
    for (const key in obj) {
      if (key.startsWith('$')) {
        delete obj[key];
      } else if (typeof obj[key] === 'object') {
        sanitize(obj[key]);
      }
    }
    return obj;
  };
  
  if (req.body) req.body = sanitize(req.body);
  if (req.query) req.query = sanitize(req.query);
  if (req.params) req.params = sanitize(req.params);
  
  next();
};

/**
 * Custom XSS sanitization middleware
 */
const xssSanitize = (req, res, next) => {
  const sanitize = (str) => {
    if (typeof str !== 'string') return str;
    return str
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#x27;')
      .replace(/\//g, '&#x2F;');
  };
  
  const sanitizeObject = (obj) => {
    if (typeof obj !== 'object' || obj === null) return sanitize(obj);
    
    const result = Array.isArray(obj) ? [] : {};
    for (const key in obj) {
      if (typeof obj[key] === 'string') {
        result[key] = sanitize(obj[key]);
      } else if (typeof obj[key] === 'object') {
        result[key] = sanitizeObject(obj[key]);
      } else {
        result[key] = obj[key];
      }
    }
    return result;
  };
  
  // Only sanitize in production or when explicitly enabled
  if (process.env.SANITIZE_INPUT === 'true') {
    if (req.body) req.body = sanitizeObject(req.body);
    if (req.query) req.query = sanitizeObject(req.query);
  }
  
  next();
};

/**
 * Security headers logging (development only)
 */
const logSecurityHeaders = (req, res, next) => {
  if (process.env.NODE_ENV === 'development') {
    res.on('finish', () => {
      console.log('Security Headers Sent:', {
        'content-security-policy': res.getHeader('content-security-policy'),
        'x-frame-options': res.getHeader('x-frame-options'),
        'x-content-type-options': res.getHeader('x-content-type-options'),
        'strict-transport-security': res.getHeader('strict-transport-security'),
      });
    });
  }
  next();
};

/**
 * Prevent HTTP Parameter Pollution
 */
const hppProtection = hpp({
  whitelist: ['sort', 'fields', 'page', 'limit'], // Allow duplicates for these
});

module.exports = {
  sanitizeInput,
  xssSanitize,
  logSecurityHeaders,
  hppProtection,
};
