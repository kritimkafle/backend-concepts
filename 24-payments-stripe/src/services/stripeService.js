/**
 * Stripe Service
 * 
 * Business logic for payment operations
 */

const stripe = require('../config/stripe');

const stripeService = {
  /**
   * Create a checkout session for one-time payment
   */
  async createCheckoutSession(options) {
    const {
      lineItems,
      customerId,
      customerEmail,
      metadata = {},
    } = options;
    
    const sessionParams = {
      payment_method_types: ['card'],
      line_items: lineItems,
      mode: 'payment',
      success_url: `${process.env.SUCCESS_URL}?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: process.env.CANCEL_URL,
      metadata,
    };
    
    if (customerId) {
      sessionParams.customer = customerId;
    } else if (customerEmail) {
      sessionParams.customer_email = customerEmail;
    }
    
    const session = await stripe.checkout.sessions.create(sessionParams);
    return session;
  },
  
  /**
   * Create a subscription checkout session
   */
  async createSubscriptionSession(options) {
    const {
      priceId,
      customerId,
      customerEmail,
      trialDays = 0,
      metadata = {},
    } = options;
    
    const sessionParams = {
      payment_method_types: ['card'],
      line_items: [
        {
          price: priceId,
          quantity: 1,
        },
      ],
      mode: 'subscription',
      success_url: `${process.env.SUCCESS_URL}?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: process.env.CANCEL_URL,
      metadata,
    };
    
    if (customerId) {
      sessionParams.customer = customerId;
    } else if (customerEmail) {
      sessionParams.customer_email = customerEmail;
    }
    
    if (trialDays > 0) {
      sessionParams.subscription_data = {
        trial_period_days: trialDays,
      };
    }
    
    const session = await stripe.checkout.sessions.create(sessionParams);
    return session;
  },
  
  /**
   * Create or get customer
   */
  async getOrCreateCustomer(email, name) {
    // Check if customer exists
    const customers = await stripe.customers.list({
      email,
      limit: 1,
    });
    
    if (customers.data.length > 0) {
      return customers.data[0];
    }
    
    // Create new customer
    const customer = await stripe.customers.create({
      email,
      name,
    });
    
    return customer;
  },
  
  /**
   * Create customer portal session
   */
  async createPortalSession(customerId, returnUrl) {
    const session = await stripe.billingPortal.sessions.create({
      customer: customerId,
      return_url: returnUrl || process.env.CLIENT_URL,
    });
    
    return session;
  },
  
  /**
   * Get subscription
   */
  async getSubscription(subscriptionId) {
    const subscription = await stripe.subscriptions.retrieve(subscriptionId);
    return subscription;
  },
  
  /**
   * Cancel subscription
   */
  async cancelSubscription(subscriptionId, immediately = false) {
    if (immediately) {
      const subscription = await stripe.subscriptions.cancel(subscriptionId);
      return subscription;
    }
    
    // Cancel at period end
    const subscription = await stripe.subscriptions.update(subscriptionId, {
      cancel_at_period_end: true,
    });
    
    return subscription;
  },
  
  /**
   * Create payment intent (for custom payment flows)
   */
  async createPaymentIntent(amount, currency = 'usd', metadata = {}) {
    const paymentIntent = await stripe.paymentIntents.create({
      amount: Math.round(amount * 100), // Convert to cents
      currency,
      metadata,
    });
    
    return paymentIntent;
  },
  
  /**
   * Retrieve checkout session
   */
  async retrieveSession(sessionId) {
    const session = await stripe.checkout.sessions.retrieve(sessionId, {
      expand: ['line_items', 'customer', 'subscription'],
    });
    
    return session;
  },
  
  /**
   * List customer invoices
   */
  async listInvoices(customerId) {
    const invoices = await stripe.invoices.list({
      customer: customerId,
      limit: 10,
    });
    
    return invoices.data;
  },
  
  /**
   * Create refund
   */
  async createRefund(paymentIntentId, amount) {
    const refundParams = {
      payment_intent: paymentIntentId,
    };
    
    if (amount) {
      refundParams.amount = Math.round(amount * 100);
    }
    
    const refund = await stripe.refunds.create(refundParams);
    return refund;
  },
};

module.exports = stripeService;
