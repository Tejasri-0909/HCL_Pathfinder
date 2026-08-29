import { body } from 'express-validator';

export class LearningPathValidator {
  static updatePath = [
    body('title').optional().isString(),
  ];

  static updateNodeStatus = [
    body('status').isIn(['locked', 'unlocked', 'in_progress', 'completed']).withMessage('Invalid status'),
  ];
}
