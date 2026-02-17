const express = require('express');
const router = express.Router();

// V1 Users - Basic response
const users = [
  { id: 1, name: 'John Doe' },
  { id: 2, name: 'Jane Smith' },
];

router.get('/users', (req, res) => {
  res.json({ version: 'v1', users });
});

router.get('/users/:id', (req, res) => {
  const user = users.find(u => u.id === parseInt(req.params.id));
  if (!user) return res.status(404).json({ error: 'User not found' });
  res.json({ version: 'v1', user });
});

// V1 Products - Simple list
const products = [
  { id: 1, name: 'Product A', price: 29.99 },
  { id: 2, name: 'Product B', price: 49.99 },
  { id: 3, name: 'Product C', price: 19.99 },
];

router.get('/products', (req, res) => {
  res.json({ version: 'v1', products });
});

module.exports = router;
