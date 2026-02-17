const express = require('express');
const router = express.Router();
const stripeService = require('../services/stripeService');

/**
 * POST /api/customer/create
 * Create or get a customer
 */
router.post('/create', async (req, res) => {
  try {
    const { email, name } = req.body;
    
    if (!email) {
      return res.status(400).json({
        success: false,
        error: 'Email is required',
      });
    }
    
    const customer = await stripeService.getOrCreateCustomer(email, name);
    
    res.json({
      success: true,
      data: {
        id: customer.id,
        email: customer.email,
        name: customer.name,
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
 * POST /api/customer/portal
 * Create a customer portal session
 */
router.post('/portal', async (req, res) => {
  try {
    const { customerId, returnUrl } = req.body;
    
    if (!customerId) {
      return res.status(400).json({
        success: false,
        error: 'Customer ID is required',
      });
    }
    
    const session = await stripeService.createPortalSession(customerId, returnUrl);
    
    res.json({
      success: true,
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
 * GET /api/customer/:customerId/invoices
 * Get customer invoices
 */
router.get('/:customerId/invoices', async (req, res) => {
  try {
    const invoices = await stripeService.listInvoices(req.params.customerId);
    
    res.json({
      success: true,
      data: invoices.map(inv => ({
        id: inv.id,
        status: inv.status,
        amount: inv.amount_due / 100,
        currency: inv.currency,
        created: inv.created,
        invoiceUrl: inv.hosted_invoice_url,
        pdfUrl: inv.invoice_pdf,
      })),
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message,
    });
  }
});

/**
 * GET /api/customer/:customerId/subscription
 * Get customer's active subscription
 */
router.get('/:customerId/subscription', async (req, res) => {
  try {
    const stripe = require('../config/stripe');
    const subscriptions = await stripe.subscriptions.list({
      customer: req.params.customerId,
      status: 'active',
      limit: 1,
    });
    
    if (subscriptions.data.length === 0) {
      return res.json({
        success: true,
        data: null,
        message: 'No active subscription',
      });
    }
    
    const sub = subscriptions.data[0];
    
    res.json({
      success: true,
      data: {
        id: sub.id,
        status: sub.status,
        currentPeriodEnd: sub.current_period_end,
        cancelAtPeriodEnd: sub.cancel_at_period_end,
        plan: {
          id: sub.items.data[0].price.id,
          amount: sub.items.data[0].price.unit_amount / 100,
          interval: sub.items.data[0].price.recurring.interval,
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
 * POST /api/customer/subscription/cancel
 * Cancel a subscription
 */
router.post('/subscription/cancel', async (req, res) => {
  try {
    const { subscriptionId, immediately = false } = req.body;
    
    if (!subscriptionId) {
      return res.status(400).json({
        success: false,
        error: 'Subscription ID is required',
      });
    }
    
    const subscription = await stripeService.cancelSubscription(subscriptionId, immediately);
    
    res.json({
      success: true,
      message: immediately ? 'Subscription cancelled' : 'Subscription will cancel at period end',
      data: {
        id: subscription.id,
        status: subscription.status,
        cancelAtPeriodEnd: subscription.cancel_at_period_end,
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message,
    });
  }
});

module.exports = router;
