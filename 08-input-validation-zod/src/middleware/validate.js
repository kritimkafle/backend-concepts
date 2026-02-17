/**
 * Validation Middleware
 * 
 * Creates middleware that validates request data against a Zod schema
 */

const { ZodError } = require('zod');

/**
 * Create validation middleware from a Zod schema
 * 
 * @param {ZodSchema} schema - Zod schema to validate against
 * @returns {Function} Express middleware
 */
const validate = (schema) => {
  return (req, res, next) => {
    try {
      // Parse all parts of the request
      const result = schema.parse({
        body: req.body,
        query: req.query,
        params: req.params,
      });
      
      // Replace request properties with validated/transformed data
      req.body = result.body || req.body;
      req.query = result.query || req.query;
      req.params = result.params || req.params;
      
      next();
    } catch (error) {
      if (error instanceof ZodError) {
        return res.status(400).json({
          success: false,
          error: 'Validation Error',
          details: formatZodErrors(error),
        });
      }
      next(error);
    }
  };
};

/**
 * Format Zod errors into a user-friendly structure
 */
const formatZodErrors = (error) => {
  return error.errors.map((err) => ({
    field: err.path.join('.'),
    message: err.message,
    code: err.code,
  }));
};

module.exports = { validate, formatZodErrors };
