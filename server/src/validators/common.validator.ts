import { body } from 'express-validator';

export class CommonValidator {
  static validateId = [
    body('id').isMongoId().withMessage('Invalid ID format')
  ];
}
