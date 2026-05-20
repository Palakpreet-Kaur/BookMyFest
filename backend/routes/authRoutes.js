import express from 'express';
import { register, login, googleLogin, deleteUser, googleAuth } from '../controllers/authController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

// @desc    Register a new user
// @route   POST /api/auth/register
// @access  Public
router.post('/register', register);

// @desc    Auth user & get token
// @route   POST /api/auth/login
// @access  Public
router.post('/login', login);

// @desc    Google auth / sign in
// @route   POST /api/auth/google
// @access  Public
router.post('/google', googleAuth);

// @desc    Delete user account
// @route   DELETE /api/auth/delete
// @access  Private
router.delete('/delete', protect, deleteUser);

export default router;
