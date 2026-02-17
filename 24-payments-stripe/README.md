# 24 - Payments with Stripe

## 🎯 What This Template Does

This template demonstrates payment integration with Stripe, including one-time payments, subscriptions, webhooks, and customer management.

## 📚 When To Use It

- E-commerce checkout
- SaaS subscription billing
- Donation platforms
- Marketplace payments
- Any payment processing needs

## 🔧 How It Works Internally

1. **Stripe SDK**: Initialize with secret key
2. **Checkout Sessions**: Create payment pages
3. **Webhooks**: Handle payment events
4. **Customer Portal**: Manage subscriptions

### Payment Flow:
```
Create Session → Redirect to Stripe → Customer Pays → Webhook → Fulfill Order
```

## 📦 Installation Steps

```bash
cd 24-payments-stripe
npm install
# Add Stripe keys to .env
npm run dev
```

## 🔐 Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `STRIPE_SECRET_KEY` | Stripe secret key | Yes |
| `STRIPE_PUBLISHABLE_KEY` | Stripe publishable key | Yes |
| `STRIPE_WEBHOOK_SECRET` | Webhook signing secret | Yes |
| `STRIPE_PRICE_ID` | Subscription price ID | For subscriptions |

## 🛣️ Example API Routes

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/checkout/session` | Create checkout |
| POST | `/api/checkout/subscription` | Create subscription |
| POST | `/api/webhooks/stripe` | Stripe webhooks |
| GET | `/api/customer/portal` | Customer portal |

## 📝 Key Concepts

### Create Checkout Session
```javascript
const session = await stripe.checkout.sessions.create({
  payment_method_types: ['card'],
  line_items: [{ price: 'price_xxx', quantity: 1 }],
  mode: 'payment',
  success_url: 'https://example.com/success',
  cancel_url: 'https://example.com/cancel',
});
```

### Handle Webhook
```javascript
const event = stripe.webhooks.constructEvent(
  body, signature, webhookSecret
);
if (event.type === 'checkout.session.completed') {
  // Fulfill order
}
```

## 🎓 Difficulty Level

**Advanced** - Critical for monetization.
