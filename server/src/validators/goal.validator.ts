import { body } from 'express-validator';

export class GoalValidator {
  static createGoal = [
    body('title').notEmpty().withMessage('Title is required'),
    body('careerPath').notEmpty().withMessage('Career path is required'),
    body('targetRole').notEmpty().withMessage('Target role is required'),
    body('requiredSkills').optional().isArray().withMessage('Required skills must be an array'),
    body('targetDate').optional().isISO8601().withMessage('Valid target date is required'),
    body('priority').optional().isString(),
  ];

  static updateGoal = [
    body('title').optional().notEmpty(),
    body('careerPath').optional().notEmpty(),
    body('targetRole').optional().notEmpty(),
    body('requiredSkills').optional().isArray(),
    body('targetDate').optional().isISO8601(),
    body('priority').optional().isString(),
  ];
}
