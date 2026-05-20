import express from 'express';
import { createFest, getAllFests, getOrganizerFests, deleteFest } from '../controllers/festController.js';
import { protect } from '../middleware/authMiddleware.js';
import { isOrganizer } from '../middleware/organizerMiddleware.js';

const router = express.Router();

// @desc    Create a new Fest
// @route   POST /api/fests
// @access  Private/Organizer
router.post('/', protect, isOrganizer, createFest);

// @desc    Get all Fests
// @route   GET /api/fests
// @access  Public
router.get('/', getAllFests);

// @desc    Get Fests by Organizer
// @route   GET /api/fests/myfests
// @access  Private/Organizer
router.get('/myfests', protect, isOrganizer, getOrganizerFests);

// @desc    Delete a Fest
// @route   DELETE /api/fests/:id
// @access  Private/Organizer
router.delete('/:id', protect, isOrganizer, deleteFest);

export default router;
