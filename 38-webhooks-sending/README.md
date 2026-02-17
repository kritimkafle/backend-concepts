# 38 - Webhooks (Sending)

## 🎯 What This Template Does

This template demonstrates implementing outgoing webhooks - sending HTTP callbacks to external services when events occur in your application.

## 📚 When To Use It

- Notifying third-party services of events
- Integration with external systems
- Payment notifications
- CI/CD triggers
- Real-time data sync

## 📦 Installation Steps

```bash
cd 38-webhooks-sending
npm install
npm run dev
```

## 📝 Key Concepts

### Sending Webhooks
```javascript
const axios = require('axios');
const crypto = require('crypto');

const sendWebhook = async (url, payload, secret) => {
  const signature = crypto
    .createHmac('sha256', secret)
    .update(JSON.stringify(payload))
    .digest('hex');

  await axios.post(url, payload, {
    headers: {
      'X-Webhook-Signature': signature,
      'Content-Type': 'application/json',
    },
  });
};
```

### Retry Logic
```javascript
const sendWithRetry = async (url, payload, maxRetries = 3) => {
  for (let attempt = 1; attempt <= maxRetries; attempt++) {
    try {
      await axios.post(url, payload);
      return;
    } catch (error) {
      if (attempt === maxRetries) throw error;
      await delay(attempt * 1000);
    }
  }
};
```

## 🛣️ API Routes

| Method | Route | Description |
|--------|-------|-------------|
| POST | /webhooks/register | Register webhook URL |
| GET | /webhooks | List registered webhooks |
| POST | /trigger/:event | Trigger an event |
| DELETE | /webhooks/:id | Remove webhook |

## 🎓 Difficulty Level

**Intermediate** - Important for integrations.
