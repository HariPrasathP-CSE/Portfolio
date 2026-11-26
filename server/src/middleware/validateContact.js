import { body, validationResult } from 'express-validator';

export function honeypotGuard(req, res, next) {
  if (req.body?.website && String(req.body.website).trim().length > 0) {
    return res.status(200).json({
      success: true,
      message: 'Thanks! Your message has been sent.',
    });
  }
  return next();
}

export const validateContactRules = [
  body('name')
    .trim()
    .notEmpty()
    .withMessage('Name is required')
    .escape()
    .isLength({ max: 100 })
    .withMessage('Name must be at most 100 characters'),
  body('email')
    .trim()
    .notEmpty()
    .withMessage('Email is required')
    .isEmail()
    .withMessage('Please provide a valid email address')
    .isLength({ max: 254 })
    .withMessage('Email must be at most 254 characters')
    .toLowerCase(),
  body('subject')
    .trim()
    .notEmpty()
    .withMessage('Subject is required')
    .escape()
    .isLength({ max: 150 })
    .withMessage('Subject must be at most 150 characters'),
  body('message')
    .trim()
    .notEmpty()
    .withMessage('Message is required')
    .escape()
    .isLength({ max: 2000 })
    .withMessage('Message must be at most 2000 characters'),
];

export function handleValidationErrors(req, res, next) {
  const errors = validationResult(req);

  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      message: 'Validation failed',
      errors: errors.array().map((err) => ({
        field: err.path,
        message: err.msg,
      })),
    });
  }

  return next();
}
