import { Router } from 'express';
import { SkillController } from '../controllers/skill.controller';
import { authenticate } from '../middleware/auth.middleware';
import { validate } from '../middleware/validation.middleware';
import { SkillValidator } from '../validators/skill.validator';

const router = Router();
const skillController = new SkillController();

router.get('/', skillController.getSkills);
router.get('/categories', skillController.getCategories);
router.get('/:id', skillController.getSkillDetail);

router.use(authenticate);
router.post('/assess', validate(SkillValidator.assess), skillController.assessSkills);
router.get('/gap-analysis', skillController.getGapAnalysis);
router.get('/gap-analysis/active', skillController.getGapAnalysis);

export default router;
