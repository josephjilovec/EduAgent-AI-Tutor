/**
 * Request Validation Middleware
 * 
 * Validates incoming requests using express-validator.
 * Ensures all required fields are present and properly formatted.
 */

import { body, validationResult, ValidationChain } from 'express-validator';
import { Request, Response, NextFunction } from 'express';
import { ValidationError } from '../../../shared/errors/AppError';

/**
 * Validation rules for chat request
 */
export const validateChatRequest: ValidationChain[] = [
  body('message')
    .isString().bail().trim()
    .notEmpty()
    .withMessage('Message is required')
    .isString()
    .withMessage('Message must be a string')
    .isLength({ min: 1, max: 5000 })
    .withMessage('Message must be between 1 and 5000 characters'),
  
  body('conversationHistory')
    .optional()
    .isArray({ max: 50 })
    .withMessage('Conversation history must be an array'),
  
  body('conversationHistory.*.role')
    .isIn(['user', 'assistant'])
    .withMessage('Invalid message role'),
  
  body('conversationHistory.*.content')
    .isString().bail().isLength({ min: 1, max: 10000 })
    .withMessage('Message content must be a string of 1–10000 characters'),
  
  body('subject')
    .optional()
    .trim()
    .isString()
    .withMessage('Subject must be a string')
    .isLength({ max: 200 })
    .withMessage('Subject must not exceed 200 characters'),
  
  body('topic')
    .optional()
    .trim()
    .isString()
    .withMessage('Topic must be a string')
    .isLength({ max: 200 })
    .withMessage('Topic must not exceed 200 characters')
];

/**
 * Middleware to check validation results
 * 
 * @param req - Express request
 * @param res - Express response
 * @param next - Express next function
 */
export function checkValidation(
  req: Request,
  _res: Response,
  next: NextFunction
): void {
  const errors = validationResult(req);
  
  if (!errors.isEmpty()) {
    const errorMessages = errors.array().map(err => {
      return err.type === 'field' ? `${err.path}: ${err.msg}` : String(err.msg);
    }).join(', ');

    throw new ValidationError(errorMessages);
  }
  
  next();
}

