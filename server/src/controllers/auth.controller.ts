import { Request, Response } from 'express';
import { AuthService } from '../services/auth.service';
import { ApiResponse } from '../utils/ApiResponse';
import { ApiError } from '../utils/ApiError';
import { logger } from '../utils/logger';
import { env } from '../config/env';

const isProd = env.NODE_ENV === 'production';
const cookieOptions = {
  httpOnly: true,
  secure: isProd,
  sameSite: (isProd ? 'none' : 'lax') as 'none' | 'lax',
  maxAge: 7 * 24 * 60 * 60 * 1000,
};

export class AuthController {
  private authService = new AuthService();

  register = async (req: Request, res: Response) => {
    try {
      const { user, accessToken, refreshToken } = await this.authService.register(req.body);
      res.cookie('refreshToken', refreshToken, cookieOptions);
      return ApiResponse.success(res, { user, accessToken }, 'Registration successful', 201);
    } catch (error: any) {
      logger.error('Registration error', error);
      return ApiError.badRequest(res, error.message || 'Registration failed');
    }
  };

  login = async (req: Request, res: Response) => {
    try {
      const { user, accessToken, refreshToken } = await this.authService.login(req.body);
      res.cookie('refreshToken', refreshToken, cookieOptions);
      return ApiResponse.success(res, { user, accessToken }, 'Login successful');
    } catch (error: any) {
      logger.error('Login error', error);
      return ApiError.unauthorized(res, error.message || 'Invalid credentials');
    }
  };

  logout = async (req: Request, res: Response) => {
    try {
      res.clearCookie('refreshToken', cookieOptions);
      return ApiResponse.success(res, null, 'Logout successful');
    } catch (error: any) {
      logger.error('Logout error', error);
      return ApiError.internal(res, error.message);
    }
  };

  refreshToken = async (req: Request, res: Response) => {
    try {
      const token = req.cookies?.refreshToken;
      if (!token) return ApiError.unauthorized(res, 'No refresh token provided');
      
      const { accessToken, newRefreshToken } = await this.authService.refreshToken(token);
      res.cookie('refreshToken', newRefreshToken, cookieOptions);
      return ApiResponse.success(res, { accessToken }, 'Token refreshed');
    } catch (error: any) {
      logger.error('Refresh token error', error);
      return ApiError.unauthorized(res, 'Invalid refresh token');
    }
  };

  getCurrentUser = async (req: Request, res: Response) => {
    try {
      const userId = (req as any).user.userId;
      const user = await this.authService.getUserById(userId);
      if (!user) return ApiError.notFound(res, 'User not found');
      return ApiResponse.success(res, user, 'User fetched successfully');
    } catch (error: any) {
      logger.error('Get current user error', error);
      return ApiError.internal(res, error.message);
    }
  };

  changePassword = async (req: Request, res: Response) => {
    try {
      const userId = (req as any).user.userId;
      await this.authService.changePassword(userId, req.body);
      return ApiResponse.success(res, null, 'Password changed successfully');
    } catch (error: any) {
      logger.error('Change password error', error);
      return ApiError.badRequest(res, error.message);
    }
  };
}
