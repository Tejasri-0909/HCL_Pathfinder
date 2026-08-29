import { body } from 'express-validator';

export class ProgressValidator {
  static createProgress = [
    body().custom((val, { req }) => {
      const b = req.body || {};
      if (!b.courseId && !b.projectId && !b.targetId) {
        throw new Error('courseId, projectId, or targetId is required');
      }
      return true;
    }),
  ];

  static updateProgress = [
    body('completionPercentage').optional().isNumeric(),
    body('timeSpentHours').optional().isNumeric(),
    body('status').optional().isString(),
  ];
}
