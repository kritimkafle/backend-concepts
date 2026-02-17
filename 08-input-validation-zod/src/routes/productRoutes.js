const express = require('express');
const router = express.Router();
const { validate } = require('../middleware/validate');
const { listProductsSchema, createProductSchema } = require('../schemas/productSchemas');

// Mock products
const products = [
  { id: '1', name: 'Laptop', price: 999.99, category: 'electronics', stock: 50 },
  { id: '2', name: 'Headphones', price: 199.99, category: 'electronics', stock: 100 },
  { id: '3', name: 'T-Shirt', price: 29.99, category: 'clothing', stock: 200 },
  { id: '4', name: 'JavaScript Book', price: 49.99, category: 'books', stock: 75 },
];

/**
 * GET /api/products
 * List products with validated query parameters
 */
router.get('/', validate(listProductsSchema), (req, res) => {
  const { page, limit, category, minPrice, maxPrice, sort, order, search } = req.query;
  
  let result = [...products];
  
  // Apply filters
  if (category) {
    result = result.filter(p => p.category === category);
  }
  
  if (minPrice !== undefined) {
    result = result.filter(p => p.price >= minPrice);
  }
  
  if (maxPrice !== undefined) {
    result = result.filter(p => p.price <= maxPrice);
  }
  
  if (search) {
    result = result.filter(p => 
      p.name.toLowerCase().includes(search.toLowerCase())
    );
  }
  
  // Sort
  result.sort((a, b) => {
    const aVal = a[sort];
    const bVal = b[sort];
    return order === 'asc' ? (aVal > bVal ? 1 : -1) : (aVal < bVal ? 1 : -1);
  });
  
  // Paginate
  const startIndex = (page - 1) * limit;
  const paginatedResult = result.slice(startIndex, startIndex + limit);
  
  res.json({
    success: true,
    data: paginatedResult,
    meta: {
      total: result.length,
      page,
      limit,
      totalPages: Math.ceil(result.length / limit),
    },
    appliedFilters: { category, minPrice, maxPrice, search, sort, order },
  });
});

/**
 * POST /api/products
 * Create a product with validation
 */
router.post('/', validate(createProductSchema), (req, res) => {
  const newProduct = {
    id: require('crypto').randomUUID(),
    ...req.body,
    createdAt: new Date().toISOString(),
  };
  
  products.push(newProduct);
  
  res.status(201).json({
    success: true,
    data: newProduct,
  });
});

module.exports = router;
