import { Request, Response } from 'express';
import { ProgressService } from '../services/progress.service';
import { ApiResponse } from '../utils/ApiResponse';
import { ApiError } from '../utils/ApiError';

export class ProgressController {
  private progressService = new ProgressService();

  getAllProgress = async (req: Request, res: Response) => {
    try {
      const userId = (req as any).user.userId;
      const progress = await this.progressService.getAllProgress(userId);
      return ApiResponse.success(res, progress, 'Progress fetched');
    } catch (error: any) {
      return ApiError.internal(res, error.message);
    }
  };

  createProgress = async (req: Request, res: Response) => {
    try {
      const userId = (req as any).user.userId;
      const progress = await this.progressService.createProgress(userId, req.body);
      return ApiResponse.success(res, progress, 'Progress created/updated', 201);
    } catch (error: any) {
      return ApiError.internal(res, error.message);
    }
  };

  updateProgress = async (req: Request, res: Response) => {
    try {
      const userId = (req as any).user.userId;
      const progress = await this.progressService.updateProgress(userId, req.params.id, req.body);
      return ApiResponse.success(res, progress, 'Progress updated');
    } catch (error: any) {
      return ApiError.internal(res, error.message);
    }
  };

  getDashboard = async (req: Request, res: Response) => {
    try {
      const userId = (req as any).user.userId;
      const dashboard = await this.progressService.getDashboard(userId);
      return ApiResponse.success(res, dashboard, 'Dashboard fetched');
    } catch (error: any) {
      return ApiError.internal(res, error.message);
    }
  };

  getStreak = async (req: Request, res: Response) => {
    try {
      const userId = (req as any).user.userId;
      const streak = await this.progressService.getStreak(userId);
      return ApiResponse.success(res, { streak }, 'Streak fetched');
    } catch (error: any) {
      return ApiError.internal(res, error.message);
    }
  };
}
