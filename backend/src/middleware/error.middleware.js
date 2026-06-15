const env = require('../config/env');
const AppError = require('../utils/AppError');

const notFound = (req, res, next) => {
  res.status(404).json({
    success: false,
    message: `Route not found: ${req.method} ${req.originalUrl}`,
  });
};

const errorHandler = (err, req, res, next) => {
  let statusCode = err.statusCode || 500;
  let message = err.message || 'Internal server error';

  if (err.name === 'ValidationError') {
    statusCode = 400;
    message = Object.values(err.errors).map((e) => e.message).join('. ');
  }

  if (err.code === 11000) {
    statusCode = 400;
    const field = Object.keys(err.keyPattern || {})[0] || 'field';
    message = `${field} уже используется`;
  }

  if (err.name === 'CastError') {
    statusCode = 400;
    message = 'Неверный ID';
  }

  if (err.name === 'JsonWebTokenError') {
    statusCode = 401;
    message = 'Неверный токен';
  }

  if (env.nodeEnv === 'development') {
    console.error(err);
  }

  res.status(statusCode).json({
    success: false,
    message,
    ...(env.nodeEnv === 'development' && err.stack ? { stack: err.stack } : {}),
  });
};

module.exports = { notFound, errorHandler };
