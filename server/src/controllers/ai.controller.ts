import { Request, Response } from 'express';
import { AIAdvisorService } from '../services/aiAdvisor.service';
import { ApiResponse } from '../utils/ApiResponse';
import { ApiError } from '../utils/ApiError';

export class AiController {
  private aiAdvisorService = new AIAdvisorService();

  chat = async (req: Request, res: Response) => {
    try {
      const userId = (req as any).user.userId;
      const { message } = req.body;

      if (!message || typeof message !== 'string' || !message.trim()) {
        return ApiError.badRequest(res, 'Message content is required');
      }

      const result = await this.aiAdvisorService.processChat(userId, message.trim());
      return ApiResponse.success(res, result, 'AI Advisor response generated');
    } catch (error: any) {
      return ApiError.internal(res, error.message || 'Failed to process AI chat query');
    }
  };

  getHistory = async (req: Request, res: Response) => {
    try {
      const userId = (req as any).user.userId;
      const history = await this.aiAdvisorService.getConversationHistory(userId);
      return ApiResponse.success(res, history, 'Conversation history fetched');
    } catch (error: any) {
      return ApiError.internal(res, error.message);
    }
  };

  clearHistory = async (req: Request, res: Response) => {
    try {
      const userId = (req as any).user.userId;
      const result = await this.aiAdvisorService.clearConversationHistory(userId);
      return ApiResponse.success(res, result, 'Conversation history cleared');
    } catch (error: any) {
      return ApiError.internal(res, error.message);
    }
  };
}
