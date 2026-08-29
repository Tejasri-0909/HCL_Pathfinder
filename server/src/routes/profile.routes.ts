import { Router } from 'express';
import { ProfileController } from '../controllers/profile.controller';
import { authenticate } from '../middleware/auth.middleware';
import { validate } from '../middleware/validation.middleware';
import { ProfileValidator } from '../validators/profile.validator';

const router = Router();
const profileController = new ProfileController();

router.use(authenticate);
router.get('/', profileController.getProfile);
router.put('/', validate(ProfileValidator.updateProfile), profileController.updateProfile);
router.put('/skills', validate(ProfileValidator.updateSkills), profileController.updateSkills);
router.get('/summary', profileController.getSummary);

export default router;
