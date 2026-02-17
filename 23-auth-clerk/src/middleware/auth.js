/**
 * Clerk Authentication Middleware
 */

const { ClerkExpressRequireAuth, ClerkExpressWithAuth } = require('@clerk/clerk-sdk-node');

/**
 * Require authentication - will return 401 if not authenticated
 */
const requireAuth = ClerkExpressRequireAuth({
  onError: (error) => {
    console.error('Auth error:', error.message);
  },
});

/**
 * Optional authentication - attaches user if present, continues if not
 */
const optionalAuth = ClerkExpressWithAuth({
  onError: (error) => {
    console.error('Auth error:', error.message);
  },
});

/**
 * Custom auth check middleware
 */
const checkAuth = (req, res, next) => {
  if (!req.auth?.userId) {
    return res.status(401).json({
      success: false,
      error: 'Authentication required',
    });
  }
  next();
};

/**
 * Admin role check (example using Clerk metadata)
 */
const requireAdmin = async (req, res, next) => {
  try {
    if (!req.auth?.userId) {
      return res.status(401).json({
        success: false,
        error: 'Authentication required',
      });
    }
    
    // Check if user has admin role in their public metadata
    const { clerkClient } = require('@clerk/clerk-sdk-node');
    const user = await clerkClient.users.getUser(req.auth.userId);
    
    if (user.publicMetadata?.role !== 'admin') {
      return res.status(403).json({
        success: false,
        error: 'Admin access required',
      });
    }
    
    req.clerkUser = user;
    next();
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to verify admin status',
    });
  }
};

module.exports = {
  requireAuth,
  optionalAuth,
  checkAuth,
  requireAdmin,
};
