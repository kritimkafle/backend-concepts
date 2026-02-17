/**
 * Validation Middleware
 * 
 * Request validation middleware examples
 */

/**
 * Factory function that creates middleware to validate required body fields
 * 
 * @param {string[]} requiredFields - Array of required field names
 * @returns {Function} Express middleware function
 */
const validateBody = (requiredFields) => {
  return (req, res, next) => {
    const missingFields = [];
    
    requiredFields.forEach(field => {
      if (!req.body[field]) {
        missingFields.push(field);
      }
    });
    
    if (missingFields.length > 0) {
      return res.status(400).json({
        success: false,
        error: 'Validation Error',
        message: `Missing required fields: ${missingFields.join(', ')}`,
        missingFields,
      });
    }
    
    next();
  };
};

/**
 * Validates that request body is not empty
 */
const requireBody = (req, res, next) => {
  if (!req.body || Object.keys(req.body).length === 0) {
    return res.status(400).json({
      success: false,
      error: 'Validation Error',
      message: 'Request body is required',
    });
  }
  next();
};

module.exports = { validateBody, requireBody };
