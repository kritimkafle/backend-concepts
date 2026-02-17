require('dotenv').config();
const express = require('express');
const axios = require('axios');
const crypto = require('crypto');
const { v4: uuidv4 } = require('uuid');

const app = express();
app.use(express.json());

// In-memory webhook storage
const webhooks = new Map();
const deliveryLog = [];

// Generate signature for payload
const generateSignature = (payload, secret) => {
  return crypto
    .createHmac('sha256', secret)
    .update(JSON.stringify(payload))
    .digest('hex');
};

// Send webhook with retry
const sendWebhook = async (webhook, event, data) => {
  const payload = {
    id: uuidv4(),
    event,
    data,
    timestamp: new Date().toISOString(),
  };

  const signature = generateSignature(payload, webhook.secret);
  const maxRetries = 3;
  let lastError = null;

  for (let attempt = 1; attempt <= maxRetries; attempt++) {
    try {
      const response = await axios.post(webhook.url, payload, {
        headers: {
          'Content-Type': 'application/json',
          'X-Webhook-ID': webhook.id,
          'X-Webhook-Signature': signature,
          'X-Webhook-Timestamp': payload.timestamp,
        },
        timeout: 5000,
      });

      deliveryLog.unshift({
        webhookId: webhook.id,
        event,
        status: 'success',
        statusCode: response.status,
        attempt,
        timestamp: new Date().toISOString(),
      });

      return { success: true, attempt };
    } catch (error) {
      lastError = error;
      console.log(`Webhook delivery attempt ${attempt} failed: ${error.message}`);
      
      if (attempt < maxRetries) {
        await new Promise(resolve => setTimeout(resolve, attempt * 1000));
      }
    }
  }

  deliveryLog.unshift({
    webhookId: webhook.id,
    event,
    status: 'failed',
    error: lastError?.message,
    attempts: maxRetries,
    timestamp: new Date().toISOString(),
  });

  return { success: false, error: lastError?.message };
};

app.get('/', (req, res) => {
  res.json({
    message: 'Webhooks (Sending) Demo',
    endpoints: {
      'POST /webhooks/register': 'Register webhook { url, events, secret? }',
      'GET /webhooks': 'List registered webhooks',
      'DELETE /webhooks/:id': 'Remove webhook',
      'POST /trigger/:event': 'Trigger event { data }',
      'GET /webhooks/log': 'View delivery log',
    },
    events: ['user.created', 'user.updated', 'order.placed', 'payment.received'],
  });
});

// Register webhook
app.post('/webhooks/register', (req, res) => {
  const { url, events, secret } = req.body;

  if (!url || !events || !Array.isArray(events)) {
    return res.status(400).json({ error: 'url and events[] required' });
  }

  const webhook = {
    id: uuidv4(),
    url,
    events,
    secret: secret || uuidv4(),
    createdAt: new Date().toISOString(),
    active: true,
  };

  webhooks.set(webhook.id, webhook);

  res.status(201).json({
    success: true,
    webhook: {
      id: webhook.id,
      url: webhook.url,
      events: webhook.events,
      secret: webhook.secret,
    },
    message: 'Store the secret securely - you need it to verify signatures',
  });
});

// List webhooks
app.get('/webhooks', (req, res) => {
  const list = Array.from(webhooks.values()).map(w => ({
    id: w.id,
    url: w.url,
    events: w.events,
    active: w.active,
    createdAt: w.createdAt,
  }));

  res.json({ webhooks: list });
});

// Delete webhook
app.delete('/webhooks/:id', (req, res) => {
  const { id } = req.params;

  if (!webhooks.has(id)) {
    return res.status(404).json({ error: 'Webhook not found' });
  }

  webhooks.delete(id);
  res.json({ success: true, message: 'Webhook removed' });
});

// Trigger event
app.post('/trigger/:event', async (req, res) => {
  const { event } = req.params;
  const { data } = req.body;

  // Find webhooks subscribed to this event
  const subscribedWebhooks = Array.from(webhooks.values()).filter(
    w => w.active && w.events.includes(event)
  );

  if (subscribedWebhooks.length === 0) {
    return res.json({ message: 'No webhooks subscribed to this event', event });
  }

  // Send to all subscribed webhooks
  const results = await Promise.all(
    subscribedWebhooks.map(webhook => sendWebhook(webhook, event, data))
  );

  res.json({
    event,
    webhooksNotified: subscribedWebhooks.length,
    results: results.map((r, i) => ({
      webhookId: subscribedWebhooks[i].id,
      ...r,
    })),
  });
});

// View delivery log
app.get('/webhooks/log', (req, res) => {
  res.json({ log: deliveryLog.slice(0, 50) });
});

// Test endpoint (receives webhooks for testing)
app.post('/test-receiver', (req, res) => {
  console.log('📩 Received webhook:', JSON.stringify(req.body, null, 2));
  console.log('📝 Headers:', {
    signature: req.headers['x-webhook-signature'],
    timestamp: req.headers['x-webhook-timestamp'],
  });
  res.json({ received: true });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`));
