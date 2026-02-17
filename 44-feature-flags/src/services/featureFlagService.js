// Feature Flags Service
class FeatureFlagService {
  constructor() {
    this.flags = new Map([
      ['newDashboard', {
        name: 'newDashboard',
        description: 'New dashboard UI',
        enabled: true,
        type: 'boolean',
      }],
      ['darkMode', {
        name: 'darkMode',
        description: 'Dark mode theme',
        enabled: true,
        type: 'boolean',
      }],
      ['newCheckout', {
        name: 'newCheckout',
        description: 'New checkout flow - gradual rollout',
        enabled: true,
        type: 'percentage',
        percentage: 25, // 25% of users
      }],
      ['betaFeature', {
        name: 'betaFeature',
        description: 'Beta feature for specific users',
        enabled: true,
        type: 'userList',
        users: ['user1', 'user2', 'user3'],
      }],
      ['premiumFeature', {
        name: 'premiumFeature',
        description: 'Premium user feature',
        enabled: true,
        type: 'attribute',
        attribute: 'plan',
        values: ['premium', 'enterprise'],
      }],
    ]);
  }

  // Get all flags
  getAllFlags() {
    return Array.from(this.flags.values());
  }

  // Get flag by name
  getFlag(name) {
    return this.flags.get(name);
  }

  // Check if feature is enabled for context
  isEnabled(name, context = {}) {
    const flag = this.flags.get(name);
    
    if (!flag || !flag.enabled) {
      return false;
    }

    switch (flag.type) {
      case 'boolean':
        return true;

      case 'percentage':
        // Consistent hashing based on userId
        const userId = context.userId || 'anonymous';
        const hash = this.hashCode(userId + name);
        const bucket = Math.abs(hash) % 100;
        return bucket < flag.percentage;

      case 'userList':
        return flag.users.includes(context.userId);

      case 'attribute':
        const userValue = context[flag.attribute];
        return flag.values.includes(userValue);

      default:
        return false;
    }
  }

  // Create or update flag
  setFlag(name, config) {
    this.flags.set(name, { name, ...config });
    return this.flags.get(name);
  }

  // Delete flag
  deleteFlag(name) {
    return this.flags.delete(name);
  }

  // Simple hash function for consistent bucketing
  hashCode(str) {
    let hash = 0;
    for (let i = 0; i < str.length; i++) {
      const char = str.charCodeAt(i);
      hash = ((hash << 5) - hash) + char;
      hash = hash & hash;
    }
    return hash;
  }
}

module.exports = FeatureFlagService;
