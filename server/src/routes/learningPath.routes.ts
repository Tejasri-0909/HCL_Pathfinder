import { Router } from 'express';
import { LearningPathController } from '../controllers/learningPath.controller';
import { authenticate } from '../middleware/auth.middleware';
import { validate } from '../middleware/validation.middleware';
import { LearningPathValidator } from '../validators/learningPath.validator';

const router = Router();
const learningPathController = new LearningPathController();

router.use(authenticate);
router.get('/', learningPathController.getLearningPaths);
router.post('/generate', learningPathController.generatePath);
router.get('/:id', learningPathController.getPathDetail);
router.put('/:id', validate(LearningPathValidator.updatePath), learningPathController.updatePath);
router.delete('/:id', learningPathController.deletePath);
router.put('/:id/nodes/:nodeId/status', validate(LearningPathValidator.updateNodeStatus), learningPathController.updateNodeStatus);
router.post('/:id/regenerate', learningPathController.regeneratePath);

export default router;
