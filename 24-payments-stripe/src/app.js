const express = require('express');
const checkoutRoutes = require('./routes/checkoutRoutes');
const customerRoutes = require('./routes/customerRoutes');
const webhookRoutes = require('./routes/webhookRoutes');

const app = express();

// Webhooks need raw body - must be before express.json()
app.use('/api/webhooks', webhookRoutes);

app.use(express.json());

app.get('/', (req, res) => {
  res.json({
    message: 'Stripe Payments Demo API',
    setup: {
      step1: 'Create Stripe account at stripe.com',
      step2: 'Get API keys from dashboard',
      step3: 'Add keys to .env file',
      step4: 'Create products/prices in Stripe Dashboard',
      step5: 'Set up webhooks for production',
    },
    endpoints: {
      checkout: {
        'Create session': 'POST /api/checkout/session',
        'Create subscription': 'POST /api/checkout/subscription',
        'Get session': 'GET /api/checkout/session/:id',
        'Create payment intent': 'POST /api/checkout/payment-intent',
      },
      customer: {
        'Create customer': 'POST /api/customer/create',
        'Customer portal': 'POST /api/customer/portal',
        'Get invoices': 'GET /api/customer/:id/invoices',
        'Get subscription': 'GET /api/customer/:id/subscription',
        'Cancel subscription': 'POST /api/customer/subscription/cancel',
      },
      webhooks: 'POST /api/webhooks/stripe',
    },
    testCards: {
      success: '4242 4242 4242 4242',
      decline: '4000 0000 0000 0002',
      requires3DS: '4000 0025 0000 3155',
    },
  });
});

app.use('/api/checkout', checkoutRoutes);
app.use('/api/customer', customerRoutes);

// Error handler
app.use((err, req, res, next) => {
  console.error('Error:', err);
  res.status(err.statusCode || 500).json({
    success: false,
    error: err.message || 'Internal Server Error',
  });
});

module.exports = app;
