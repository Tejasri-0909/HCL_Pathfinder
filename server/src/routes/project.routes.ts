import { Router } from 'express';
import { ProjectController } from '../controllers/project.controller';
import { authenticate, optionalAuth } from '../middleware/auth.middleware';

const router = Router();
const projectController = new ProjectController();

router.get('/', optionalAuth, projectController.getProjects);
router.get('/:id', optionalAuth, projectController.getProjectDetail);
router.post('/:id/start', authenticate, projectController.startProject);

export default router;
