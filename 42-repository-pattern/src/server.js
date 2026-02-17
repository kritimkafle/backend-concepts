require('dotenv').config();
const express = require('express');
const ProductRepository = require('./repositories/productRepository');
const CachedRepository = require('./repositories/cachedRepository');

const app = express();
app.use(express.json());

// Create repository with caching
const baseRepository = new ProductRepository();
const productRepository = new CachedRepository(baseRepository, 30000); // 30s cache

app.get('/', (req, res) => {
  res.json({
    message: 'Repository Pattern Demo',
    pattern: 'Repository abstracts data access behind a clean interface',
    benefits: [
      'Decouples business logic from data access',
      'Easy to switch databases',
      'Simple to add caching (decorator pattern)',
      'Easy to mock for testing',
    ],
    endpoints: {
      'GET /products': 'List all products (cached)',
      'GET /products/:id': 'Get product by ID (cached)',
      'GET /products/search?category=x': 'Search products',
      'POST /products': 'Create product (invalidates cache)',
      'PUT /products/:id': 'Update product',
      'DELETE /products/:id': 'Delete product',
    },
  });
});

// List all products
app.get('/products', async (req, res) => {
  try {
    const products = await productRepository.findAll();
    res.json({ products, count: products.length });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Search products
app.get('/products/search', async (req, res) => {
  try {
    const criteria = {
      category: req.query.category,
      minPrice: req.query.minPrice ? parseFloat(req.query.minPrice) : undefined,
      maxPrice: req.query.maxPrice ? parseFloat(req.query.maxPrice) : undefined,
    };
    const products = await productRepository.findBy(criteria);
    res.json({ products, count: products.length, criteria });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get product by ID
app.get('/products/:id', async (req, res) => {
  try {
    const product = await productRepository.findById(req.params.id);
    if (!product) {
      return res.status(404).json({ error: 'Product not found' });
    }
    res.json({ product });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Create product
app.post('/products', async (req, res) => {
  try {
    const { name, category, price, stock } = req.body;
    if (!name) {
      return res.status(400).json({ error: 'Name is required' });
    }
    const product = await productRepository.create({ name, category, price, stock });
    res.status(201).json({ product });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Update product
app.put('/products/:id', async (req, res) => {
  try {
    const product = await productRepository.update(req.params.id, req.body);
    if (!product) {
      return res.status(404).json({ error: 'Product not found' });
    }
    res.json({ product });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Delete product
app.delete('/products/:id', async (req, res) => {
  try {
    const deleted = await productRepository.delete(req.params.id);
    if (!deleted) {
      return res.status(404).json({ error: 'Product not found' });
    }
    res.json({ message: 'Product deleted' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`));
