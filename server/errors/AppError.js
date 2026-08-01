/**
 * Base class for every error the application throws intentionally.
 * Carries an ApiCode so ErrorHandler can map it to a standardized
 * response without inspecting error messages.
 */
class AppError extends Error {
  constructor(code, message) {
    super(message || ApiMessages[code] || ApiMessages[ApiCodes.SERVER_ERROR]);
    this.name = this.constructor.name;
    this.code = code;
  }
}

class ValidationError extends AppError {
  constructor(message, fieldErrors) {
    super(ApiCodes.VALIDATION_ERROR, message);
    this.fieldErrors = fieldErrors || null;
  }
}

class UnauthorizedError extends AppError {
  constructor(message) {
    super(ApiCodes.UNAUTHORIZED, message);
  }
}

class ForbiddenError extends AppError {
  constructor(message) {
    super(ApiCodes.FORBIDDEN, message);
  }
}

class NotFoundError extends AppError {
  constructor(message) {
    super(ApiCodes.NOT_FOUND, message);
  }
}

class ConfigError extends AppError {
  constructor(message) {
    super(ApiCodes.CONFIG_ERROR, message);
  }
}

class RepositoryError extends AppError {
  constructor(message) {
    super(ApiCodes.SHEET_ERROR, message);
  }
}

class ServiceError extends AppError {
  constructor(message) {
    super(ApiCodes.SERVER_ERROR, message);
  }
}
