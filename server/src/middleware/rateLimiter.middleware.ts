import rateLimit from 'express-rate-limit';
import { env } from '../config/env';
import { ApiError } from '../utils/ApiError';

/**
 * General rate limiter for all API endpoints.
 */
export const generalLimiter = rateLimit({
  windowMs: env.RATE_LIMIT_WINDOW_MS,
  max: env.RATE_LIMIT_MAX_REQUESTS,
  message: 'Too many requests from this IP, please try again later.',
  handler: (req, res, next) => {
    next(new ApiError('Too many requests, please try again later.', 429, 'TOO_MANY_REQUESTS'));
  }
});

/**
 * Stricter rate limiter for authentication endpoints.
 */
export const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 5, // 5 requests per 15 minutes
  message: 'Too many authentication attempts, please try again later.',
  handler: (req, res, next) => {
    next(new ApiError('Too many authentication attempts, please try again later.', 429, 'TOO_MANY_REQUESTS'));
  }
});
