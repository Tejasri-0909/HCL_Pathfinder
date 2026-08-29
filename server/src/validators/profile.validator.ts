import { body } from 'express-validator';

export class ProfileValidator {
  static updateProfile = [
    body('interests').optional().isArray(),
    body('learningStyle').optional().isString(),
    body('availableHours').optional().isNumeric(),
    body('education').optional().isArray(),
    body('currentRole').optional().isString(),
    body('targetRole').optional().isString(),
    body('bio').optional().isString(),
  ];

  static updateSkills = [
    body().custom((value, { req }) => {
      const skillsArray = Array.isArray(req.body) ? req.body : req.body?.currentSkills || req.body?.skills;
      if (!Array.isArray(skillsArray)) {
        throw new Error('Skills must be an array');
      }
      return true;
    }),
  ];
}
