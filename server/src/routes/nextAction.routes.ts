import { Router, Request, Response } from 'express';
import { NextActionService } from '../services/nextAction.service';
import { authenticate } from '../middleware/auth.middleware';
import { ApiResponse } from '../utils/ApiResponse';

const router = Router();
const nextActionService = new NextActionService();

router.get('/', authenticate, async (req: Request, res: Response) => {
  try {
    const userId = (req as any).user.userId;
    const nextAction = await nextActionService.getNextAction(userId);
    return ApiResponse.success(res, nextAction, 'Next action calculated');
  } catch (err: any) {
    return ApiResponse.error(res, err.message, 500);
  }
});

export default router;
