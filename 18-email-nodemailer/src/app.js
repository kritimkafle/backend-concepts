const express = require('express');
const emailRoutes = require('./routes/emailRoutes');

const app = express();

app.use(express.json());

app.get('/', (req, res) => {
  res.json({
    message: 'Email Service Demo API',
    features: [
      'HTML email templates',
      'Welcome emails',
      'Password reset',
      'Email verification',
      'Order confirmation',
    ],
    endpoints: {
      verify: 'GET /api/email/verify',
      send: 'POST /api/email/send',
      welcome: 'POST /api/email/welcome',
      resetPassword: 'POST /api/email/reset-password',
      verifyEmail: 'POST /api/email/verify-email',
      orderConfirmation: 'POST /api/email/order-confirmation',
    },
    testWith: {
      ethereal: 'Create test account at ethereal.email',
      gmail: 'Use app password with smtp.gmail.com',
    },
  });
});

app.use('/api/email', emailRoutes);

// Error handler
app.use((err, req, res, next) => {
  console.error('Error:', err);
  res.status(err.statusCode || 500).json({
    success: false,
    error: err.message || 'Internal Server Error',
  });
});

module.exports = app;
