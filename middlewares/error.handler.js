const { UniqueConstraintError, ValidationError } = require('sequelize');

function logErrors (err, req, res, next) {
  console.error(err);
  next(err);
}

function errorHandler(err, req, res, next) {
  res.status(500).json({
    message: err.message,
    stack: err.stack,
  });
}

function boomErrorHandler(err, req, res, next) {
  if (err.isBoom) {
    const { output } = err;
    res.status(output.statusCode).json(output.payload);
  } else {
    next(err);
  }
}

function ormErrorHandler(err, req, res, next) {
  if (err instanceof UniqueConstraintError) {
    return res.status(409).json({
      statusCode: 409,
      message: err.message,
      errors: err.errors.map(({ message, path, type }) => ({ message, path, type })),
    });
  }

  if (err instanceof ValidationError) {
    return res.status(400).json({
      statusCode: 400,
      message: err.message,
      errors: err.errors.map(({ message, path, type }) => ({ message, path, type })),
    });
  }

  next(err);
}

module.exports = { logErrors, errorHandler, boomErrorHandler, ormErrorHandler };
