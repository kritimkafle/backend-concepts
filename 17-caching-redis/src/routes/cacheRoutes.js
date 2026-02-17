const express = require('express');
const router = express.Router();
const cacheService = require('../services/cacheService');

/**
 * GET /api/cache/stats
 * Get cache statistics
 */
router.get('/stats', async (req, res) => {
  try {
    const stats = await cacheService.stats();
    res.json({
      success: true,
      data: stats,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message,
    });
  }
});

/**
 * DELETE /api/cache/clear
 * Clear all cache
 */
router.delete('/clear', async (req, res) => {
  try {
    const deleted = await cacheService.delPattern('*');
    res.json({
      success: true,
      message: `Cleared ${deleted} cached entries`,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message,
    });
  }
});

/**
 * DELETE /api/cache/pattern/:pattern
 * Clear cache by pattern
 */
router.delete('/pattern/:pattern', async (req, res) => {
  try {
    const { pattern } = req.params;
    const deleted = await cacheService.delPattern(`${pattern}*`);
    res.json({
      success: true,
      message: `Cleared ${deleted} cached entries matching "${pattern}"`,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message,
    });
  }
});

/**
 * GET /api/cache/key/:key
 * Get specific cache key
 */
router.get('/key/:key', async (req, res) => {
  try {
    const { key } = req.params;
    const data = await cacheService.get(key);
    const ttl = await cacheService.ttl(key);
    
    if (data === null) {
      return res.status(404).json({
        success: false,
        error: 'Cache key not found',
      });
    }
    
    res.json({
      success: true,
      data,
      ttl,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message,
    });
  }
});

module.exports = router;
