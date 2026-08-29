import { Request, Response } from 'express';
import { AdminService } from '../services/admin.service';
import { ApiResponse } from '../utils/ApiResponse';
import { ApiError } from '../utils/ApiError';

export class AdminController {
  private adminService = new AdminService();

  getUsers = async (req: Request, res: Response) => {
    try {
      const users = await this.adminService.getUsers();
      return ApiResponse.success(res, users, 'Users fetched');
    } catch (error: any) {
      return ApiError.internal(res, error.message);
    }
  };

  getAnalytics = async (req: Request, res: Response) => {
    try {
      const analytics = await this.adminService.getAnalytics();
      return ApiResponse.success(res, analytics, 'Analytics fetched');
    } catch (error: any) {
      return ApiError.internal(res, error.message);
    }
  };

  addCourse = async (req: Request, res: Response) => {
    try {
      const course = await this.adminService.addCourse(req.body);
      return ApiResponse.success(res, course, 'Course added', 201);
    } catch (error: any) {
      return ApiError.internal(res, error.message);
    }
  };

  updateCourse = async (req: Request, res: Response) => {
    try {
      const course = await this.adminService.updateCourse(req.params.id, req.body);
      return ApiResponse.success(res, course, 'Course updated');
    } catch (error: any) {
      return ApiError.internal(res, error.message);
    }
  };

  deactivateCourse = async (req: Request, res: Response) => {
    try {
      await this.adminService.deactivateCourse(req.params.id);
      return ApiResponse.success(res, null, 'Course deactivated');
    } catch (error: any) {
      return ApiError.internal(res, error.message);
    }
  };

  seedData = async (req: Request, res: Response) => {
    try {
      await this.adminService.seedData();
      return ApiResponse.success(res, null, 'Data seeded successfully');
    } catch (error: any) {
      return ApiError.internal(res, error.message);
    }
  };
}
