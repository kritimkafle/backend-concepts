require('dotenv').config();
const express = require('express');
const compression = require('compression');

const app = express();

// Compression middleware with options
app.use(compression({
  filter: (req, res) => {
    // Don't compress if client requests no compression
    if (req.headers['x-no-compression']) {
      return false;
    }
    return compression.filter(req, res);
  },
  threshold: 512, // Compress responses larger than 512 bytes
  level: 6, // Compression level (1-9, 6 is default)
}));

app.use(express.json());

// Generate sample data
const generateLargeData = (count) => {
  return Array.from({ length: count }, (_, i) => ({
    id: i + 1,
    name: `Item ${i + 1}`,
    description: `This is a detailed description for item ${i + 1}. It contains enough text to make compression worthwhile.`,
    category: ['electronics', 'clothing', 'books', 'home'][i % 4],
    price: (Math.random() * 100).toFixed(2),
    inStock: Math.random() > 0.3,
    tags: ['tag1', 'tag2', 'tag3', 'tag4', 'tag5'],
    metadata: {
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      version: '1.0.0',
    },
  }));
};

app.get('/', (req, res) => {
  res.json({
    message: 'Response Compression Demo',
    tip: 'Check response headers for Content-Encoding: gzip',
    endpoints: {
      'GET /data/small': 'Small response (may not compress)',
      'GET /data/large': 'Large response (will compress)',
      'GET /data/json/:count': 'Generate N items (try /data/json/1000)',
    },
    headers: {
      'Accept-Encoding': 'gzip, deflate, br',
      'X-No-Compression': 'Add this header to disable compression',
    },
  });
});

// Small data - may not compress
app.get('/data/small', (req, res) => {
  res.json({ message: 'Hello World', items: [1, 2, 3] });
});

// Large data - will compress
app.get('/data/large', (req, res) => {
  const data = generateLargeData(100);
  const originalSize = JSON.stringify(data).length;
  
  res.set('X-Original-Size', originalSize.toString());
  res.json({
    meta: { count: data.length, originalSize: `${originalSize} bytes` },
    data,
  });
});

// Custom count
app.get('/data/json/:count', (req, res) => {
  const count = Math.min(parseInt(req.params.count) || 10, 10000);
  const data = generateLargeData(count);
  const originalSize = JSON.stringify(data).length;
  
  res.set('X-Original-Size', originalSize.toString());
  res.json({
    meta: { 
      count: data.length, 
      originalSize: `${(originalSize / 1024).toFixed(2)} KB`,
      tip: 'Compare X-Original-Size header with actual response size',
    },
    data,
  });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`));
