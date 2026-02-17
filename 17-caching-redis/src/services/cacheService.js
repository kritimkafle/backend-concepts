/**
 * Cache Service
 * 
 * Provides caching utilities using Redis
 */

const redis = require('../config/redis');

const DEFAULT_TTL = parseInt(process.env.CACHE_TTL) || 3600;

const cacheService = {
  /**
   * Get cached value
   */
  async get(key) {
    const data = await redis.get(key);
    return data ? JSON.parse(data) : null;
  },
  
  /**
   * Set cached value with TTL
   */
  async set(key, value, ttl = DEFAULT_TTL) {
    await redis.setex(key, ttl, JSON.stringify(value));
  },
  
  /**
   * Delete cached value
   */
  async del(key) {
    await redis.del(key);
  },
  
  /**
   * Delete all keys matching pattern
   */
  async delPattern(pattern) {
    const keys = await redis.keys(pattern);
    if (keys.length > 0) {
      await redis.del(...keys);
    }
    return keys.length;
  },
  
  /**
   * Check if key exists
   */
  async exists(key) {
    return await redis.exists(key);
  },
  
  /**
   * Get TTL of a key
   */
  async ttl(key) {
    return await redis.ttl(key);
  },
  
  /**
   * Get or set (fetch if not in cache)
   */
  async getOrSet(key, fetchFn, ttl = DEFAULT_TTL) {
    const cached = await this.get(key);
    if (cached) {
      return { data: cached, fromCache: true };
    }
    
    const data = await fetchFn();
    await this.set(key, data, ttl);
    return { data, fromCache: false };
  },
  
  /**
   * Increment a counter
   */
  async incr(key) {
    return await redis.incr(key);
  },
  
  /**
   * Decrement a counter
   */
  async decr(key) {
    return await redis.decr(key);
  },
  
  /**
   * Get cache stats
   */
  async stats() {
    const info = await redis.info('memory');
    const dbSize = await redis.dbsize();
    return { memoryInfo: info, keyCount: dbSize };
  },
  
  /**
   * Hash operations (for complex objects)
   */
  hash: {
    async set(key, field, value) {
      await redis.hset(key, field, JSON.stringify(value));
    },
    
    async get(key, field) {
      const data = await redis.hget(key, field);
      return data ? JSON.parse(data) : null;
    },
    
    async getAll(key) {
      const data = await redis.hgetall(key);
      const result = {};
      for (const [field, value] of Object.entries(data)) {
        result[field] = JSON.parse(value);
      }
      return result;
    },
    
    async del(key, field) {
      await redis.hdel(key, field);
    },
  },
  
  /**
   * List operations (for queues)
   */
  list: {
    async push(key, value) {
      await redis.rpush(key, JSON.stringify(value));
    },
    
    async pop(key) {
      const data = await redis.lpop(key);
      return data ? JSON.parse(data) : null;
    },
    
    async range(key, start = 0, end = -1) {
      const data = await redis.lrange(key, start, end);
      return data.map(item => JSON.parse(item));
    },
    
    async length(key) {
      return await redis.llen(key);
    },
  },
};

module.exports = cacheService;
