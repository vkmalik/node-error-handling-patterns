const { error } = require('../utils/response');

const errorHandler = (err, req, res, next) => {
  const statusCode = err.statusCode || 500;

  if (err.isOperational) {
    res.status(statusCode).json(error(err.message, statusCode));
  } else {
    console.error(err);
    res.status(500).json(error('Something went wrong', 500));
  }
};

module.exports = errorHandler;
