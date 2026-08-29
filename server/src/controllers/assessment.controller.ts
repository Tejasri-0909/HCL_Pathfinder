import { Request, Response } from 'express';
import { AssessmentService } from '../services/assessment.service';
import { ApiResponse } from '../utils/ApiResponse';
import { ApiError } from '../utils/ApiError';

export class AssessmentController {
  private assessmentService = new AssessmentService();

  getAssessments = async (req: Request, res: Response) => {
    try {
      const userId = (req as any).user.userId;
      const assessments = await this.assessmentService.getAssessments(userId);
      return ApiResponse.success(res, assessments, 'Assessments fetched');
    } catch (error: any) {
      return ApiError.internal(res, error.message);
    }
  };

  submitAssessment = async (req: Request, res: Response) => {
    try {
      const userId = (req as any).user.userId;
      const result = await this.assessmentService.submitAssessment(userId, req.body);
      return ApiResponse.success(res, result, 'Assessment submitted', 201);
    } catch (error: any) {
      return ApiError.internal(res, error.message);
    }
  };

  getMilestones = async (req: Request, res: Response) => {
    try {
      const userId = (req as any).user.userId;
      const milestones = await this.assessmentService.getMilestones(userId);
      return ApiResponse.success(res, milestones, 'Milestones fetched');
    } catch (error: any) {
      return ApiError.internal(res, error.message);
    }
  };

  getAssessmentDetail = async (req: Request, res: Response) => {
    try {
      const assessment = await this.assessmentService.getAssessmentDetail(req.params.id);
      if (!assessment) return ApiError.notFound(res, 'Assessment not found');
      return ApiResponse.success(res, assessment, 'Assessment detail fetched');
    } catch (error: any) {
      return ApiError.internal(res, error.message);
    }
  };
}
