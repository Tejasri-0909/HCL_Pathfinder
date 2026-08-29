import { Request, Response } from 'express';
import { ProfileService } from '../services/profile.service';
import { ApiResponse } from '../utils/ApiResponse';
import { ApiError } from '../utils/ApiError';

export class ProfileController {
  private profileService = new ProfileService();

  getProfile = async (req: Request, res: Response) => {
    try {
      const userId = (req as any).user.userId;
      const profile = await this.profileService.getProfile(userId);
      if (!profile) return ApiError.notFound(res, 'Profile not found');
      return ApiResponse.success(res, profile, 'Profile fetched');
    } catch (error: any) {
      return ApiError.internal(res, error.message);
    }
  };

  updateProfile = async (req: Request, res: Response) => {
    try {
      const userId = (req as any).user.userId;
      const profile = await this.profileService.updateProfile(userId, req.body);
      return ApiResponse.success(res, profile, 'Profile updated');
    } catch (error: any) {
      return ApiError.internal(res, error.message);
    }
  };

  updateSkills = async (req: Request, res: Response) => {
    try {
      const userId = (req as any).user.userId;
      const skillsArray = Array.isArray(req.body) ? req.body : req.body.currentSkills || req.body.skills || [];
      const profile = await this.profileService.updateSkills(userId, skillsArray);
      return ApiResponse.success(res, profile, 'Skills updated');
    } catch (error: any) {
      return ApiError.internal(res, error.message);
    }
  };

  getSummary = async (req: Request, res: Response) => {
    try {
      const userId = (req as any).user.userId;
      const summary = await this.profileService.getSummary(userId);
      return ApiResponse.success(res, summary, 'Profile summary fetched');
    } catch (error: any) {
      return ApiError.internal(res, error.message);
    }
  };
}
