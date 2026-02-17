const express = require('express');
const router = express.Router();
const { cacheResponse, invalidateCache } = require('../middleware/cache');
const cacheService = require('../services/cacheService');

// Mock database
let products = [
  { id: 1, name: 'Laptop', price: 999, category: 'Electronics' },
  { id: 2, name: 'Mouse', price: 29, category: 'Electronics' },
  { id: 3, name: 'Keyboard', price: 79, category: 'Electronics' },
  { id: 4, name: 'Monitor', price: 299, category: 'Electronics' },
];

/**
 * GET /api/products
 * Cached for 5 minutes
 */
router.get('/', cacheResponse({ ttl: 300, prefix: 'products' }), async (req, res) => {
  // Simulate slow database query
  await new Promise(resolve => setTimeout(resolve, 500));
  
  res.json({
    success: true,
    data: products,
    timestamp: new Date().toISOString(),
  });
});

/**
 * GET /api/products/:id
 * Cached for 10 minutes
 */
router.get('/:id', cacheResponse({ ttl: 600, prefix: 'products' }), async (req, res) => {
  const { id } = req.params;
  
  // Simulate slow database query
  await new Promise(resolve => setTimeout(resolve, 300));
  
  const product = products.find(p => p.id === parseInt(id));
  
  if (!product) {
    return res.status(404).json({
      success: false,
      error: 'Product not found',
    });
  }
  
  res.json({
    success: true,
    data: product,
    timestamp: new Date().toISOString(),
  });
});

/**
 * POST /api/products
 * Invalidates product cache
 */
router.post('/', invalidateCache('products:*'), async (req, res) => {
  const { name, price, category } = req.body;
  
  const newProduct = {
    id: products.length + 1,
    name,
    price,
    category,
  };
  
  products.push(newProduct);
  
  res.status(201).json({
    success: true,
    data: newProduct,
    cacheInvalidated: req.cacheInvalidated,
  });
});

/**
 * PUT /api/products/:id
 * Invalidates specific product cache
 */
router.put('/:id', async (req, res) => {
  const { id } = req.params;
  const productIndex = products.findIndex(p => p.id === parseInt(id));
  
  if (productIndex === -1) {
    return res.status(404).json({
      success: false,
      error: 'Product not found',
    });
  }
  
  products[productIndex] = {
    ...products[productIndex],
    ...req.body,
    id: parseInt(id),
  };
  
  // Invalidate both specific product and list cache
  await cacheService.delPattern(`products:GET:/api/products*`);
  
  res.json({
    success: true,
    data: products[productIndex],
    cacheCleared: true,
  });
});

/**
 * DELETE /api/products/:id
 * Invalidates product cache
 */
router.delete('/:id', invalidateCache('products:*'), async (req, res) => {
  const { id } = req.params;
  const productIndex = products.findIndex(p => p.id === parseInt(id));
  
  if (productIndex === -1) {
    return res.status(404).json({
      success: false,
      error: 'Product not found',
    });
  }
  
  products.splice(productIndex, 1);
  
  res.json({
    success: true,
    message: 'Product deleted',
    cacheInvalidated: req.cacheInvalidated,
  });
});

module.exports = router;
