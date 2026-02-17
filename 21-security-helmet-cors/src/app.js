const express = require('express');
const { helmetConfig, corsConfig, rateLimitConfig } = require('./config/security');
const { sanitizeInput, hppProtection } = require('./middleware/security');
const securityRoutes = require('./routes/securityRoutes');

const app = express();

// ===========================================
// SECURITY MIDDLEWARE (ORDER MATTERS!)
// ===========================================

// 1. Helmet - Security headers
app.use(helmetConfig);

// 2. CORS - Cross-origin resource sharing
app.use(corsConfig);

// 3. Rate limiting
app.use(rateLimitConfig);

// 4. Body parser with size limit
app.use(express.json({ limit: '10kb' }));
app.use(express.urlencoded({ extended: true, limit: '10kb' }));

// 5. HPP - Prevent HTTP Parameter Pollution
app.use(hppProtection);

// 6. Input sanitization
app.use(sanitizeInput);

// ===========================================
// ROUTES
// ===========================================

app.get('/', (req, res) => {
  res.json({
    message: 'Security Best Practices Demo',
    securityFeatures: {
      helmet: 'HTTP security headers',
      cors: 'Cross-origin resource sharing',
      rateLimiting: 'Request rate limiting',
      hpp: 'HTTP Parameter Pollution prevention',
      sanitization: 'Input sanitization',
      bodyLimit: 'Request body size limit (10kb)',
    },
    endpoints: {
      test: '/api/secure',
      headers: '/api/headers',
      corsTest: '/api/cors-test',
      testInput: 'POST /api/test-input',
    },
    tips: [
      'Check response headers in browser DevTools',
      'Try cross-origin requests to test CORS',
      'Send many requests quickly to test rate limiting',
    ],
  });
});

app.use('/api', securityRoutes);

// Error handler
app.use((err, req, res, next) => {
  if (err.message === 'Not allowed by CORS') {
    return res.status(403).json({
      success: false,
      error: 'CORS policy: Origin not allowed',
    });
  }
  
  res.status(err.statusCode || 500).json({
    success: false,
    error: process.env.NODE_ENV === 'production' 
      ? 'Internal Server Error' 
      : err.message,
  });
});

module.exports = app;
