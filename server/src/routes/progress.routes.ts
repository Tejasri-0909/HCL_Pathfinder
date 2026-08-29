import { Router } from 'express';
import { ProgressController } from '../controllers/progress.controller';
import { authenticate } from '../middleware/auth.middleware';
import { validate } from '../middleware/validation.middleware';
import { ProgressValidator } from '../validators/progress.validator';

const router = Router();
const progressController = new ProgressController();

router.use(authenticate);
router.get('/', progressController.getAllProgress);
router.get('/dashboard', progressController.getDashboard);
router.get('/streak', progressController.getStreak);
router.post('/', validate(ProgressValidator.createProgress), progressController.createProgress);
router.put('/:id', validate(ProgressValidator.updateProgress), progressController.updateProgress);

export default router;
