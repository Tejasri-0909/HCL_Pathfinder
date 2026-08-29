import { Request, Response } from 'express';
import { ProjectService } from '../services/project.service';
import { ApiResponse } from '../utils/ApiResponse';
import { ApiError } from '../utils/ApiError';

export class ProjectController {
  private projectService = new ProjectService();

  getProjects = async (req: Request, res: Response) => {
    try {
      const userId = (req as any).user?.userId;
      const projects = await this.projectService.getProjects(req.query, userId);
      return ApiResponse.success(res, projects, 'Projects fetched');
    } catch (error: any) {
      return ApiError.internal(res, error.message);
    }
  };

  getProjectDetail = async (req: Request, res: Response) => {
    try {
      const userId = (req as any).user?.userId;
      const project = await this.projectService.getProjectDetail(req.params.id, userId);
      if (!project) return ApiError.notFound(res, 'Project not found');
      return ApiResponse.success(res, project, 'Project detail fetched');
    } catch (error: any) {
      return ApiError.internal(res, error.message);
    }
  };

  startProject = async (req: Request, res: Response) => {
    try {
      const userId = (req as any).user.userId;
      const result = await this.projectService.startProject(userId, req.params.id);
      return ApiResponse.success(
        res,
        result,
        result.alreadyStarted ? 'Project already started' : 'Project started successfully',
        result.alreadyStarted ? 200 : 201
      );
    } catch (error: any) {
      return ApiError.badRequest(res, error.message);
    }
  };
}
