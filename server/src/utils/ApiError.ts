import { Response } from 'express';

export class ApiError extends Error {
  statusCode: number;
  code: string;
  details?: any;
  isOperational: boolean;

  constructor(message: string, statusCode: number, code: string, details?: any) {
    super(message);
    this.statusCode = statusCode;
    this.code = code;
    this.details = details;
    this.isOperational = true;
    Error.captureStackTrace(this, this.constructor);
  }

  /**
   * Send error response directly on a Response object.
   * Usage: ApiError.badRequest(res, 'Invalid input')
   * Or throw: throw ApiError.badRequest('Invalid input')
   */
  private static sendOrThrow(
    resOrMessage: Response | string,
    messageOrDetails?: string | any,
    statusCode: number = 500,
    code: string = 'INTERNAL_ERROR'
  ) {
    // Called with (res, message) — send response directly
    if (typeof resOrMessage === 'object' && 'status' in resOrMessage) {
      const res = resOrMessage as Response;
      const msg = typeof messageOrDetails === 'string' ? messageOrDetails : 'Error';
      return res.status(statusCode).json({
        success: false,
        error: {
          code,
          message: msg,
        },
      });
    }
    // Called with (message) — return ApiError to throw
    const msg = typeof resOrMessage === 'string' ? resOrMessage : 'Error';
    return new ApiError(msg, statusCode, code, messageOrDetails);
  }

  static badRequest(resOrMessage: Response | string, messageOrDetails?: string | any): any {
    return ApiError.sendOrThrow(resOrMessage, messageOrDetails, 400, 'BAD_REQUEST');
  }

  static unauthorized(resOrMessage: Response | string = 'Unauthorized', messageOrDetails?: string | any): any {
    return ApiError.sendOrThrow(resOrMessage, messageOrDetails, 401, 'UNAUTHORIZED');
  }

  static forbidden(resOrMessage: Response | string = 'Forbidden', messageOrDetails?: string | any): any {
    return ApiError.sendOrThrow(resOrMessage, messageOrDetails, 403, 'FORBIDDEN');
  }

  static notFound(resOrMessage: Response | string = 'Not found', messageOrDetails?: string | any): any {
    return ApiError.sendOrThrow(resOrMessage, messageOrDetails, 404, 'NOT_FOUND');
  }

  static conflict(resOrMessage: Response | string, messageOrDetails?: string | any): any {
    return ApiError.sendOrThrow(resOrMessage, messageOrDetails, 409, 'CONFLICT');
  }

  static internal(resOrMessage: Response | string = 'Internal Server Error', messageOrDetails?: string | any): any {
    return ApiError.sendOrThrow(resOrMessage, messageOrDetails, 500, 'INTERNAL_SERVER_ERROR');
  }

  static validationError(resOrMessage: Response | string = 'Validation Error', messageOrDetails?: string | any): any {
    return ApiError.sendOrThrow(resOrMessage, messageOrDetails, 400, 'VALIDATION_ERROR');
  }
}
