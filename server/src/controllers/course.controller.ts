import { Request, Response } from 'express';
import { CourseService } from '../services/course.service';
import { ApiResponse } from '../utils/ApiResponse';
import { ApiError } from '../utils/ApiError';

export class CourseController {
  private courseService = new CourseService();

  getCourses = async (req: Request, res: Response) => {
    try {
      const page = parseInt(req.query.page as string) || 1;
      const limit = parseInt(req.query.limit as string) || 20;
      const result = await this.courseService.getCourses(req.query, page, limit);
      return ApiResponse.success(res, result, 'Courses fetched');
    } catch (error: any) {
      return ApiError.internal(res, error.message);
    }
  };

  searchCourses = async (req: Request, res: Response) => {
    try {
      const query = req.query.q as string;
      const courses = await this.courseService.searchCourses(query);
      return ApiResponse.success(res, courses, 'Search results');
    } catch (error: any) {
      return ApiError.internal(res, error.message);
    }
  };

  getCourseDetail = async (req: Request, res: Response) => {
    try {
      const course = await this.courseService.getCourseDetail(req.params.id);
      if (!course) return ApiError.notFound(res, 'Course not found');
      return ApiResponse.success(res, course, 'Course detail fetched');
    } catch (error: any) {
      return ApiError.internal(res, error.message);
    }
  };

  getPrerequisites = async (req: Request, res: Response) => {
    try {
      const prerequisites = await this.courseService.getPrerequisites(req.params.id);
      return ApiResponse.success(res, prerequisites, 'Prerequisites fetched');
    } catch (error: any) {
      return ApiError.internal(res, error.message);
    }
  };
}
