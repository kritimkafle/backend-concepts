/**
 * JWT Utilities
 * 
 * Token generation and verification functions
 */

const jwt = require('jsonwebtoken');

const config = {
  accessToken: {
    secret: process.env.JWT_SECRET || 'fallback-secret-do-not-use-in-production',
    expiresIn: process.env.JWT_EXPIRES_IN || '15m',
  },
  refreshToken: {
    secret: process.env.JWT_REFRESH_SECRET || 'fallback-refresh-secret',
    expiresIn: process.env.JWT_REFRESH_EXPIRES_IN || '7d',
  },
};

/**
 * Generate access token
 * 
 * @param {Object} payload - Data to encode in token
 * @returns {string} JWT token
 */
function generateAccessToken(payload) {
  return jwt.sign(payload, config.accessToken.secret, {
    expiresIn: config.accessToken.expiresIn,
  });
}

/**
 * Generate refresh token
 * 
 * @param {Object} payload - Data to encode in token
 * @returns {string} JWT refresh token
 */
function generateRefreshToken(payload) {
  return jwt.sign(payload, config.refreshToken.secret, {
    expiresIn: config.refreshToken.expiresIn,
  });
}

/**
 * Generate both access and refresh tokens
 * 
 * @param {Object} user - User object
 * @returns {Object} { accessToken, refreshToken }
 */
function generateTokens(user) {
  const payload = {
    userId: user.id,
    email: user.email,
    role: user.role || 'user',
  };
  
  return {
    accessToken: generateAccessToken(payload),
    refreshToken: generateRefreshToken({ userId: user.id }),
  };
}

/**
 * Verify access token
 * 
 * @param {string} token - JWT token
 * @returns {Object} Decoded payload
 */
function verifyAccessToken(token) {
  return jwt.verify(token, config.accessToken.secret);
}

/**
 * Verify refresh token
 * 
 * @param {string} token - Refresh token
 * @returns {Object} Decoded payload
 */
function verifyRefreshToken(token) {
  return jwt.verify(token, config.refreshToken.secret);
}

/**
 * Extract token from Authorization header
 * 
 * @param {string} authHeader - Authorization header value
 * @returns {string|null} Token or null
 */
function extractTokenFromHeader(authHeader) {
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return null;
  }
  return authHeader.split(' ')[1];
}

module.exports = {
  generateAccessToken,
  generateRefreshToken,
  generateTokens,
  verifyAccessToken,
  verifyRefreshToken,
  extractTokenFromHeader,
};
