const express = require('express');
const router = express.Router();
const { authenticate } = require('../middleware/authenticate');
const { requirePermission, requireMinRole } = require('../middleware/authorize');
const { PERMISSIONS, ROLES } = require('../config/rbac');

/**
 * GET /api/admin/dashboard
 * Admin access required
 */
router.get('/dashboard', authenticate, requirePermission(PERMISSIONS.ADMIN_ACCESS), (req, res) => {
  res.json({
    success: true,
    data: {
      message: 'Welcome to admin dashboard',
      user: req.user,
      stats: {
        totalUsers: 100,
        totalPosts: 50,
        activeUsers: 25,
      },
    },
  });
});

/**
 * GET /api/admin/analytics
 * Admin analytics permission required
 */
router.get('/analytics', authenticate, requirePermission(PERMISSIONS.ADMIN_ANALYTICS), (req, res) => {
  res.json({
    success: true,
    data: {
      pageViews: 10000,
      uniqueVisitors: 5000,
      bounceRate: 0.45,
      avgSessionDuration: '2m 30s',
    },
  });
});

/**
 * GET /api/admin/settings
 * Admin settings permission required
 */
router.get('/settings', authenticate, requirePermission(PERMISSIONS.ADMIN_SETTINGS), (req, res) => {
  res.json({
    success: true,
    data: {
      siteName: 'RBAC Demo',
      maintenanceMode: false,
      registrationEnabled: true,
    },
  });
});

/**
 * PUT /api/admin/settings
 * Admin settings permission required
 */
router.put('/settings', authenticate, requirePermission(PERMISSIONS.ADMIN_SETTINGS), (req, res) => {
  res.json({
    success: true,
    message: 'Settings updated',
    data: req.body,
  });
});

/**
 * GET /api/admin/users
 * User read permission required
 */
router.get('/users', authenticate, requirePermission(PERMISSIONS.USERS_READ), (req, res) => {
  res.json({
    success: true,
    data: [
      { id: '1', email: 'admin@example.com', role: 'super_admin' },
      { id: '2', email: 'editor@example.com', role: 'editor' },
      { id: '3', email: 'user@example.com', role: 'user' },
    ],
  });
});

/**
 * PUT /api/admin/users/:id/role
 * Manage roles permission required
 */
router.put('/users/:id/role', authenticate, requirePermission(PERMISSIONS.USERS_MANAGE_ROLES), (req, res) => {
  const { role } = req.body;
  
  if (!Object.values(ROLES).includes(role)) {
    return res.status(400).json({
      success: false,
      error: 'Invalid role',
      validRoles: Object.values(ROLES),
    });
  }
  
  res.json({
    success: true,
    message: `User ${req.params.id} role updated to ${role}`,
  });
});

module.exports = router;
