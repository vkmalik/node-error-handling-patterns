const success = (data) => ({ success: true, data });
const error = (message, statusCode) => ({
  success: false,
  statusCode,
  message,
});

module.exports = { success, error };
