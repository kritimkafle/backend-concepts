const notFoundHandler = (req, res) => {
  res.error(
    `Endpoint ${req.method} ${req.path} not found`,
    404,
    'ENDPOINT_NOT_FOUND'
  );
};

const errorHandler = (err, req, res, next) => {
  console.error('Error:', err.message);
  
  res.error(
    err.message || 'Internal Server Error',
    err.statusCode || 500,
    err.code || 'INTERNAL_ERROR'
  );
};

module.exports = { notFoundHandler, errorHandler };
