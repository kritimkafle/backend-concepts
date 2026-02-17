const express = require('express');
const router = express.Router();
const { authenticate, authorize, optionalAuth } = require('../middleware/auth');

/**
 * GET /api/protected
 * Example protected route - requires authentication
 */
router.get('/protected', authenticate, (req, res) => {
  res.json({
    success: true,
    message: 'You have access to protected data!',
    user: req.user,
  });
});

/**
 * GET /api/profile
 * Get current user profile
 */
router.get('/profile', authenticate, (req, res) => {
  res.json({
    success: true,
    data: {
      userId: req.user.userId,
      email: req.user.email,
      role: req.user.role,
    },
  });
});

/**
 * GET /api/admin
 * Admin only route - requires admin role
 */
router.get('/admin', authenticate, authorize('admin'), (req, res) => {
  res.json({
    success: true,
    message: 'Welcome, admin!',
    data: {
      adminPanel: true,
      permissions: ['read', 'write', 'delete', 'manage-users'],
    },
  });
});

/**
 * GET /api/public
 * Public route with optional authentication
 */
router.get('/public', optionalAuth, (req, res) => {
  res.json({
    success: true,
    message: 'This is public data',
    authenticated: !!req.user,
    user: req.user || null,
  });
});

module.exports = router;
