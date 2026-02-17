/**
 * RBAC Configuration
 * 
 * Defines roles, permissions, and their relationships
 */

// ===========================================
// PERMISSIONS
// ===========================================

const PERMISSIONS = {
  // Post permissions
  POSTS_READ: 'posts:read',
  POSTS_CREATE: 'posts:create',
  POSTS_UPDATE: 'posts:update',
  POSTS_DELETE: 'posts:delete',
  POSTS_PUBLISH: 'posts:publish',
  
  // User permissions
  USERS_READ: 'users:read',
  USERS_CREATE: 'users:create',
  USERS_UPDATE: 'users:update',
  USERS_DELETE: 'users:delete',
  USERS_MANAGE_ROLES: 'users:manage-roles',
  
  // Comment permissions
  COMMENTS_READ: 'comments:read',
  COMMENTS_CREATE: 'comments:create',
  COMMENTS_UPDATE: 'comments:update',
  COMMENTS_DELETE: 'comments:delete',
  COMMENTS_MODERATE: 'comments:moderate',
  
  // Admin permissions
  ADMIN_ACCESS: 'admin:access',
  ADMIN_SETTINGS: 'admin:settings',
  ADMIN_ANALYTICS: 'admin:analytics',
};

// ===========================================
// ROLES
// ===========================================

const ROLES = {
  SUPER_ADMIN: 'super_admin',
  ADMIN: 'admin',
  MODERATOR: 'moderator',
  EDITOR: 'editor',
  AUTHOR: 'author',
  USER: 'user',
  GUEST: 'guest',
};

// ===========================================
// ROLE-PERMISSION MAPPING
// ===========================================

const rolePermissions = {
  [ROLES.SUPER_ADMIN]: ['*'], // Wildcard - all permissions
  
  [ROLES.ADMIN]: [
    PERMISSIONS.POSTS_READ,
    PERMISSIONS.POSTS_CREATE,
    PERMISSIONS.POSTS_UPDATE,
    PERMISSIONS.POSTS_DELETE,
    PERMISSIONS.POSTS_PUBLISH,
    PERMISSIONS.USERS_READ,
    PERMISSIONS.USERS_CREATE,
    PERMISSIONS.USERS_UPDATE,
    PERMISSIONS.USERS_DELETE,
    PERMISSIONS.USERS_MANAGE_ROLES,
    PERMISSIONS.COMMENTS_READ,
    PERMISSIONS.COMMENTS_CREATE,
    PERMISSIONS.COMMENTS_UPDATE,
    PERMISSIONS.COMMENTS_DELETE,
    PERMISSIONS.COMMENTS_MODERATE,
    PERMISSIONS.ADMIN_ACCESS,
    PERMISSIONS.ADMIN_SETTINGS,
    PERMISSIONS.ADMIN_ANALYTICS,
  ],
  
  [ROLES.MODERATOR]: [
    PERMISSIONS.POSTS_READ,
    PERMISSIONS.POSTS_UPDATE,
    PERMISSIONS.POSTS_PUBLISH,
    PERMISSIONS.USERS_READ,
    PERMISSIONS.COMMENTS_READ,
    PERMISSIONS.COMMENTS_UPDATE,
    PERMISSIONS.COMMENTS_DELETE,
    PERMISSIONS.COMMENTS_MODERATE,
    PERMISSIONS.ADMIN_ACCESS,
  ],
  
  [ROLES.EDITOR]: [
    PERMISSIONS.POSTS_READ,
    PERMISSIONS.POSTS_CREATE,
    PERMISSIONS.POSTS_UPDATE,
    PERMISSIONS.POSTS_PUBLISH,
    PERMISSIONS.COMMENTS_READ,
    PERMISSIONS.COMMENTS_CREATE,
    PERMISSIONS.COMMENTS_UPDATE,
    PERMISSIONS.ADMIN_ACCESS,
  ],
  
  [ROLES.AUTHOR]: [
    PERMISSIONS.POSTS_READ,
    PERMISSIONS.POSTS_CREATE,
    PERMISSIONS.POSTS_UPDATE, // Own posts only
    PERMISSIONS.COMMENTS_READ,
    PERMISSIONS.COMMENTS_CREATE,
    PERMISSIONS.COMMENTS_UPDATE, // Own comments only
  ],
  
  [ROLES.USER]: [
    PERMISSIONS.POSTS_READ,
    PERMISSIONS.COMMENTS_READ,
    PERMISSIONS.COMMENTS_CREATE,
    PERMISSIONS.COMMENTS_UPDATE, // Own comments only
  ],
  
  [ROLES.GUEST]: [
    PERMISSIONS.POSTS_READ,
    PERMISSIONS.COMMENTS_READ,
  ],
};

// ===========================================
// HELPER FUNCTIONS
// ===========================================

/**
 * Check if a role has a specific permission
 */
const hasPermission = (role, permission) => {
  const permissions = rolePermissions[role] || [];
  
  // Check for wildcard
  if (permissions.includes('*')) {
    return true;
  }
  
  return permissions.includes(permission);
};

/**
 * Check if a role has any of the specified permissions
 */
const hasAnyPermission = (role, permissionList) => {
  return permissionList.some(permission => hasPermission(role, permission));
};

/**
 * Check if a role has all specified permissions
 */
const hasAllPermissions = (role, permissionList) => {
  return permissionList.every(permission => hasPermission(role, permission));
};

/**
 * Get all permissions for a role
 */
const getPermissionsForRole = (role) => {
  return rolePermissions[role] || [];
};

/**
 * Get role hierarchy level (higher = more permissions)
 */
const roleHierarchy = {
  [ROLES.SUPER_ADMIN]: 100,
  [ROLES.ADMIN]: 80,
  [ROLES.MODERATOR]: 60,
  [ROLES.EDITOR]: 40,
  [ROLES.AUTHOR]: 30,
  [ROLES.USER]: 20,
  [ROLES.GUEST]: 10,
};

const getRoleLevel = (role) => roleHierarchy[role] || 0;

const isRoleHigherOrEqual = (role, targetRole) => {
  return getRoleLevel(role) >= getRoleLevel(targetRole);
};

module.exports = {
  PERMISSIONS,
  ROLES,
  rolePermissions,
  hasPermission,
  hasAnyPermission,
  hasAllPermissions,
  getPermissionsForRole,
  getRoleLevel,
  isRoleHigherOrEqual,
};
