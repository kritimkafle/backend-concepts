const express = require('express');
const router = express.Router();

// V2 Users - Extended response with email and createdAt
const users = [
  { id: 1, name: 'John Doe', email: 'john@example.com', createdAt: '2024-01-01', role: 'admin' },
  { id: 2, name: 'Jane Smith', email: 'jane@example.com', createdAt: '2024-01-15', role: 'user' },
];

router.get('/users', (req, res) => {
  res.json({
    version: 'v2',
    meta: { total: users.length },
    data: users,
  });
});

router.get('/users/:id', (req, res) => {
  const user = users.find(u => u.id === parseInt(req.params.id));
  if (!user) return res.status(404).json({ error: 'User not found' });
  res.json({
    version: 'v2',
    data: user,
    links: {
      self: `/api/v2/users/${user.id}`,
      posts: `/api/v2/users/${user.id}/posts`,
    },
  });
});

// V2 Products - Paginated with more details
const products = [
  { id: 1, name: 'Product A', price: 29.99, currency: 'USD', stock: 100, category: 'electronics' },
  { id: 2, name: 'Product B', price: 49.99, currency: 'USD', stock: 50, category: 'electronics' },
  { id: 3, name: 'Product C', price: 19.99, currency: 'USD', stock: 200, category: 'accessories' },
  { id: 4, name: 'Product D', price: 99.99, currency: 'USD', stock: 25, category: 'electronics' },
  { id: 5, name: 'Product E', price: 14.99, currency: 'USD', stock: 500, category: 'accessories' },
];

router.get('/products', (req, res) => {
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 10;
  const startIndex = (page - 1) * limit;
  const endIndex = page * limit;

  const paginatedProducts = products.slice(startIndex, endIndex);

  res.json({
    version: 'v2',
    meta: {
      total: products.length,
      page,
      limit,
      totalPages: Math.ceil(products.length / limit),
    },
    data: paginatedProducts,
    links: {
      self: `/api/v2/products?page=${page}&limit=${limit}`,
      next: endIndex < products.length ? `/api/v2/products?page=${page + 1}&limit=${limit}` : null,
      prev: page > 1 ? `/api/v2/products?page=${page - 1}&limit=${limit}` : null,
    },
  });
});

module.exports = router;
