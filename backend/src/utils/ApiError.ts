import { config } from '../config/env';

export class ApiError extends Error {
  public readonly statusCode: number;
  public readonly errors: Record<string, string> | undefined;
  public readonly isOperational: boolean;

  constructor(
    statusCode: number,
    message: string,
    errors?: Record<string, string>,
    isOperational = true
  ) {
    super(message);
    this.statusCode = statusCode;
    this.errors = errors;
    this.isOperational = isOperational;

    // Maintains proper stack trace
    Error.captureStackTrace(this, this.constructor);
    Object.setPrototypeOf(this, ApiError.prototype);
  }

  static badRequest(message: string, errors?: Record<string, string>): ApiError {
    return new ApiError(400, message, errors);
  }

  static unauthorized(message = 'Unauthorized'): ApiError {
    return new ApiError(401, message);
  }

  static forbidden(message = 'Forbidden'): ApiError {
    return new ApiError(403, message);
  }

  static notFound(message = 'Resource not found'): ApiError {
    return new ApiError(404, message);
  }

  static conflict(message: string): ApiError {
    return new ApiError(409, message);
  }

  static unprocessableEntity(message: string, errors?: Record<string, string>): ApiError {
    return new ApiError(422, message, errors);
  }

  static internal(message = 'Internal server error'): ApiError {
    return new ApiError(500, message, undefined, false);
  }

  toJSON() {
    return {
      success: false,
      message: this.message,
      errors: this.errors,
      ...(config.isDevelopment && { stack: this.stack }),
    };
  }
}
