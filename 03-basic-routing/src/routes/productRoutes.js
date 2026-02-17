/**
 * Product Routes Module
 * 
 * Demonstrates query string filtering and pagination
 */

const express = require('express');
const router = express.Router();

// Mock data
const products = [
  { id: 1, name: 'Laptop', category: 'electronics', price: 999.99 },
  { id: 2, name: 'Headphones', category: 'electronics', price: 199.99 },
  { id: 3, name: 'Coffee Maker', category: 'appliances', price: 79.99 },
  { id: 4, name: 'Desk Chair', category: 'furniture', price: 299.99 },
  { id: 5, name: 'Monitor', category: 'electronics', price: 349.99 },
  { id: 6, name: 'Keyboard', category: 'electronics', price: 129.99 },
  { id: 7, name: 'Desk Lamp', category: 'furniture', price: 49.99 },
  { id: 8, name: 'Blender', category: 'appliances', price: 89.99 },
];

/**
 * GET /api/products
 * List products with filtering and pagination
 * 
 * Query Parameters:
 * - category: Filter by category
 * - minPrice: Minimum price filter
 * - maxPrice: Maximum price filter
 * - page: Page number (default: 1)
 * - limit: Items per page (default: 5)
 * - sort: Sort field (name, price)
 * - order: Sort order (asc, desc)
 */
router.get('/', (req, res) => {
  const {
    category,
    minPrice,
    maxPrice,
    page = 1,
    limit = 5,
    sort = 'name',
    order = 'asc',
  } = req.query;
  
  let result = [...products];
  
  // Filter by category
  if (category) {
    result = result.filter(p => p.category === category);
  }
  
  // Filter by price range
  if (minPrice) {
    result = result.filter(p => p.price >= parseFloat(minPrice));
  }
  if (maxPrice) {
    result = result.filter(p => p.price <= parseFloat(maxPrice));
  }
  
  // Sort results
  result.sort((a, b) => {
    const aVal = a[sort];
    const bVal = b[sort];
    
    if (typeof aVal === 'string') {
      return order === 'asc' 
        ? aVal.localeCompare(bVal) 
        : bVal.localeCompare(aVal);
    }
    
    return order === 'asc' ? aVal - bVal : bVal - aVal;
  });
  
  // Pagination
  const pageNum = parseInt(page, 10);
  const limitNum = parseInt(limit, 10);
  const startIndex = (pageNum - 1) * limitNum;
  const endIndex = startIndex + limitNum;
  const paginatedResults = result.slice(startIndex, endIndex);
  
  res.json({
    success: true,
    count: paginatedResults.length,
    total: result.length,
    pagination: {
      page: pageNum,
      limit: limitNum,
      totalPages: Math.ceil(result.length / limitNum),
      hasMore: endIndex < result.length,
    },
    data: paginatedResults,
  });
});

/**
 * GET /api/products/:id
 * Get a single product
 */
router.get('/:id', (req, res) => {
  const product = products.find(p => p.id === parseInt(req.params.id, 10));
  
  if (!product) {
    return res.status(404).json({
      success: false,
      error: 'Product not found',
    });
  }
  
  res.json({
    success: true,
    data: product,
  });
});

/**
 * GET /api/products/category/:category
 * Get products by category (nested route parameter)
 */
router.get('/category/:category', (req, res) => {
  const { category } = req.params;
  const categoryProducts = products.filter(p => p.category === category);
  
  res.json({
    success: true,
    category,
    count: categoryProducts.length,
    data: categoryProducts,
  });
});

module.exports = router;
