import { Router } from 'express';
import { submitContact } from '../controllers/contactController.js';
import { contactRateLimiter } from '../middleware/rateLimiter.js';
import {
  handleValidationErrors,
  honeypotGuard,
  validateContactRules,
} from '../middleware/validateContact.js';

const router = Router();

router.post(
  '/',
  contactRateLimiter,
  honeypotGuard,
  validateContactRules,
  handleValidationErrors,
  submitContact
);

export default router;
