import { Request, Response, NextFunction } from 'express';
import { ValidationChain, validationResult } from 'express-validator';
import { ApiError } from '../utils/ApiError';

/**
 * Middleware factory to check express-validator validation results.
 */
export const validate = (validations: ValidationChain[]) => {
  return async (req: Request, res: Response, next: NextFunction) => {
    // Execute all validations
    for (const validation of validations) {
      const result = await validation.run(req);
      if (!result.isEmpty()) {
        break;
      }
    }

    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      const extractedErrors = errors.array().map(err => ({ 
        [err.type === 'field' ? (err as any).path : err.type]: err.msg 
      }));
      return next(ApiError.validationError('Validation Failed', extractedErrors));
    }
    next();
  };
};
