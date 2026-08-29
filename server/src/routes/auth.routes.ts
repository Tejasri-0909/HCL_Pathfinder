import { Router } from 'express';
import { AuthController } from '../controllers/auth.controller';
import { validate } from '../middleware/validation.middleware';
import { AuthValidator } from '../validators/auth.validator';
import { authenticate } from '../middleware/auth.middleware';

const router = Router();
const authController = new AuthController();

router.post('/register', validate(AuthValidator.register), authController.register);
router.post('/login', validate(AuthValidator.login), authController.login);
router.post('/logout', authController.logout);
router.post('/refresh', authController.refreshToken);
router.get('/me', authenticate, authController.getCurrentUser);
router.put('/change-password', authenticate, validate(AuthValidator.changePassword), authController.changePassword);

export default router;
