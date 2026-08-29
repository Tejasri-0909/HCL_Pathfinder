import { Router } from 'express';
import { FeedbackController } from '../controllers/feedback.controller';
import { authenticate } from '../middleware/auth.middleware';
import { validate } from '../middleware/validation.middleware';
import { FeedbackValidator } from '../validators/feedback.validator';

const router = Router();
const feedbackController = new FeedbackController();

router.use(authenticate);
router.post('/', validate(FeedbackValidator.submitFeedback), feedbackController.submitFeedback);
router.get('/', feedbackController.getFeedbackHistory);
router.get('/history', feedbackController.getFeedbackHistory);

export default router;
