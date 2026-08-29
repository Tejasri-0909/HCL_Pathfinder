import { body } from 'express-validator';

export class SkillValidator {
  static assess = [
    body().isArray().withMessage('Assessment must be an array'),
    body('*.skillId').notEmpty().withMessage('Skill ID is required'),
    body('*.level').isNumeric().withMessage('Level must be numeric'),
  ];
}
