import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import { ApiError } from '../utils/ApiError';
import { env } from '../config/env';

interface JwtPayload {
  userId: string;
  email: string;
  role: string;
}

const extractToken = (req: Request): string | null => {
  const authHeader = req.headers.authorization;
  if (authHeader && authHeader.startsWith('Bearer ')) {
    return authHeader.substring(7);
  }
  return null;
};

/**
 * Middleware to authenticate requests via JWT.
 */
export const authenticate = (req: Request, res: Response, next: NextFunction) => {
  const token = extractToken(req);

  if (!token) {
    return next(ApiError.unauthorized('Not authenticated'));
  }

  try {
    const payload = jwt.verify(token, env.JWT_ACCESS_SECRET) as JwtPayload;
    req.user = payload;
    next();
  } catch (err) {
    return next(ApiError.unauthorized('Invalid or expired token'));
  }
};

/**
 * Middleware for optional authentication. Sets req.user if token is valid.
 */
export const optionalAuth = (req: Request, res: Response, next: NextFunction) => {
  const token = extractToken(req);

  if (token) {
    try {
      const payload = jwt.verify(token, env.JWT_ACCESS_SECRET) as JwtPayload;
      req.user = payload;
    } catch (err) {
      // Ignore token errors for optional auth
    }
  }
  next();
};

/**
 * Middleware to authorize specific roles.
 */
export const authorize = (...roles: string[]) => {
  return (req: Request, res: Response, next: NextFunction) => {
    if (!req.user) {
      return next(ApiError.unauthorized('Not authenticated'));
    }
    if (!roles.includes(req.user.role)) {
      return next(ApiError.forbidden('Not authorized to access this resource'));
    }
    next();
  };
};
