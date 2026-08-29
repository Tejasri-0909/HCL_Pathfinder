import { Router } from 'express';
import { UserController } from '../controllers/user.controller';
import { authenticate, authorize } from '../middleware/auth.middleware';

const router = Router();
const userController = new UserController();

router.use(authenticate, authorize('admin'));
router.get('/', userController.getUsers);
router.get('/:id', userController.getUserDetail);
router.put('/:id', userController.updateUser);
router.delete('/:id', userController.deleteUser);

export default router;
