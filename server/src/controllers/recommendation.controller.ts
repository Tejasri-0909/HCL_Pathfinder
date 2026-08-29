import { Request, Response } from 'express';
import { RecommendationService } from '../services/recommendation.service';
import { ApiResponse } from '../utils/ApiResponse';
import { ApiError } from '../utils/ApiError';

export class RecommendationController {
  private recommendationService = new RecommendationService();

  getRecommendations = async (req: Request, res: Response) => {
    try {
      const userId = (req as any).user.userId;
      let recommendations = await this.recommendationService.getRecommendations(userId);
      if (!recommendations || recommendations.length === 0) {
        recommendations = await this.recommendationService.generateRecommendations(userId);
      }
      return ApiResponse.success(res, recommendations, 'Recommendations fetched');
    } catch (error: any) {
      return ApiError.internal(res, error.message);
    }
  };

  generateRecommendations = async (req: Request, res: Response) => {
    try {
      const userId = (req as any).user.userId;
      const recommendations = await this.recommendationService.generateRecommendations(userId);
      return ApiResponse.success(res, recommendations, 'Recommendations generated', 201);
    } catch (error: any) {
      return ApiError.internal(res, error.message);
    }
  };

  explainRecommendation = async (req: Request, res: Response) => {
    try {
      const userId = (req as any).user.userId;
      const explanation = await this.recommendationService.explainRecommendation(userId, req.params.id);
      return ApiResponse.success(res, explanation, 'Explanation generated');
    } catch (error: any) {
      return ApiError.internal(res, error.message);
    }
  };

  dismissRecommendation = async (req: Request, res: Response) => {
    try {
      const userId = (req as any).user.userId;
      await this.recommendationService.updateStatus(userId, req.params.id, 'dismissed');
      return ApiResponse.success(res, null, 'Recommendation dismissed');
    } catch (error: any) {
      return ApiError.internal(res, error.message);
    }
  };

  acceptRecommendation = async (req: Request, res: Response) => {
    try {
      const userId = (req as any).user.userId;
      await this.recommendationService.updateStatus(userId, req.params.id, 'accepted');
      return ApiResponse.success(res, null, 'Recommendation accepted');
    } catch (error: any) {
      return ApiError.internal(res, error.message);
    }
  };
}
