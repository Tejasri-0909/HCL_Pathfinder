import { Router } from 'express';
import { CourseController } from '../controllers/course.controller';

const router = Router();
const courseController = new CourseController();

router.get('/', courseController.getCourses);
router.get('/search', courseController.searchCourses);
router.get('/:id', courseController.getCourseDetail);
router.get('/:id/prerequisites', courseController.getPrerequisites);

export default router;
