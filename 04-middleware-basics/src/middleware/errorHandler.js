/**
 * Error Handling Middleware
 * 
 * Centralized error handling for the application
 */

/**
 * 404 Not Found Handler
 * Catches requests that don't match any route
 */
const notFoundHandler = (req, res, next) => {
  const error = new Error(`Route not found: ${req.method} ${req.path}`);
  error.statusCode = 404;
  next(error);
};

/**
 * Global Error Handler
 * Must have 4 parameters for Express to recognize it as error handler
 * 
 * @param {Error} err - Error object
 * @param {Request} req - Express request
 * @param {Response} res - Express response
 * @param {Function} next - Next function
 */
const errorHandler = (err, req, res, next) => {
  // Log error for debugging
  console.error(`[ERROR] [${req.id}]`, err.message);
  
  if (process.env.NODE_ENV === 'development') {
    console.error(err.stack);
  }
  
  // Set status code
  const statusCode = err.statusCode || 500;
  
  // Send error response
  res.status(statusCode).json({
    success: false,
    error: statusCode === 500 ? 'Internal Server Error' : err.message,
    message: err.message,
    requestId: req.id,
    // Only include stack trace in development
    ...(process.env.NODE_ENV === 'development' && { stack: err.stack }),
  });
};

module.exports = { notFoundHandler, errorHandler };
