import { Router } from 'express';
import { AdminController } from '../controllers/admin.controller';
import { authenticate, authorize } from '../middleware/auth.middleware';

const router = Router();
const adminController = new AdminController();

router.use(authenticate, authorize('admin'));
router.get('/users', adminController.getUsers);
router.get('/analytics', adminController.getAnalytics);
router.post('/courses', adminController.addCourse);
router.put('/courses/:id', adminController.updateCourse);
router.delete('/courses/:id', adminController.deactivateCourse);
router.post('/seed', adminController.seedData);

export default router;
