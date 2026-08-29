import { Router } from 'express';
import { GoalController } from '../controllers/goal.controller';
import { authenticate } from '../middleware/auth.middleware';
import { validate } from '../middleware/validation.middleware';
import { GoalValidator } from '../validators/goal.validator';

const router = Router();
const goalController = new GoalController();

router.get('/career-paths', goalController.getCareerPaths);

router.use(authenticate);
router.get('/', goalController.getGoals);
router.post('/', validate(GoalValidator.createGoal), goalController.createGoal);
router.get('/:id', goalController.getGoalDetail);
router.put('/:id', validate(GoalValidator.updateGoal), goalController.updateGoal);
router.delete('/:id', goalController.deleteGoal);

export default router;
