const express = require('express');
const router = express.Router();
const { authLimiter, registrationLimiter } = require('../middleware/rateLimiters');

/**
 * POST /api/auth/login
 * Strict rate limiting: 5 attempts per 15 minutes
 */
router.post('/login', authLimiter, (req, res) => {
  const { email, password } = req.body;
  
  // Simulate login (in real app, verify credentials)
  if (email === 'user@example.com' && password === 'password123') {
    res.json({
      success: true,
      message: 'Login successful',
      token: 'fake-jwt-token',
    });
  } else {
    res.status(401).json({
      success: false,
      error: 'Invalid credentials',
    });
  }
});

/**
 * POST /api/auth/register
 * Very strict: 3 registrations per hour
 */
router.post('/register', registrationLimiter, (req, res) => {
  const { email, password, name } = req.body;
  
  res.status(201).json({
    success: true,
    message: 'Registration successful',
    user: { email, name },
  });
});

/**
 * POST /api/auth/forgot-password
 * Prevent abuse of password reset
 */
router.post('/forgot-password', authLimiter, (req, res) => {
  const { email } = req.body;
  
  res.json({
    success: true,
    message: 'If the email exists, a reset link will be sent.',
  });
});

module.exports = router;
