const express = require('express');
const userRoutes = require('./routes/userRoutes');
const productRoutes = require('./routes/productRoutes');
const { errorHandler } = require('./middleware/errorHandler');

const app = express();

app.use(express.json());

// Routes
app.get('/', (req, res) => {
  res.json({
    message: 'Zod Validation Demo',
    endpoints: {
      users: '/api/users',
      products: '/api/products',
    },
  });
});

app.use('/api/users', userRoutes);
app.use('/api/products', productRoutes);

// Error handler
app.use(errorHandler);

module.exports = app;
