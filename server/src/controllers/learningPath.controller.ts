import { Request, Response } from 'express';
import { LearningPathService } from '../services/learningPath.service';
import { ApiResponse } from '../utils/ApiResponse';
import { ApiError } from '../utils/ApiError';

export class LearningPathController {
  private learningPathService = new LearningPathService();

  getLearningPaths = async (req: Request, res: Response) => {
    try {
      const userId = (req as any).user.userId;
      const paths = await this.learningPathService.getLearningPaths(userId);
      return ApiResponse.success(res, paths, 'Learning paths fetched');
    } catch (error: any) {
      return ApiError.internal(res, error.message);
    }
  };

  generatePath = async (req: Request, res: Response) => {
    try {
      const userId = (req as any).user.userId;
      const path = await this.learningPathService.generatePath(userId);
      return ApiResponse.success(res, path, 'Learning path generated', 201);
    } catch (error: any) {
      return ApiError.internal(res, error.message);
    }
  };

  getPathDetail = async (req: Request, res: Response) => {
    try {
      const userId = (req as any).user.userId;
      const path = await this.learningPathService.getPathById(userId, req.params.id);
      if (!path) return ApiError.notFound(res, 'Learning path not found');
      return ApiResponse.success(res, path, 'Learning path detail fetched');
    } catch (error: any) {
      return ApiError.internal(res, error.message);
    }
  };

  updatePath = async (req: Request, res: Response) => {
    try {
      const userId = (req as any).user.userId;
      const path = await this.learningPathService.updatePath(userId, req.params.id, req.body);
      return ApiResponse.success(res, path, 'Learning path updated');
    } catch (error: any) {
      return ApiError.internal(res, error.message);
    }
  };

  deletePath = async (req: Request, res: Response) => {
    try {
      const userId = (req as any).user.userId;
      await this.learningPathService.deletePath(userId, req.params.id);
      return ApiResponse.success(res, null, 'Learning path deleted');
    } catch (error: any) {
      return ApiError.internal(res, error.message);
    }
  };

  updateNodeStatus = async (req: Request, res: Response) => {
    try {
      const userId = (req as any).user.userId;
      const path = await this.learningPathService.updateNodeStatus(userId, req.params.id, req.params.nodeId, req.body.status);
      return ApiResponse.success(res, path, 'Node status updated');
    } catch (error: any) {
      return ApiError.internal(res, error.message);
    }
  };

  regeneratePath = async (req: Request, res: Response) => {
    try {
      const userId = (req as any).user.userId;
      const path = await this.learningPathService.regeneratePath(userId, req.params.id);
      return ApiResponse.success(res, path, 'Learning path regenerated');
    } catch (error: any) {
      return ApiError.internal(res, error.message);
    }
  };
}
