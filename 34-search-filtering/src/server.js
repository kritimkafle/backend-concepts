require('dotenv').config();
const express = require('express');

const app = express();
app.use(express.json());

// Sample products data
const products = [
  { id: 1, name: 'MacBook Pro', category: 'electronics', price: 1999, brand: 'Apple', inStock: true, rating: 4.8 },
  { id: 2, name: 'iPhone 15', category: 'electronics', price: 999, brand: 'Apple', inStock: true, rating: 4.7 },
  { id: 3, name: 'Samsung TV', category: 'electronics', price: 799, brand: 'Samsung', inStock: false, rating: 4.5 },
  { id: 4, name: 'Running Shoes', category: 'clothing', price: 129, brand: 'Nike', inStock: true, rating: 4.3 },
  { id: 5, name: 'T-Shirt', category: 'clothing', price: 29, brand: 'Uniqlo', inStock: true, rating: 4.0 },
  { id: 6, name: 'JavaScript Book', category: 'books', price: 49, brand: "O'Reilly", inStock: true, rating: 4.9 },
  { id: 7, name: 'Node.js Guide', category: 'books', price: 39, brand: "O'Reilly", inStock: true, rating: 4.6 },
  { id: 8, name: 'Desk Chair', category: 'furniture', price: 299, brand: 'Herman Miller', inStock: false, rating: 4.7 },
  { id: 9, name: 'Standing Desk', category: 'furniture', price: 599, brand: 'Uplift', inStock: true, rating: 4.4 },
  { id: 10, name: 'Wireless Mouse', category: 'electronics', price: 79, brand: 'Logitech', inStock: true, rating: 4.2 },
];

app.get('/', (req, res) => {
  res.json({
    message: 'Search & Filtering Demo',
    totalProducts: products.length,
    queryParams: {
      search: 'Full-text search (name)',
      category: 'Filter by category',
      brand: 'Filter by brand',
      minPrice: 'Minimum price',
      maxPrice: 'Maximum price',
      inStock: 'true/false',
      minRating: 'Minimum rating (1-5)',
      sort: 'Sort field (price, name, rating)',
      order: 'asc or desc',
      fields: 'Comma-separated fields to return',
      limit: 'Max results',
    },
    examples: [
      '/products?search=book',
      '/products?category=electronics&maxPrice=1000',
      '/products?sort=price&order=asc',
      '/products?fields=id,name,price',
      '/products?inStock=true&minRating=4.5',
    ],
  });
});

app.get('/products', (req, res) => {
  let results = [...products];

  // Full-text search
  if (req.query.search) {
    const search = req.query.search.toLowerCase();
    results = results.filter(p =>
      p.name.toLowerCase().includes(search) ||
      p.brand.toLowerCase().includes(search) ||
      p.category.toLowerCase().includes(search)
    );
  }

  // Filter by category
  if (req.query.category) {
    results = results.filter(p => p.category === req.query.category);
  }

  // Filter by brand
  if (req.query.brand) {
    results = results.filter(p => p.brand.toLowerCase() === req.query.brand.toLowerCase());
  }

  // Price range
  if (req.query.minPrice) {
    results = results.filter(p => p.price >= parseFloat(req.query.minPrice));
  }
  if (req.query.maxPrice) {
    results = results.filter(p => p.price <= parseFloat(req.query.maxPrice));
  }

  // In stock filter
  if (req.query.inStock !== undefined) {
    const inStock = req.query.inStock === 'true';
    results = results.filter(p => p.inStock === inStock);
  }

  // Rating filter
  if (req.query.minRating) {
    results = results.filter(p => p.rating >= parseFloat(req.query.minRating));
  }

  // Sorting
  if (req.query.sort) {
    const sortField = req.query.sort;
    const order = req.query.order === 'desc' ? -1 : 1;
    results.sort((a, b) => {
      if (a[sortField] < b[sortField]) return -1 * order;
      if (a[sortField] > b[sortField]) return 1 * order;
      return 0;
    });
  }

  // Limit results
  if (req.query.limit) {
    results = results.slice(0, parseInt(req.query.limit));
  }

  // Field selection
  if (req.query.fields) {
    const fields = req.query.fields.split(',');
    results = results.map(p => {
      const selected = {};
      fields.forEach(f => {
        if (p.hasOwnProperty(f.trim())) {
          selected[f.trim()] = p[f.trim()];
        }
      });
      return selected;
    });
  }

  res.json({
    meta: {
      total: results.length,
      filters: {
        search: req.query.search || null,
        category: req.query.category || null,
        brand: req.query.brand || null,
        priceRange: req.query.minPrice || req.query.maxPrice ? 
          { min: req.query.minPrice, max: req.query.maxPrice } : null,
      },
    },
    data: results,
  });
});

// Get filter options
app.get('/products/filters', (req, res) => {
  const categories = [...new Set(products.map(p => p.category))];
  const brands = [...new Set(products.map(p => p.brand))];
  const priceRange = {
    min: Math.min(...products.map(p => p.price)),
    max: Math.max(...products.map(p => p.price)),
  };

  res.json({ categories, brands, priceRange });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`));
