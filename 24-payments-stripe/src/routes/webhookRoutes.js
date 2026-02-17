const express = require('express');
const router = express.Router();
const stripe = require('../config/stripe');

/**
 * POST /api/webhooks/stripe
 * Handle Stripe webhooks
 */
router.post('/stripe', express.raw({ type: 'application/json' }), async (req, res) => {
  const sig = req.headers['stripe-signature'];
  const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;
  
  if (!webhookSecret) {
    console.error('Missing STRIPE_WEBHOOK_SECRET');
    return res.status(500).json({ error: 'Server misconfigured' });
  }
  
  let event;
  
  try {
    event = stripe.webhooks.constructEvent(req.body, sig, webhookSecret);
  } catch (err) {
    console.error('Webhook signature verification failed:', err.message);
    return res.status(400).json({ error: 'Webhook signature verification failed' });
  }
  
  console.log(`Webhook received: ${event.type}`);
  
  // Handle different event types
  try {
    switch (event.type) {
      // Checkout completed
      case 'checkout.session.completed': {
        const session = event.data.object;
        console.log('Checkout completed:', session.id);
        
        // Fulfill order
        // await fulfillOrder(session);
        
        // Send confirmation email
        // await sendConfirmationEmail(session.customer_email);
        break;
      }
      
      // Payment succeeded
      case 'payment_intent.succeeded': {
        const paymentIntent = event.data.object;
        console.log('Payment succeeded:', paymentIntent.id);
        break;
      }
      
      // Payment failed
      case 'payment_intent.payment_failed': {
        const paymentIntent = event.data.object;
        console.log('Payment failed:', paymentIntent.id);
        
        // Notify customer
        // await sendPaymentFailedEmail(paymentIntent);
        break;
      }
      
      // Subscription created
      case 'customer.subscription.created': {
        const subscription = event.data.object;
        console.log('Subscription created:', subscription.id);
        
        // Update user's subscription status in DB
        // await updateUserSubscription(subscription.customer, subscription);
        break;
      }
      
      // Subscription updated
      case 'customer.subscription.updated': {
        const subscription = event.data.object;
        console.log('Subscription updated:', subscription.id);
        
        // Update user's subscription status
        // await updateUserSubscription(subscription.customer, subscription);
        break;
      }
      
      // Subscription cancelled
      case 'customer.subscription.deleted': {
        const subscription = event.data.object;
        console.log('Subscription cancelled:', subscription.id);
        
        // Revoke access
        // await revokeSubscriptionAccess(subscription.customer);
        break;
      }
      
      // Invoice paid
      case 'invoice.paid': {
        const invoice = event.data.object;
        console.log('Invoice paid:', invoice.id);
        
        // Record payment
        // await recordPayment(invoice);
        break;
      }
      
      // Invoice payment failed
      case 'invoice.payment_failed': {
        const invoice = event.data.object;
        console.log('Invoice payment failed:', invoice.id);
        
        // Notify customer
        // await sendInvoiceFailedEmail(invoice);
        break;
      }
      
      default:
        console.log(`Unhandled event type: ${event.type}`);
    }
    
    res.json({ received: true });
  } catch (error) {
    console.error('Webhook handler error:', error);
    res.status(500).json({ error: 'Webhook handler error' });
  }
});

module.exports = router;
