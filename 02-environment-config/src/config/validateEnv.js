/**
 * Environment Validation Module
 * 
 * Validates that all required environment variables are present
 * before the application starts. Fails fast if any are missing.
 */

require('dotenv').config();

/**
 * Define required environment variables
 * Add any required variables to this array
 */
const requiredEnvVars = [
  'DATABASE_URL',
  'JWT_SECRET',
  'API_KEY',
];

/**
 * Define optional environment variables with their defaults
 */
const optionalEnvVars = {
  NODE_ENV: 'development',
  PORT: '3000',
  LOG_LEVEL: 'info',
  JWT_EXPIRES_IN: '7d',
};

/**
 * Validate environment variables
 * @returns {Object} Validation result
 */
function validateEnv() {
  const missing = [];
  const present = [];

  // Check required variables
  requiredEnvVars.forEach(varName => {
    if (!process.env[varName]) {
      missing.push(varName);
    } else {
      present.push(varName);
    }
  });

  // Set defaults for optional variables
  Object.entries(optionalEnvVars).forEach(([varName, defaultValue]) => {
    if (!process.env[varName]) {
      process.env[varName] = defaultValue;
      console.log(`ℹ️  ${varName} not set, using default: ${defaultValue}`);
    }
  });

  return {
    isValid: missing.length === 0,
    missing,
    present,
  };
}

/**
 * Run validation and handle results
 */
function runValidation() {
  console.log('\n🔍 Validating environment variables...\n');

  const result = validateEnv();

  if (result.present.length > 0) {
    console.log('✅ Present variables:');
    result.present.forEach(v => console.log(`   - ${v}`));
    console.log('');
  }

  if (!result.isValid) {
    console.error('❌ Missing required environment variables:');
    result.missing.forEach(v => console.error(`   - ${v}`));
    console.error('\n📝 Please check your .env file and add the missing variables.');
    console.error('   You can copy .env.example to .env as a starting point.\n');
    process.exit(1);
  }

  console.log('✅ All required environment variables are present!\n');
  return true;
}

// Run validation if this file is executed directly
if (require.main === module) {
  runValidation();
}

module.exports = { validateEnv, runValidation };
