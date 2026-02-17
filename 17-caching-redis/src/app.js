const express = require('express');
const productRoutes = require('./routes/productRoutes');
const cacheRoutes = require('./routes/cacheRoutes');

const app = express();

app.use(express.json());

app.get('/', (req, res) => {
  res.json({
    message: 'Redis Caching Demo API',
    features: [
      'Response caching',
      'Cache invalidation',
      'TTL management',
      'Cache-aside pattern',
    ],
    endpoints: {
      products: '/api/products',
      cache: '/api/cache',
    },
    tips: {
      'Check cache hit': 'Look for _cache.hit in response',
      'Cache TTL': 'Products cached for 5-10 minutes',
      'Invalidation': 'POST/PUT/DELETE operations clear cache',
    },
  });
});

app.use('/api/products', productRoutes);
app.use('/api/cache', cacheRoutes);

// Error handler
app.use((err, req, res, next) => {
  console.error('Error:', err);
  res.status(err.statusCode || 500).json({
    success: false,
    error: err.message || 'Internal Server Error',
  });
});

module.exports = app;
