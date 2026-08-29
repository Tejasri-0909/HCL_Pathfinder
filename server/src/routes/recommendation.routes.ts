import { Router } from 'express';
import { RecommendationController } from '../controllers/recommendation.controller';
import { authenticate } from '../middleware/auth.middleware';

const router = Router();
const recommendationController = new RecommendationController();

router.use(authenticate);
router.get('/', recommendationController.getRecommendations);
router.post('/generate', recommendationController.generateRecommendations);
router.get('/:id/explain', recommendationController.explainRecommendation);
router.put('/:id/dismiss', recommendationController.dismissRecommendation);
router.put('/:id/accept', recommendationController.acceptRecommendation);

export default router;
