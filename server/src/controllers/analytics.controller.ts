import { Request, Response } from 'express';
import { AnalyticsService } from '../services/analytics.service';
import { ApiResponse } from '../utils/ApiResponse';
import { ApiError } from '../utils/ApiError';

export class AnalyticsController {
  private analyticsService = new AnalyticsService();

  getOverview = async (req: Request, res: Response) => {
    try {
      const overview = await this.analyticsService.getOverview();
      return ApiResponse.success(res, overview, 'Analytics overview fetched');
    } catch (error: any) {
      return ApiError.internal(res, error.message);
    }
  };

  getLearnerAnalytics = async (req: Request, res: Response) => {
    try {
      const analytics = await this.analyticsService.getLearnerAnalytics(req.params.id);
      return ApiResponse.success(res, analytics, 'Learner analytics fetched');
    } catch (error: any) {
      return ApiError.internal(res, error.message);
    }
  };

  getPopularCourses = async (req: Request, res: Response) => {
    try {
      const courses = await this.analyticsService.getPopularCourses();
      return ApiResponse.success(res, courses, 'Popular courses fetched');
    } catch (error: any) {
      return ApiError.internal(res, error.message);
    }
  };

  getTrendingSkills = async (req: Request, res: Response) => {
    try {
      const skills = await this.analyticsService.getTrendingSkills();
      return ApiResponse.success(res, skills, 'Trending skills fetched');
    } catch (error: any) {
      return ApiError.internal(res, error.message);
    }
  };
}
