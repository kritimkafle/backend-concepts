const express = require('express');
const router = express.Router();

/**
 * GET /api/secure
 * Test secure endpoint
 */
router.get('/secure', (req, res) => {
  res.json({
    success: true,
    message: 'This endpoint is secured with Helmet and CORS',
    security: {
      helmet: true,
      cors: true,
      rateLimiting: true,
      inputSanitization: true,
    },
  });
});

/**
 * GET /api/headers
 * Show security headers being sent
 */
router.get('/headers', (req, res) => {
  res.json({
    success: true,
    message: 'Check the response headers in your browser DevTools',
    securityHeaders: {
      'Content-Security-Policy': 'Restricts resource loading',
      'Strict-Transport-Security': 'Enforces HTTPS',
      'X-Content-Type-Options': 'Prevents MIME sniffing',
      'X-Frame-Options': 'Prevents clickjacking',
      'X-XSS-Protection': 'XSS filter',
      'Referrer-Policy': 'Controls referrer info',
    },
  });
});

/**
 * POST /api/test-input
 * Test input sanitization
 */
router.post('/test-input', (req, res) => {
  res.json({
    success: true,
    message: 'Input received and sanitized',
    received: req.body,
  });
});

/**
 * GET /api/cors-test
 * Test CORS configuration
 */
router.get('/cors-test', (req, res) => {
  res.json({
    success: true,
    origin: req.get('origin') || 'Same origin',
    corsHeaders: {
      'Access-Control-Allow-Origin': res.getHeader('Access-Control-Allow-Origin'),
      'Access-Control-Allow-Credentials': res.getHeader('Access-Control-Allow-Credentials'),
    },
  });
});

module.exports = router;
