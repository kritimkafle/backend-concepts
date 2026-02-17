require('dotenv').config();
const express = require('express');
const { runSeeders, clearDatabase, db } = require('./seeder');

const app = express();
app.use(express.json());

// Run seeders on startup in development
if (process.env.NODE_ENV !== 'production') {
  runSeeders();
}

app.get('/', (req, res) => {
  res.json({
    message: 'Database Seeding Demo',
    description: 'Populate database with initial/test data',
    endpoints: {
      'GET /users': 'View seeded users',
      'GET /products': 'View seeded products',
      'GET /categories': 'View seeded categories',
      'POST /seed': 'Run all seeders',
      'DELETE /seed': 'Clear all data',
      'GET /stats': 'Database statistics',
    },
    npm: {
      'npm run seed': 'Run seeders from command line',
    },
  });
});

// View users
app.get('/users', (req, res) => {
  res.json({ users: db.users, count: db.users.length });
});

// View products
app.get('/products', (req, res) => {
  res.json({ products: db.products, count: db.products.length });
});

// View categories
app.get('/categories', (req, res) => {
  res.json({ categories: db.categories, count: db.categories.length });
});

// Run seeders
app.post('/seed', (req, res) => {
  runSeeders();
  res.json({
    message: 'Database seeded successfully',
    stats: {
      users: db.users.length,
      products: db.products.length,
      categories: db.categories.length,
    },
  });
});

// Clear database
app.delete('/seed', (req, res) => {
  clearDatabase();
  res.json({ message: 'Database cleared' });
});

// Database stats
app.get('/stats', (req, res) => {
  const stats = {};
  Object.keys(db).forEach(collection => {
    stats[collection] = db[collection].length;
  });
  res.json({ stats });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`));
