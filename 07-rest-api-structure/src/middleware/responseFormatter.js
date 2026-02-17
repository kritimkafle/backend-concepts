/**
 * Response Formatter Middleware
 * 
 * Adds helper methods to response object for consistent API responses
 */

const responseFormatter = (req, res, next) => {
  /**
   * Success response helper
   * @param {any} data - Response data
   * @param {Object} meta - Additional metadata
   */
  res.success = function(data, meta = {}) {
    const response = {
      success: true,
      data,
      ...meta,
      timestamp: new Date().toISOString(),
    };
    
    return this.json(response);
  };
  
  /**
   * Error response helper
   * @param {string} message - Error message
   * @param {number} statusCode - HTTP status code
   * @param {string} code - Error code
   */
  res.error = function(message, statusCode = 500, code = 'INTERNAL_ERROR') {
    const response = {
      success: false,
      error: {
        code,
        message,
        statusCode,
      },
      timestamp: new Date().toISOString(),
    };
    
    return this.status(statusCode).json(response);
  };
  
  next();
};

module.exports = responseFormatter;
