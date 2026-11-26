export function notFoundHandler(_req, res) {
  res.status(404).json({
    success: false,
    message: 'Route not found',
  });
}

export function globalErrorHandler(err, _req, res, _next) {
  const isProduction = process.env.NODE_ENV === 'production';

  let statusCode = err.statusCode || err.status || 500;
  let message = err.message || 'Internal server error';

  if (err.type === 'entity.parse.failed') {
    statusCode = 400;
    message = 'Invalid JSON request body';
  } else if (err.name === 'ValidationError') {
    statusCode = 400;
    message = 'Validation failed';
  }

  if (statusCode >= 500) {
    console.error('Unhandled server error:', err);
  }

  const payload = {
    success: false,
    message: isProduction && statusCode >= 500 ? 'Internal server error' : message,
  };

  if (!isProduction && statusCode >= 500 && err.stack) {
    payload.stack = err.stack;
  }

  res.status(statusCode).json(payload);
}
