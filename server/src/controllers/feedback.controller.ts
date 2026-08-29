import { Request, Response } from 'express';
import { FeedbackService } from '../services/feedback.service';
import { ApiResponse } from '../utils/ApiResponse';
import { ApiError } from '../utils/ApiError';

export class FeedbackController {
  private feedbackService = new FeedbackService();

  submitFeedback = async (req: Request, res: Response) => {
    try {
      const userId = (req as any).user.userId;
      const feedback = await this.feedbackService.submitFeedback(userId, req.body);
      return ApiResponse.success(res, feedback, 'Feedback submitted', 201);
    } catch (error: any) {
      return ApiError.internal(res, error.message);
    }
  };

  getFeedbackHistory = async (req: Request, res: Response) => {
    try {
      const userId = (req as any).user.userId;
      const history = await this.feedbackService.getFeedbackHistory(userId);
      return ApiResponse.success(res, history, 'Feedback history fetched');
    } catch (error: any) {
      return ApiError.internal(res, error.message);
    }
  };
}
