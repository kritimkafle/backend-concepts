require('dotenv').config();
const express = require('express');
const FeatureFlagService = require('./services/featureFlagService');

const app = express();
app.use(express.json());

const featureFlags = new FeatureFlagService();

// Extract user context from request
const getUserContext = (req) => ({
  userId: req.query.userId || req.headers['x-user-id'] || 'anonymous',
  plan: req.query.plan || req.headers['x-user-plan'] || 'free',
});

app.get('/', (req, res) => {
  res.json({
    message: 'Feature Flags Demo',
    flagTypes: {
      boolean: 'Simple on/off',
      percentage: 'Gradual rollout (e.g., 25% of users)',
      userList: 'Specific users only',
      attribute: 'Based on user attributes (e.g., plan)',
    },
    endpoints: {
      'GET /flags': 'List all flags',
      'GET /flags/:name': 'Check flag status for user',
      'POST /flags': 'Create/update flag',
      'DELETE /flags/:name': 'Delete flag',
      'GET /feature-demo': 'Demo feature behavior',
    },
    queryParams: {
      userId: 'User ID for flag evaluation',
      plan: 'User plan (free, premium, enterprise)',
    },
  });
});

// List all flags
app.get('/flags', (req, res) => {
  const context = getUserContext(req);
  const flags = featureFlags.getAllFlags().map(flag => ({
    ...flag,
    evaluatedFor: context.userId,
    isEnabled: featureFlags.isEnabled(flag.name, context),
  }));

  res.json({ flags, context });
});

// Get specific flag
app.get('/flags/:name', (req, res) => {
  const { name } = req.params;
  const flag = featureFlags.getFlag(name);

  if (!flag) {
    return res.status(404).json({ error: 'Flag not found' });
  }

  const context = getUserContext(req);
  const isEnabled = featureFlags.isEnabled(name, context);

  res.json({
    flag,
    context,
    isEnabled,
  });
});

// Create/update flag
app.post('/flags', (req, res) => {
  const { name, description, enabled, type, ...options } = req.body;

  if (!name || !type) {
    return res.status(400).json({ error: 'name and type required' });
  }

  const flag = featureFlags.setFlag(name, {
    description,
    enabled: enabled !== false,
    type,
    ...options,
  });

  res.status(201).json({ flag });
});

// Delete flag
app.delete('/flags/:name', (req, res) => {
  const { name } = req.params;
  const deleted = featureFlags.deleteFlag(name);

  if (!deleted) {
    return res.status(404).json({ error: 'Flag not found' });
  }

  res.json({ message: 'Flag deleted' });
});

// Demo: Different behavior based on flags
app.get('/feature-demo', (req, res) => {
  const context = getUserContext(req);

  const features = {
    dashboard: featureFlags.isEnabled('newDashboard', context)
      ? { version: 'v2', layout: 'modern', widgets: true }
      : { version: 'v1', layout: 'classic' },

    checkout: featureFlags.isEnabled('newCheckout', context)
      ? { flow: 'single-page', express: true }
      : { flow: 'multi-step' },

    theme: featureFlags.isEnabled('darkMode', context)
      ? { available: true }
      : { available: false },

    beta: featureFlags.isEnabled('betaFeature', context)
      ? { access: true, features: ['experimental'] }
      : { access: false },

    premium: featureFlags.isEnabled('premiumFeature', context)
      ? { unlocked: true, features: ['analytics', 'export', 'api'] }
      : { unlocked: false },
  };

  res.json({
    context,
    features,
    message: 'Feature availability based on your context',
  });
});

// Bulk evaluate flags
app.post('/flags/evaluate', (req, res) => {
  const context = req.body.context || getUserContext(req);
  const flagNames = req.body.flags || [];

  const results = {};
  flagNames.forEach(name => {
    results[name] = featureFlags.isEnabled(name, context);
  });

  res.json({ context, flags: results });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`));
