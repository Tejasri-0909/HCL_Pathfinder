import { Request, Response } from 'express';
import { ApiResponse } from '../utils/ApiResponse';
import { ApiError } from '../utils/ApiError';
import { logger } from '../utils/logger';
import { User } from '../models/User.model';

export class UserController {
  getUsers = async (req: Request, res: Response) => {
    try {
      const page = parseInt(req.query.page as string) || 1;
      const limit = parseInt(req.query.limit as string) || 20;
      const users = await User.find().select('-password').skip((page - 1) * limit).limit(limit);
      const total = await User.countDocuments();
      return ApiResponse.success(res, { users, total, page, limit }, 'Users fetched');
    } catch (error: any) {
      logger.error('Get users error', error);
      return ApiError.internal(res, error.message);
    }
  };

  getUserDetail = async (req: Request, res: Response) => {
    try {
      const user = await User.findById(req.params.id).select('-password');
      if (!user) return ApiError.notFound(res, 'User not found');
      return ApiResponse.success(res, user, 'User detail fetched');
    } catch (error: any) {
      return ApiError.internal(res, error.message);
    }
  };

  updateUser = async (req: Request, res: Response) => {
    try {
      const user = await User.findByIdAndUpdate(req.params.id, req.body, { new: true }).select('-password');
      if (!user) return ApiError.notFound(res, 'User not found');
      return ApiResponse.success(res, user, 'User updated');
    } catch (error: any) {
      return ApiError.internal(res, error.message);
    }
  };

  deleteUser = async (req: Request, res: Response) => {
    try {
      const user = await User.findByIdAndUpdate(req.params.id, { isActive: false }, { new: true });
      if (!user) return ApiError.notFound(res, 'User not found');
      return ApiResponse.success(res, null, 'User soft deleted');
    } catch (error: any) {
      return ApiError.internal(res, error.message);
    }
  };
}
