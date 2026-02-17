const express = require('express');
const router = express.Router();
const stripeService = require('../services/stripeService');

/**
 * POST /api/checkout/session
 * Create a one-time payment checkout session
 */
router.post('/session', async (req, res) => {
  try {
    const { items, email } = req.body;
    
    if (!items || !items.length) {
      return res.status(400).json({
        success: false,
        error: 'Items are required',
      });
    }
    
    // Transform items to Stripe line items
    const lineItems = items.map(item => ({
      price_data: {
        currency: 'usd',
        product_data: {
          name: item.name,
          description: item.description,
        },
        unit_amount: Math.round(item.price * 100), // Convert to cents
      },
      quantity: item.quantity || 1,
    }));
    
    const session = await stripeService.createCheckoutSession({
      lineItems,
      customerEmail: email,
      metadata: {
        orderId: `order_${Date.now()}`,
      },
    });
    
    res.json({
      success: true,
      sessionId: session.id,
      url: session.url,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message,
    });
  }
});

/**
 * POST /api/checkout/subscription
 * Create a subscription checkout session
 */
router.post('/subscription', async (req, res) => {
  try {
    const { priceId, email, trialDays } = req.body;
    
    if (!priceId) {
      return res.status(400).json({
        success: false,
        error: 'Price ID is required',
      });
    }
    
    const session = await stripeService.createSubscriptionSession({
      priceId,
      customerEmail: email,
      trialDays: trialDays || 0,
    });
    
    res.json({
      success: true,
      sessionId: session.id,
      url: session.url,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message,
    });
  }
});

/**
 * GET /api/checkout/session/:sessionId
 * Get checkout session details
 */
router.get('/session/:sessionId', async (req, res) => {
  try {
    const session = await stripeService.retrieveSession(req.params.sessionId);
    
    res.json({
      success: true,
      data: {
        id: session.id,
        status: session.status,
        paymentStatus: session.payment_status,
        customer: session.customer,
        amountTotal: session.amount_total / 100,
        currency: session.currency,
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
 * POST /api/checkout/payment-intent
 * Create a payment intent for custom flows
 */
router.post('/payment-intent', async (req, res) => {
  try {
    const { amount, currency = 'usd' } = req.body;
    
    if (!amount) {
      return res.status(400).json({
        success: false,
        error: 'Amount is required',
      });
    }
    
    const paymentIntent = await stripeService.createPaymentIntent(amount, currency);
    
    res.json({
      success: true,
      clientSecret: paymentIntent.client_secret,
      paymentIntentId: paymentIntent.id,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message,
    });
  }
});

module.exports = router;
