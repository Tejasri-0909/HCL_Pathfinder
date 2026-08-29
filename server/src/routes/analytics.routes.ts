import { Router } from 'express';
import { AnalyticsController } from '../controllers/analytics.controller';
import { authenticate, authorize } from '../middleware/auth.middleware';

const router = Router();
const analyticsController = new AnalyticsController();

router.get('/courses/popular', analyticsController.getPopularCourses);
router.get('/skills/trending', analyticsController.getTrendingSkills);

router.use(authenticate, authorize('admin'));
router.get('/overview', analyticsController.getOverview);
router.get('/learner/:id', analyticsController.getLearnerAnalytics);

export default router;
