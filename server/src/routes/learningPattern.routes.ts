import { Router, Request, Response } from 'express';
import { LearningPatternService } from '../services/learningPattern.service';
import { authenticate } from '../middleware/auth.middleware';
import { ApiResponse } from '../utils/ApiResponse';

const router = Router();
const learningPatternService = new LearningPatternService();

router.get('/', authenticate, async (req: Request, res: Response) => {
  try {
    const userId = (req as any).user.userId;
    const pattern = await learningPatternService.getLearningPattern(userId);
    return ApiResponse.success(res, pattern, 'Learning pattern retrieved');
  } catch (err: any) {
    return ApiResponse.error(res, err.message, 500);
  }
});

export default router;
