import express from 'express';
import { createRegistration, getUserRegistrations } from '../controllers/registrationController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

// @desc    Register for an event
// @route   POST /api/registrations
// @access  Private
router.post('/', protect, createRegistration);

// @desc    Get user registrations
// @route   GET /api/registrations
// @access  Private
router.get('/', protect, getUserRegistrations);

export default router;
