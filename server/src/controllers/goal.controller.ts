import { Request, Response } from 'express';
import { GoalService } from '../services/goal.service';
import { ApiResponse } from '../utils/ApiResponse';
import { ApiError } from '../utils/ApiError';

export class GoalController {
  private goalService = new GoalService();

  getCareerPaths = async (req: Request, res: Response) => {
    try {
      const paths = ['Frontend Developer', 'Backend Developer', 'Data Scientist', 'DevOps Engineer', 'Product Manager'];
      return ApiResponse.success(res, paths, 'Career paths fetched');
    } catch (error: any) {
      return ApiError.internal(res, error.message);
    }
  };

  getGoals = async (req: Request, res: Response) => {
    try {
      const userId = (req as any).user.userId;
      const goals = await this.goalService.getGoals(userId);
      return ApiResponse.success(res, goals, 'Goals fetched');
    } catch (error: any) {
      return ApiError.internal(res, error.message);
    }
  };

  createGoal = async (req: Request, res: Response) => {
    try {
      const userId = (req as any).user.userId;
      const goal = await this.goalService.createGoal(userId, req.body);
      return ApiResponse.success(res, goal, 'Goal created', 201);
    } catch (error: any) {
      return ApiError.internal(res, error.message);
    }
  };

  getGoalDetail = async (req: Request, res: Response) => {
    try {
      const userId = (req as any).user.userId;
      const goal = await this.goalService.getGoalById(userId, req.params.id);
      if (!goal) return ApiError.notFound(res, 'Goal not found');
      return ApiResponse.success(res, goal, 'Goal detail fetched');
    } catch (error: any) {
      return ApiError.internal(res, error.message);
    }
  };

  updateGoal = async (req: Request, res: Response) => {
    try {
      const userId = (req as any).user.userId;
      const goal = await this.goalService.updateGoal(userId, req.params.id, req.body);
      if (!goal) return ApiError.notFound(res, 'Goal not found');
      return ApiResponse.success(res, goal, 'Goal updated');
    } catch (error: any) {
      return ApiError.internal(res, error.message);
    }
  };

  deleteGoal = async (req: Request, res: Response) => {
    try {
      const userId = (req as any).user.userId;
      const deleted = await this.goalService.deleteGoal(userId, req.params.id);
      if (!deleted) return ApiError.notFound(res, 'Goal not found');
      return ApiResponse.success(res, null, 'Goal deleted');
    } catch (error: any) {
      return ApiError.internal(res, error.message);
    }
  };
}
