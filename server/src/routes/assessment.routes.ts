import { Router } from 'express';
import { AssessmentController } from '../controllers/assessment.controller';
import { authenticate } from '../middleware/auth.middleware';

const router = Router();
const assessmentController = new AssessmentController();

router.use(authenticate);
router.get('/', assessmentController.getAssessments);
router.post('/', assessmentController.submitAssessment);
router.post('/submit', assessmentController.submitAssessment);
router.get('/milestones', assessmentController.getMilestones);
router.get('/:id', assessmentController.getAssessmentDetail);

export default router;
