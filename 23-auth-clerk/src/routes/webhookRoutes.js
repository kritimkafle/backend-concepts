const express = require('express');
const router = express.Router();
const { Webhook } = require('svix');

/**
 * POST /api/webhooks/clerk
 * Handle Clerk webhooks
 */
router.post('/clerk', express.raw({ type: 'application/json' }), async (req, res) => {
  const WEBHOOK_SECRET = process.env.CLERK_WEBHOOK_SECRET;
  
  if (!WEBHOOK_SECRET) {
    console.error('Missing CLERK_WEBHOOK_SECRET');
    return res.status(500).json({ error: 'Server misconfigured' });
  }
  
  // Get headers
  const svix_id = req.headers['svix-id'];
  const svix_timestamp = req.headers['svix-timestamp'];
  const svix_signature = req.headers['svix-signature'];
  
  if (!svix_id || !svix_timestamp || !svix_signature) {
    return res.status(400).json({ error: 'Missing svix headers' });
  }
  
  try {
    const wh = new Webhook(WEBHOOK_SECRET);
    const payload = wh.verify(req.body, {
      'svix-id': svix_id,
      'svix-timestamp': svix_timestamp,
      'svix-signature': svix_signature,
    });
    
    const { type, data } = payload;
    
    console.log(`Webhook received: ${type}`);
    
    // Handle different event types
    switch (type) {
      case 'user.created':
        console.log('New user created:', data.id);
        // Add user to your database
        // await createUserInDB(data);
        break;
        
      case 'user.updated':
        console.log('User updated:', data.id);
        // Update user in your database
        // await updateUserInDB(data);
        break;
        
      case 'user.deleted':
        console.log('User deleted:', data.id);
        // Remove user from your database
        // await deleteUserFromDB(data.id);
        break;
        
      case 'session.created':
        console.log('New session:', data.user_id);
        break;
        
      case 'session.ended':
        console.log('Session ended:', data.user_id);
        break;
        
      default:
        console.log('Unhandled event type:', type);
    }
    
    res.json({ received: true });
  } catch (error) {
    console.error('Webhook error:', error.message);
    res.status(400).json({ error: 'Webhook verification failed' });
  }
});

module.exports = router;
