/**
 * Authorization Middleware
 * 
 * Provides middleware for role and permission-based access control
 */

const {
  hasPermission,
  hasAnyPermission,
  hasAllPermissions,
  isRoleHigherOrEqual,
} = require('../config/rbac');

/**
 * Require specific permission
 */
const requirePermission = (permission) => {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({
        success: false,
        error: 'Authentication required',
      });
    }
    
    if (hasPermission(req.user.role, permission)) {
      return next();
    }
    
    res.status(403).json({
      success: false,
      error: 'Forbidden',
      message: `Missing permission: ${permission}`,
      requiredPermission: permission,
    });
  };
};

/**
 * Require any of the specified permissions
 */
const requireAnyPermission = (...permissions) => {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({
        success: false,
        error: 'Authentication required',
      });
    }
    
    if (hasAnyPermission(req.user.role, permissions)) {
      return next();
    }
    
    res.status(403).json({
      success: false,
      error: 'Forbidden',
      message: `Requires one of: ${permissions.join(', ')}`,
    });
  };
};

/**
 * Require all of the specified permissions
 */
const requireAllPermissions = (...permissions) => {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({
        success: false,
        error: 'Authentication required',
      });
    }
    
    if (hasAllPermissions(req.user.role, permissions)) {
      return next();
    }
    
    res.status(403).json({
      success: false,
      error: 'Forbidden',
      message: `Requires all of: ${permissions.join(', ')}`,
    });
  };
};

/**
 * Require specific role
 */
const requireRole = (...roles) => {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({
        success: false,
        error: 'Authentication required',
      });
    }
    
    if (roles.includes(req.user.role)) {
      return next();
    }
    
    res.status(403).json({
      success: false,
      error: 'Forbidden',
      message: `Required role: ${roles.join(' or ')}`,
    });
  };
};

/**
 * Require minimum role level
 */
const requireMinRole = (minRole) => {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({
        success: false,
        error: 'Authentication required',
      });
    }
    
    if (isRoleHigherOrEqual(req.user.role, minRole)) {
      return next();
    }
    
    res.status(403).json({
      success: false,
      error: 'Forbidden',
      message: `Minimum role required: ${minRole}`,
    });
  };
};

/**
 * Check ownership or admin access
 */
const requireOwnershipOrRole = (ownerField, ...roles) => {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({
        success: false,
        error: 'Authentication required',
      });
    }
    
    // Check if user is owner
    const resourceOwnerId = req.resource?.[ownerField] || req.body?.[ownerField];
    const isOwner = resourceOwnerId === req.user.id;
    
    // Check if user has required role
    const hasRequiredRole = roles.includes(req.user.role);
    
    if (isOwner || hasRequiredRole) {
      return next();
    }
    
    res.status(403).json({
      success: false,
      error: 'Forbidden',
      message: 'You can only access your own resources',
    });
  };
};

module.exports = {
  requirePermission,
  requireAnyPermission,
  requireAllPermissions,
  requireRole,
  requireMinRole,
  requireOwnershipOrRole,
};
