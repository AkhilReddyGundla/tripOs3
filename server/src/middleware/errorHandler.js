/**
 * Centralized error handling middleware.
 */
function errorHandler(err, req, res, next) {
  console.error('[Error Handler]:', err.message);

  const statusCode = err.statusCode || 500;
  const response = {
    error: true,
    message: err.message || 'Internal Server Error',
  };

  // Hide stack trace in production
  if (process.env.NODE_ENV !== 'production' && err.stack) {
    response.stack = err.stack;
  }

  res.status(statusCode).json(response);
}

module.exports = errorHandler;
