import { Response } from 'express';

export class ApiResponse {
  /**
   * Returns a formatted success response.
   */
  static success(res: Response, data: any, message: string = 'Success', statusCode: number = 200, meta?: any) {
    return res.status(statusCode).json({
      success: true,
      message,
      data,
      meta,
    });
  }

  /**
   * Returns a formatted error response.
   */
  static error(res: Response, message: string = 'Error', statusCode: number = 500, code: string = 'INTERNAL_ERROR', details?: any) {
    return res.status(statusCode).json({
      success: false,
      message,
      error: {
        code,
        details,
      },
    });
  }
}
