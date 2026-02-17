/**
 * Password Utilities
 * 
 * Secure password hashing and verification using bcrypt
 */

const bcrypt = require('bcrypt');

// Cost factor - higher = more secure but slower
// Recommended: 12 for production (adjust based on server capacity)
const SALT_ROUNDS = parseInt(process.env.BCRYPT_ROUNDS, 10) || 12;

/**
 * Hash a plain text password
 * 
 * @param {string} password - Plain text password
 * @returns {Promise<string>} Hashed password
 * 
 * @example
 * const hash = await hashPassword('mySecurePassword123!');
 * // Returns: $2b$12$... (60 character hash)
 */
async function hashPassword(password) {
  // bcrypt.hash automatically generates a salt
  const hashedPassword = await bcrypt.hash(password, SALT_ROUNDS);
  return hashedPassword;
}

/**
 * Verify a password against a hash
 * 
 * @param {string} password - Plain text password to verify
 * @param {string} hash - Stored hash to compare against
 * @returns {Promise<boolean>} True if password matches
 * 
 * @example
 * const isValid = await verifyPassword('mySecurePassword123!', storedHash);
 */
async function verifyPassword(password, hash) {
  // bcrypt.compare uses constant-time comparison (prevents timing attacks)
  const isMatch = await bcrypt.compare(password, hash);
  return isMatch;
}

/**
 * Check if a hash needs to be upgraded (salt rounds increased)
 * 
 * @param {string} hash - Stored hash
 * @returns {boolean} True if hash should be re-computed
 */
function needsRehash(hash) {
  // Get the rounds used in the hash
  const hashInfo = bcrypt.getRounds(hash);
  return hashInfo < SALT_ROUNDS;
}

/**
 * Validate password strength
 * 
 * @param {string} password - Password to validate
 * @returns {{ valid: boolean, errors: string[] }}
 */
function validatePasswordStrength(password) {
  const errors = [];
  
  if (password.length < 8) {
    errors.push('Password must be at least 8 characters long');
  }
  
  if (!/[A-Z]/.test(password)) {
    errors.push('Password must contain at least one uppercase letter');
  }
  
  if (!/[a-z]/.test(password)) {
    errors.push('Password must contain at least one lowercase letter');
  }
  
  if (!/[0-9]/.test(password)) {
    errors.push('Password must contain at least one number');
  }
  
  if (!/[^A-Za-z0-9]/.test(password)) {
    errors.push('Password must contain at least one special character');
  }
  
  return {
    valid: errors.length === 0,
    errors,
  };
}

module.exports = {
  hashPassword,
  verifyPassword,
  needsRehash,
  validatePasswordStrength,
  SALT_ROUNDS,
};
