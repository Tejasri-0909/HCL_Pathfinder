import { Request, Response } from 'express';
import { SkillService } from '../services/skill.service';
import { ApiResponse } from '../utils/ApiResponse';
import { ApiError } from '../utils/ApiError';

export class SkillController {
  private skillService = new SkillService();

  getSkills = async (req: Request, res: Response) => {
    try {
      const skills = await this.skillService.getSkills(req.query);
      return ApiResponse.success(res, skills, 'Skills fetched');
    } catch (error: any) {
      return ApiError.internal(res, error.message);
    }
  };

  getCategories = async (req: Request, res: Response) => {
    try {
      const categories = await this.skillService.getCategories();
      return ApiResponse.success(res, categories, 'Categories fetched');
    } catch (error: any) {
      return ApiError.internal(res, error.message);
    }
  };

  assessSkills = async (req: Request, res: Response) => {
    try {
      const userId = (req as any).user.userId;
      const profile = await this.skillService.assessSkills(userId, req.body);
      return ApiResponse.success(res, profile, 'Skills assessed');
    } catch (error: any) {
      return ApiError.internal(res, error.message);
    }
  };

  getGapAnalysis = async (req: Request, res: Response) => {
    try {
      const userId = (req as any).user.userId;
      const gapAnalysis = await this.skillService.getGapAnalysis(userId);
      return ApiResponse.success(res, gapAnalysis, 'Gap analysis generated');
    } catch (error: any) {
      return ApiError.internal(res, error.message);
    }
  };

  getSkillDetail = async (req: Request, res: Response) => {
    try {
      const skill = await this.skillService.getSkillById(req.params.id);
      if (!skill) return ApiError.notFound(res, 'Skill not found');
      return ApiResponse.success(res, skill, 'Skill fetched');
    } catch (error: any) {
      return ApiError.internal(res, error.message);
    }
  };
}
