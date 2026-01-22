/**
 * Custom API Error Class
 */

class ApiError extends Error {
  constructor(message, statusCode = 500, response = null) {
    super(message);
    this.name = 'ApiError';
    this.statusCode = statusCode;
    this.response = response;
  }

  static fromResponse(error) {
    if (error.response) {
      return new ApiError(
        error.response.data?.message || error.message,
        error.response.status,
        error.response.data
      );
    }
    return new ApiError(error.message);
  }
}

module.exports = ApiError;
