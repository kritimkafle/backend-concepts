# 44 - Feature Flags

## 🎯 What This Template Does

This template demonstrates feature flags (feature toggles) for controlling feature rollout, A/B testing, and gradual releases without deploying new code.

## 📚 When To Use It

- Gradual feature rollout
- A/B testing
- Kill switches
- Canary releases
- Beta features for specific users

## 📦 Installation Steps

```bash
cd 44-feature-flags
npm install
npm run dev
```

## 📝 Key Concepts

### Feature Flag Check
```javascript
if (featureFlags.isEnabled('newCheckout', userId)) {
  return newCheckoutFlow();
} else {
  return oldCheckoutFlow();
}
```

### Flag Types
```javascript
const flags = {
  // Boolean - on/off
  darkMode: true,
  
  // Percentage rollout
  newFeature: { enabled: true, percentage: 25 },
  
  // User targeting
  betaFeature: { enabled: true, users: ['user1', 'user2'] },
};
```

## 🛣️ API Routes

| Method | Route | Description |
|--------|-------|-------------|
| GET | /flags | List all flags |
| GET | /flags/:name | Get flag status for user |
| POST | /flags | Create/update flag |
| DELETE | /flags/:name | Delete flag |
| GET | /feature-demo | Demo feature behavior |

## 🎓 Difficulty Level

**Intermediate** - Modern deployment practice.
