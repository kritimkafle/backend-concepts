/**
 * Cache Middleware
 * 
 * Provides caching middleware for routes
 */

const cacheService = require('../services/cacheService');

/**
 * Cache response middleware
 */
const cacheResponse = (options = {}) => {
  const {
    ttl = 3600,
    prefix = 'api',
    keyGenerator = (req) => `${prefix}:${req.method}:${req.originalUrl}`,
  } = options;
  
  return async (req, res, next) => {
    // Skip caching for non-GET requests by default
    if (req.method !== 'GET' && !options.cacheNonGet) {
      return next();
    }
    
    const cacheKey = keyGenerator(req);
    
    try {
      // Check cache
      const cached = await cacheService.get(cacheKey);
      
      if (cached) {
        return res.json({
          ...cached,
          _cache: {
            hit: true,
            key: cacheKey,
          },
        });
      }
      
      // Store original json method
      const originalJson = res.json.bind(res);
      
      // Override json method to cache response
      res.json = async (data) => {
        // Store in cache
        await cacheService.set(cacheKey, data, ttl);
        
        // Send response with cache info
        return originalJson({
          ...data,
          _cache: {
            hit: false,
            key: cacheKey,
            ttl,
          },
        });
      };
      
      next();
    } catch (error) {
      console.error('Cache middleware error:', error);
      next();
    }
  };
};

/**
 * Invalidate cache by pattern
 */
const invalidateCache = (pattern) => {
  return async (req, res, next) => {
    try {
      const deletedCount = await cacheService.delPattern(pattern);
      req.cacheInvalidated = deletedCount;
      next();
    } catch (error) {
      console.error('Cache invalidation error:', error);
      next();
    }
  };
};

/**
 * Cache aside pattern helper
 */
const cacheAside = (keyPrefix, fetchFn, ttl = 3600) => {
  return async (req, res, next) => {
    const cacheKey = `${keyPrefix}:${req.params.id || 'all'}`;
    
    const { data, fromCache } = await cacheService.getOrSet(
      cacheKey,
      () => fetchFn(req),
      ttl
    );
    
    req.cachedData = data;
    req.fromCache = fromCache;
    next();
  };
};

module.exports = {
  cacheResponse,
  invalidateCache,
  cacheAside,
};
