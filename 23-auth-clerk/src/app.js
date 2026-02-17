const express = require('express');
const { requireAuth, optionalAuth } = require('./middleware/auth');
const userRoutes = require('./routes/userRoutes');
const webhookRoutes = require('./routes/webhookRoutes');

const app = express();

// Webhooks need raw body - must be before express.json()
app.use('/api/webhooks', webhookRoutes);

app.use(express.json());

// Public route
app.get('/', (req, res) => {
  res.json({
    message: 'Clerk Authentication Demo API',
    setup: {
      step1: 'Create Clerk account at clerk.com',
      step2: 'Get API keys from dashboard',
      step3: 'Add keys to .env file',
      step4: 'Create frontend with Clerk React/Next.js',
    },
    endpoints: {
      public: '/api/public',
      protected: '/api/protected',
      user: '/api/user (requires auth)',
      webhooks: '/api/webhooks/clerk',
    },
  });
});

// Public endpoint (no auth required)
app.get('/api/public', (req, res) => {
  res.json({
    success: true,
    message: 'This is a public endpoint',
    timestamp: new Date().toISOString(),
  });
});

// Optional auth - returns user info if authenticated
app.get('/api/status', optionalAuth, (req, res) => {
  res.json({
    success: true,
    authenticated: !!req.auth?.userId,
    userId: req.auth?.userId || null,
  });
});

// Protected endpoint (requires authentication)
app.get('/api/protected', requireAuth, (req, res) => {
  res.json({
    success: true,
    message: 'You are authenticated!',
    auth: {
      userId: req.auth.userId,
      sessionId: req.auth.sessionId,
    },
  });
});

// Protected user routes
app.use('/api/user', requireAuth, userRoutes);

// Error handler
app.use((err, req, res, next) => {
  console.error('Error:', err);
  
  // Handle Clerk auth errors
  if (err.status === 401) {
    return res.status(401).json({
      success: false,
      error: 'Unauthorized',
      message: 'Please sign in to access this resource',
    });
  }
  
  res.status(err.statusCode || 500).json({
    success: false,
    error: err.message || 'Internal Server Error',
  });
});

module.exports = app;
