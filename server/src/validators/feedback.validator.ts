import { body } from 'express-validator';

export class FeedbackValidator {
  static submitFeedback = [
    body('targetType').isIn(['course', 'project', 'platform']).withMessage('Invalid target type'),
    body('targetId').optional().isString(),
    body('rating').isInt({ min: 1, max: 5 }).withMessage('Rating must be between 1 and 5'),
    body('comment').optional().isString(),
    body('tags').optional().isArray(),
  ];
}
