import { Request, Response, NextFunction } from 'express';
import { ApiError } from '../utils/ApiError';
import { ApiResponse } from '../utils/ApiResponse';
import { logger } from '../utils/logger';
import { env } from '../config/env';

/**
 * Global error handler middleware for Express.
 */
export const errorHandler = (err: any, req: Request, res: Response, next: NextFunction) => {
  let error = err;

  // If error is not an instance of ApiError, transform it
  if (!(error instanceof ApiError)) {
    const statusCode = error.statusCode || 500;
    const message = error.message || 'Internal Server Error';
    
    // Mongoose bad ObjectId
    if (error.name === 'CastError') {
      error = ApiError.badRequest('Resource not found', { path: error.path, value: error.value });
    }
    // Mongoose validation error
    else if (error.name === 'ValidationError') {
      const details = Object.values(error.errors).map((val: any) => val.message);
      error = ApiError.validationError('Invalid input data', details);
    }
    // Mongoose duplicate key
    else if (error.code === 11000) {
      error = ApiError.conflict('Duplicate field value entered');
    }
    else {
      error = new ApiError(message, statusCode, 'INTERNAL_ERROR', env.NODE_ENV === 'development' ? err.stack : undefined);
    }
  }

  // Log unexpected errors
  if (error.statusCode >= 500) {
    logger.error('Unexpected Error:', err);
  }

  const details = env.NODE_ENV === 'development' ? { ...error.details, stack: err.stack } : error.details;

  return ApiResponse.error(res, error.message, error.statusCode, error.code, details);
};
