const express = require('express');
const router = express.Router();
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const { ROLES, getPermissionsForRole } = require('../config/rbac');

// Mock user store
const users = [
  { id: '1', email: 'admin@example.com', password: '$2b$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/X4.2VJXPLsG/GC.2K', role: 'super_admin', name: 'Super Admin' },
  { id: '2', email: 'editor@example.com', password: '$2b$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/X4.2VJXPLsG/GC.2K', role: 'editor', name: 'Editor User' },
  { id: '3', email: 'user@example.com', password: '$2b$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/X4.2VJXPLsG/GC.2K', role: 'user', name: 'Regular User' },
];

/**
 * POST /api/auth/login
 * Login and get token with role
 */
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    
    // For demo: password is 'password123' for all users
    const user = users.find(u => u.email === email);
    
    if (!user) {
      return res.status(401).json({
        success: false,
        error: 'Invalid credentials',
      });
    }
    
    const isValid = await bcrypt.compare(password, user.password);
    if (!isValid) {
      return res.status(401).json({
        success: false,
        error: 'Invalid credentials',
      });
    }
    
    const token = jwt.sign(
      {
        id: user.id,
        email: user.email,
        role: user.role,
        name: user.name,
      },
      process.env.JWT_SECRET,
      { expiresIn: '1h' }
    );
    
    res.json({
      success: true,
      data: {
        token,
        user: {
          id: user.id,
          email: user.email,
          name: user.name,
          role: user.role,
          permissions: getPermissionsForRole(user.role),
        },
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message,
    });
  }
});

/**
 * GET /api/auth/roles
 * List available roles (public)
 */
router.get('/roles', (req, res) => {
  res.json({
    success: true,
    data: Object.values(ROLES),
  });
});

module.exports = router;
